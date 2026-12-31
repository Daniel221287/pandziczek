// „Kartki do druku”: ekran dla dorosłego i rysowanie kartek. Ten sam ekran jest w oknie dorosłego i w aplikacji rodzica. Co jest na kartce, układa wspolne/kartki.js.
import { KOLOROWANKI, FARBY } from './tresci/kolorowanki.js';
import { TEMAT } from './tresci/program.js';
import { POLA_KOLORY } from './tresci/kartki.js';
import { ksztalt, SLOWA_LITER, SZLACZKI } from './tresci/pismo.js';
import { coPisac, doPisania, labirynt, LITERY, miesz, naWeekend, naWiek, naZyczenie, rachunki, RODZAJE, rysunki, rysunkiZLiczbami, rzedy, szlaczki, szyfr, zadania } from './wspolne/kartki.js';
import { A4, czcionki, czysta, naStrone, obrazkiZ, pioro, wczytaj, wydaj } from './druk.js';
import { figura } from './figury.js';
import { ozdob } from './obrazki3d.js';
import { zloz } from './wspolne/sklada-rysunek.js';
import { odmien } from './wspolne/tekst.js';

const el = (t, w = {}, ...d) => { const e = Object.assign(document.createElement(t), w); e.append(...d); return e; }, [W, H] = A4, M = 112;
const p = (textContent, className = '') => el('p', { textContent, className }), guzik = (textContent, zrob, className = '') => { const b = el('button', { type: 'button', textContent, className }); b.addEventListener('click', zrob); return b; };
const TUSZ = '#2b2320', SZARY = '#978c80', SLADEM = '#cdc4b8', LINIE = '#9fc3dd', ramka = (x, X, Y, w, h, r) => { x.beginPath(); x.roundRect ? x.roundRect(X, Y, w, h, r) : x.rect(X, Y, w, h); x.stroke(); };

/** Nagłówek kartki: tytuł, jedno zdanie, co robić, i Pandziczek w rogu. Zwraca [płótno, x, pióro, od której wysokości jest miejsce]. */
async function naglowek(tytul, zdanie, obraz, teksty = []) {
  await czcionki(); const [c, x] = czysta(), [panda, mapa] = await Promise.all([wczytaj(obraz), obrazkiZ(tytul, zdanie, teksty)]), P = pioro(x, mapa), sz = W - 2 * M - 250;
  let px = 108; do P.krojem(800, px -= 4); while (P.szer(tytul) > sz && px > 60); P.pisz(tytul, M - 4, 214); P.krojem(600, 44); x.fillStyle = '#5d524b'; const l = P.rowno(zdanie, sz); l.forEach((t, i) => P.pisz(t, M, 288 + i * 54)); x.fillStyle = TUSZ;
  if (panda) { const h = 330, w = h * panda.naturalWidth / panda.naturalHeight; x.fillStyle = '#cfe3d0'; x.beginPath(); x.ellipse(W - M - w / 2 + 10, 390, w * .56, 15, 0, 0, 7); x.fill(); x.fillStyle = TUSZ; x.drawImage(panda, W - M - w + 10, 60, w, h); } return { c, x, P, od: Math.max(430, 288 + l.length * 54 + 40) };
}
const stopka = (x, P, t) => { P.krojem(600, 28); x.fillStyle = '#6d625b'; P.pisz(t, M, H - 74); x.fillStyle = TUSZ; };

// ------------------------------------------------------------------ pisanie i szlaczki

