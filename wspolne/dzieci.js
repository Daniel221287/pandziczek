// Dzieci i to, co Pandziczek o nich pamięta: imię, wołacz, wiek, język, w którym łatwiej mówić, ważne daty i ukończone misje.
// Ten sam kod działa na domowym komputerze (dane w pliku) i na samym tablecie (dane w tej przeglądarce).
// Nigdy nie trafiają tu wypowiedzi dziecka. Za osobną zgodą dorosłego zostają drobiazgi: nazwa z naszej tabeli i imię zwierzaka (drobiazgi.js). Imię wstawia program, a model AI go nie dostaje.
import { sprawdzWpis } from './kalendarz.js';
import { czysteDrobiazgi } from './drobiazgi.js';
import { LICZONE, TRUDNOSC, czysteUmie, czysteCwiczenia, czysteTematy, czystyPlan } from './poziom.js';

/** 3-5 lat: male, 6-8 lat: srednie, 9-12 lat: duze. Od grupy zależą zabawy, trudność i sposób mówienia. */
export const grupa = (wiek) => (wiek <= 5 ? 'male' : wiek <= 8 ? 'srednie' : 'duze');
export const WIEK_OD = 3, WIEK_DO = 12, lat = (n) => `${n} ${n < 5 ? 'lata' : 'lat'}`;
export const ZNAKI = ['🐰', '🦊', '🐱', '🐶', '🦄', '🦖', '🚀', '⭐'];
const MAKS_DZIECI = 8, MAKS_DAT = 40;

/** Samo imię: litery, najwyżej jeden łącznik albo spacja. Zwraca '' dla wszystkiego innego. */
export function czysteImie(s) {
  const t = String(s ?? '').normalize('NFC').replace(/\s+/g, ' ').trim(); if (!/^\p{L}{2,20}([ -]\p{L}{2,20})?$/u.test(t) || t.length > 24) return '';
  return t.split(/([ -])/).map((x) => (x.length > 1 ? x[0].toLocaleUpperCase('pl') + x.slice(1).toLocaleLowerCase('pl') : x)).join('');
}

// ------------------------------------------------------------------ wołacz

const WYJATKI = { nadia: 'Nadiu', antonia: 'Antonio', eugenia: 'Eugenio', stefania: 'Stefanio', melania: 'Melanio', apolonia: 'Apolonio', kacper: 'Kacprze', aleksander: 'Aleksandrze', paweł: 'Pawle', piotr: 'Piotrze', maciek: 'Maćku', heniek: 'Heńku', mieszko: 'Mieszku', jaś: 'Jasiu', staś: 'Stasiu', adaś: 'Adasiu', kościej: 'Kościeju',
  bóg: 'Boże', ksiądz: 'Księże', józek: 'Józku', olek: 'Olku', romek: 'Romku', nel: 'Nel', noe: 'Noe', carmen: 'Carmen', miriam: 'Miriam', nicole: 'Nicole', noemi: 'Noemi', beatrycze: 'Beatrycze', ines: 'Ines', nikol: 'Nikol', karen: 'Karen', ingrid: 'Ingrid', iris: 'Iris', rut: 'Rut' };
/** Podpowiedź wołacza: Zosia → Zosiu, Kuba → Kubo, Michał → Michale. Dorosły może ją zawsze poprawić. */
export function wolacz(imie) {
  const i = czysteImie(imie); if (!i) return ''; if (/[ -]/.test(i)) return i.split(/([ -])/).map((x) => (x.length > 1 ? wolacz(x) : x)).join('');
  const m = i.toLocaleLowerCase('pl'), z = (n, k) => i.slice(0, i.length - n) + k; if (WYJATKI[m]) return WYJATKI[m];
  if (/a$/.test(m)) {
    if (/[scznś]ia$/.test(m) || /dzia$/.test(m)) return z(1, 'u');                                   // Zosia, Tadzia, Ania, Kicia
    if (/^\p{L}?[aeiouyó]ja$/u.test(m) || /^.?[aeiouyó]la$/u.test(m) || /^..?i?ola$/u.test(m)) return z(1, 'u');              // Maja, Ola, Pola, Wiola
    return z(1, 'o');                                                                             // Kuba, Ada, Julia, Kamila
  }
  if (/[eiyouéü]$/u.test(m)) return /[bcćdfghklmnprsśtwzż]io$/.test(m) ? z(1, 'u') : i;                     // Jerzy, Hugo, Antoni; Tadzio → Tadziu
  if (/[^aeiouyąęó]iek$/.test(m)) { const t = { s: 'ś', c: 'ć', n: 'ń', z: 'ź' }, l = m.at(-4); return z(4, (t[l] || l) + 'ku'); }                // Krzysiek → Krzyśku
  if (/ek$/.test(m)) return z(2, 'ku');                                                           // Franek → Franku
  if (/ś$/.test(m)) return z(1, 'siu'); if (/ń$/.test(m)) return z(1, 'niu'); if (/ć$/.test(m)) return z(1, 'ciu'); if (/ź$/.test(m)) return z(1, 'ziu');
  if (/(sz|cz|rz|dz|ch|[lżcjkgh])$/.test(m)) return i + 'u';                                          // Tomasz, Karol, Andrzej, Patryk, Wojciech
  if (/ł$/.test(m)) return z(1, 'le'); if (/st$/.test(m)) return z(2, 'ście'); if (/t$/.test(m)) return z(1, 'cie'); if (/d$/.test(m)) return z(1, 'dzie'); if (/r$/.test(m)) return z(1, 'rze');
  if (/[bpwfmnsz]$/.test(m)) return i + 'ie';                                                        // Jakub, Filip, Adam, Jan
  return i;
}

