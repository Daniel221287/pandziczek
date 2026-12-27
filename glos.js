// Głos Pandziczka: nagranie z serwera domowego, a gdy go nie ma, polski głos wbudowany w tablet.
// Zawsze razem z ruchem pyszczka i podświetlaniem słów.
import { osCzasu, obwiednia, Odczyt, czasMowy } from './usta.js';
import { naEkran, kawalkiMowy, doCzytania, poPolsku } from './wspolne/tekst.js';
import { sesjaDzwieku } from './mikrofon.js';

const spij = (ms) => new Promise((r) => setTimeout(r, ms));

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
  async powiedzPo(jezyk, tekst, { ton = 1.16, tempo = 1, dane = null } = {}) { const nr = ++this.nr; try { if (dane && this.ctx) return await this.#nagranie(tekst, dane, nr, true); return await this.#tablet(tekst, tekst, nr, ton, tempo, jezyk); } catch { return false; } finally { if (nr === this.nr) { this.usta('cisza', 0); this.slowo(-1); } } }
  /** Opis dla dorosłego i testera. */
  opis() { this.#glosy(); return { pl: this.pl?.name || '', de: this.de?.name || '', nieme: this.nieme }; }
  /** Android podaje listę głosów z opóźnieniem. Przy pierwszym zdaniu warto na nią chwilę poczekać, potem już nie. */
  async #doczekaj() { if (this.sprawdzone || this.#glosy() || !globalThis.speechSynthesis) return; this.sprawdzone = true; const t = performance.now(); while (!this.#glosy() && performance.now() - t < this.czekajMs[2]) await spij(40); }

  stop() { this.nr++; this.budzik?.(); try { this.zrodlo?.stop(); } catch { /* już cicho */ } this.zrodlo = null; try { globalThis.speechSynthesis?.cancel(); } catch { /* brak */ } this.usta('cisza', 0); }

  /** dane = odpowiedź /api/glos (ArrayBuffer) albo null. Zwraca true, jeśli doszło do końca. */
  async powiedz(tekst, dane = null, { cicho = false, ton = 1.16, tempo = 1 } = {}) {
    const nr = ++this.nr, widac = naEkran(tekst), drogi = []; let ok = null; if (!cicho && !dane) { await this.#doczekaj(); if (nr !== this.nr) return false; }
    if (!cicho && dane && this.ctx) drogi.push(() => this.#nagranie(widac, dane, nr)); if (!cicho && this.maTablet()) drogi.push(() => this.#tablet(tekst, widac, nr, ton, tempo));
    drogi.push(() => this.#bezGlosu(widac, nr, tempo));                    // zawsze zostaje dymek i ruch pyszczka
    for (const d of drogi) { try { ok = await d(); break; } catch { if (nr !== this.nr) break; } }
    if (nr === this.nr) { this.usta('cisza', 0); this.slowo(-1); }
    return ok && nr === this.nr;
  }

  #animuj(os, czas, nr, przed = 0) {
    const o = new Odczyt(os); let ost = -2;
    const klatka = () => { if (nr !== this.nr || o.koniec) return; const t = czas(); if (t != null) { const w = o.w(t); this.usta(w.sila ? w.ksztalt : 'cisza', w.sila); if (w.slowo !== ost) { ost = w.slowo; if (ost >= 0) this.slowo(ost + przed); } } requestAnimationFrame(klatka); };
    requestAnimationFrame(klatka); return () => { o.koniec = true; };
  }
  #czekaj(ms, nr) { return new Promise((r) => { const t = setTimeout(() => { this.budzik = null; r(nr === this.nr); }, ms); this.budzik = () => { clearTimeout(t); this.budzik = null; r(false); }; }); }

  async #nagranie(widac, dane, nr, calosc = false) {
    const n = new DataView(dane).getUint32(0, true), opis = JSON.parse(new TextDecoder().decode(new Uint8Array(dane, 4, n))), bufor = await this.ctx.decodeAudioData(dane.slice(4 + n));
    if (nr !== this.nr) return false; sesjaDzwieku('playback');
    if (this.ctx.state !== 'running') { await Promise.race([this.ctx.resume(), spij(1500)]); if (nr !== this.nr) return false; if (this.ctx.state !== 'running') throw new Error('dźwięk zablokowany'); }      // po telefonie albo Siri iPhone wstrzymuje dźwięk
    const ton = opis.ton || 1, ms = bufor.duration * 1000, os = osCzasu(widac, { ms, ob: obwiednia(bufor.getChannelData(0), bufor.sampleRate), wizemy: opis.usta });
    const z = (this.zrodlo = this.ctx.createBufferSource()); z.buffer = bufor; z.playbackRate.value = ton; z.connect(this.kompresor);
    const start = this.ctx.currentTime + .03; z.start(start); this.zaczeto?.(); const opozn = this.ctx.outputLatency || this.ctx.baseLatency || 0;
    const stop = this.#animuj(os, () => { const t = (this.ctx.currentTime - start - opozn) * 1000 * ton; return t < 0 ? null : t; }, nr, calosc ? -9999 : 0);
    const ok = await new Promise((r, nie) => { z.onended = () => r(nr === this.nr); this.budzik = () => { this.budzik = null; r(false); }; setTimeout(() => { z.onended = null; try { z.stop(); } catch { /* już cicho */ } nie(new Error('dźwięk wstrzymany')); }, ms / ton + 3000); }).finally(stop); this.budzik = null; return ok;
  }

  async #tablet(tekst, widac, nr, ton, tempo, calosc = null) {
    const cz = kawalkiMowy(tekst), kaw = calosc ? [{ jezyk: calosc, tekst }] : this.en && cz.some((c) => c.jezyk === 'en') ? cz : [{ jezyk: 'pl', tekst: poPolsku(tekst) }];
    let pierwszy = true, slow = 0;
    for (const c of kaw) {
      const obcy = c.jezyk !== 'pl', mowa = obcy ? c.tekst : doCzytania(c.tekst), nowe = () => { const u = new SpeechSynthesisUtterance(mowa); u.voice = this[c.jezyk] || this.pl; u.lang = u.voice.lang; u.pitch = Math.min(2, 1 + (ton - 1) * 2.4); u.rate = .96 * tempo; return u; };
      const widoczny = kaw.length === 1 ? widac : c.tekst, plan = czasMowy(mowa, .96 * tempo * this.szybkosc), os = osCzasu(widoczny, { ms: plan }), przed = slow; let t0 = null, stop = null; slow += os.slowa.length;
      const ok = await this.#zdanie(nowe, plan, nr, () => { t0 = performance.now(); if (pierwszy) this.zaczeto?.(); pierwszy = false; stop = this.#animuj(os, () => performance.now() - t0, nr, calosc ? -9999 : przed); });
      stop?.(); if (nr !== this.nr) return false; if (ok == null) { this.nieme++; if (++this.zRzedu > 1) this.odpoczywa = performance.now() + 60000; throw new Error('głos tabletu'); } this.zRzedu = 0; if (t0 != null && plan > 1500) this.szybkosc = Math.min(1.8, Math.max(.6, this.szybkosc * .5 + (.5 * this.szybkosc * plan) / Math.max(300, performance.now() - t0)));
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

  async #bezGlosu(widac, nr, tempo) { const ms = czasMowy(widac, .95 * tempo), t0 = performance.now(); this.zaczeto?.(); const stop = this.#animuj(osCzasu(widac, { ms }), () => performance.now() - t0, nr), ok = await this.#czekaj(ms + 250, nr); stop(); return ok; }

  /** Ciche „plim” na początku i końcu słuchania, żeby dziecko wiedziało, kiedy mówić. */
  plim(wGore = true) { this.#nuty(wGore ? [660, 880] : [740, 560], .09, .09, .16); }
  /** Dobra odpowiedź: trzy krótkie nutki w górę, ciszej od głosu Pandziczka. */
  hura() { this.#nuty([784, 988, 1319], .075, .07, .3, 'triangle'); }
  /** Gra: punkt (coraz wyższy ton), strata serduszka i odliczanie. */
  punkt(n = 0) { this.#nuty([587 + 44 * (n % 8), 880 + 66 * (n % 8)], .05, .07, .16, 'triangle'); }
  ojej() { this.#nuty([330, 247], .09, .08, .2); }
  tik(start) { this.#nuty([start ? 880 : 494], 0, .07, start ? .24 : .1); }
  /** Dotknięcie klawisza albo Pandziczka. */
  puk() { this.#nuty([520], 0, .05, .07); }
  #nuty(l, co, glosno, ile, typ = 'sine') {
    if (!this.ctx || this.ctx.state !== 'running') return; const t = this.ctx.currentTime;
    for (const [i, f] of l.entries()) { const o = this.ctx.createOscillator(), g = this.ctx.createGain(), s = t + i * co; o.type = typ; o.frequency.value = f; g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(glosno, s + .015); g.gain.exponentialRampToValueAtTime(.0005, s + ile); o.connect(g).connect(this.ctx.destination); o.start(s); o.stop(s + ile + .02); }
  }
}
