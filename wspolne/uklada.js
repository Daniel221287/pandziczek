// Matematyka z programu nauczania: jeden temat, jedna funkcja. Zadania liczy program, więc wynik zawsze się zgadza.
// Zadanie z liczbą: { t, w, h, po, tab, obr, pul, wybor }. Zadanie z wyborem: { t, d, zle, h, po, tab, fig, obr, wz }.
// t mówi Pandziczek, w albo d to dobra odpowiedź, h podpowiada drogę i NIGDY nie zdradza wyniku, po tłumaczy krok po kroku.
// W t, h i po liczby są słowami, bo czyta je głos. Cyfry stoją na tablicy (tab). Pilnuje tego testy/program.test.mjs.
import { slownie, odmien } from './tekst.js';
import { ciag, zadanieDuze, zPulapka } from './lamiglowki.js';
import { zadanieSrednie } from './rachunki.js';
import { zTabliczki } from './cwiczenia.js';
import { rzymska } from './lekcje.js';
import { RZECZY, biernik, mianownik } from './matematyka.js';
import { FIGURY, BRYLY, MIARY } from '../tresci/polski.js';

const s = slownie, wielka = (t) => t[0].toLocaleUpperCase('pl') + t.slice(1), minus = (n) => String(n).replace('-', '−');
const ile = (n, f, r) => `${s(n, r)} ${odmien(n, f)}`, nwd = (a, b) => (b ? nwd(b, a % b) : a);
const CM = ['centymetr', 'centymetry', 'centymetrów'], ZL = ['złoty', 'złote', 'złotych'], ST = ['stopień', 'stopnie', 'stopni'], DNI = ['dzień', 'dni', 'dni'], MIN = ['minuta', 'minuty', 'minut'];
/** Trzy odpowiedzi: dobra i dwie z typowych pomyłek, od najmniejszej. */
const trzy = (k, w, ...pomylki) => { const z = [...new Set(pomylki.filter((x) => Number.isInteger(x) && x >= 0 && x !== w))].slice(0, 2); for (const x of zPulapka(w, null, k.los)) if (z.length < 2 && x !== w && !z.includes(x)) z.push(x); return [w, ...z].sort((a, b) => a - b); };
/** Gotowe zadanie z rachunki.js albo lamiglowki.js, tylko z naszego tematu. */
const gotowe = (z) => ({ t: z.tekst, w: z.wynik, h: z.h, po: z.po, wybor: z.wybor, wiersze: z.ekran?.wiersze, obr: z.obrazek });

// ------------------------------------------------------------------ ułamki słowami: jedna trzecia, dwie trzecie, pięć ósmych

const MIAN = { 2: 'drug', 3: 'trzeci', 4: 'czwart', 5: 'piąt', 6: 'szóst', 7: 'siódm', 8: 'ósm', 9: 'dziewiąt', 10: 'dziesiąt', 12: 'dwunast', 15: 'piętnast', 16: 'szesnast', 18: 'osiemnast', 20: 'dwudziest', 24: 'dwudzieste czwart', 100: 'setn' };
const formyM = (m) => { const r = MIAN[m]; if (m === 2) return ['druga', 'drugie', 'drugich']; if (m === 3) return ['trzecia', 'trzecie', 'trzecich']; if (m === 24) return ['dwudziesta czwarta', 'dwudzieste czwarte', 'dwudziestych czwartych']; return [r + 'a', r + 'e', r + 'ych']; };
export const ulamek = (l, m) => `${s(l, 'k')} ${odmien(l, formyM(m))}`;
const poSkroceniu = (l, m) => { const d = nwd(l, m); return [l / d, m / d]; };
/** Głosem: „trzy czwarte” pasuje do 3/4. Zwykłe „trzecia” znaczyłoby wtedy trzecią odpowiedź na ekranie. */
const wzUlamka = (l, m) => [`=${prosto(s(l, 'k')).split(' ').pop()}+${prosto(formyM(m)[0]).split(' ').pop().slice(0, -1)}`, ...(l === 1 && m === 2 ? ['polow'] : [])];
const prosto = (t) => t.replace(/[ąćęłńóśźż]/g, (z) => ({ ą: 'a', ć: 'c', ę: 'e', ł: 'l', ń: 'n', ó: 'o', ś: 's', ź: 'z', ż: 'z' })[z]);
/** 27 dziesiątych: „dwa i siedem dziesiątych”, a na tablicy 2,7. */
export const dziesietna = (n) => { const c = Math.floor(n / 10), r = n % 10; return !r ? s(c) : c ? `${s(c)} i ${ulamek(r, 10)}` : ulamek(r, 10); };
const zPrzecinkiem = (n) => (n % 10 ? `${Math.floor(n / 10)},${n % 10}` : String(n / 10));
const wzLiczby = (n) => [`=${Math.abs(n)}`, prosto(s(n)).split(' ').map((x) => '=' + x).join('+')];

// ------------------------------------------------------------------ przedszkole i zerówka

const DNI_T = ['poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota', 'niedziela'], MIES = ['styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec', 'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień'];
const PO_MIES = ['styczniu', 'lutym', 'marcu', 'kwietniu', 'maju', 'czerwcu', 'lipcu', 'sierpniu', 'wrześniu', 'październiku', 'listopadzie', 'grudniu'], DLUG = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], DOPEL = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
const WZORKI = [[['🔴', 'czerwon'], ['🔵', 'niebiesk'], ['🟡', 'zolt'], ['🟢', 'zielon']], [['🍎', 'jabl'], ['🍌', 'banan'], ['🍓', 'truskaw'], ['🍊', 'mandaryn|pomarancz']], [['⭐', 'gwiazd'], ['🌙', 'ksiezyc'], ['☀️', 'slon'], ['☁️', 'chmur']], [['🐱', 'kot'], ['🐶', 'pies|=psa'], ['🐸', 'zab'], ['🐰', 'krol']]];
const KSZTALTY = { kolo: ['Koło 🔵', 'kolo|=kola|=kolko', 'Nie ma ani jednego rogu.'], kwadrat: ['Kwadrat 🟥', 'kwadrat', 'Policz rogi i popatrz, czy boki są takie same.'], trojkat: ['Trójkąt 🔺', 'trojkat', 'Policz rogi paluszkiem.'], prostokat: ['Prostokąt 🚪', 'prostokat', 'Dwa boki są długie, a dwa krótsze.'] };
const MA_KSZTALT = [['talerz', '🍽️', 'kolo'], ['moneta', '🪙', 'kolo'], ['drzwi', '🚪', 'prostokat'], ['książka', '📕', 'prostokat'], ['kawałek pizzy', '🍕', 'trojkat'], ['namiot z przodu', '⛺', 'trojkat'], ['banknot', '💵', 'prostokat'], ['guzik', '🔘', 'kolo']];
const dodaj = (k, max) => { const x = k.z1(RZECZY), a = k.L(1, max - 1), b = k.L(1, max - a), w = a + b; return { t: `Na jednej łapce mam ${biernik(a, x)}, a na drugiej ${biernik(b, x)}. Ile to razem?`, w, obr: `${x.znak.repeat(a)}  +  ${x.znak.repeat(b)}`, h: 'Wyprostuj paluszki na obu rączkach i policz wszystkie razem.', po: `${wielka(s(a))} i jeszcze ${s(b)} to ${s(w)}.` }; };

