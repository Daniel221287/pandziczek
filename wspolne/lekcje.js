// Pomoc w lekcjach bez zgadywania: pisownia, litery, sylaby, rymy, liczby, miary, figury i zadania z treścią.
// Liczy program, a słowa pochodzą ze sprawdzonych list (tresci/polski.js, słowniczek, zwierzęta, kraje). Czego tu nie ma, tego Pandziczek nie zmyśla.
import { uprosc, liczbyW, slownie, odmien } from './tekst.js';
import { porzadkowy } from './czytanie.js';
import { wielka, wyjasnij, policz, SLOWNIE_D, ULAMKOWE } from './matematyka.js';
import { TRUDNE, TAK_SAMO, DO_RYMU, FIGURY, BRYLY, MIARY, PO_KAWALKU, REGULY, PRZECIWNE } from '../tresci/polski.js';
import { CECHY, CZYNNOSCI, RZECZY, SLOWNICZEK } from '../tresci/slowniczek.js';
import { WIECEJ_OBRAZKOW } from '../tresci/obrazki.js';
import { DOMY } from '../tresci/domy.js';
import { KRAJE } from '../tresci/kraje.js';
import { MIASTA } from '../tresci/miejsca.js';
import { NAZWY_LITER } from '../tresci/zabawy.js';

// ------------------------------------------------------------------ słowa

const ZNACZEK = /[^\p{L}\d]+/u, jedno = (n) => !/[\s-]/.test(n);
const ZWIERZETA = Object.values(DOMY).map((x) => x.n[0]).filter(jedno), PANSTWA = Object.values(KRAJE).map((x) => x[0]).filter(jedno), MIEJSCOWOSCI = MIASTA.map((x) => x[0]).filter(jedno), PRZEDMIOTY = RZECZY.map((x) => x[0]).filter(jedno);
/** Wszystkie słowa, których pisowni jesteśmy pewni. */
export const SPIS = new Map(); for (const s of [...TRUDNE.map((x) => x[0]), ...TAK_SAMO.flat().map((x) => x[0]), ...SLOWNICZEK.flatMap((x) => x[0].split(' ')), ...WIECEJ_OBRAZKOW.flatMap((x) => x[0].split(' ')), ...ZWIERZETA, ...PANSTWA, ...MIEJSCOWOSCI, ...DO_RYMU, 'Pandziczek', 'szafa']) { const k = s.toLowerCase(); if (!SPIS.has(k)) SPIS.set(k, s); }
const KLOPOT = new Map(TRUDNE.map(([s, r]) => [s.toLowerCase(), r]));

/** Tak samo zapisane po usłyszeniu: „hleb” i „chleb”, „gura” i „góra”, „kompać” i „kąpać”. Dźwięczne i bezdźwięczne w środku zostają różne („kura” to nie „góra”). */
export function brzmi(s) {
  return s.toLowerCase().replace(/ch/g, 'h').replace(/rz/g, 'ż').replace(/ó/g, 'u').replace(/([ptkh])ż/g, '$1sz').replace(/ą(?=[bp])/g, 'om').replace(/ę(?=[bp])/g, 'em').replace(/ą(?=[^lł]|$)/g, 'on').replace(/ę$/, 'e').replace(/ę(?=[^lł])/g, 'en')
    .replace(/([ptksczśćh])w/g, '$1f').replace(/dź$/, 'ć').replace(/b$/, 'p').replace(/d$/, 't').replace(/g$/, 'k').replace(/w$/, 'f').replace(/ż$/, 'sz').replace(/ź$/, 'ś').replace(/z$/, 's');
}
const goly = (s) => uprosc(brzmi(s)), spis = (f) => { const m = new Map(); for (const [k, s] of SPIS) { const x = f(k); m.set(x, m.has(x) && m.get(x) !== s ? null : s); } return m; };
let poOgonkach = null, poBrzmieniu = null, poGolym = null;
/** Słowo z naszego spisu, które dziecko miało na myśli, albo null. */
export function znajdzSlowo(s) {
  const k = s.toLowerCase(); if (SPIS.has(k)) return SPIS.get(k); poOgonkach ||= spis(uprosc); poBrzmieniu ||= spis(brzmi); poGolym ||= spis(goly);
  return poBrzmieniu.get(brzmi(k)) || (k === uprosc(k) ? poOgonkach.get(k) || poGolym.get(goly(k)) : null) || null;
}

// Jak głos czyta to, co widać: [[rz|~er zet]]
const LITERKI = { ó: 'o z kreską', u: 'zwykłe u', rz: 'er zet', ż: 'żet z kropką', ch: 'ce ha', h: 'samo ha', sz: 'es zet', ą: 'ą', ę: 'ę' }, jak = (l) => (l === 'u' ? 'zwykłe [[u|~u]]' : l === 'h' ? '[[samo h|~samo ha]]' : LITERKI[l] && LITERKI[l] !== l ? `[[${l}|~${LITERKI[l]}]]` : l);
const nazwa = (l) => ({ ch: 'ce ha', ą: 'ą', ę: 'ę', ć: 'cie', ń: 'eń', ó: 'o z kreską', ź: 'ziet', x: 'iks', v: 'fał', q: 'ku' })[l] || NAZWY_LITER[l.toUpperCase()] || l, litera = (l) => (nazwa(l) === l ? l : `[[${l}|~${nazwa(l)}]]`);
/** Dlaczego tak się pisze: krótkie zdania, najwyżej trzy. Z drugim słowem tylko o tej jednej literze. */
export function dlaczegoTak(slowo, tylko = null) {
  const s = slowo.toLowerCase(), r = (KLOPOT.get(s) || []).filter((x) => !tylko || x[0] === tylko), ma = (c) => r.some((x) => x[0] === c), w = [], pamiec = [];
  for (const [co, bo] of r) {
    if (bo === 'wyjątek') w.push(`Przez ${jak(co)}, to wyjątek od reguły.`);
    else if (bo && !LITERKI[co]) w.push(`Na końcu jest ${litera(co)}, bo mówimy: ${bo}.`);
    else if (bo) w.push(`Przez ${jak(co)}, bo mówimy: ${bo}.`);
    else if (co === 'u' && s[0] === 'u') w.push(`Przez ${jak('u')}, bo na początku słowa prawie zawsze piszemy zwykłe u.`);
    else if (co === 'ó' && s.endsWith('ówka')) w.push(`Przez ${jak('ó')}, bo tak piszemy zakończenie ówka.`);
    else pamiec.push(jak(co));
  }
  const po = !tylko && /(ch|[pbtdkgjw])rz/.exec(s); if (po && !ma('rz')) w.push(`Przez ${jak('rz')}, bo stoi po literze ${po[1] === 'ch' ? jak('ch') : litera(po[1])}.`);
  if (tylko) { /* reszta liter to inne lekcje */ } else if (/sch/.test(s) && !ma('ch')) w.push(`Przez ${jak('ch')}, bo stoi po literze ${litera('s')}.`); else if (/ch$/.test(s) && !ma('ch')) w.push(`Przez ${jak('ch')}, bo tak piszemy na końcu słowa.`);
  const nos = !tylko && /([ąę])(?=([bptdc]))/.exec(s); if (nos) w.push(`Przez ${nos[1]}, chociaż słychać ${{ ą: 'o', ę: 'e' }[nos[1]]}${/[bp]/.test(nos[2]) ? 'm' : 'n'}.`);
  if (pamiec.length) w.push(`Przez ${pamiec.length > 1 ? pamiec.slice(0, -1).join(', przez ') + ' i przez ' + pamiec.at(-1) : pamiec[0]}, i to trzeba zapamiętać.`);
  return w.slice(0, 3);
}

// ------------------------------------------------------------------ sylaby, głoski i rymy

const SAMO = 'aąeęioóuy', DWUZNAK = /ch|cz|dz|dź|dż|rz|sz/y, POCZATKI = new Set('bl bł br bj cj sj stw cz ch dr dl fl fr gl gł gn gr gw hr kl kł kr kw ml mł mr mn pl pł pr ps sk sł sm sn sp st str sw śl śm śn śp św tr tw wł wr zł zm zn zw źl źr dw wi szk szp szt spr skr skl spl czł chł chm chl chr chw krz prz trz drz brz grz'.split(' '));
/** Słowo pocięte na głoski: [{ z: zapis, v: czy niesie sylabę }]. „i” przed samogłoską tylko zmiękcza. */
function gloski(slowo) {
  const s = slowo.toLowerCase(), w = []; let i = 0;
  while (i < s.length) {
    DWUZNAK.lastIndex = i; const d = DWUZNAK.exec(s)?.[0] || s[i], dalej = s[i + d.length];
    if (d === 'i' && w.length && !w.at(-1).v && dalej && SAMO.includes(dalej)) { w.at(-1).z += 'i'; w.at(-1).i = 1; i++; continue; }
    if (d === 'u' && /[ae]/.test(s[i - 1] || '') && w.at(-1)?.v && !/^(na|za)u/.test(s) && !/eum|eusz/.test(s.slice(i - 1))) { w.at(-1).z += 'u'; w.at(-1).dw = 1; i++; continue; }      // „auto”, „Europa”, ale „nauka” i „muzeum”
    w.push({ z: d, v: SAMO.includes(d) }); i += d.length;
  }
  return w;
}
export function sylaby(slowo) {
  const g = gloski(slowo), sam = g.map((x, i) => (x.v ? i : -1)).filter((i) => i >= 0); if (sam.length < 2) return [slowo.toLowerCase()]; const ciecia = [];
  for (let k = 1; k < sam.length; k++) {
    const od = sam[k - 1] + 1, doo = sam[k]; let c = doo === od ? doo : doo - 1;                                           // jedna spółgłoska idzie do następnej sylaby
    for (let j = od; j < doo; j++) if (doo - j > 1 && POCZATKI.has(g.slice(j, doo).map((x) => x.z.replace(/i$/, '')).join(''))) { c = j; break; }
    ciecia.push(c);
  }
  return [0, ...ciecia].map((c, i) => g.slice(c, ciecia[i] ?? g.length).map((x) => x.z).join(''));
}
export const ileGlosek = (slowo) => gloski(slowo).reduce((n, x) => n + (x.dw ? 2 : 1), 0);
const klucz = (s) => { const g = gloski(s), sam = g.map((x, i) => (x.v ? i : -1)).filter((i) => i >= 0), od = sam.at(-2) ?? sam.at(-1); return od === undefined ? null : (sam.length > 1 ? '2' : '1') + brzmi(g.slice(od).map((x) => x.z).join('')); };
let RYMY = null;
export function rymy(slowo) {
  if (!RYMY) { RYMY = new Map(); for (const s of new Set([...DO_RYMU, ...PRZEDMIOTY, ...TRUDNE.map((x) => x[0])])) { if (s !== s.toLowerCase()) continue; const k = klucz(s); if (k) RYMY.set(k, [...(RYMY.get(k) || []), s]); } }
  const s = slowo.toLowerCase(); return (RYMY.get(klucz(s)) || []).filter((x) => x !== s && !x.endsWith(s) && !s.endsWith(x));
}

