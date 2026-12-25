// AI w samym telefonie (tylko aplikacja na Androida, android/…/Rozum.java). Odzywa się dopiero wtedy, gdy Pandziczek nie ma gotowej, sprawdzonej odpowiedzi.
// Mały model potrafi zmyślać, dlatego: dostaje nasze fakty, każde zdanie sprawdza strażnik, a na głos idzie tylko to, na co zgodzi się dorosły.
import { sprawdzOdpowiedz } from './wspolne/straznik.js';
import { uprosc, odmien, zdania } from './wspolne/tekst.js';
import { faktyDla } from './wspolne/mozg.js';
import { faktyAtlasu } from './wspolne/atlas.js';
import { faktyDomow } from './wspolne/domy.js';

/** Sprawdzone wiadomości do pytania. Do zwykłej opowieści dziecka ich nie dajemy, bo wtedy model robi z rozmowy lekcję. */
const PYTANIE = /^(a |ale |ej |hej |pandziczku )*(czy|co|cos|jak|jaki|jaka|jakie|jakim|kto|kogo|czyj\w*|dlaczego|czemu|skad|gdzie|dokad|kiedy|ile|ilu|po co|o czym|z czego)\b/;
export const pyta = (tekst) => /\?\s*$/.test(tekst) || PYTANIE.test(uprosc(tekst));
const rdzenie = (t) => new Set(uprosc(t).split(' ').filter((s) => s.length > 3 && !/^(dlaczego|czemu|jaki\w*|kiedy|gdzie|skad|jest|moze|mozna|tego|taki\w*|bardzo|jeszcze)$/.test(s)).map((s) => s.slice(0, 4)));
export function faktyDo(tekst, wiek = 6) {
  if (!pyta(tekst)) return []; const pewne = [...faktyDomow(tekst), ...faktyAtlasu(tekst)], p = rdzenie(tekst), bliskie = faktyDla(tekst, 2, wiek).map((k) => k.t).filter((t) => [...rdzenie(t)].some((s) => p.has(s)));      // bez wspólnego słowa fakt tylko miesza modelowi w głowie
  return [...new Set([...pewne, ...bliskie])].slice(0, 2);
}

const CHARAKTER = (wiek) => `Jesteś Pandziczek, wesoła i ciepła panda z bajki. Rozmawiasz z dzieckiem, które ma ${wiek} ${odmien(wiek, ['rok', 'lata', 'lat'])}. Mówisz po polsku, prostymi słowami i zawsze prawdę. Odpowiadasz jednym albo dwoma krótkimi zdaniami. Bez emotikonów i bez opisów gestów.`;
/** Wzory rozmowy: mały model uczy się z nich stylu lepiej niż z długiej instrukcji. */
export const WZORY = [
  ['Mój miś spadł za łóżko.', 'Ojej, biedny miś! Poproś kogoś dorosłego o pomoc i zaraz go wyciągniecie.'],
  ['Zjadłam dziś trzy naleśniki.', 'Mniam, trzy naleśniki! Aż mi zaburczało w brzuszku.'],
];
const zFaktami = (tekst, fakty) => (fakty.length ? `Prawdziwe wiadomości: ${fakty.join(' ')}\n\nDziecko pyta: ${tekst}\n\nOdpowiedz krótko i tylko na podstawie prawdziwych wiadomości.` : tekst);

/** Zlecenie dla modelu. proba 0: bez losowania, następne: trochę inaczej. */
export function zlecenie({ tekst, fakty = [], poprzednio = null, wiek = 6, proba = 0 }) {
  const q = String(tekst).replace(/[<>{}\[\]|]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 300);
  return { charakter: CHARAKTER(wiek), wczesniej: [...WZORY, ...(poprzednio ? [poprzednio] : [])], tekst: zFaktami(q, fakty), maks: 90, temperatura: proba ? .6 : 0, ziarno: 1 + proba };
}
/** Model przepisał polecenie albo wzór zamiast odpowiedzieć. */
const przepisane = (t) => /prawdziwe wiadomosci|dziecko pyta|odpowiedz krotko|wskazowk/.test(uprosc(t)) || WZORY.flat().some((w) => uprosc(t) === uprosc(w));
/** Mały model lubi podpisać się na początku albo nazwać dziecko swoim imieniem. */
export const wygladz = (s) => String(s ?? '').replace(/^\s*(?:\*{0,2}Pand\p{L}*\*{0,2}(?: (?:odpowiada|mówi))?\s*:\s*)+/iu, '').replace(/,? (?:mój |mały |kochany )*Pandziczku(?=[,.!?])/giu, '').replace(/\uFFFD+/g, '');

