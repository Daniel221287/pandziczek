// „Pandziczek tłumaczy” na ekranie: prawdziwy, mówiący Pandziczek siada za stołem, a na stole leży to, o czym mówi. Dziecko przesuwa rzeczy dotknięciem.
// Co wolno ruszyć i co z tego wyjdzie, wie wspolne/stol.js, a co powiedzieć, wspolne/tlumaczy.js. Tu jest tylko pokazywanie i dotykanie. Wygląd: lekcja.css.
// Nic nie jest na czas i nie ma punktów. Krzyżyk działa zawsze.
import { adresObrazka, wczytajObrazki } from './obrazki3d.js';
import { ruch, spelnia } from './wspolne/stol.js';

const zrob = (co, wl = {}, ...d) => { const e = Object.assign(document.createElement(co), wl); e.append(...d); return e; }, nazwij = (e, t) => { e.setAttribute('aria-label', t); return e; }, czekaj = (ms) => new Promise((r) => { setTimeout(r, ms); });
export function gotowa() {
  const l = zrob('link', { rel: 'stylesheet', href: new URL('lekcja.css', import.meta.url).href }), styl = new Promise((ok) => { l.onload = l.onerror = ok; }); document.head.append(l);
  return Promise.all([styl, Promise.race([czekaj(1500), wczytajObrazki()])]);
}

/** Najlepsze ustawienie n rzeczy w prostokącie: jak największe, w równych rzędach, każdy rząd pośrodku. */
function siatka(n, x, y, w, h, naj = 96) {
  let kol = 1, d = 0; for (let k = 1; k <= Math.max(1, n); k++) { const q = Math.min(w / k, h / Math.ceil(n / k), naj); if (q > d + .01) { d = q; kol = k; } }
  const rz = Math.ceil(n / kol); return { d, p: Array.from({ length: n }, (_, i) => { const r = Math.floor(i / kol), wR = r === rz - 1 ? n - r * kol : kol; return [x + w / 2 + ((i % kol) - (wR - 1) / 2) * d, y + h / 2 + (r - (rz - 1) / 2) * d]; }) };
}
const luk = (cx, cy, r, a) => `${(cx + r * Math.sin(a)).toFixed(1)} ${(cy - r * Math.cos(a)).toFixed(1)}`, WAGONY = ['#e4572e', '#2e86ab', '#3a9d5d', '#8a5cc2', '#e08a1e', '#d1497b'], svg = (W, H, t) => `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">${t}</svg>`;
const ODWROTNY = { p: ['z', 'w'], z: ['p'], w: ['p'], '+': ['-'], '-': ['+'], L: ['P'], P: ['L'], '+m': ['-m'], '-m': ['+m'], '+h': ['-h'], '-h': ['+h'] };