export const UKLADA = {
  'p-licz': (k) => { const x = k.z1(RZECZY), n = k.L(k.st ? 4 : 2, k.st ? 10 : 5); return { t: `Popatrz na obrazek i policz paluszkiem. Ile widzisz ${x.f[2]}?`, w: n, obr: x.znak.repeat(n), h: 'Dotykaj każdego obrazka tylko raz i licz na głos.', po: `Policzone: ${mianownik(n, x)}!` }; },
  'p-wiecej': (k) => {
    const x = k.z1(RZECZY), y = k.z1(RZECZY.filter((q) => q !== x)), rowne = k.L(1, 6) === 1, a = k.L(2, k.st ? 8 : 5), b = rowne ? a : k.z1([1, 2, 3, 4, 5, 6, 7, 8].filter((q) => q !== a && q <= (k.st ? 8 : 5))), mniej = k.st > 0 && k.L(0, 1), n = (q) => `${wielka(q.f[2])} ${q.znak}`, wieksze = a > b ? x : y, mniejsze = a > b ? y : x, d = rowne ? 'Tyle samo ⚖️' : n(mniej ? mniejsze : wieksze);
    return { t: `Popatrz na tablicę. Czego jest ${mniej ? 'mniej' : 'więcej'}: ${x.f[2]} czy ${y.f[2]}? A może tyle samo?`, d, zle: [n(x), n(y), 'Tyle samo ⚖️'].filter((q) => q !== d), wiersze: [['duze', x.znak.repeat(a)], ['duze', y.znak.repeat(b)]], h: 'Połącz je w pary. Czego zostanie bez pary?', po: `Policzmy: ${mianownik(a, x)} i ${mianownik(b, y)}.`, wz: { 'Tyle samo ⚖️': ['tyle+samo', 'rown'] } };
  },
  'p-dodaj': (k) => dodaj(k, k.st ? 10 : 5),
  'p-odejmij': (k) => { const x = k.z1(RZECZY), a = k.L(k.st ? 5 : 2, k.st ? 10 : 5), b = k.L(1, a - 1), w = a - b; return { t: `Na talerzyku ${a <= 4 ? 'były' : 'było'} ${mianownik(a, x)}. Chowam ${biernik(b, x)} za plecki. Ile zostaje na talerzyku?`, w, obr: x.znak.repeat(a), h: 'Pokaż tyle paluszków, ile było na początku, i zegnij te schowane.', po: `${wielka(s(a))} odjąć ${s(b)} to ${s(w)}.` }; },
  'p-figury': (k) => {
    const rzecz = k.L(0, 1) ? k.worek('p-ksztalt', MA_KSZTALT) : null, f = rzecz ? rzecz[2] : k.worek('p-figury', Object.keys(KSZTALTY)), [d, , h] = KSZTALTY[f];
    return { t: rzecz ? `Jaki kształt ma ${rzecz[0]}?`.replace('ma drzwi', 'mają drzwi') : 'Popatrz na tablicę. Jaka to figura?', d, zle: k.miesz(Object.keys(KSZTALTY).filter((q) => q !== f)).slice(0, 2).map((q) => KSZTALTY[q][0]), ...(rzecz ? { obr: rzecz[1] } : { fig: f }), h, po: FIGURY[f][3], wz: Object.fromEntries(Object.values(KSZTALTY).map((q) => [q[0], [q[1]]])) };
  },
  'p-wzor': (k) => {
    const z = k.miesz(k.z1(WZORKI)), [a, b, c] = z, cykl = k.st ? k.z1([[a, b, c], [a, a, b], [a, b, b]]) : [a, b], n = cykl.length * 2 + k.L(0, cykl.length - 1), l = Array.from({ length: n }, (_, i) => cykl[i % cykl.length][0]), d = cykl[n % cykl.length][0], trzeci = [...cykl.map((q) => q[0]), c[0]].find((q) => q !== d && q !== a[0]) || b[0];
    return { t: 'Popatrz na wzorek na tablicy. Co powinno być dalej?', d, zle: [...new Set([a[0], b[0], c[0], trzeci])].filter((q) => q !== d).slice(0, 2), wiersze: [['duze', l.join('') + '❓']], h: 'Powiedz wzorek na głos od samego początku. Co się powtarza?', po: 'Ten wzorek kręci się w kółko, zawsze w tej samej kolejności.', wz: Object.fromEntries(z.map((q) => [q[0], [q[1]]])) };
  },
  'p-dni': (k) => {
    if (k.st && k.L(0, 1)) { const i = k.L(0, 11), d = MIES[(i + 1) % 12]; return { t: `Który miesiąc przychodzi po ${PO_MIES[i]}?`, d: wielka(d), zle: [wielka(MIES[(i + 11) % 12]), wielka(MIES[(i + 5) % 12])], obr: '📅', h: 'Powiedz po kolei wszystkie miesiące, od samego początku roku.', po: `Po kolei: ${MIES[i]}, ${d}.` }; }
    const i = k.L(0, 6), jutro = k.L(0, 2) > 0, d = DNI_T[(i + (jutro ? 1 : 6)) % 7];
    return { t: `Dzisiaj jest ${DNI_T[i]}. Jaki dzień ${jutro ? 'będzie jutro' : 'był wczoraj'}?`, d: wielka(d), zle: [wielka(DNI_T[(i + (jutro ? 6 : 1)) % 7]), wielka(DNI_T[(i + 3) % 7])], obr: '📅', h: 'Powiedz po kolei wszystkie dni tygodnia.', po: jutro ? `Po kolei: ${DNI_T[i]}, ${d}.` : `Po kolei: ${d}, ${DNI_T[i]}.` };
  },
  'p-monety': (k) => {
    if (k.L(0, 2) === 0) { const cena = k.L(2, 9), mam = k.z1([1, 2, 5, 10].filter((x) => x !== cena)), tak = mam >= cena; return { t: `Lizak kosztuje ${ile(cena, ZL)}, a ja mam ${ile(mam, ZL)}. Starczy mi?`, d: tak ? 'Tak, starczy 👍' : 'Nie, to za mało 👎', zle: [tak ? 'Nie, to za mało 👎' : 'Tak, starczy 👍'], raz: true, wiersze: [['duze', `🍭 ${cena} zł   🪙 ${mam} zł`]], h: '', po: tak ? `Tak, bo ${s(mam)} to ${mam === cena ? 'dokładnie tyle, ile trzeba' : 'więcej, niż trzeba'}.` : `Za mało. Brakuje jeszcze ${mam - cena === -1 ? 'jednego złotego' : `tyle: ${ile(cena - mam, ZL)}`}.`, wz: { 'Tak, starczy 👍': ['=tak|starcz'], 'Nie, to za mało 👎': ['=nie|=malo'] } }; }
    const m = k.miesz([1, 2, 5, 5, 2, 1]).slice(0, k.st ? 3 : 2).sort((a, b) => b - a), w = m.reduce((a, b) => a + b, 0);
    return { t: `W skarbonce leżą monety: ${m.map((x) => ile(x, ZL)).join(', ').replace(/, ([^,]+)$/, ' i $1')}. Ile to razem złotych?`, w, wybor: trzy(k, w, m.length, w + 1), wiersze: [['duze', m.map((x) => `🪙 ${x} zł`).join('   ')]], h: 'Zacznij od największej monety i dokładaj następne.', po: `Dodajemy: ${m.map((x) => s(x)).join(', ').replace(/, ([^,]+)$/, ' i $1')}. Razem ${s(w)}.` };
  },

  // ---------------------------------------------------------------- klasy 1–3

  'm-20': (k) => {
    const plus = k.L(0, 1);
    if (!k.st) { const w = k.L(11, 19), b = k.L(1, w - 10 || 1), a = w - b; if (a >= 10 && b) return plus ? { t: `Ile to jest ${s(a)} plus ${s(b)}?`, w, tab: `${a} + ${b} = ?`, h: 'Dziesiątka zostaje na miejscu. Dodaj same jedności.', po: `${wielka(s(a))} plus ${s(b)} to ${s(w)}.`, pul: w + 1 } : { t: `Ile to jest ${s(w)} minus ${s(b)}?`, w: a, tab: `${w} − ${b} = ?`, h: 'Dziesiątka zostaje na miejscu. Odejmij same jedności.', po: `${wielka(s(w))} minus ${s(b)} to ${s(a)}.`, pul: a + 1 }; }
    if (plus) { const a = k.L(6, 9), b = k.L(11 - a, 9), w = a + b, d = 10 - a; return { t: `Ile to jest ${s(a)} plus ${s(b)}?`, w, tab: `${a} + ${b} = ?`, h: `Najpierw dopełnij ${s(a)} do dziesięciu, a potem dodaj resztę.`, po: `${wielka(s(a))} plus ${s(d)} to dziesięć${b > d ? `, a dziesięć plus ${s(b - d)} to ${s(w)}` : ''}.`, pul: w + 1 }; }
    const a = k.L(11, 17), j = a - 10, b = k.L(j + 1, 9), w = a - b; return { t: `Ile to jest ${s(a)} minus ${s(b)}?`, w, tab: `${a} − ${b} = ?`, h: 'Najpierw zejdź do dziesięciu, a potem odejmij resztę.', po: `${wielka(s(a))} minus ${s(j)} to dziesięć, a dziesięć minus ${s(b - j)} to ${s(w)}.`, pul: w + 1 };
  },
  'm-100': (k) => gotowe(zadanieSrednie(8, k.los, k.st ? 'plus' : k.z1(['dziesiatki', 'plus']))),
  'm-100o': (k) => gotowe(zadanieSrednie(8, k.los, 'minus')),
  'm-okienko': (k) => {
    if (k.st < 2) return gotowe(zadanieSrednie(k.st ? 8 : 7, k.los, 'brak'));
    const b = k.L(2, 9), w = k.L(2, 9), a = b * w; return k.L(0, 1) ? { t: `Jaka liczba razy ${s(b)} daje ${s(a)}?`, w, tab: `? × ${b} = ${a}`, h: `Podziel ${s(a)} przez ${s(b)}.`, po: `${wielka(s(w))} razy ${s(b)} to ${s(a)}.`, pul: w + 1 } : { t: `Od jakiej liczby trzeba odjąć ${s(b + 10)}, żeby zostało ${s(w + 20)}?`, w: b + w + 30, tab: `? − ${b + 10} = ${w + 20}`, h: 'Cofnij się: dodaj obie liczby z tablicy.', po: `${wielka(s(w + 20))} plus ${s(b + 10)} to ${s(b + w + 30)}.`, pul: Math.abs(w + 10 - b) };
  },
  'm-razy': (k) => { for (;;) { const z = zTabliczki([7, 8, 9][k.st], k.los); if (z.typ === 'razy') return gotowe(z); } },
  'm-dziel': (k) => { if (k.st < 2) return gotowe(zadanieSrednie(8, k.los, 'dziel')); for (;;) { const z = zTabliczki(9, k.los); if (z.typ === 'dziel') return gotowe(z); } },
  'm-parz': (k) => {
    const p = k.L(0, 1), max = [20, 100, 1000][k.st], los = (r) => { let n = k.L(1, max); if (n % 2 !== r) n++; return n; }, d = los(p ? 0 : 1), z = new Set(); while (z.size < 2) z.add(los(p ? 1 : 0)); const c = d % 10;
    return { t: `Która z tych liczb jest ${p ? 'parzysta' : 'nieparzysta'}?`, d: String(d), zle: [...z].map(String), h: `Popatrz tylko na ostatnią cyfrę. Czy tyle skarpetek da się połączyć w pary${p ? '' : ' bez reszty'}?`, po: `${wielka(s(d))} jest ${p ? 'parzyste' : 'nieparzyste'}, bo na końcu stoi ${s(c)}.`, wz: Object.fromEntries([d, ...z].map((n) => [String(n), wzLiczby(n)])) };
  },
  'm-duze': (k) => {
    const max = [999, 9999, 9999][k.st], r = k.L(0, 2);
    if (r === 0) { const t = k.st ? k.L(1, 9) : 0, st = k.L(k.st ? 0 : 1, 9), d = k.L(0, 9), j = k.L(1, 9), n = t * 1000 + st * 100 + d * 10 + j, zle = [...new Set([t * 1000 + d * 100 + st * 10 + j, t * 1000 + st * 100 + j * 10 + d, t * 100 + st * 10 + j, n + 100, n + 10])].filter((x) => x !== n && x > 9).slice(0, 2); return { t: `Pokaż na ekranie liczbę: ${s(n)}.`, d: String(n), zle: zle.map(String), h: 'Zapisz ją po kolei: tysiące, setki, dziesiątki i jedności. Gdy czegoś brakuje, stoi tam zero.', po: 'Każda cyfra ma swoje miejsce, a puste miejsce zajmuje zero.', wz: Object.fromEntries([n, ...zle].map((x) => [String(x), [`=${x}`]])) }; }
    if (r === 1) { const n = k.L(Math.ceil(max / 10), max), i = k.L(0, String(n).length - 1), c = Math.floor(n / 10 ** i) % 10; return { t: `Popatrz na liczbę na tablicy. Jaka cyfra stoi na miejscu ${['jedności', 'dziesiątek', 'setek', 'tysięcy'][i]}?`, w: c, wybor: trzy(k, c, ...k.miesz([...String(n)].map(Number))), tab: String(n), h: 'Licz miejsca od końca: jedności, dziesiątki, setki, tysiące.', po: `Od końca: ${[...String(n)].reverse().map((x) => s(+x)).join(', ')}.` }; }
    const z = new Set(); while (z.size < 3) z.add(k.L(Math.ceil(max / 10), max)); const l = [...z], d = Math.max(...l); return { t: 'Która liczba jest największa?', d: String(d), zle: l.filter((x) => x !== d).map(String), h: 'Porównuj cyfry od lewej strony.', po: `Największa jest ta: ${s(d)}.`, wz: Object.fromEntries(l.map((x) => [String(x), [`=${x}`]])) };
  },
  'm-znak': (k) => {
    const max = [20, 100, 1000][k.st], b = k.L(5, max), a = k.L(1, 5) === 1 ? b : k.L(5, max), x = k.st && a > 6 ? k.L(2, Math.min(a - 1, 9)) : 0, d = a < b ? '<' : a > b ? '>' : '=';
    return { t: 'Jaki znak trzeba wstawić zamiast kółka?', d, zle: ['<', '>', '='].filter((q) => q !== d), tab: `${x ? `${a - x} + ${x}` : a}  ◯  ${b}`, h: `${x ? 'Najpierw policz lewą stronę. ' : ''}Dzióbek znaku zawsze otwiera się w stronę większej liczby.`, po: `${wielka(s(a))} to ${a < b ? 'mniej niż' : a > b ? 'więcej niż' : 'tyle samo, co'} ${s(b)}.`, wz: { '<': ['mniejsz'], '>': ['wieksz'], '=': ['=rowna|=rowne|rowna|rownosc'] } };
  },
  'm-rzym': (k) => {
    const n = k.L(1, k.st ? 20 : 12), r = rzymska(n), jak = { 4: 'Mała cyfra przed większą: pięć minus jeden.', 9: 'Mała cyfra przed większą: dziesięć minus jeden.' }[n % 10] || (/[VXL]I/.test(r) ? 'Mniejsze cyfry po większej dodajemy.' : r.length > 1 ? 'Dodajemy to, co znaczą kolejne cyfry.' : 'Tę cyfrę warto zapamiętać.'), h = 'Mniejsza cyfra przed większą to odejmowanie, a po większej dodawanie. Popatrz na stary zegar!';
    if (k.st && k.L(0, 1)) return { t: `Jak zapisać rzymskimi cyframi liczbę ${s(n)}?`, d: r, zle: k.miesz([n - 1, n + 1, n + 2, n + 5].filter((x) => x > 0 && x !== n)).slice(0, 2).map(rzymska), h, po: jak };
    return { t: 'Popatrz na tablicę. Jaka to liczba?', w: n, tab: r, h, po: `To ${s(n)}. ${jak}`, wybor: trzy(k, n, n + (n % 5 === 4 ? 2 : 1), n - 1) };
  },
  'm-ulamki': (k) => {
    const m = k.z1(k.st ? [2, 3, 4, 5, 8] : [2, 3, 4]);
    if (k.L(0, 1)) { const d = `1/${m}`, zle = k.miesz([2, 3, 4, 5, 8].filter((x) => x !== m)).slice(0, 2); return { t: 'Jaka część paska jest zielona?', d, zle: zle.map((x) => `1/${x}`), wiersze: [['duze', '🟩' + '⬜'.repeat(m - 1)]], h: 'Policz wszystkie części razem. To będzie dolna liczba.', po: `Jedna część z ${{ 2: 'dwóch', 3: 'trzech', 4: 'czterech', 5: 'pięciu', 8: 'ośmiu' }[m]} to ${m === 2 ? 'połowa' : ulamek(1, m)}.`, wz: Object.fromEntries([m, ...zle].map((x) => [`1/${x}`, wzUlamka(1, x)])) }; }
    const w = k.L(2, k.st ? 6 : 4), n = w * m, nazwa = m === 2 ? 'połowę' : `jedną ${formyM(m)[0].replace(/a$/, 'ą')}`; return { t: `Tort ma ${ile(n, ['kawałek', 'kawałki', 'kawałków'])}. Zjadamy ${nazwa}. Ile to kawałków?`, w, wybor: trzy(k, w, n - m, w + 1), tab: `🎂 ${n} : ${m} = ?`, h: `Podziel tort na ${s(m, 'k')} ${odmien(m, ['równą część', 'równe części', 'równych części'])}.`, po: `${wielka(s(n))} podzielić na ${s(m)} to ${s(w)}.` };
  },
  'm-zegar': (k) => {
    if (k.st > 1 || (k.st && k.L(0, 1))) return gotowe(zadanieSrednie(8, k.los, 'zegar'));
    const g = k.L(1, 12), pol = k.st > 0 && k.L(0, 1), znak = String.fromCodePoint((pol ? 0x1F55C : 0x1F550) + g - 1), nap = (x) => `${((x + 11) % 12) + 1}:${pol ? '30' : '00'}`, GODZ = ['', 'pierwsza', 'druga', 'trzecia', 'czwarta', 'piąta', 'szósta', 'siódma', 'ósma', 'dziewiąta', 'dziesiąta', 'jedenasta', 'dwunasta'], zle = [g + 1, g + 5].map(nap);
    return { t: 'Popatrz na zegar. Która jest godzina?', d: nap(g), zle, obr: znak, h: pol ? 'Długa wskazówka na dole to pół godziny. Krótka minęła już swoją godzinę.' : 'Gdy długa wskazówka stoi na samej górze, godzinę pokazuje krótka.', po: `Zegar pokazuje: ${GODZ[g]}${pol ? ' trzydzieści' : ''}.`, wz: Object.fromEntries([g, g + 1, g + 5].map((x) => [nap(x), [prosto(GODZ[((x + 11) % 12) + 1]).slice(0, -1), `=${nap(x)}`, `=${((x + 11) % 12) + 1}`]])) };
  },
  'm-kalendarz': (k) => {
    const r = k.L(0, k.st ? 3 : 2);
    if (r === 0) { const i = k.L(0, 11), przed = k.L(0, 1), d = MIES[(i + (przed ? 11 : 1)) % 12]; return { t: przed ? `Jaki miesiąc jest tuż przed tym: ${MIES[i]}?` : `Jaki miesiąc jest zaraz po ${PO_MIES[i]}?`, d: wielka(d), zle: [wielka(MIES[(i + (przed ? 1 : 11)) % 12]), wielka(MIES[(i + 6) % 12])], obr: '📅', h: 'Powiedz po kolei wszystkie miesiące.', po: przed ? `Po kolei: ${d}, ${MIES[i]}.` : `Po kolei: ${MIES[i]}, ${d}.` }; }
    if (r === 1) { const i = k.L(0, 11), n = DLUG[i]; return { t: `Ile dni ma ${MIES[i]}${i === 1 ? ' w zwykłym roku' : ''}?`, w: n, wybor: [28, 30, 31], obr: '📅', h: 'Policz na kostkach dłoni. Kostka to długi miesiąc, a dołek krótszy.', po: `${wielka(MIES[i])} ma ${ile(n, DNI)}.${i === 1 ? ' A co cztery lata jeden dzień więcej!' : ''}` }; }
    if (r === 2) { const i = k.L(0, 6), o = k.L(2, k.st ? 9 : 4), d = DNI_T[(i + o) % 7]; return { t: `Dzisiaj jest ${DNI_T[i]}. Jaki dzień będzie za ${ile(o, DNI)}?`, d: wielka(d), zle: [wielka(DNI_T[(i + o + 1) % 7]), wielka(DNI_T[(i + o + 6) % 7])], obr: '📅', h: o >= 7 ? 'Po tygodniu wraca ten sam dzień. Policz, ile zostało.' : 'Odliczaj na palcach, zaczynając od jutra.', po: `Za ${ile(o, DNI)} będzie ${d}.` }; }
    const i = k.z1([0, 2, 4, 6, 7, 9]), a = k.L(3, 12), w = k.L(5, 16); return { t: 'Popatrz na daty na tablicy. Za ile dni będzie wycieczka?', w, wiersze: [['duze', `dziś: ${a} ${DOPEL[i]}`], ['duze', `🚌 ${a + w} ${DOPEL[i]}`]], h: 'To ten sam miesiąc, więc wystarczy odjąć.', po: `${wielka(s(a + w))} minus ${s(a)} to ${s(w)}.`, pul: w + 1 };
  },
  'm-miary': (k) => {
    const m = k.worek('m-miary', MIARY.filter(([[a], [, , b]]) => ['metr>cm', 'centymetr>mm', 'kilometr>m', 'kilogram>g', 'kilogram>dag', 'litr>ml', 'godzina>min', 'minuta>s', 'złoty>gr'].includes(`${a}>${b}`))), [[, sk1, , f1, r1], [f2, , sk2], jedn] = m, n = k.st ? k.L(2, 6) : k.L(1, 3), w = n * jedn;
    return { t: `Ile ${f2[2]} to ${ile(n, f1, r1)}?`, w, wybor: trzy(k, w, ...(jedn === 60 ? [n * 100, n * 10] : [w * 10, w / 10])), tab: `${n} ${sk1} = ? ${sk2}`, h: n === 1 ? { 100: 'Pomyśl o długiej miarce, o monetach albo o wadze w sklepie.', 1000: 'To naprawdę duża, okrągła liczba.', 10: 'Popatrz na linijkę i policz małe kreseczki.', 60: 'Popatrz na zegar. Ile kresek jest dookoła tarczy?' }[jedn] : `${wielka(f1[0])} to ${ile(jedn, f2)}. Weź to ${n === 2 ? 'dwa' : s(n)} razy.`, po: n === 1 ? `${wielka(f1[0])} to ${ile(jedn, f2)}.` : `${wielka(f1[0])} to ${ile(jedn, f2)}, więc ${ile(n, f1, r1)} to ${ile(w, f2)}.` };
  },
  'm-temp': (k) => {
    if (k.L(0, 1)) return gotowe(zadanieDuze(10, k.los, 'temperatura'));
    const a = k.L(1, k.st ? 9 : 5), o = k.L(a + 1, a + (k.st ? 9 : 4)), w = a - o; return { t: `Termometr pokazywał ${ile(a, ST)} powyżej zera. W nocy temperatura spadła o ${s(o)}. Ile jest teraz?`, d: `${minus(w)}°C`, zle: [`${-w}°C`, `${minus(w - 1)}°C`], tab: `${a}°C − ${o} = ?`, h: 'Schodź po termometrze w dół. Po zerze zaczynają się liczby z minusem.', po: `Najpierw ${s(a)} w dół do zera, a potem jeszcze ${s(-w)}. Wychodzi ${s(w)}.`, wz: { [`${minus(w)}°C`]: [`=minus+=${prosto(s(-w))}`, `=-${-w}`], [`${minus(w - 1)}°C`]: [`=minus+=${prosto(s(1 - w))}`, `=-${1 - w}`], [`${-w}°C`]: [`=${prosto(s(-w))}`, `=${-w}`] } };
  },
  'm-kasa': (k) => {
    if (k.L(0, 1)) return gotowe(zadanieSrednie(8, k.los, 'kasa'));
    const [co, zn] = k.z1([['bułka', '🥐'], ['gumka', '🧽'], ['naklejka', '⭐'], ['pocztówka', '✉️']]), a = k.L(2, 9), n = k.L(2, k.st ? 6 : 4), w = a * n; return { t: `Jedna ${co} kosztuje ${ile(a, ZL)}. Ile złotych kosztują ${s(n, 'k')} takie rzeczy?`.replace(/kosztują (pięć|sześć) takie rzeczy/, 'kosztuje $1 takich rzeczy'), w, wybor: trzy(k, w, a + n, w + a), tab: `${zn} ${n} × ${a} zł = ?`, h: 'Dodawaj cenę tyle razy, ile rzeczy kupujesz.', po: `${wielka(s(n))} razy ${s(a)} to ${s(w)}.` };
  },
  'm-obwod': (k) => {
    const r = k.L(0, 2), a = k.L(3, k.st ? 15 : 9), b = k.L(a + 1, k.st ? 25 : 12), h = 'Obwód to droga dookoła figury. Dodaj długości wszystkich boków.';
    if (r === 0) return { t: `Kwadrat ma bok długości: ${ile(a, CM)}. Jaki ma obwód?`, w: 4 * a, wybor: trzy(k, 4 * a, 2 * a, a * a), wiersze: [['duze', `🟩 bok ${a} cm`], ['slabo', 'obwód = ? cm']], h, po: `Cztery takie same boki, czyli cztery razy ${s(a)}. Razem ${s(4 * a)}.` };
    if (r === 1) return { t: 'Prostokąt z tablicy ma dwa krótkie i dwa długie boki. Jaki ma obwód?', w: 2 * (a + b), wybor: trzy(k, 2 * (a + b), a + b, a * b), wiersze: [['duze', `${a} cm × ${b} cm`], ['slabo', 'obwód = ? cm']], h, po: `${wielka(s(a))} plus ${s(b)} to ${s(a + b)}, a takich par jest dwie. Razem ${s(2 * (a + b))}.` };
    const c = k.L(b - a + 1, a + b - 1), w = a + b + c; return { t: `Trójkąt ma takie boki: ${s(a)}, ${s(b)} i ${ile(c, CM)}. Jaki ma obwód?`, w, wybor: trzy(k, w, a + b, w + 2), wiersze: [['duze', `🔺 ${a} cm, ${b} cm, ${c} cm`], ['slabo', 'obwód = ? cm']], h, po: `Dodajemy: ${s(a)}, ${s(b)} i ${s(c)}. Razem ${s(w)}.` };
  },
  'm-figury': (k) => {
    const lat = ['trojkat', 'kwadrat', 'prostokat', 'kolo', 'pieciokat', 'szesciokat'], bryl = ['szescian', 'prostopadloscian', 'kula', 'walec', 'stozek'];
    if (k.st && k.L(0, 2) === 0) { const f = k.z1(['trojkat', 'kwadrat', 'prostokat', 'pieciokat', 'szesciokat', 'osmiokat']), n = FIGURY[f][2]; return { t: `Ile boków ma ${FIGURY[f][0]}?`, w: n, wybor: trzy(k, n, n + 1, n - 1), fig: f, h: 'Dotknij każdego boku na rysunku i policz.', po: FIGURY[f][3] }; }
    const zb = k.L(0, 1) ? lat : bryl, D = zb === lat ? FIGURY : BRYLY, f = k.worek('m-fig-' + (zb === lat ? 'p' : 'b'), zb), nap = (x) => wielka(D[x][0]);
    return { t: zb === lat ? 'Popatrz na tablicę. Jak nazywa się ta figura?' : 'Popatrz na tablicę. Jak nazywa się ta bryła?', d: nap(f), zle: k.miesz(zb.filter((x) => x !== f && !(f === 'prostokat' && x === 'kwadrat') && !(f === 'prostopadloscian' && x === 'szescian'))).slice(0, 2).map(nap), fig: f, h: zb === lat ? 'Policz boki i sprawdź, czy są równe.' : 'Pomyśl, jaka rzecz w domu wygląda podobnie.', po: zb === lat ? D[f][3] : D[f][2], wz: Object.fromEntries(zb.map((x) => [nap(x), [prosto(D[x][0])]])) };
  },
  'm-tekst': (k) => k.worek('m-tekst-' + Math.min(1, k.st), k.st ? ZTRESCIA.slice(3) : ZTRESCIA.slice(0, 5))(k),
  'm-dane': (k) => {
    const im = k.miesz(['Zosia', 'Kuba', 'Ania', 'Olek']).slice(0, 3), DO = { Zosia: 'Zosi', Kuba: 'Kuby', Ania: 'Ani', Olek: 'Olka' }, [o, f] = k.z1([['🍎', 'jabłek'], ['⭐', 'gwiazdek'], ['🍪', 'ciastek']]), n = new Set(); while (n.size < 3) n.add(k.L(1, 6)); const l = [...n], x = k.st > 1 ? 2 : 1, war = l.map((q) => q * x), wiersze = [...im.map((q, i) => ['klucz', `${q}  ${o.repeat(l[i])}`]), ...(x > 1 ? [['slabo', `${o} = 2 sztuki`]] : [])], r = k.L(0, 2), wst = `Tablica pokazuje, ile ${f} ma każde dziecko.${x > 1 ? ' Uwaga, jeden obrazek to dwie sztuki!' : ''}`;
    if (r === 0) { const max = k.L(0, 1), i = l.indexOf(max ? Math.max(...l) : Math.min(...l)); return { t: `${wst} Kto ma ich ${max ? 'najwięcej' : 'najmniej'}?`, d: im[i], zle: im.filter((_, j) => j !== i), wiersze, h: 'Porównaj długość rzędów.', po: `Bo w tym rzędzie jest ich ${s(war[i], 'k')}.` }; }
    if (r === 1) { const [a, b] = war[0] > war[1] ? [0, 1] : [1, 0], w = war[a] - war[b]; return { t: `${wst} O ile więcej ma ${im[a]} od ${DO[im[b]]}?`, w, wybor: trzy(k, w, war[a], w + 1), wiersze, h: 'Policz oba rzędy i odejmij mniejszą liczbę od większej.', po: `${wielka(s(war[a]))} minus ${s(war[b])} to ${s(w)}.` }; }
    const w = war.reduce((a, b) => a + b, 0); return { t: `${wst} Ile ich jest razem?`, w, wybor: trzy(k, w, w + 1, w - 2), wiersze, h: 'Policz każdy rząd osobno, a potem dodaj wyniki.', po: `Dodajemy: ${s(war[0])}, ${s(war[1])} i ${s(war[2])}. Razem ${s(w)}.` };
  },
  'm-rytm': (k) => { const c = ciag(k.st > 1 ? 10 : 8, k.los); return { t: 'Popatrz na liczby na tablicy. Jaka będzie następna?', w: c.wynik, tab: `${c.liczby.join('  ')}  ?`, h: c.h, po: c.po }; },
  'm-oszcz': (k) => { const r = k.L(2, 10), n = k.L(3, k.st ? 12 : 6), a = r * n; return k.L(0, 1) ? { t: `Zosia odkłada co tydzień ${ile(r, ZL)}. Ile złotych uzbiera przez ${ile(n, ['tydzień', 'tygodnie', 'tygodni'])}?`, w: a, wybor: trzy(k, a, r + n, a + r), tab: `${n} × ${r} zł = ?`, h: 'Każdy tydzień dokłada tyle samo.', po: `${wielka(s(n))} razy ${s(r)} to ${s(a)}.` } : { t: `Kuba zbiera na piłkę za ${ile(a, ZL)}. Co tydzień odkłada ${ile(r, ZL)}. Po ilu tygodniach mu starczy?`, w: n, wybor: trzy(k, n, n + 1, a - r), tab: `${a} zł : ${r} zł = ?`, h: `Sprawdź, ile razy ${s(r)} mieści się w całej kwocie.`, po: `${wielka(s(n))} razy ${s(r)} to ${s(a)}.` }; },
};

