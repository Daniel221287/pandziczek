// „Drugie słuchanie”. Mały słuch w telefonie bywa niepewny: „Dzieleż ja po niepanie” to naprawdę „Gdzie leży Japonia?”.
// Tu jest spis zdań, które Pandziczek rozumie, i szybkie szukanie tych, które brzmią najbliżej usłyszanych.
// Nie zgadujemy z pisowni. Rozstrzyga samo nagranie: ucho.js pyta model słuchu, czy któreś z tych zdań pasuje do dźwięku lepiej niż to, co usłyszał (narzedzia/ucho/ucho.cpp, ucho_ocen).
import { PROSBY, PYTANIA, PYTANIA_DUZE, PYTANIA_O_MNIE, PYTANIA_REKORDY } from '../tresci/pytania.js';
import { KRAINY, KRAJE } from '../tresci/kraje.js';
import { MIASTA, MIEJSCA } from '../tresci/miejsca.js';
import { SLOWNICZEK } from '../tresci/slowniczek.js';
import { OBRAZKI, WIECEJ_OBRAZKOW } from '../tresci/obrazki.js';
import { CO_JE, DOMY, GROZNE } from '../tresci/domy.js';
import { GRUPY, ILE as LICZBY, WLASNE_TO } from '../tresci/zwierzeta.js';
import { ALARMOWE, brak, brzmienie, CZESTE_ZDANIA, pisownia, podobne, popraw, zamiana } from './uslyszane.js';
import { czujka } from './czujka.js';
import { OPOWIADA } from './opowiada.js';
import { GADKA } from './gadka.js';
import { sprawdzWejscie } from './straznik.js';
import { slownie, uprosc } from './tekst.js';

// ------------------------------------------------------------------ spis zdań

const PYTAJACE = /^(a |ale |i )?(dlaczego|czemu|skąd|jak|jaki|jaka|jakie|jakim|ile|ilu|co|czy|kto|kim|kogo|czego|po co|do czego|z czego|z kim|gdzie|kiedy|dokąd|któr\S+|w jakim|w co|do ilu|o której|masz|lubisz|umiesz|jesteś(?! (?:fajny|słodki|śmieszny|super))|grasz|znasz|widzisz|nagrywasz|słyszysz|pamiętasz|boisz|mieszkasz|chodzisz|chcesz|mogę|możesz|nauczysz|opowiesz|zagramy|pobawimy|naprawdę|serio|i co)(?=\s|$)/;
const CZY = /^(masz|lubisz|umiesz|jesteś|grasz|znasz|widzisz|nagrywasz|słyszysz|pamiętasz|boisz|mieszkasz|chodzisz|chcesz|mogę|możesz)(?= )/;      // „Lubisz lody?” dzieci mówią też „Czy lubisz lody?”
export const zdanie = (t) => t[0].toUpperCase() + t.slice(1) + (PYTAJACE.test(t) ? '?' : '.');
const LICZNE = /^(Niemcy|Czechy|Włochy|Węgry|Chiny|Indie|Stany|Wyspy|Filipiny|Malediwy|Zjednoczone|Himalaje|Alpy|Tatry|Bieszczady|Piramidy|Hawaje|Galapagos|Katowice|Kielce|Ateny|Helsinki)/;
const ODMIENNE = /^(Wielka|Nowa|Północna|Południowa|Saudyjska|Równikowa|Środkowoafrykańska|Demokratyczna|Brandenburska|Krzywa|Koralowa|Wielkanocna)$/;
/** „Pokaż mi Japonię”, „Nową Zelandię”, „Krzywą Wieżę”. */
export function biernik(n) {
  let byl = false; return n.split(' ').map((s) => { if (ODMIENNE.test(s)) return s.slice(0, -1) + 'ą'; if (byl) return s; byl = true; return /a$/.test(s) ? s.slice(0, -1) + 'ę' : s; }).join(' ');
}
const ZNANE = new Set('PL DE FR IT ES GB CZ GR US JP CN EG RU UA SE NO BR AU TR CA SK LT HU AT CH BE NL DK FI PT IE HR IN MX AR KR KE IS RO BG MA TH VN CU PE CL SA ID PK IR'.split(' '));

const WODNE = new Set(['aksolotl', 'foka', 'delfin', 'rekin', 'wieloryb', 'krokodyl']);

