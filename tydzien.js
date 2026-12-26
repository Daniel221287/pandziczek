// Ostatni tydzień nauki na ekranie dorosłego: słupki dni, co idzie, gdzie pomóc i jeden pomysł bez ekranu. Liczby układa wspolne/tydzien.js.
import { TEMAT } from './tresci/program.js';
import { odmien } from './wspolne/tekst.js';

const el = (t, w = {}, ...d) => { const e = Object.assign(document.createElement(t), w); e.append(...d); return e; };
const p = (textContent, className = '') => el('p', { textContent, className }), zadan = (n) => `${n} ${odmien(n, ['zadanie', 'zadania', 'zadań'])}`;
const CZEGO = { liczenie: 'liczenie', literki: 'czytanie i pisanie', glowka: 'zagadki i łamigłówki', inne: 'świat, bezpieczeństwo, angielski i programowanie' };

/** Siedem słupków, jeden kolor: ile zadań którego dnia. Liczba stoi nad słupkiem, a dzień pod nim. */
export function slupki(t) {
  const naj = Math.max(4, ...t.dni.map((d) => d.ile)), k = el('ol', { className: 'slupki' });
  for (const [i, d] of t.dni.entries()) { const s = el('i'); s.style.height = `${d.ile ? Math.max(7, Math.round((d.ile / naj) * 100)) : 0}%`; const x = el('li', { className: i === 6 ? 'dzis' : '' }, el('span', { className: 'ile', textContent: d.ile || '' }), el('span', { className: 'slupek' }, s), el('small', { textContent: i === 6 ? 'dziś' : d.skrot })); x.setAttribute('aria-label', `${i === 6 ? 'dziś' : d.nazwa}: ${d.ile ? zadan(d.ile) : 'przerwa'}`); for (const c of x.children) c.setAttribute('aria-hidden', 'true'); k.append(x); } return k;
}
/** Jedno zdanie o tygodniu. */
export const zdanie = (t) => (t.ile ? `${zadan(t.ile)}, z tego ${t.dobrze} dobrze. Zabawa była w ${t.zZabawa} ${odmien(t.zZabawa, ['dniu', 'dniach', 'dniach'])}, a przerwy są w porządku.` : 'W tym tygodniu nie było zadań. Przerwy są w porządku.');
/** Wykres pokazujemy dopiero, gdy ma co pokazać. Przed pierwszym zadaniem rodzic czyta, co tu znajdzie. */
export const oTygodniu = (t, pierwszy = false) => [...(t.ile ? [slupki(t)] : []), p(pierwszy && !t.ile ? 'Po pierwszych zadaniach zobaczysz tu, co dziecko ćwiczyło, co już idzie i gdzie przyda się twoja pomoc.' : zdanie(t))];
export const bezPamieci = 'Pamięć w profilu dziecka jest wyłączona, więc nie wiemy, co było ćwiczone. Możesz ją tam włączyć: zapisze same liczby, bez słów dziecka.';

/** t: z podsumowanie(). wiersz(id): przycisk do tematu. kartka(): przycisk, który robi kartkę do druku. */
export function tydzienNauki(t, { imie = '', pamiec = true, wiersz, kartka, wroc }) {
  const pas = (klasa, ...x) => el('section', { className: 'pasek ' + klasa }, ...x), h = (textContent) => el('h3', { textContent }), T = TEMAT[t.pomysl], czego = Object.entries(t.dzialy).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${CZEGO[k]} (${n})`);
  return [pas('opis tydzien', wroc, h(imie ? `Tydzień: ${imie}` : 'Ostatni tydzień'), p(t.daty, 'daty'), ...(pamiec ? [...oTygodniu(t),  ...(czego.length > 1 ? [p(`Najwięcej: ${czego.join(', ')}.`)] : [])] : [p(bezPamieci)])),
    ...(t.pomoc.length ? [pas('klopot', h('Tu przyda się twoja pomoc'), p('Dotknij, a zobaczysz, jak to wytłumaczyć.'), ...t.pomoc.slice(0, 4).map(wiersz))] : []),
    ...(t.idzie.length ? [pas('swiat', h('To już idzie dobrze'), ...t.idzie.slice(0, 5).map(wiersz))] : []),
    ...(t.trakcie.length ? [pas('nauka', h('W trakcie nauki'), ...t.trakcie.slice(0, 5).map(wiersz))] : []),
    pas('razem', h('Jeden pomysł bez ekranu'), p(`${T.n}. ${T.razem}`)),
    pas('dzien', h('Kartka z tych tematów'), p(t.pomoc.length + t.trakcie.length + t.idzie.length ? 'Kilka zadań z tego, co było w tym tygodniu, do zrobienia ołówkiem.' : 'Kilka zadań na ten wiek, do zrobienia ołówkiem.'), kartka),
    el('p', { className: 'stopka', textContent: 'Podsumowanie układa zwykły program, a nie AI. Liczy same zadania i nie porównuje dziecka z innymi. Rozmów z Pandziczkiem tu nie ma, bo nigdzie się nie zapisują.' })];
}