/** Rodzaje stołów na ekranie. grupy: ile rzeczy gdzie leży. tlo: nieruchome części. ustaw: miejsca rzeczy i ruchome części. */
const WIDOK = {
  miska: {
    grupy: (s) => ({ luz: s.n - s.w, w: s.w }), znak: (s) => s.z,
    pola(W, H) { const bok = W > H * 1.25; return bok ? { luz: [8, 8, W * .46 - 8, H - 16], m: [W * .73, H * .5, Math.min(W * .25, H * .46)] } : { luz: [8, 6, W - 16, H * .43 - 8], m: [W * .5, H * .725, Math.min(W * .47, H * .262)] }; },
    tlo(s, W, H) { const [x, y, r] = this.pola(W, H).m, rx = Math.min(W > H * 1.25 ? r : W * .47, r * 1.5); return svg(W, H, `<ellipse cx="${x}" cy="${y + r * .12}" rx="${rx}" ry="${r}" fill="rgba(20,20,30,.28)"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${r}" fill="#fff7e8"/><ellipse cx="${x}" cy="${y}" rx="${rx - 5}" ry="${r - 5}" fill="none" stroke="#e5573f" stroke-width="4"/><ellipse cx="${x}" cy="${y + 3}" rx="${rx * .88}" ry="${r * .86}" fill="#e9d6b6"/><ellipse cx="${x}" cy="${y + r * .1}" rx="${rx * .83}" ry="${r * .76}" fill="#f7ead2"/>`); },
    miejsca(s, W, H) { const p = this.pola(W, H), [x, y, r] = p.m, rx = Math.min(W > H * 1.25 ? r : W * .47, r * 1.5), ile = Math.max(s.n, 4), d = Math.min(siatka(ile, 0, 0, rx * 1.42, r * 1.24).d, siatka(ile, ...p.luz).d, 92); return { luz: siatka(s.n - s.w, ...p.luz, Math.min(92, d * 1.25)), w: siatka(s.w, x - rx * .72, y - r * .6, rx * 1.44, r * 1.24, d) }; },
    ruch: (g) => (g === 'luz' ? 'p' : 'z'), liczba: (s) => s.w,
  },
  ramki: {
    grupy: (s) => ({ a: s.a, b: s.b }), znak: (s) => s.z,
    pola(W, H) { const wBok = Math.min((W - 52) / 10.2, (H - 24) / 2.1), wDol = Math.min((W - 24) / 5.1, (H - 48) / 4.1), bok = wBok > wDol, c = Math.min(Math.max(wBok, wDol), 104), w = c * 5, h = c * 2; return { c, a: bok ? [(W - 2 * w - 24) / 2, (H - h) / 2] : [(W - w) / 2, (H - 2 * h - 24) / 2], b: bok ? [(W + 24) / 2, (H - h) / 2] : [(W - w) / 2, (H + 24) / 2] }; },
    tlo(s, W, H) { const p = this.pola(W, H), c = p.c; return svg(W, H, ['a', 'b'].map((k) => { const [x, y] = p[k]; return `<rect x="${x - 6}" y="${y - 2}" width="${c * 5 + 12}" height="${c * 2 + 12}" rx="${c * .2}" fill="rgba(20,20,30,.26)"/><rect x="${x - 6}" y="${y - 6}" width="${c * 5 + 12}" height="${c * 2 + 12}" rx="${c * .2}" fill="#b9793c"/>` + Array.from({ length: 10 }, (_, i) => `<rect class="${k === 'a' ? 'le-pole' : ''}" x="${x + (i % 5) * c + 2}" y="${y + Math.floor(i / 5) * c + 2}" width="${c - 4}" height="${c - 4}" rx="${c * .13}" fill="${k === 'a' ? '#fff4dd' : '#f0ddbb'}"/>`).join(''); }).join('')); },
    miejsca(s, W, H) { const p = this.pola(W, H), m = (k, n) => ({ d: p.c * .9, p: Array.from({ length: n }, (_, i) => [p[k][0] + (i % 5 + .5) * p.c, p[k][1] + (Math.floor(i / 5) + .5) * p.c]) }); return { a: m('a', s.a), b: m('b', s.b) }; },
    ustaw(s, t) { t.querySelectorAll('.le-pole').forEach((e, i) => e.classList.toggle('le-brak', !!s.brak && i >= s.a)); }, ruch: (g) => (g === 'b' ? 'p' : 'w'),
  },
  rzedy: {
    znak: (s) => s.z,
    pola(s, W, H, L) { const w = Math.max(s.w, s.naj || 0), dol = L.cel ? 74 : 0, bok = L.suma ? 54 : 0, c = Math.min((W - 24 - bok) / s.k, (H - 24 - dol) / w, 92); return { c, w, x: (W - c * s.k - bok) / 2, y: (H - dol - c * w) / 2 }; },
    tlo(s, W, H, L) { const p = this.pola(s, W, H, L); return svg(W, H, `<rect x="${p.x - 9}" y="${p.y - 5}" width="${p.c * s.k + 18}" height="${p.c * p.w + 18}" rx="16" fill="rgba(20,20,30,.26)"/><rect x="${p.x - 9}" y="${p.y - 9}" width="${p.c * s.k + 18}" height="${p.c * p.w + 18}" rx="16" fill="#b9793c"/><rect x="${p.x - 3}" y="${p.y - 3}" width="${p.c * s.k + 6}" height="${p.c * p.w + 6}" rx="11" fill="#fff4dd"/>` + Array.from({ length: p.w - 1 }, (_, i) => `<line x1="${p.x + 4}" x2="${p.x + p.c * s.k - 4}" y1="${p.y + (i + 1) * p.c}" y2="${p.y + (i + 1) * p.c}" stroke="#e6cfa5" stroke-width="2"/>`).join('') + (L.suma ? Array.from({ length: s.w }, (_, i) => `<text class="le-suma" x="${p.x + p.c * s.k + 20}" y="${p.y + (i + .5) * p.c}" dominant-baseline="central" font-size="${Math.min(30, p.c * .72)}"${i === s.w - 1 ? ' data-ost' : ''}>${(i + 1) * s.k}</text>`).join('') : '')); },
    /** Po obróceniu tacki każda rzecz jedzie na swoje nowe miejsce: rząd staje się kolumną. */
    same(s, W, H, L) { const p = this.pola(s, W, H, L), l = []; for (let r = 0; r < s.w; r++) for (let c = 0; c < s.k; c++) l.push({ id: s.obr ? c * s.w + r : r * s.k + c, x: p.x + (c + .5) * p.c, y: p.y + (r + .5) * p.c, d: p.c * .9 }); return l; },
    guziki: (s, L) => !L.cel ? [] : [['-', '−', 'Zabierz rząd', s.w > 0], ['+', '+', 'Dołóż rząd', s.w < (s.naj || 10)]],
  },
  talerze: {
    grupy: (s) => ({ k: s.kupka, ...Object.fromEntries(s.t.map((x, i) => ['t' + i, x])) }), znak: (s) => s.z,
    pola(s, W, H) { const bok = W > H * 1.3, k = bok ? [6, 10, W * .3, H - 20] : [8, 4, W - 16, H * .3], n = s.t.length, t = bok ? siatka(n, W * .32, 4, W * .67, H - 8, 230) : siatka(n, 4, H * .33, W - 8, H * .66, 230); return { k, t }; },
    tlo(s, W, H) { const { t } = this.pola(s, W, H), r = t.d * .47; return svg(W, H, t.p.map(([x, y], i) => `<g data-r="${i}" role="button" tabindex="0" aria-label="Talerz ${i + 1}" class="le-talerz"><circle cx="${x}" cy="${y + 5}" r="${r}" fill="rgba(20,20,30,.25)"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fffdf8"/><circle cx="${x}" cy="${y}" r="${r * .94}" fill="none" stroke="#5aa6d8" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r * .74}" fill="#f1ece1"/></g>`).join('')); },
    miejsca(s, W, H) { const p = this.pola(s, W, H), r = p.t.d * .47, naj = Math.min(84, siatka(Math.max(4, ...s.t), 0, 0, r * 1.25, r * 1.25).d); return { k: siatka(s.kupka, ...p.k, 72), ...Object.fromEntries(s.t.map((n, i) => ['t' + i, siatka(n, p.t.p[i][0] - r * .62, p.t.p[i][1] - r * .62, r * 1.24, r * 1.24, naj)])) }; },
    ruch: (g, s) => (g === 'k' ? null : s.kupka ? g.slice(1) : 'c' + g.slice(1)),                      // dopóki coś leży na kupce, dotknięcie talerza zawsze dokłada
  },
  waga: {
    grupy: (s) => ({ l: s.l, p: s.p }), znak: () => null,
    pola(s, W, H) { const L = Math.min(W * .27, H * .62), kat = Math.max(-1, Math.min(1, (s.x + s.l - s.p) / 4)) * .2, cx = W / 2, cy = Math.max(26, H * .13), sz = Math.min(L * 1.62, W * .46), hak = Math.min(Math.max(H * .55, 120), H - cy - L * .2 - 34), c = Math.min(sz / 4.3, Math.max(H * .105, 24), 44), pan = (z) => [cx + z * L * Math.cos(kat), cy - z * L * Math.sin(kat) + hak]; return { L, kat, cx, cy, sz, hak, c, l: pan(-1), p: pan(1) }; },
    tlo(s, W, H) { const q = this.pola(s, W, H), sz = q.sz, w = (k) => `<g class="le-szala" data-k="${k}"><path d="M0 ${-q.hak} L${-sz * .46} 0 M0 ${-q.hak} L${sz * .46} 0" stroke="#fff4dd" stroke-width="3" fill="none"/><path d="M${-sz / 2} 0 H${sz / 2} Q${sz * .42} ${sz * .17} 0 ${sz * .17} Q${-sz * .42} ${sz * .17} ${-sz / 2} 0Z" fill="#e8b04a"/><path d="M${-sz / 2} 0 H${sz / 2}" stroke="#ffe3a1" stroke-width="5" stroke-linecap="round"/></g>`; return svg(W, H, `<path d="M${q.cx - 9} ${q.cy} h18 l5 ${H - q.cy - 22} h-28z" fill="#b9793c"/><rect x="${q.cx - Math.min(80, W * .2)}" y="${H - 26}" width="${Math.min(160, W * .4)}" height="18" rx="9" fill="#a0632b"/><g class="le-belka"><rect x="${q.cx - q.L - 8}" y="${q.cy - 7}" width="${q.L * 2 + 16}" height="14" rx="7" fill="#d9913f"/></g><circle cx="${q.cx}" cy="${q.cy}" r="13" fill="#ffe3a1" stroke="#a0632b" stroke-width="4"/>${w('l')}${w('p')}`) + '<div class="le-iks"><b>x</b></div>'; },
    miejsca(s, W, H) { const q = this.pola(s, W, H), c = q.c, wR = Math.max(2, Math.floor(q.sz * .92 / c)), stos = ([x, y], n, dx, szer) => ({ d: c * .94, p: Array.from({ length: n }, (_, i) => { const r = Math.floor(i / szer), ile = Math.min(szer, n - r * szer); return [x + dx + ((i % szer) - (ile - 1) / 2) * c, y - 3 - (r + .5) * c]; }) }); const wL = Math.max(2, Math.floor(q.sz * .5 / c - .1)); return { l: stos(q.l, s.l, c * (.12 + Math.min(s.l, wL) / 2), wL), p: stos(q.p, s.p, 0, wR) }; },
    ustaw(s, t, W, H) { const q = this.pola(s, W, H); t.querySelector('.le-belka').style.cssText = `transform-origin:${q.cx}px ${q.cy}px;transform:rotate(${-q.kat}rad)`; for (const g of t.querySelectorAll('.le-szala')) { const [x, y] = q[g.dataset.k]; g.style.transform = `translate(${x}px, ${y}px)`; } const i = t.querySelector('.le-iks'), b = q.c * 2; i.style.cssText = `width:${b}px;height:${b}px;font-size:${b * .62}px;transform:translate(${q.l[0] - (s.l ? b * .98 : b / 2)}px, ${q.l[1] - b - 3}px)`; },
    ruch: (g) => g, klasa: 'le-klocek',
  },
  czesci: {
    tlo(s, W, H, L) {
      const zap = s.zapis || L.zapis, n = s.l.length, bok = !!s.kolo && W > H * 1.1, uw = zap ? 74 : 0, pis = Math.min(42, (s.kolo && bok ? H : H / n) * .29);
      return svg(W, H, s.l.map((x, i) => {
        const cz = (j) => `data-r="${i}.${j}" class="le-czesc${x.c.includes(j) ? ' le-jest' : ''}"${L.rusza && !x.stoi ? ` role="button" tabindex="0" aria-pressed="${x.c.includes(j)}" aria-label="Część ${j + 1} z ${x.n}"` : ''}`; let t, zx, zy;
        if (s.kolo) {
          const w = bok ? W / n : W, h = bok ? H : H / n, r = Math.min((w - uw) / 2 - 10, h / 2 - 12, 190), cx = (bok ? i * w : 0) + (w - uw) / 2, cy = (bok ? 0 : i * h) + h / 2; zx = cx + r + 40; zy = cy;
          t = `<circle cx="${cx}" cy="${cy + 6}" r="${r + 6}" fill="rgba(20,20,30,.25)"/><circle cx="${cx}" cy="${cy}" r="${r + 6}" fill="#fffdf8"/>` + Array.from({ length: x.n }, (_, j) => { const a = j / x.n * 2 * Math.PI, b = (j + 1) / x.n * 2 * Math.PI, sr = (a + b) / 2, sz = x.n === 1 ? 0 : 3, dx = Math.sin(sr) * sz, dy = -Math.cos(sr) * sz, ksz = (q) => (x.n === 1 ? `<circle cx="${cx}" cy="${cy}" r="${q}"` : `<path d="M${cx} ${cy} L${luk(cx, cy, q, a)} A${q} ${q} 0 ${x.n === 1 ? 1 : 0} 1 ${luk(cx, cy, q, b)}Z"`), pep = x.n === 1 ? [[.5, .6], [.5, 2.1], [.55, 3.6], [.5, 5.2], [.05, 0]] : [[.66, sr - Math.PI / x.n * .42], [.66, sr + Math.PI / x.n * .42], [.36, sr]].slice(x.n > 6 ? 2 : 0); return `<g ${cz(j)} transform="translate(${dx.toFixed(1)} ${dy.toFixed(1)})">${ksz(r)} class="le-skorka"/>${ksz(r * .87)} class="le-ser"/>${pep.map(([o, k]) => `<circle class="le-pep" cx="${(cx + Math.sin(k) * r * o).toFixed(1)}" cy="${(cy - Math.cos(k) * r * o).toFixed(1)}" r="${(r * (x.n > 6 ? .1 : .085)).toFixed(1)}"/>`).join('')}</g>`; }).join('');
        } else {
          const h = Math.min(H / n - 18, 150), w = Math.min(W - uw - 14, 620), x0 = (W - uw - w) / 2, y0 = H / n * i + (H / n - h) / 2, c = w / x.n; zx = x0 + w + 42; zy = y0 + h / 2;
          t = `<rect x="${x0 - 5}" y="${y0 - 1}" width="${w + 10}" height="${h + 10}" rx="12" fill="rgba(20,20,30,.25)"/><rect x="${x0 - 5}" y="${y0 - 5}" width="${w + 10}" height="${h + 10}" rx="12" fill="#f3dfc0"/>` + Array.from({ length: x.n }, (_, j) => `<g ${cz(j)}><rect class="le-kostka" x="${x0 + j * c + 1.5}" y="${y0 + 1.5}" width="${c - 3}" height="${h - 3}" rx="7"/><rect class="le-wklesla" x="${x0 + j * c + c * .16}" y="${y0 + h * .14}" width="${c * .68}" height="${h * .72}" rx="5"/></g>`).join('');
        }
        return t + (zap ? `<g class="le-ulamek" transform="translate(${zx} ${zy})" font-size="${pis}"><text y="${-pis * .57}">${x.c.length}</text><line x1="${-pis * .5}" x2="${pis * .5}" y1="0" y2="0"/><text y="${pis * .62}">${x.n}</text></g>` : '');
      }).join(''));
    }, odNowa: true,
  },
  zegar: {
    pola: (W, H, s, L) => { const dol = s.ustaw && L.rusza ? 78 : 0, kraj = s.swiec === 'm' ? 38 : 22, r = Math.min(W / 2 - kraj, (H - dol) / 2 - kraj, 230); return { r, cx: W / 2, cy: (H - dol) / 2 }; },
    tlo(s, W, H, L) { const { r, cx, cy } = this.pola(W, H, s, L), w = (k, o) => luk(cx, cy, r * o, k * Math.PI / 6).split(' '); return svg(W, H, `<circle cx="${cx}" cy="${cy + 7}" r="${r + 10}" fill="rgba(20,20,30,.28)"/><circle cx="${cx}" cy="${cy}" r="${r + 10}" fill="#d9913f"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#fffdf8"/>` + Array.from({ length: 12 }, (_, i) => { const k = i + 1, [x, y] = w(k, .79), [a, b] = w(k, .985), [c, d] = w(k, .92), [e, f] = [cx + (r + 21) * Math.sin(k * Math.PI / 6), cy - (r + 21) * Math.cos(k * Math.PI / 6)]; return `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#3a2a20" stroke-width="3" stroke-linecap="round"/><text class="le-godz" x="${x}" y="${y}" font-size="${r * .2}">${k}</text><text class="le-min" x="${e.toFixed(1)}" y="${f.toFixed(1)}">${k * 5 % 60 || '00'}</text>`; }).join('') + `<g class="le-wsk le-wm"><line x1="${cx}" y1="${cy + r * .1}" x2="${cx}" y2="${cy - r * .66}" stroke="#2468b4" stroke-width="${Math.max(6, r * .05)}" stroke-linecap="round"/></g><g class="le-wsk le-wh"><line x1="${cx}" y1="${cy + r * .08}" x2="${cx}" y2="${cy - r * .43}" stroke="#d8402f" stroke-width="${Math.max(9, r * .085)}" stroke-linecap="round"/></g><circle cx="${cx}" cy="${cy}" r="${r * .065}" fill="#3a2a20"/>`); },
    ustaw(s, t, W, H, L) { const { cx, cy } = this.pola(W, H, s, L), min = (s.h % 12) * 60 + s.m, stare = L.minuty ?? min; let d = (min - stare % 720 + 1080) % 720 - 360; if (d <= -360) d += 720; L.minuty = stare + d; const u = (k, a) => { t.querySelector(k).style.cssText = `transform-origin:${cx}px ${cy}px;transform:rotate(${a}deg)`; }; u('.le-wm', L.minuty * 6); u('.le-wh', L.minuty / 2); t.firstChild.classList.toggle('le-sw-h', s.swiec === 'h'); t.firstChild.classList.toggle('le-sw-m', s.swiec === 'm'); },
    guziki: (s) => (s.ustaw ? [['-h', '⬅️', 'Godzina wstecz', true, 'h'], ['+h', '➡️', 'Godzina do przodu', true, 'h'], ['-m', '⬅️', 'Pięć minut wstecz', true, 'm'], ['+m', '➡️', 'Pięć minut do przodu', true, 'm']] : []),
  },
  os: {
    pola: (s, W, H, L) => { const n = s.do - s.od, k = Math.min((W - 44) / n, 64), dol = L.rusza ? 78 : 0; return { k, x0: (W - k * n) / 2, y: (H - dol) * .72, dol }; },
    tlo(s, W, H, L) { const p = this.pola(s, W, H, L), n = s.do - s.od, X = (i) => p.x0 + (i - s.od) * p.k, zero = X(0); return svg(W, H, `<rect x="${p.x0 - 16}" y="${p.y - 8}" width="${zero - p.x0 + 16}" height="16" rx="8" fill="#7cc4f0"/><rect x="${zero}" y="${p.y - 8}" width="${p.x0 + n * p.k - zero + 16}" height="16" rx="8" fill="#ff9d6b"/>` + Array.from({ length: n + 1 }, (_, i) => { const v = s.od + i; return `<line x1="${X(v)}" x2="${X(v)}" y1="${p.y - 12}" y2="${p.y + 12}" stroke="#fffdf8" stroke-width="${v ? 3 : 6}" stroke-linecap="round"/>` + (p.k >= 27 || v % 2 === 0 ? `<text class="le-os" x="${X(v) - (v < 0 ? 3 : 0)}" y="${p.y + 34}" font-size="${v ? 18 : 24}">${v < 0 ? '−' + -v : v}</text>` : ''); }).join('') + '<path class="le-skoki" fill="none"/>') + '<div class="le-pionek"></div><b class="le-tu"></b>'; },
    ustaw(s, t, W, H, L) { const p = this.pola(s, W, H, L), X = (i) => p.x0 + (i - s.od) * p.k, wys = Math.min(p.y * .78, 150), e = t.querySelector('.le-pionek'), tu = t.querySelector('.le-tu'), skad = s.skad ?? s.x, z = Math.sign(s.x - skad); let d = ''; for (let i = skad; i !== s.x; i += z) d += `M${X(i)} ${p.y - 12} Q${X(i + z / 2)} ${p.y - 14 - Math.min(p.k * 1.1, 44)} ${X(i + z)} ${p.y - 12} `; t.querySelector('.le-skoki').setAttribute('d', d); e.style.cssText = `width:${wys * .7226}px;height:${wys}px;transform:translate(${X(s.x) - wys * .361}px, ${p.y - wys * .97}px)`; tu.textContent = s.x < 0 ? '−' + -s.x : s.x; tu.style.transform = `translate(${Math.max(26, Math.min(W - 26, X(s.x)))}px, ${p.y + 22}px) translateX(-50%)`; },
    guziki: (s) => [['L', '⬅️', 'Skok w lewo', s.x > s.od], ['P', '➡️', 'Skok w prawo', s.x < s.do]],
  },
  pociag: {
    pola: (s, W, H) => { const n = s.w.length, u = Math.min((W - 8) / (n * 1.08 + 1.5), H * .36, 150); return { u, x0: (W - u * (n + 1.25)) / 2, y: s.z || H > 230 ? H * .66 : H * .52 }; },
    tlo(s, W, H) { const { u, x0, y } = this.pola(s, W, H), a = adresObrazka('🚂'); return svg(W, H, `<rect x="4" y="${y + u * .56}" width="${W - 8}" height="5" rx="2.5" fill="#fff4dd" opacity=".85"/>` + Array.from({ length: Math.ceil(W / 26) }, (_, i) => `<rect x="${i * 26 + 5}" y="${y + u * .56 + 5}" width="12" height="7" rx="2" fill="#a0632b"/>`).join('')) + `<img class="le-loko" alt="" src="${a || ''}">` + s.w.map((l, i) => `<button type="button" class="le-wagon" data-r="z"><b></b></button>`).join('') + '<img class="le-ladunek" alt="" hidden>'; },
    ustaw(s, t, W, H, L) {
      const { u, x0, y } = this.pola(s, W, H), razem = s.ok === s.w.length, luz = razem ? 0 : u * .2, l = t.querySelector('.le-loko'); l.style.cssText = `width:${u * 1.3}px;height:${u * 1.3}px;transform:translate(${x0 - u * .12 - luz}px, ${y - u * .66}px)`;
      t.querySelectorAll('.le-wagon').forEach((e, i) => { const on = i < s.ok, b = e.firstChild; b.textContent = s.w[i] === '_' ? '?' : s.w[i]; e.style.cssText = `width:${u * .96}px;height:${u}px;font-size:${u * .66}px;background-color:${WAGONY[i % WAGONY.length]};transform:translate(${x0 + u * 1.24 + i * u - luz + (on ? 0 : luz * 1.6)}px, ${y - u * .5 - (on ? 0 : u * .12)}px)`; e.classList.toggle('le-swieci', i === s.swiec); e.classList.toggle('le-luzem', !on); e.disabled = !(L.rusza && i === s.ok); nazwij(e, on ? s.w[i] : `Dołącz wagon ${s.w[i]}`); });
      const o = t.querySelector('.le-ladunek'), a = razem && s.z && adresObrazka(s.z), b = Math.min(y - u * .7, W * .42, 170); o.hidden = !a; if (a) { o.src = a; o.style.cssText = `width:${b}px;height:${b}px;left:${(W - b) / 2}px;top:${Math.max(0, (y - u * .62 - b) / 2)}px`; }
    },
  },
};