/** Wszystkie zdania ze spisu, każde raz: zdanie ➜ co ono znaczy. „Gdzie leży Japonia?” i „Pokaż mi Japonię.” znaczą to samo, „Gdzie leży Laponia?” coś innego. */
export function spisZdan() {
  const m = new Map(), daj = (co, l) => l.forEach((t) => { for (const x of CZY.test(t) ? [t, 'czy ' + t] : [t]) { const z = zdanie(x); if (!m.has(z)) m.set(z, co); } });
  for (const [k, l] of [['karta:', PYTANIA], ['karta:', PYTANIA_DUZE], ['o-mnie:', PYTANIA_O_MNIE], ['rekord:', PYTANIA_REKORDY], ['', PROSBY]]) for (const [id, x] of Object.entries(l)) daj(k + id, x.split('|'));
  CZESTE_ZDANIA.forEach((t) => daj(t, [t])); OPOWIADA.forEach(({ id, np }) => daj('opowiada:' + id, np)); GADKA.forEach(({ id, np }) => daj('gadka:' + id, np));
  const lezy = (n) => (LICZNE.test(n) ? ['leżą', 'są'] : ['leży', 'jest']);
  for (const [k, [n, d, stolica]] of [...Object.entries(KRAJE), ...Object.entries(KRAINY)]) {
    const [a, b] = lezy(n), znany = ZNANE.has(k); daj('gdzie:' + k, [`gdzie ${a} ${n}`, `pokaż mi ${biernik(n)}`]); daj('stolica:' + k, [`jaka jest stolica ${d}`]); daj('flaga:' + k, [`jak wygląda flaga ${d}`]); if (!znany) continue;
    daj('gdzie:' + k, [`gdzie ${b} ${n}`, n]); daj('stolica:' + k, [`stolica ${d}`]); daj('flaga:' + k, [`pokaż mi flagę ${d}`, `pokaż flagę ${d}`]); daj('granice:' + k, [`z kim ${a === 'leżą' ? 'graniczą' : 'graniczy'} ${n}`]); if (stolica) daj('gdzie:' + stolica, lezy(stolica).map((x) => `gdzie ${x} ${stolica}`));
  }
  for (const [n] of [...MIASTA, ...MIEJSCA]) daj('gdzie:' + n, [...lezy(n).map((x) => `gdzie ${x} ${n}`), `pokaż mi ${biernik(n)}`]);
  for (const [n] of MIEJSCA) daj('gdzie:' + n, [`co to ${LICZNE.test(n) ? 'są' : 'jest'} ${n}`]);
  for (const [n, , b] of [...OBRAZKI, ...WIECEJ_OBRAZKOW]) daj('pokaz:' + n, [`pokaż mi ${b}`, `narysuj mi ${b}`, `narysuj ${b}`]);
  for (const [id, { n: [x, wiele] }] of Object.entries(DOMY)) {                                    // „Gdzie żyje tygrys?”, „Co jedzą lwy?”, „Ile waży słoń?”
    const i = LICZBY[id] || {}, a = /^\S+a( |$)/.test(x) ? 'a' : 'y'; daj('dom:' + id, [`gdzie żyje ${x}`, `gdzie żyją ${wiele}`, `gdzie mieszka ${x}`, `gdzie mieszkają ${wiele}`]); if (CO_JE[id]) daj('je:' + id, [`co je ${x}`, `co jedzą ${wiele}`]);
    if (i.w) daj(`ile:${id}:w`, [`ile waży ${x}`]); if (i.l) daj(`ile:${id}:l`, [`ile lat żyje ${x}`, `jak długo żyje ${x}`]); if (i.v) daj(`ile:${id}:v`, [`jak szybko ${WODNE.has(id) ? 'pływa' : 'biega'} ${x}`]); if (i.d) daj(`ile:${id}:d`, [`jak duż${a} jest ${x}`]);
    if (GROZNE.has(id)) daj(id === 'waz' ? 'uwaga:waz' : 'uwaga:duze', [`czy ${x} jest groźn${a}`]);
  }
  for (const k of Object.keys(WLASNE_TO)) { const [z, g] = k.split(':'); if (DOMY[z] && GRUPY[g]) daj(`to:${z}:${g}`, [`czy ${DOMY[z].n[0]} to ${GRUPY[g][0]}`]); }
  for (const [pl] of SLOWNICZEK) daj('angielski:' + pl, [`jak jest po angielsku ${pl}`, `jak po angielsku ${pl}`, `jak powiedzieć po angielsku ${pl}`, `jak się mówi po angielsku ${pl}`, `jak będzie po angielsku ${pl}`]);
  return m;
}

// ------------------------------------------------------------------ szukanie

