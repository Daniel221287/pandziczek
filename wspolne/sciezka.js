// Ścieżki rysunku: przesuwanie, odbicie, wielkość i kształty, z których składają się obrazki do kolorowania. Zwykła geometria, bez ekranu, więc działa też w testach.
// Każda ścieżka staje się listą odcinków i krzywych z punktami w liczbach bezwzględnych, dlatego można ją obrócić albo odbić bez psucia łuków.
const f = (x) => Math.round(x * 100) / 100, R = Math.PI / 180;

const ILE = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
/** Łuk SVG zamieniony na krzywe. */
function luk(x1, y1, rx, ry, obrot, duzy, wprawo, x2, y2) {
  if (!rx || !ry || (x1 === x2 && y1 === y2)) return [['L', x2, y2]]; const c = Math.cos(obrot * R), s = Math.sin(obrot * R), dx = (x1 - x2) / 2, dy = (y1 - y2) / 2, a = c * dx + s * dy, b = -s * dx + c * dy; rx = Math.abs(rx); ry = Math.abs(ry);
  const l = a * a / (rx * rx) + b * b / (ry * ry); if (l > 1) { rx *= Math.sqrt(l); ry *= Math.sqrt(l); } const m = rx * rx * ry * ry - rx * rx * b * b - ry * ry * a * a, q = (duzy === wprawo ? -1 : 1) * Math.sqrt(Math.max(0, m / (rx * rx * b * b + ry * ry * a * a))), cx = q * rx * b / ry, cy = -q * ry * a / rx, X = c * cx - s * cy + (x1 + x2) / 2, Y = s * cx + c * cy + (y1 + y2) / 2;
  const od = Math.atan2((b - cy) / ry, (a - cx) / rx); let ile = Math.atan2((-b - cy) / ry, (-a - cx) / rx) - od; if (wprawo && ile < 0) ile += 2 * Math.PI; if (!wprawo && ile > 0) ile -= 2 * Math.PI;
  const n = Math.max(1, Math.ceil(Math.abs(ile) / (Math.PI / 2) - 1e-9)), d = ile / n, k = 4 / 3 * Math.tan(d / 4), P = (u, v) => [X + c * rx * u - s * ry * v, Y + s * rx * u + c * ry * v], w = [];
  for (let i = 0; i < n; i++) { const p = od + d * i, r = p + d; w.push(['C', ...P(Math.cos(p) - k * Math.sin(p), Math.sin(p) + k * Math.cos(p)), ...P(Math.cos(r) + k * Math.sin(r), Math.sin(r) - k * Math.cos(r)), ...P(Math.cos(r), Math.sin(r))]); } const o = w.at(-1); o[5] = x2; o[6] = y2; return w;
}
/** Tekst ścieżki na listę: ['M', x, y], ['L', x, y], ['C', x1, y1, x2, y2, x, y], ['Z']. */
export function rozbierz(d) {
  const w = [], t = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g) || []; let i = 0, z = '', x = 0, y = 0, sx = 0, sy = 0, kx = 0, ky = 0, poprz = '';
  while (i < t.length) {
    if (/[a-zA-Z]/.test(t[i])) z = t[i++]; else if (z === 'M') z = 'L'; else if (z === 'm') z = 'l'; const Z = z.toUpperCase(), wzgl = z !== Z, a = t.slice(i, i + ILE[Z]).map(Number); i += ILE[Z]; const ox = wzgl ? x : 0, oy = wzgl ? y : 0;
    if (Z === 'Z') { w.push(['Z']); x = sx; y = sy; } else if (Z === 'M') { x = a[0] + ox; y = a[1] + oy; sx = x; sy = y; w.push(['M', x, y]); } else if (Z === 'L') { x = a[0] + ox; y = a[1] + oy; w.push(['L', x, y]); } else if (Z === 'H') { x = a[0] + ox; w.push(['L', x, y]); } else if (Z === 'V') { y = a[0] + oy; w.push(['L', x, y]); }
    else if (Z === 'A') { const X = a[5] + ox, Y = a[6] + oy; w.push(...luk(x, y, a[0], a[1], a[2], a[3], a[4], X, Y)); x = X; y = Y; }
    else {
      let p = a.map((v, j) => v + (j % 2 ? oy : ox)); const q = (g) => (poprz === g || poprz === g + 's' ? [2 * x - kx, 2 * y - ky] : [x, y]);
      if (Z === 'S') p = [...q('C'), ...p]; if (Z === 'T') p = [...q('Q'), ...p];
      if (Z === 'Q' || Z === 'T') { [kx, ky] = p; w.push(['C', x + 2 / 3 * (kx - x), y + 2 / 3 * (ky - y), p[2] + 2 / 3 * (kx - p[2]), p[3] + 2 / 3 * (ky - p[3]), p[2], p[3]]); [x, y] = p.slice(2); poprz = 'Q'; continue; }
      [kx, ky] = p.slice(2); w.push(['C', ...p]); [x, y] = p.slice(4); poprz = 'C'; continue;
    } poprz = Z;
  } return w;
}
export const zloz = (l) => l.map(([z, ...p]) => z + p.map(f).join(' ')).join('');
/** Macierz [a, b, c, d, e, f] jak w SVG. */
export const przeksztalc = (d, [a, b, c, e, g, h]) => zloz(rozbierz(d).map(([z, ...p]) => [z, ...p.map((v, i) => (i % 2 ? b * p[i - 1] + e * v + h : a * v + c * p[i + 1] + g))]));
export const przesun = (d, x, y, s = 1) => przeksztalc(d, [s, 0, 0, s, x, y]);
/** Obrót o kąt w stopniach dokoła punktu, z wielkością. */
export const obroc = (d, kat, x = 0, y = 0, s = 1) => { const c = Math.cos(kat * R) * s, q = Math.sin(kat * R) * s; return przeksztalc(d, [c, q, -q, c, x - c * x + q * y, y - q * x - c * y]); };
export const lustro = (d, os = 100) => przeksztalc(d, [-1, 0, 0, 1, 2 * os, 0]);
/** Lewa połowa od góry do dołu osi zamieniona na cały symetryczny kształt. */
export function sym(d, os = 100) {
  const l = rozbierz(d), w = l.map((q) => [...q]), m = (x) => 2 * os - x; for (let i = l.length - 1; i > 0; i--) { const s = l[i], [px, py] = l[i - 1].slice(-2); w.push(s[0] === 'C' ? ['C', m(s[3]), s[4], m(s[1]), s[2], m(px), py] : ['L', m(px), py]); } return zloz([...w, ['Z']]);
}
/** Gładka linia przez punkty. */
export function plynna(l, zamknieta = false, sila = 1) {
  const n = l.length, q = (i) => (zamknieta ? l[(i + n) % n] : l[Math.min(n - 1, Math.max(0, i))]), w = [['M', ...l[0]]];
  for (let i = 0; i < (zamknieta ? n : n - 1); i++) { const [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)], k = sila / 6; w.push(['C', b[0] + (c[0] - a[0]) * k, b[1] + (c[1] - a[1]) * k, c[0] - (d[0] - b[0]) * k, c[1] - (d[1] - b[1]) * k, c[0], c[1]]); } if (zamknieta) w.push(['Z']); return zloz(w);
}
const probki = (l, ile = 6) => { const w = [], q = (i) => l[Math.min(l.length - 1, Math.max(0, i))]; for (let i = 0; i < l.length - 1; i++) for (let j = 0; j < ile; j++) { const t = j / ile, [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; w.push([0, 1, 2].map((k) => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t))); } w.push(l.at(-1)); return w; };
/** Wąż: gruba, zaokrąglona linia przez punkty [x, y, promień]. Ogony, trąby, łapki, szyje. plaski: bez okrągłej końcówki na początku. */
export function waz(l, { ile = 4, plaski = false } = {}) {
  const s = probki(l, ile), n = s.length, lewo = [], prawo = [], kat = []; for (let i = 0; i < n; i++) { const a = s[Math.max(0, i - 1)], b = s[Math.min(n - 1, i + 1)], k = Math.atan2(b[1] - a[1], b[0] - a[0]); kat.push(k); const [x, y, r] = s[i]; lewo.push([x + Math.sin(k) * r, y - Math.cos(k) * r]); prawo.push([x - Math.sin(k) * r, y + Math.cos(k) * r]); }
  const luczek = (i, od) => { const [x, y, r] = s[i]; return r < .6 ? [] : [-45, 0, 45].map((k) => [x + Math.cos(od + k * R) * r, y + Math.sin(od + k * R) * r]); }; return plynna([...lewo, ...luczek(n - 1, kat[n - 1]), ...prawo.reverse(), ...(plaski ? [] : luczek(0, kat[0] + Math.PI))], true);
}
/** Elipsa z falbanką: grzywa, chmurka, owieczka, korona drzewa. */
export function falbana(x, y, rx, ry, n, wypukle = .62, od = -90) { const P = Array.from({ length: n }, (_, i) => { const k = (od + 360 / n * i) * R; return [x + rx * Math.cos(k), y + ry * Math.sin(k)]; }); return zloz(rozbierz('M' + P[0].map(f).join(' ') + P.map((p, i) => { const q = P[(i + 1) % n], r = Math.hypot(q[0] - p[0], q[1] - p[1]) * wypukle; return `A${f(r)} ${f(r)} 0 0 1 ${f(q[0])} ${f(q[1])}`; }).join('') + 'Z')); }
export const el = (x, y, a, b = a, o = 0) => { const c = Math.cos(o * R), s = Math.sin(o * R); return `M${f(x - a * c)} ${f(y - a * s)}A${a} ${b} ${o} 1 1 ${f(x + a * c)} ${f(y + a * s)}A${a} ${b} ${o} 1 1 ${f(x - a * c)} ${f(y - a * s)}Z`; };
export const pr = (x, y, w, h, r = 6) => `M${f(x + r)} ${f(y)}h${f(w - 2 * r)}a${r} ${r} 0 0 1 ${r} ${r}v${f(h - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${r}h${f(-(w - 2 * r))}a${r} ${r} 0 0 1 ${-r} ${-r}v${f(-(h - 2 * r))}a${r} ${r} 0 0 1 ${r} ${-r}Z`;
export const wielokat = (l) => 'M' + l.map((q) => q.map(f).join(' ')).join('L') + 'Z';
export const gwiazda = (x, y, r, w = .45, n = 5, od = -90) => wielokat(Array.from({ length: 2 * n }, (_, i) => { const k = (od + 180 / n * i) * R, q = i % 2 ? r * w : r; return [x + q * Math.cos(k), y + q * Math.sin(k)]; }));
export const serce = (x, y, r) => przesun('M0 9C-14 -1 -11 -11 -5 -11C-2 -11 0 -9 0 -6C0 -9 2 -11 5 -11C11 -11 14 -1 0 9Z', x, y, r / 10);

