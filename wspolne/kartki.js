// Kartki do druku: co ma na nich być. Wszystko układa zwykły program, bez AI, a zadania są te same co w „Mojej nauce”. Rysuje je kartki.js.
import { etapWieku } from '../tresci/program.js';
import { KOLOROWANKI } from '../tresci/kolorowanki.js';
import { DO_SLOW, SLOWA_LITER, SZLACZKI, ZNAKI } from '../tresci/pismo.js';
import { POLA_KOLORY, SZYFRY, ZNAKI_SZYFRU } from '../tresci/kartki.js';
import { czytaj, naId, nazwa, zaplanuj } from './czyta-rysunek.js';
import { poKolei, przyklady } from './nauka.js';
import { czystyPlan, dobrzeIdzie, stopien, trudnoIdzie } from './poziom.js';

const L = (los, a, b) => a + Math.floor(los() * (b - a + 1)), z1 = (los, l) => l[L(los, 0, l.length - 1)];
export const miesz = (los, l) => { const t = [...l]; for (let i = t.length - 1; i > 0; i--) { const j = L(los, 0, i); [t[i], t[j]] = [t[j], t[i]]; } return t; };

// ------------------------------------------------------------------ jakie kartki

export const RODZAJE = {
  zadania: ['📝', 'Zadania', 'Z tematów, które dziecko teraz ćwiczy'], labirynt: ['🎋', 'Labirynt', 'Pandziczek szuka drogi do bambusa'], liczby: ['🔢', 'Kolorowanka z liczbami', 'Najpierw rachunek, potem kolor'], koloruj: ['🖍️', 'Kolorowanka', 'Zwykła, do kredek'], moja: ['✨', 'Kolorowanka na życzenie', 'Kto, gdzie i co ma na sobie'],
  pisanie: ['✏️', 'Pisanie po śladzie', 'Imię, litera, słowo albo cyfry'], szlaczki: ['〰️', 'Szlaczki', 'Rozgrzewka ręki przed pisaniem'], szyfr: ['🕵️', 'Tajna wiadomość', 'Szyfr z obrazków'],
};
/** Które kartki mają sens w tym wieku, w kolejności na ekranie. */
export const naWiek = (wiek) => ['zadania', 'labirynt', ...(wiek >= 4 ? ['liczby'] : []), 'koloruj', 'moja', ...(wiek <= 9 ? ['pisanie'] : []), ...(wiek <= 7 ? ['szlaczki'] : []), ...(wiek >= 7 ? ['szyfr'] : [])];
/** Cztery różne kartki na wolny dzień. */
export const naWeekend = (wiek) => (wiek <= 4 ? ['szlaczki', 'koloruj', 'labirynt', 'zadania'] : wiek <= 6 ? ['pisanie', 'liczby', 'labirynt', 'zadania'] : ['liczby', 'labirynt', 'szyfr', 'zadania']);

// ------------------------------------------------------------------ labirynt

const POLA = { 3: [5, 6], 4: [6, 7], 5: [8, 9], 6: [10, 12], 7: [12, 14], 8: [14, 17], 9: [16, 19], 10: [18, 21], 11: [21, 25], 12: [24, 28] };
/** Labirynt, w którym jest dokładnie jedna droga. Start w prawym górnym rogu, cel w lewym dolnym. prawo[i] i dol[i]: czy przy polu i stoi ściana z tej strony. */
export function labirynt(wiek, los = Math.random) {
  const [k, r] = POLA[Math.min(12, Math.max(3, wiek))], n = k * r, start = k - 1, cel = (r - 1) * k; let naj = null;
  const obok = (i) => [i % k ? i - 1 : -1, i % k < k - 1 ? i + 1 : -1, i >= k ? i - k : -1, i < n - k ? i + k : -1].filter((x) => x >= 0);
  for (let proba = 0; proba < 12; proba++) {
    const prawo = Array(n).fill(true), dol = Array(n).fill(true), skad = Array(n).fill(-1), stos = [start]; skad[start] = start; const otworz = (a, b) => { const [m, w] = [Math.min(a, b), Math.max(a, b)]; if (w - m === 1) prawo[m] = false; else dol[m] = false; };
    while (stos.length) { const w = los() < .8 ? stos.length - 1 : L(los, 0, stos.length - 1), i = stos[w], wolne = obok(i).filter((x) => skad[x] < 0); if (!wolne.length) { stos.splice(w, 1); continue; } const j = z1(los, wolne); skad[j] = i; otworz(i, j); stos.push(j); }
    const droga = [cel]; while (droga.at(-1) !== start) droga.push(skad[droga.at(-1)]); droga.reverse(); if (!naj || droga.length > naj.droga.length) naj = { k, r, start, cel, prawo, dol, droga }; if (droga.length > (k + r) * 1.6) break;
  }
  return naj;
}