/** Jedna sztuka znaku albo słowa: gruby szary ślad z numerami kresek albo same kropki. */
function znak(x, P, ks, X, Y, s, jak) {
  const q = ([a, b]) => [X + a * s, Y + b * s], linia = (k) => { x.beginPath(); k.forEach((t, i) => (i ? x.lineTo(...q(t)) : x.moveTo(...q(t)))); if (k.length === 1) x.lineTo(q(k[0])[0] + .1, q(k[0])[1]); x.stroke(); };
  if (jak === 'wzor') { x.strokeStyle = SLADEM; x.lineWidth = Math.max(12, 13 * s); ks.forEach(linia); }
  x.strokeStyle = jak === 'wzor' ? TUSZ : '#8d8378'; x.lineWidth = Math.max(5, 3.9 * s); x.setLineDash([.1, Math.max(13, 9 * s)]); ks.forEach(linia); x.setLineDash([]);
  ks.forEach((k, i) => { const [a, b] = q(k[0]), r = Math.max(9, 6.4 * s); if (jak !== 'wzor' && i) return; x.fillStyle = '#2e8b3d'; x.beginPath(); x.arc(a, b, jak === 'wzor' ? r : r * .7, 0, 7); x.fill(); if (jak === 'wzor' && ks.length > 1 && r > 15 && ks.length < 6) { x.fillStyle = '#fff'; P.krojem(800, r * 1.35); x.fillText(i + 1, a - P.szer(String(i + 1)) / 2, b + r * .48); } });
  if (jak === 'wzor' && s > 1.1) for (const k of ks) { let d = 0, i = 1; for (; i < k.length && d < 24; i++) d += Math.hypot(k[i][0] - k[i - 1][0], k[i][1] - k[i - 1][1]); if (i >= k.length - 2 && d < 24) continue; const [a, b] = k[Math.max(0, i - 2)], [e, f] = k[Math.min(k.length - 1, i - 1)], kat = Math.atan2(f - b, e - a), dl = Math.min(26, d || 26), [A, B] = q([k[0][0] + Math.cos(kat) * dl, k[0][1] + Math.sin(kat) * dl]); if (k.length > 2 && d < 24) continue; x.save(); x.translate(A, B); x.rotate(kat); x.fillStyle = '#2e8b3d'; x.beginPath(); x.moveTo(5.2 * s, 0); x.lineTo(-3.4 * s, -4.4 * s); x.lineTo(-3.4 * s, 4.4 * s); x.fill(); x.restore(); }
  x.fillStyle = x.strokeStyle = TUSZ;
}
/** Kilka słów obok siebie jako jeden kształt. */
const calosc = (slowa) => { let X = 0; const kreski = []; for (const s of slowa) { const k = ksztalt(s); for (const t of k.kreski) kreski.push(t.map(([a, b]) => [a - k.ramka[0] + X, b])); X += k.ramka[2] - k.ramka[0] + 60; } return { kreski, szer: X - 60, gora: Math.min(0, ...kreski.flat().map((q) => q[1])) }; };
async function pisanie(d, o) {
  const t = o?.pisz || coPisac(d.imie, d.wiek), cyfry = t === '0–9', lit = t.length === 1 && /\p{L}/u.test(t), sl = lit ? SLOWA_LITER[t.toLocaleUpperCase('pl')] : null, r = rzedy(t).map(([co, jak]) => ({ jak, co, ...calosc(co.split(' ')) }));
  const { c, x, P, od } = await naglowek(cyfry ? 'Cyfry od 0 do 9' : lit ? `Litera ${[...new Set([t.toLocaleUpperCase('pl'), t.toLocaleLowerCase('pl')])].join(' ')}` : /^\d$/.test(t) ? `Cyfra ${t}` : t, 'Zacznij od zielonej kropki. Najpierw palcem, a potem ołówkiem.', d.obraz, [sl?.[1]]), wys = (H - 130 - od) / r.length, s0 = wys / 172;
  r.forEach((w, i) => {
    const s = Math.min(s0, (W - 2 * M) / w.szer), Y = od + wys * i + 32 * s0, obr = lit && w.co.length > 1 && w.jak === 'wzor' ? sl[1] : ''; x.lineWidth = 3; for (const [y, k] of [[0, .45], [40, .8], [100, 1], [135, .45]]) { x.globalAlpha = k; x.strokeStyle = LINIE; x.beginPath(); x.moveTo(M - 30, Y + y * s); x.lineTo(W - M + 30, Y + y * s); x.stroke(); } x.globalAlpha = 1; x.strokeStyle = TUSZ;
    if (w.jak === 'puste') return; const co = w.szer + (w.co.length > 1 ? 70 : 54), ile = Math.max(1, Math.floor(((W - 2 * M) / s + co - w.szer) / co)); for (let k = 0; k < ile; k++) { if (obr && k === ile - 1 && ile > 1) { P.krojem(600, 118 * s); P.pisz(obr, M + co * k * s, Y + 100 * s); } else znak(x, P, w.kreski, M + co * k * s, Y, s, w.jak === 'wzor' && !k ? 'wzor' : 'slad'); }
  });
  stopka(x, P, 'Dla dorosłego: lepiej jeden rząd dziennie i na spokojnie niż cała kartka naraz. Kształty to litery drukowane.'); return c;
}
async function szlaczek(d) {
  const l = szlaczki(d.wiek), { c, x, P, od } = await naglowek('Szlaczki', 'Zacznij od zielonej kropki i jedź po kropkach aż do końca.', d.obraz, l.map((k) => SZLACZKI[k][3])), wys = (H - 130 - od) / l.length;
  l.forEach((k, i) => { const { kreski, ramka: [a, b, e, f] } = ksztalt(k), s = Math.min(2.1, wys * .62 / (f - b)), Y = od + wys * i + (wys - (f - b) * s) / 2, X = M + 150; P.krojem(600, 104); P.pisz(SZLACZKI[k][3], M - 8, Y + (f - b) * s / 2 + 38); const co = (e - a) + 44, ile = Math.max(1, Math.floor(((W - M - X) / s + 44) / co)); for (let n = 0; n < ile; n++) znak(x, P, kreski, X + (co * n - a) * s, Y - b * s, s, n ? 'slad' : 'wzor'); });
  stopka(x, P, 'Dla dorosłego: pomaga luźna ręka i oparty łokieć. Krzywo też jest dobrze.'); return c;
}

// ------------------------------------------------------------------ kolorowanki

