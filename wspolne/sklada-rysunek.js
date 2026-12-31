// Kolorowanka na życzenie: składa nowy rysunek z części z tresci/rysunki-czesci.js. Bez AI i bez sieci. Zdanie dziecka czyta czyta-rysunek.js, bo rozmowa nie potrzebuje samych rysunków.
// Cały rysunek mieści się w krótkim napisie, np. „moja~kot+korona.pies~plaza~12~5”: bohaterowie z dodatkami, miejsce, ziarno i wiek. Ten sam napis daje zawsze ten sam rysunek,
// więc w rozmowie krąży tylko on, a rysuje go ekran i kartka do druku. Format wyniku jest ten sam co w tresci/kolorowanki.js: p to pola od tyłu do przodu, k to kreski i oczka.
import { BOHATEROWIE, DODATEK, glowaCzlowieka, MIEJSCA, NA_GLOWIE } from '../tresci/rysunki-czesci.js';
import { naId, nazwa, zId } from './czyta-rysunek.js';
import { el, gwiazda, lustro, pr, przeksztalc, ramka, serce, splaszcz, wSrodku, zloz as napis } from './sciezka.js';

export * from './czyta-rysunek.js';

const los0 = (z) => () => { z = (z + 0x6D2B79F5) | 0; let t = Math.imul(z ^ (z >>> 15), 1 | z); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const skrot = (s) => { let h = 2166136261; for (const z of s) h = Math.imul(h ^ z.charCodeAt(0), 16777619); return h >>> 0; };
const miesz = (los, l) => { const t = [...l]; for (let i = t.length - 1; i > 0; i--) { const j = Math.floor(los() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; } return t; };

// ------------------------------------------------------------------ rysowanie

const MALE = { motyl: .6, pszczola: .55, biedronka: .55, slimak: .6, rybka: .7, jez: .7, myszka: .75, chomik: .75, wiewiorka: .82, zolw: .75, kaczka: .72, kwiatek: .72, lody: .62, tort: .75, pilka: .45, prezent: .55, zaba: .75, grzyb: .6, serduszko: .6, kot: .92, zajaczek: .95, slon: 1.12, dinozaur: 1.15, smok: 1.15, zyrafa: 1.25, wieloryb: 1.15, kon: 1.1, jednorozec: 1.12, mama: 1.2, tata: 1.24, babcia: 1.14, dziadek: 1.18 };
export const LATA = new Set(['motyl', 'pszczola', 'samolot', 'helikopter', 'rakieta', 'delfin', 'rybka', 'rekin', 'wieloryb', 'syrenka', 'osmiornica', 'slonce', 'serduszko']);
const PLYWA = new Set(['delfin', 'rybka', 'rekin', 'wieloryb', 'syrenka', 'osmiornica', 'statek', 'kaczka', 'pingwin', 'zolw', 'zaba']);
const mac = (s, x, y, odbij = 1) => [s * odbij, 0, 0, s, x, y], punkt = ([a, , , d, e, f], x, y) => [a * x + e, d * y + f];
const naKreske = (k, m) => (k.o ? { o: [...punkt(m, k.o[0], k.o[1]), k.o[2] * Math.abs(m[0])] } : przeksztalc(k, m)), naWarstwe = (w, m) => ({ ...w, p: w.p.map((d) => przeksztalc(d, m)), k: w.k.map((d) => naKreske(d, m)) });
const obrys = (w) => ramka(w.flatMap((x) => [...x.p, ...x.k.filter((k) => !k.o)].flatMap((d) => splaszcz(d, 12).flat())));

/** Jeden bohater z dodatkami: { w: warstwy od tyłu, r: ramka, twarze: [[x, y, promień]] } we własnych liczbach. */
function bohater({ id, na }, s) {
  const ma = new Set(na.flatMap((d) => (NA_GLOWIE.has(d) ? [d, 'glowa'] : d === 'szalik' || d === 'peleryna' ? [d, 'szyja'] : [d]))), b = BOHATEROWIE[id]({ ...s, ma }), dod = na.map((d) => DODATEK(d, b.a, s)).filter(Boolean);
  const w = [...dod.map((d) => d.za), { p: (s.jedzie && b.glowa ? [] : b.tyl) || [], k: [] }, { p: b.p, k: b.k }, ...dod.map((d) => ({ ...d.przed, ...(d.oczy ? { oczy: 1 } : {}) }))].filter((x) => x.p.length || x.k.length); return { id, w, r: obrys(w), twarze: b.a.twarz ? [b.a.twarz] : [], a: b.a, gl: b.glowa || glowaCzlowieka(b), naGlowie: dod.filter((d, i) => NA_GLOWIE.has(na[i]) || na[i] === 'okulary').map((d) => ({ ...d.przed, ...(d.oczy ? { oczy: 1 } : {}) })) };
}
const przestaw = (b, m) => ({ ...b, w: b.w.map((w) => naWarstwe(w, m)), twarze: b.twarze.map(([x, y, r]) => [...punkt(m, x, y), r * Math.abs(m[0])]), r: ((q) => [Math.min(q[0], q[2]), q[1], Math.max(q[0], q[2]), q[3]])([...punkt(m, b.r[0], b.r[1]), ...punkt(m, b.r[2], b.r[3])]) });
/** Pasażer siedzi za grzbietem albo za dachem, więc widać go od pasa w górę, a w rakiecie wygląda przez okno. */
function razem(kto, wierzch) {
  if (wierzch.a.okno) { const [x, y, r] = wierzch.a.okno, n = kto.length, w = [...wierzch.w], twarze = []; kto.forEach((b, i) => { const g = b.gl || { p: b.w.flatMap((q) => q.p), k: b.w.flatMap((q) => q.k) }, q = obrys([g]), s = r * (n > 1 ? 1.15 : 1.62) / Math.max(q[2] - q[0], (q[3] - q[1]) * .95), m = mac(s, x - (q[0] + q[2]) / 2 * s + (n > 1 ? (i ? 1 : -1) * r * .5 : 0), y - (q[1] + q[3]) / 2 * s); w.push(naWarstwe({ p: g.p, k: g.k }, m), ...b.naGlowie.map((d) => naWarstwe(d, m))); twarze.push(...b.twarze.map(([a, c, z]) => [...punkt(m, a, c), z * s])); }); return { id: wierzch.id, w, r: obrys(w), twarze, a: wierzch.a }; }
  const [x, y, ile = .62] = wierzch.a.siodlo, szer = wierzch.r[2] - wierzch.r[0], n = kto.length, w = [], twarze = []; kto.forEach((b, i) => { const s = Math.min(ile * (n > 1 ? .8 : 1) * (szer / 200), .62 * szer / (b.r[2] - b.r[0]) / (n > 1 ? 1.4 : 1)), pas = 148, sr = ((b.a.szyja?.[0] ?? (b.r[0] + b.r[2]) / 2)), q = przestaw(b, mac(s, x - sr * s + (n > 1 ? (i ? 1 : -1) * szer * .16 : 0), y + 8 - pas * s)); w.push(...q.w); twarze.push(...q.twarze); }); w.push(...wierzch.w);
  return { id: wierzch.id, w, r: obrys(w), twarze: [...twarze, ...wierzch.twarze], a: wierzch.a };
}

const nachodzi = (a, b, m = 0) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0]) + m) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]) + m);
/** Ustawia bohaterów na kartce, każdego w jego własnym miejscu. Zwraca przestawionych, od lewej. */
function ustaw(l, { ziemia, odsun, st, pole: [L, G, P, D], lataja, fala }, los) {
  const miara = (b) => [b.r[2] - b.r[0], b.r[3] - b.r[1]], n = l.length, wart = (b) => (MALE[b.id] || 1) ** (n > 1 ? .8 : .35), odst = 5, dol = (b) => (fala ? (['delfin', 'rekin', 'rybka'].includes(b.id) ? 164 : b.id === 'wieloryb' ? 178 : D - 10) : lataja(b) ? 0 : ziemia);
  const postaw = (b, s, x0, szer, y0, y1, dolem) => { const [w, h] = miara(b), odbij = b.odbij ? -1 : 1, x = x0 + (szer - w * s) / 2, y = dolem ? y1 - h * s : y0 + (y1 - y0 - h * s) * (.3 + los() * .4); return przestaw(b, mac(s, odbij > 0 ? x - b.r[0] * s : x + b.r[2] * s, y - b.r[1] * s, odbij)); };
  const rzad = (g, x0, x1, y0, y1, maxH) => { if (!g.length) return []; const sz = x1 - x0 - odst * (g.length - 1), wys = y1 - y0; let k = Infinity; const wagi = g.map((b) => { const [w, h] = miara(b), z = wart(b) / Math.max(h, w * .72); k = Math.min(k, Math.min(maxH, wys) / (h * z)); return z; }), suma = g.reduce((q, b, i) => q + miara(b)[0] * wagi[i], 0); k = Math.min(k, sz / suma);
    const luz = (sz - suma * k) / g.length; let x = x0; return g.map((b, i) => { const s = wagi[i] * k, w = miara(b)[0] * s + luz; const stoi = !lataja(b), wy = Math.min(y1, stoi ? dol(b) : y1), o = postaw(b, s, x + (n > 1 && luz > 6 ? (los() - .5) * luz * .3 : 0), w, y0, stoi ? wy + (n > 1 ? Math.round(los() * 4) : 0) : y1 - 6, stoi); x += w + odst; return o; }); };
  const maxH = st === 1 ? 162 : 150; if (n === 1) { const wolno = odsun ? .6 : 1, szer = (P - L) * wolno, [w, h] = miara(l[0]), z = wart(l[0]), naj = Math.min((P - L) * (odsun ? .58 : st === 1 ? .94 : .84) / w, (odsun ? 128 : maxH) / h, (dol(l[0]) || D - 8) - G > 0 ? ((dol(l[0]) || D - 8) - G - 2) / h : 1) * Math.max(.72, z), x0 = odsun ? (los() < .5 ? L : P - szer) : L + (los() - .5) * Math.max(0, P - L - w * naj) * .35; return [postaw(l[0], naj, x0, szer, G + 8, dol(l[0]) || D - 8, !lataja(l[0]))]; }
  const gora = l.filter(lataja), stoja = l.filter((b) => !lataja(b)), A = rzad(l, L + 2, P - 2, G + 6, D - 4, odsun ? 104 : 140), pole = (q) => Math.min(...q.map((b) => Math.sqrt(Math.max(1, (b.r[2] - b.r[0]) * (b.r[3] - b.r[1]))) / wart(b))); if (!gora.length || !stoja.length) return A;
  const B1 = rzad(stoja, L + 2, P - 2, G + 74, D - 4, 104), szczyt = Math.min(...B1.map((b) => b.r[1])), B = [...B1, ...rzad(gora, L + 2, P - 2, G + 8, Math.max(G + 40, szczyt - 4), 80)]; const wolne = B.every((a, i) => B.every((b, j) => i <= j || !nachodzi(a.r, b.r))); return wolne && pole(B) > pole(A) * .92 ? B : A;
}

