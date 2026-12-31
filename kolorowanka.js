// Kolorowanka: dziecko wybiera farbę i dotyka pola. Nie ma złych kolorów, nie ma punktów i nic nie znika samo.
import { FARBY, KOLOROWANKI } from './tresci/kolorowanki.js';
import { GDZIE, KTO, NA_SOBIE } from './tresci/rysunki-slowa.js';
import { miniatura, zloz } from './wspolne/sklada-rysunek.js';

const NS = 'http://www.w3.org/2000/svg', svg = (co, at) => { const e = document.createElementNS(NS, co); for (const [k, v] of Object.entries(at)) e.setAttribute(k, v); return e; }, TUSZ = '#3a302c';
const pomalowane = new Map();                                       // obrazek po powrocie wygląda tak, jak dziecko go zostawiło; po zamknięciu aplikacji nie zostaje nic

/** Gotowy rysunek albo wymyślony, po zapisie. */
const rysunek = (id) => KOLOROWANKI.find((x) => x.id === id) || zloz(id) || KOLOROWANKI[0];
const oczko = ([x, y, r], bl) => [svg('circle', { cx: x, cy: y, r, fill: TUSZ }), ...(r > bl ? [svg('circle', { cx: x - r * .3, cy: y - r * .35, r: r * .34, fill: '#ffffff' })] : [])];
/** Kafelek do wybierania: „kot”, „w kosmosie”, „korona”. Miniatury powstają raz, bo po „Inne” wracają te same. */
const kafelki = new Map(), PODPIS = { kto: (id) => KTO[id][0], gdzie: (id) => GDZIE[id][0], nasobie: (id) => NA_SOBIE[id][1] };
function kafelek(rodzaj, id) {
  const klucz = rodzaj + ':' + id; if (!kafelki.has(klucz)) { const o = miniatura(rodzaj, id), s = svg('svg', { viewBox: o.ramka, 'aria-hidden': 'true' }), kr = { stroke: TUSZ, 'stroke-width': o.gr, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }; s.append(...o.p.map((d) => svg('path', { d, fill: '#ffffff', ...kr })), ...o.k.flatMap((d) => (d.o ? oczko(d.o, o.bl) : [svg('path', { d, fill: 'none', ...kr })]))); kafelki.set(klucz, s); } return kafelki.get(klucz);
}