// ------------------------------------------------------------------ liczby

const RZYM = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
export const rzymska = (n) => RZYM.reduce((t, [w, z]) => { while (n >= w) { t += z; n -= w; } return t; }, '');
const zRzymskiej = (t) => { let n = 0, r = t; for (const [w, z] of RZYM) while (r.startsWith(z)) { n += w; r = r.slice(z.length); } return !r && rzymska(n) === t ? n : null; };
const S = (n, r) => wielka(slownie(n, r)), ZNAK = { '+': '+', '-': '−', '*': '×', '/': ':' };

/** „Jak odjąć osiem od piętnastu?”: droga przez okrągłą dziesiątkę, tak jak uczą w szkole. */
export function krokPoKroku(a, d, b) {
  if (d === '+' && a < b) [a, b] = [b, a]; const w = policz(a, d, b), ja = a % 10, jb = b % 10;
  if (d === '+' && b < 10 && ja && ja + b > 10) { const x = 10 - ja, y = b - x; return { t: `Najpierw dokładam ${slownie(x)}, żeby zrobiło się równe ${slownie(a + x)}. Potem dokładam jeszcze ${slownie(y)}. Wychodzi ${slownie(w)}!`, w: [`${a} + ${x} = ${a + x}`, `${a + x} + ${y} = ${w}`] }; }
  if (d === '-' && b < 10 && ja && b > ja && a > 10) { const y = b - ja; return { t: `Najpierw zabieram ${slownie(ja)} i zostaje równe ${slownie(a - ja)}. Potem zabieram jeszcze ${slownie(y)}. Wychodzi ${slownie(w)}!`, w: [`${a} − ${ja} = ${a - ja}`, `${a - ja} − ${y} = ${w}`] }; }
  if (d === '+' && a < 100 && b >= 10 && b < 100 && ja && jb) return { t: `Najpierw dodaję same dziesiątki: wychodzi ${slownie(a - ja + b - jb)}. Potem same jedności: wychodzi ${slownie(ja + jb)}. A razem ${slownie(w)}!`, w: [`${a - ja} + ${b - jb} = ${a - ja + b - jb}`, `${ja} + ${jb} = ${ja + jb}`, `${a} + ${b} = ${w}`] };
  if (d === '-' && a < 100 && b > 10 && jb && w >= 0) return { t: `Najpierw zabieram ${slownie(b - jb)} i zostaje ${slownie(a - b + jb)}. Potem zabieram jeszcze ${slownie(jb)}. Wychodzi ${slownie(w)}!`, w: [`${a} − ${b - jb} = ${a - b + jb}`, `${a - b + jb} − ${jb} = ${w}`] };
  if (d === '*' && a > 1 && b > 5 && b < 10 && a <= 10) return { t: `Rozbijam to na dwa łatwiejsze kawałki. ${S(a)} razy pięć to ${slownie(a * 5)}, a ${slownie(a)} razy ${slownie(b - 5)} to ${slownie(a * (b - 5))}. Razem ${slownie(w)}!`, w: [`${a} × 5 = ${a * 5}`, `${a} × ${b - 5} = ${a * (b - 5)}`, `${a} × ${b} = ${w}`] };
  return null;
}

const LICZBA = '((?:\\S+ ){0,2}?\\S+)';
/** Działania powiedziane inaczej niż „ile to jest dwa plus trzy”. Zwraca { a, d, b, jak } albo null. */
function dzialanie(z) {
  const n = (t) => { const l = liczbyW(t), tok = t.trim().split(' '); return l.length === 1 && l[0].od === 0 && l[0].do === tok.length && l[0].wart <= 1000 && Number.isInteger(l[0].wart) ? l[0].wart : null; };
  const jakie = /^(jak|wytlumacz|pokaz|naucz)/.test(z), W = [
    [`^(?:jak |mam )?(?:dodaj|dodac)(?: liczby)? ${LICZBA} (?:do|i) ${LICZBA}$`, '+'], [`^(?:jak |mam )?(?:odejmij|odjac) ${LICZBA} od ${LICZBA}$`, '-', 1], [`^(?:jak |mam )?od ${LICZBA} (?:odejmij|odjac) ${LICZBA}$`, '-'],
    [`^(?:jak |mam )?(?:pomnoz|pomnozyc|mnozyc) ${LICZBA} (?:przez|razy) ${LICZBA}$`, '*'], [`^(?:jak |mam )?(?:podziel|podzielic|dzielic) ${LICZBA} (?:na|przez) ${LICZBA}$`, '/'],
    [`^(?:ile (?:to |wynosi |jest )*|jaka jest |podaj )?suma (?:liczb )?${LICZBA} i ${LICZBA}$`, '+'], [`^(?:ile (?:to |wynosi |jest )*|jaka jest |podaj )?roznica (?:liczb )?${LICZBA} i ${LICZBA}$`, '-'], [`^(?:ile (?:to |wynosi |jest )*|jaki jest |podaj )?wynik dodawania (?:liczb )?${LICZBA} (?:i|do|plus) ${LICZBA}$`, '+'], [`^(?:ile (?:to |wynosi |jest )*|jaki jest |podaj )?wynik mnozenia (?:liczb )?${LICZBA} (?:i|przez|razy) ${LICZBA}$`, '*'], [`^(?:ile (?:to |wynosi |jest )*|jaki jest |podaj )?iloczyn (?:liczb )?${LICZBA} i ${LICZBA}$`, '*'], [`^(?:ile (?:to |wynosi |jest )*|jaki jest |podaj )?iloraz (?:liczb )?${LICZBA} i ${LICZBA}$`, '/'],
    [`^ile (?:to jest |to bedzie |to |jest |bedzie )${LICZBA} (?:i|i jeszcze|dodac) ${LICZBA}(?: razem)?$`, '+'], [`^o ile (?:wiecej|wieksz\\w+) (?:to |jest )?${LICZBA} (?:niz|od) ${LICZBA}$`, '-'], [`^o ile ${LICZBA} (?:to |jest )?(?:wiecej|wieksz\\w+) (?:niz|od) ${LICZBA}$`, '-'], [`^o ile (?:mniej|mniejsz\\w+) (?:to |jest )?${LICZBA} (?:niz|od) ${LICZBA}$`, '-', 1],
    [`^(?:jak |wytlumacz(?: mi)? (?:jak )?|pokaz(?: mi)? jak |naucz mnie (?:jak )?)(?:policzyc |obliczyc |zrobic |sie liczy |liczyc )?${LICZBA} (?:plus|dodac) ${LICZBA}$`, '+'], [`^(?:jak |wytlumacz(?: mi)? (?:jak )?|pokaz(?: mi)? jak )(?:policzyc |obliczyc |zrobic |sie liczy |liczyc )?${LICZBA} (?:minus|odjac) ${LICZBA}$`, '-'], [`^(?:jak |wytlumacz(?: mi)? (?:jak )?|pokaz(?: mi)? jak )(?:policzyc |obliczyc |zrobic |sie liczy |liczyc |zapamietac )?${LICZBA} razy ${LICZBA}$`, '*'],
  ];
  for (const [r, d, odwrotnie] of W) { const x = new RegExp(r).exec(z); if (!x) continue; let a = n(x[1]), b = n(x[2]); if (a === null || b === null) continue; if (odwrotnie) [a, b] = [b, a]; return { a, d, b, wynik: policz(a, d, b), jak: jakie }; }
  return null;
}