// ------------------------------------------------------------------ zadania z treścią: od jednego kroku do dwóch

const W_ILU = { 2: 'dwóch', 3: 'trzech', 4: 'czterech', 5: 'pięciu', 6: 'sześciu' }, NAK = ['naklejka', 'naklejki', 'naklejek'];
const ZTRESCIA = [
  (k) => { const a = k.L(3, 12), b = k.L(2, 8), w = a + b; return { t: `Zosia ma ${ile(a, NAK, 'k')}, a Kuba o ${s(b)} więcej. Ile naklejek ma Kuba?`, w, wybor: trzy(k, w, b, a), tab: `Zosia ${a}   Kuba o ${b} więcej`, h: 'O tyle więcej znaczy: dodaj.', po: `${wielka(s(a))} plus ${s(b)} to ${s(w)}.` }; },
  (k) => { const a = k.L(9, 18), b = k.L(2, 7), w = a - b; return { t: `Wieża z klocków miała ${ile(a, ['piętro', 'piętra', 'pięter'], 'n')}. Spadło ${s(b)}. Ile pięter jeszcze stoi?`, w, wybor: trzy(k, w, a + b, w + 1), tab: `${a} − ${b} = ?`, h: 'Coś ubyło, więc odejmij.', po: `${wielka(s(a))} minus ${s(b)} to ${s(w)}.` }; },
  (k) => { const n = k.L(2, 6), m = k.L(2, 6), w = n * m; return { t: `W ${W_ILU[n]} pudełkach jest po ${ile(m, ['autko', 'autka', 'autek'], 'n')}. Ile to autek?`, w, wybor: trzy(k, w, n + m, w + m), tab: `📦 ${n} × ${m} = ?`, h: 'W każdym pudełku jest tyle samo, więc można pomnożyć.', po: `${wielka(s(n))} razy ${s(m)} to ${s(w)}.` }; },
  (k) => { const a = k.L(5, 14), b = k.L(2, 8), w = 2 * a + b; return { t: `Ania ma ${ile(a, NAK, 'k')}, a Olek o ${s(b)} więcej. Ile naklejek mają razem?`, w, wybor: trzy(k, w, a + b, w + b), tab: `Ania ${a}   Olek o ${b} więcej`, h: 'Najpierw policz, ile ma Olek. Dopiero potem dodaj naklejki Ani.', po: `Olek ma ${s(a + b)}. A ${s(a)} plus ${s(a + b)} to ${s(w)}.` }; },
  (k) => { const a = k.z1([15, 16, 17, 18, 19, 25, 26, 27, 28]), b = k.L(5, 9), c = k.L(5, 9), w = a - b + c; return { t: `W autobusie jedzie ${s(a)} osób. Na przystanku wysiada ${s(b)}, a wsiada ${s(c)}. Ile osób jedzie dalej?`, w, wybor: trzy(k, w, a - b, a + b + c), tab: `🚌 ${a} − ${b} + ${c} = ?`, h: 'Zrób to po kolei: najpierw wysiadają, a potem wsiadają.', po: `${wielka(s(a))} minus ${s(b)} to ${s(a - b)}, a ${s(a - b)} plus ${s(c)} to ${s(w)}.` }; },
  (k) => { const n = k.L(2, 6), m = k.L(5, 9), d = k.L(2, 9), w = n * m + d; return { t: `Kuba czytał przez ${ile(n, DNI)} po ${s(m)} stron dziennie. Do końca książki zostało ${s(d)}. Ile stron ma cała książka?`, w, wybor: trzy(k, w, n * m, n + m + d), tab: `📖 ${n} × ${m} + ${d} = ?`, h: 'Najpierw policz strony już przeczytane, a potem dodaj resztę.', po: `${wielka(s(n))} razy ${s(m)} to ${s(n * m)}, a ${s(n * m)} plus ${s(d)} to ${s(w)}.` }; },
  (k) => { const w = k.L(3, 9), n = k.L(2, 5), d = k.L(1, n - 1), a = w * n + d; return { t: `Mama ma ${ile(a, ['ciastko', 'ciastka', 'ciastek'], 'n')} i pakuje po ${s(n)} do torebki. Ile pełnych torebek wyjdzie?`, w, wybor: trzy(k, w, w + 1, a - n), tab: `🍪 ${a} : ${n}`, h: 'Sprawdź, ile razy taka porcja mieści się w całości. Reszta zostaje na talerzu.', po: `${wielka(s(w))} razy ${s(n)} to ${s(w * n)} i jeszcze ${ile(d, ['ciastko zostaje', 'ciastka zostają', 'ciastek zostaje'], 'n')}.` }; },
];

