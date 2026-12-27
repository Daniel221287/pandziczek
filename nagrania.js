// Własny głos Pandziczka na stronie: gotowe nagrania jego zdań (robi je narzedzia/nagrania). Telefon niczego nie liczy i nic nie wysyła.
// Części pobierają się zawsze w tej samej kolejności i w całości, więc serwer nie wie, o czym rozmawia dziecko. Czego nie nagraliśmy, mówi głos telefonu.
import { OPIS } from './nagrania-opis.js';
import { bezImienia, jednostki, numer } from './wspolne/nagrane.js';

/** Osobna pamięć podręczna, jak przy słuchu: nowa wersja aplikacji jej nie kasuje, więc głos pobiera się raz. */
export const SCHOWEK = 'glos-pandziczka';
const PONOW = [4000, 15000, 60000], hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
const RODZAJ = { js: 'text/javascript', bin: 'application/octet-stream' };
const WBUDOWANE = !!globalThis.document?.documentElement?.dataset?.apk;            // w aplikacji na Androida nagrania są w środku, nie ma czego pobierać
const umie = () => !!(globalThis.Worker && globalThis.WebAssembly && globalThis.caches && globalThis.crypto?.subtle && globalThis.AudioContext);

export class Nagrania extends EventTarget {
  constructor(opis = OPIS, { robotnik = () => new Worker('nagrania-robotnik.js') } = {}) { super(); Object.assign(this, { opis, nowyRobotnik: robotnik, tomy: [], spis: null, ost: new Map(), czeka: new Map(), nr: 0, bledy: 0, proba: 0, praca: null, imiona: () => [] }); }
  /** Czy to urządzenie ma już spis i pierwszą część, a rozpakowywanie działa. */
  get dziala() { return !!this.spis && !!this.r && this.tomy.some(Boolean) && this.bledy < 3; }
  get mb() { return this.opis ? Math.round(this.opis.tomy.reduce((a, x) => a + x[1], 0) / 1e6) : 0; }
  /** Ile z całości jest już w telefonie, 0–1. */
  get postep() { const o = this.opis?.tomy || [], r = o.reduce((a, x) => a + x[1], 0); return r ? o.reduce((a, x, i) => a + (this.tomy[i] ? x[1] : 0), 0) / r : 0; }

