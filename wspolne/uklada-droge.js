// „Droga Pandziczka”: plansze i uruchamianie programu. Nie ma tu ekranu ani rozmowy, więc każdą planszę da się sprawdzić tysiące razy.
// `przebieg` to jedyne miejsce, które wie, dokąd prowadzi program: pytają go i ekran, i rozmowa, i testy.
// Program to lista klocków: strzałki P, L, G, D (prawo, lewo, góra, dół) i najwyżej jedna pętla { r: ile razy, co: [strzałki] }. W zdarzeniach zapisuje się go krótko: „PP(3GP)D”.
import { MIEJSCA } from '../tresci/droga.js';

export const KIER = { P: [1, 0], L: [-1, 0], G: [0, -1], D: [0, 1] }, RAZY = [2, 5];
const STRZALKI = Object.keys(KIER), ODWROTNA = { P: 'L', L: 'P', G: 'D', D: 'G' }, powtorz = (l, n) => Array.from({ length: n }, () => l).flat();

/** Losowanie z ziarnem: to samo ziarno zawsze układa tę samą planszę. */
export function losy(ziarno) { let a = ziarno >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), a | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// ------------------------------------------------------------------ program

export const zapisz = (program) => program.map((k) => (typeof k === 'string' ? k : `(${k.r}${k.co.join('')})`)).join('');
/** Zapis przychodzi z ekranu, więc wszystko, co nie jest programem, odpada. */
export function odczytaj(t) {
  if (!/^[PLGD]{0,14}(\([2-5][PLGD]{0,4}\)[PLGD]{0,14})?$/.test(t || '')) return null; const [, a, r, co, b] = /^([PLGD]*)(?:\((\d)([PLGD]*)\)([PLGD]*))?$/.exec(t || '');
  return [...a, ...(r ? [{ r: +r, co: [...co] }] : []), ...(b || '')];
}
/** Program krok po kroku, bez pętli. Każdy krok pamięta, z którego klocka pochodzi i które to powtórzenie. */
export function rozwin(program) {
  const w = []; program.forEach((k, i) => { if (typeof k === 'string') w.push({ k, i }); else for (let raz = 1; raz <= k.r; raz++) k.co.forEach((x, j) => w.push({ k: x, i, j, raz })); }); return w;
}
/** Ile klocków leży w programie. Pętla to też klocek. */
export const ile = (program) => program.reduce((s, k) => s + (typeof k === 'string' ? 1 : 1 + k.co.length), 0);

/** Pole obok albo -1, gdy tam nic nie ma. */
export function obok(p, i, k) { const x = (i % p.w) + KIER[k][0], y = Math.floor(i / p.w) + KIER[k][1], n = y * p.w + x; return x < 0 || y < 0 || x >= p.w || y >= p.h || p.pola[n] === ' ' ? -1 : n; }

/**
 * Uruchamia program na planszy. Wynik: „meta”, „stoi” (coś stoi na drodze), „brzeg” (droga się skończyła), „malo” (zabrakło strzałek), „zostalo” (jest meta, ale nie wszystko zebrane),
 * „zaduzo” (pętla kręci się dalej, choć meta już jest) albo „pusto”. Kroki są tylko te, które Pandziczek naprawdę zrobił; `stop` to klocek, na którym stanął.
 */
export function przebieg(p, program) {
  const kroki = [], mam = new Set(), lista = rozwin(program); let pole = p.start;
  for (const [nr, s] of lista.entries()) {
    const na = obok(p, pole, s.k); if (na < 0 || p.pola[na] === '#') return { wynik: na < 0 ? 'brzeg' : 'stoi', kroki, pole, mam: [...mam], stop: s, na };
    const bierze = p.zbierz.includes(na) && !mam.has(na); if (bierze) mam.add(na); kroki.push({ ...s, z: pole, na, bierze }); pole = na;
    if (pole === p.meta && mam.size === p.zbierz.length) return p.rowno && nr < lista.length - 1 ? { wynik: 'zaduzo', kroki, pole, mam: [...mam], stop: lista[nr + 1] } : { wynik: 'meta', kroki, pole, mam: [...mam], zapas: lista.length - 1 - nr };
  }
  return { wynik: pole === p.meta ? 'zostalo' : kroki.length ? 'malo' : 'pusto', kroki, pole, mam: [...mam] };
}