/** Wycina z kresek to, co leży pod polami następnych warstw, żeby tło nie prześwitywało przez bohaterów. */
function przytnij(k, zaslony) {
  if (!zaslony.length) return [k]; const pod = (x, y) => zaslony.some((z) => x >= z.r[0] && x <= z.r[2] && y >= z.r[1] && y <= z.r[3] && z.l.some((q) => wSrodku(q, x, y))); if (k.o) { const [x, y, r] = k.o; return pod(x, y) || pod(x - r, y) || pod(x + r, y) || pod(x, y - r) || pod(x, y + r) ? [] : [k]; }
  const w = [], cale = []; let zmiana = false; for (const l of splaszcz(k, 2.5)) { let t = []; for (const q of l) { if (pod(q[0], q[1])) { zmiana = true; if (t.length > 1) cale.push(t); t = []; } else t.push(q); } if (t.length > 1) cale.push(t); } if (!zmiana) return [k];
  for (const t of cale) { let d = 0; for (let i = 1; i < t.length; i++) d += Math.hypot(t[i][0] - t[i - 1][0], t[i][1] - t[i - 1][1]); if (d > 2.5) w.push(['M', ...t[0]], ...t.slice(1).map((q) => ['L', ...q])); } return w.length ? [napis(w)] : [];
}
const zaslona = (d) => { const l = splaszcz(d, 5); return { l, r: ramka(l.flat()) }; };

