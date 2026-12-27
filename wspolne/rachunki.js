// Zadania dla 7–8 lat: rachunki do stu, początki mnożenia i dzielenia, zegar i pieniądze. Liczy je program, więc wynik zawsze się zgadza.
// Na tablicy stoją cyfry, a głos dostaje słowa.
import { slownie, odmien } from './tekst.js';
import { zPulapka } from './lamiglowki.js';

const wielka = (t) => t[0].toUpperCase() + t.slice(1), s = slownie, zl = (n) => `${s(n)} ${odmien(n, ['złoty', 'złote', 'złotych'])}`;
const GODZINA = { 14: ['czternasta', 'piętnastej'], 15: ['piętnasta', 'szesnastej'], 16: ['szesnasta', 'siedemnastej'], 17: ['siedemnasta', 'osiemnastej'] };
const ZAKUPY = ['książkę', 'piłkę', 'czapkę', 'układankę', 'latarkę'], naklejek = (n) => `${s(n, 'k')} ${odmien(n, ['naklejkę', 'naklejki', 'naklejek'])}`.replace(/^jedna /, 'jedną ');

/** typ: gdy ćwiczymy jeden temat (uklada.js), a nie wszystko na zmianę. */
export function zadanieSrednie(poziom = 8, los = Math.random, typ = null) {
  const L = (a, b) => a + Math.floor(los() * (b - a + 1)), z1 = (l) => l[L(0, l.length - 1)], r = typ || z1(poziom <= 7 ? ['dziesiatki', 'brak', 'zegar', 'parami'] : ['plus', 'plus', 'minus', 'minus', 'razy', 'razy', 'dziel', 'brak', 'kasa', 'zegar', 'roznica']);
  const gotowe = (zapis, tekst, wynik, h, po, pulapka) => ({ rodzaj: 'matematyka', typ: r, tekst, wynik, h, po, obrazek: null, wybor: zPulapka(wynik, pulapka, los), ekran: { typ: 'tablica', wiersze: [['duze', zapis]] } });
  if (r === 'dziesiatki') { const a = L(1, 8), b = L(1, 9 - a), w = (a + b) * 10; return gotowe(`${a * 10} + ${b * 10} = ?`, `Ile to jest ${s(a * 10)} plus ${s(b * 10)}?`, w, `Policz same dziesiątki: ${s(a)} i jeszcze ${s(b)}.`, `${wielka(s(a * 10))} plus ${s(b * 10)} to ${s(w)}.`, w + 10); }
  if (r === 'parami') { const n = L(3, 9), w = n * 2; return gotowe(`🧦 ${n} × 2 = ?`, `W szufladzie ${n <= 4 ? 'leżą' : 'leży'} ${s(n, 'k')} ${odmien(n, ['para', 'pary', 'par'])} skarpetek. Ile to skarpetek?`, w, 'Para to dwie skarpetki. Licz dwójkami!', `${wielka(s(n))} razy dwa to ${s(w)}.`, n + 2); }
  if (r === 'plus') {
    const a = L(13, 68), b = L(12, 99 - a), w = a + b, da = a - a % 10, db = b - b % 10, ja = a % 10, jb = b % 10;
    return gotowe(`${a} + ${b} = ?`, z1([`Ile to jest ${s(a)} plus ${s(b)}?`, `Jedna drużyna zdobyła ${s(a)} ${odmien(a, ['punkt', 'punkty', 'punktów'])}, a druga ${s(b)}. Ile mają razem?`]), w, 'Dodaj najpierw same dziesiątki, a potem resztę.', ja && jb ? `${wielka(s(da))} plus ${s(db)} to ${s(da + db)}, a ${s(ja)} plus ${s(jb)} to ${s(ja + jb)}. Razem ${s(w)}.` : `${wielka(s(a))} plus ${s(b)} to ${s(w)}.`, ja + jb >= 10 ? w - 10 : w + 10);
  }
  if (r === 'minus') {
    const a = L(31, 98); let b = L(12, a - 6); if (b % 10 === 0) b += 1; const w = a - b, db = b - b % 10, jb = b % 10;
    return gotowe(`${a} − ${b} = ?`, z1([`Ile to jest ${s(a)} minus ${s(b)}?`, `Książka ma ${s(a, 'k')} ${odmien(a, ['stronę', 'strony', 'stron'])}. ${wielka(s(b, 'k'))} ${odmien(b, ['jest już przeczytana', 'są już przeczytane', 'jest już przeczytanych'])}. Ile stron zostało?`]), w, `Odejmij najpierw ${s(db)}, a potem jeszcze ${s(jb)}.`, `${wielka(s(a))} minus ${s(db)} to ${s(a - db)}, a potem minus ${s(jb)} daje ${s(w)}.`, a % 10 < jb ? w + 10 : Math.max(0, w - 10));
  }
  if (r === 'razy') { const a = L(2, 10), b = L(2, 5), w = a * b; return gotowe(`${a} × ${b} = ?`, `Ile to jest ${s(a)} razy ${s(b)}?`, w, a === 10 ? 'Przy dziesięciu wystarczy dopisać zero.' : `Dodawaj po kolei: ${s(b)} i ${s(b)} to ${s(2 * b)}, i dalej po ${s(b)}.`, `${wielka(s(a))} razy ${s(b)} to ${s(w)}.`, w + b); }
  if (r === 'dziel') { const b = L(2, 5), w = L(2, 10), a = b * w; return gotowe(`${a} : ${b} = ?`, `${wielka(s(a))} ${odmien(a, ['cukierek', 'cukierki', 'cukierków'])} dzielimy po równo na ${s(b, 'k')} ${odmien(b, ['osobę', 'osoby', 'osób'])}. Ile dostanie każda?`, w, `Pomyśl odwrotnie: ${s(b)} razy ile daje ${s(a)}?`, `Bo ${s(b)} razy ${s(w)} to ${s(a)}.`, w + 1); }
  if (r === 'brak') { const t = poziom <= 7 ? z1([10, 20]) : z1([30, 40, 50, 100]), a = poziom <= 7 ? L(1, t - 1) : L(t === 100 ? 41 : 11, t - 3), w = t - a; return gotowe(`${a} + ? = ${t}`, `Do liczby ${s(a)} coś dodaję i wychodzi ${s(t)}. Ile dodaję?`, w, 'Policz, ile brakuje od tej liczby do pełnej dziesiątki, a potem dalej.', `${wielka(s(a))} plus ${s(w)} to ${s(t)}.`, w + 10 <= t ? w + 10 : null); }
  if (r === 'kasa') { const p = z1([20, 50]), c = p === 20 ? L(6, 17) : L(18, 43), w = p - c; return gotowe(`${p} zł − ${c} zł = ?`, `Masz ${zl(p)} i kupujesz ${z1(ZAKUPY)} za ${zl(c)}. Ile złotych reszty dostaniesz?`, w, `Licz w górę: od ceny do ${p === 20 ? 'dwudziestu' : 'pięćdziesięciu'}.`, `${wielka(s(p))} minus ${s(c)} to ${s(w)}.`, w + 10 < p ? w + 10 : w - 1); }
  if (r === 'zegar') { const g = L(14, 17), m = z1(poziom <= 7 ? [30, 50, 40, 20] : [15, 20, 25, 35, 40, 45, 50, 55]), w = 60 - m; return gotowe(`${g}:${m}  ➜  ${g + 1}:00`, `Jest ${GODZINA[g][0]} ${s(m)}. O ${GODZINA[g][1]} zaczyna się bajka. Za ile minut?`, w, 'Pełna godzina ma sześćdziesiąt minut.', `Sześćdziesiąt minus ${s(m)} to ${s(w)}.`, m === 30 ? 20 : m); }
  const b = L(8, 30), w = L(4, 19), a = b + w; return gotowe(`${a} − ${b} = ?`, `Zosia ma ${naklejek(a)}, a Kuba ${s(b, 'k').replace(/^jedna$/, 'jedną')}. O ile więcej ma Zosia?`, w, 'Zobacz, ile trzeba dołożyć mniejszej liczbie, żeby zrobiła się z niej większa.', `Bo ${s(b)} plus ${s(w)} to ${s(a)}.`, a + b);
}