/** Najkrótsza droga jako lista strzałek albo null. Można zacząć w dowolnym miejscu, z częścią rzeczy już zebranych. */
export function najkrotsza(p, od = p.start, mam = []) {
  const bit = (i) => { const b = p.zbierz.indexOf(i); return b < 0 ? 0 : 1 << b; }, wszystko = (1 << p.zbierz.length) - 1, n = p.w * p.h, start = od + n * (mam.reduce((s, i) => s | bit(i), 0) | bit(od)), skad = new Map([[start, null]]), kolejka = [start];
  for (let c = 0; c < kolejka.length; c++) {
    const s = kolejka[c], i = s % n, z = Math.floor(s / n); if (i === p.meta && z === wszystko) { const w = []; for (let x = s; skad.get(x); x = skad.get(x)[0]) w.unshift(skad.get(x)[1]); return w; }
    for (const k of STRZALKI) { const na = obok(p, i, k); if (na < 0 || p.pola[na] === '#') continue; const y = na + n * (z | bit(na)); if (!skad.has(y)) { skad.set(y, [s, k]); kolejka.push(y); } }
  }
  return null;
}
export const zakrety = (l) => l.reduce((s, k, i) => s + (i && k !== l[i - 1] ? 1 : 0), 0);

/** Wszystkie poprawki jednej strzałki, po których program dochodzi do mety: [numer klocka, dobra strzałka]. */
export function poprawki(p, program) {
  const w = []; program.forEach((k, i) => { if (typeof k === 'string') for (const x of STRZALKI) if (x !== k && przebieg(p, program.map((y, j) => (j === i ? x : y))).wynik === 'meta') w.push([i, x]); }); return w;
}
/** Ten sam ciąg strzałek zapisany najmniejszą liczbą klocków, z najwyżej jedną pętlą. */
export function najkrotszyZapis(l) {
  let naj = [...l]; for (let a = 0; a < l.length; a++) for (let b = 1; b <= 3; b++) for (let r = RAZY[0]; r <= RAZY[1] && a + b * r <= l.length; r++) { const co = l.slice(a, a + b); if (!co.every((k, i) => { for (let x = 1; x < r; x++) if (l[a + x * b + i] !== k) return false; return true; })) break; const w = [...l.slice(0, a), { r, co }, ...l.slice(a + b * r)]; if (ile(w) < ile(naj)) naj = w; }
  return naj;
}

// ------------------------------------------------------------------ plansze

/**
 * Stopnie trudności. tryb: „krok” (dotknięcie od razu robi krok), „program” (układasz i uruchamiasz), „petla” (cały program to jedna pętla), „blad” (gotowy program z jedną złą strzałką).
 * dlugosc: ile strzałek ma najkrótsza droga; pole: największa plansza; zapas: o ile więcej miejsc na klocki, niż trzeba; petla: klocek „powtórz” można dołożyć.
 */
export const STOPNIE = {
  k1: { tryb: 'krok', dlugosc: [2, 3], pole: [3, 3], sciezka: 1 }, k2: { tryb: 'krok', dlugosc: [3, 4], pole: [3, 3], przeszkody: [1, 2] },
  s2: { tryb: 'program', dlugosc: [2, 2], pole: [3, 3], sciezka: 1 }, s3: { tryb: 'program', dlugosc: [3, 3], pole: [4, 4], sciezka: 1, zakrety: 1 },
  s4: { tryb: 'program', dlugosc: [4, 5], pole: [4, 4], przeszkody: [2, 4], zapas: 1, zakrety: 1 }, s5: { tryb: 'program', dlugosc: [5, 7], pole: [4, 4], przeszkody: [2, 4], zbierz: 1, zapas: 2, zakrety: 2 }, s6: { tryb: 'program', dlugosc: [7, 9], pole: [5, 5], przeszkody: [4, 7], zbierz: 2, zapas: 2, zakrety: 3 },
  p1: { tryb: 'petla', cialo: 1, razy: [3, 4] }, p2: { tryb: 'petla', cialo: 2, razy: [3, 4] }, p3: { tryb: 'program', petla: 1, cialo: [2, 3], razy: [2, 3], obok: [1, 3], zapas: 1 },
  b1: { tryb: 'blad', dlugosc: [4, 5], pole: [4, 4], przeszkody: [2, 4], zakrety: 1 }, b2: { tryb: 'blad', dlugosc: [6, 8], pole: [5, 4], przeszkody: [3, 5], zbierz: 1, zakrety: 2, pozniej: 1 },
  n1: { tryb: 'program', dlugosc: [6, 9], pole: [5, 4], przeszkody: [2, 5], zbierz: 2, zapas: 0, krotko: 1, zakrety: 2 }, n2: { tryb: 'program', petla: 1, cialo: [2, 3], razy: [2, 4], obok: [0, 2], zapas: 0, krotko: 1 },
};