// ------------------------------------------------------------------ profile

const losowyZnak = () => Array.from(globalThis.crypto.getRandomValues(new Uint8Array(6)), (x) => x.toString(16).padStart(2, '0')).join('');
/** Przyjmuje tylko znane pola i tylko poprawne wartości; reszta znika. */
function popraw(d, stary = {}) {
  const x = { ...stary, ...d }, imie = czysteImie(x.imie), w = Math.round(Number(x.wiek)), daty = (Array.isArray(x.daty) ? x.daty : []).map(sprawdzWpis).filter(Boolean).slice(0, MAKS_DAT);
  return { id: /^[a-f0-9]{12}$/.test(x.id) ? x.id : losowyZnak(), imie, wolacz: imie ? czysteImie(x.wolacz) || wolacz(imie) : '', wiek: Number.isFinite(w) ? Math.min(WIEK_DO, Math.max(WIEK_OD, w)) : 6, znak: ZNAKI.includes(x.znak) ? x.znak : ZNAKI[0], jezyk: x.jezyk === 'de' ? 'de' : 'pl', trudnosc: Object.hasOwn(TRUDNOSC, x.trudnosc) ? x.trudnosc : 'auto', umie: x.pamiec === true ? czysteUmie(x.umie) : {}, cwiczyl: x.pamiec === true ? czysteCwiczenia(x.cwiczyl) : {}, tematy: x.pamiec === true ? czysteTematy(x.tematy) : {}, plan: czystyPlan(x.plan),
    pamiec: x.pamiec === true, drobiazgi: x.drobiazgi === true, wie: x.drobiazgi === true ? czysteDrobiazgi(x.wie) : [], poznane: x.poznane === true, daty: x.pamiec === true ? daty : [], misje: x.pamiec === true ? Object.fromEntries(Object.entries(x.misje || {}).filter(([k, v]) => /^[a-z-]{2,24}$/.test(k) && /^\d{4}-\d\d-\d\d$/.test(v)).slice(0, 60)) : {} };
}

/** Polecenie z panelu rodzica. Ten sam kod wykonuje je na domowym komputerze i na samym tablecie. */
export function polecenie(dz, { co, id, dziecko, wpis } = {}) {
  const w = co === 'dodaj' ? dz.dodaj(dziecko || {}) : co === 'zmien' ? dz.zmien(id, dziecko || {}) : co === 'wybierz' ? { ok: dz.wybierz(id) } : co === 'usun' ? { ok: dz.usun(id) } : co === 'usun-date' ? { ok: dz.usunDate(id, wpis) } : co === 'usun-drobiazg' ? { ok: dz.usunDrobiazg(id, wpis) } : { ok: false, blad: 'nieznane' };
  return w.ok ? w : { ok: false, blad: w.blad || 'nie-ma-dziecka' };
}