const MIARY_W = [['km', /\b(?:km|kilomet\w*)\b/], ['m', /\b(?:m|metr\w*)\b/], ['cm', /\b(?:cm|centymet\w*)\b/], ['mm', /\b(?:mm|milimet\w*)\b/], ['dm', /\b(?:dm|decymet\w*)\b/], ['kg', /\b(?:kg|kilo|kilogram\w*)\b/], ['dag', /\b(?:dag|deko|dekagram\w*)\b/], ['g', /\b(?:g|gramow)\b|\d gramy?\b/], ['t', /\bton[aey]?\b/], ['l', /\b(?:l|litr\w*)\b/], ['ml', /\b(?:ml|mililitr\w*)\b/], ['h', /\b(?:h|godz\w*)\b/], ['min', /\bmin(?:ut\w*)?\b/], ['s', /\b(?:sek|sekund\w*)\b/], ['dzien', /\b(?:dni|dzien|dob[aey]?)\b/], ['tydz', /\b(?:tyg|tygodni\w*|tydzien)\b/], ['mies', /\bmiesi\w*/], ['rok', /\b(?:lata?|rok\w*)\b/], ['gr', /\bgr(?:osz\w*)?\b/], ['zl', /\bzl(?:ot\w*)?\b/]];
const NADRZEDNE = /^(?:owoc|warzyw|kwiat|zwierz|zabaw|rzecz|dziec|osob|ludzi|uczni|rodzenstw|slodycz|przedmiot|figur|pojazd|sztuk|ptak|drzew|ubran|przybor|naczyn|mebl|napoj|skarb)/, CZASOWNIK = /^(?!\w*ol[ya]$)[a-z]{2,}(?:la|li|ly|lo|lam|lem|smy)$|^[a-z]{3,}[aeiy]l$/, JAKIE = /(?:ych|ich|ne|we|te|[kg]ie)$/, KONIEC_RZECZY = /^(?:i|a|oraz|ale|potem|na|do|od|z|ze|w|we|po|u|dla|przez|rano|wczoraj|dzisiaj|dzis|wieczorem|teraz|jeszcze|to|sa|jest|ma|maja|mam|mamy|juz|jutro|pierwsz\w+|drug\w+|nastepn\w+)$/;
const SLUZBOWE = /^(?:ile|ilu|razem|lacznie|sumie|jest|sa|ma|maja|mam|mamy|to|ich|teraz|bed\w+|bylo|byly|wszystkich|wszystkie|wszystkiego|mu|jej|im|mi|nam|on|ona|oni|one|ja|i|a|o|ze|by|no|juz|jeszcze|zostan\w+|zostaj\w+|zostal\w*|pozostal\w*|lez\w+|stoi|stoja|siedz\w+|waz\w+|rosn\w+|plywa\w*|trzeba|wtedy|wychodzi|wyjdzie|dostan\w+|zrobi\w*|tam|tu|tych|tego|nich|obaj|oboje|obie)$/;
/** Czy pytanie jest o to samo, o czym są liczby: „3 psy i 2 kury, ile mają nóg” to nie pięć, a od dziesięciu złotych nie odejmie się dwóch jabłek. */
const UBYLO = 'zjadl\\w*|zjedl\\w*|oddal\\w*|zgubil\\w*|zgubily|odlecial\\w*|odjechal\\w*|wyszl\\w*|odeszl\\w*|uciekl\\w*|wydal\\w*|pekl\\w*|sprzedal\\w*|zuzyl\\w*|wypil\\w*|wysiadl\\w*|wysiedl\\w*|stlukl\\w*|spadl\\w*|podarowal\\w*|zwiedl\\w*';
function toSamoLicze(s, l, pyt, dodaje) {
  const jed = (w) => MIARY_W.find(([, r]) => r.test(w))?.[0], rdzen = (p, q) => { const k = Math.min(p.length, q.length) < 6 ? 3 : 4; return p === q || (p.length > 2 && q.length > 2 && Math.abs(p.length - q.length) < 4 && p.slice(0, k) === q.slice(0, k) && !(p.startsWith('dzie') && q.startsWith('dzie') && p[4] !== q[4])) || (!!jed(p) && jed(p) === jed(q)); }, wsp = (x, y) => x.some((p) => y.some((q) => rdzen(p, q)));
  const po = (i) => { const k = []; for (const q of s.slice(l[i].do, i ? s.length : l[1].od)) { if (KONIEC_RZECZY.test(q) || CZASOWNIK.test(q)) break; k.push(q); } return k; }, A = po(0), B = po(1), mA = A.some(jed), mB = B.some(jed); if (A.length && B.length && mA !== mB) return false;
  const reszta = s.filter((q, i) => q.length > 2 && !(i >= l[0].do && i < l[0].do + A.length) && !(i >= l[1].do && i < l[1].do + B.length)), w = pyt.split(' '), P = w.filter((q, i) => q.length > 1 && !SLUZBOWE.test(q) && !CZASOWNIK.test(q) && !/^(?:w|we|na|u|z|ze|do|od|przy|pod|za|dla)$/.test(q) && !/^(?:w|we|na|u|z|ze|do|od|przy|pod|dla)$/.test(w[i - 1] || '') && !wsp([q], reszta)); if (!P.length) return true;
  if (P.some((q) => /^pienied/.test(q))) return A.some((q) => /^(?:zl|gr)$/.test(jed(q) || '')); const inne = A.length > 0 && B.length > 0 && !wsp(A, B); if (!inne || (wsp(P, [...A, ...B]) && [A, B].some((k) => k.every((q) => JAKIE.test(q))))) return wsp(P, [...A, ...B]) || (!A.length && !B.length); if (!dodaje && wsp(P, A)) return true;
  return P.some((q) => NADRZEDNE.test(q)) && !(/^(?:brac|brat|siost)/.test(A[0]) && P.some((q) => /^(?:dziec|osob|ludzi)/.test(q)));
}
/** „O ile więcej”: karty porównujemy z kartami. Jabłonie z gruszami tylko wtedy, gdy pytanie je nazywa. */
function toSamoPorownuje(s, l, pyt) {
  const po = (i) => { const k = []; for (const q of s.slice(l[i].do, i ? s.length : l[1].od)) { if (KONIEC_RZECZY.test(q) || CZASOWNIK.test(q)) break; k.push(q); } return k.filter((q) => q.length > 1); }, [A, B] = [po(0), po(1)], blisko = (x, y) => x.some((p) => y.some((q) => p.length > 2 && q.length > 2 && p.slice(0, 4) === q.slice(0, 4)));
  return !A.length || !B.length || blisko(A, B) || [A, B].some((k) => k.every((q) => JAKIE.test(q))) || blisko(pyt.split(' '), [...A, ...B]);
}
/** Zadanie z treścią: dwie liczby i pytanie „ile”. Gdy cokolwiek jest niejasne, wolimy nic nie mówić. */
export function zadanieTekstowe(z) {
  if (ULAMKOWE.test(z) || /\bpredkosc|\bkm ?\/? ?h\b|\bna godzin|\bskal[aie]\b|\bobwod|\bbok(?:i|u|ow|ach)?\b/.test(z) || new Set(MIARY_W.filter(([, r]) => r.test(z)).map(([j]) => j)).size > 1) return null;      // „wydał jedną czwartą” to nie jeden, a trzy kilometry i pięćset metrów to nie pięćset trzy: takie zadania liczy matematyka-starsza.js
  const i = z.lastIndexOf(' ile '); if (i < 6) return null; const tresc = z.slice(0, i), pyt = z.slice(i + 1), l = liczbyW(tresc); if (l.length !== 2 || liczbyW(pyt).length || l.some((x) => x.wart > 1000 || !Number.isInteger(x.wart))) return null;
  const [a, b] = l.map((x) => x.wart), ma = (r) => new RegExp(`(?:^| )(?:${r})(?= |$)`).test(tresc), py = (r) => new RegExp(`(?:^| )(?:${r})(?= |$)`).test(pyt);
  if (ma('wiecej|mniej|razy|polowa|polowe|pol|kilka|pozostal\\w*|reszta|reszte|kazd\\w+ inn\\w+|starsz\\w+|mlodsz\\w+|drozsz\\w+|tansz\\w+|kosztuj\\w*|kosztowal\\w*|cen\\w+|najpierw nic') && !/o ile (?:wiecej|mniej)/.test(z)) return null;
  if (py('na poczatku|wczesniej|przedtem|najpierw|brakuje|kosztuj\\w*|zaplac\\w*|lat|kupil\\w*|dostal\\w*|zjadl\\w*|zjedl\\w*|oddal\\w*|zgubil\\w*|zabral\\w*|dal\\w*|dolozyl\\w*|przyszl\\w*|odlecial\\w*|wydal\\w*|razy|dni|godzin\\w*')) return null;
  const razem = py('razem|lacznie|w sumie|wszystkich|wszystkie'), zostalo = py('zostal\\w*|zostanie|zostaje|zostana|pozostal\\w*'), jest = py('(?:teraz )?(?:ma|jest|bedzie|maja|beda)(?: teraz)?|ma teraz|jest teraz'), poRowno = ma('po rowno|rowno|sprawiedliwie');
  const naKazdym = new RegExp('(?:w|na) kazd\\w+(?: \\w+){0,3} (?:jest|sa|lezy|leza|miesci sie|ma)?|kazd\\w+(?: \\w+)? (?:ma|maja|dostal\\w*|ma po)').test(tresc) || / po (\d+|\S+) \S+(?= |$)/.test(tresc.slice(tresc.split(' ').slice(0, l[0].do).join(' ').length)) && tresc.split(' ')[l[1].od - 1] === 'po';
  if (/^o ile (?:wiecej|mniej)/.test(z.slice(z.lastIndexOf(' o ile ') + 1)) && z.includes(' o ile ')) return a === b || !toSamoPorownuje(tresc.split(' '), l, z.slice(z.lastIndexOf(' o ile ') + 7)) ? null : { a: Math.max(a, b), d: '-', b: Math.min(a, b), bo: 'Pytanie „o ile” to różnica, więc od większej liczby odejmujemy mniejszą.' };
  if (poRowno || ma('rozdziel\\w+|podziel\\w+|rozdal\\w*')) return poRowno && /(?:kazd\w+|jedn\w+|po ile|na \w+ przypad\w+)/.test(pyt) && !razem && !zostalo && a > b && b > 1 && a % b === 0 && !ma('siebie|sobie') ? { a, d: '/', b, bo: 'Dzielimy po równo, więc to dzielenie.' } : null;
  const plus = ma('dostal\\w*|dokupil\\w*|dolozyl\\w*|dolozon\\w+|przybyl\\w*|przylecial\\w*|przyjechal\\w*|przyszl\\w*|doszl\\w*|dosiadl\\w*|dolaczyl\\w*|znalaz\\w*|dorysowal\\w*|dodal\\w*|dal\\w* (?:mu|jej|im|mi)|dorzucil\\w*|przyniosl\\w*|wsiadl\\w*|wsiedl\\w*|kupil\\w* (?:jeszcze|kolejn\\w+)'), minus = ma(UBYLO); if (minus && new RegExp(`(?:^| )(?:${UBYLO})(?= |$)`).test(tresc.split(' ').slice(0, l[0].od).join(' '))) return null;      // „Kuba zjadł 3 kawałki, a Ola 2, ile zostało”: nie wiadomo, ile było na początku
  if (naKazdym) return razem && !plus && !minus && !zostalo ? { a, d: '*', b, bo: 'W każdej grupie jest tyle samo, więc mnożymy.' } : null;
  const s_ = tresc.split(' '), zgoda = (dodaje) => toSamoLicze(s_, l, pyt, dodaje);
  if (minus && !plus && (zostalo || (jest && !razem)) && a >= b) return !zgoda(false) ? null : { a, d: '-', b, bo: 'Coś ubyło, więc odejmujemy.' };
  if (plus && !minus && !zostalo && (razem || jest)) return !zgoda(true) ? null : { a, d: '+', b, bo: 'Coś przybyło, więc dodajemy.' };
  if (razem && !plus && !minus && !zostalo && !ma('dal\\w*|bez|oprocz')) return !zgoda(true) ? null : { a, d: '+', b, bo: 'Liczymy wszystko razem, więc dodajemy.' };
  if (zostalo && !plus && ma('dal\\w*|zabral\\w*|wzial\\w*|wziel\\w*|odlozyl\\w*|zuzyto|wyjal\\w*|wyjel\\w*') && a >= b) return { a, d: '-', b, bo: 'Coś ubyło, więc odejmujemy.' };
  return null;
}

