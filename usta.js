// Ruch pyszczka i podświetlanie słów: z tekstu, z prawdziwego dźwięku i (gdy są) z wizemów syntezatora.
// Czyste funkcje, bez DOM, więc da się je sprawdzić testem.
import { doCzytania } from './wspolne/tekst.js';

const DWUZNAKI = { sz: 'sz', cz: 'sz', rz: 'sz', dż: 'sz', dź: 's', dz: 's', ch: 'k', si: 's', ci: 's', zi: 's', ni: 'l' };
const LITERY = { a: 'a', ą: 'o', e: 'e', ę: 'e', i: 'i', y: 'y', o: 'o', ó: 'u', u: 'u', j: 'i', ł: 'u', m: 'm', b: 'm', p: 'm', f: 'f', w: 'f', v: 'f', s: 's', z: 's', c: 's', ś: 's', ć: 's', ź: 's', ż: 'sz',
  l: 'l', n: 'l', ń: 'l', t: 'l', d: 'l', r: 'r', k: 'k', g: 'k', h: 'k', x: 'k', q: 'k' };
const SAMOGLOSKI = 'aąeęioóuy', WAGA = { sz: .75, m: .6, u: .5 };

/** Tekst -> kolejne kształty: { k, w (względny czas), s (numer słowa albo -1), pauza } oraz położenia słów w tekście. */
export function zTekstu(tekst) {
  const t = String(tekst), el = [], slowa = [];
  for (const m of t.matchAll(/[\p{L}\d]+(?:[-'’][\p{L}\d]+)*|[^\p{L}\d]+/gu)) {
    const s = m[0];
    if (!/[\p{L}\d]/u.test(s)) { if (el.length) { const w = /[.!?…]/.test(s) ? 3 : /[,;:—–]/.test(s) ? 1.6 : 0; if (w) el.push({ k: 'cisza', w, s: -1, pauza: w }); } continue; }
    const nr = slowa.length, l = (/\d/.test(s) ? doCzytania(s) : s).toLowerCase(); slowa.push({ od: m.index, do: m.index + s.length });
    for (let i = 0; i < l.length; i++) {
      const dw = l.slice(i, i + 2);
      if (DWUZNAKI[dw]) {                                      // „ci”, „ni” przed samogłoską to jedna głoska, przed spółgłoską dwie
        el.push({ k: DWUZNAKI[dw], w: .65, s: nr }); i++;
        if (dw[1] === 'i' && !SAMOGLOSKI.includes(l[i + 1] || '-')) el.push({ k: 'i', w: 1, s: nr });
        continue;
      }
      const z = l[i], k = LITERY[z] || (/\d/.test(z) ? 'e' : null); if (!k) continue;
      el.push({ k, w: SAMOGLOSKI.includes(z) ? (i === l.length - 1 ? 1.15 : 1) : WAGA[k] || .5, s: nr });
    }
  }
  while (el.length && el[el.length - 1].pauza) el.pop();
  return { el, slowa };
}

/** Obwiednia głośności co 10 ms, znormalizowana do 0..1. */
export function obwiednia(probki, hz, co = 10) {
  const n = Math.max(1, Math.round((hz * co) / 1000)), w = new Float32Array(Math.ceil(probki.length / n)); let max = 1e-6;
  for (let i = 0; i < w.length; i++) { let s = 0, d = Math.min(probki.length, (i + 1) * n); for (let j = i * n; j < d; j++) s += probki[j] * probki[j]; w[i] = Math.sqrt(s / Math.max(1, d - i * n)); if (w[i] > max) max = w[i]; }
  for (let i = 0; i < w.length; i++) w[i] /= max;
  return { co, w };
}

/** Kawałki mowy i przerwy w nagraniu (ms). */
export function kawalkiDzwieku({ co, w }, prog = .07, minPrzerwa = 110) {
  const g = []; let od = -1, ost = -1;
  for (let i = 0; i < w.length; i++) if (w[i] > prog) { if (od < 0) od = i; else if ((i - ost) * co > minPrzerwa) { g.push([od * co, (ost + 1) * co]); od = i; } ost = i; }
  if (od >= 0) g.push([od * co, (ost + 1) * co]);
  return g;
}

/** Rozkłada kształty i słowa na osi czasu. ob = obwiednia nagrania albo null (wtedy samo tempo z ms). */
export function osCzasu(tekst, { ms, ob = null, wizemy = null } = {}) {
  const { el, slowa } = zTekstu(tekst), kl = [], czasy = slowa.map(() => null);
  if (!el.length) return { klatki: [[0, 'cisza']], slowa: [], ms: ms || 0 };
  let kaw = ob ? kawalkiDzwieku(ob) : [[0, ms]]; if (!kaw.length) kaw = [[0, ms]];
  // łączymy najdłuższe przerwy w dźwięku z najmocniejszymi przerwami w tekście
  const pauzy = el.map((e, i) => (e.pauza ? { i, w: e.pauza } : null)).filter(Boolean), przerwy = kaw.slice(1).map((k, i) => ({ i, d: k[0] - kaw[i][1] })), K = Math.min(pauzy.length, przerwy.length);
  const wp = new Set([...pauzy].sort((a, b) => b.w - a.w || a.i - b.i).slice(0, K).map((p) => p.i)), wd = [...przerwy].sort((a, b) => b.d - a.d).slice(0, K).map((p) => p.i).sort((a, b) => a - b);
  const odc = []; let a = 0; for (const i of wd) { odc.push([kaw[a][0], kaw[i][1]]); a = i + 1; } odc.push([kaw[a][0], kaw[kaw.length - 1][1]]);
  const grupy = [[]]; el.forEach((e, i) => (wp.has(i) ? grupy.push([]) : grupy[grupy.length - 1].push(e)));
  grupy.forEach((g, n) => {
    const [od, doo] = odc[Math.min(n, odc.length - 1)], suma = g.reduce((s, e) => s + e.w, 0) || 1; let t = od;
    for (const e of g) { const d = ((doo - od) * e.w) / suma; kl.push([Math.round(t), e.k]); if (e.s >= 0) { if (!czasy[e.s]) czasy[e.s] = [t, t + d]; else czasy[e.s][1] = t + d; } t += d; }
    kl.push([Math.round(doo), 'cisza']);
  });
  const klatki = wizemy?.length ? wizemy : kl;
  return { klatki, slowa: slowa.map((s, i) => ({ ...s, t0: Math.round(czasy[i]?.[0] ?? 0), t1: Math.round(czasy[i]?.[1] ?? 0) })), ms: ms || kaw[kaw.length - 1][1], ob };
}

/** Odczyt osi w chwili t (ms): kształt ust, siła otwarcia i numer słowa. */
export class Odczyt {
  constructor(os) { this.os = os; this.i = 0; this.s = -1; }
  w(t) {
    const { klatki, slowa, ob } = this.os; if (this.i && klatki[this.i][0] > t) this.i = 0;
    while (this.i + 1 < klatki.length && klatki[this.i + 1][0] <= t) this.i++;
    let sila = 1; if (ob) { const j = Math.min(ob.w.length - 1, Math.max(0, Math.round(t / ob.co))); sila = Math.min(1, Math.pow(ob.w[j] || 0, .55) * 1.15); if ((ob.w[j] || 0) < .05) sila = 0; }
    let s = -1; for (let k = 0; k < slowa.length && slowa[k].t0 <= t + 40; k++) s = k;
    return { ksztalt: klatki[this.i][0] <= t ? klatki[this.i][1] : 'cisza', sila, slowo: s };
  }
}

/** Szacowany czas mówienia, gdy nie ma nagrania (ms). */
export const czasMowy = (tekst, tempo = 1) => { const { el } = zTekstu(tekst); return Math.max(500, Math.round((el.reduce((s, e) => s + e.w, 0) * 92) / tempo)); };
