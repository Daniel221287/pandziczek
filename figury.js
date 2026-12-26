// Figury i bryły narysowane kredą na tablicy. Dane o bokach i kątach są w tresci/polski.js, a tu są same kształty.
const NS = 'http://www.w3.org/2000/svg', el = (n, a, ...d) => { const e = document.createElementNS(NS, n); for (const [k, v] of Object.entries(a)) e.setAttribute(k, v); e.append(...d); return e; };
/** Wielokąt foremny: n boków, jeden leży płasko na dole. */
const foremny = (n, r = 56, x = 90, y = 64) => Array.from({ length: n }, (_, i) => { const k = Math.PI / 2 + Math.PI / n + (2 * Math.PI * i) / n; return [x + r * Math.cos(k), y + r * Math.sin(k)]; });
const PLASKIE = {
  trojkat: [[90, 10], [156, 116], [24, 116]], kwadrat: [[38, 12], [142, 12], [142, 116], [38, 116]], prostokat: [[12, 26], [168, 26], [168, 104], [12, 104]], romb: [[90, 6], [150, 64], [90, 122], [30, 64]],
  trapez: [[56, 22], [124, 22], [166, 108], [14, 108]], rownoleglobok: [[52, 24], [170, 24], [128, 106], [10, 106]], pieciokat: foremny(5, 58, 90, 68), szesciokat: foremny(6), siedmiokat: foremny(7), osmiokat: foremny(8, 58), dziesieciokat: foremny(10, 58),
};
const PROSTE = { kwadrat: 13, prostokat: 13 }, SKOS = 34;      // znaczek kąta prostego; głębokość brył
const kreda = { fill: 'rgba(246, 241, 228, .12)', stroke: '#f6f1e4', 'stroke-width': 4.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, tyl = { fill: 'none', stroke: '#b9cbb4', 'stroke-width': 3, 'stroke-dasharray': '5 7', 'stroke-linecap': 'round' };
const pudlo = (x, y, w, h) => [el('path', { d: `M${x + SKOS} ${y - SKOS}v${h}h${w}M${x + SKOS} ${y - SKOS + h}L${x} ${y + h}`, ...tyl }), el('path', { d: `M${x} ${y}h${w}v${h}h${-w}zM${x} ${y}l${SKOS} ${-SKOS}h${w}l${-SKOS} ${SKOS}M${x + w + SKOS} ${y - SKOS}v${h}L${x + w} ${y + h}`, ...kreda })];
const RYSUNKI = {
  kolo: () => [el('circle', { cx: 90, cy: 64, r: 56, ...kreda }), el('circle', { cx: 90, cy: 64, r: 3.5, fill: '#f3cf7a' })], owal: () => [el('ellipse', { cx: 90, cy: 64, rx: 76, ry: 46, ...kreda })],
  szescian: () => pudlo(36, 42, 78, 78), prostopadloscian: () => pudlo(10, 56, 122, 60), kula: () => [el('path', { d: 'M34 64a56 16 0 0 1 112 0', ...tyl }), el('circle', { cx: 90, cy: 64, r: 56, ...kreda }), el('path', { d: 'M34 64a56 16 0 0 0 112 0', ...kreda, fill: 'none', 'stroke-width': 3 })],
  walec: () => [el('path', { d: 'M42 104a48 14 0 0 1 96 0', ...tyl }), el('path', { d: 'M42 24a48 14 0 0 1 96 0a48 14 0 0 1 -96 0v80a48 14 0 0 0 96 0v-80', ...kreda })], stozek: () => [el('path', { d: 'M36 100a54 16 0 0 1 108 0', ...tyl }), el('path', { d: 'M90 8L36 100a54 16 0 0 0 108 0z', ...kreda })],
};
/** Rysunek albo null, gdy takiej figury nie znamy. */
export function figura(klucz, nazwa) {
  const p = PLASKIE[klucz], czesci = p ? [el('polygon', { points: p.map((q) => q.map((v) => v.toFixed(1)).join(',')).join(' '), ...kreda }), ...(PROSTE[klucz] ? p.map(([x, y], i) => { const k = PROSTE[klucz], sx = x < 90 ? 1 : -1, sy = y < 64 ? 1 : -1; return el('path', { d: `M${x + sx * k} ${y}v${sy * k}h${-sx * k}`, fill: 'none', stroke: '#f3cf7a', 'stroke-width': 2.5 }); }) : []), ...p.map(([x, y]) => el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 4.5, fill: '#f3cf7a' }))] : RYSUNKI[klucz]?.();
  return czesci ? el('svg', { viewBox: '0 0 180 130', role: 'img', 'aria-label': nazwa || klucz, class: 'figura' }, ...czesci) : null;
}
export const NARYSUJE = new Set([...Object.keys(PLASKIE), ...Object.keys(RYSUNKI)]);

/** Jeden wiersz tablicy. „krata” to rząd pól, po których chodzi robocik: każdy znak ma swoje pole, a ⬜ jest puste. */
export function wiersz(styl, tekst) {
  const w = document.createElement('span'); w.className = styl; if (styl !== 'krata') { w.textContent = tekst; return w; }
  w.setAttribute('role', 'img'); w.setAttribute('aria-label', tekst.replaceAll('⬜', ' pole '));
  for (const [z] of tekst.matchAll(/\p{Extended_Pictographic}\uFE0F?/gu)) { const p = document.createElement('i'); if (z !== '⬜') p.textContent = z; w.append(p); } return w;
}