// ------------------------------------------------------------------ kolorowanki

const zima = (d) => [11, 0, 1].includes(d.getMonth());
export const rysunki = (wiek, teraz = new Date()) => KOLOROWANKI.filter((x) => (wiek >= 9 ? x.od >= 5 || x.id === 'pandziczek' : x.od <= Math.max(3, wiek)) && (!x.zima || zima(teraz)));
export const rysunkiZLiczbami = (wiek, teraz = new Date()) => rysunki(wiek, teraz).filter((x) => POLA_KOLORY[x.id]);
/** Rachunki, których wyniki są numerami kolorów. Każdy wynik jest inny. t: działanie albo nic, gdy dziecko jeszcze nie liczy. */
/** Kolorowanka na życzenie z pola dla rodzica: { id, uwaga } albo { brak: dlaczego się nie da }. Ziarno zmienia układ tego samego życzenia. */
export function naZyczenie(tekst, wiek, ziarno = 1) {
  const w = czytaj(tekst), umiem = 'Umiem na przykład: kotka, jednorożca, dinozaura, rakietę, zamek.'; if (!String(tekst).trim()) return { brak: 'Wpisz, kto i gdzie ma być na obrazku.' }; if (w.straszne || w.brzydkie || (w.bron && !w.kto.length)) return { brak: 'Tego nie rysuję. ' + umiem };
  if (w.ja) w.kto = [{ id: 'dziewczynka', na: [] }, { id: 'chlopiec', na: [] }]; if (!w.kto.length && !w.gdzie && !w.luzem.length) return { brak: 'Tego jeszcze nie umiem narysować. ' + umiem };
  const plan = zaplanuj(w, { wiek, ziarno }), uwaga = w.cudze ? `Cudzych postaci nie przerysowuję. Jest za to mój pomysł: ${KTO_JEST(plan)}.` : w.bron ? 'Narysowane bez broni.' : w.nadmiar ? 'Na kartce mieszczą się trzy postacie.' : w.nieznane.length ? `Jest ${KTO_JEST(plan)}. Pominięte słowa: ${w.nieznane.slice(0, 4).join(', ')}.` : ''; return { id: naId(plan), uwaga };
}
const KTO_JEST = (plan) => nazwa(plan).n;
export function rachunki(wiek, ile, los = Math.random) {
  if (wiek <= 5) return Array.from({ length: ile }, (_, i) => ({ w: i + 1, t: '' })); const byly = new Set(), w = [];
  for (let i = 0; w.length < ile && i < 5000; i++) {
    let a, b, x, t; const plus = los() < .5;
    if (wiek <= 6) { a = L(los, 1, 6); b = L(los, 1, 4); x = a + b; t = `${a} + ${b}`; } else if (wiek <= 8) { const m = wiek === 7 ? 20 : 100; a = L(los, 5, m - 4); b = L(los, 2, m === 20 ? 9 : 38); x = plus ? a + b : a - b; t = `${a} ${plus ? '+' : '−'} ${b}`; if (x < 2 || x > (m === 20 ? 20 : 99)) continue; }
    else { a = L(los, 3, 9); b = L(los, 3, 9); const c = wiek >= 11 ? L(los, 2, 9) : 0; x = c ? (plus ? a * b + c : a * b - c) : a * b; t = `${a} × ${b}${c ? ` ${plus ? '+' : '−'} ${c}` : ''}`; }
    if (!byly.has(x)) { byly.add(x); w.push({ w: x, t }); }
  }
  return w;
}