const sciezki = new Map(), droga = (d) => sciezki.get(d) || sciezki.set(d, new Path2D(d)).get(d);
function rysuj(x, o, X, Y, s, gruba) {
  const kolko = (a, b, r, f) => { x.fillStyle = f; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); }, { tlo = 0, tk = 0, bl = 99 } = o;                          // tło wymyślonej kolorowanki ma cieńszą kreskę, a oczy błysk
  x.save(); x.translate(X, Y); x.scale(s, s); x.strokeStyle = TUSZ; o.p.forEach((q, i) => { x.lineWidth = i < tlo ? gruba * .7 : gruba; x.fillStyle = '#fff'; x.fill(droga(q)); x.stroke(droga(q)); });
  o.k.forEach((k, i) => { x.lineWidth = i < tk ? gruba * .7 : gruba; if (k.o) { const [a, b, r] = k.o; kolko(a, b, r, TUSZ); if (r > bl) kolko(a - r * .3, b - r * .35, r * .34, '#fff'); } else x.stroke(droga(k)); }); x.restore(); x.fillStyle = TUSZ;
}
/** Gdzie postawić liczbę: dla każdego widocznego kawałka pola środek największego koła, które się w nim mieści. [{ pole, x, y, r }] w jednostkach obrazka. */
export function miejsca(o, gruba = 1.5) {
  const n = 400, z = n / 200, c = el('canvas', { width: n, height: n }), x = c.getContext('2d', { willReadFrequently: true }); x.scale(z, z); x.lineWidth = gruba; x.lineCap = x.lineJoin = 'round'; x.strokeStyle = '#000';
  o.p.forEach((q, i) => { x.fillStyle = `rgb(255,${Math.floor(i / 16) * 16 + 8},${(i % 16) * 16 + 8})`; x.fill(droga(q)); x.stroke(droga(q)); }); for (const k of o.k) if (k.o) { x.fillStyle = '#000'; x.beginPath(); x.arc(k.o[0], k.o[1], k.o[2], 0, 7); x.fill(); } else x.stroke(droga(k));
  const b = x.getImageData(0, 0, n, n).data, pole = new Int16Array(n * n).fill(-1); c.width = 0; for (let i = 0; i < n * n; i++) if (b[i * 4] === 255 && b[i * 4 + 1] % 16 === 8 && b[i * 4 + 2] % 16 === 8) pole[i] = (b[i * 4 + 1] >> 4) * 16 + (b[i * 4 + 2] >> 4);
  const d = new Float32Array(n * n), A = 1, B = 1.41; for (let i = 0; i < n * n; i++) d[i] = pole[i] < 0 ? 0 : 1e4; const mn = (i, X, Y) => { if (pole[i] < 0) return; for (const [a, e, k] of X) { const u = i % n + a, v = (i / n | 0) + e, j = v * n + u, w = u < 0 || v < 0 || u >= n || v >= n || pole[j] !== pole[i] ? k : d[j] + k; if (w < d[i]) d[i] = w; } };
  for (let i = 0; i < n * n; i++) mn(i, [[-1, 0, A], [0, -1, A], [-1, -1, B], [1, -1, B]]); for (let i = n * n - 1; i >= 0; i--) mn(i, [[1, 0, A], [0, 1, A], [1, 1, B], [-1, 1, B]]);
  const byl = new Uint8Array(n * n), w = []; for (let i = 0; i < n * n; i++) if (pole[i] >= 0 && !byl[i]) { const q = [i]; byl[i] = 1; let naj = i; for (let j; (j = q.pop()) !== undefined;) { if (d[j] > d[naj]) naj = j; for (const [a, e] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const u = j % n + a, v = (j / n | 0) + e, k = v * n + u; if (u >= 0 && v >= 0 && u < n && v < n && !byl[k] && pole[k] === pole[i]) { byl[k] = 1; q.push(k); } } } w.push({ pole: pole[i], x: (naj % n) / z, y: Math.floor(naj / n) / z, r: d[naj] / z }); }
  return w;
}
async function koloruj(d, o) {
  const l = rysunki(d.wiek), r = KOLOROWANKI.find((x) => x.id === o.rysunek) || l[Math.floor(Math.random() * l.length)], podpis = d.wiek <= 8 && ksztalt(r.n) && r.n.length < 11; o.jest = r.id;
  const { c, x, P, od } = await naglowek(r.id === 'pandziczek' ? 'To ja, Pandziczek!' : r.n[0].toLocaleUpperCase('pl') + r.n.slice(1), 'Pokoloruj tak, jak ci się podoba. Dorysuj też, co jest dookoła.', d.obraz), s = Math.min((W - 2 * M) / 200, (H - od - (podpis ? 330 : 120)) / 200); rysuj(x, r, (W - 200 * s) / 2, od - 6, s, d.wiek <= 4 ? 2 : d.wiek <= 7 ? 1.5 : 1.1);
  if (podpis) { const k = calosc([r.n]), z = Math.min(1.5, (W - 2 * M) / k.szer); znak(x, P, k.kreski, (W - k.szer * z) / 2, H - 290, z, 'slad'); } return c;
}
/** Kolorowanka na życzenie: składa ją ten sam program co na ekranie dziecka. */
async function moja(d, o) {
  const r = zloz(o.moja), dlugi = r.n.length > 34, { c, x, od } = await naglowek(dlugi ? 'Moja kolorowanka' : r.n[0].toLocaleUpperCase('pl') + r.n.slice(1), 'Pokoloruj tak, jak ci się podoba. Dorysuj też, co tylko chcesz.', d.obraz), s = Math.min((W - 2 * M) / 200, (H - od - 120) / 200); rysuj(x, r, (W - 200 * s) / 2, od, s, r.gr * .75); return c;
}
async function liczby(d, o) {
  const l = rysunkiZLiczbami(d.wiek), r = l.find((x) => x.id === o.rysunek) || l[Math.floor(Math.random() * l.length)], kolory = Object.keys(POLA_KOLORY[r.id]), dz = rachunki(d.wiek, kolory.length); o.jest = r.id;
  const { c, x, P, od } = await naglowek('Kolory z liczb', d.wiek <= 5 ? 'Znajdź liczbę na obrazku i weź kredkę w takim kolorze.' : 'Policz działania na dole. Wynik mówi, jaki kolor ma pole.', d.obraz), wiersze = Math.ceil(kolory.length / (d.wiek <= 5 ? 3 : 2)), dol = wiersze * 96 + 90, s = Math.min((W - 2 * M) / 200, (H - od - dol - 30) / 200), X = (W - 200 * s) / 2; rysuj(x, r, X, od - 10, s, 1.1);
  const nr = {}; kolory.forEach((k, i) => POLA_KOLORY[r.id][k].forEach((q) => { nr[q] = dz[i].w; })); x.fillStyle = '#5d524b'; for (const q of miejsca(r, 1.1)) { if (nr[q.pole] === undefined || q.r * s < 17) continue; const t = String(nr[q.pole]); P.krojem(700, Math.min(60, q.r * s * (t.length > 1 ? 1.25 : 1.5))); P.pisz(t, X + q.x * s - P.szer(t) / 2, od - 10 + q.y * s + x._px * .33); }
  const kol = d.wiek <= 5 ? 3 : 2, sz = (W - 2 * M) / kol; miesz(Math.random, kolory.map((k, i) => [k, dz[i]])).forEach(([k, q], i) => { const a = M + sz * (i % kol), b = H - dol + 18 + 96 * Math.floor(i / kol); x.fillStyle = FARBY[k][0]; x.strokeStyle = TUSZ; x.lineWidth = 3; x.beginPath(); x.arc(a + 30, b, 28, 0, 7); x.fill(); x.stroke(); x.fillStyle = TUSZ; P.krojem(700, 46); const e = P.pisz(q.t ? `${q.t} =` : String(q.w), a + 82, b + 16); if (q.t) { ramka(x, e + 16, b - 36, 88, 68, 12); P.krojem(600, 40); P.pisz(FARBY[k][1], e + 124, b + 15); } else { P.krojem(600, 40); P.pisz(FARBY[k][1], e + 22, b + 15); } });
  return c;
}