// ------------------------------------------------------------------ klasy 4–6

const PODZIEL = { 2: 'Ostatnia cyfra musi być parzysta.', 3: 'Dodaj wszystkie cyfry. Czy ich suma dzieli się przez trzy?', 4: 'Popatrz na dwie ostatnie cyfry. Czy ta liczba dzieli się przez cztery?', 5: 'Popatrz na ostatnią cyfrę: ma być zero albo pięć.', 9: 'Dodaj wszystkie cyfry. Czy ich suma dzieli się przez dziewięć?', 10: 'Na końcu musi stać zero.' };
const suma = (n) => [...String(n)].reduce((a, x) => a + +x, 0), pierwsza = (n) => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; }, dzielnik = (n) => { for (let i = 2; i < n; i++) if (n % i === 0) return i; return n; };
const KWADRAT = 'centymetrów kwadratowych', nieTa = (wz) => Object.fromEntries(wz);

Object.assign(UKLADA, {
  's-zaokr': (k) => {
    const i = k.L(1, k.st ? 3 : 2), p = 10 ** i, n = k.L(k.st ? 1001 : 111, k.st ? 98999 : 9899), dol = Math.floor(n / p) * p, c = Math.floor(n / (p / 10)) % 10, w = c >= 5 ? dol + p : dol; if (n % p === 0) return UKLADA['s-zaokr'](k);
    return { t: `Zaokrąglij liczbę z tablicy do pełnych ${['', 'dziesiątek', 'setek', 'tysięcy'][i]}.`, w, wybor: trzy(k, w, c >= 5 ? dol : dol + p, w + 2 * p), tab: `${n} ≈ ?`, h: 'Popatrz na cyfrę zaraz po prawej. Od piątki w górę zaokrąglamy do większej.', po: `Decyduje cyfra na miejscu ${['', 'jedności', 'dziesiątek', 'setek'][i]}. To ${s(c)}, więc idziemy w ${c >= 5 ? 'górę' : 'dół'}.` };
  },
  's-rzym': (k) => {
    let n; do n = k.L(k.st ? 100 : 20, k.st ? 3000 : 400); while ([50, 100, 500, 1000].includes(n)); const cz = [1000, 100, 10, 1].map((p) => Math.floor(n / p) % 10 * p).filter(Boolean).map(rzymska);
    return { t: 'Odczytaj liczbę zapisaną po rzymsku.', w: n, wybor: trzy(k, n, n + (n % 10 === 9 || n % 10 === 4 ? 2 : 10), n + 100), tab: rzymska(n), h: 'Zapamiętaj: [[L|~el]] to pięćdziesiąt, [[C|~ce]] to sto, [[D|~de]] to pięćset, a [[M|~em]] to tysiąc.', po: `Podziel ją na kawałki, od lewej. Razem wychodzi ${s(n)}.`, wierszePo: [['duze', cz.join(' + ')], ['slabo', `= ${n}`]] };
  },
  's-podziel': (k) => {
    const d = k.z1(k.st ? [3, 4, 9] : [2, 5, 10, 3]), max = k.st > 1 ? 999 : 200; let w; do w = k.L(3, Math.floor(max / d)) * d; while (w < 12); const z = new Set(); while (z.size < 2) { const x = w + k.L(-9, 9); if (x > 10 && x % d) z.add(x); }
    return { t: `Która liczba dzieli się przez ${s(d)} bez reszty?`, d: String(w), zle: [...z].map(String), h: PODZIEL[d], po: d === 3 || d === 9 ? `Suma cyfr to ${s(suma(w))}, a ${s(suma(w))} dzieli się przez ${s(d)}.` : `${wielka(s(w))} to ${s(d)} razy ${s(w / d)}.`, wz: nieTa([w, ...z].map((x) => [String(x), wzLiczby(x)])) };
  },
  's-pierwsze': (k) => {
    const P = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97], Z = (k.st ? [51, 57, 87, 91, 93, 77, 69, 63, 49, 39] : [15, 21, 27, 33, 35, 25, 49, 45, 55, 9]), d = k.z1(k.st ? P : P.slice(0, 10)), zle = k.miesz(Z).slice(0, 2), x = zle[0], q = dzielnik(x);
    return { t: 'Która z tych liczb jest pierwsza?', d: String(d), zle: zle.map(String), h: 'Liczba pierwsza dzieli się tylko przez jeden i przez siebie. Spróbuj podzielić każdą przez dwa, trzy, pięć i siedem.', po: `${wielka(s(d))} nie dzieli się przez nic innego. A na przykład ${s(x)} to ${s(q)} razy ${s(x / q)}.`, wz: nieTa([d, ...zle].map((y) => [String(y), wzLiczby(y)])) };
  },
  's-nwd': (k) => {
    let m, n; do { m = k.L(2, 6); n = k.L(2, 7); } while (m === n || nwd(m, n) > 1); const d = k.L(2, k.st ? 12 : 6), a = Math.min(m, n) * d, b = Math.max(m, n) * d;
    if (k.st && k.L(0, 1)) { const x = m * k.z1([1, 2]), y = n * 2, w = x * y / nwd(x, y); if (w === Math.max(x, y)) return UKLADA['s-nwd'](k); return { t: `Jaka jest najmniejsza wspólna wielokrotność liczb ${s(x)} i ${s(y)}?`, w, wybor: trzy(k, w, x * y, x + y), tab: `NWW(${x}, ${y}) = ?`, h: 'Wypisuj kolejne wielokrotności większej liczby i sprawdzaj, czy dzielą się przez mniejszą.', po: `${wielka(s(w))} to ${s(x)} razy ${s(w / x)} i ${s(y)} razy ${s(w / y)}.` }; }
    return { t: `Jaki jest największy wspólny dzielnik liczb ${s(a)} i ${s(b)}?`, w: d, wybor: trzy(k, d, d % 2 ? 1 : d / 2, b - a === d ? a : b - a), tab: `NWD(${a}, ${b}) = ?`, h: 'Wypisz dzielniki mniejszej liczby. Zacznij sprawdzanie od największego.', po: `Obie liczby dzielą się przez ${s(d)}: raz wychodzi ${s(a / d)}, a raz ${s(b / d)}. Większego wspólnego nie ma.` };
  },
  's-reszta': (k) => { const b = k.L(3, 9), q = k.L(2, k.st ? 15 : 9), r = k.L(1, b - 1), a = b * q + r; return { t: `Dzielimy ${s(a)} przez ${s(b)}. Jaka zostaje reszta?`, w: r, wybor: trzy(k, r, q, r + 1), tab: `${a} : ${b} = … reszta ?`, h: `Znajdź największą liczbę z tabliczki przez ${s(b)}, która się tu mieści, i odejmij ją.`, po: `${wielka(s(b))} razy ${s(q)} to ${s(b * q)}. ${wielka(s(a))} minus ${s(b * q)} to ${s(r)}.` }; },
  's-potegi': (k) => {
    const r = k.z1(k.st ? [2, 3, 0] : [2, 2, 3]);
    if (!r) { const n = k.L(4, 7), w = 2 ** n; return { t: `Ile to jest dwa do potęgi ${['', '', '', '', 'czwartej', 'piątej', 'szóstej', 'siódmej'][n]}?`, w, wybor: trzy(k, w, 2 * n, w / 2), tab: `2${'⁰¹²³⁴⁵⁶⁷'[n]} = ?`, h: 'Podwajaj po kolei: dwa, cztery, osiem i dalej. Licz, ile razy.', po: `Podwajamy: ${Array.from({ length: n }, (_, i) => s(2 ** (i + 1))).join(', ')}.` }; }
    const a = r === 2 ? k.L(4, k.st ? 15 : 10) : k.L(2, k.st ? 6 : 5), w = a ** r; return { t: `Ile to jest ${s(a)} do ${r === 2 ? 'kwadratu' : 'sześcianu'}?`, w, wybor: trzy(k, w, a * r, w + a), tab: `${a}${r === 2 ? '²' : '³'} = ?`, h: r === 2 ? 'To ta liczba pomnożona przez siebie. Mała cyfra mówi, ile razy ją zapisać.' : 'Zapisz tę liczbę trzy razy i pomnóż wszystko.', po: r === 2 ? `${wielka(s(a))} razy ${s(a)} to ${s(w)}.` : `${wielka(s(a))} razy ${s(a)} to ${s(a * a)}, i jeszcze razy ${s(a)} to ${s(w)}.` };
  },
  's-ujemne': (k) => {
    if (k.L(0, 2) === 0) { const z = new Set(); while (z.size < 3) z.add(k.L(-15, k.st ? -1 : 6)); const l = [...z], d = Math.min(...l); return { t: 'Która liczba jest najmniejsza?', d: minus(d), zle: l.filter((x) => x !== d).map(minus), h: 'Wyobraź sobie termometr. Najmniejsza jest ta najniżej.', po: `Najniżej na osi stoi ${s(d)}.`, wz: nieTa(l.map((x) => [minus(x), wzZnak(x)])) }; }
    const a = -k.L(2, k.st ? 20 : 9), b = k.L(2, k.st ? 20 : 9) * (k.st && k.L(0, 1) ? -1 : 1), w = a + b, zle = [...new Set([-w, a - b, Math.abs(a) + Math.abs(b), w + 1, w - 1])].filter((x) => x !== w).slice(0, 2);
    return { t: 'Policz przykład z tablicy. Uważaj na minusy!', d: minus(w), zle: zle.map(minus), tab: `${minus(a)} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ?`, h: b < 0 ? 'Startujesz poniżej zera i idziesz jeszcze niżej.' : 'Startujesz poniżej zera i idziesz w górę, jak rtęć w termometrze.', po: `Zaczynamy w punkcie ${s(a)} i idziemy ${s(Math.abs(b))} w ${b < 0 ? 'dół' : 'górę'}. Wychodzi ${s(w)}.`, wz: nieTa([w, ...zle].map((x) => [minus(x), wzZnak(x)])) };
  },
  's-kolej': (k) => {
    const r = k.L(0, 2); if (r === 0) return gotowe(zadanieDuze(k.st ? 11 : 9, k.los, 'kolejnosc')); if (r === 1 && k.st) return gotowe(zadanieDuze(11, k.los, 'nawias'));
    const b = k.L(2, 9), c = k.L(2, 6), a = b * c + k.L(3, 20), w = a - b * c; return { t: 'Policz przykład z tablicy. Uważaj, co zrobić najpierw!', w, wybor: trzy(k, w, (a - b) * c, a - b - c), tab: `${a} − ${b} × ${c} = ?`, h: 'Mnożenie i dzielenie są przed dodawaniem i odejmowaniem.', po: `Najpierw ${s(b)} razy ${s(c)}, czyli ${s(b * c)}. Potem ${s(a)} minus ${s(b * c)} to ${s(w)}.` };
  },
  's-ulskr': (k) => {
    let l, m; do { m = k.z1([3, 4, 5, 6, 8]); l = k.L(1, m - 1); } while (nwd(l, m) > 1); const g = k.L(2, k.st ? 6 : 4);
    if (k.L(0, 1)) return { t: 'Rozszerzamy ułamek. Jaka liczba powinna stać u góry?', w: l * g, wybor: trzy(k, l * g, l + g, l * g + 1), tab: `${l}/${m} = ?/${m * g}`, h: 'Sprawdź, przez ile pomnożono dół. Górę mnożymy przez to samo.', po: `Dół pomnożono przez ${s(g)}, więc górę też: ${s(l)} razy ${s(g)} to ${s(l * g)}.` };
    const zle = [...new Set([`${l}/${m * g}`, `${Math.max(1, l * g - g)}/${Math.max(2, m * g - g)}`, `${l + 1}/${m + 1}`, `${m}/${l}`])].filter((x) => { const [a, b] = x.split('/').map(Number); return a * m !== b * l; }).slice(0, 2);
    return { t: 'Skróć ułamek z tablicy, jak tylko się da.', d: `${l}/${m}`, zle, tab: `${l * g}/${m * g} = ?`, h: 'Znajdź liczbę, przez którą dzieli się i góra, i dół.', po: `Dzielimy górę i dół przez ${s(g)}. Zostaje ${m === 2 ? 'połowa' : ulamek(l, m)}.` };
  },
  's-ulpor': (k) => {
    const r = k.L(0, k.st ? 2 : 1); let l, po, h;
    if (r === 0) { const m = k.z1([5, 6, 7, 8, 9, 10]); l = k.miesz(Array.from({ length: m - 1 }, (_, i) => i + 1)).slice(0, 3).map((x) => [x, m]); h = 'Kawałki są tej samej wielkości. Wystarczy porównać, ile ich jest.'; po = 'Doły są takie same, więc wygrywa największa góra.'; }
    else if (r === 1) { const x = k.L(1, 3); l = k.miesz([4, 5, 6, 7, 8, 9]).slice(0, 3).map((m) => [x, m]); h = 'Góry są takie same. Pomyśl: czy większy jest kawałek ciasta dzielonego na mało, czy na dużo osób?'; po = 'Góry są takie same, więc największe kawałki daje najmniejszy dół.'; }
    else { l = k.miesz([[1, 3], [1, 2], [3, 4], [2, 3], [5, 6], [5, 12], [7, 12], [1, 4], [11, 12]]).slice(0, 3); h = 'Zamień wszystkie na ułamki z dwunastką na dole.'; po = `Z dwunastką na dole to: ${l.map(([a, m]) => ulamek(a * 12 / m, 12)).join(', ')}.`; }
    const war = l.map(([a, m]) => a / m), i = war.indexOf(Math.max(...war)), nap = l.map(([a, m]) => `${a}/${m}`); return { t: 'Który ułamek jest największy?', d: nap[i], zle: nap.filter((_, j) => j !== i), h, po: `${po} Największy ułamek: ${ulamek(...l[i])}.`, wz: nieTa(l.map((x, j) => [nap[j], wzUlamka(...x)])) };
  },
  's-uldod': (k) => {
    let l, m, x, n; const razy = k.st > 1 && k.L(0, 1);
    if (!k.st) { m = n = k.z1([5, 7, 8, 9, 10]); l = k.L(1, m - 2); x = k.L(1, m - 1 - l); } else { [m, n] = k.z1([[2, 4], [3, 6], [2, 6], [4, 8], [5, 10], [2, 8], [3, 9], [3, 12]]); l = razy ? k.L(1, m - 1) : 1; x = razy ? k.L(1, n - 1) : k.L(1, Math.max(1, n - n / m - 1)); }
    const [a, b] = razy ? poSkroceniu(l * x, m * n) : poSkroceniu(l * (n / m) + x, n), zle = [...new Set([razy ? `${l + x}/${m * n}` : `${l + x}/${m + n}`, razy ? `${l * x}/${m + n}` : `${l + x}/${m * n}`, `${a + 1}/${b}`, `${a}/${b + 1}`])].filter((q) => { const [c, d] = q.split('/').map(Number); return c * b !== d * a; }).slice(0, 2);
    const cale = `${razy ? l * x : l * (n / m) + x}/${razy ? m * n : n}`; return { t: 'Policz przykład z tablicy.', d: b === 1 ? '1' : `${a}/${b}`, zle, tab: `${l}/${m} ${razy ? '×' : '+'} ${x}/${n} = ?`, h: razy ? 'Pomnóż górę przez górę, a dół przez dół. Na koniec skróć.' : k.st ? 'Najpierw zrób takie same doły. Dopiero potem dodaj góry.' : 'Doły są takie same, więc zostają. Dodaj tylko góry.', po: `${razy ? 'Góra razy góra i dół razy dół' : 'Dodajemy góry, a dół zostaje'}.${cale !== `${a}/${b}` ? ' Potem skracamy.' : ''}`, wierszePo: [['duze', `${l}/${m} ${razy ? '×' : '+'} ${x}/${n} = ${cale}${cale !== `${a}/${b}` ? ` = ${b === 1 ? 1 : `${a}/${b}`}` : ''}`]] };
  },
  's-dzies': (k) => {
    const r = k.L(0, k.st ? 3 : 2);
    if (r === 0) { const [u, d, po] = k.z1([['1/2', '0,5', 'Połowa to pięć dziesiątych.'], ['1/4', '0,25', 'Jedna czwarta to dwadzieścia pięć setnych.'], ['3/4', '0,75', 'Trzy czwarte to siedemdziesiąt pięć setnych.'], ['1/5', '0,2', 'Jedna piąta to dwie dziesiąte.'], ['3/5', '0,6', 'Trzy piąte to sześć dziesiątych.'], ['7/10', '0,7', 'Siedem dziesiątych zapisujemy od razu po przecinku.'], ['9/100', '0,09', 'Setne stoją na drugim miejscu po przecinku.']]); return { t: 'Zamień ułamek z tablicy na dziesiętny.', d, zle: k.miesz(['0,5', '0,25', '0,75', '0,2', '0,6', '0,7', '0,9', '0,3', '0,45'].filter((x) => x !== d)).slice(0, 2), tab: `${u} = ?`, h: 'Rozszerz ułamek tak, żeby na dole stało dziesięć albo sto.', po }; }
    const a = k.L(2, k.st ? 95 : 39), b = k.L(2, k.st ? 60 : 29), zP = (w, ...z) => [...new Set(z)].filter((x) => x !== w && x > 0).slice(0, 2).map(zPrzecinkiem);
    if (r === 1) { const w = a + b; return { t: 'Dodaj liczby z tablicy.', d: zPrzecinkiem(w), zle: zP(w, w + 10, w - 1, w + 1), tab: `${zPrzecinkiem(a)} + ${zPrzecinkiem(b)} = ?`, h: 'Zapisz je jedna pod drugą, przecinek pod przecinkiem.', po: `Wychodzi ${dziesietna(w)}. Dziesiąte dodajemy do dziesiątych, a całe do całych.` }; }
    if (r === 2) { const x = Math.max(a, b) + 5, y = Math.min(a, b), w = x - y; return { t: 'Odejmij liczby z tablicy.', d: zPrzecinkiem(w), zle: zP(w, w + 10, w + 1, w + 2), tab: `${zPrzecinkiem(x)} − ${zPrzecinkiem(y)} = ?`, h: 'Zapisz je jedna pod drugą, przecinek pod przecinkiem.', po: `Wychodzi ${dziesietna(w)}. Sprawdź dodawaniem!` }; }
    const c = k.L(2, 9), m = k.L(2, 9), w = c * m; return { t: 'Pomnóż liczby z tablicy.', d: zPrzecinkiem(w), zle: zP(w, w * 10, w + c, w + 1), tab: `0,${c} × ${m} = ?`, h: 'Pomnóż jak zwykłe liczby, a potem odlicz jedno miejsce po przecinku.', po: `${wielka(s(c))} razy ${s(m)} to ${s(w)}, a po odliczeniu jednego miejsca wychodzi ${dziesietna(w)}.` };
  },
  's-ulz': (k) => { let l, m; do { m = k.z1([2, 3, 4, 5, 6, 8]); l = k.L(1, m - 1); } while (nwd(l, m) > 1 || (!k.st && l > 1 && m > 4)); const c = k.L(3, k.st ? 12 : 8), n = m * c, w = l * c; return { t: `Ile to jest ${m === 2 ? 'połowa' : ulamek(l, m)} z liczby na tablicy?`, w, wybor: trzy(k, w, n - w, c), tab: `${l}/${m} z ${n} = ?`, h: `Najpierw podziel przez dolną liczbę${l > 1 ? ', a potem pomnóż przez górną' : ''}.`, po: `${wielka(s(n))} podzielić przez ${s(m)} to ${s(c)}${l > 1 ? `, a ${s(c)} razy ${s(l)} to ${s(w)}` : ''}.` }; },
  's-procent': (k) => {
    if (k.L(0, 1)) return gotowe(zadanieDuze(k.st ? 11 : 10, k.los, 'procent'));
    const p = k.z1(k.st ? [1, 5, 10, 20, 25, 50, 75] : [10, 25, 50, 100]), n = k.L(1, k.st ? 9 : 6) * (p === 1 || p === 5 ? 100 : p === 25 || p === 75 ? 20 : 20), w = n * p / 100, H = { 1: 'Jeden procent to jedna setna.', 5: 'Pięć procent to połowa z dziesięciu procent.', 10: 'Dziesięć procent to jedna dziesiąta.', 20: 'Dwadzieścia procent to jedna piąta.', 25: 'Dwadzieścia pięć procent to jedna czwarta.', 50: 'Pięćdziesiąt procent to połowa.', 75: 'Policz jedną czwartą i weź trzy takie części.', 100: 'Sto procent to całość.' }[p];
    return { t: `Ile to jest ${s(p)} procent z liczby na tablicy?`.replace('jeden procent', 'jeden procent'), w, wybor: trzy(k, w, n - w, w + 10), tab: `${p}% z ${n} = ?`, h: H, po: `${H} Dlatego wychodzi ${s(w)}.` };
  },
  's-miary': (k) => {
    const m = k.worek('s-miary', MIARY.filter(([[x], , n]) => x !== 'wiek' && n >= 10 && ![24, 12, 60].includes(n))), [[, sk1, , f1], [f2, , sk2], jedn] = m, pol = jedn > 10 && k.L(0, 1), n = k.L(1, k.st ? 9 : 5), w = n * jedn + (pol ? jedn / 2 : 0), wsp = k.st > 1 && k.L(0, 1) && !pol && n > 1;
    if (wsp) return { t: 'Zamień na większą jednostkę.', w: n, wybor: trzy(k, n, n * 10, n + 1), tab: `${w} ${sk2} = ? ${sk1}`, h: 'Większa jednostka, więc liczba będzie mniejsza. Podziel.', po: `${wielka(f1[0])} to ${ile(jedn, f2)}, więc dzielimy przez ${s(jedn)}.` };
    return { t: 'Zamień na mniejszą jednostkę.', w, wybor: trzy(k, w, w * 10, w / 10), tab: `${n}${pol ? ',5' : ''} ${sk1} = ? ${sk2}`, h: n === 1 && !pol ? 'Przypomnij sobie, ile mniejszych mieści się w jednej większej. To okrągła liczba.' : `${wielka(f1[0])} to ${ile(jedn, f2)}. Pomnóż!`, po: `${wielka(f1[0])} to ${ile(jedn, f2)}, więc razem wychodzi ${ile(w, f2)}.` };
  },
  's-czas': (k) => {
    const r = k.L(0, 2); if (r === 0) return gotowe(zadanieDuze(10, k.los, 'czas'));
    if (r === 1) { const g = k.L(1, k.st ? 5 : 3), m = k.z1([5, 10, 15, 20, 25, 30, 40, 45]), w = g * 60 + m; return { t: 'Zamień czas z tablicy na same minuty.', w, wybor: trzy(k, w, g * 100 + m, w - 10), tab: `${g} godz. ${m} min = ? min`, h: 'Godzina to nie sto minut, tylko sześćdziesiąt.', po: `${g === 1 ? 'Godzina to sześćdziesiąt' : `${wielka(s(g))} razy sześćdziesiąt to ${s(g * 60)}`}, i jeszcze ${ile(m, MIN)}. Razem ${s(w)}.` }; }
    const i = k.z1([0, 2, 3, 4, 5, 7, 8, 9, 10]), a = DLUG[i] - k.L(3, 9), b = k.L(2, 9), w = DLUG[i] - a + b; return { t: 'Ile dni minie od pierwszej daty na tablicy do drugiej?', w, wybor: trzy(k, w, a - b, w + 1), wiersze: [['duze', `${a} ${DOPEL[i]}`], ['duze', `${b} ${DOPEL[(i + 1) % 12]}`]], h: 'Policz najpierw do końca miesiąca, a potem dodaj dni z następnego.', po: `${wielka(MIES[i])} ma ${ile(DLUG[i], DNI)}, więc do końca miesiąca mamy ${s(DLUG[i] - a)}. Do tego ${s(b)}. Razem ${s(w)}.` };
  },
  's-skala': (k) => { const [zapis, jedn, sk, f] = k.z1([['1 : 100 000', 1, 'km', ['kilometr', 'kilometry', 'kilometrów']], ['1 : 200 000', 2, 'km', ['kilometr', 'kilometry', 'kilometrów']], ['1 : 1000', 10, 'm', ['metr', 'metry', 'metrów']], ['1 : 500 000', 5, 'km', ['kilometr', 'kilometry', 'kilometrów']], ['1 : 10 000', 100, 'm', ['metr', 'metry', 'metrów']]]), n = k.L(2, k.st ? 12 : 7), w = n * jedn; return { t: `Na mapie odcinek ma ${ile(n, CM)}. Skala jest na tablicy. Ile ${f[2]} to w terenie?`, w, wybor: trzy(k, w, w * 10, n + jedn), wiersze: [['duze', `skala ${zapis}`], ['duze', `${n} cm ➜ ? ${sk}`]], h: jedn === n || jedn === w ? 'Zamień najpierw jeden centymetr na mapie na odległość w terenie.' : `W tej skali jeden centymetr to ${ile(jedn, f)}.`, po: `Jeden centymetr to ${ile(jedn, f)}, a mamy ich ${s(n)}. Razem ${s(w)}.` }; },
  's-droga': (k) => {
    if (k.L(0, 2) === 0) return gotowe(zadanieDuze(12, k.los, 'droga'));
    const v = k.z1([5, 12, 15, 20, 50, 60, 80, 90]), g = k.L(2, k.st ? 6 : 4), d = v * g, GG = ['godzina', 'godziny', 'godzin'], KM = ['kilometr', 'kilometry', 'kilometrów'];
    return k.L(0, 1) ? { t: `Trasa ma ${ile(d, KM)}. Podróż trwała ${ile(g, GG, 'k')}. Jaka była średnia prędkość?`, w: v, wybor: trzy(k, v, d - g, v + 10), tab: `${d} km : ${g} godz. = ? km/h`, h: 'Prędkość to droga podzielona przez czas.', po: `${wielka(s(d))} podzielić przez ${s(g)} to ${s(v)}, czyli tyle kilometrów na godzinę.` } : { t: `Trasa ma ${ile(d, KM)}, a prędkość to ${ile(v, KM)} na godzinę. Ile godzin potrwa podróż?`, w: g, wybor: trzy(k, g, g + 1, g + 2), tab: `${d} km : ${v} km/h = ? godz.`, h: 'Sprawdź, ile razy jedna godzina jazdy mieści się w całej trasie.', po: `${wielka(s(g))} razy ${s(v)} to ${s(d)}.` };
  },
  's-rownania': (k) => {
    const x = k.L(2, k.st ? 15 : 12), a = k.L(2, 9), b = k.L(2, 20), r = k.L(0, k.st ? 3 : 2), [zap, h, po, pul] = [[`x + ${b} = ${x + b}`, `Odejmij ${s(b)} od obu stron.`, `${wielka(s(x + b))} minus ${s(b)} to ${s(x)}.`, x + 2 * b], [`${a} · x = ${a * x}`, `Podziel obie strony przez ${s(a)}.`, `${wielka(s(a * x))} podzielić przez ${s(a)} to ${s(x)}.`, a * x - a], [`x − ${b} = ${x}`, `Dodaj ${s(b)} do obu stron.`, `${wielka(s(x))} plus ${s(b)} to ${s(x + b)}.`, Math.abs(x - b)], [`${a} · x + ${b} = ${a * x + b}`, `Najpierw odejmij ${s(b)}, a potem podziel przez ${s(a)}.`, `${wielka(s(a * x + b))} minus ${s(b)} to ${s(a * x)}, a ${s(a * x)} podzielić przez ${s(a)} to ${s(x)}.`, a * x]][r], w = r === 2 ? x + b : x;
    if (r < 2 && [a, b].includes(x)) return UKLADA['s-rownania'](k); if (r === 3 && (x === a || x === b)) return UKLADA['s-rownania'](k);
    return { t: 'Rozwiąż równanie z tablicy. Ile to jest iks?', w, wybor: trzy(k, w, pul, w + 1), wiersze: [['duze', zap], ['slabo', 'x = ?']], h, po };
  },
  's-katy': (k) => {
    const r = k.L(0, k.st ? 2 : 1);
    if (r === 0) { const RODZ = { 'Ostry': 'ostr', 'Prosty': 'prost', 'Rozwarty': 'rozwart' }, d = k.z1(Object.keys(RODZ)), n = d === 'Prosty' ? 90 : d === 'Ostry' ? k.L(3, 17) * 5 : k.L(19, 35) * 5; return { t: `Kąt ma ${ile(n, ST)}. Jaki to kąt?`, d, zle: Object.keys(RODZ).filter((x) => x !== d), tab: `${n}°`, h: 'Porównaj go z rogiem kartki. Róg kartki ma dziewięćdziesiąt stopni.', po: { Ostry: 'Kąt ostry jest mniejszy niż róg kartki.', Prosty: 'Kąt prosty jest dokładnie taki jak róg kartki.', Rozwarty: 'Kąt rozwarty jest większy niż róg kartki, ale mniejszy niż prosta linia.' }[d], wz: Object.fromEntries(Object.entries(RODZ).map(([a, b]) => [a, [b]])) }; }
    const n = r === 1 ? 3 : 4, all = n === 3 ? 180 : 360, l = n === 3 ? [k.L(4, 10) * 10, k.L(3, 7) * 10] : [k.L(6, 11) * 10, k.L(6, 11) * 10, k.L(5, 11) * 10], w = all - l.reduce((a, b) => a + b, 0); if (w < 15) return UKLADA['s-katy'](k);
    return { t: `${n === 3 ? 'Trójkąt' : 'Czworokąt'} ma na tablicy ${n === 3 ? 'dwa znane kąty' : 'trzy znane kąty'}. Ile stopni ma ostatni?`, w, wybor: trzy(k, w, all - w, w + 10), wiersze: [['duze', l.map((x) => `${x}°`).join('   ')], ['slabo', 'ostatni = ?°']], h: `Wszystkie kąty w ${n === 3 ? 'trójkącie mają razem sto osiemdziesiąt' : 'czworokącie mają razem trzysta sześćdziesiąt'} stopni.`, po: `Znane kąty to razem ${s(all - w)}. ${wielka(s(all))} minus ${s(all - w)} to ${s(w)}.` };
  },
  's-pola': (k) => {
    const r = k.L(0, k.st + 2), a = k.L(3, k.st ? 15 : 9), h = k.L(2, 9), cm2 = ['slabo', 'pole = ? cm²'];
    if (r === 0) return gotowe(zadanieDuze(11, k.los, 'pole'));
    if (r === 1) return { t: `Kwadrat ma bok długości: ${ile(a, CM)}. Ile ${KWADRAT} ma jego pole?`, w: a * a, wybor: trzy(k, a * a, 4 * a, 2 * a), wiersze: [['duze', `🟩 bok ${a} cm`], cm2], h: 'Pole kwadratu to bok razy bok. Obwód to coś innego!', po: `${wielka(s(a))} razy ${s(a)} to ${s(a * a)}.` };
    if (r === 2) { const b = a % 2 && h % 2 ? a + 1 : a, w = b * h / 2; return { t: 'Policz pole trójkąta z tablicy.', w, wybor: trzy(k, w, b * h, b + h), wiersze: [['duze', `🔺 podstawa ${b} cm`], ['duze', `wysokość ${h} cm`], cm2], h: 'Trójkąt to połowa prostokąta o takiej podstawie i wysokości.', po: `${wielka(s(b))} razy ${s(h)} to ${s(b * h)}, a połowa z tego to ${s(w)}.` }; }
    if (r === 3) return { t: 'Policz pole równoległoboku z tablicy.', w: a * h, wybor: trzy(k, a * h, 2 * (a + h), a * h / 2), wiersze: [['duze', `podstawa ${a} cm`], ['duze', `wysokość ${h} cm`], cm2], h: 'Odetnij trójkąt z jednej strony i dostaw z drugiej. Wyjdzie prostokąt!', po: `Podstawa razy wysokość: ${s(a)} razy ${s(h)} to ${s(a * h)}.` };
    const b = a + k.L(1, 5) * 2, w = (a + b) * h / 2; return { t: 'Policz pole trapezu z tablicy.', w, wybor: trzy(k, w, (a + b) * h, a * b), wiersze: [['duze', `podstawy ${a} cm i ${b} cm`], ['duze', `wysokość ${h} cm`], cm2], h: 'Dodaj obie podstawy, pomnóż przez wysokość i weź połowę.', po: `${wielka(s(a))} plus ${s(b)} to ${s(a + b)}. Razy ${s(h)} daje ${s((a + b) * h)}, a połowa to ${s(w)}.` };
  },
  's-bryly': (k) => {
    if (k.L(0, 2) === 0) { const f = k.z1(['szescian', 'prostopadloscian']), i = k.L(3, 5), n = BRYLY[f][i]; return { t: `Ile ${{ 3: 'ścian', 4: 'krawędzi', 5: 'wierzchołków' }[i]} ma ${BRYLY[f][0]}?`, w: n, wybor: [6, 8, 12], fig: f, h: { 3: 'Weź do ręki kostkę do gry i policz oczka na niej.', 4: 'Policz krawędzie na dole, na górze i te pionowe.', 5: 'Policz rogi na dole i na górze.' }[i], po: `${wielka(BRYLY[f][0])} ma tyle: ${ile(6, ['ściana', 'ściany', 'ścian'], 'k')}, ${ile(12, ['krawędź', 'krawędzie', 'krawędzi'], 'k')} i ${ile(8, ['wierzchołek', 'wierzchołki', 'wierzchołków'])}.` }; }
    const a = k.L(2, k.st ? 9 : 5), b = k.L(2, k.st ? 9 : 5), c = k.L(2, k.st ? 10 : 5), w = a * b * c; return { t: 'Pudełko jest prostopadłościanem. Policz jego objętość.', w, wybor: trzy(k, w, a + b + c, a * b), wiersze: [['duze', `📦 ${a} cm × ${b} cm × ${c} cm`], ['slabo', 'objętość = ? cm³']], h: 'Wyobraź sobie małe kostki. Ile ich leży na dnie i ile jest takich warstw?', po: `Na dnie mieści się ${s(a)} razy ${s(b)}, czyli ${s(a * b)}. Takich warstw jest ${s(c)}. Razem ${s(w)}.` };
  },
  's-srednia': (k) => { if (!k.st || k.L(0, 1)) return gotowe(zadanieDuze(11, k.los, 'srednia')); const w = k.L(3, 9), x = k.L(1, 2), y = k.L(1, 2), l = k.miesz([w - x, w + x, w - y, w + y]); return { t: 'Policz średnią liczb z tablicy.', w, tab: l.join('   '), h: 'Dodaj wszystkie i podziel przez to, ile ich jest.', po: `Razem to ${s(4 * w)}, a ${s(4 * w)} podzielić przez cztery to ${s(w)}.`, pul: w + 1 }; },
  's-dane': (k) => {
    const D = ['pon.', 'wt.', 'śr.', 'czw.', 'pt.'], P = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek'], z = new Set(); while (z.size < 5) z.add(k.L(k.st ? -6 : 1, 15)); const l = [...z], wiersze = [['klucz', D.map((d, i) => `${d} ${minus(l[i])}°`).slice(0, 3).join('   ')], ['klucz', D.map((d, i) => `${d} ${minus(l[i])}°`).slice(3).join('   ')]], max = l.indexOf(Math.max(...l)), min = l.indexOf(Math.min(...l)), wst = 'Na tablicy są temperatury z pięciu dni.';
    if (k.L(0, 1)) { const c = k.L(0, 1), i = c ? max : min; return { t: `${wst} Kiedy było ${c ? 'najcieplej' : 'najzimniej'}?`, d: P[i], zle: k.miesz(P.filter((_, j) => j !== i)).slice(0, 2), wiersze, h: c ? 'Szukaj największej liczby.' : 'Szukaj najmniejszej liczby. Uważaj na minusy!', po: `Tego dnia było ${ile(l[i], ST)}.` }; }
    const w = l[max] - l[min]; return { t: `${wst} Jaka jest różnica między najcieplejszym a najzimniejszym dniem?`, w, wybor: trzy(k, w, Math.abs(l[max] + l[min]), w + 1), wiersze, h: 'Znajdź największą i najmniejszą liczbę. Policz, ile stopni je dzieli.', po: `Od ${l[min] < 0 ? 'najniższej do zera, a potem dalej w górę' : 'największej odejmujemy najmniejszą'}. Wychodzi ${ile(w, ST)}.` };
  },
  's-oplaca': (k) => {
    const a = k.L(2, 6), n = k.L(2, 4), b = a + k.z1([-1, 1]), m = n + k.L(1, 3); if (b < 1) return UKLADA['s-oplaca'](k); const A = `${n} za ${n * a} zł`, B = `${m} za ${m * b} zł`, d = a < b ? A : B, sok = ['sok', 'soki', 'soków'];
    return { t: 'Ten sam sok w dwóch sklepach. Gdzie jedna sztuka kosztuje mniej?', d, zle: [d === A ? B : A], raz: true, wiersze: [['duze', `🧃 ${ile2(n, sok)}: ${n * a} zł`], ['duze', `🧃 ${ile2(m, sok)}: ${m * b} zł`]], h: '', po: `Podziel cenę przez liczbę sztuk. W pierwszym sklepie sztuka kosztuje ${ile(a, ZL)}, a w drugim ${ile(b, ZL)}.`, wz: { [A]: ['pierwsz'], [B]: ['drug'] } };
  },
  's-szac': (k) => { const a = k.L(2, k.st ? 9 : 5) * 100 + k.z1([-3, -2, -1, 1, 2, 3]), b = k.L(2, k.st ? 9 : 5) * 100 + k.z1([-4, -2, 1, 2, 4]), w = Math.round(a / 100) * 100 + Math.round(b / 100) * 100; return { t: 'Nie licz dokładnie. Ile to będzie mniej więcej?', w, wybor: trzy(k, w, w + 100, w - 100), tab: `${a} + ${b} ≈ ?`, h: 'Zaokrąglij obie liczby do pełnych setek i dopiero wtedy dodaj.', po: `To około ${s(Math.round(a / 100) * 100)} i około ${s(Math.round(b / 100) * 100)}. Razem około ${s(w)}.` }; },
  's-wiek': (k) => {
    if (k.st && k.L(0, 1)) { const a = k.z1([966, 1025, 1364, 1410, 1492, 1569, 1791]), b = a + k.L(5, 30) * 10, w = b - a; return { t: 'Ile lat minęło między datami z tablicy?', w, wybor: trzy(k, w, w + 100, w - 10), tab: `${a} ➜ ${b}`, h: 'Odejmij wcześniejszy rok od późniejszego.', po: `Odejmujemy wcześniejszy rok od późniejszego. Wychodzi ${s(w)}.` }; }
    const y = k.z1([966, 1025, 1364, 1410, 1492, 1500, 1543, 1569, 1600, 1683, 1791, 1900, 1918, 1989, 2000, 2004]), w = Math.ceil(y / 100), rowny = y % 100 === 0; return { t: 'Popatrz na rok na tablicy. Który to był wiek?', w, wybor: [w - 1, w, w + 1], tab: `rok ${y}`, h: 'Pierwszy wiek to lata od jeden do sto. Zakryj dwie ostatnie cyfry i pomyśl, co dalej.', po: rowny ? `Rok z dwoma zerami kończy wiek, więc nic nie dodajemy. Wychodzi ${s(w)}.` : `Zakrywamy dwie ostatnie cyfry, zostaje ${s(w - 1)}. Dodajemy jeden i wychodzi ${s(w)}.`, wierszePo: [['duze', `rok ${y} = ${rzymska(w)} wiek`]] };
  },
});
function ile2(n, f) { return `${n} ${odmien(n, f)}`; }
function wzZnak(x) { return x < 0 ? [`=minus+=${prosto(s(-x)).split(' ').join('+=')}`, `=-${-x}`] : [`=${prosto(s(x)).split(' ').join('+=')}`, `=${x}`]; }