// ------------------------------------------------------------------ pisanie

/** Słowa rozdzielone spacjami, bez znaków, których nie umiemy narysować. { slowa, brak: ['Q'] }. */
export function doPisania(t) { const s = String(t).normalize('NFC').trim().replace(/\s+/g, ' ').slice(0, 16); return { slowa: s ? s.split(' ') : [], brak: [...new Set([...s.replace(/ /g, '')].filter((z) => !ZNAKI[z]))] }; }
/** Rzędy na kartce: [co, jak], a jak to „wzor” (gruby ślad), „slad” (kropki) albo „puste”. */
export function rzedy(t) {
  if (/^[0-9]$/.test(t)) return [[t, 'wzor'], [t, 'slad'], [t, 'slad'], [t, 'slad'], [t, 'puste'], [t, 'puste']]; if (t === '0–9') return [...'1234567890'].map((c) => [c, 'wzor']);
  if (t.length === 1) { const W = t.toLocaleUpperCase('pl'), m = t.toLocaleLowerCase('pl'), s = SLOWA_LITER[W]?.[0]; return [...(ZNAKI[W] ? [[W, 'wzor'], [W, 'slad']] : []), [m, 'wzor'], [m, 'slad'], ...(s && [...s].every((z) => ZNAKI[z]) ? [[s, 'wzor'], [s, 'slad']] : [[m, 'slad']]), [m, 'puste']]; }
  return [[t, 'wzor'], [t, 'slad'], [t, 'slad'], [t, 'slad'], [t, 'puste'], [t, 'puste']];
}
export const LITERY = [...'AĄBCĆDEĘFGHIJKLŁMNŃOÓPRSŚTUWYZŹŻ'].filter((z) => ZNAKI[z]);
export const slowoNaDzis = (los = Math.random) => z1(los, DO_SLOW)[0];
/** Co pisać, gdy dorosły nic nie wybrał: imię, jeśli je znamy i umiemy narysować, a jak nie, to litera. */
export function coPisac(imie, wiek, los = Math.random) { const { slowa, brak } = doPisania(imie || ''); return slowa.length && !brak.length ? slowa.join(' ') : wiek >= 7 ? slowoNaDzis(los) : z1(los, LITERY.filter((z) => !'ĄĆĘŃÓŚŹŻ'.includes(z))); }
/** Szlaczki od prostych do zakręconych. */
export function szlaczki(wiek, los = Math.random) { const l = Object.keys(SZLACZKI), prostych = wiek <= 3 ? 6 : wiek <= 4 ? 8 : l.length, r = miesz(los, l.slice(0, prostych)).slice(0, 6); return r.sort((a, b) => l.indexOf(a) - l.indexOf(b)); }

// ------------------------------------------------------------------ zadania

/** Zdanie z ekranu przerobione na kartkę: nie ma tu tablicy ani głosu Pandziczka. */
export const naPapier = (t) => String(t).replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, '$1').replace(/\bz tablicy\b/g, 'z ramki').replace(/\bZ tablicy\b/g, 'Z ramki').replace(/\bna tablicy\b/g, 'w ramce').replace(/\bNa tablicy\b/g, 'W ramce').replace(/Popatrz na tablicę(?!\p{L})/gu, 'Popatrz na ramkę').replace(/ na tablicę(?!\p{L})/gu, ' na ramkę').replace(/\bTablica pokazuje\b/g, 'W ramce widać')
  .replace(/^Pokaż na ekranie liczbę: /, 'Otocz pętlą liczbę: ').replace(/^Posłuchaj: ([\p{L} ]+)\. /u, 'Powiedz na głos: $1. ').replace(/^Klaśnij tyle razy, ile części ma to słowo/, 'Powiedz i wyklaszcz to słowo');