// ------------------------------------------------------------------ labirynt

async function labiryncik(d) {
  const g = labirynt(d.wiek), { c, x, P, od } = await naglowek('Gdzie jest bambus?', 'Zaprowadź mnie ołówkiem do bambusa. Pasuje tylko jedna droga.', d.obraz, ['🎋']), gora = od + 6, s = Math.min((W - 2 * M) / g.k, (H - gora - 190) / g.r), X = (W - s * g.k) / 2, gr = Math.max(5, Math.min(13, s * .1));
  x.lineWidth = gr; x.strokeStyle = TUSZ; x.beginPath(); x.moveTo(X, gora); x.lineTo(X + s * (g.k - 1), gora); x.moveTo(X, gora); x.lineTo(X, gora + s * g.r); x.moveTo(X + s, gora + s * g.r); x.lineTo(X + s * g.k, gora + s * g.r); x.moveTo(X + s * g.k, gora); x.lineTo(X + s * g.k, gora + s * g.r);
  for (let i = 0; i < g.k * g.r; i++) { const a = X + s * (i % g.k), b = gora + s * Math.floor(i / g.k); if (g.prawo[i] && i % g.k < g.k - 1) { x.moveTo(a + s, b); x.lineTo(a + s, b + s); } if (g.dol[i] && i < g.k * (g.r - 1)) { x.moveTo(a, b + s); x.lineTo(a + s, b + s); } } x.stroke();
  P.krojem(600, 118); P.pisz('🎋', X + s / 2 - 68, gora + s * g.r + 122); P.krojem(600, 40); x.fillStyle = '#5d524b'; P.pisz('Bambus!', X + s / 2 + 84, gora + s * g.r + 84); x.fillStyle = TUSZ;
  const [a, b] = [X + s * (g.k - .5), gora]; x.lineWidth = 9; x.strokeStyle = '#2e8b3d'; x.beginPath(); x.moveTo(a, b - 44); x.lineTo(a, b + s * .42); x.moveTo(a - 15, b + s * .42 - 17); x.lineTo(a, b + s * .42); x.lineTo(a + 15, b + s * .42 - 17); x.stroke(); return c;
}