const NAJWIEKSZA = 5;
/** Plansza z samej drogi: pola są tylko tam, którędy trzeba iść, i nie da się pójść na skróty. */
function zeStrzalek(l, [mw, mh] = [NAJWIEKSZA, NAJWIEKSZA]) {
  let x = 0, y = 0; const pkt = [[0, 0]]; for (const k of l) { x += KIER[k][0]; y += KIER[k][1]; if (pkt.some(([a, b], i) => Math.abs(a - x) + Math.abs(b - y) <= (i === pkt.length - 1 ? 0 : 1))) return null; pkt.push([x, y]); }
  const x0 = Math.min(...pkt.map((q) => q[0])), y0 = Math.min(...pkt.map((q) => q[1])), w = Math.max(...pkt.map((q) => q[0])) - x0 + 1, h = Math.max(...pkt.map((q) => q[1])) - y0 + 1; if (w > mw || h > mh) return null;
  const nr = pkt.map(([a, b]) => (b - y0) * w + a - x0), pola = Array(w * h).fill(' '); for (const i of nr) pola[i] = '.'; return { w, h, pola: pola.join(''), start: nr[0], meta: nr.at(-1), zbierz: [], stoi: {} };
}
/** Puste rzędy i kolumny na brzegach nic nie mówią, a zabierają miejsce na ekranie. */
function przytnij(p) {
  const jest = [...p.pola].map((z, i) => (z === ' ' ? null : [i % p.w, Math.floor(i / p.w)])).filter(Boolean), x0 = Math.min(...jest.map((q) => q[0])), x1 = Math.max(...jest.map((q) => q[0])), y0 = Math.min(...jest.map((q) => q[1])), y1 = Math.max(...jest.map((q) => q[1])), w = x1 - x0 + 1, h = y1 - y0 + 1;
  const n = (i) => (Math.floor(i / p.w) - y0) * w + (i % p.w) - x0; let pola = ''; for (let y = y0; y <= y1; y++) pola += p.pola.slice(y * p.w + x0, y * p.w + x1 + 1);
  return { ...p, w, h, pola, start: n(p.start), meta: n(p.meta), zbierz: p.zbierz.map(n) };
}
/** Obok samej drogi staje kilka rzeczy, żeby było co omijać i na co patrzeć. Na samą drogę nic nie wchodzi, więc rozwiązanie zostaje to samo. */
function przyDrodze(p, los, naj) {
  const dw = p.w < 3 ? 1 : 0, dh = p.h < 3 ? 1 : 0, lewa = los() < .5 ? dw : 0, gora = los() < .5 ? dh : 0, w = p.w + dw, h = p.h + dh, n = (i) => (Math.floor(i / p.w) + gora) * w + (i % p.w) + lewa, pola = Array(w * h).fill(' '); [...p.pola].forEach((z, i) => { pola[n(i)] = z; });
  const q = { ...p, w, h, pola: pola.join(''), start: n(p.start), meta: n(p.meta) }, wolne = pola.map((z, i) => (z === ' ' && STRZALKI.some((k) => { const [x, y] = [(i % w) + KIER[k][0], Math.floor(i / w) + KIER[k][1]]; return x >= 0 && y >= 0 && x < w && y < h && pola[y * w + x] === '.'; }) ? i : -1)).filter((i) => i >= 0);
  for (let i = Math.min(naj, 1 + Math.floor(los() * naj)); i > 0 && wolne.length; i--) pola[wolne.splice(Math.floor(los() * wolne.length), 1)[0]] = '#'; return przytnij({ ...q, pola: pola.join('') });
}
/** Plansza z przeszkodami: jest którędy obejść, a pola, na które nie da się wejść, znikają. */
function zPrzeszkodami(s, los) {
  const L = (a, b) => a + Math.floor(los() * (b - a + 1)), w = L(Math.max(3, s.pole[0] - 1), s.pole[0]), h = L(Math.max(3, s.pole[1] - 1), s.pole[1]), n = w * h, pola = Array(n).fill('.'), wolne = Array.from({ length: n }, (_, i) => i), wez = () => wolne.splice(Math.floor(los() * wolne.length), 1)[0];
  const start = wez(), meta = wez(), zbierz = Array.from({ length: s.zbierz || 0 }, wez); for (let i = L(...s.przeszkody); i > 0; i--) pola[wez()] = '#'; for (let i = L(0, Math.floor(n / 8)); i > 0; i--) pola[wez()] = ' ';
  let p = { w, h, pola: pola.join(''), start, meta, zbierz, stoi: {} }; const l = najkrotsza(p); if (!l || l.length < s.dlugosc[0] || l.length > s.dlugosc[1] || zakrety(l) < (s.zakrety || 0)) return null;
  const byl = new Set([start]), kol = [start]; for (const i of kol) for (const k of STRZALKI) { const na = obok(p, i, k); if (na >= 0 && p.pola[na] !== '#' && !byl.has(na)) { byl.add(na); kol.push(na); } }
  const przy = (i) => STRZALKI.some((k) => { const na = obok(p, i, k); return byl.has(na); }), czyste = pola.map((z, i) => (z === '.' ? (byl.has(i) ? '.' : ' ') : z === '#' ? (przy(i) ? '#' : ' ') : ' ')); if (!czyste.includes('#')) return null;
  p = przytnij({ ...p, pola: czyste.join('') }); return { p, l };
}
/** Droga „do najbliższej rzeczy, potem do następnej” ma być dłuższa niż najkrótsza: wtedy naprawdę jest nad czym myśleć. */
function naZywiol(p) {
  let od = p.start, mam = [], n = 0; while (mam.length < p.zbierz.length) { const l = p.zbierz.filter((i) => !mam.includes(i)).map((i) => [najkrotsza({ ...p, meta: i, zbierz: [] }, od)?.length ?? 99, i]).sort((a, b) => a[0] - b[0])[0]; n += l[0]; od = l[1]; mam = [...mam, l[1]]; } return n + (najkrotsza({ ...p, zbierz: [] }, od)?.length ?? 99);
}