// ------------------------------------------------------------------ rozumienie pytań

const PRZED = new Set('a no ej hej halo pandziczku prosze powiedz powiesz podpowiedz wiesz to i moze czy mam pytanie mi nam bo pani pyta zadala'.split(' ')), PO = new Set('pandziczku prosze teraz'.split(' '));
const tablica = (...w) => ({ typ: 'tablica', wiersze: w.map((x) => (Array.isArray(x) ? x : ['duze', x])) });
const w1 = (r) => r.length === 1 || (r.length === 2 && r.join(' ') === 'plac zabaw');

/** Pomoc w lekcjach albo null. */
export function lekcja(m, tekst) {
  const sur = String(tekst).split(ZNACZEK).filter(Boolean), sl = sur.map((x) => uprosc(x)); while (sl.length > 2 && PRZED.has(sl[0])) { sl.shift(); sur.shift(); } while (sl.length > 2 && PO.has(sl.at(-1))) { sl.pop(); sur.pop(); }
  const z = sl.join(' '); if (sl.length < 2 || z.length > 260) return null;
  const mow = (co, t, ekran, o = {}) => { m.czeka = null; return m.mow(t, { zrodlo: 'lekcja:' + co, nastroj: 'duma', gest: 'glowka', ekran, ...o }); };
  const reszta = (r, nr = 1) => { const x = r.exec(z); if (!x) return null; const przed = z.lastIndexOf(x[nr]), n = z.slice(0, przed).split(' ').filter(Boolean).length; return sur.slice(n, n + x[nr].split(' ').length); };
  return oRegulach(z, sur, mow) || pisownia(z, reszta, mow, m) || oPrzeciwnych(reszta, mow) || oLiterach(z, sur, reszta, mow) || oRymach(reszta, mow, m) || oLiczbach(z, sur, mow, m) || oMiarach(z, sl, mow) || oFigurach(z, sl, mow, m.grupa === 'duze') || null;
}

/** „Kiedy piszemy rz, a kiedy ż?”, „Mylą mi się u i ó”. Tylko całe zdanie o samych literach, nic więcej. */
const OZDOBNIKI = /^(kiedy|sie|pisze|piszemy|pisac|napisac|jak|a|i|czy|jest|sa|zasad\w*|regul\w*|pisowni\w*|ortografi\w*|ortograficzn\w+|przez|liter\w*|mi|nie|wiem|rozumiem|umiem|myla|myli|myle|naucz|mnie|wytlumacz|skad|wiadomo|wiedziec|ze|ma|byc|po|czym|poznac|rozroznic|odroznic|rozroznia|rozni|od|mam|to|w|slow\w*|jakie|uzywamy|uzywa|uzyc|dobrze|ciagle|caly|czas)$/;
function oRegulach(z, sur, mow) {
  if (!/\b(kiedy|zasad\w*|regul\w*|pisowni\w*|myl[aei]|\w*rozni\w*|poznac|skad wiadomo|jak|nie wiem|nie umiem|nie rozumiem)\b/.test(z)) return null; const zKropka = sur.some((x) => /^ż$/i.test(x)), zKreska = sur.some((x) => /^ó$/i.test(x));
  const t = z.replace(/\ber zet\w?\b/g, 'RZ').replace(/\bz(?:et)? (?:z )?kropk\w+\b/g, 'Ż').replace(/\bce ha\b/g, 'CH').replace(/\bsam[aoe]? ha?\b/g, 'H').replace(/\bu (?:zamkniet\w+|kreskowan\w+|z kreska)\b|\bo (?:z kreska|kreskowan\w+|zamkniet\w+)\b/g, 'Ó').replace(/\bu (?:otwart\w+|zwykl\w+)\b|\bzwykl\w+ u\b/g, 'U').split(' ');
  const l = new Set(); for (const s of t) { const x = { RZ: 'rz', Ż: 'ż', CH: 'ch', H: 'h', Ó: 'ó', U: 'u', rz: 'rz', ch: 'ch', h: 'h', ha: 'h', u: 'u', ...(zKropka ? { z: 'ż' } : {}), ...(zKreska ? { o: 'ó' } : {}) }[s]; if (x) l.add(x); else if (!OZDOBNIKI.test(s)) return null; }
  const w = [...l]; if (!w.length || w.length > 2 || (w.length === 1 && !/\b(kiedy|zasad\w*|regul\w*|pisowni\w*|skad wiadomo|poznac)\b/.test(z))) return null;
  if (w.length === 1) return mow('regula-' + ({ ó: 'o', ż: 'zet' }[w[0]] || w[0]), REGULY[w[0]].t, tablica(...REGULY[w[0]].e.map((x) => ['male', x])));
  return mow('regula-' + ({ ó: 'o', ż: 'zet' }[w[0]] || w[0]), `${w.map((x) => REGULY[x].k).join(' ')} A gdy nie wiesz, zapytaj mnie o całe słowo!`, tablica(...w.flatMap((x) => REGULY[x].e.slice(0, 2)).map((x) => ['male', x])));
}
function oPrzeciwnych(reszta, mow) {
  const r = reszta(/^(?:(?:co|jakie|jaki|podaj|powiedz|znasz) (?:to |jest |mi )*)?przeciwienstw\w+ (?:do |dla |od )?(?:slowa |wyrazu )?(\S+)$/) || reszta(/^(?:co|jakie slowo|jaki wyraz) (?:jest |to |bedzie )?(?:przeciwn\w+|odwrotn\w+|przeciwienstwem|odwrotnoscia) (?:do |od |slowa |wyrazu )*(\S+)$/) || reszta(/^(?:co to (?:jest )?)?(?:odwrotnie|odwrotnosc|przeciwnie|przeciwny|odwrotny) (?:do|od|niz) (?:slowa )?(\S+)$/); if (!r) return null;
  const u = uprosc(r[0]), formy = [u, u.replace(/[ae]$/, 'y'), u.replace(/i?[ae]$/, 'i')]; for (const f of formy) { const p = PRZECIWNE.flatMap(([a, b]) => (uprosc(a) === f ? [[a, b]] : uprosc(b) === f ? [[b, a]] : [])); if (p.length) return mow('przeciwne', `Przeciwieństwo słowa ${p[0][0]} to ${p.map((x) => x[1]).join(' albo ')}.`, tablica(p[0][0], ...p.map((x) => ['duze', x[1]]))); }
  return null;
}