// ------------------------------------------------------------------ zadania

const KROJ = { duze: [700, 62], slabo: [600, 44], male: [600, 44], klucz: [600, 50], klocek: [600, 50], kod: [600, 42] };
/** Rysunek figury kredą z tablicy, ale tuszem na papierze. */
async function naPapierze(klucz) { const f = figura(klucz, ''); if (!f) return null; f.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); f.setAttribute('width', 540); f.setAttribute('height', 390); return wczytaj('data:image/svg+xml,' + encodeURIComponent(new XMLSerializer().serializeToString(f).replaceAll('rgba(246, 241, 228, .12)', 'none').replaceAll('#f6f1e4', TUSZ).replaceAll('#b9cbb4', SZARY).replaceAll('#f3cf7a', SZARY))); }
async function zadanka(d, o) {
  const l = zadania(d, { ile: 10, tylko: o.tematy }), jeden = o.tematy?.length === 1 ? TEMAT[o.tematy[0]] : null, { c, x, P, od } = await naglowek(jeden ? jeden.n : 'Zadania od Pandziczka', d.wiek <= 6 ? 'Dorosły czyta na głos, a ty pokazujesz, piszesz albo otaczasz pętlą.' : 'Wpisz wynik do okienka albo otocz pętlą dobrą odpowiedź.', d.obraz, l.map((z) => [z.t, z.obr, z.opcje, z.ramka?.map((w) => w[1])])), figury = new Map(await Promise.all(l.filter((z) => z.fig).map(async (z) => [z.fig, await naPapierze(z.fig)])));
  const px = d.wiek <= 6 ? 46 : 43, dol = H - 170, lewo = M + 92, sz = W - M - lewo, KOD = ['ui-monospace, Menlo, Consolas, monospace'], pismo = (st) => P.krojem(...(KROJ[st] || KROJ.duze), ...(st === 'kod' ? KOD : [])), POLA = /\p{Extended_Pictographic}\uFE0F?/gu, kom = 74, bloki = []; let suma = 0;
  // najpierw miara, potem rysowanie: zadanie, które się nie mieści, zostaje na inną kartkę
  for (const z of l) {
    P.krojem(600, px); const sam = z.obr && !z.ramka && [...z.obr.matchAll(POLA)].length === 1 && z.obr.length <= 4, duzy = sam && z.id === 'm-zegar', kol = sam ? (duzy ? 230 : 118) : 0, tekst = P.lam(z.t, sz - (kol ? kol + 24 : 0)), wiersze = z.obr && !sam && !z.ramka ? [['duze', z.obr]] : z.ramka || []; let hR = 0, wR = 0;
    const linie = wiersze.flatMap(([st, t]) => { if (st === 'krata') { wR = Math.max(wR, [...t.matchAll(POLA)].length * kom); hR += kom; return [[st, t]]; } pismo(st); const ile = st === 'kod' ? [t] : P.lam(t, sz - 80); ile.forEach((q) => { wR = Math.max(wR, P.szer(q)); hR += x._px * 1.28; }); return ile.map((q) => [st, q]); }), figa = z.fig && figury.get(z.fig); if (figa) { hR = 210; wR = 290; } if (hR) hR += 34; if (wR + 56 > sz) continue;
    P.krojem(700, 46); const pig = z.opcje?.map((t) => P.szer(t) + 64), rz = [], wolne = sz - (hR ? 0 : kol); if (pig) for (let i = 0, a = 0; i < pig.length; i++) { if (!rz.length || a + pig[i] > wolne) { rz.push([]); a = 0; } rz.at(-1).push(i); a += pig[i] + 22; }
    const obok = !z.opcje && hR && wR + 60 + 330 < sz, hO = z.opcje ? rz.length * 86 : obok ? 0 : 100, hT = tekst.length * px * 1.24, ile = Math.max(hT + (hR ? hR + 16 : 0) + (hO ? hO + 8 : 0), kol ? kol + 14 : 0); if (bloki.length > 8 || od + suma + ile + 34 * bloki.length > dol) continue;
    suma += ile; bloki.push({ z, sam, kol, tekst, linie, figa, hR, wR, pig, rz, obok, hT, ile });
  }
  const odp = bloki.map((b) => b.z.odp), luz = bloki.length > 1 ? Math.min(96, (dol - od - suma) / (bloki.length - 1)) : 0; let Y = od;
  bloki.forEach(({ z, sam, kol, tekst, linie, figa, hR, wR, pig, rz, obok, hT, ile }, nr) => {
    x.fillStyle = '#e6efe6'; x.beginPath(); x.arc(M + 32, Y + 32, 34, 0, 7); x.fill(); x.fillStyle = TUSZ; P.krojem(800, 44); const n = String(nr + 1); P.pisz(n, M + 32 - P.szer(n) / 2, Y + 47);
    P.krojem(600, px); tekst.forEach((t, i) => P.pisz(t, lewo, Y + 46 + i * px * 1.24)); if (sam) { const r = kol / 1.1; P.krojem(600, r); P.pisz(z.obr, W - M - kol, Y + r * .86 + 2); } let y = Y + hT + 8;
    if (hR) { x.lineWidth = 3; x.strokeStyle = SZARY; ramka(x, lewo, y, wR + 56, hR, 20); let b = y + 17; if (figa) x.drawImage(figa, lewo + 28, b, 290, 209); else for (const [st, t] of linie) { if (st === 'krata') { let a = lewo + 28; for (const [g] of t.matchAll(POLA)) { x.lineWidth = 2; x.strokeStyle = '#c9bfb2'; x.strokeRect(a, b, kom, kom); if (g !== '⬜') { P.krojem(600, 52); P.pisz(g, a + 8, b + 55); } a += kom; } b += kom; continue; } pismo(st); P.pisz(t, lewo + 28, b + x._px * .98); b += x._px * 1.28; } y += hR + 8; }
    x.strokeStyle = TUSZ; if (z.opcje) { P.krojem(700, 46); rz.forEach((q, i) => { let a = lewo; for (const k of q) { P.pisz(z.opcje[k], a + 32, y + 58 + i * 86); a += pig[k] + 22; } }); } else { const [a, b] = obok ? [lewo + wR + 56 + 40, y - hR - 8 + (hR - 88) / 2] : [lewo, y + 4]; x.lineWidth = 4; ramka(x, a, b, 250, 88, 18); }
    Y += ile + luz;
  });
  const w = 'Rozwiązania: ' + odp.map((t, i) => `${i + 1}) ${t}`).join('   '); x.save(); x.translate(W, H); x.rotate(Math.PI); P.krojem(600, 27); x.fillStyle = '#5d524b'; P.lam(w, W - 2 * M).slice(0, 3).forEach((t, i) => P.pisz(t, M, 74 + i * 36)); x.restore(); return c;
}