/** Odpowiedź po kontroli: { tekst } albo null, gdy dwa razy nie przeszła. */
export async function uloz(rozum, { wiek, pytania = true, ...d }) {
  for (let proba = d.proba || 0, i = 0; i < 2; i++, proba++) {
    const s = wygladz(await rozum.powiedz(zlecenie({ ...d, wiek, proba }))), k = sprawdzOdpowiedz(s, { wiek, pytania });
    const zd = k.ok ? zdania(k.tekst) : [], t = zd.slice(0, 3).join(' '); if (t.length >= 8 && !przepisane(t) && new Set(zd.map(uprosc)).size === zd.length) return { tekst: t };      // to samo zdanie dwa razy: model się zaciął
  }
  return null;
}
export const rozumTelefonu = () => { try { const p = globalThis.PandziczekRozum; return p ? new RozumTelefonu(p) : null; } catch { return null; } };

export class RozumTelefonu extends EventTarget {
  #czeka = new Map(); #nr = 0;
  constructor(p, { limitMs = 30000 } = {}) {
    super(); Object.assign(this, { p, limitMs, postep: null, blad: '', bledy: 0, ost: null }); this.odswiez();
    globalThis.__pandziczekRozum = (nr, w) => { if (nr) { const f = this.#czeka.get(nr); this.#czeka.delete(nr); f?.(w); } else this.#zdarzenie(w); };
  }
  odswiez() { try { this.dane = JSON.parse(this.p.stan()); } catch { this.dane = { przeszkoda: 'procesor' }; } if (this.dane.postep >= 0) this.postep = this.dane.postep; return this.dane; }
  #zdarzenie(w) {
    if (w.co === 'kopia') { const byl = this.postep; this.postep = w.postep; this.blad = ''; this.dispatchEvent(new Event(byl === null ? 'zmiana' : 'postep')); return; }
    this.postep = null; this.blad = w.co === 'blad' ? w.blad : ''; this.odswiez(); this.dispatchEvent(new CustomEvent('zmiana', { detail: w.co }));
  }
  /** Telefon da radę i plik modelu jest na miejscu. */
  get jest() { return !this.dane.przeszkoda && !!this.dane.jest && this.postep === null; }
  get gotowy() { return this.jest && this.bledy < 3; }
  obudz() { if (this.gotowy) this.p.obudz(); }
  uspij() { this.p.uspij(); }
  #zrob(co, d, ms) { return new Promise((ok) => { const nr = ++this.#nr, t = setTimeout(() => { if (this.#czeka.delete(nr)) { this.p.przerwij(); ok({ blad: 'dlugo' }); } }, ms); this.#czeka.set(nr, (w) => { clearTimeout(t); ok(w); }); this.p[co](nr, JSON.stringify(d)); }); }
  async powiedz(z) {
    const w = await this.#zrob('powiedz', z, this.limitMs); if (w.blad === 'przerwane') throw Object.assign(new Error('przerwane'), { kod: 'przerwane' });
    if (w.blad) { this.bledy++; throw Object.assign(new Error(w.blad), { kod: w.blad }); } this.bledy = 0; this.ost = w.ms; return w.tekst;
  }
  /** Raz po wczytaniu pliku: ile wątków jest najszybsze na tym telefonie i jak długo trwa jedna odpowiedź. */
  async zmierz() { const w = await this.#zrob('zmierz', zlecenie({ tekst: 'Byłam dziś na spacerze i widziałam wiewiórkę.', wiek: 7 }), 300000); if (w.blad) throw Object.assign(new Error(w.blad), { kod: w.blad }); this.bledy = 0; this.odswiez(); return { ...w, tekst: wygladz(w.tekst) }; }
  przerwij() { for (const f of this.#czeka.values()) f({ blad: 'przerwane' }); this.#czeka.clear(); this.p.przerwij(); }
}