/** Szlaczek dookoła kartki dla starszych. Środek zmniejsza się, żeby nic nie weszło na ramkę. */
function szlaczek(los) {
  const n = 7, g = 13, d = (192 - 2 * g) / n, co = Math.floor(los() * 3), p = [], znak = (x, y, i) => (co === 0 ? (i % 2 ? gwiazda(x, y, 5.2, .5) : el(x, y, 4)) : co === 1 ? (i % 2 ? serce(x, y, 4.4) : `M${x} ${y - 5}L${x + 5} ${y}L${x} ${y + 5}L${x - 5} ${y}Z`) : i % 2 ? el(x, y, 4.6) : `M${x - 5} ${y + 4}L${x} ${y - 5}L${x + 5} ${y + 4}Z`);
  for (let b = 0; b < 4; b++) for (let i = 0; i <= n; i++) { const a = 4 + (i ? g + (i - 1) * d : 0), sz = i ? d : g, [x, y, w, h] = [[a, 4, sz, g], [196 - g, a, g, sz], [200 - a - sz, 196 - g, sz, g], [4, 200 - a - sz, g, sz]][b]; p.push(`M${x} ${y}h${w}v${h}h${-w}Z`, znak(x + w / 2, y + h / 2, i)); } return p;
}

/** Mały obrazek do wybierania: bohater, miejsce albo ozdoba na Pandziczku. { p, k, gr, bl, ramka: viewBox }. */
export function miniatura(rodzaj, id) {
  if (rodzaj === 'gdzie') { const r = zloz({ kto: [], gdzie: id, ziarno: 3, wiek: 4, jazda: false }, { miary: true }); return { p: r.p, k: r.k, gr: 4.2, bl: 2.5, ramka: '2 2 196 196' }; }
  const b = bohater({ id: rodzaj === 'kto' ? id : 'pandziczek', na: rodzaj === 'kto' ? [] : [id] }, { st: 1, poza: 0 }), glowa = rodzaj === 'nasobie' && (NA_GLOWIE.has(id) || id === 'okulary'), [x0, y0, x1, y1] = glowa ? [38, b.r[1], 162, Math.max(112, b.r[1] + 124)] : b.r, m = Math.max(x1 - x0, y1 - y0) * 1.08;
  return { p: b.w.flatMap((w) => w.p), k: b.w.flatMap((w, i) => w.k.flatMap((k) => przytnij(k, b.w.slice(i + 1).flatMap((q) => (q.oczy ? [] : q.p.map(zaslona)))))), gr: m / 52, bl: 3, ramka: `${(x0 + x1 - m) / 2} ${glowa ? y0 - m * .03 : (y0 + y1 - m) / 2} ${m} ${m}` };
}

