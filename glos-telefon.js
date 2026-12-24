// Własny głos Pandziczka w aplikacji na Androida. Liczy go sam telefon (android/…/Puszek.java), bez internetu.
// Na stronie w przeglądarce tego głosu nie ma: tam mówi głos urządzenia.
import { doCzytania, kawalkiMowy } from './wspolne/tekst.js';

export const wlasnyGlos = () => { try { const p = globalThis.PandziczekPuszek; return p?.jest() ? new GlosTelefonu(p) : null; } catch { return null; } };
const TON = 1.18;                                             // tak wybrał Daniel: „Puszek”

export class GlosTelefonu {
  constructor(p, { wez = (nr) => fetch('_glos/' + nr).then((o) => (o.ok ? o.arrayBuffer() : null)) } = {}) {
    Object.assign(this, { p, wez, nr: 0, czeka: new Map(), pamiec: new Map(), bledy: 0, ost: null });
    globalThis.__pandziczekPuszek = (nr, co) => { const f = this.czeka.get(nr); this.czeka.delete(nr); f?.(co); }; p.obudz();
  }
  get dziala() { return this.bledy < 3; }
  /** Zdanie zamienione na dźwięk w tej samej postaci, co z domowego komputera (opis + wav), albo null: wtedy mówi głos telefonu. */
  daj(tekst, { jezyk = '', tempo = 1 } = {}) {
    if (!this.dziala) return Promise.resolve(null); const klucz = [jezyk, tempo, tekst].join('|'), jest = this.pamiec.get(klucz); if (jest) { this.pamiec.delete(klucz); this.pamiec.set(klucz, jest); return jest; }
    const o = this.#zrob(tekst, jezyk, tempo).then((d) => { if (!d) this.pamiec.delete(klucz); return d; }, () => { this.pamiec.delete(klucz); return null; });
    this.pamiec.set(klucz, o); if (this.pamiec.size > 24) this.pamiec.delete(this.pamiec.keys().next().value); return o;
  }
  async #zrob(tekst, jezyk, tempo) {
    const cz = (jezyk ? [[jezyk, tekst]] : kawalkiMowy(tekst).map((k) => [k.jezyk, k.jezyk === 'pl' ? doCzytania(k.tekst) : k.tekst])).filter((c) => /[\p{L}\d]/u.test(c[1])); if (!cz.length) return null;
    const nr = ++this.nr, w = await new Promise((ok) => { this.czeka.set(nr, ok); setTimeout(() => { if (this.czeka.delete(nr)) ok('dlugo'); }, 20000); this.p.powiedz(nr, JSON.stringify(cz), 1.05 * tempo / TON); });
    if (w === 'przerwane') return null; if (typeof w === 'string') { this.bledy++; return null; } this.ost = w;
    const wav = await this.wez(nr); if (!wav) return null; this.bledy = 0;
    const opis = new TextEncoder().encode(JSON.stringify({ ton: TON })), d = new Uint8Array(4 + opis.length + wav.byteLength); new DataView(d.buffer).setUint32(0, opis.length, true); d.set(opis, 4); d.set(new Uint8Array(wav), 4 + opis.length); return d.buffer;
  }
  przerwij() { for (const f of this.czeka.values()) f('przerwane'); this.czeka.clear(); this.p.przerwij(); }
}