// ------------------------------------------------------------------ miary

/** Ścieżka jako łamane: [[[x, y], …], …]. */
export function splaszcz(d, gesto = 6) {
  const w = []; let t = null, x = 0, y = 0; for (const [z, ...p] of rozbierz(d)) { if (z === 'M') { t = [[p[0], p[1]]]; w.push(t); } else if (z === 'L') t.push([p[0], p[1]]); else if (z === 'C') { const n = Math.max(2, Math.min(24, Math.ceil(Math.hypot(p[4] - x, p[5] - y) / gesto) + 3)); for (let i = 1; i <= n; i++) { const u = i / n, v = 1 - u; t.push([v * v * v * x + 3 * v * v * u * p[0] + 3 * v * u * u * p[2] + u * u * u * p[4], v * v * v * y + 3 * v * v * u * p[1] + 3 * v * u * u * p[3] + u * u * u * p[5]]); } } else if (t.length) t.push([...t[0]]); [x, y] = t.at(-1); } return w;
}
export const ramka = (l) => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [x, y] of l) { if (x < a) a = x; if (y < b) b = y; if (x > c) c = x; if (y > d) d = y; } return [a, b, c, d]; };
export const wSrodku = (l, x, y) => { let w = false; for (let i = 0, j = l.length - 1; i < l.length; j = i++) if ((l[i][1] > y) !== (l[j][1] > y) && x < (l[j][0] - l[i][0]) * (y - l[i][1]) / (l[j][1] - l[i][1]) + l[i][0]) w = !w; return w; };