const pamiec = new Map();
/** Rysunek z zapisu. miary: dokłada pudełka i twarze bohaterów (testy). Null: zły zapis. */
export function zloz(id, { miary = false } = {}) {
  if (!miary && pamiec.has(id)) return pamiec.get(id); const plan = typeof id === 'string' ? zId(id) : id; if (!plan) return null; const klucz = naId(plan), los = los0(skrot(klucz)), st = plan.wiek <= 4 ? 1 : plan.wiek <= 7 ? 2 : 3, s = { st }, zRamka = st === 3 && plan.kto.length < 3 && plan.ziarno % 2 === 0;
  const m = MIEJSCA[plan.gdzie](s), pozy = new Map(), osoby = plan.kto.map((b, i) => { const nr = plan.jazda ? +(i === plan.kto.length - 1) : pozy.get(b.id) ?? (plan.ziarno + i) % 2; pozy.set(b.id, 1 - nr); return bohater(b, { ...s, poza: nr, pasazer: plan.jazda && i === plan.kto.length - 1, jedzie: plan.jazda && i < plan.kto.length - 1 }); }); let grupy = plan.jazda && (osoby.at(-1).a.siodlo || osoby.at(-1).a.okno) ? [razem(osoby.slice(0, -1), osoby.at(-1))] : osoby;
  grupy = grupy.map((b) => ({ ...b, odbij: los() < .5 && !['kot', 'pies'].includes(b.id) ? 1 : 0 })); if (grupy.length > 1) { grupy = miesz(los, grupy); grupy.forEach((b, i) => { const str = b.a.strona || 0; b.odbij = str ? (i === 0 ? str < 0 : i === grupy.length - 1 ? str > 0 : b.odbij) : b.odbij; }); }
  const lataja = (b) => (plan.gdzie === 'dno' ? PLYWA.has(b.id) || LATA.has(b.id) : plan.gdzie === 'chmury' || plan.gdzie === 'kosmos' ? LATA.has(b.id) || b.id === 'superbohater' : LATA.has(b.id)) && !(m.fala && PLYWA.has(b.id)), stoja = ustaw(grupy, { ziemia: m.ziemia, odsun: m.odsun, st, pole: [6, 6, 194, 194], lataja, fala: !!m.fala }, los);
  // na morzu ten, kto nie pływa, dostaje koło ratunkowe, a fale zakrywają nogi
  const przedFala = []; if (m.fala) for (const b of stoja) if (!lataja(b) && !PLYWA.has(b.id) && !b.w.some((w) => w.kolo)) { const sr = (b.r[0] + b.r[2]) / 2, y = 156, r = Math.min(sr - 6, 194 - sr, (b.r[2] - b.r[0]) * .42 + 9), g = Math.max(8, r * .2); przedFala.push({ p: [`M${sr - r} ${y}C${sr - r} ${y - g * 1.1} ${sr - r + g} ${y - g * 1.3} ${sr - r + g * 1.5} ${y - g * .7}Q${sr} ${y + g * .9} ${sr + r - g * 1.5} ${y - g * .7}C${sr + r - g} ${y - g * 1.3} ${sr + r} ${y - g * 1.1} ${sr + r} ${y}C${sr + r} ${y + g * 2.2} ${sr - r} ${y + g * 2.2} ${sr - r} ${y}Z`, ...(st > 1 ? [-1, 1].map((q) => `M${sr + q * r * .28} ${y + g * .1}L${sr + q * r * .55} ${y - g * .15}L${sr + q * r * .6} ${y + g * 1.3}L${sr + q * r * .3} ${y + g * 1.6}Z`) : [])], k: [] }); }
  // ozdoby: każda szuka miejsca, w którym najmniej przeszkadza
  const pudla = stoja.map((b) => b.r), ozdoby = { tyl: [], niebo: [], przod: [] }, zajete = [...pudla]; const ile = { niebo: [2, 4, 6][st - 1] + (plan.gdzie === 'zima' && st > 1 ? 4 : 0) - (plan.kto.length > 2 && st < 3 ? 1 : 0), tyl: st === 1 ? 1 : st + (plan.gdzie === 'miasto' ? 2 : 1), przod: [1, 3, 5][st - 1] };
  // rzecz, po której poznaje się miejsce (choinka w lesie, tęcza w chmurach), stoi zawsze: może chować się za bohaterem, byle było ją widać
  const zaslony = stoja.flatMap((b) => b.w.flatMap((w) => (w.oczy ? [] : w.p.map(zaslona)))), widac = (q) => { let n = 0; for (let i = 0; i < 5; i++) for (let j = 0; j < 6; j++) { const x = q[0] + (i + .5) / 5 * (q[2] - q[0]), y = q[1] + (j + .5) / 6 * (q[3] - q[1]); if (!zaslony.some((z) => x >= z.r[0] && x <= z.r[2] && y >= z.r[1] && y <= z.r[3] && z.l.some((c) => wSrodku(c, x, y)))) n++; } return n / 30; };
  const znak = m.niebo[0][0].name === 'teczka' ? ['niebo', m.niebo[0]] : m.tyl.length ? ['tyl', m.tyl[m.glowne ? 0 : Math.floor(los() * Math.min(2, m.tyl.length))]] : null;
  if (znak && stoja.length) { const [strefa, [f, h]] = znak, o = f(s), r0 = obrys([o]); let naj = null; for (const razy of m.odsun ? [1, .85, .7] : [1.05, 1.3, .8, .62]) { const sk = h * razy / (r0[3] - r0[1]), w = (r0[2] - r0[0]) * sk, hh = h * razy; if (w > 170 || hh > 150) continue; for (let i = 0; i < 26; i++) { const x = 8 + i / 25 * (184 - w), g = strefa === 'niebo' ? 10 + los() * 26 : m.horyzont + los() * 5 - hh; if (g < 8) continue; const q = [x, g, x + w, g + hh], v = widac(q), ocena = Math.min(v, .85) * 100 + Math.min(1.1, razy) * 25 + los() * 8; if (!naj || ocena > naj.ocena) naj = { ocena, q, sk, v }; } } if (naj?.v >= .3) { zajete.push(naj.q); ozdoby[strefa].push({ ...naWarstwe(o, mac(naj.sk, naj.q[0] - r0[0] * naj.sk, naj.q[1] - r0[1] * naj.sk)), dol: naj.q[3], nazwa: f.name, znak: 1 }); } }
  for (const strefa of ['tyl', 'niebo', 'przod']) {
    const l = m[strefa], kolej = []; for (let r = 0; r < 9; r++) l.forEach(([f, h, naj], i) => { if (r < naj - (r || ozdoby[strefa][0]?.nazwa !== f.name || naj > 1 ? 0 : 1) && !(st === 1 && h < 12)) kolej.push([f, h, m.glowne && !r && !i && strefa !== 'przod' ? -1 : r * 10 + i * (r ? .1 : 1) + los() * 2.5]); });      // „przy zamku” ma mieć zamek, a „w chmurach” tęczę kolej.sort((a, b) => a[2] - b[2]);
    for (const [f, h] of kolej) {
      if (ozdoby[strefa].length >= ile[strefa]) break; const o = f(s), r0 = obrys([o]), sk = h / (r0[3] - r0[1]) * (st === 1 && h < 45 ? 1.25 : .9 + los() * .2), [w, hh] = [(r0[2] - r0[0]) * sk, (r0[3] - r0[1]) * sk]; let naj = null;
      for (let i = 0; i < 40; i++) {
        const x = 9 + los() * (182 - w), dolY = strefa === 'niebo' ? 0 : strefa === 'tyl' ? m.horyzont + los() * 5 : m.horyzont + hh * .4 + 18 + los() * Math.max(0, 189 - m.horyzont - hh * .4 - 18), Y = strefa === 'niebo' ? 9 + (plan.gdzie === 'urodziny' ? 36 : 0) + los() * Math.max(4, (plan.gdzie === 'kosmos' || plan.gdzie === 'dno' ? m.horyzont - 22 : m.horyzont - 34) - hh) : dolY - hh, q = [x, Y, x + w, Y + hh]; if (q[3] > 191) continue; let kara = 0, pole = w * hh;
        for (const z of zajete) kara += nachodzi(q, z, strefa === 'tyl' ? 0 : 4) * (strefa === 'tyl' && pudla.includes(z) ? 1 : 3); for (const b of stoja) for (const [a, c, rr] of b.twarze) if (strefa !== 'przod' && w * hh < 1500 && nachodzi(q, [a - rr, c - rr, a + rr, c + rr])) kara += pole; if (kara > pole * (strefa === 'tyl' ? (h > 75 ? .5 : .3) : .02)) continue;
        const blisko = Math.min(60, ...zajete.map((z) => Math.hypot(Math.max(0, z[0] - q[2], q[0] - z[2]), Math.max(0, z[1] - q[3], q[1] - z[3])))), ocena = -kara / pole * 60 + blisko * (strefa === 'niebo' ? .6 : .3) + los() * 6; if (!naj || ocena > naj.ocena) naj = { ocena, q };
      }
      if (!naj) continue; zajete.push(naj.q); ozdoby[strefa].push({ ...naWarstwe(o, mac(sk, naj.q[0] - r0[0] * sk, naj.q[1] - r0[1] * sk)), dol: naj.q[3], nazwa: f.name });
    }
  }
  ozdoby.przod.sort((a, b) => a.dol - b.dol); const tlo = [{ p: m.p, k: m.k }, ...ozdoby.niebo, ...ozdoby.tyl, ...ozdoby.przod]; let warstwy = [...tlo.map((w) => ({ ...w, tlo: 1 })), ...stoja.flatMap((b) => b.w), ...przedFala, ...(m.fala ? m.fala.map((d) => ({ p: [d], k: [], tlo: 0 })) : [])];
  let ramkaP = []; if (zRamka) { const q = (200 - 34) / 192, M = [q, 0, 0, q, 100 - 100 * q, 100 - 100 * q]; warstwy = warstwy.map((w) => naWarstwe(w, M)); ramkaP = szlaczek(los); stoja.forEach((b, i) => { stoja[i] = { ...b, r: [...punkt(M, b.r[0], b.r[1]), ...punkt(M, b.r[2], b.r[3])], twarze: b.twarze.map(([x, y, r]) => [...punkt(M, x, y), r * q]) }; }); }
  // kropki i kępki trawy, które wypadły przy samym bohaterze, znikają w całości zamiast wystawać po kawałku
  const drobne = (x) => (x.o ? 3 : 0) || (() => { const r = ramka(splaszcz(x).flat()); return r[2] - r[0] < 34 && r[3] - r[1] < 34 ? 4 : -1; })(), wolne = (x, z) => { const d = drobne(x); if (d < 0) return true; const r = x.o ? [x.o[0], x.o[1], x.o[0], x.o[1]] : ramka(splaszcz(x).flat()); return !z.some((q) => nachodzi([r[0] - d, r[1] - d, r[2] + d, r[3] + d], q.r)); };
  const p = [], k = [], kt = [], zas = warstwy.map((w) => (w.oczy ? [] : w.p.map(zaslona))), okulary = warstwy.map((w) => (w.oczy ? w.p.map(zaslona) : [])); let nTlo = 0; warstwy.forEach((w, i) => { const dalej = zas.slice(i + 1).flat(), szkla = okulary.slice(i + 1).flat(); p.push(...w.p); if (w.tlo) nTlo += w.p.length; for (const x of w.k) if (!i && !wolne(x, dalej)) continue; else (w.tlo ? kt : k).push(...przytnij(x, x.o ? dalej : [...dalej, ...szkla])); });
  const rys = { id: klucz, ...(plan.kto.length ? nazwa(plan) : {}), od: plan.wiek, p: [...p, ...ramkaP], k: [...kt, ...k], tlo: nTlo, tk: kt.length, gr: st === 1 ? 2.3 : st === 2 ? (plan.kto.length > 2 ? 1.6 : 1.8) : 1.4, bl: 1.9 }; if (miary) return { ...rys, bohaterowie: stoja.map(({ id: b, r, twarze }) => ({ id: b, r, twarze })), nTlo, ma: tlo.map((w) => w.nazwa).filter(Boolean) };
  if (pamiec.size > 12) pamiec.delete(pamiec.keys().next().value); pamiec.set(klucz, rys); if (id !== klucz && typeof id === 'string') pamiec.set(id, rys); return rys;
}