export class Dzieci {
  #zapisz;
  constructor(dane, zapisz = () => {}) {
    this.#zapisz = zapisz; this.lista = (Array.isArray(dane?.lista) ? dane.lista : []).slice(0, MAKS_DZIECI).map((d) => popraw(d)); this.ktory = this.lista.some((d) => d.id === dane?.ktory) ? dane.ktory : this.lista[0]?.id || null;
  }
  json() { return { lista: this.lista, ktory: this.ktory }; }
  #zmiana() { this.#zapisz(this.json()); }
  wez(id) { return this.lista.find((d) => d.id === id) || null; }
  teraz() { return this.wez(this.ktory); }
  wybierz(id) { if (!this.wez(id)) return false; this.ktory = id; this.#zmiana(); return true; }
  dodaj(d = {}) {
    if (this.lista.length >= MAKS_DZIECI) return { ok: false, blad: 'za-duzo-dzieci' }; if (d.imie && !czysteImie(d.imie)) return { ok: false, blad: 'zle-imie' };
    const n = popraw({ imie: d.imie, wolacz: d.wolacz, wiek: d.wiek, znak: d.znak || ZNAKI.find((x) => !this.lista.some((y) => y.znak === x)), pamiec: d.pamiec, drobiazgi: d.drobiazgi, jezyk: d.jezyk, trudnosc: d.trudnosc }); this.lista.push(n); this.ktory = n.id; this.#zmiana(); return { ok: true, dziecko: n };
  }
  zmien(id, d = {}) {
    const i = this.lista.findIndex((x) => x.id === id); if (i < 0) return { ok: false, blad: 'nie-ma-dziecka' }; if (d.imie && !czysteImie(d.imie)) return { ok: false, blad: 'zle-imie' };
    const s = this.lista[i], znane = Object.fromEntries(['imie', 'wolacz', 'wiek', 'znak', 'jezyk', 'trudnosc', 'pamiec', 'drobiazgi', 'poznane', 'plan'].filter((k) => d[k] !== undefined).map((k) => [k, d[k]]));
    if (znane.imie !== undefined && znane.wolacz === undefined && czysteImie(znane.imie) !== s.imie) znane.wolacz = '';                      // nowe imię, nowy wołacz
    if (znane.wiek !== undefined && Number(znane.wiek) !== s.wiek) znane.umie = {};                                                         // inny wiek: poziom liczymy od nowa
    Object.assign(s, popraw(znane, s)); this.#zmiana(); return { ok: true, dziecko: s };                                                 // ten sam obiekt: trwająca zabawa widzi zmianę
  }
  usun(id) { const i = this.lista.findIndex((x) => x.id === id); if (i < 0) return false; this.lista.splice(i, 1); if (this.ktory === id) this.ktory = this.lista[0]?.id || null; this.#zmiana(); return true; }
  wyczysc() { this.lista = []; this.ktory = null; this.#zmiana(); }

  // ---- pamięć dziecka: działa tylko wtedy, gdy dorosły ją włączył
  dopiszDate(id, w) { const d = this.wez(id), n = d?.pamiec && sprawdzWpis(w); if (!n) return { ok: false, blad: 'bez-pamieci' }; if (d.daty.length >= MAKS_DAT) return { ok: false, blad: 'pelny' }; d.daty.push(n); this.#zmiana(); return { ok: true, wpis: n }; }
  usunDate(id, idw) { const d = this.wez(id), i = d ? d.daty.findIndex((x) => x.id === idw) : -1; if (i < 0) return false; d.daty.splice(i, 1); this.#zmiana(); return true; }
  /** Drobiazgi (zwierzak, ulubione rzeczy) tylko za osobną zgodą dorosłego, niezależną od pamięci o nauce. */
  zapiszDrobiazgi(id, l) { const d = this.wez(id); if (!d?.drobiazgi) return false; d.wie = czysteDrobiazgi(l); this.#zmiana(); return true; }
  usunDrobiazg(id, klucz) { const d = this.wez(id), i = d ? d.wie.findIndex((x) => x.klucz === klucz) : -1; if (i < 0) return false; d.wie.splice(i, 1); this.#zmiana(); return true; }
  /** O ile lat zadania różnią się od wieku. Zapisuje się tylko wtedy, gdy dorosły włączył pamięć. */
  ustawUmie(id, umie) { const d = this.wez(id); if (!d?.pamiec) return false; d.umie = czysteUmie(umie); this.#zmiana(); return true; }
  /** Jedno skończone zadanie: tylko dział i czy wyszło. */
  cwiczenie(id, dzial, dobrze, dzis) { const d = this.wez(id); if (!d?.pamiec || !LICZONE.includes(dzial)) return false; const [i, o] = d.cwiczyl[dzis]?.[dzial] || [0, 0]; d.cwiczyl = czysteCwiczenia({ ...d.cwiczyl, [dzis]: { ...d.cwiczyl[dzis], [dzial]: [i + 1, o + (dobrze ? 1 : 0)] } }); this.#zmiana(); return true; }
  /** Jedno zadanie z tematu programu: tylko temat i to, czy wyszło za pierwszym razem. */
  temat(id, temat, odRazu, dzis) { const d = this.wez(id); if (!d?.pamiec) return false; const [n, s] = d.tematy[temat] || [0, '']; d.tematy = czysteTematy({ ...d.tematy, [temat]: [n + 1, (s + (odRazu ? '1' : '0')).slice(-10), dzis] }); this.#zmiana(); return true; }
  misja(id, nazwa, dzis) { const d = this.wez(id); if (!d?.pamiec || d.misje[nazwa]) return false; d.misje[nazwa] = dzis; this.#zmiana(); return true; }
}