export class Kolorowanka {
  /** farba(kolor): dziecko wzięło farbę. pole(): pomalowało pole. wybor(rodzaj, id): dotknęło obrazka przy wymyślaniu. */
  constructor({ farba = () => {}, pole = () => {}, wybor = () => {} } = {}) {
    this.wybor = wybor; this.wybierak = document.createElement('div'); this.wybierak.className = 'wybierak'; this.wybierak.setAttribute('role', 'group'); this.farba = farba; this.pole = pole; this.kolor = 'czerwony'; this.e = document.createElement('div'); this.e.className = 'malowanie'; this.plansza = svg('svg', { viewBox: '0 0 200 200', role: 'img' }); this.farby = document.createElement('div'); this.farby.className = 'farby'; this.e.append(this.plansza, this.farby);
    for (const [id, [barwa, nazwa]] of Object.entries(FARBY)) { const b = document.createElement('button'); b.type = 'button'; b.dataset.f = id; b.setAttribute('aria-label', nazwa); b.style.setProperty('--farba', barwa); b.addEventListener('click', () => { this.#wybierz(id); this.farba(id); }); this.farby.append(b); }
    this.plansza.addEventListener('pointerdown', (e) => { const p = e.target.closest?.('[data-i]'); if (p) this.#maluj(p, e); }); this.#wybierz(this.kolor);
  }
  #wybierz(id) { this.kolor = id; for (const b of this.farby.children) b.setAttribute('aria-pressed', b.dataset.f === id); }
  pokaz(e, { spokoj = false } = {}) {
    this.spokoj = spokoj; this.lista = e.wybierak ? e.lista : null; if (this.id === e.id) return; this.id = e.id; if (e.wybierak) return this.#kafle(e); if (!this.plansza.isConnected || this.wybierak.parentNode) { this.e.classList.remove('wybiera'); this.e.replaceChildren(this.plansza, this.farby); } const o = rysunek(e.id), k = pomalowane.get(o.id) || []; pomalowane.set(o.id, k); this.k = k; this.plansza.setAttribute('aria-label', 'Kolorowanka: ' + o.n);
    const gr = o.gr || (o.p.length > 40 ? 1.7 : 3), wTle = gr * .7, tlo = o.tlo || 0, tk = o.tk || 0, kreska = { fill: 'none', stroke: TUSZ, 'stroke-width': gr, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
    this.plansza.replaceChildren(...o.p.map((d, i) => { const g = svg('g', { 'data-i': i }); g.append(svg('path', { d, fill: k[i] ? FARBY[k[i]][0] : '#ffffff', stroke: TUSZ, 'stroke-width': i < tlo ? wTle : gr, 'stroke-linejoin': 'round' })); return g; }),
      ...o.k.flatMap((d, i) => (d.o ? oczko(d.o, o.bl || 4) : [svg('path', { d, ...kreska, 'stroke-width': i < tk ? wTle : gr })])));
    for (const x of [...this.plansza.children].slice(o.p.length)) x.setAttribute('pointer-events', 'none');
  }
  /** Obrazki do wybierania zamiast kartki i farb. */
  #kafle(e) {
    this.wybierak.setAttribute('aria-label', e.opis || 'Wybierz obrazek'); this.wybierak.replaceChildren(...e.lista.map((id) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.w = id; b.setAttribute('aria-label', PODPIS[e.wybierak](id)); b.append(kafelek(e.wybierak, id)); b.addEventListener('click', () => { for (const x of this.wybierak.children) x.setAttribute('aria-pressed', x === b); this.wybor(e.wybierak, id); }); return b; })); this.e.classList.remove('obok'); this.e.classList.add('wybiera'); this.e.replaceChildren(this.wybierak);
  }
  /** Farba rozlewa się od miejsca, którego dotknęło dziecko. */
  #maluj(g, e) {
    const i = +g.dataset.i, p = g.firstChild, barwa = FARBY[this.kolor][0]; if (this.k[i] === this.kolor || (!this.k[i] && this.kolor === 'bialy')) return; this.k[i] = this.kolor; this.pole(); g.querySelectorAll('.plama, clipPath').forEach((x) => x.remove()); if (this.spokoj) return p.setAttribute('fill', barwa);
    const r = this.plansza.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 200, y = (e.clientY - r.top) / r.height * 200, b = p.getBBox(), R = Math.hypot(Math.max(x - b.x, b.x + b.width - x), Math.max(y - b.y, b.y + b.height - y)) + 2, id = 'plama' + i, kolo = svg('circle', { cx: x, cy: y, r: 0 }), cl = svg('clipPath', { id }), pl = svg('path', { d: p.getAttribute('d'), fill: barwa, stroke: TUSZ, 'stroke-width': p.getAttribute('stroke-width'), 'stroke-linejoin': 'round', 'clip-path': `url(#${id})`, class: 'plama' });
    cl.append(kolo); g.append(cl, pl); const od = performance.now(), krok = (t) => { if (!pl.isConnected) return; const u = Math.min(1, Math.max(0, (t - od) / 320)); kolo.setAttribute('r', R * (1 - (1 - u) ** 2)); if (u < 1) requestAnimationFrame(krok); else { p.setAttribute('fill', barwa); cl.remove(); pl.remove(); } }; requestAnimationFrame(krok);
  }
  /** Farby pod obrazkiem albo obok niego, jak wyjdzie większy obrazek przy farbach, w które trafi mały palec. Zwraca, ile to zajmie. */
  rozmiar(szer, wys) {
    if (this.lista) { const n = this.lista.length, m = 8; let naj = [0, 1]; for (let kol = 1; kol <= n; kol++) { const w = Math.ceil(n / kol), b = Math.floor(Math.min((szer - m * (kol - 1)) / kol, (wys - m * (w - 1)) / w, 132)); if (b > naj[0]) naj = [b, kol]; } const [b, kol] = naj, w = Math.ceil(n / kol); this.wybierak.style.setProperty('--kaf', Math.max(b, 30) + 'px'); this.wybierak.style.setProperty('--kol', kol); return [kol * b + m * (kol - 1), w * b + m * (w - 1)]; }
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
/** Dwie próbki i zamówienie. Brakującej farby nie zdradza też opis obrazka. */
export class Farby {
  constructor() { this.e = document.createElement('div'); this.e.className = 'dwie-farby'; }
  pokaz(e, { spokoj = false } = {}) {
    const { a, b, w, motyw, brak } = e;
    const lewa = brak === 'lewa' ? null : a, prawa = brak === 'prawa' ? null : b;
    const cel = w || (brak === 'wynik' ? null : e.zamowienie);
    const barwa = x => x ? FARBY[x][0] : '#fffaf3';
    const nazwa = x => x ? FARBY[x][1] : 'znak zapytania';
    const nazwy = { auto: 'Auto', latawiec: 'Latawiec', lodka: 'Żaglówka' };
    const opis = [nazwa(lewa), 'plus', nazwa(prawa), 'daje', nazwa(cel)].join(' ');
    const s = svg('svg', { viewBox: '0 0 240 120', role: 'img', 'aria-label': nazwy[motyw] + '. ' + opis });
    const linia = { stroke: '#543753', 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
    const kreska = (d, fill = 'none') => svg('path', { ...linia, d, fill });
    const pytajnik = (x, y) => {
      const t = svg('text', { x, y, 'text-anchor': 'middle', 'font-size': 32, 'font-weight': 800, fill: '#543753' });
      t.textContent = '?'; s.append(t);
    };
    s.append(svg('rect', { x: 1, y: 1, width: 238, height: 118, rx: 24, fill: '#fbefd9' }));
    for (const [x, id] of [[34, lewa], [109, prawa]]) {
      s.append(svg('ellipse', { ...linia, cx: x, cy: 61, rx: 25, ry: 28, fill: barwa(id) }));
      if (id) s.append(svg('path', { d: 'M' + (x - 15) + ' 54q2 -9 12 -12', stroke: '#ffffffa8', 'stroke-width': 5, 'stroke-linecap': 'round', fill: 'none' }));
      else pytajnik(x, 71);
    }
    s.append(kreska('M63 61h17m-8.5 -8.5v17 M141 56h12m-12 9h12'));
    const kolor = barwa(cel);
    if (motyw === 'auto') {
      s.append(kreska('M161 72v-9q0 -8 10 -9l7 -17q2 -5 9 -5h14q7 0 10 5l8 17q12 2 12 11v13h-70Z', kolor));
      if (cel) s.append(kreska('M179 54l6 -14h16l8 14Z', '#cbf2ff'));
      for (const cx of [176, 217]) s.append(svg('circle', { cx, cy: 80, r: 9, fill: '#543753' }), svg('circle', { cx, cy: 80, r: 4, fill: '#fff' }));
    } else if (motyw === 'lodka') {
      s.append(kreska('M161 78h72l-12 16h-46Z', '#f79870'), kreska('M163 99q8 6 16 0t16 0t16 0t16 0'),
        kreska('M196 15L164 73H228Z', kolor));
    } else {
      s.append(kreska('M196 82q24 12 13 22q-5 5 -19 0'), kreska('M196 13l34 26 -34 48 -34 -48Z', kolor),
        kreska('M196 86l-10 7v-14Z M196 86l10 7v-14Z', '#f78485'));
    }
    if (!cel) pytajnik(196, 66);
    this.e.replaceChildren(s);
    if (w && !spokoj) s.animate?.([{ transform: 'scale(.94)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'ease-out' });
  }
  rozmiar(szer, wys) { const w = Math.floor(Math.min(szer, wys * 2, 380)); this.e.style.width = w + 'px'; this.e.style.height = w / 2 + 'px'; return [w, Math.ceil(w / 2)]; }
}