const NR = new Map(), nr = (z) => { let n = NR.get(z); if (n === undefined) NR.set(z, (n = NR.size)); return n; }, slowa = new Map();
const gloski = (tekst) => String(tekst).toLowerCase().split(/[^\p{L}\d]+/u).filter(Boolean).map((s) => { let g = slowa.get(s); if (g === undefined) slowa.set(s, (g = brzmienie(s).g)); return g; }).join('');
let spis = null, koszty = null, braki = null, ILE = 0;
/** Układa spis raz, przy budzeniu słuchu. */
export function przygotuj() {
  if (spis) return spis;
  const l = [...spisZdan()].map(([z, co]) => ({ z, co, g: gloski(z) })).sort((a, b) => (a.g < b.g ? -1 : a.g > b.g ? 1 : 0)); let poprz = '';
  for (const x of l) { let i = 0; while (i < x.g.length && x.g[i] === poprz[i]) i++; x.w = i; poprz = x.g; x.k = Uint8Array.from(x.g, nr); }
  ILE = 64; const znaki = [...NR.keys()]; koszty = new Float32Array(ILE * ILE).fill(1); braki = new Float32Array(ILE).fill(1);
  znaki.forEach((a, i) => { braki[i] = brak(a); znaki.forEach((b, j) => { koszty[i * ILE + j] = zamiana(a, b); }); }); return (spis = l);
}
const DO_NIEGO = /^\s*((?:hej|ej|cześć|a|no|słuchaj)[\s,]+)*pand[zżź]?i?\p{L}*[\s,.!?]+/iu;
/** Zdania ze spisu, które brzmią najbliżej usłyszanego. Odległość to koszt zmian w głoskach, a spis jest posortowany, więc wspólnych początków nie liczymy dwa razy. */
export function kandydaci(tekst, ile = 8) {
  const l = przygotuj(), wolacz = DO_NIEGO.exec(tekst)?.[0] || '', g = gloski(tekst.slice(wolacz.length)), n = g.length; if (n < 3 || n > 60) return [];
  const t = Uint8Array.from(g, (z) => { const i = nr(z); return i < ILE ? i : ILE - 1; }), sz = n + 1, d = new Float32Array(80 * sz), naj = []; for (let j = 1; j <= n; j++) d[j] = d[j - 1] + braki[t[j - 1]]; let wazne = 0, prog = Infinity;
  for (const x of l) {
    if (x.w < wazne) wazne = x.w; const m = x.k.length; if (m > 79 || m > n * 1.6 + 4 || n > m * 1.6 + 4) continue;             // wiersze 0..wazne tabeli pasują do początku tego zdania
    for (let i = wazne + 1; i <= m; i++) { const c = x.k[i - 1], w = i * sz, p = w - sz, kc = braki[c], rz = c * ILE; d[w] = d[p] + kc; for (let j = 1; j <= n; j++) { const z = t[j - 1], a = d[p + j - 1] + koszty[rz + z], b = d[p + j] + kc, e = d[w + j - 1] + braki[z]; d[w + j] = a < b ? (a < e ? a : e) : b < e ? b : e; } }
    wazne = m; const k = d[m * sz + n]; if (k >= prog) continue; naj.push({ z: x.z, co: x.co, k }); if (naj.length > ile * 4) { naj.sort((a, b) => a.k - b.k); naj.length = ile; prog = naj[ile - 1].k; }
  }
  const w = wolacz ? 'Pandziczku, ' : ''; return naj.sort((a, b) => a.k - b.k).slice(0, ile).map(({ z, co, k }) => ({ z: w ? w + z[0].toLowerCase() + z.slice(1) : z, co, k: k / n }));
}
const klucz = (t) => uprosc(String(t).replace(DO_NIEGO, '')).replace(/[^a-z0-9]+/g, ' ').trim(); let klucze = null;
/** Czy to dokładnie jedno ze zdań ze spisu? Wtedy drugie słuchanie nie jest potrzebne. */
export const znane = (t) => (klucze ||= new Set(przygotuj().map((x) => klucz(x.z)))).has(klucz(t));

// ------------------------------------------------------------------ drugie słuchanie

