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
    const nr = slowa.length, l = (/\d/.test(s) ? doCzytania(s) : s).toLowerCase(), dlugo = /(\p{L})\1\1/u.test(l) ? 2.4 : 1; slowa.push({ od: m.index, do: m.index + s.length });
    for (let i = 0; i < l.length; i++) {
      const dw = l.slice(i, i + 2);
      if (DWUZNAKI[dw]) {                                      // „ci”, „ni” przed samogłoską to jedna głoska, przed spółgłoską dwie
        el.push({ k: DWUZNAKI[dw], w: .65, s: nr }); i++;
        if (dw[1] === 'i' && !SAMOGLOSKI.includes(l[i + 1] || '-')) el.push({ k: 'i', w: 1, s: nr });
        continue;
      }
      const z = l[i], k = LITERY[z] || (/\d/.test(z) ? 'e' : null); if (!k) continue;
      el.push({ k, w: SAMOGLOSKI.includes(z) ? (i === l.length - 1 ? 1.15 : 1) * dlugo : (WAGA[k] || .5) * dlugo, s: nr });      // „Hmmm” i „Ooo” ciągną się dłużej niż zwykłe litery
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
  return { co: n * 1000 / hz, w };  // np. 5 ms przy 44,1 kHz to 220,5 próbki
}

/** Kawałki mowy i przerwy w nagraniu (ms). */
export function kawalkiDzwieku({ co, w }, prog = .07, minPrzerwa = 110) {
  const g = []; let od = -1, ost = -1;
  for (let i = 0; i < w.length; i++) if (w[i] > prog) { if (od < 0) od = i; else if ((i - ost) * co > minPrzerwa) { g.push([od * co, (ost + 1) * co]); od = i; } ost = i; }
  if (od >= 0) g.push([od * co, (ost + 1) * co]);
  return g;
}

/** Rozkłada kształty i słowa na osi czasu. ob = obwiednia nagrania albo null (wtedy samo tempo z ms). */
export function osCzasu(tekst, { ms, ob = null, wizemy = null, rytm = false } = {}) {
  const { el, slowa } = zTekstu(tekst), kl = [], czasy = slowa.map(() => null);
  if (!el.length) return { klatki: [[0, 'cisza']], slowa: [], ms: ms || 0 };
  const kaw = (ob && kawalkiDzwieku(ob).length ? kawalkiDzwieku(ob) : [[0, ms]]), od0 = kaw[0][0], do0 = kaw[kaw.length - 1][1];
  // Które przerwy w dźwięku to które miejsca w tekście. Liczy się i znak w zdaniu, i to, czy mowa między nimi ma rozsądne tempo.
  const suma = [0]; for (const e of el) suma.push(suma.at(-1) + (e.pauza ? 0 : e.w)); const calosc = suma.at(-1) || 1, mowa = kaw.reduce((s, k) => s + k[1] - k[0], 0), tempo = mowa / calosc;
  const miejsca = []; el.forEach((e, i) => { if (e.pauza) miejsca.push({ i, w: suma[i], kara: 0 }); else if (i && !el[i - 1].pauza && el[i - 1].s !== e.s) miejsca.push({ i, w: suma[i], kara: 1.6 }); });
  const cisza = (n) => kaw[n + 1][0] - kaw[n][1], glosu = [0]; for (const [x, y] of kaw) glosu.push(glosu.at(-1) + y - x);
  const odcinek = (dt, w) => { const ma = w * tempo; return ((dt - ma) / (90 + .22 * ma)) ** 2; }, G = kaw.length - 1, L = [{ g: -1, m: -1, k: 0, z: null }];
  for (let g = 0; g < G; g++) for (let m = 0; m < miejsca.length; m++) {
    let naj = null; for (const s of L) if (s.g < g && s.m < m) { let k = s.k + odcinek(glosu[g + 1] - glosu[s.g + 1], miejsca[m].w - (s.m < 0 ? 0 : miejsca[s.m].w)) + miejsca[m].kara; for (let x = s.g + 1; x < g; x++) k += cisza(x) / 130; for (let x = s.m + 1; x < m; x++) if (!miejsca[x].kara) k += .7; if (!naj || k < naj.k) naj = { g, m, k, z: s }; }
    if (naj) L.push(naj);
  }
  let kon = null; for (const s of L) { let k = s.k + odcinek(glosu[G + 1] - glosu[s.g + 1], calosc - (s.m < 0 ? 0 : miejsca[s.m].w)); for (let x = s.g + 1; x < G; x++) k += cisza(x) / 130; for (let x = s.m + 1; x < miejsca.length; x++) if (!miejsca[x].kara) k += .7; if (!kon || k < kon.k) kon = { k, z: s }; }
  const wezly = []; for (let s = kon.z; s && s.g >= 0; s = s.z) wezly.unshift(s);
  // Przy liczeniu „Raz, dwa…” każde krótkie słowo może trwać dłużej,
  // niż wynika z liczby liter. Gdy wszystkie znaki mają wyraźne odpowiedniki
  // w dźwięku, dopasuj je po kolei zamiast pomijać pierwszy liczebnik.
  if (rytm && ob) {
    const znaki = miejsca.flatMap((p, m) => p.kara ? [] : [m]);
    const cisze = kawalkiDzwieku(ob, .012, 190).slice(1);
    if (znaki.length >= 2 && cisze.length === znaki.length && !znaki.every(m => wezly.some(w => w.m === m))) {
      const oddechy = cisze.map(([t], i) => ({
        m: znaki[i], g: kaw.findIndex(([a, b], j) => j > 0 && a >= t - 30 && b >= t) - 1
      }));
      if (oddechy.every(({ g }, i) => g >= 0 && (!i || g > oddechy[i - 1].g))) {
        wezly.splice(0, wezly.length, ...oddechy);
      }
    }
  }
  let poprz = { i: 0, t: od0 };
  for (const s of [...wezly, null]) {
    const doI = s ? miejsca[s.m].i : el.length, doT = s ? kaw[s.g][1] : do0, g = el.slice(poprz.i, doI), razem = g.reduce((x, e) => x + (e.pauza ? 0 : e.w), 0) || 1; let t = poprz.t;
    for (const e of g) { if (e.pauza) continue; const d = ((doT - poprz.t) * e.w) / razem; kl.push([Math.round(t), e.k]); if (!czasy[e.s]) czasy[e.s] = [t, t + d]; else czasy[e.s][1] = t + d; t += d; }
    kl.push([Math.round(doT), 'cisza']); if (s) poprz = { i: doI, t: kaw[s.g + 1][0] };
  }
  const klatki = wizemy?.length ? wizemy : kl;
  return { klatki, slowa: slowa.map((s, i) => ({ ...s, t0: Math.round(czasy[i]?.[0] ?? 0), t1: Math.round(czasy[i]?.[1] ?? 0) })), ms: ms || do0, ob };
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