function sprobuj(s, los) {
  const L = (a, b) => a + Math.floor(los() * (b - a + 1)), z1 = (l) => l[Math.floor(los() * l.length)], dalej = (k) => z1(STRZALKI.filter((x) => !k || x !== ODWROTNA[k])), ciag = (n, k = null) => { const l = []; for (let i = 0; i < n; i++) l.push((k = dalej(k))); return l; };
  if (s.tryb === 'petla') { const co = ciag(s.cialo); if (s.cialo === 2 && co[0] === co[1]) return null; const r = L(...s.razy), p = zeStrzalek(powtorz(co, r)); return p && { ...p, rowno: 1, miejsc: s.cialo, wzor: [{ r, co }] }; }
  if (s.petla) {
    const co = ciag(L(...s.cialo)), r = L(...s.razy), n = L(...s.obok), a = L(0, n), l = [...ciag(a, null), ...powtorz(co, r), ...ciag(n - a, co.at(-1))], p = l.length <= 12 && zeStrzalek(l); if (!p) return null;
    const wzor = najkrotszyZapis(l), m = ile(wzor) + s.zapas; const w = wzor.find((k) => k.co)?.co || []; return m <= 7 && m < l.length - 1 && new Set(w).size > 1 && (wzor.length > 1 || w.length > 2) ? { ...p, rowno: 1, miejsc: m, petla: 1, wzor } : null;
  }
  if (s.sciezka) { const l = ciag(L(...s.dlugosc)), p = zakrety(l) >= (s.zakrety || 0) && zeStrzalek(l, s.pole); return p ? { ...p, miejsc: l.length, wzor: l } : null; }
  const x = zPrzeszkodami(s, los); if (!x) return null; const { p, l } = x; if (s.krotko && naZywiol(p) <= l.length) return null; if (s.tryb !== 'blad') return { ...p, miejsc: l.length + (s.zapas || 0), wzor: najkrotsza(p) };
  const i = L(1, l.length - 1), dane = l.map((k, j) => (j === i ? z1(STRZALKI.filter((y) => y !== k)) : k)), b = przebieg(p, dane); if (b.wynik === 'meta' || poprawki(p, dane).length !== 1 || (s.pozniej && !(b.stop ? b.stop.i > i : true))) return null;
  return { ...p, miejsc: l.length, wzor: l, dane };
}
/** Patrzymy trochę z góry, więc to, co wysokie, zasłania pole za sobą. Na start Pandziczek nie zasłania mety ani tego, co ma zebrać, a przed nimi nie rośnie nic wysokiego. */
const WYSOKIE = new Set(['drzewo', 'choinka', 'palma', 'parasol', 'balwanek', 'krzaczek', 'planeta']), wazne = (p, i) => i === p.meta || p.zbierz.includes(i);
/** Plansza na danym stopniu. To samo ziarno i miejsce zawsze dają to samo. Rozwiązanie („wzor”) jest sprawdzone, zanim plansza trafi do dziecka. */
export function plansza(stopien, ziarno, miejsce = 'laka') {
  const s = STOPNIE[stopien] || STOPNIE.s3, los = losy(ziarno), z1 = (l) => l[Math.floor(los() * l.length)], m = MIEJSCA[miejsce] || MIEJSCA.laka; let p = null;
  for (let i = 0; i < 4000 && !p; i++) { p = sprobuj(s, los); if (p && !p.pola.includes('#')) p = przyDrodze(p, los, s.tryb === 'krok' ? 1 : 3); if (p && (wazne(p, p.start - p.w) || przebieg(p, p.wzor).wynik !== 'meta')) p = null; }
  p ||= { w: 4, h: 1, pola: '....', start: 0, meta: 3, zbierz: [], stoi: {}, miejsc: s.tryb === 'petla' ? 1 : 3, wzor: s.tryb === 'petla' ? [{ r: 3, co: ['P'] }] : ['P', 'P', 'P'] };
  const stoi = {}; let ost = null; [...p.pola].forEach((z, i) => { if (z === '#') { const niskie = wazne(p, i - p.w); stoi[i] = ost = z1(m.stoi.filter((x) => x !== ost && !(niskie && WYSOKIE.has(x)))); } });
  return { stopien, miejsce: MIEJSCA[miejsce] ? miejsce : 'laka', tryb: s.tryb, ...(s.krotko ? { krotko: 1 } : {}), ...p, stoi, cel: z1(m.cele), co: p.zbierz.length ? z1(m.zbiera) : null };
}