// ------------------------------------------------------------------ tajna wiadomość

async function tajna(d) {
  const s = szyfr(d.wiek), znak1 = Object.fromEntries(s.klucz), { c, x, P, od } = await naglowek('Tajna wiadomość', 'Każdy obrazek to jedna litera. Wpisz litery do kratek i odczytaj, co wymyślił Pandziczek.', d.obraz, s.klucz.map((q) => q[1])), kol = 8, sz = (W - 2 * M) / kol, wys = 176;
  s.klucz.forEach(([l, o], i) => { const a = M + sz * (i % kol), b = od + wys * Math.floor(i / kol); x.lineWidth = 3; x.strokeStyle = SZARY; ramka(x, a + 8, b, sz - 16, wys - 16, 20); P.krojem(600, 70); P.pisz(o, a + 16, b + 104); P.krojem(800, 62); P.pisz(l, a + sz - 26 - P.szer(l), b + 103); });
  const gora = od + wys * Math.ceil(s.klucz.length / kol) + 70; let k = 118; const uloz = () => { const l = [[]]; let a = 0; for (const q of s.slowa) { const w = q.length * k; if (a && a + w > W - 2 * M) { l.push([]); a = 0; } l.at(-1).push(q); a += w + k * .55; } return l; }; let l = uloz(); while ((l.length * k * 2.5 > H - gora - 150 || Math.max(...s.slowa.map((q) => q.length)) * k > W - 2 * M) && k > 60) { k -= 4; l = uloz(); }
  l.forEach((w, i) => { let a = M; const b = gora + i * k * 2.5; for (const q of w) { for (const z of q) { P.krojem(600, k * .74); P.pisz(znak1[z], a + k * .06, b + k * .72); x.lineWidth = 4; x.strokeStyle = TUSZ; ramka(x, a + 5, b + k * .95, k - 10, k * 1.02, 12); a += k; } a += k * .55; } });
  const wlasna = gora + l.length * k * 2.5 + 20, m = 104, ileM = Math.floor((W - 2 * M) / m), ileR = Math.min(2, Math.floor((H - wlasna - 190) / (m * 2.3))); if (ileR > 0) { P.krojem(800, 58); P.pisz('Teraz twoja wiadomość', M, wlasna + 60); P.krojem(600, 40); x.fillStyle = '#5d524b'; P.pisz('U góry narysuj obrazki, a litery zdradź tylko temu, kto ma ją odczytać.', M, wlasna + 122); x.fillStyle = TUSZ; x.strokeStyle = SZARY; x.lineWidth = 3; for (let r = 0; r < ileR; r++) for (let i = 0; i < ileM; i++) ramka(x, M + i * m + 5, wlasna + 260 + r * m * 2.3, m - 10, m, 12); }
  return c;
}

export const RYSUJE = { zadania: zadanka, labirynt: labiryncik, liczby, koloruj, moja, pisanie, szlaczki: szlaczek, szyfr: tajna };

// ------------------------------------------------------------------ ekran

