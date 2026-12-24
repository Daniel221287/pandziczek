// „Nie wiem, czy o to pytasz”: gotowe pytania, które mówią o tym samym co pytanie dziecka. Każde z nich ma już sprawdzoną odpowiedź.
// Z tej listy wybiera dziecko (przyciskiem), a w aplikacji z modelem AI także model. Model niczego tu nie wymyśla: podaje tylko numer.
import { spisZdan } from './domysl.js';
import { uprosc } from './tekst.js';

const PUSTE = new Set('czemu dlaczego jak jaki jaka jakie jakim co kto kogo gdzie kiedy ile ilu czy skad sie bierze biora jest sa ma maja mamy taki taka takie takiego nie tak to ten ta te tym tego tej i a w na z ze do po o od za by jakby byl byla bylo beda bedzie mi mam moge moj moja jego jej im ich nim raz tylko caly cala kawalek ciagle dlugo albo mowi bo bardzo pandziczku pokaz mnie ciebie ci cie gdy jesli stalo dzieje dziala robi robia rozne wszystko wszystkie zawsze czasem potem teraz juz jeszcze musi trzeba mozna ktory ktora ktore isc zostawia'.split(' '));
/** Początek słowa bez końcówki: „wielbłądy” i „wielbłąd” to to samo, „wielki” już nie. */
const rdzen = (s) => { const x = s.replace(/[aeiouy]+$/, ''), n = x.length; return n < 3 ? s.slice(0, 3) : x.slice(0, n < 6 ? n : Math.min(6, n - 1)); };
const rdzenie = (t) => [...new Set(uprosc(t).split(' ').filter((s) => s.length > 2 && !PUSTE.has(s)).map(rdzen))];

let gdzie = null;                                            // początek słowa ➜ gotowe pytania, w których jest
const waga = (r) => Math.log(1200 / (gdzie.get(r)?.tematy.size || 1));
function uloz() {
  if (gdzie) return; gdzie = new Map();
  for (const [z, co] of spisZdan()) { if (!z.endsWith('?') || /^(angielski|pokaz|o-mnie):/.test(co)) continue; const r = rdzenie(z), q = { co, z, ile: r.length }; for (const x of r) { let g = gdzie.get(x); if (!g) gdzie.set(x, (g = { tematy: new Set(), l: [] })); g.tematy.add(co); g.l.push(q); } }
}
const krewny = (x, y) => x.length > 3 && y.length > 3 && Math.abs(x.length - y.length) === 1 && (x.startsWith(y) || y.startsWith(x));
/** Najbliższe tematy, od najlepszego: [{ co, z: „Skąd się bierze miód?”, p }]. Rzadkie wspólne słowo waży więcej niż częste, a obce słowa w gotowym pytaniu trochę je oddalają. Musi się zgadzać co najmniej piąta część pytania. */
export function bliskie(tekst, ile = 8) {
  uloz(); const moje = rdzenie(tekst), calosc = moje.reduce((a, x) => a + waga(x), 0), punkty = new Map(), naj = new Map(); if (!moje.length) return [];
  for (const [y, g] of gdzie) { const w = moje.includes(y) ? 1 : moje.some((x) => krewny(x, y)) ? .75 : 0; if (w) for (const q of g.l) { const n = punkty.get(q) || { p: 0, wspolne: 0 }; n.p += w * waga(y); n.wspolne++; punkty.set(q, n); } }
  for (const [q, n] of punkty) { if (n.p < calosc * .22) continue; const p = n.p * (1 - .18 * Math.min(3, q.ile - n.wspolne)), b = naj.get(q.co); if (!b || p > b.p) naj.set(q.co, { co: q.co, z: q.z, p }); }
  return [...naj.values()].filter((x) => x.p > 2).sort((a, b) => b.p - a.p).slice(0, ile);
}
/** Dwa, trzy pytania na przyciski: tylko te, które są niemal tak dobre jak najlepsze. */
export function doWyboru(tekst, ile = 3) { const l = bliskie(tekst, 12), p = l[0]?.p || 0; return l.filter((x) => x.p >= p * .72 && x.z.length <= 44).slice(0, ile); }