  // ---- pobieranie
  /** Rusza samo w tle. Najpierw spis i mała część z powitaniem, potem reszta. Przy włączonym oszczędzaniu danych pobiera tylko początek, chyba że dorosły powie inaczej. */
  przygotuj({ calosc = false } = {}) { this.calosc ||= calosc; return (this.praca ||= this.#pobierz().then(() => { this.proba = 0; }, () => { this.praca = null; if (this.proba < PONOW.length) setTimeout(() => this.przygotuj(), PONOW[this.proba++]); else globalThis.addEventListener?.('online', () => { this.proba = 0; this.przygotuj(); }, { once: true }); })); }
  async #pobierz() {
    if (!this.opis || !umie()) return; const { spis, dekoder, tomy } = this.opis;
    const [s, , pierwszy] = await Promise.all([spis, dekoder, tomy[0]].map((x) => this.#plik(x))); if (!this.spis) this.#czytaj(await s.arrayBuffer()); if (!this.r) this.#ruszaj(this.#adres(dekoder)); this.tomy[0] = pierwszy;
    for (const [i, x] of tomy.entries()) { if (this.tomy[i]) continue; if (!this.calosc && globalThis.navigator?.connection?.saveData) { this.praca = null; return; } if (i === 1) await this.#niePchajSie(); this.tomy[i] = await this.#plik(x); }
    if (WBUDOWANE) return; const p = await caches.open(SCHOWEK), nasze = new Set([spis, dekoder, ...tomy].map((x) => this.#adres(x))); for (const q of await p.keys()) if (!nasze.has(q.url)) await p.delete(q);                       // części, których nowa wersja już nie używa
  }
  /** Przy pierwszym otwarciu najpierw niech się wczyta sama aplikacja. */
  #niePchajSie() { return Promise.race([globalThis.navigator?.serviceWorker?.ready || Promise.resolve(), new Promise((r) => setTimeout(r, 20000))]); }
  #adres([nazwa, , suma]) { return new URL(`${nazwa}?${suma.slice(0, 12)}`, document.baseURI).href; }
  async #plik(x) {
    const adres = this.#adres(x); if (WBUDOWANE) return (await fetch(adres)).blob(); const p = await caches.open(SCHOWEK).catch(() => null), jest = await p?.match(adres); if (jest) return jest.blob();
    const o = await fetch(adres, { cache: 'no-store' }); if (!o.ok) throw new Error('siec'); const b = await o.arrayBuffer(); if (hex(await crypto.subtle.digest('SHA-256', b)) !== x[2]) throw new Error('zla-suma');
    const k = new Response(b, { headers: { 'content-type': RODZAJ[x[0].split('.').pop()] || RODZAJ.bin } }); try { await p.put(adres, k.clone()); return (await p.match(adres)).blob(); } catch { return k.blob(); }            // okno prywatne albo pełna pamięć: zostaje do zamknięcia strony
  }
  /** Spis: numery ułożone rosnąco (16 i 32 bity), a potem tom, miejsce i długość każdego nagrania. */
  #czytaj(b) { const d = new DataView(b), n = d.getUint32(4, true), a = (8 + n * 2 + 3) & ~3; if (d.getUint32(0, true) !== 1 || b.byteLength !== a + n * 10) throw new Error('zly-spis'); this.spis = { n, gora: new Uint16Array(b, 8, n), dol: new Uint32Array(b, a, n), gdzie: new Uint8Array(b, a + n * 4) }; }

  // ---- mówienie
  #nr(jezyk, zdanie) { const [g, d] = numer(jezyk, zdanie), { n, gora, dol } = this.spis; let a = 0, b = n - 1; while (a <= b) { const s = (a + b) >> 1, r = gora[s] - g || dol[s] - d; if (!r) return s; if (r < 0) a = s + 1; else b = s - 1; } return -1; }
  #gdzie(i) { const g = this.spis.gdzie, p = i * 6; return { tom: this.tomy[g[p]], od: g[p + 1] | (g[p + 2] << 8) | (g[p + 3] << 16), ile: g[p + 4] | (g[p + 5] << 8) }; }
  /** Nagrania wszystkich zdań wypowiedzi albo null, gdy choć jednego brakuje. Imion nie nagrywamy: zamiast „Cześć, Zosiu!” słychać „Cześć!”. */
  #znajdz(tekst, jezyk, dokladnie) {
    if (!this.dziala) return null; const w = [], imiona = dokladnie ? [] : this.imiona(); let czego = 0;
    for (const [j, z] of jednostki(tekst, jezyk)) { czego++; let i = this.#nr(j, z); if (i < 0) { const b = bezImienia(z, imiona); if (!b) continue; i = b === z ? -1 : this.#nr(j, b); } if (i < 0 || !this.#gdzie(i).tom) return null; w.push({ i, z }); }
    return czego && w.length ? w : null;
  }
  ma(tekst, jezyk = '') { return !!this.#znajdz(tekst, jezyk); }
  /** Ta sama postać co z domowego komputera: długość opisu, opis i wav. null: mówi głos telefonu. */
  async daj(tekst, { jezyk = '', dokladnie = false } = {}) {
    const w = this.#znajdz(tekst, jezyk, dokladnie); if (!w) return null; const t0 = performance.now();
    try {
      const cz = await Promise.all(w.map(async ({ i, z }) => { const { tom, od, ile } = this.#gdzie(i); return { dane: await tom.slice(od, od + ile).arrayBuffer(), ost: this.ost.get(i) ?? -1, i, koniec: /[.!?…,:]/.exec(z.replace(/["”)\s]+$/, '').slice(-1))?.[0] || '' }; }));
      const nr = ++this.nr, o = await new Promise((tak, nie) => { this.czeka.set(nr, { tak, nie }); setTimeout(() => { if (this.czeka.delete(nr)) nie(new Error('dlugo')); }, 6000); this.r.postMessage({ nr, cz }, cz.map((c) => c.dane)); });
      for (const [k, c] of cz.entries()) this.ost.set(c.i, o.ktore[k]); this.bledy = 0; this.ile = { ms: Math.round(performance.now() - t0), dzwiek: o.ms }; return o.dane;
    } catch { this.bledy++; return null; }
  }
  #ruszaj(dekoder) {
    const r = (this.r = this.nowyRobotnik()), padl = () => { if (this.r !== r) return; this.r = null; for (const c of this.czeka.values()) c.nie(new Error('robotnik')); this.czeka.clear(); };
    r.onerror = (e) => { e.preventDefault?.(); padl(); }; r.onmessage = ({ data: d }) => { if (d.padl) return padl(); const c = this.czeka.get(d.nr); this.czeka.delete(d.nr); if (c) d.blad ? c.nie(new Error(d.blad)) : c.tak(d); }; r.postMessage({ dekoder });
  }
  przerwij() { /* rozpakowanie zdania trwa ułamek sekundy, nie ma czego przerywać */ }
  /** Jedno zdanie dla dorosłego i testera. */
  opisz() { return `własny, z nagrań: ${this.tomy.filter(Boolean).length} z ${this.opis.tomy.length} części${this.ile ? ` (${this.ile.ms} ms na ${this.ile.dzwiek} ms mowy)` : ''}`; }
}
/** Aplikacja na Androida: gotowe nagranie, gdy jest (od razu i bez liczenia), a resztę mówi telefon tym samym głosem. */
export class Razem {
  constructor(nagrane, liczone) { Object.assign(this, { nagrane, liczone }); }
  get dziala() { return this.liczone.dziala; } ma() { return this.liczone.dziala; }
  async daj(tekst, o) { return (await this.nagrane.daj(tekst, { ...o, dokladnie: true })) || this.liczone.daj(tekst, o); }
  przygotuj() { return this.nagrane.przygotuj({ calosc: true }); } przerwij() { this.liczone.przerwij(); } opisz() { return `${this.liczone.opisz()}, ${this.nagrane.opisz()}`; }
}
export const nagrania = () => (OPIS && umie() ? new Nagrania() : null);
