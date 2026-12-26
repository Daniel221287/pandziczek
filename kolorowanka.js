// Kolorowanka: dziecko wybiera farbę i dotyka pola. Nie ma złych kolorów, nie ma punktów i nic nie znika samo.
import { FARBY, KOLOROWANKI } from './tresci/kolorowanki.js';

const NS = 'http://www.w3.org/2000/svg', svg = (co, at) => { const e = document.createElementNS(NS, co); for (const [k, v] of Object.entries(at)) e.setAttribute(k, v); return e; }, TUSZ = '#3a302c';
const pomalowane = new Map();                                       // obrazek po powrocie wygląda tak, jak dziecko go zostawiło; po zamknięciu aplikacji nie zostaje nic

export class Kolorowanka {
  /** farba(kolor): dziecko wzięło farbę. pole(): pomalowało pole. */
  constructor({ farba = () => {}, pole = () => {} } = {}) {
    this.farba = farba; this.pole = pole; this.kolor = 'czerwony'; this.e = document.createElement('div'); this.e.className = 'malowanie'; this.plansza = svg('svg', { viewBox: '0 0 200 200', role: 'img' }); this.farby = document.createElement('div'); this.farby.className = 'farby'; this.e.append(this.plansza, this.farby);
    for (const [id, [barwa, nazwa]] of Object.entries(FARBY)) { const b = document.createElement('button'); b.type = 'button'; b.dataset.f = id; b.setAttribute('aria-label', nazwa); b.style.setProperty('--farba', barwa); b.addEventListener('click', () => { this.#wybierz(id); this.farba(id); }); this.farby.append(b); }
    this.plansza.addEventListener('pointerdown', (e) => { const p = e.target.closest?.('[data-i]'); if (p) this.#maluj(p, e); }); this.#wybierz(this.kolor);
  }
  #wybierz(id) { this.kolor = id; for (const b of this.farby.children) b.setAttribute('aria-pressed', b.dataset.f === id); }
  pokaz(e, { spokoj = false } = {}) {
    this.spokoj = spokoj; if (this.id === e.id) return; this.id = e.id; const o = KOLOROWANKI.find((x) => x.id === e.id), k = pomalowane.get(o.id) || []; pomalowane.set(o.id, k); this.k = k; this.plansza.setAttribute('aria-label', 'Kolorowanka: ' + o.n);
    const gr = o.p.length > 40 ? 1.7 : 3, kreska = { fill: 'none', stroke: TUSZ, 'stroke-width': gr, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
    this.plansza.replaceChildren(...o.p.map((d, i) => { const g = svg('g', { 'data-i': i }); g.append(svg('path', { d, fill: k[i] ? FARBY[k[i]][0] : '#ffffff', stroke: TUSZ, 'stroke-width': gr, 'stroke-linejoin': 'round' })); return g; }),
      ...o.k.flatMap((d) => (d.o ? [svg('circle', { cx: d.o[0], cy: d.o[1], r: d.o[2], fill: TUSZ }), ...(d.o[2] > 4 ? [svg('circle', { cx: d.o[0] - d.o[2] * .3, cy: d.o[1] - d.o[2] * .35, r: d.o[2] * .34, fill: '#ffffff' })] : [])] : [svg('path', { d, ...kreska })])));
    for (const x of [...this.plansza.children].slice(o.p.length)) x.setAttribute('pointer-events', 'none');
  }
  /** Farba rozlewa się od miejsca, którego dotknęło dziecko. */
  #maluj(g, e) {
    const i = +g.dataset.i, p = g.firstChild, barwa = FARBY[this.kolor][0]; if (this.k[i] === this.kolor || (!this.k[i] && this.kolor === 'bialy')) return; this.k[i] = this.kolor; this.pole(); g.querySelectorAll('.plama, clipPath').forEach((x) => x.remove()); if (this.spokoj) return p.setAttribute('fill', barwa);
    const r = this.plansza.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 200, y = (e.clientY - r.top) / r.height * 200, b = p.getBBox(), R = Math.hypot(Math.max(x - b.x, b.x + b.width - x), Math.max(y - b.y, b.y + b.height - y)) + 2, id = 'plama' + i, kolo = svg('circle', { cx: x, cy: y, r: 0 }), cl = svg('clipPath', { id }), pl = svg('path', { d: p.getAttribute('d'), fill: barwa, stroke: TUSZ, 'stroke-width': p.getAttribute('stroke-width'), 'stroke-linejoin': 'round', 'clip-path': `url(#${id})`, class: 'plama' });
    cl.append(kolo); g.append(cl, pl); const od = performance.now(), krok = (t) => { if (!pl.isConnected) return; const u = Math.min(1, Math.max(0, (t - od) / 320)); kolo.setAttribute('r', R * (1 - (1 - u) ** 2)); if (u < 1) requestAnimationFrame(krok); else { p.setAttribute('fill', barwa); cl.remove(); pl.remove(); } }; requestAnimationFrame(krok);
  }
  /** Farby pod obrazkiem albo obok niego, jak wyjdzie większy obrazek przy farbach, w które trafi mały palec. Zwraca, ile to zajmie. */
  rozmiar(szer, wys) {
    const n = this.farby.children.length, m = 6; let u = null;
    for (const kol of [10, 5, 4, 3, 2, 1]) for (const obok of [0, 1]) for (let f = 34; f <= 60; f += 2) {
      const pal = [kol * (f + m), Math.ceil(n / kol) * (f + m)]; if (pal[0] > szer || pal[1] > wys) break; const bok = Math.floor(obok ? Math.min(szer - pal[0] - 6, wys) : Math.min(szer, wys - pal[1] - 6)), ocena = bok * Math.min(1, (f / 43) ** 1.5) + f * .1; if (!u || ocena > u.ocena) u = { kol, obok, f, pal, bok, ocena };
    }
    u ||= { kol: 5, obok: 0, f: 34, pal: [200, 80], bok: 60 }; const s = this.e.style; s.setProperty('--kol', u.kol); s.setProperty('--f', u.f + 'px'); s.setProperty('--plansza', u.bok + 'px'); this.e.classList.toggle('obok', !!u.obok);
    return u.obok ? [u.bok + u.pal[0] + 6, Math.max(u.bok, u.pal[1])] : [Math.max(u.bok, u.pal[0]), u.bok + u.pal[1] + 6];
  }
}

const BALON = 'M50 6 C76 6 90 26 90 50 C90 78 66 98 54 104 L46 104 C34 98 10 78 10 50 C10 26 24 6 50 6 Z';
/** Kolorowe baloniki do dotknięcia. Dobry podskakuje, a reszta blednie, dopiero gdy znamy odpowiedź. */
export class Balony {
  constructor(dotyk) { this.e = document.createElement('div'); this.e.className = 'balony'; this.dotyk = dotyk; }
  pokaz(e) {
    const klucz = e.lista.join(); if (this.klucz !== klucz) {
      this.klucz = klucz; this.e.replaceChildren(...e.lista.map((id) => { const b = document.createElement('button'), s = svg('svg', { viewBox: '0 0 100 150', 'aria-hidden': 'true' }); b.type = 'button'; b.dataset.f = id; b.setAttribute('aria-label', FARBY[id][1] + ' balonik'); s.append(svg('path', { d: 'M50 112 C44 124 58 134 50 149', fill: 'none', stroke: TUSZ, 'stroke-width': 2, 'stroke-linecap': 'round' }), svg('path', { d: BALON, fill: FARBY[id][0], stroke: TUSZ, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }), svg('path', { d: 'M43 112 L57 112 L50 102 Z', fill: FARBY[id][0], stroke: TUSZ, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }), svg('path', { d: 'M27 46 C28 32 34 24 43 20', fill: 'none', stroke: '#ffffff', 'stroke-opacity': .75, 'stroke-width': 7, 'stroke-linecap': 'round' })); b.append(s); b.addEventListener('click', () => { if (!this.jest) this.dotyk(id); }); return b; }));
    }
    this.jest = e.jest; for (const b of this.e.children) b.className = e.jest ? (b.dataset.f === e.jest ? 'jest' : 'blady') : '';
  }
  rozmiar(szer, wys) { const n = this.e.children.length, b = Math.floor(Math.min((szer - 8 * (n - 1)) / n, wys / 1.5, 150)); this.e.style.setProperty('--b', b + 'px'); return [n * b + 8 * (n - 1), Math.ceil(b * 1.5)]; }
}
/** Dwie farby, a po odpowiedzi jedna, wymieszana z obu. */
export class Farby {
  constructor() { this.e = document.createElement('div'); this.e.className = 'dwie-farby'; }
  pokaz(e, { spokoj = false } = {}) {
    const klucz = e.a + e.b, k = (id, x) => svg('path', { d: `M${x - 34} 52 C${x - 40} 24 ${x - 14} 14 ${x + 2} 18 C${x + 26} 12 ${x + 40} 34 ${x + 34} 54 C${x + 38} 78 ${x + 12} 90 ${x - 6} 84 C${x - 26} 90 ${x - 40} 74 ${x - 34} 52 Z`, fill: FARBY[id][0], stroke: TUSZ, 'stroke-width': 2.4, 'stroke-linejoin': 'round' });
    if (this.klucz !== klucz || (this.jest && !e.w)) { this.klucz = klucz; this.e.classList.remove('po'); this.s = svg('svg', { viewBox: '0 0 200 100', role: 'img' }); this.e.replaceChildren(this.s); this.s.append(k(e.a, 50), svg('path', { d: 'M100 40 v20 M90 50 h20', stroke: TUSZ, 'stroke-width': 5, 'stroke-linecap': 'round', class: 'plus' }), k(e.b, 150)); this.jest = false; }
    this.s.setAttribute('aria-label', `Farba ${FARBY[e.a][1]} i farba ${FARBY[e.b][1]}${e.w ? ', razem ' + FARBY[e.w][1] : ''}`); if (!e.w || this.jest) return; this.jest = true; const w = k(e.w, 100); w.setAttribute('class', 'razem' + (spokoj ? ' spokoj' : '')); this.e.classList.add('po'); this.s.append(w);
  }
  rozmiar(szer, wys) { const w = Math.floor(Math.min(szer, wys * 2, 380)); this.e.style.width = w + 'px'; this.e.style.height = w / 2 + 'px'; return [w, Math.ceil(w / 2)]; }
}
