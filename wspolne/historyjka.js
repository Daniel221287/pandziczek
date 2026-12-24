// Obrazkowa historyjka: dziecko opowiada, a Pandziczek układa z tego obrazki. „Kot babci wskoczył na choinkę!” ➜ 🐱 👵 🎄
import { uprosc } from './tekst.js';
import { czujka } from './czujka.js';
import { obrazek } from './pokaz.js';
import { PO_NIEMIECKU } from '../tresci/niemiecki.js';
import { DO_HISTORYJEK, NIE_DO_HISTORYJEK, JADALNE, DO_PICIA, ZWYKLE_SLOWA, NIE_RAZEM, PANI_ZE_SZKOLY, HISTORYJKI, HISTORYJKI_DUZE, JEDNA, JEDNA_DUZE, CO_DALEJ, COS_JESZCZE, DZIALO_SIE, KONIEC_HISTORYJKI, SLUCHAM_DALEJ } from '../tresci/historyjki.js';

const cale = (w) => new RegExp(`^(?:${w})$`), RZECZY = DO_HISTORYJEK.map(([n, znak, de, w, r]) => ({ n, znak, de, w: cale(w), dwa: w.split('|').filter((x) => x.includes(' ')), r })), ZWYKLE = ZWYKLE_SLOWA.map(cale);
/** „nie umie”, „nie mogę się doczekać”: jedyne „nie”, przy których wszystko jest w porządku. */
const ZWYKLE_NIE = /\bnie (?=(?:umie|umiem|pada|padal\w*)\b)|\bnie (?:moge|moglem|moglam|mozemy) sie doczekac\b|\bnie ma (?=(?:sniegu|slonca|deszczu)\b)/g;
const JE = /\b(?:zjem\w*|zjad\w*|jem|jemy|jedz\w*|jadl\w*|je|smakowal\w*|smakuje)\b/, PIJE = /\b(?:pije|pijemy|pilam|pilem|pilismy|wypil\w*)\b/, OKNO = /^okn\w*$/, SPI = /\b(?:spi|spia|spal|spala|spaly|drzemie|chrapie)\b/;

/** „pingwinach”, „królikiem”, „w samolocie”: odmiana, której nie ma w słowniczku. */
const KONCE = [['iach', ''], ['ach', ''], ['iami', ''], ['ami', ''], ['kiem', 'k'], ['giem', 'g'], ['iem', ''], ['em', ''], ['iom', ''], ['om', ''], ['owi', ''], ['ow', ''], ['dzie', 'd'], ['cie', 't'], ['rze', 'r'], ['nie', 'n'], ['ku', 'k']];
const zKoncowka = (s, u) => { for (const [k, na] of KONCE) if (s.endsWith(k) && s.length - k.length + na.length >= 3) { const r = s.slice(0, -k.length) + na; for (const f of [r, r + 'a', r + 'o']) { const o = obrazek(f, u); if (o) return o; } } return null; };

/** Rzeczy z obrazkami, które padły w zdaniu, w kolejności: [{ n: 'kot', znak: '🐱', de: 'Katze', r: 'z' }, …]; l.znane: wszystkie rozpoznane słowa, także powtórzone. */
export function rzeczyZe(tekst) {
  const surowe = String(tekst ?? '').split(/[^\p{L}\d]+/u).filter(Boolean), u = surowe.map(uprosc).join(' '), l = []; l.znane = new Set();
  for (const s0 of surowe) {
    const s = uprosc(s0); if (s === 'mamy' || s === 'mam' || s === 'pan') continue;
    const x = RZECZY.find((y) => y.dwa.some((d) => (' ' + u + ' ').includes(' ' + d + ' ') && d.split(' ').includes(s))) || RZECZY.find((y) => y.w.test(s)), o = x ? null : /^paczk/.test(s) && !/[ąĄ]/.test(s0) ? null : obrazek(s, u) || zKoncowka(s, u);
    const r = x || (o && !NIE_DO_HISTORYJEK.test(o[0]) && { n: o[0], znak: o[1], de: PO_NIEMIECKU.get(o[0]), r: JADALNE.test(o[0]) ? 'j' : DO_PICIA.test(o[0]) ? 'p' : '' });
    if (r) { l.znane.add(s); if (!l.some((y) => y.n === r.n || y.znak === r.znak)) l.push({ n: r.n, znak: r.znak, de: r.de, r: r.r || '' }); }
  }
  return l;
}