/** dziecko: { wiek, imie, plan, tematy }. obraz: Pandziczek na kartkę. naGore(): przewija okno do początku. */
export function kartki({ dziecko = {}, naGore = () => {}, obraz }) {
  const k = el('div', { className: 'program' }), pas = (klasa, ...x) => el('section', { className: 'pasek ' + klasa }, ...x), wstaw = (...x) => { k.replaceChildren(...x); ozdob(k); }, d = { imie: '', plan: [], tematy: {}, ...dziecko, wiek: dziecko.wiek || 6, obraz }; let nr = 0;
  const wroc = (id) => guzik('Wszystkie kartki', () => lista(id), 'wroc'), jakaNazwa = (r) => ({ zadania: 'zadania', labirynt: 'labirynt', liczby: 'kolory-z-liczb', koloruj: 'kolorowanka', moja: 'kolorowanka-na-zyczenie', pisanie: 'pisanie', szlaczki: 'szlaczki', szyfr: 'tajna-wiadomosc' })[r];

  function lista(wrocDo = '') {
    const w = el('select', { className: 'wiek' }, ...Array.from({ length: 10 }, (_, i) => el('option', { value: i + 3, textContent: `${i + 3} ${odmien(i + 3, ['rok', 'lata', 'lat'])}`, selected: i + 3 === d.wiek }))); w.addEventListener('change', () => { d.wiek = +w.value; lista('wiek'); });
    const wiersz = (r) => { const b = guzik('', () => jedna(r), 'temat'); b.dataset.temat = r; b.append(el('b', { className: 'zeznakiem' }, el('span', { className: 'znak', textContent: RODZAJE[r][0] }), el('span', { textContent: RODZAJE[r][1] })), el('small', { textContent: RODZAJE[r][2] })); return b; };
    wstaw(pas('glowa', el('h3', { textContent: 'Cztery kartki na wolny dzień' }), p(`${naWeekend(d.wiek).map((r) => RODZAJE[r][1].toLocaleLowerCase('pl')).join(', ').replace(/^./, (z) => z.toLocaleUpperCase('pl'))}. Za każdym razem inne.`), el('label', { className: 'dla-kogo' }, 'Dziecko ma ', w), el('div', { className: 'rzad' }, guzik('Zrób kartki', () => gotowe(naWeekend(d.wiek).map((r) => [r, {}]), 'weekend'), 'glowny'))),
      pas('wybor-etapu', el('h3', { textContent: 'Albo jedna, wybrana' }), ...naWiek(d.wiek).map(wiersz)), el('p', { className: 'stopka', textContent: 'Kartki powstają w tym telefonie i nigdzie ich nie wysyłamy. Zadania układa zwykły program, a nie AI.' }));
    if (wrocDo === 'wiek') w.focus = w.focus() || w.focus; else if (wrocDo) { const b = k.querySelector(`[data-temat="${wrocDo}"]`) || k.querySelector('.glowny'); b?.scrollIntoView({ block: 'center' }); b?.focus({ preventScroll: true }); }
  }
  /** Rysuje podane kartki i pokazuje je z guzikami. */
  async function rob(miejsce, l, jeszczeRaz) {
    const ten = ++nr; miejsce.replaceChildren(p('Rysuję kartki…', 'wiesc')); try { const s = []; for (const [r, o] of l) { s.push(await naStrone(await RYSUJE[r](d, o))); if (ten !== nr || !miejsce.isConnected) return; } miejsce.replaceChildren(wydaj(s, { nazwa: 'pandziczek-' + (l.length > 1 ? 'kartki' : jakaNazwa(l[0][0])), tytul: l.length > 1 ? 'Kartki od Pandziczka' : RODZAJE[l[0][0]][1], opisy: l.map(([r]) => 'Podgląd kartki: ' + RODZAJE[r][1].toLocaleLowerCase('pl')), dodaj: [guzik(l.length > 1 ? 'Inne kartki' : 'Zrób inną', jeszczeRaz, 'inne')] })); } catch (b) { console.warn('kartki:', b); if (ten === nr) miejsce.replaceChildren(p('Nie udało się narysować kartki. Spróbuj jeszcze raz.', 'wiesc')); }
  }
  function gotowe(l, id) { const w = wroc(id), m = el('div', { className: 'gotowe' }), zrob = () => rob(m, l, zrob); wstaw(pas('opis glowa', w, el('h3', { textContent: 'Cztery kartki na wolny dzień' })), pas('jak', m)); naGore(); w.focus({ preventScroll: true }); zrob(); }
  function jedna(r) {
    const w = wroc(r), m = el('div', { className: 'gotowe' }), o = {}; let zrob = () => rob(m, [[r, o]], zrob); const wybor = [];
    if (r === 'pisanie') {
      const pole = el('input', { type: 'text', maxLength: 16, value: coPisac(d.imie, d.wiek), autocomplete: 'off', spellcheck: false }), blad = p('', 'wiesc'); pole.setAttribute('aria-label', 'Co ma być na kartce'); blad.setAttribute('role', 'status');
      const pisz = (t) => { pole.value = t; const { slowa, brak } = t === '0–9' ? { slowa: [t], brak: [] } : doPisania(t); blad.textContent = brak.length ? `Nie umiem jeszcze narysować: ${brak.join(' ')}` : slowa.length ? '' : 'Wpisz imię, literę albo słowo.'; if (blad.textContent) return m.replaceChildren(); o.pisz = slowa.join(' '); rob(m, [[r, o]], () => pisz(pole.value)); };
      const f = el('form', { className: 'pytam' }, pole, el('button', { textContent: 'Zrób' })); f.addEventListener('submit', (e) => { e.preventDefault(); pole.blur(); pisz(pole.value); }); const l = LITERY[Math.floor(Math.random() * LITERY.length)];
      wybor.push(p('Wpisz imię, literę, cyfrę albo krótkie słowo.'), f, el('div', { className: 'pytania' }, ...[...(doPisania(d.imie).slowa.length && !doPisania(d.imie).brak.length ? [d.imie] : []), 'A', 'B', l, 'mama', '0–9'].filter((x, i, a) => a.indexOf(x) === i).map((t) => guzik(t === '0–9' ? 'Cyfry' : t, () => pisz(t)))), blad); zrob = () => pisz(pole.value);
    }
    if (r === 'moja') {
      const pole = el('input', { type: 'text', maxLength: 90, value: 'Pandziczek i dinozaur w kosmosie', autocomplete: 'off', spellcheck: false }), blad = p('', 'wiesc'); let ziarno = 1 + Math.floor(Math.random() * 900); pole.setAttribute('aria-label', 'Co ma być na kolorowance'); blad.setAttribute('role', 'status');
      const zrobMoja = (t) => { pole.value = t; const w = naZyczenie(t, d.wiek, ziarno++); blad.textContent = w.brak || w.uwaga; if (w.brak) return m.replaceChildren(); o.moja = w.id; rob(m, [[r, o]], () => zrobMoja(pole.value)); };
      const f = el('form', { className: 'pytam' }, pole, el('button', { textContent: 'Zrób' })); f.addEventListener('submit', (e) => { e.preventDefault(); pole.blur(); zrobMoja(pole.value); });
      wybor.push(p('Napisz, kto ma być na obrazku, gdzie i w czym. Najwyżej trzy postacie.'), f, el('div', { className: 'pytania' }, ...['jednorożec w koronie w chmurach', 'kotek i piesek na plaży', 'rycerz i smok przy zamku', 'miś jedzie traktorem', 'mama i tata na urodzinach'].map((t) => guzik(t, () => zrobMoja(t)))), blad); zrob = () => zrobMoja(pole.value);
    }
    if (r === 'koloruj' || r === 'liczby') { const lista = (r === 'koloruj' ? rysunki : rysunkiZLiczbami)(d.wiek); wybor.push(el('div', { className: 'pytania' }, ...lista.map((x) => guzik(x.n, () => { o.rysunek = x.id; rob(m, [[r, o]], zrob); })))); const losowy = zrob; zrob = () => { const inne = lista.filter((x) => x.id !== o.jest); o.rysunek = (inne.length ? inne : lista)[Math.floor(Math.random() * (inne.length || lista.length))].id; losowy(); }; }
    wstaw(pas('opis glowa', w, el('h3', { textContent: RODZAJE[r][1] }), p(RODZAJE[r][2] + '.'), ...wybor), pas('jak', m)); naGore(); w.focus({ preventScroll: true }); zrob();
  }
  lista(); return k;
}
/** Pisania nie da się zrobić jako zadania z odpowiedzią, więc te tematy mają swoje kartki, a dyktanda nie mają żadnej. */
const INNA = { 'p-szlaczki': 'szlaczki', 'p-pisze': 'pisanie', 'm-pisze': 'pisanie' }, BEZ = new Set(['m-orto', 'm-wielka']);
export const maKartke = (id) => !BEZ.has(id);
/** Kartka z wybranych tematów, od razu gotowa (z ekranu tematu albo z podsumowania tygodnia). tematy: lista id albo null, wtedy na wiek. */
export function kartkaZTematow({ dziecko, tematy, obraz }) { const m = el('div', { className: 'gotowe' }), d = { imie: '', plan: [], tematy: {}, ...dziecko, obraz }, zrob = async () => { m.replaceChildren(p('Rysuję kartkę…', 'wiesc')); try { const inna = tematy?.length === 1 && INNA[tematy[0]], zwykle = tematy?.filter((id) => !INNA[id]), s = await naStrone(await (inna ? RYSUJE[inna](d, { pisz: LITERY[Math.floor(Math.random() * LITERY.length)] }) : zadanka(d, { tematy: zwykle?.length ? zwykle : null }))); m.replaceChildren(wydaj([s], { nazwa: 'pandziczek-' + (inna || 'zadania'), tytul: inna ? RODZAJE[inna][1] : 'Zadania od Pandziczka', opisy: ['Podgląd kartki'], dodaj: [guzik('Zrób inną', zrob, 'inne')] })); ozdob(m); } catch { m.replaceChildren(p('Nie udało się narysować kartki. Spróbuj jeszcze raz.', 'wiesc')); } }; zrob(); return m; }