export class Lekcja {
  constructor({ zdarzenie, cicho = () => {}, dzwiek = {}, mow = () => {}, ulozono = () => {} }) {
    Object.assign(this, { zdarzenie, cicho, dzwiek, ulozono, otwarta: false, biegnie: false, nry: 0, rzeczy: new Map() });
    const guzik = (klasa, opis, klik) => { const b = nazwij(zrob('button', { type: 'button', className: klasa }), opis); b.addEventListener('click', klik); return b; };
    this.tekst = zrob('p', { className: 'le-tekst' }); this.tlum = zrob('p', { className: 'le-tlum', lang: 'de', hidden: true }); this.dymek = zrob('div', { className: 'le-dymek', hidden: true }, this.tekst, this.tlum);
    this.x = guzik('le-x', 'Zakończ lekcję', () => this.#koniec()); this.mow = guzik('le-mow', 'Mów do Pandziczka', mow); this.mow.append(zrob('span', { className: 'ik' })); this.mow.hidden = true;
    this.tlo = zrob('div', { className: 'le-tlo' }); this.warstwa = zrob('div', { className: 'le-rzeczy' }); this.guziki = zrob('div', { className: 'le-guziki' }); this.liczba = zrob('b', { className: 'le-liczba' }); this.liczba.setAttribute('aria-hidden', 'true');
    this.mata = zrob('div', { className: 'le-mata' }, this.tlo, this.warstwa, this.liczba, this.guziki); this.etapy = zrob('div', { className: 'le-etapy' }, ...[0, 1, 2, 3].map(() => zrob('i'))); this.etapy.setAttribute('aria-hidden', 'true');
    this.wybory = nazwij(zrob('div', { className: 'le-wybory' }), 'Odpowiedzi do wyboru'); this.wybory.setAttribute('role', 'group'); this.stol = zrob('div', { className: 'le-stol' }, this.etapy, this.mata, this.wybory);
    this.opis = zrob('p', { id: 'le-opis', className: 'ukryte' }); this.mowione = zrob('p', { className: 'ukryte' }); this.mowione.setAttribute('aria-live', 'polite');
    this.e = zrob('div', { id: 'lekcja', tabIndex: -1 }, this.dymek, this.stol, this.x, this.mow, this.opis, this.mowione); for (const [a, w] of [['role', 'dialog'], ['aria-modal', 'true'], ['aria-describedby', 'le-opis']]) this.e.setAttribute(a, w);
    const klik = (e) => { const g = e.target.closest?.('[data-r]'); if (g && !g.disabled) this.#ruch(g.dataset.r, g); }; this.tlo.addEventListener('click', klik); this.tlo.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('svg [data-r]')) { e.preventDefault(); klik(e); } });
    this.klawisz = (e) => { if (e.key === 'Escape') { e.preventDefault(); this.#koniec(); } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { const b = this.guziki.querySelector(`[data-r="${e.key === 'ArrowLeft' ? 'L' : 'P'}"]`); if (b) { e.preventDefault(); b.click(); } } };
  }

  // ---- otwieranie, zamykanie i to, co mówi Pandziczek

  /** e z rozmowy: { nr, id, cz, s, rusza?, cel?, licz?, zostaw?, opis }. zostaw: Pandziczek tylko coś mówi, a stół zostaje pod palcem. */
  pokaz(e, { spokoj = false } = {}) {
    this.spokoj = spokoj; this.e.classList.toggle('le-spokoj', spokoj);
    if (!this.otwarta) {
      this.otwarta = true; this.tekst.textContent = this.tlum.textContent = ''; this.dymek.hidden = true; const scena = document.getElementById('scena'); this.schowane = [...scena.children].filter((x) => !x.inert); for (const x of this.schowane) x.inert = true;
      scena.append(this.e); document.body.classList.add('w-grze', 'z-lekcja'); addEventListener('keydown', this.klawisz); if (!spokoj) this.stol.animate?.([{ transform: 'translateY(60%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,.8,.3,1)' }); this.e.focus({ preventScroll: true });
    }
    if (e.zostaw) return this.#zacheta();
    if (e.nr !== this.nr || e.s.r !== this.s?.r) { this.#sprzatnij(); this.minuty = undefined; } Object.assign(this, { nr: e.nr, s: e.s, cz: e.cz, cel: e.cel || null, licz: !!e.licz, rusza: !!e.rusza, zapis: !!e.zapis, suma: e.cz < 2, ruchy: [], biegnie: false, prosto: true }); this.nry++;
    this.e.dataset.dzial = /czytam|orto/.test(e.id) ? 'j' : e.id[0]; this.e.setAttribute('aria-label', e.n); this.opis.textContent = e.opis || ''; [...this.etapy.children].forEach((x, i) => { x.className = i < e.cz ? 'byl' : i === e.cz ? 'jest' : ''; }); this.#rysuj(); this.#zacheta(); this.ulozono();
  }
  zamknij() {
    if (!this.otwarta) return; this.otwarta = false; this.nry++; clearTimeout(this.zegar); this.nr = null; this.#sprzatnij(); this.s = null; this.wybor(null); removeEventListener('keydown', this.klawisz); for (const x of this.schowane || []) x.inert = false; this.schowane = null; this.e.remove(); document.body.classList.remove('w-grze', 'z-lekcja');
  }
  #koniec() { this.zamknij(); this.zdarzenie('lekcja:koniec'); }
  #sprzatnij() { this.rzeczy.clear(); this.warstwa.replaceChildren(); this.klucz = ''; }
  stan(nazwa, ikona, mozna) { this.mow.hidden = !mozna; this.mow.dataset.stan = nazwa; this.mow.firstChild.innerHTML = ikona; }
  /** Dymek ma stałe miejsce obok Pandziczka, więc przy długim zdaniu maleją litery. */
  mowi() { const d = this.dymek; d.hidden = (this.tekst.hidden || !this.tekst.textContent) && (this.tlum.hidden || !this.tlum.textContent); if (d.hidden) return; for (let r = this.pismo || 20; ; r *= .95) { d.style.fontSize = r.toFixed(1) + 'px'; if (r < 14 || d.scrollHeight <= (this.naDymek || 160)) break; } }
  wybor(lista, klik, tlum = null) {
    let raz = false; const l = lista || [], dlugie = l.some((n) => n.length > 16), znaki = l.length > 1 && l.every((n) => !/[\p{L}\d]/u.test(n)); this.wybory.className = 'le-wybory' + (dlugie ? ' le-zdania' : znaki ? ' le-znaki' : l.every((n) => /^[-\d:/]+$/.test(n)) ? ' le-liczby' : '');
    this.wybory.replaceChildren(...l.map((n, i) => {
      const t = n.replace(/[^\p{L}\p{N}\p{P}\s]/gu, '').replace(/\uFE0F/g, '').trim(), ul = /^(\d+)\/(\d+)$/.exec(t), a = znaki && adresObrazka(n), sr = ul ? zrob('span', { className: 'le-u' }, zrob('span', { textContent: ul[1] }), zrob('span', { textContent: ul[2] })) : a ? zrob('img', { src: a, alt: n, draggable: false }) : zrob('span', { textContent: (t || n).replace(/^-(?=\d)/, '−') });
      const b = zrob('button', { type: 'button', className: 'le-wyb' + (n.includes('▶') ? ' le-dalej' : '') }, sr, ...(tlum?.[i] ? [zrob('small', { lang: 'de', textContent: tlum[i] })] : [])); if (ul) nazwij(b, `${ul[1]} przez ${ul[2]}`); b.addEventListener('click', () => { if (raz) return; raz = true; b.classList.add('le-wybrany'); this.dzwiek.puk?.(); klik(i); }); return b;
    })); if (this.otwarta) this.ulozono();
  }

  // ---- układ

  /** Prawdziwy Pandziczek (P) siada za stołem: w pionie nad nim po lewej, w poziomie obok. */
  uklad({ P, w, h }) {
    const poziom = w / h > 1.04, e = this.e, px = (n, v) => e.style.setProperty(n, Math.round(v) + 'px'); e.classList.toggle('le-poziom', poziom); let gora, lewo, m = 10;
    if (poziom) { lewo = Math.max(230, Math.min(w * .36, 520)); gora = m; px('--sx', lewo); px('--sy', 0); px('--dx', m); px('--dy', m); px('--dw', lewo - m * 2); this.naDymek = h * .4; this.pismo = Math.max(17, Math.min(30, h * .032 + 7)); } else { lewo = 0; gora = Math.round(Math.max(178, Math.min(h * .335, w * .8, 420))); px('--sx', 0); px('--sy', gora); const dx = w * .43; px('--dx', dx); px('--dy', m); px('--dw', w - dx - m - 60); this.naDymek = gora - m - 18; this.pismo = Math.max(17, Math.min(34, w * .03 + 7)); if (w < 560) { px('--dy', 66); px('--dw', w - dx - m); this.naDymek = gora - 66 - 14; } }
    this.mowi(); const dym = poziom ? this.naDymek + m : 0, celu = poziom ? h * 1.02 : gora + 8; P.uklad(poziom ? { gora: dym + 8, dol: 0, lewo: 0, prawo: w - lewo } : { gora: 14, dol: h - gora, lewo: 0, prawo: w * .56 });
    if (!poziom) for (let i = 0; i < 24; i++) { const g = P.glowaEkran(); if (!g || g.y + g.r * 1.28 >= celu || g.gora > gora * .3) break; P.uklad({ dol: P.rezerwa.dol - 8 }); }      // blat zakrywa łapki, a buzia zostaje cała
    const g = P.glowaEkran(); if (g) { e.style.setProperty('--ogon', Math.round(poziom ? g.x - m : 0) + 'px'); px('--oy', g.y); px('--mx', poziom ? g.x + g.r * .75 : 10); px('--my', poziom ? h - 74 : gora - 62); }
    const W = this.mata.clientWidth, H = this.mata.clientHeight; if (this.s && (W !== this.W || H !== this.H)) { this.klucz = ''; this.#rysuj(); } return true;
  }

  // ---- stół

  #rysuj(klik = null) {
    const s = this.s, v = WIDOK[s.r], W = (this.W = this.mata.clientWidth), H = (this.H = this.mata.clientHeight); if (!W || !H) return;
    const { w, m, b, ok, ...stale } = s, klucz = [s.r, W, H, this.rusza, !!this.cel, this.zapis, v.odNowa || s.r === 'rzedy' ? JSON.stringify(s) : s.r === 'pociag' ? s.w.join() + s.z : s.r === 'miska' ? s.n : s.r === 'talerze' ? s.t.length : s.r === 'zegar' ? [s.ustaw, s.swiec === 'm'] : ''].join('|');
    if (klucz !== this.klucz) { const f = document.activeElement?.dataset?.r; this.klucz = klucz; this.tlo.innerHTML = v.tlo(s, W, H, this); if (f && this.e.contains(this.tlo)) this.tlo.querySelector(`[data-r="${f}"]`)?.focus?.({ preventScroll: true }); } v.ustaw?.(s, this.tlo, W, H, this);
    if (v.same) this.#polozSame(v.same(s, W, H, this), s.z); else if (v.grupy) this.#polozGrupy(v, s, W, H, klik);
    const n = this.suma && v.liczba?.(s); this.liczba.textContent = n || ''; if (n && n !== this.byloN && !this.spokoj) this.liczba.animate?.([{ transform: 'scale(1.5)' }, { transform: 'none' }], { duration: 260, easing: 'ease-out' }); this.byloN = n;
    const g = this.rusza && v.guziki ? v.guziki(s, this) : [], kl = g.map((x) => x[0]).join(); if (kl !== this.klG) { this.klG = kl; this.guziki.replaceChildren(...g.map(([r, t, opis, , rodz]) => { const q = nazwij(zrob('button', { type: 'button', className: 'le-g' + (rodz ? ' le-g' + rodz : ''), textContent: t }), opis); q.dataset.r = r; q.addEventListener('click', () => this.#ruch(r)); return q; })); this.guziki.className = 'le-guziki' + (g.length === 4 ? ' le-dwie' : ''); } g.forEach((x, i) => { this.guziki.children[i].disabled = !x[3]; });
  }
  #nowa(id, znak, klasa) {
    const a = znak && adresObrazka(znak), e = zrob('button', { type: 'button', className: 'le-rz ' + (klasa || '') }, ...(a ? [zrob('img', { src: a, alt: '', draggable: false })] : znak ? [zrob('span', { textContent: znak })] : [])); const r = { id, e, g: null }; e.addEventListener('click', () => { const k = r.g !== null && WIDOK[this.s.r].ruch?.(r.g, this.s); if (k) this.#ruch(k, r); }); this.warstwa.append(e); this.rzeczy.set(id, r); return r;
  }
  #poloz(r, x, y, d, kolej = 0) { const nowa = !r.byl, t = `translate(${(x - d / 2).toFixed(1)}px, ${(y - d / 2).toFixed(1)}px)`; r.e.style.cssText = `width:${d.toFixed(1)}px;height:${d.toFixed(1)}px;font-size:${(d * .8).toFixed(1)}px;transform:${t}`; if (nowa && !this.spokoj) r.e.animate?.([{ transform: t + ' translateY(-26px) scale(.7)', opacity: 0 }, { transform: t, opacity: 1 }], { duration: 260, delay: Math.min(kolej, 12) * 34, easing: 'cubic-bezier(.3,1.3,.6,1)', fill: 'backwards' }); r.byl = true; }
  #polozSame(l, znak) { const sa = new Set(l.map((x) => x.id)); for (const [id, r] of this.rzeczy) if (!sa.has(id)) { r.e.remove(); this.rzeczy.delete(id); } let k = 0; for (const p of l) { const r = this.rzeczy.get(p.id) || this.#nowa(p.id, znak); r.g = null; r.e.disabled = true; this.#poloz(r, p.x, p.y, p.d, r.byl ? 0 : k++); } }
  /** Każda rzecz ma swoje „ja”: gdy ma być o jedną więcej w misce, leci ta dotknięta, a reszta zostaje na miejscu. */
  #polozGrupy(v, s, W, H, klik) {
    const ma = v.grupy(s), gdzie = v.miejsca(s, W, H), wszystkie = [...this.rzeczy.values()]; let brak = Object.entries(ma).flatMap(([g, n]) => { const tu = wszystkie.filter((r) => r.g === g).length; return n > tu ? Array(n - tu).fill(g) : []; }); const wolne = [];
    for (const [g, n] of Object.entries(ma)) { const tu = wszystkie.filter((r) => r.g === g).sort((a, b) => a.k - b.k); let nad = tu.length - n; if (nad > 0) { if (klik && tu.includes(klik)) { wolne.push(klik); nad--; } for (const r of tu.reverse()) if (nad > 0 && r !== klik) { wolne.push(r); nad--; } } } for (const r of wszystkie) if (!(r.g in ma)) wolne.push(r);
    this.k ||= 0; for (const g of brak) { const r = wolne.shift() || this.#nowa('g' + ++this.k, v.znak(s), v.klasa); r.g = g; r.k = ++this.k; } for (const r of wolne) { this.rzeczy.delete(r.id); r.e.disabled = true; if (this.spokoj || !r.e.animate) r.e.remove(); else { const t = r.e.style.transform; r.e.animate([{ transform: t, opacity: 1 }, { transform: t + ' translateY(-60px) scale(.6)', opacity: 0 }], { duration: 240, fill: 'forwards' }).onfinish = () => r.e.remove(); } }
    let nowe = 0; for (const g of Object.keys(ma)) [...this.rzeczy.values()].filter((r) => r.g === g).sort((a, b) => a.k - b.k).forEach((r, i) => { const [x, y] = gdzie[g].p[i], k = this.rusza && v.ruch(g, s), mozna = !!k && !!ruch(s, k); r.e.disabled = !mozna; nazwij(r.e, s.r === 'waga' ? `Klocek ${g === 'l' ? 'z lewej' : 'z prawej'}` : `Rzecz ${i + 1}, ${{ luz: 'obok miski', w: 'w misce', a: 'pierwsza ramka', b: 'druga ramka', k: 'na kupce' }[g] || 'talerz ' + (+g.slice(1) + 1)}`); this.#poloz(r, x, y, gdzie[g].d, r.byl ? 0 : nowe++); });
  }

  /** Dziecko czegoś dotknęło. Gdy na stole jest już to, o co chodzi, mówi o tym Pandziczek. */
  #ruch(k, klik = null) {
    if (!this.rusza || this.biegnie) return; const n = ruch(this.s, k); if (!n) return; const przed = this.s; this.s = n; const o = this.ruchy.findLastIndex ? this.ruchy.findLastIndex((x) => this.#odwraca(x, k)) : -1; if (o >= 0) this.ruchy.splice(o, 1); else this.ruchy.push(k); this.prosto = false; this.#rysuj(klik?.e ? klik : null); this.#zacheta();
    const ile = n.r === 'miska' ? n.w : n.r === 'ramki' ? n.a : n.r === 'rzedy' ? n.w : 0; if (ile && !/^[zw-]$/.test(k)) this.dzwiek.punkt?.(Math.min(9, ile)); else this.dzwiek.puk?.(); this.opis.textContent = ''; if (!this.cel) return;
    const udalo = spelnia(n, this.cel), utknelo = (n.r === 'talerze' && !n.kupka && !udalo) || (n.r === 'waga' && n.p < n.x);
    if (udalo || utknelo) { this.biegnie = true; const nr = this.nry; czekaj(this.spokoj ? 250 : 620).then(() => { if (nr !== this.nry || !this.otwarta) return; this.zdarzenie('lekcja:po:' + this.#zapis()); }); } else if (this.licz && n.w > przed.w) this.zdarzenie('lekcja:licz:' + n.w);
  }
  #odwraca(a, b) { return a === b ? a.includes('.') : a === 'c' + b || b === 'c' + a || !!ODWROTNY[a]?.includes(b); }
  /** Krótki zapis ruchów, np. „3x0,3x1”: ile razy co. Kolejność nie ma znaczenia. */
  #zapis() { const l = new Map(); for (const r of this.ruchy) l.set(r, (l.get(r) || 0) + 1); return [...l].map(([r, n]) => (n > 1 ? n + 'x' : '') + r).join(','); }
  /** Po chwili bez dotykania coś, co da się ruszyć, delikatnie się rusza. */
  #zacheta() {
    clearTimeout(this.zegar); for (const x of this.e.querySelectorAll('.le-zacheca')) x.classList.remove('le-zacheca'); if (!this.rusza || !this.cel || this.biegnie) return;
    this.zegar = setTimeout(() => { const x = [...this.rzeczy.values()].filter((r) => !r.e.disabled && (!this.cel || !['w', 'a'].includes(r.g) || this.s.zab)).sort((a, b) => a.k - b.k)[0]?.e || this.guziki.querySelector('button:not(:disabled):last-child') || this.tlo.querySelector('.le-wagon:not(:disabled), .le-talerz, .le-czesc[role]:not(.le-jest)'); x?.classList.add('le-zacheca'); }, 5200);
  }
}
