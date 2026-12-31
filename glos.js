// Głos Pandziczka: nagranie z serwera domowego, a gdy go nie ma, polski głos wbudowany w tablet.
// Zawsze razem z ruchem pyszczka i podświetlaniem słów.
import { osCzasu, obwiednia, Odczyt, czasMowy } from './usta.js';
import { naEkran, kawalkiMowy, doCzytania, poPolsku } from './wspolne/tekst.js';
import { frazyTelefonu, rytmNagrania } from './prozodia.js';
import { sesjaDzwieku } from './mikrofon.js';

const spij = (ms) => new Promise((r) => setTimeout(r, ms));
const TEMPO = .84, PILNE = .96;
function oddechPo(tekst) {
  const koniec = tekst.replace(/[”"»’\s]+$/u, '');
  // Przy dłuższych wypowiedziach następna porcja może być nowym pytaniem.
  if (koniec.trim().split(/\s+/).length >= 3) {
    if (/(?:[?…]|\.\.\.)$/.test(koniec)) return 610;
    if (/[.!]$/.test(koniec)) return 465;
  }
  return /(?:[?…]|\.\.\.)$/.test(koniec) ? 300 : /[.!]$/.test(koniec) ? 220 : 120;
}

// Safari pokazuje obok zwykłych głosów także głosy-żarty (Albert, Bells...). Dziecko ma słyszeć zwykły, wyraźny angielski.
const LEPSZY = /premium|enhanced|natural|neural|ulepszon|rozszerzon/i, ZWYKLY = /^(samantha|daniel|karen|moira|google|microsoft)\b/i;
const ZART = /\b(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|kathy|ralph|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;
/** Najlepszy głos w danym języku. Tylko z urządzenia (localService), więc żaden tekst nie leci do internetu. */
export function wybierzGlos(glosy, jezyk) {
  const ocena = (v) => (LEPSZY.test(v.name) ? 3 : 0) + (ZWYKLY.test(v.name) ? 1 : 0) - (ZART.test(v.name) ? 5 : 0) + (v.default ? .5 : 0); let naj = null, ile = -99;
  for (const v of glosy) if (v.localService && v.lang.replace('_', '-').toLowerCase().startsWith(jezyk) && ocena(v) > ile) { naj = v; ile = ocena(v); }
  return naj;
}

/** Gdzie w ustawieniach telefonu dodać polski głos. Nazwy z pomocy Google i Apple (grudzień 2026), w języku, w którym telefon ma menu. */
export function jakDodacGlos({ ua = '', jezyk = 'pl', dotyk = 0 } = {}) {
  const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && dotyk > 1), de = /^de/i.test(jezyk);
  if (ios) return de ? { droga: 'Einstellungen ➜ Bedienungshilfen ➜ Lesen & Sprechen ➜ Stimmen ➜ Polnisch', inaczej: 'Na starszym iPhonie zamiast „Lesen & Sprechen” jest „Gesprochene Inhalte”.' } : { droga: 'Ustawienia ➜ Dostępność ➜ Czytaj i mów ➜ Głosy ➜ polski', inaczej: 'Na starszym iPhonie zamiast „Czytaj i mów” jest „Zawartość mówiona”.' };
  if (/Android/.test(ua)) return de ? { droga: 'Einstellungen ➜ Bedienungshilfen ➜ Sprachausgabe ➜ Sprachdaten installieren ➜ Polnisch', inaczej: 'Nie ma tego? W wyszukiwarce ustawień wpisz „Sprachausgabe” albo „Text-zu-Sprache”.' } : { droga: 'Ustawienia ➜ Ułatwienia dostępu ➜ Zamiana tekstu na mowę ➜ Zainstaluj dane głosowe ➜ polski', inaczej: 'Nie ma tego? W wyszukiwarce ustawień wpisz „zamiana tekstu na mowę”.' };
  return { droga: 'Ustawienia urządzenia ➜ mowa albo głosy ➜ dodaj język polski', inaczej: 'Najprościej wpisać „głos” w wyszukiwarce ustawień.' };
}

export class Glos {
  constructor({ usta, slowo = () => {} }) { this.usta = usta; this.slowo = slowo; this.nr = 0; this.szybkosc = 1; this.nieme = 0; this.zRzedu = 0; this.czekajMs = [3000, 4000, 900]; this.#glosy(); }

  /** Musi ruszyć w reakcji na dotknięcie: inaczej przeglądarka nie pozwoli grać. */
  odblokuj() {
    if (!this.ctx) { const K = globalThis.AudioContext || globalThis.webkitAudioContext; if (K) { this.ctx = new K({ latencyHint: 'interactive' }); this.kompresor = this.ctx.createDynamicsCompressor(); this.kompresor.threshold.value = -16; this.kompresor.ratio.value = 3; this.kompresor.connect(this.ctx.destination); } }
    this.ctx?.resume().catch(() => {}); this.#glosy(); this.#rozgrzej();
  }
  /** iPhone i iPad po cichu pomijają speak(), dopóki choć raz nie padnie ono w trakcie dotknięcia (tak działa WebKit). Wystarczy puste zdanie. */
  #rozgrzej() {
    if (this.rozgrzany || !globalThis.GestureEvent || !globalThis.speechSynthesis) return;
    try { const u = new SpeechSynthesisUtterance(''); u.volume = 0; u.lang = 'pl-PL'; speechSynthesis.speak(u); this.rozgrzany = true; } catch { /* spróbujemy przy następnym dotknięciu */ }
  }
  #glosy() {
    try {
      const g = globalThis.speechSynthesis?.getVoices?.() || []; if (!g.length && globalThis.speechSynthesis && !this.czekaNaGlosy) { this.czekaNaGlosy = true; speechSynthesis.addEventListener?.('voiceschanged', () => this.#glosy()); }
      this.pl = wybierzGlos(g, 'pl'); this.en = wybierzGlos(g, 'en'); this.de = wybierzGlos(g, 'de');
    } catch { this.pl = null; }
    return this.pl;
  }
  /** Czy urządzenie umie mówić po polsku. Głos, który dwa razy nie ruszył, odpoczywa minutę: dziecko nie czeka przy każdym zdaniu. */
  maTablet() { return !!this.#glosy() && performance.now() >= (this.odpoczywa || 0); }
  /** Czy urządzenie ma głos w języku dziecka („de”, „en”). */
  maJezyk(j) { this.#glosy(); return (j === 'de' || j === 'en') && !!this[j] && performance.now() >= (this.odpoczywa || 0); }
  /** Całe zdanie w języku dziecka, z komputera (dane) albo głosem urządzenia. Używamy tego tylko przy ważnych sprawach. */
  async powiedzPo(jezyk, tekst, { ton = 1.16, tempo = 1, dane = null } = {}) { const nr = ++this.nr; try { if (dane && this.ctx) return await this.#nagranie(tekst, dane, nr, true); return await this.#tablet(tekst, tekst, nr, ton, PILNE * tempo, jezyk); } catch { return false; } finally { if (nr === this.nr) { this.usta('cisza', 0); this.slowo(-1); } } }
  /** Opis dla dorosłego i testera. */
  opis() { this.#glosy(); return { pl: this.pl?.name || '', de: this.de?.name || '', nieme: this.nieme }; }
  /** Android podaje listę głosów z opóźnieniem. Przy pierwszym zdaniu warto na nią chwilę poczekać, potem już nie. */
  async #doczekaj() { if (this.sprawdzone || this.#glosy() || !globalThis.speechSynthesis) return; this.sprawdzone = true; const t = performance.now(); while (!this.#glosy() && performance.now() - t < this.czekajMs[2]) await spij(40); }

  stop() { this.nr++; this.budzik?.(); try { this.zrodlo?.stop(); } catch { /* już cicho */ } this.zrodlo = null; try { globalThis.speechSynthesis?.cancel(); } catch { /* brak */ } this.usta('cisza', 0); }

  /** dane = odpowiedź /api/glos (ArrayBuffer) albo null. Zwraca true, jeśli doszło do końca. */
  async powiedz(tekst, dane = null, { cicho = false, ton = 1.16, tempo = 1, pilne = false, dalej = false, tylkoNagranie = false } = {}) {
    // W Polanie napisy mają własny zegar. Przy niedostępnym nagraniu
    // zostaje sam napis zamiast przełączenia na głos systemu.
    if (tylkoNagranie && !dane) return false;
    const nr = ++this.nr, widac = naEkran(tekst), drogi = []; let ok = tylkoNagranie ? false : null; if (!cicho && !dane) { await this.#doczekaj(); if (nr !== this.nr) return false; }
    const oddech = dalej && !pilne ? oddechPo(widac) : 0;
    if (!cicho && dane && this.ctx) drogi.push(() => this.#nagranie(widac, dane, nr, false, oddech, !pilne));
    if (!tylkoNagranie && !cicho && this.maTablet()) drogi.push(async () => {
      if (!await this.#tablet(tekst, widac, nr, ton, (pilne ? PILNE : TEMPO) * tempo, null, !pilne)) return false;
      return this.#oddech(nr, oddech);
    });
    // Sam dymek ma już 250 ms na doczytanie.
    if (!tylkoNagranie) drogi.push(() => this.#bezGlosu(widac, nr, (pilne ? .95 : TEMPO) * tempo));
    for (const d of drogi) { try { ok = await d(); break; } catch { if (nr !== this.nr) break; } }
    if (nr === this.nr) { this.usta('cisza', 0); this.slowo(-1); }
    return ok && nr === this.nr;
  }

  // Oś czytania działa także bez wyjścia audio. Trzeci argument pozwala postaci wtedy zamknąć pyszczek.
  #animuj(os, czas, nr, przed = 0, slychac = true) {
    const o = new Odczyt(os); let ost = -2;
    const klatka = () => { if (nr !== this.nr || o.koniec) return; const t = czas(); if (t != null) { const w = o.w(t); this.usta(w.sila ? w.ksztalt : 'cisza', w.sila, slychac); if (w.slowo !== ost) { ost = w.slowo; if (ost >= 0) this.slowo(ost + przed); } } requestAnimationFrame(klatka); };
    requestAnimationFrame(klatka); return () => { o.koniec = true; };
  }
  #czekaj(ms, nr) { return new Promise((r) => { const t = setTimeout(() => { this.budzik = null; r(nr === this.nr); }, ms); this.budzik = () => { clearTimeout(t); this.budzik = null; r(false); }; }); }

  #oddech(nr, ms) {
    if (nr !== this.nr) return false;
    if (ms <= 0) return true;
    this.usta('cisza', 0); this.slowo(-1);
    return this.#czekaj(ms, nr);
  }

  async #nagranie(widac, dane, nr, calosc = false, oddech = 0, frazuj = false) {
    const n = new DataView(dane).getUint32(0, true), opis = JSON.parse(new TextDecoder().decode(new Uint8Array(dane, 4, n))), oryginal = await this.ctx.decodeAudioData(dane.slice(4 + n));
    if (nr !== this.nr) return false; sesjaDzwieku('playback');
    if (this.ctx.state !== 'running') { await Promise.race([this.ctx.resume(), spij(1500)]); if (nr !== this.nr) return false; if (this.ctx.state !== 'running') throw new Error('dźwięk zablokowany'); }      // po telefonie albo Siri iPhone wstrzymuje dźwięk
    const ton = opis.ton || 1;
    // Gotowe wizemy mają własny zegar. Zachowaj też oryginalny przebieg
    // komunikatów pilnych i wypowiedzi przekazanych w całości w innym języku.
    const bufor = frazuj && !opis.usta?.length ? rytmNagrania(this.ctx, oryginal, widac, ton) : oryginal;
    const ms = bufor.duration * 1000, ob = obwiednia(bufor.getChannelData(0), bufor.sampleRate), os = osCzasu(widac, { ms, ob, wizemy: opis.usta, rytm: frazuj && !opis.usta?.length });
    const z = (this.zrodlo = this.ctx.createBufferSource()); z.buffer = bufor; z.playbackRate.value = ton; z.connect(this.kompresor);
    const start = this.ctx.currentTime + .03; z.start(start); this.zaczeto?.(); const opozn = this.ctx.outputLatency || this.ctx.baseLatency || 0;
    const stop = this.#animuj(os, () => { const t = (this.ctx.currentTime - start - opozn) * 1000 * ton; return t < 0 ? null : t; }, nr, calosc ? -9999 : 0);
    let limit;
    const ok = await new Promise((r, nie) => {
      z.onended = () => r(nr === this.nr);
      this.budzik = () => { this.budzik = null; r(false); };
      limit = setTimeout(() => { z.onended = null; try { z.stop(); } catch { /* już cicho */ } nie(new Error('dźwięk wstrzymany')); }, ms / ton + 3000);
    }).finally(() => {
      stop(); clearTimeout(limit); z.onended = null;
      if (this.zrodlo === z) { this.zrodlo = null; this.budzik = null; }
    });
    if (!ok || !oddech) return ok;
    // Dopełnij tylko brakującą ciszę. Zmiana playbackRate przestroiłaby nagranie.
    let i = ob.w.length;
    while (i && ob.w[i - 1] < .05) i--;
    const cisza = (ob.w.length - i) * ob.co / ton;
    return this.#oddech(nr, oddech - cisza);
  }

  async #tablet(tekst, widac, nr, ton, tempo, calosc = null, frazuj = false) {
    // Oznaczenia wymowy i fragmenty w drugim języku zachowują własne granice.
    const frazy = frazuj && !tekst.includes('[[') ? frazyTelefonu(tekst) : [];
    const cz = kawalkiMowy(tekst);
    let kaw;
    if (frazy.length) kaw = frazy.map(f => ({ ...f, jezyk: 'pl' }));
    else if (calosc) kaw = [{ jezyk: calosc, tekst }];
    else if (this.en && cz.some(c => c.jezyk === 'en')) kaw = cz;
    else kaw = [{ jezyk: 'pl', tekst: poPolsku(tekst) }];
    let pierwszy = true, slow = 0;
    for (const c of kaw) {
      const obcy = c.jezyk !== 'pl', mowa = obcy ? c.tekst : doCzytania(c.tekst), nowe = () => { const u = new SpeechSynthesisUtterance(mowa); u.voice = this[c.jezyk] || this.pl; u.lang = u.voice.lang; u.pitch = Math.min(2, (1 + (ton - 1) * 2.4) * (c.znak === '?' ? 1.035 : 1)); u.rate = tempo; return u; };
      const widoczny = kaw.length === 1 ? widac : c.tekst, plan = czasMowy(mowa, tempo * this.szybkosc), os = osCzasu(widoczny, { ms: plan }), przed = slow; let t0 = null, stop = null; slow += os.slowa.length;
      // Po przygotowaniu osi oddaj kolejkę czekającemu dotknięciu. Odblokowanie iOS zostaje w samym geście.
      if (pierwszy) { await spij(0); if (nr !== this.nr) return false; }
      const ok = await this.#zdanie(nowe, plan, nr, () => { t0 = performance.now(); if (pierwszy) this.zaczeto?.(); pierwszy = false; stop = this.#animuj(os, () => performance.now() - t0, nr, calosc ? -9999 : przed); });
      stop?.(); if (nr !== this.nr) return false; if (ok == null) { this.nieme++; if (++this.zRzedu > 1) this.odpoczywa = performance.now() + 60000; throw new Error('głos tabletu'); } this.zRzedu = 0; if (t0 != null && plan > 1500) this.szybkosc = Math.min(1.8, Math.max(.6, this.szybkosc * .5 + (.5 * this.szybkosc * plan) / Math.max(300, performance.now() - t0)));
      if (c.pauza && !await this.#oddech(nr, c.pauza)) return false;
    }
    return true;
  }

  /** Jedno zdanie głosem urządzenia. Gdy w telefonie głos nie ruszy, próbuje drugi raz. true: do końca, false: przerwane, null: nie wyszło. */
  #zdanie(nowe, plan, nr, ruszyl) {
    const s = speechSynthesis;
    return new Promise((r) => {
      let gra = false, proba = 0, czeka = 0;
      const pusc = () => { const u = this.wypowiedz; this.wypowiedz = null; if (u) u.onstart = u.onend = u.onerror = null; }, koniec = (w) => { clearTimeout(czeka); clearTimeout(limit); pusc(); this.budzik = null; r(w); };
      const drugi = () => { clearTimeout(czeka); if (nr !== this.nr) return koniec(false); if (proba > 1) return koniec(null); pusc(); s.cancel(); mow(); };
      const mow = () => {
        const u = (this.wypowiedz = nowe()); proba++;                     // wypowiedź musi być w polu: przeglądarka umie ją sprzątnąć przed zdarzeniem „koniec”
        u.onstart = () => { if (!gra) { gra = true; clearTimeout(czeka); ruszyl(); } }; u.onend = () => koniec(true); u.onerror = (e) => (gra || e.error === 'not-allowed' ? koniec(null) : drugi());
        czeka = setTimeout(drugi, this.czekajMs[proba - 1]); s.speak(u);
      };
      const limit = setTimeout(() => { s.cancel(); koniec(gra || null); }, plan * 2.5 + 9000); this.budzik = () => koniec(false); mow();
    });
  }

  async #bezGlosu(widac, nr, tempo) { const ms = czasMowy(widac, tempo), t0 = performance.now(); this.zaczeto?.(); const stop = this.#animuj(osCzasu(widac, { ms }), () => performance.now() - t0, nr, 0, false), ok = await this.#czekaj(ms + 250, nr); stop(); return ok; }

  /** Sygnał mieści się w pierwszych 340 ms pomijanych przez mikrofon. */
  plim(wGore = true) { this.#nuty(wGore ? [587, 784] : [784, 587], .095, .075, .16, 1); }
  /** Na mecie gra zgłasza punkt i wygraną w tej samej klatce. Daj wybrzmieć punktowi. */
  hura() { this.#nuty([392, 494, 660], .062, .055, .185, .9, (this.ostatniPunkt ?? -1) + .08); }
  punkt(n = 0) {
    if (this.ctx?.state !== 'running') return;
    const teraz = this.ctx.currentTime;
    if (teraz - (this.ostatniPunkt ?? -1) < .035) return; // kilka trafień naraz brzmi jak jedno
    this.ostatniPunkt = teraz;
    this.#nuty([415 + 38 * (n % 8)], 0, .062, .135, 1.22);
  }
  ojej() { this.#nuty([330, 247], .09, .065, .18); }
  tik(start) { this.#nuty([start ? 660 : 440], 0, .06, start ? .18 : .1, start ? .8 : 1.12); }
  puk() { this.#nuty([225], 0, .055, .055, 2.4); }

  /** Krótkie stuknięcie, które łagodnie zmienia wysokość i wygasa do zera. */
  #nuty(tony, co, glosno, ile, od = 1.06, najwczesniej = 0) {
    if (this.ctx?.state !== 'running') return;
    const t = Math.max(this.ctx.currentTime, najwczesniej);
    for (const [i, f] of tony.entries()) {
      const o = this.ctx.createOscillator(), g = this.ctx.createGain(), s = t + i * co;
      o.frequency.setValueAtTime(f * od, s);
      o.frequency.exponentialRampToValueAtTime(f, s + .055);
      g.gain.setValueAtTime(0, s);
      g.gain.linearRampToValueAtTime(glosno, s + .012);
      g.gain.exponentialRampToValueAtTime(.0005, s + ile);
      g.gain.linearRampToValueAtTime(0, s + ile + .01);
      o.connect(g).connect(this.ctx.destination);
      o.start(s);
      o.stop(s + ile + .01);
    }
  }
}