const NIE_SLOWO = /^(list|listu|kartk\w+|zyczeni\w+|program\w*|wiersz\w*|opowiadani\w+|ksiazke|wypracowani\w+|kod|aplikacj\w+|gre|bajke|piosenke|zaproszeni\w+|pamietnik\w*|opis|test\w*|cos|to|tak|tego|ladni\w*|szybk\w+|rowno|wiadomosc|sms\w*|maila?|podani\w+|plan|recenzj\w+|dyktand\w+|rozprawk\w+|charakterystyk\w+|streszczeni\w+|notatk\w+|sprawozdani\w+|przemowieni\w+|zakonczeni\w+|wstep\w*|teze|czyteln\w+|(?:duz|mal)(?:a|ej|e|ymi)|po|na|w|z|o|do|sie)$/;
function pisownia(z, reszta, mow, m) {
  if (/ po (angiels|niemiec|francus|hiszpan|wlos|rosyj|ukrain|lacin|chins|japon)/.test(z)) return null;
  const JAK = '(?:jak (?:sie |to sie |mam |poprawnie |dobrze )*(?:pisze(?: sie)?|napisac|pisac|zapisac|zapisuje(?: sie)?|zapisujemy|piszemy)|przeliteruj|przeliterujesz)(?: mi)?(?: poprawnie| dobrze)?';
  let r = reszta(new RegExp(`^${JAK} (?:slowo |wyraz |imie )(.+)$`)), pewne = !!r; r ||= reszta(new RegExp(`^${JAK} (.+)$`)) || reszta(/^(?!kiedy |co |jak |jakie |gdzie |czemu |dlaczego |ktore |po co )(\S+(?: czy \S+)?) (?:pisze sie|sie pisze|piszemy|pisze) (?:przez|czy przez) .+$/) || reszta(/^(?!kiedy )(\S+) (?:to )?przez (?:o|u|rz|z|ch|h|samo|zwykle|er|ce|jakie)\b.*$/) || reszta(/^przez .+ (?:pisze sie|sie pisze|piszemy|napisac|pisac|jest)(?: slowo| wyraz)? (\S+)$/) || reszta(/^jakie? (?:h|u|z|rz|o|zet|ha) (?:jest |bedzie )?(?:w slowie|w wyrazie) (\S+)$/);
  if (!r) return null; const czy = r.findIndex((x) => /^czy$/i.test(x)), przez = r.findIndex((x) => /^(przez|z)$/i.test(x)); if (przez > 0) r = r.slice(0, przez); else if (czy > 0) r = [r[0]];
  const u = r.map(uprosc).join(' '); if (/rzymsk/.test(u)) return null;
  if (/^(moje imie|moim imieniem)$/.test(u)) return m.dziecko?.imie ? mow('pisownia', `Twoje imię piszemy tak jak na tablicy. Zaczyna się wielką literą, bo to imię!`, tablica(m.dziecko.imie)) : null;
  const cyfra = /^(?:cyfre |cyfra |liczbe |liczba |numer )?(.+)$/.exec(u)[1], l = liczbyW(cyfra); if (l.length === 1 && l[0].od === 0 && l[0].do === cyfra.split(' ').length && Number.isInteger(l[0].wart)) return mow('pisownia', `${S(l[0].wart)}! Na tablicy jest cyfrą i słowem.`.replace('cyfrą', l[0].wart > 9 ? 'cyframi' : 'cyfrą'), tablica(String(l[0].wart), ['male', slownie(l[0].wart)]));
  const lit = (/^(?:litere |litera |literke |literka )(\S+)$/.test(u) || r.length === 1 && [...r[0]].length === 1) && jakaLitera(r.at(-1)); if (lit) return mow('pisownia', `Popatrz na tablicę! Tak wygląda duża i mała litera ${litera(lit)}.`, tablica(`${lit.toUpperCase()} ${lit}`));
  if (!w1(r) || (!pewne && NIE_SLOWO.test(uprosc(r[0]))) || r[0].length < 2) return null;
  const para = TAK_SAMO.find((p) => p.some((x) => brzmi(x[0]) === brzmi(r[0]))); if (para) return mow('pisownia', `Uwaga, są dwa takie słowa! ${para.map(([s, co]) => `${wielka(s)}: ${co}.`).join(' ')} Brzmią tak samo, więc patrzymy, o co chodzi.`.replace('są dwa', para.length > 2 ? 'są trzy' : 'są dwa'), tablica(...para.map((x) => x[0])));
  const s = znajdzSlowo(r[0]); if (!s) return m.maModel ? null : mow('nie-wiem', 'Tego słowa nie mam na swojej liście, a zgadywać nie chcę. Zajrzyjcie razem do słownika ortograficznego!', null, { nastroj: 'pogoda' });
  const bo = dlaczegoTak(s), wlasna = s !== s.toLowerCase(); return mow('pisownia', `Popatrz na tablicę: ${s}! ${bo.length ? bo.join(' ') : wlasna ? 'Wielką literą, bo to nazwa.' : 'Przepisz to słowo powolutku, literka po literce.'}`, tablica(s));
}

const jakaLitera = (t) => { const s = t.toLowerCase(); if ([...s].length === 1 && /\p{L}/u.test(s)) return s; const x = Object.entries(NAZWY_LITER).find(([, n]) => n === s) || Object.entries(NAZWY_LITER).find(([, n]) => uprosc(n) === uprosc(s)); return x ? x[0].toLowerCase() : null; };
/** Pewne słowo: ze spisu albo takie, w którym nie ma się na czym pomylić. */
const pewne = (r) => (w1(r) && (znajdzSlowo(r[0]) || (/^[abcdefgijklłmnoprstyw]{2,}$/.test(r[0].toLowerCase()) && r[0].toLowerCase()))) || null;
const NIE_MAM_SLOWA = 'Tego słowa nie jestem pewien, a zgadywać nie chcę. Napiszcie je razem z kimś dorosłym i policzcie.';
const ALFABET = [...'aąbcćdeęfghijklłmnńoóprsśtuwyzźż'];
function oLiterach(z, sur, reszta, mow) {
  if (/^(?:(?:powiedz|podaj|wymien|wyrecytuj|recytuj|pokaz|przypomnij|zaspiewaj|jaki jest|jak (?:idzie|brzmi|leci)|jakie (?:sa|mamy) (?:litery|literki)(?: w)?|jaka jest kolejnosc liter(?: w)?|naucz mnie)(?: mi| nam)? )(?:caly |polski |polskie )*(?:alfabet\w*|abecadl\w*)$/.test(z)) return mow('litery', `Lecimy po kolei: ${ALFABET.map(litera).join(', ')}. Uff, trzydzieści dwie litery!`, tablica(...[0, 8, 16, 24].map((i) => ALFABET.slice(i, i + 8).join(' '))));
  if (/^ile .*\b(?:alfabet|abecadl)\w*$/.test(z)) return null;                                       // o alfabecie jest osobna karta, a słowo „alfabet” ma siedem liter
  let r = reszta(/^ile (?:jest )?(?:liter|literek) (?:ma|jest w|w)(?: slowo| slowie| wyraz| wyrazie)? (\S+)$/);
  if (r) { const s = pewne(r); if (!s) return mow('nie-wiem', NIE_MAM_SLOWA, null, { nastroj: 'pogoda' }); const n = [...s].length; return mow('litery', `${wielka(s)} ma ${slownie(n, 'k')} ${odmien(n, ['literę', 'litery', 'liter'])}. Policz je na tablicy!`.replace('ma jedna', 'ma jedną'), tablica(s, ['male', [...s].map((_, i) => i + 1).join(' ')])); }
  r = reszta(/^ile (?:jest )?glosek (?:ma|jest w|w)(?: slowo| slowie| wyraz| wyrazie)? (\S+)$/);
  if (r) { const s = pewne(r); if (!s) return mow('nie-wiem', NIE_MAM_SLOWA, null, { nastroj: 'pogoda' }); const g = gloski(s), n = ileGlosek(s), l = [...s].length, d = g.find((x) => x.z.replace(/i$/, '').length > 1 && !x.v); return mow('litery', `${wielka(s)} ma ${slownie(n, 'k')} ${odmien(n, ['głoskę', 'głoski', 'głosek'])}${n === l ? ', czyli tyle samo co liter.' : `, a liter ${slownie(l, 'k')}. ${d ? `Bo ${litera(d.z.replace(/i$/, ''))} zapisujemy dwiema literami, a słyszymy jedną głoskę.` : 'Bo i czasem tylko zmiękcza inną literę.'}`}`, tablica(s, ['male', g.map((x) => x.z).join(' - ')])); }
  r = reszta(/^(?:ile (?:jest )?sylab (?:ma|jest w|w)(?: slowo| slowie| wyraz| wyrazie)? |(?:podziel|rozdziel|podzielic|jak podzielic)(?: mi)?(?: na sylaby)?(?: slowo| wyraz)? |(?:jakie|podaj) sylaby (?:ma|sa w)(?: slowo| slowie)? |wyklaszcz(?: slowo)? )(\S+)(?: na sylaby)?$/) || reszta(/^(?:slowo |wyraz )?(\S+) (?:(?:podziel|podzielone|rozdziel) )?na sylaby$/);
  if (r && /sylab|wyklaszcz/.test(z)) { const s = pewne(r); if (!s) return mow('nie-wiem', NIE_MAM_SLOWA, null, { nastroj: 'pogoda' }); const y = sylaby(s), n = y.length; return mow('sylaby', n === 1 ? `${wielka(s)} ma tylko jedną sylabę. Klaszczemy raz!` : `Klaszczemy razem: ${y.join(', ')}. To ${slownie(n, 'k')} ${odmien(n, ['sylaba', 'sylaby', 'sylab'])}!`, tablica(y.join(' - ')), { gest: 'brawo' }); }
  r = reszta(/^(?:na )?(?:jaka|ktora|jakiej|co to za) (?:jest )?(?:litere|literke|glosk\w+|pierwsza litera|litera) (?:sie )?(?:zaczyna|rozpoczyna|zaczyna sie|jest pierwsza w)(?: sie)?(?: slowo| wyraz| slowie)? (\S+)$/) || reszta(/^jaka jest pierwsza (?:litera|literka)(?: w| slowa| w slowie| w wyrazie)? (\S+)$/);
  if (r) { const s = pewne(r); if (!s) return null; return mow('litery', `${wielka(s)} zaczyna się na literę ${litera(s[0].toLowerCase())}.`, tablica(s[0].toUpperCase(), ['male', s])); }
  r = reszta(/^na (?:jaka|ktora) (?:litere|literke) (?:sie )?konczy(?: sie)?(?: slowo| wyraz)? (\S+)$/) || reszta(/^jaka jest ostatnia (?:litera|literka)(?: w| slowa| w slowie| w wyrazie)? (\S+)$/);
  if (r) { const s = pewne(r); if (!s) return null; return mow('litery', `${wielka(s)} kończy się na literę ${litera(s.at(-1))}.`, tablica(s)); }
  r = /\bna (?:litere|literke) (\S+)$/.exec(z) && !/\bjaka\b/.test(z) ? sur.at(-1) : null; const lit = r && jakaLitera(r);
  if (lit) {
    const [co, l] = /zwierz/.test(z) ? ['Zwierzęta', ZWIERZETA] : /panstw|kraj/.test(z) ? ['Państwa', PANSTWA] : /miast/.test(z) ? ['Miasta', MIEJSCOWOSCI] : /imi(?:e|on)/.test(z) ? [null, []] : ['Słowa', [...PRZEDMIOTY, ...TRUDNE.map((x) => x[0])]]; if (!co) return null;
    const d = [...new Set(l)].filter((s) => s[0].toLowerCase() === lit); if (!d.length) return mow('litery', /^[ąęńyó]$/.test(lit) && co === 'Słowa' ? `W polskim prawie żadne słowo nie zaczyna się na literę ${litera(lit)}. Podchwytliwe pytanie!` : `Ojej, na literę ${litera(lit)} nic mi nie przychodzi do głowy. Może ty coś wymyślisz?`, null, { nastroj: 'smiech' });
    const od = (sur.length * 7 + d.length) % d.length, w = d.length <= 4 ? d : [0, 1, 2, 3].map((i) => d[(od + i * Math.max(1, Math.floor(d.length / 4))) % d.length]); return mow('litery', `${co} na literę ${litera(lit)}: ${[...new Set(w)].join(', ')}. Znajdziesz jeszcze jedno?`, tablica(lit.toUpperCase(), ...[...new Set(w)].map((s) => ['klocek', s])));
  }
  return null;
}

