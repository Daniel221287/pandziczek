// Słuch w samym telefonie, bez domowego komputera. Dorosły pobiera go raz, potem działa bez sieci, a głos dziecka nie opuszcza urządzenia.
import { OPIS } from './ucho-opis.js';
import { Mikrofon } from './mikrofon.js';
import { drugieSluchanie, przygotuj } from './wspolne/domysl.js';
import { bezDuchow } from './wspolne/uslyszane.js';
import { RobotnikTelefonu, wbudowane } from './ucho-telefon.js';

/** Osobna pamięć podręczna. Nazwa nie zaczyna się od „pandziczek-”, więc aktualizacja aplikacji (sw.js) jej nie kasuje i słuch pobiera się tylko raz. */
export const SCHOWEK = 'ucho-pandziczka';
const NOTATKA = 'pandziczek-ucho', PODPOWIEDZ = 'Pandziczek, Pandziczku.', LIMIT_MS = 45000, WOLNO_MS = 6000;          // podpowiedź to tylko imię: dłuższa potrafi wrócić jako zmyślony tekst
// Najmniejszy program WebAssembly z instrukcjami SIMD (iPhone od iOS 16.4, Chrome od 91). Bez nich słuch byłby kilka razy wolniejszy, więc go nie proponujemy.
export const SIMD = Uint8Array.of(0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11);
const notatka = { wez() { try { return JSON.parse(localStorage.getItem(NOTATKA)) || {}; } catch { return {}; } }, daj(d) { try { localStorage.setItem(NOTATKA, JSON.stringify({ ...this.wez(), ...d })); } catch { /* okno prywatne */ } }, czysc() { try { localStorage.removeItem(NOTATKA); } catch { /* nic */ } } };
/** W aplikacji na Androida słuch jest od razu na miejscu, więc zapamiętujemy tylko, że dorosły go włączył. */
const zgoda = { jest() { try { return localStorage.getItem('pandziczek-ucho-wlaczone') === 'tak'; } catch { return false; } }, daj(w) { try { w ? localStorage.setItem('pandziczek-ucho-wlaczone', 'tak') : localStorage.removeItem('pandziczek-ucho-wlaczone'); } catch { /* okno prywatne */ } } };
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
const RODZAJ = { js: 'text/javascript', wasm: 'application/wasm', bin: 'application/octet-stream' };
export class BladUcha extends Error { constructor(kod) { super(kod); this.kod = kod; } }

export class Ucho extends EventTarget {
  /** stan: brak ➜ pobiera ➜ jest (śpi na dysku) ➜ budzi ➜ dziala; blad, gdy telefon nie daje rady */
  constructor(opis = OPIS) {
    super(); this.opis = opis; this.wbudowane = wbudowane(); this.stan = 'brak'; this.postep = 0; this.czekaja = new Map(); this.nr = 0; this.watki = 0; this.czasy = [];
    globalThis.addEventListener?.('pagehide', () => { if (this.stan === 'budzi') notatka.daj({ budzenia: 0 }); });      // ktoś po prostu zamknął stronę: to nie jest słaby telefon
  }
  /** Powód, dla którego to urządzenie na pewno nie będzie słuchać samo, albo null. */
  static przeszkoda() {
    if (!Mikrofon.mozliwy()) return 'mikrofon'; if (wbudowane()) return null; if (!globalThis.Worker || !globalThis.caches || !globalThis.crypto?.subtle || !globalThis.WebAssembly) return 'stary';
    try { return WebAssembly.validate(SIMD) ? null : 'stary'; } catch { return null; }                 // strona może nie mieć prawa pytać; robotnik sprawdzi to jeszcze raz przed pobraniem
  }
  get pliki() { return this.opis ? [...this.opis.silnik, ...this.opis.model] : []; }
  get mb() { return Math.ceil(this.pliki.reduce((a, p) => a + p[1], 0) / 1e6); }
  get gotowe() { return ['jest', 'budzi', 'dziala'].includes(this.stan); }
  adres([nazwa, , suma]) { return new URL(`${nazwa}?${suma.slice(0, 12)}`, document.baseURI).href; }
  #zmien(stan) { if (this.stan === stan) return; this.stan = stan; this.dispatchEvent(new Event('zmiana')); }
  #dalej(ile) { this.postep = ile; this.dispatchEvent(new Event('postep')); }

