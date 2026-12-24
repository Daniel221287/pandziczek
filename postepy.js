// „Czego uczy się dziecko”: strona dla rodzica. Pokazuje umiejętności i liczbę zadań. Nigdy słów dziecka ani jego odpowiedzi.
import { DZIALY, poziomZadan } from './wspolne/poziom.js';
import { ozdob } from './obrazki3d.js';
import { odmien } from './wspolne/tekst.js';

/** Kolejne kroki: [do którego poziomu, czego dotyczą zadania]. Opisy zgadzają się z tym, co układa matematyka.js, rachunki.js, lamiglowki.js i mozg.js. */
export const KROKI = {
  liczenie: [[4, 'Liczenie do pięciu na obrazkach'], [6, 'Dodawanie i odejmowanie do dziesięciu'], [7, 'Większe rachunki, pierwsze mnożenie i zegar'], [8, 'Rachunki do stu, mnożenie, dzielenie i pieniądze'], [9, 'Tabliczka mnożenia, kolejność działań i ułamki'], [11, 'Procenty, pole, nawiasy i temperatura'], [14, 'Potęgi, droga i zadania w kilku krokach']],
  literki: [[5, 'Na jaką literę zaczyna się słowo'], [7, 'Czytanie krótkich słów'], [8, 'Pisownia: ó i u, rz i ż'], [11, 'Trudna ortografia i dłuższe słowa'], [14, 'Trudna ortografia']],
  glowka: [[5, 'Proste zagadki o znanych rzeczach'], [7, 'Trudniejsze zagadki i pierwsze łamigłówki'], [8, 'Ciągi liczb i łamigłówki'], [10, 'Łamigłówki logiczne i szyfry'], [14, 'Trudne ciągi i łamigłówki']],
};
const OPIS = { liczenie: ['🧮', 'Liczenie', 'nauka'], literki: ['🔤', 'Czytanie i pisanie', 'glowa'], glowka: ['🧩', 'Myślenie', 'swiat'] };
/** Coś do zrobienia razem, bez ekranu. Do którego poziomu i co. */
const RAZEM = {
  liczenie: [[4, 'Policzcie razem schody w drodze do domu.'], [6, 'Nakryjcie do stołu i policzcie, ilu sztućców brakuje.'], [8, 'W sklepie policzcie razem resztę.'], [14, 'Przeliczcie przepis na podwójną porcję.']],
  literki: [[5, 'Znajdźcie w kuchni trzy rzeczy na tę samą literę.'], [7, 'Czytajcie razem szyldy na spacerze.'], [8, 'Napiszcie razem listę zakupów.'], [14, 'Zagrajcie w państwa-miasta.']],
  glowka: [[5, 'W samochodzie zadawajcie sobie zagadki na zmianę.'], [8, 'Schowaj drobiazg i narysuj do niego mapę.'], [14, 'Zostaw na lodówce wiadomość zapisaną szyfrem.']],
};
const POZA = [['🌍', 'Kraje, stolice i flagi'], ['🇬🇧', 'Pierwsze angielskie słowa'], ['🤖', 'Jak działa AI i kiedy jej nie ufać'], ['😊', 'Nazywanie uczuć i spokojny oddech']];
const el = (t, w = {}, ...d) => { const e = Object.assign(document.createElement(t), w); e.append(...d); return e; };
const wez = (l, p) => Math.max(0, l.findIndex(([x]) => p <= x));

/** Suma z ostatnich siedmiu dni: { liczenie: [ile, dobrze], … }. */
export function tydzien(cwiczyl = {}, dzis = new Date()) {
  const od = new Date(dzis.getFullYear(), dzis.getMonth(), dzis.getDate() - 6), w = {};
  for (const [d, x] of Object.entries(cwiczyl)) { const [r, m, n] = d.split('-').map(Number); if (new Date(r, m - 1, n) < od) continue; for (const [k, [i, o]] of Object.entries(x)) { const s = (w[k] ||= [0, 0]); s[0] += i; s[1] += o; } }
  return w;
}
export const ileZadan = (n) => `${n} ${odmien(n, ['zadanie', 'zadania', 'zadań'])}`;
export function postepy({ dziecko: d, minuty = null }) {
  const t = tydzien(d.cwiczyl), k = el('div', { className: 'postepy' });
  for (const [dz] of Object.entries(DZIALY)) {
    const p = poziomZadan(d.wiek, d.trudnosc, d.umie?.[dz]), l = KROKI[dz], i = wez(l, p), [ile = 0, dobrze = 0] = t[dz] || [], [znak, nazwa, kolor] = OPIS[dz];
    const droga = el('ol', { className: 'kroki' }, ...l.map(([, co], n) => { const x = el('li', { className: n < i ? 'bylo' : n === i ? 'teraz' : '' }); x.setAttribute('aria-label', co + (n === i ? ', teraz' : '')); return x; }));
    k.append(el('section', { className: 'dzial ' + kolor }, ozdob(el('span', { className: 'przedmiot', textContent: znak })), el('div', {}, el('h3', { textContent: nazwa }), el('p', { className: 'teraz', textContent: l[i][1] }), droga,
      ...(l[i + 1] ? [el('p', { textContent: `Potem: ${l[i + 1][1][0].toLocaleLowerCase('pl')}${l[i + 1][1].slice(1)}` })] : []),
      ...(d.pamiec ? [el('p', { textContent: ile ? `W tym tygodniu ${ileZadan(ile)}, dobrze: ${dobrze}.` : 'W tym tygodniu jeszcze bez zadań.' })] : []),
      el('p', { className: 'razem' }, el('b', { textContent: 'Razem: ' }), RAZEM[dz][wez(RAZEM[dz], p)][1]))));
  }
  k.append(el('section', { className: 'dzial dzien' }, el('div', {}, el('h3', { textContent: 'Poza zadaniami' }), el('ul', { className: 'poza' }, ...POZA.map(([z, n]) => ozdob(el('li', {}, el('span', { className: 'obr', textContent: z }), n)))), ...(minuty === null ? [] : [el('p', { textContent: `Dzisiejsza zabawa: ${minuty} min.` })]))));
  k.append(el('p', { className: 'drobny', textContent: 'Trudność dobiera się po odpowiedziach. Rachunki układa i sprawdza program, a nie AI. ' + (d.pamiec ? 'Zapisujemy tylko liczbę zadań z dwóch ostatnich tygodni. Słów dziecka nie zapisujemy.' : 'Pamięć jest wyłączona, więc postępy znikają po zabawie. Włączysz ją w profilu dziecka.') }));
  return k;
}