/** Napis z przycisku jako zdanie: „Piłka ⚽” ➜ „Piłka.”, a „12” ➜ „Dwanaście.” */
const zPrzycisku = (n) => { const t = String(n || '').replace(/[^\p{L}\d\s,.!?%-]/gu, '').replace(/^\s*(\d{1,4})\s*$/, (_, l) => wielka(slownie(+l))).replace(/\s+/g, ' ').trim(); return /[\p{L}\d]/u.test(t) ? t.replace(/([^.!?])$/, '$1.') : ''; };
const wielka = (t) => t[0].toUpperCase() + t.slice(1);
let alarmy = null;
const blisko = (tekst) => {                                     // najbliższe zdania, przy których powinien podejść dorosły
  const g = gloski(tekst.replace(DO_NIEGO, '')); alarmy ||= ALARMOWE.map(([t, i]) => ({ z: zdanie(t), co: 'alarm:' + i, g: gloski(t) })); if (g.length < 4 || g.length > 60) return [];
  return alarmy.map((x) => ({ z: x.z, co: x.co, k: odlegloscCalych(g, x.g) / g.length })).filter((x) => x.k <= .5).sort((a, b) => a.k - b.k).slice(0, 2);
};
function odlegloscCalych(a, b) {
  let d = [0]; for (let j = 1; j <= b.length; j++) d[j] = d[j - 1] + brak(b[j - 1]);
  for (let i = 1; i <= a.length; i++) { const n = [d[0] + brak(a[i - 1])]; for (let j = 1; j <= b.length; j++) n[j] = Math.min(d[j - 1] + zamiana(a[i - 1], b[j - 1]), d[j] + brak(a[i - 1]), n[j - 1] + brak(b[j - 1])); d = n; } return d[b.length];
}
/** Tu słychać coś, przy czym powinien podejść dorosły. Takiego zdania nie podmieniamy nigdy. */
const wazne = (t) => !!sprawdzWejscie(t) || czujka(t) === 2 || !!podobne(t);
/** Które zdania sprawdzić na nagraniu? Napisy z przycisków, najbliższe zdania ze spisu i najbliższe zdania alarmowe. Pusta lista: słuch jest pewien albo nie ma do czego porównać. */
export function doSprawdzenia({ tekst, pewnosc }, teraz = [], ile = 4) {
  if (!tekst || !teraz || pewnosc >= PEWNY || znane(tekst) || teraz.some((n) => klucz(n) === klucz(tekst)) || wazne(tekst)) return []; const l = new Map(), daj = (x) => { if (!l.has(x.z) && x.z !== tekst) l.set(x.z, x); };
  if (tekst.split(/\s+/).length <= 5) teraz.map(zPrzycisku).filter(Boolean).slice(0, 6).forEach((z) => daj({ z, co: 'teraz:' + z, k: odlegloscCalych(gloski(tekst), gloski(z)) / Math.max(1, gloski(tekst).length), teraz: 1 }));
  kandydaci(tekst, ile).forEach(daj); blisko(tekst).forEach(daj); return [...l.values()];
}
// Progi z prób na sztucznych głosach (narzedzia/ucho/README.md). dowod = o ile lepiej (albo gorzej) od usłyszanego tekstu pasuje do nagrania zdanie ze spisu, minus kara za inne brzmienie.
const PEWNY = -.15, CICHO = -11, CICHO_TERAZ = -16, PYTAJ = -14, ODSTEP = 3, KARA = 20, DALEKO = .36;
/** lista z doSprawdzenia(), oceny: najpierw usłyszany tekst, potem lista. Zwraca { tekst } (właściwe zdanie), { tekst, moze } (trzeba dopytać) albo { tekst } bez zmian. */
export function rozstrzygnij(tekst, lista, oceny) {
  const l = lista.map((x, i) => ({ ...x, o: oceny[i + 1], dowod: oceny[i + 1] - oceny[0] - KARA * x.k })).filter((x) => x.o > -900 && (x.k <= DALEKO || x.teraz)).sort((a, b) => b.o - a.o), [n] = l, prog = n?.teraz ? CICHO_TERAZ : CICHO; if (!n || n.dowod < Math.min(prog, PYTAJ)) return { tekst };
  const ryw = l.find((x) => x.co !== n.co), odstep = ryw ? n.o - ryw.o : Infinity; return n.dowod >= prog && odstep >= ODSTEP ? { tekst: n.z, zmiana: n.co } : { tekst, moze: n };
}
/** Całe drugie słuchanie. slyszane: { tekst, pewnosc } z modelu słuchu. teraz: napisy na przyciskach, a null, gdy Pandziczek czeka na coś własnego (imię, kalendarzyk).
    ocen(zdania): oceny z modelu słuchu dla tego samego nagrania. Zwraca { tekst }, a gdy trzeba dopytać, także moze: { z, co }. */
export async function drugieSluchanie(slyszane, teraz, ocen) {
  const t = pisownia(slyszane.tekst), l = doSprawdzenia({ ...slyszane, tekst: t }, teraz), o = l.length ? await ocen([slyszane.tekst, ...l.map((x) => x.z)]) : null, r = o ? rozstrzygnij(t, l, o) : { tekst: t }; if (r.zmiana) return r;
  const p = popraw(t, znane); return p === t ? r : { tekst: p };
}