/** Zna każde słowo i nic nie budzi wątpliwości? Tylko wtedy wolno się cieszyć. */
export function zwyklaOpowiesc(tekst, l = rzeczyZe(tekst)) {
  const surowe = String(tekst ?? '').split(/[^\p{L}\d]+/u).filter(Boolean), u = surowe.map(uprosc).join(' ').replace(ZWYKLE_NIE, ' ').replace(/ +/g, ' ').trim(), tok = u.split(' '); if (tok.length < 2 || tok.length > 18 || /\?/.test(tekst)) return false;
  const imiona = new Set(surowe.slice(1).filter((s) => /^\p{Lu}\p{Ll}{2,}$/u.test(s)).map(uprosc)), spi = SPI.test(u) && !l.some((x) => x.r === 'o') && l.some((x) => x.r === 'z');
  if (NIE_RAZEM.some((r) => r.test(u)) || (/\bpani[a]?\b/.test(u) && !PANI_ZE_SZKOLY.test(u))) return false;
  if ((JE.test(u) && l.some((x) => !/[ojp]/.test(x.r) && x.n !== 'stół')) || (PIJE.test(u) && !l.some((x) => x.r === 'p'))) return false;
  if (!tok.every((s) => l.znane.has(s) || ZWYKLE.some((r) => r.test(s)) || imiona.has(s) || (spi && SPI.test(s)) || (OKNO.test(s) && /\bwidz\w*/.test(u)) || (/^nocy$/.test(s) && /\bsnieg\w*/.test(u) && !l.some((x) => x.r === 'o')) || (/^schowal\w*$/.test(s) && l.some((x) => x.r === 'z') && !l.some((x) => x.r === 'o')))) return false;
  return czujka(tekst) === 0;
}

/** Obrazki do zdania, na które Pandziczek ma już gotową reakcję („Mniam, mniam!” ➜ 🥞🍓). */
export const obrazkiDo = (tekst) => { const l = rzeczyZe(tekst).slice(0, 4), z = l.map((x) => x.znak); return l.some((x) => x.r !== 'o') ? (z.length > 1 ? z : z[0]) : null; };

const CZEKA = (zPytaniem) => ({ typ: 'rozmowka', temat: 'historyjka', historia: 1, ...(zPytaniem ? { zPytaniem: 1 } : {}) });
const wylicz = (l, i) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} ${i} ${l.at(-1)}` : l[0]);
/** Odpowiedź z obrazkami albo null, gdy choć jedno słowo jest nieznane. m: Mózg; losuj(nazwa, lista) wybiera bez powtórek. */
export function historyjka(m, tekst, losuj) {
  const l = rzeczyZe(tekst); if (!l.some((x) => x.r !== 'o') || !zwyklaOpowiesc(tekst, l)) return null;
  const duze = m.grupa === 'duze', q = l.slice(0, 4), sam = q.length < 2, [t, de] = losuj(sam ? 'historyjka-1' : 'historyjka', duze ? (sam ? JEDNA_DUZE : HISTORYJKI_DUZE) : sam ? JEDNA : HISTORYJKI);
  const pytam = m.wolnoPytac() && losuj('historyjka-pyta', [1, 0]), dzialo = DZIALO_SIE.test(uprosc(tekst)), [p, pDe] = pytam ? losuj(dzialo ? 'historyjka-dalej' : 'historyjka-jeszcze', dzialo ? CO_DALEJ : COS_JESZCZE) : [null, ''];
  const tlum = m.de && q.every((x) => x.de) ? { j: 'de', t: de.replace('{l}', wylicz(q.map((x) => x.de), 'und')) + (pDe ? ' ' + pDe : '') } : null;
  return m.mow(t.replace('{l}', wylicz(q.map((x) => x.n), 'i')), { zrodlo: 'historyjka', nastroj: 'radosc', gest: 'podskok', obrazek: q.length > 1 ? q.map((x) => x.znak) : q[0].znak, tlum, p, czeka: CZEKA(!!p) });
}
/** „A co było dalej?” „Nic.” */
export const koniecHistoryjki = (m, losuj) => m.mow(losuj('historyjka-k', KONIEC_HISTORYJKI), { zrodlo: 'historyjka', nastroj: 'radosc', gest: 'kiwnij' });
/** „Opowiesz mi o tym coś jeszcze?” „Tak!” */
export const dalejHistoryjka = (m, losuj) => m.mow(losuj('historyjka-s', SLUCHAM_DALEJ), { zrodlo: 'historyjka', nastroj: 'radosc', gest: 'sluchawki', zachec: true, czeka: CZEKA(false) });