/** Na kartkę nie idzie pisanie palcem ani dyktando: słowo do napisania zdradzałoby odpowiedź. */
export const daSieNaKartce = (z) => !z.slad && !/\|~/.test(z.t) && !/ekran|dotknij|posłuchaj/i.test(naPapier(z.t));
const SZACUJE = new Set(['s-szac', 's-rzym', 'p-monety', 'p-sylaby', 'p-licz']);
/** Liczbę dziecko wpisuje samo, a resztę otacza pętlą. Maluch i przy szacowaniu też wybiera. */
const opcje = (z, id, los) => (z.d !== undefined ? miesz(los, [z.d, ...z.zle]) : z.wybor && (SZACUJE.has(id) && id !== 'p-licz') ? [...z.wybor].sort((a, b) => a - b).map(String) : null);
/** Tematy w kolejności, w jakiej warto je ćwiczyć: plan dorosłego, potem to, co sprawia kłopot, potem to, co w trakcie, a na końcu nowe rzeczy z programu. */
export function tematyNaKartke({ wiek, plan = [], tematy = {} }, los = Math.random) {
  const e = etapWieku(wiek), P = czystyPlan(plan), wTym = Object.keys(tematy).filter((id) => id[0] === e), nowe = [], pula = Object.fromEntries(['mat', 'pol', 'swiat', 'zycie', 'inf', 'ang'].map((p) => [p, poKolei(wiek, p).slice(0, p === 'mat' ? 7 : 5)]));
  for (const p of ['mat', 'pol', 'mat', 'swiat', 'mat', 'pol', 'inf', 'mat', 'ang', 'zycie', 'mat', 'pol']) { const l = pula[p].filter((id) => !nowe.includes(id)); if (l.length) nowe.push(z1(los, l)); }
  return [...new Set([...P, ...wTym.filter((id) => trudnoIdzie(tematy[id][1])), ...miesz(los, wTym.filter((id) => !trudnoIdzie(tematy[id][1]) && !dobrzeIdzie(tematy[id][1], id))).slice(0, 4), ...nowe])];
}
/** Zadania na kartkę: [{ id, t, ramka, obr, fig, opcje, odp }]. tylko: konkretne tematy, wtedy po kilka zadań z każdego. */
export function zadania(d, { ile = 9, los = Math.random, tylko = null } = {}) {
  const l = tylko || tematyNaKartke(d, los), w = [], byly = new Set();
  for (let runda = 0; w.length < ile && runda < (tylko ? ile : 3); runda++) for (const id of l) {
    if (w.length >= ile) break; const st = tylko ? Math.min(2, Math.floor(runda / 2)) : stopien(d.tematy?.[id]?.[1] || '');
    for (let i = 0; i < 6; i++) { const z = przyklady(id, 3, los)[st], klucz = z.t + JSON.stringify([z.tab, z.wiersze, z.fig, z.obr, z.d]); if (!daSieNaKartce(z) || byly.has(klucz)) continue; byly.add(klucz); w.push({ id, t: naPapier(z.t), ramka: z.wiersze || (z.tab ? [['duze', z.tab]] : null), obr: z.obr || '', fig: z.fig || '', opcje: opcje(z, id, los)?.map(naPapier) || null, odp: naPapier(z.d ?? String(z.w)) }); break; }
  }
  return w;
}

// ------------------------------------------------------------------ tajna wiadomość

/** { slowa: [['P', 'A'], …], klucz: [[litera, obrazek], …] } */
export function szyfr(wiek, los = Math.random) {
  const t = z1(los, SZYFRY.filter(([od]) => wiek >= od))[1], litery = [...new Set(t.replace(/ /g, ''))].sort((a, b) => a.localeCompare(b, 'pl')), znaki = miesz(los, ZNAKI_SZYFRU);
  return { tekst: t, slowa: t.split(' ').map((s) => [...s]), klucz: litery.map((z, i) => [z, znaki[i]]) };
}
