// Poziom zadań: ile „lat” mają zadania, które dostaje dziecko. Zaczyna się od wieku, a potem idzie za dzieckiem.
// Od poziomu zależą TYLKO zadania. Sposób mówienia, tematy i ochrona zawsze zostają przy prawdziwym wieku.
export const DZIALY = { liczenie: 'liczenie', literki: 'literki', glowka: 'łamigłówki' };
export const DZIAL = { liczymy: 'liczenie', tabliczka: 'liczenie', literki: 'literki', zagadka: 'glowka', lamiglowka: 'glowka', szyfr: 'glowka', pamiec: 'glowka' };
/** Co liczymy dzień po dniu: działy z poziomem i „inne”, czyli przyroda, bezpieczeństwo, programowanie i angielski. */
export const LICZONE = [...Object.keys(DZIALY), 'inne'];
/** Ile zadań z którego działu było danego dnia: { '2026-12-24': { liczenie: [ile, dobrze] } }. Tylko liczby, najwyżej z dwóch tygodni. */
export function czysteCwiczenia(x) {
  const n = (y) => (Number.isInteger(y) && y > 0 ? Math.min(y, 999) : 0);
  return Object.fromEntries(Object.entries(x && typeof x === 'object' ? x : {}).filter(([d]) => /^\d{4}-\d\d-\d\d$/.test(d)).sort(([a], [b]) => (a < b ? 1 : -1)).slice(0, 14)
    .map(([d, w]) => [d, Object.fromEntries(LICZONE.map((k) => [k, [n(w?.[k]?.[0]), n(w?.[k]?.[1])]]).filter(([, y]) => y[0]).map(([k, [i, o]]) => [k, [i, Math.min(i, o)]]))]));
}
/** Trudność ustawia dorosły: „auto” idzie za dzieckiem, reszta stoi w miejscu. */
export const TRUDNOSC = { auto: 0, latwiej: -2, wiek: 0, trudniej: 2 };
export const W_DOL = -3, W_GORE = 4, POZIOM_OD = 3, POZIOM_DO = 14;

const calk = (x) => (Number.isInteger(x) ? Math.min(W_GORE, Math.max(W_DOL, x)) : 0);
/** Tylko znane działy i tylko liczby z zakresu; zera nie zapisujemy. */
export const czysteUmie = (u) => Object.fromEntries(Object.keys(DZIALY).map((d) => [d, calk(u?.[d])]).filter(([, x]) => x));
export const poziomZadan = (wiek, trudnosc = 'auto', o = 0) => Math.min(POZIOM_DO, Math.max(POZIOM_OD, wiek + (trudnosc === 'auto' ? calk(o) : TRUDNOSC[trudnosc] || 0)));

/**
 * Jedno skończone zadanie: o ile zmienić poziom (-1, 0, 1). `s` to seria { ok, zle, potkniecie }, którą funkcja sama prowadzi.
 * Póki idzie gładko, wystarczą dwa trafienia z rzędu; po pierwszym potknięciu trzy. Wybór z dwóch odpowiedzi łatwo zgadnąć, więc liczy się słabiej.
 */
export function krok(s, { dobrze, odRazu, zgadywanka = false, sprawdzian = false }) {
  // W „Co umiem?” nieudane zadanie od razu obniża poziom, ale awans też wymaga serii bez podpowiedzi.
  if (!dobrze) { s.ok = 0; s.potkniecie = true; if (!sprawdzian && ++s.zle < 2) return 0; s.zle = 0; return -1; }
  s.zle = 0;
  if (!odRazu) { s.ok = 0; if (sprawdzian) s.potkniecie = true; return 0; }
  if (++s.ok < (s.potkniecie ? 3 : 2) + (zgadywanka ? 1 : 0)) return 0; s.ok = 0; return 1;
}
export const nowaSeria = () => ({ ok: 0, zle: 0, potkniecie: false });
/** „Sprawdź, co umiem”: krótko, na zmianę i bez ocen. */
export const KOLEJ = { male: ['liczymy', 'zagadka', 'literki', 'liczymy', 'zagadka'], srednie: ['liczymy', 'zagadka', 'literki', 'liczymy', 'zagadka', 'literki', 'liczymy'], duze: ['liczymy', 'lamiglowka', 'literki', 'liczymy', 'lamiglowka', 'literki', 'liczymy'] };

/** Dzień jako klucz: „2026-12-24”, według zegara urządzenia. */
export const kluczDnia = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

// ---- tematy z programu nauczania (tresci/program.js)
const ID_TEMATU = /^[pms]-[a-z0-9]{2,12}$/;
export const MAKS_PLAN = 6;
/** Jak idą tematy: { 'm-razy': [ile zadań, ostatnie wyniki '1101', '2026-12-26'] }. Jedynka to dobrze za pierwszym razem. Bez pytań i bez odpowiedzi. */
export const czysteTematy = (x) => Object.fromEntries(Object.entries(x && typeof x === 'object' ? x : {}).filter(([id, w]) => ID_TEMATU.test(id) && Array.isArray(w) && Number.isInteger(w[0]) && w[0] > 0 && /^[01]{1,10}$/.test(w[1]) && /^\d{4}-\d\d-\d\d$/.test(w[2])).slice(0, 200).map(([id, w]) => [id, [Math.min(w[0], 9999), w[1], w[2]]]));
/** Tematy, które wybrał dorosły. */
export const czystyPlan = (x) => [...new Set((Array.isArray(x) ? x : []).filter((id) => typeof id === 'string' && ID_TEMATU.test(id)))].slice(0, MAKS_PLAN);
const jedynek = (s) => s.split('1').length - 1;
/** Pięć zadań i co najmniej cztery z ostatnich pięciu dobrze za pierwszym razem. */
export const dobrzeIdzie = (s = '', id = '') => (DWIE.has(id) ? s.length >= 10 && jedynek(s.slice(-10)) >= 8 : s.length >= 5 && jedynek(s.slice(-5)) >= 4);
/** Tematy, w których do wyboru są tylko dwie odpowiedzi: łatwo zgadnąć, więc „dobrze idzie” znaczy tu osiem z dziesięciu. */
const DWIE = new Set(['m-orto', 'm-wielka', 's-orto', 's-fakt']);
/** Trzy ostatnie zadania i najwyżej jedno za pierwszym razem: tu przyda się pomoc dorosłego. */
export const trudnoIdzie = (s = '') => s.length >= 3 && jedynek(s.slice(-3)) <= 1;
/** Trudność zadań w temacie: 0, 1 albo 2. Dobra odpowiedź podnosi powoli, zła cofa szybciej. */
export const stopien = (s = '', o = 0) => { const x = [...s].reduce((a, w) => Math.min(8, Math.max(0, a + (w === '1' ? 1 : -1.5))), 0); return Math.min(2, Math.max(0, (x >= 6 ? 2 : x >= 3 ? 1 : 0) + o)); };