  // ---- pliki na dysku telefonu
  async #brakuje() { const p = await caches.open(SCHOWEK), jest = new Set((await p.keys()).map((q) => q.url)); return this.pliki.filter((x) => !jest.has(this.adres(x))); }
  /** Czy słuch jest już pobrany? Po aktualizacji aplikacji może brakować samego silnika: to mało, więc dociąga się po cichu. */
  sprawdz() {
    return (this.sprawdzone ||= (async () => {
      if (!this.opis || Ucho.przeszkoda()) return; if (this.wbudowane) { if (this.stan === 'brak' && zgoda.jest()) this.#zmien('jest'); return; } const b = await this.#brakuje(); if (this.stan !== 'brak') return;
      if (!b.length) this.#zmien('jest'); else if (b.length < this.pliki.length && b.reduce((a, x) => a + x[1], 0) < 6e6) await this.pobierz();
    })().catch(() => {}));
  }
  /** Pobiera kawałek po kawałku i sprawdza sumę każdego. Przerwane pobieranie zaczyna potem od tego, czego brakuje. */
  async pobierz() {
    if (this.stan === 'pobiera') return; if (this.wbudowane) { zgoda.daj(true); notatka.czysc(); this.postep = 1; return this.#zmien('jest'); } this.uspij(); this.abort = new AbortController(); this.postep = 0; this.#zmien('pobiera'); const razem = this.pliki.reduce((a, x) => a + x[1], 0);
    try {
      await this.#umie(); const b = await this.#brakuje(), p = await caches.open(SCHOWEK); let jest = razem - b.reduce((a, x) => a + x[1], 0); this.#dalej(jest / razem);
      const o = await navigator.storage?.estimate?.().catch(() => null); if (o?.quota && o.quota - o.usage < (razem - jest) * 1.1) throw new BladUcha('brak-miejsca');
      for (const x of b) {
        const [nazwa, ile, suma] = x, k = await this.#kawalek(this.adres(x), (n) => this.#dalej((jest + Math.min(n, ile)) / razem)); if (hex(await crypto.subtle.digest('SHA-256', await k.arrayBuffer())) !== suma) throw new BladUcha('zla-suma');
        try { await p.put(this.adres(x), new Response(k, { headers: { 'content-type': RODZAJ[nazwa.split('.').pop()] || RODZAJ.bin } })); } catch { throw new BladUcha('brak-miejsca'); } this.#dalej((jest += ile) / razem);
      }
      const nasze = new Set(this.pliki.map((x) => this.adres(x))); for (const q of await p.keys()) if (!nasze.has(q.url)) await p.delete(q);              // stary silnik albo stary model
      navigator.storage?.persist?.().catch(() => {}); notatka.czysc(); this.#zmien('jest');
    } catch (e) { const kod = this.abort.signal.aborted ? 'przerwane' : e.kod || 'siec'; this.#zmien('brak'); throw new BladUcha(kod); }
  }
  przerwijPobieranie() { this.abort?.abort(); }
  async #kawalek(adres, postep) {
    const o = await fetch(adres, { signal: this.abort.signal, cache: 'no-store' }); if (!o.ok) throw new BladUcha('siec'); if (!o.body?.getReader) return o.blob();
    const cz = o.body.getReader(), k = []; let n = 0; for (;;) { const { done, value } = await cz.read(); if (done) return new Blob(k); k.push(value); postep(n += value.length); }
  }
  async usun() { this.przerwijPobieranie(); this.uspij(); notatka.czysc(); if (this.wbudowane) zgoda.daj(false); else await caches.delete(SCHOWEK).catch(() => {}); this.#zmien('brak'); }

  // ---- praca
  #robotnik() {
    const r = (this.r = this.wbudowane ? new RobotnikTelefonu() : new Worker('ucho-robotnik.js')); r.onerror = (e) => { e.preventDefault?.(); if (this.r === r) { this.#padlo('uszy'); if (this.gotowe) this.#zmien('blad'); } };
    r.onmessage = ({ data: d }) => { const c = this.czekaja.get(d.nr); this.czekaja.delete(d.nr); if (c) d.blad ? c.nie(new Error(d.blad)) : c.tak(d.wynik); }; return r;
  }
  #prosba(co, dane = {}, przekaz = []) { return new Promise((tak, nie) => { const nr = ++this.nr; this.czekaja.set(nr, { tak, nie }); this.r.postMessage({ co, nr, ...dane }, przekaz); }); }
  #padlo(kod) { for (const { nie } of this.czekaja.values()) nie(new BladUcha(kod)); this.czekaja.clear(); this.r?.terminate(); this.r = this.budzenie = null; }
  /** Zanim dorosły pobierze 80 MB: czy ten telefon w ogóle uruchomi taki program? */
  async #umie() { this.#robotnik(); let w = null; try { w = await this.#prosba('umiesz', { simd: SIMD }); } catch { /* nie umie */ } this.#padlo('uszy'); if (!w?.simd) throw new BladUcha('stary'); }
  /** Wczytuje model do pamięci telefonu. Gdy telefon trzy razy tego nie przeżył i przeglądarka zamknęła stronę, czwarty raz już sam nie próbuje. */
  obudz() { return (this.budzenie ||= this.#obudz().catch((e) => { const kod = e.kod || 'uszy'; this.#padlo(kod); if (kod !== 'przerwane') this.#zmien('blad'); throw new BladUcha(kod); })); }
  async #obudz() {
    if (!this.gotowe) throw new BladUcha('przerwane'); const z = notatka.wez(), proby = (z.budzenia || 0) + 1; if (proby > 3) throw new BladUcha('za-slaby'); notatka.daj({ budzenia: proby }); this.#zmien('budzi'); this.#robotnik();
    const pliki = this.wbudowane ? {} : { adresy: Object.fromEntries(this.opis.silnik.map((x) => [x[0].split('/').pop(), this.adres(x)])), model: this.opis.model.map((x) => this.adres(x)), schowek: SCHOWEK }, w = await this.#prosba('wczytaj', { ...pliki, ile: z.watki || 0 });
    this.watki = w.watki; this.pamiecMB = w.pamiecMB;
    if (w.watki > 1 && !z.watki) { const rdzenie = Math.max(2, navigator.hardwareConcurrency || 4), m = await this.#prosba('zmierz', { proby: [2, 3, 4].filter((n) => n <= rdzenie) }); this.watki = m.watki; notatka.daj({ watki: m.watki }); }
    notatka.daj({ budzenia: 0 }); this.#zmien('dziala'); setTimeout(przygotuj, 50);                     // spis zdań do drugiego słuchania, zanim ktoś coś powie
  }
  /** Zwalnia pamięć telefonu. Pliki zostają na dysku. */
  uspij() { this.#padlo('przerwane'); if (['budzi', 'dziala'].includes(this.stan)) { notatka.daj({ budzenia: 0 }); this.#zmien('jest'); } }
  /** Dorosły chce spróbować jeszcze raz po kłopocie. */
  odNowa() { this.uspij(); notatka.czysc(); if (this.stan === 'blad') this.#zmien('jest'); return this.obudz(); }

  /** wav: jedno nagranie 16 kHz z mikrofonu. drugi: język domu dziecka, na przykład 'de'. teraz: napisy na przyciskach, bo dziecko często mówi właśnie to (null: nie zgaduj, Pandziczek czeka na imię albo na treść do zapisania).
      Zwraca { tekst, jezyk, ms }, a gdy trzeba dopytać, także moze: { z: zdanie, co: znaczenie }. */
  async rozpoznaj(wav, { drugi = '', teraz = [] } = {}) {
    const x = new Int16Array(wav, 44); if (x.length < 4000) { x.fill(0); return { tekst: '', ms: 0 }; } const pcm = Float32Array.from(x, (v) => v / 32768); x.fill(0); let zaDlugo = false;
    const stop = setTimeout(() => { zaDlugo = true; this.#padlo('za-wolno'); if (this.gotowe) this.#zmien('jest'); }, LIMIT_MS);
    try {
      await this.obudz(); const w = await this.#prosba('slysz', { pcm, jezyk: 'pl', drugi, podpowiedz: PODPOWIEDZ }, [pcm.buffer]), tekst = bezDuchow(w.tekst); let ms = w.ms;
      const o = w.jezyk !== 'pl' ? { tekst } : await drugieSluchanie({ tekst, pewnosc: w.pewnosc }, ms < WOLNO_MS ? teraz : null, (zdania) => this.#prosba('ocen', { zdania, jezyk: 'pl', podpowiedz: PODPOWIEDZ }).then((d) => { ms += d.ms; return d.oceny; }, (e) => { if (e.kod) throw e; return null; }));
      this.czasy.push(ms); if (this.czasy.length > 30) this.czasy.shift(); return { ...o, jezyk: w.jezyk, ms };
    } catch (e) { throw zaDlugo ? new BladUcha('za-wolno') : e.kod ? e : new BladUcha('uszy'); } finally { clearTimeout(stop); }
  }
  /** Dla opinii testera: jak szybko słyszy ten telefon. Bez treści. */
  raport() { const c = [...this.czasy].sort((a, b) => a - b); return { stan: this.stan, watki: this.watki, ms: c.length ? c[c.length >> 1] : 0, ile: c.length }; }
}
/** Wydanie dla rodzin ma w sobie słuch tylko wtedy, gdy ktoś dołączył do niego model (npm run ucho). */
export const uchoTelefonu = () => (OPIS ? new Ucho() : null);
