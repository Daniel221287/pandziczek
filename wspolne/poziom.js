// Poziom zadań: ile „lat” mają zadania, które dostaje dziecko. Zaczyna się od wieku, a potem idzie za dzieckiem.
// Od poziomu zależą TYLKO zadania. Sposób mówienia, tematy i ochrona zawsze zostają przy prawdziwym wieku.
export const DZIALY = { liczenie: 'liczenie', literki: 'literki', glowka: 'łamigłówki' };
export const DZIAL = { liczymy: 'liczenie', literki: 'literki', zagadka: 'glowka', lamiglowka: 'glowka', szyfr: 'glowka', pamiec: 'glowka' };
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
  if (sprawdzian) return dobrze ? (odRazu ? 1 : 0) : -1;
  if (!dobrze) { s.ok = 0; s.potkniecie = true; if (++s.zle < 2) return 0; s.zle = 0; return -1; }
  s.zle = 0; if (!odRazu) { s.ok = 0; return 0; }
  if (++s.ok < (s.potkniecie ? 3 : 2) + (zgadywanka ? 1 : 0)) return 0; s.ok = 0; return 1;
}
export const nowaSeria = () => ({ ok: 0, zle: 0, potkniecie: false });
/** „Sprawdź, co umiem”: krótko, na zmianę i bez ocen. */
export const KOLEJ = { male: ['liczymy', 'zagadka', 'literki', 'liczymy', 'zagadka'], srednie: ['liczymy', 'zagadka', 'literki', 'liczymy', 'zagadka', 'literki', 'liczymy'], duze: ['liczymy', 'lamiglowka', 'literki', 'liczymy', 'lamiglowka', 'literki', 'liczymy'] };