function oRymach(reszta, mow, m) {
  const r = reszta(/^(?:(?:podaj|znajdz|wymysl|znasz|masz|daj|potrzebuje|szukam|jaki jest|jakie sa|zrob)(?: mi| jakis)? )?(?:rym|rymu|rymy|rymow) (?:do|dla)(?: slowa| wyrazu)? (\S+)$/) || reszta(/^(?:z )?(?:co|czym|jakie slow[oa]|jakim slowem|slow[oa]) (?:sie )?(?:rymuj\w+)(?: sie)?(?: z| ze| do)?(?: slowem| slowo| wyrazem| slowa)? (\S+)$/) || reszta(/^(\S+) rymuje sie z(?: czym)?$/); if (!r) return null;
  const s = znajdzSlowo(r[0]) || r[0].toLowerCase(), l = rymy(s), w = m.mieszaj(l).slice(0, 3);
  if (!l.length) return mow('rymy', `Hmm, do słowa ${s} nie mam rymu w swojej główce. Wymyślmy śmieszne słowo, którego jeszcze nie ma!`, null, { nastroj: 'smiech' });
  return mow('rymy', `${wielka(s)} rymuje się ze słowem ${w[0]}${w.length > 1 ? `, a także: ${w.slice(1).join(' i ')}` : ''}. Hihihi, będzie z tego wierszyk!`, tablica(s, ...w.map((x) => ['male', x])), { nastroj: 'radosc' });
}