/**
 * Co podpowiedzieć przy takim programie. Zwraca { i, k }: na miejscu i ma leżeć strzałka k; { i, j, k }: to samo w środku pętli; { r }: tyle ma być powtórzeń; { i }: ten klocek jest zły.
 * Podpowiedź zostawia wszystko, co już jest dobre, więc dziecko nie zaczyna od nowa.
 */
export function podpowiedz(p, program) {
  if (p.tryb === 'blad') { const [x] = poprawki(p, program); if (x) return { i: x[0], k: x[1] }; const i = p.wzor.findIndex((k, j) => k !== program[j]); return i < 0 ? null : { i, k: p.wzor[i] }; }
  if (p.tryb === 'petla') { const w = p.wzor[0], ma = program[0]?.co ? program[0] : { r: 0, co: [] }, j = w.co.findIndex((k, x) => k !== ma.co[x]); return j >= 0 ? { i: 0, j, k: w.co[j] } : ma.r !== w.r ? { i: 0, r: w.r } : null; }
  if (p.petla) return null;
  for (let n = program.length; n >= 0; n--) { const b = przebieg(p, program.slice(0, n)); if (b.stop || b.wynik === 'meta') continue; const l = najkrotsza(p, b.pole, b.mam); if (l && (p.tryb === 'krok' || n + l.length <= p.miejsc)) return { i: n, k: l[0] }; }
  return null;
}