const CZESC = [[() => CZYNNOSCI, 'czasownik', 'bo mówi, co ktoś robi'], [() => CECHY, 'przymiotnik', 'bo mówi, jakie coś jest'], [() => RZECZY, 'rzeczownik', 'bo nazywa kogoś albo coś']];
function oLiczbach(z, sur, mow, m) {
  const cz = /^(?:(?:jaka|ktora|co to za) (?:to )?czesc(?:ia)? mowy (?:to |jest )*(?:slowo )?(\S+)|(\S+) (?:to )?(?:jest )?(?:jaka|ktora) czesc mowy|(\S+) (?:to|jest) (?:rzeczownik\w*|czasownik\w*|przymiotnik\w*))$/.exec(z), sz = cz && (cz[1] || cz[2] || cz[3]);
  const cz3 = /^(?:(?:ktore|jakie|co) (?:slowo |z tych slow )?(?:to |jest )+)(rzeczownik|czasownik|przymiotnik)\w* (?:slowo )?(\S+) czy (\S+)$/.exec(z); if (cz3) { const S2 = [cz3[2], cz3[3]].map((x) => znajdzSlowo(sur[z.split(' ').lastIndexOf(x)])), t2 = S2.map((s) => s && CZESC.find(([l]) => l().some((y) => y[0] === s))), i = t2.findIndex((x) => x?.[1] === cz3[1]); if (t2.every(Boolean) && t2[0] !== t2[1] && i >= 0) return mow('czesc-mowy', `${wielka(cz3[1])} to ${S2[i]}, ${t2[i][2]}.`, tablica(S2[i], ['male', t2[i][1]])); }
  if (sz) { const s = znajdzSlowo(sur[z.split(' ').lastIndexOf(sz)]), x = s && CZESC.find(([l]) => l().some((y) => y[0] === s)); if (x) return mow('czesc-mowy', `${wielka(s)} to ${x[1]}, ${x[2]}.`, tablica(s, ['male', x[1]])); }
  const dz = dzialanie(z); if (dz) { const k = dz.jak && krokPoKroku(dz.a, dz.d, dz.b); return m.mow(k ? k.t : wyjasnij(dz, m.wiek), { zrodlo: 'matematyka', nastroj: 'duma', gest: 'glowka', ...(k ? { ekran: tablica(...k.w.map((x) => ['male', x])) } : {}) }); }
  const L = liczbyW(z).filter((x, i, l) => !(i === 0 && l.length === 2 && x.wart < 1)), N = L.map((x) => x.wart), bez = z.split(' ').filter((_, i) => !L.some((x) => i >= x.od && i < x.do)).join(' ');
  if (L.length && /rzymsk/.test(z) && N[0] >= 1 && N[0] < 4000 && L.length === 1) return mow('rzymskie', `${S(N[0])} po rzymsku wygląda tak jak na tablicy. ${N[0] < 11 ? 'Kiedyś tak zapisywano wszystkie liczby.' : 'Zapisujemy ją samymi literami!'}`, tablica(rzymska(N[0]), ['male', String(N[0])]));
  const rz = !L.length && /^(?:(?:co|ile|jaka liczba|jaka to liczba|co to) (?:to |znaczy |oznacza |jest )*(?:rzymskie |rzymska )?|rzymskie |rzymska )\S+$/.test(z) && /^[IVXLCDM]{2,}$/.test(sur.at(-1)) ? zRzymskiej(sur.at(-1)) : null; if (rz) return mow('rzymskie', `To ${slownie(rz)}! Tak zapisywali liczby starożytni Rzymianie.`, tablica(sur.at(-1), ['male', String(rz)]));
  if (L.length === 1 && Number.isInteger(N[0])) {
    const n = N[0];
    if (/^(?:(?:powiedz|podaj|jaka jest|naucz mnie|pokaz) )?(?:mi )?tabliczk\w+(?: mnozenia)? (?:przez|razy|dla|na|liczby)$/.test(bez) && n >= 1 && n <= 10) return mow('tabliczka', `Skaczemy co ${slownie(n)}: ${Array.from({ length: 10 }, (_, i) => slownie(n * (i + 1))).join(', ')}. Powtórz razem ze mną!`.replace('co jeden', 'po jednym'), tablica(...Array.from({ length: 10 }, (_, i) => ['klocek', `${i + 1} × ${n} = ${n * (i + 1)}`])));
    const cz2 = /^(?:ile (?:to |jest |wynosi )*|jaka jest |policz |oblicz )?(?:(pol|polowa|polowe|polowy)|(cwierc|jedna czwarta)|(jedna trzecia)|(jedna piata)|(jedna dziesiata)) (?:z |od |liczby |z liczby )?$/.exec(bez + ' ');
    if (cz2) { const k = cz2[1] ? 2 : cz2[2] ? 4 : cz2[3] ? 3 : cz2[4] ? 5 : 10, co = { 2: 'Połowa', 3: 'Jedna trzecia', 4: 'Ćwierć', 5: 'Jedna piąta', 10: 'Jedna dziesiąta' }[k]; if (n % k && k !== 2) return null; return mow('czesci', `${co} z liczby ${slownie(n)} to ${slownie(n / k)}. ${n % 2 && k === 2 ? 'Bo to liczba nieparzysta i jeden trzeba przekroić na pół.' : `Dzielimy na ${slownie(k, 'k')} równe części i bierzemy jedną.`.replace(/(pięć|dziesięć) równe/, '$1 równych')}`, tablica(`${n} : ${k} = ${String(n / k).replace('.', ',')}`)); }
    if (/^(?:podwoj|podwojone|dwa razy wiecej niz|dwa razy tyle co|ile to (?:jest )?(?:podwojone|dwa razy wiecej niz))$/.test(bez)) return m.mow(wyjasnij({ a: 2, d: '*', b: n, wynik: 2 * n }, m.wiek), { zrodlo: 'matematyka', nastroj: 'duma', gest: 'glowka' });
    if (/^(?:(?:czy )?(?:liczba )?(?:to )?(?:jest )?(?:liczba )?(?:jest )?(?:nie)?parzyst\w+(?: czy (?:nie)?parzyst\w+| czy nie)?)$/.test(bez)) return mow('parzyste', n % 2 ? `${S(n)} to liczba nieparzysta. Gdy łączymy w pary, jeden zostaje sam.` : `${S(n)} to liczba parzysta. Wszystko da się połączyć w pary i nic nie zostaje.`, n > 0 && n <= 10 ? tablica(Array.from({ length: Math.ceil(n / 2) }, (_, i) => (2 * i + 1 < n ? '●●' : '●')).join('  ')) : tablica(String(n)));
    const zapis = /^jak (?:sie )?(?:czyta|czytamy|przeczytac|zapisac|zapisuje|napisac|pisze|zapisujemy)(?: sie)?(?: cyframi| cyfrowo)? (?:te )?(?:liczbe|liczba)(?: cyframi)?$/.test(bez); if (zapis && n >= 0 && n <= 1e6) return mow('kolejnosc', `Czytamy tak: ${slownie(n)}. Na tablicy masz cyfry i słowa.`, tablica(String(n), ['male', slownie(n)]));
    const sas = /^(?:(?:jaka|ktora) (?:to )?(?:liczba |jest liczba |cyfra )?|co |(?:jak (?:sie )?nazywa (?:sie )?|podaj |powiedz )?liczb[aey] )(?:jest |idzie |stoi |bedzie |nastepuje )?(po|przed|za|nastepna po)$/.exec(bez); if (sas && !(sas[1] === 'przed' && n < 1)) { const w = sas[1] === 'przed' ? n - 1 : n + 1; return mow('kolejnosc', `${sas[1] === 'przed' ? 'Przed liczbą' : 'Po liczbie'} ${slownie(n)} jest ${slownie(w)}.`, tablica(sas[1] === 'przed' ? `${w}, ${n}` : `${n}, ${w}`)); }
    const wiek = /^(?:ktory|jaki) (?:to )?(?:jest |byl |to byl )?wiek(?: to)?(?: rok)?$|^w (?:ktorym|jakim) wieku (?:jest |byl )?rok$|^rok (?:to )?(?:ktory|jaki) (?:to )?wiek$/.test(bez); if (wiek && n >= 100 && n <= 2100) { const w = Math.ceil(n / 100); return mow('wiek', `Rok ${slownie(n)} to ${porzadkowy(w, 'y')} wiek. ${n % 100 ? 'Do liczby setek dodajemy jeden.' : 'To jego ostatni rok.'}`, tablica(rzymska(w), ['male', `rok ${n}`])); }
  }
  if (L.length === 2 && N.every(Number.isInteger)) {
    const [a, b] = N, por = /^(?:co|ktora liczba|ktora|ile|kto) (?:jest |to )?(wieksz\w+|wiecej|mniejsz\w+|mniej) czy$/.exec(bez) || /^czy (?:jest |to )?(wieksz\w+|wiecej|mniejsz\w+|mniej) (?:niz|od)$/.exec('czy ' + bez); if (por && a !== b) { const [x, y] = [Math.max(a, b), Math.min(a, b)], m2 = /^mniej/.test(por[1]); return mow('kolejnosc', m2 ? `Mniejsza liczba to ${slownie(y)}. A ${slownie(x)} jest większa o ${slownie(x - y, 'k').replace(/^jedna$/, 'jeden').replace(/dwie$/, 'dwa')}.` : `Większa liczba to ${slownie(x)}. Jest większa o ${slownie(x - y)}.`, tablica(`${x} > ${y}`)); }
    if (/^(?:jaka|ktora|co|jakie) (?:liczba |liczby )?(?:jest |sa |stoi |lezy )?(?:po)?miedzy (?:a|i)$/.test(bez) && Math.abs(a - b) > 1) { const [y, x] = [Math.min(a, b), Math.max(a, b)], n = Math.min(5, x - y - 1), l = Array.from({ length: n }, (_, i) => y + 1 + i); return mow('kolejnosc', `Między ${slownie(y)} a ${slownie(x)} ${n === 1 ? 'jest' : 'są'}: ${l.map((q) => slownie(q)).join(', ')}${x - y - 1 > n ? ' i dalej po kolei' : ''}.`, tablica([y, ...l, ...(x - y - 1 > n ? ['…'] : []), x].join(', '))); }
  }
  if (/\bile\b/.test(z) && !m.niepewne) { const t = zadanieTekstowe(z); if (t) { const w = policz(t.a, t.d, t.b); return m.mow(`To zadanie z treścią! ${t.bo} ${S(t.a)} ${SLOWNIE_D[t.d]} ${slownie(t.b)} to ${slownie(w)}. Zapisz to i sprawdź, czy tobie wychodzi tak samo.`, { zrodlo: 'matematyka', nastroj: 'duma', gest: 'glowka', ekran: tablica(`${t.a} ${ZNAK[t.d]} ${t.b} = ${w}`) }); } }
  return null;
}

const wzor = (w) => new RegExp(`^(?:${w.split('|').map((x) => (x[0] === '=' ? `${x.slice(1)}` : `${x}\\w*`)).join('|')})$`), MIARKI = MIARY.map(([d, ma, ile]) => ({ d: { n: d[0], s: d[1], w: wzor(d[2]), f: d[3], r: d[4] }, m: { f: ma[0], w: wzor(ma[1]), s: ma[2], r: ma[3] }, ile }));
/** Na te pytania mamy ładniejsze karty: dni tygodnia po kolei, rok przestępny, minuta i godzina razem. */
const NA_KARTACH = new Set(['tydzień', 'rok', 'minuta', 'godzina', 'doba']);
function oMiarach(z, sl, mow) {
  if (!/\bile\b|\bzamien|\bprzelicz|^co to (?:jest )?(?:tuzin|kwadrans)/.test(z)) return null; const k = sl.length <= 7 && !liczbyW(z).some((x) => x.wart >= 1) && PO_KAWALKU.find(([r]) => r.test(z)); if (k && /^(?:ile |co to )/.test(z)) return mow('miary', k[1], tablica(k[2]));
  const L = liczbyW(z); if (L.length > 1) return null; const n = L[0]?.wart ?? 1, wl = sl.filter((_, i) => !L.some((x) => i >= x.od && i < x.do)).filter((s) => !/^(ile|to|jest|sa|ma|maja|w|we|miesci|mieszcza|sie|a|jeden|jedna|jednym|jednej|przelicz|zamien|zamienic|zamieniac|zamienia|przeliczyc|przelicza|jak|na|wynosi|trwa|czyli|caly|cala|calym)$/.test(s)); if (wl.length !== 2 || !Number.isInteger(n)) return null;
  for (const x of MIARKI) {
    const i = wl.findIndex((s) => x.m.w.test(s)), j = wl.findIndex((s, q) => q !== i && x.d.w.test(s)); if (i < 0 || j < 0) continue; const poIle = sl[sl.indexOf('ile') + (['to', 'jest'].includes(sl[sl.indexOf('ile') + 1]) ? (sl[sl.indexOf('ile') + 2] === 'jest' ? 3 : 2) : 1)], przyL = L.length ? sl[L[0].do] || '' : '', doDuzych = L.length && (x.m.w.test(przyL) || (x.d.w.test(poIle || '') && !x.d.w.test(przyL)));      // „zamień 3000 gramów na kilogramy”: liczba stoi przy mniejszej mierze
    if (doDuzych) { if (n % x.ile) return null; const w = n / x.ile; return mow('miary', `${S(n, x.m.r)} ${odmien(n, x.m.f)} to ${slownie(w, x.d.r)} ${odmien(w, x.d.f)}.`, tablica(`${n} ${x.m.s} = ${w} ${x.d.s}`)); }
    if (n === 1 && NA_KARTACH.has(x.d.n)) return null; const w = n * x.ile; if (!L.length && sl[0] === 'jak') return mow('miary', `${wielka(x.d.n)} to ${slownie(w, x.m.r)} ${odmien(w, x.m.f)}. ${j < i ? 'Więc mnożymy przez' : 'Więc dzielimy przez'} ${slownie(x.ile)}.`, tablica(`1 ${x.d.s} = ${w} ${x.m.s}`)); return mow('miary', n === 1 ? `${wielka(x.d.n)} to ${slownie(w, x.m.r)} ${odmien(w, x.m.f)}.` : `${S(n, x.d.r)} ${odmien(n, x.d.f)} to ${slownie(w, x.m.r)} ${odmien(w, x.m.f)}. Bo ${x.d.r === 'k' ? 'jedna' : 'jeden'} to ${slownie(x.ile, x.m.r)}.`, tablica(`${n} ${x.d.s} = ${w} ${x.m.s}`));
  }
  return null;
}

const BOKAMI = { trzema: 3, czterema: 4, piecioma: 5, szescioma: 6, siedmioma: 7, osmioma: 8, dziesiecioma: 10 };
const FIGURA = /^(trojkat|kwadrat|prostokat|romb|trapez|rownoleglobok|pieciokat|szesciokat|siedmiokat|osmiokat|dziesieciokat|owal)\w{0,3}$/, KOLO = /^(kolo|kola|kolko|kolka|okrag|okregu)$/, BRYLA = /^(szescian|prostopadloscian|walec|walca|stozek|stozka|kula|kuli|kule)\w{0,3}$/;
const jakaFigura = (s) => (KOLO.test(s) ? 'kolo' : FIGURA.exec(s)?.[1] || null), jakaBryla = (s) => { const x = BRYLA.exec(s)?.[1]; return !x ? null : /^kul/.test(x) ? 'kula' : /^walc?/.test(x) ? 'walec' : /^stoz/.test(x) ? 'stozek' : x; };
function oFigurach(z, sl, mow, duze) {
  const f = [...new Set(sl.map(jakaFigura).filter(Boolean))], b = [...new Set(sl.map(jakaBryla).filter(Boolean))], L = liczbyW(z), rys = (x) => ({ typ: 'figura', figura: x, nazwa: (FIGURY[x] || BRYLY[x])[0] });
  if (/\bobwod|\bpole\b|\bpola\b/.test(z) && !/\bpolu\b/.test(z) && (f.length === 1 || /^(?:co to (?:jest )?|jak (?:sie )?(?:liczy|liczyc|obliczyc|policzyc) )(?:sie )?obwod$/.test(z))) return miaraFigury(z, f[0], L, sl, mow, rys, duze);
  if (!f.length && !b.length) { const n = /^(?:jak (?:sie )?nazywa(?: sie)? |co to za |jaka (?:to )?|jaka figura )?(?:ta )?(?:figura|ksztalt|wielokat).* (?:bok|kat)/.test(z) ? (L.length === 1 && L[0].wart) || BOKAMI[sl.find((s) => BOKAMI[s])] || 0 : 0, x = n && { 3: 'trojkat', 5: 'pieciokat', 6: 'szesciokat', 7: 'siedmiokat', 8: 'osmiokat', 10: 'dziesieciokat' }[n]; return x ? mow('figury', `To ${FIGURY[x][0]}! ${FIGURY[x][3]}`, rys(x)) : n === 4 ? mow('figury', 'To czworokąt! Czworokątem jest na przykład kwadrat, prostokąt i trapez.', rys('prostokat')) : null; }
  const ZWYKLE = /^(ile|jest|ma|maja|w|co|to|za|jak|wyglada|wygladaja|pokaz|pokazesz|narysuj|narysujesz|namaluj|mi|nam|bokow|boki|bok|katow|katy|kat|rogow|rogi|wierzcholk\w+|scian|sciany|krawedzi\w*|figur\w*|bryl\w*|ksztalt\w*|czym|rozni|sie|od|a|i|jaka|jaki|jest|roznica|miedzy|opowiedz|o|geometryczn\w+|taki|taka|jaki)$/; if (sl.some((s) => !ZWYKLE.test(s) && !jakaFigura(s) && !jakaBryla(s))) return null;
  if (/^(?:kolo|kola|kolko|kula|kule|kuli|walec)$/.test(z)) return null;
  if (/rozni|roznica/.test(z) && f.length === 2) { const [x, y] = f.map((q) => FIGURY[q]); return mow('figury', f.includes('kwadrat') && f.includes('prostokat') ? 'Oba mają cztery proste kąty. Ale kwadrat ma wszystkie boki tak samo długie, a w prostokącie dwa mogą być dłuższe. Kwadrat to taki szczególny prostokąt!' : `${x[3]} ${y[3]}`, rys(f[0])); }
  if (f.length === 1) {
    const x = FIGURY[f[0]], ile = /^ile (?:jest )?(bok|kat|rog|wierzchol)/.exec(z); if (ile) { const co = { bok: ['bok', 'boki', 'boków'], kat: ['kąt', 'kąty', 'kątów'], rog: ['róg', 'rogi', 'rogów'], wierzchol: ['wierzchołek', 'wierzchołki', 'wierzchołków'] }[ile[1]]; return mow('figury', x[2] ? `${wielka(x[0])} ma ${slownie(x[2])} ${odmien(x[2], co)}. Policz na tablicy!` : `${wielka(x[0])} nie ma ani jednego! Jest całe okrągłe.`.replace('Owal nie ma ani jednego! Jest całe okrągłe.', 'Owal nie ma ani jednego! Jest cały zaokrąglony.'), rys(f[0])); }
    if (/^(?:co to|jak wyglada|pokaz|pokazesz|narysuj|narysujesz|namaluj|opowiedz)/.test(z)) return mow('figury', x[3], rys(f[0])); return null;
  }
  if (b.length === 1) {
    const x = BRYLY[b[0]], ile = /^ile (?:jest )?(scian|krawedz|wierzchol|rog)/.exec(z); if (ile && /oscian|escian|kula/.test(b[0])) { const [n, fo] = { scian: [x[3], ['ścianę', 'ściany', 'ścian']], krawedz: [x[4], ['krawędź', 'krawędzie', 'krawędzi']], wierzchol: [x[5], ['wierzchołek', 'wierzchołki', 'wierzchołków']], rog: [x[5], ['róg', 'rogi', 'rogów']] }[ile[1]]; return mow('figury', n ? `${wielka(x[0])} ma ${slownie(n, 'k')} ${odmien(n, fo)}.` : x[2], rys(b[0])); }
    if (/^(?:co to|jak wyglada|pokaz|narysuj|namaluj)/.test(z) && !(b[0] === 'kula' && /^(?:pokaz|narysuj)/.test(z) && !/bryl|figur/.test(z) && sl.length > 4)) return mow('figury', x[2], rys(b[0]));
  }
  return null;
}
function miaraFigury(z, f, L, sl, mow, rys, duze) {
  const n = L.map((x) => x.wart), cm = sl.some((s) => /^(cm|centymetr)/.test(s)) ? ['centymetr', 'centymetry', 'centymetrów'] : sl.some((s) => /^(m|metr\w*)$/.test(s)) ? ['metr', 'metry', 'metrów'] : null, j = (w) => (cm ? ' ' + odmien(w, cm) : ''), obwod = /obwod/.test(z);
  if (!n.length) { if (duze) return null; if (obwod) return mow('figury', 'Obwód to długość całego brzegu, dookoła. Dodajemy do siebie wszystkie boki i gotowe!', rys(f || 'prostokat')); return f === 'kwadrat' || f === 'prostokat' ? mow('figury', `Pole mówi, ile miejsca zajmuje figura w środku. ${f === 'kwadrat' ? 'W kwadracie mnożymy bok przez bok.' : 'W prostokącie mnożymy jeden bok przez drugi.'}`, rys(f)) : null; }
  if (/\bo (?:polu|obwodzie)\b|\bpole (?:to|wynosi|jest rowne)\b.*\bobwod|\bobwod\w* (?:to|wynosi|jest rowny)\b.*\bpol/.test(z) || new Set(sl.flatMap((s) => (/^(?:mm|milimetr)/.test(s) ? ['mm'] : /^(?:cm|cent[iy]metr)/.test(s) ? ['cm'] : /^(?:dm|decymetr)/.test(s) ? ['dm'] : /^(?:km|kilometr)/.test(s) ? ['km'] : /^(?:m|metr\w*)$/.test(s) ? ['m'] : []))).size > 1) return null;      // „3 cm na 2 dm”, „kwadrat o obwodzie 20”: to liczy matematyka-starsza.js
  if (n.some((x) => !Number.isInteger(x) || x < 1 || x > 1000)) return null; const kwadratowe = (w) => (cm ? ` ${odmien(w, cm)} ${odmien(w, ['kwadratowy', 'kwadratowe', 'kwadratowych'])}` : '');
  if (f === 'kwadrat' && n.length === 1) { const [a] = n, w = obwod ? 4 * a : a * a; return mow('figury', obwod ? `Kwadrat ma cztery takie same boki, więc liczymy: cztery razy ${slownie(a)}. Obwód to ${slownie(w)}${j(w)}.` : `Pole kwadratu to bok razy bok, czyli ${slownie(a)} razy ${slownie(a)}. Wychodzi ${slownie(w)}${kwadratowe(w)}.`, tablica(obwod ? `4 × ${a} = ${w}` : `${a} × ${a} = ${w}`)); }
  if (f === 'prostokat' && n.length === 2) { const [a, b] = n, w = obwod ? 2 * (a + b) : a * b; return mow('figury', obwod ? `Prostokąt ma dwa boki po ${slownie(a)} i dwa po ${slownie(b)}. Dodajemy wszystkie cztery i obwód to ${slownie(w)}${j(w)}.` : `Pole prostokąta to ${slownie(a)} razy ${slownie(b)}. Wychodzi ${slownie(w)}${kwadratowe(w)}.`, tablica(obwod ? `${a} + ${b} + ${a} + ${b} = ${w}` : `${a} × ${b} = ${w}`)); }
  if (f === 'trojkat' && obwod && n.length === 3) { const w = n[0] + n[1] + n[2]; return mow('figury', `Dodajemy trzy boki: ${n.map((x) => slownie(x)).join(' plus ')}. Obwód to ${slownie(w)}${j(w)}.`, tablica(`${n.join(' + ')} = ${w}`)); }
  return null;
}
