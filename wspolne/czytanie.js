// Cyfry i skróty zamienione na słowa tak, jak mówi człowiek: „w 1865 r.” to „w tysiąc osiemset sześćdziesiątym piątym roku”.
// Głosy czytają je po swojemu i zwykle źle, dlatego robi to program. Moduł bez sieci, działa tak samo w Node i na telefonie.
import { slownie, odmien } from './tekst.js';

const PORZ = ['zerow', 'pierwsz', 'drug', 'trzec', 'czwart', 'piąt', 'szóst', 'siódm', 'ósm', 'dziewiąt', 'dziesiąt', 'jedenast', 'dwunast', 'trzynast', 'czternast', 'piętnast', 'szesnast', 'siedemnast', 'osiemnast', 'dziewiętnast'];
const PORZ_DZ = ['', '', 'dwudziest', 'trzydziest', 'czterdziest', 'pięćdziesiąt', 'sześćdziesiąt', 'siedemdziesiąt', 'osiemdziesiąt', 'dziewięćdziesiąt'], PORZ_ST = ['', 'setn', 'dwusetn', 'trzechsetn', 'czterechsetn', 'pięćsetn', 'sześćsetn', 'siedemsetn', 'osiemsetn', 'dziewięćsetn'];
const konc = (r, k) => (r === 'drug' ? r + ({ y: 'i', ego: 'iego', emu: 'iemu', ym: 'im', a: 'a', ej: 'iej', ą: 'ą', e: 'ie', ych: 'ich' })[k] : r === 'trzec' ? r + 'i' + ({ y: '', ego: 'ego', emu: 'emu', ym: 'm', a: 'a', ej: 'ej', ą: 'ą', e: 'e', ych: 'ch' })[k] : r + k);
/** Liczebnik porządkowy: porzadkowy(1865, 'ym') ➜ „tysiąc osiemset sześćdziesiątym piątym”. Końcówki jak w słowie „nowy”. */
export function porzadkowy(n, k = 'y') {
  const r = n % 100, s = Math.floor(n / 100) % 10, t = Math.floor(n / 1000);
  if (!r) { if (s) return `${t ? slownie(t * 1000) + ' ' : ''}${konc(PORZ_ST[s], k)}`; return n ? konc(({ 1: 'tysięczn', 2: 'dwutysięczn', 3: 'trzytysięczn' })[t] || `${dopelniacz(t).replace(/ /g, '')}tysięczn`, k) : konc(PORZ[0], k); }
  const w = r < 20 ? konc(PORZ[r], k) : konc(PORZ_DZ[Math.floor(r / 10)], k) + (r % 10 ? ' ' + konc(PORZ[r % 10], k) : ''); return `${n - r ? slownie(n - r) + ' ' : ''}${w}`;
}
const D1 = ['zera', 'jednego', 'dwóch', 'trzech', 'czterech', 'pięciu', 'sześciu', 'siedmiu', 'ośmiu', 'dziewięciu', 'dziesięciu', 'jedenastu', 'dwunastu', 'trzynastu', 'czternastu', 'piętnastu', 'szesnastu', 'siedemnastu', 'osiemnastu', 'dziewiętnastu'];
const D10 = ['', '', 'dwudziestu', 'trzydziestu', 'czterdziestu', 'pięćdziesięciu', 'sześćdziesięciu', 'siedemdziesięciu', 'osiemdziesięciu', 'dziewięćdziesięciu'], D100 = ['', 'stu', 'dwustu', 'trzystu', 'czterystu', 'pięciuset', 'sześciuset', 'siedmiuset', 'ośmiuset', 'dziewięciuset'];
/** Kogo, czego: dopelniacz(330) ➜ „trzystu trzydziestu”. */
export function dopelniacz(n) {
  const gr = (g) => [D100[Math.floor(g / 100)], g % 100 >= 20 ? D10[Math.floor((g % 100) / 10)] : '', g % 100 >= 20 ? (g % 10 ? (g % 10 === 1 ? 'jeden' : D1[g % 10]) : '') : g % 100 ? (g > 100 && g % 100 === 1 ? 'jeden' : D1[g % 100]) : ''].filter(Boolean).join(' ');
  if (!n) return D1[0]; const w = []; for (const [x, jeden, wiele] of [[1e9, 'miliarda', 'miliardów'], [1e6, 'miliona', 'milionów'], [1e3, 'tysiąca', 'tysięcy']]) { const g = Math.floor(n / x) % 1000; if (g) w.push(g === 1 ? jeden : `${gr(g)} ${wiele}`); } if (n % 1000) w.push(gr(n % 1000)); return w.join(' ');
}
const RZYM = { I: 1, V: 5, X: 10, L: 50 }, rzym = (s) => [...s].reduce((a, z, i) => a + (RZYM[z] < (RZYM[s[i + 1]] || 0) ? -RZYM[z] : RZYM[z]), 0);

// jednostka: [1, 2–4, 5+, ułamek, rodzaj]
const J = (a, b, c, d, r = 'm') => [a, b, c, d, r], metr = (p) => J(`${p}metr`, `${p}metry`, `${p}metrów`, `${p}metra`), gram = (p) => J(`${p}gram`, `${p}gramy`, `${p}gramów`, `${p}grama`), z = (j, [a, b, c, d]) => J(`${j[0]} ${a}`, `${j[1]} ${b}`, `${j[2]} ${c}`, `${j[3]} ${d}`, j[4]);
const KW = ['kwadratowy', 'kwadratowe', 'kwadratowych', 'kwadratowego'], SZ = ['sześcienny', 'sześcienne', 'sześciennych', 'sześciennego'], NA = (x) => [x, x, x, x], bajt = (p) => J(`${p}bajt`, `${p}bajty`, `${p}bajtów`, `${p}bajta`), STOPIEN = J('stopień', 'stopnie', 'stopni', 'stopnia');
const JEDNOSTKI = { km: metr('kilo'), m: metr(''), cm: metr('centy'), mm: metr('mili'), kg: gram('kilo'), g: gram(''), mg: gram('mili'), t: J('tona', 'tony', 'ton', 'tony', 'k'), l: J('litr', 'litry', 'litrów', 'litra'), ha: J('hektar', 'hektary', 'hektarów', 'hektara'),
  'km²': z(metr('kilo'), KW), 'm²': z(metr(''), KW), 'cm²': z(metr('centy'), KW), 'km³': z(metr('kilo'), SZ), 'm³': z(metr(''), SZ), 'cm³': z(metr('centy'), SZ), 'km/h': z(metr('kilo'), NA('na godzinę')), 'm/s': z(metr(''), NA('na sekundę')), 'km/s': z(metr('kilo'), NA('na sekundę')),
  '°C': z(STOPIEN, NA('Celsjusza')), '°': STOPIEN, '%': J('procent', 'procent', 'procent', 'procent'), h: J('godzina', 'godziny', 'godzin', 'godziny', 'k'), min: J('minuta', 'minuty', 'minut', 'minuty', 'k'), s: J('sekunda', 'sekundy', 'sekund', 'sekundy', 'k'), GB: bajt('giga'), MB: bajt('mega'), zł: J('złoty', 'złote', 'złotych', 'złotego'), gr: J('grosz', 'grosze', 'groszy', 'grosza') };
const NAZWA_J = Object.keys(JEDNOSTKI).sort((a, b) => b.length - a.length).join('|');
const TYSIACE = { tys: J('tysiąc', 'tysiące', 'tysięcy', 'tysiąca'), mln: J('milion', 'miliony', 'milionów', 'miliona'), mld: J('miliard', 'miliardy', 'miliardów', 'miliarda') };
const MIES = 'stycznia|lutego|marca|kwietnia|maja|czerwca|lipca|sierpnia|września|października|listopada|grudnia', ZENSKIE = /^(?:łap|nog|ręc|pand|gwiazd|planet|godzin|minut|sekund|stron|liter|liczb|osob|kul|rzek|wysp|wież|gór|warstw|częś|komor|nazw|ton|płyt|książ|piłk|drużyn|bramk|kart|zagad|bajk|pętl|strun|par[ya]|grup|odmian|ras[ya]|epok|kropk|mandaryn|bombk|noc|płetw|szczęk|macek|mack|kości|cyfr|dziewczyn|siostr|córk|komór|żył|tętnic|nerk|półkul|rakiet|sond|misj|wojn|bitw|krow|owc|kaczk|ryb|żab|sów|kobiet|dynasti|wersj|osi|rodzin|połów|korbk|monet)/;
const D_PRZED = '(?:[Oo]d|[Dd]o|[Oo]koło|koło|[Bb]lisko|[Pp]owyżej|[Pp]oniżej|[Zz]|[Zz]e|bez|dla|spośród|wśród|długości|wysokości|szerokości|głębokości|grubości|średnicy|masie|wadze|powierzchni|objętości|prędkości|prędkością|odległości|temperatury|temperaturze|wieku|ciągu|liczby|maksymalnie do)';

/** Liczba z ułamkiem i jednostką w mianowniku albo dopełniaczu („czego”). */
function ile(tekst, j, d) {
  const t = tekst.replace(/[\s\u00a0\u202f]/g, '').replace('.', ','), n = Number(t.replace(',', '.')), [, u] = t.split(','), r = j?.[4];
  if (u) { if (/^0+$/.test(u)) return ile(t.split(',')[0], j, d); const c = Math.floor(n), po = j ? ' ' + j[3] : ''; return (u === '5' ? (c === 0 ? 'pół' : c === 1 ? (r === 'k' ? 'półtorej' : 'półtora') : `${d ? dopelniacz(c) : slownie(c, r)} i pół`) : `${slownie(c)} przecinek ${u.replace(/0(?=\d)/g, 'zero ').replace(/\d+$/, (x) => slownie(+x))}`) + po; }
  if (d) return `${n === 1 && r === 'k' ? 'jednej' : dopelniacz(n)}${j ? ' ' + (n === 1 ? j[3] : j[2]) : ''}`;
  return `${slownie(n, r)}${j ? ' ' + odmien(n, j) : ''}`;
}
const LICZBA = '\\d{1,3}(?:[ \\u00a0\\u202f]\\d{3})+(?:,\\d+)?(?!\\d)|\\d+(?:[.,]\\d+)?', re = (s, f = 'gu') => new RegExp(s, f);
/** Imię władcy z numerem: „Jana III” ➜ „Jana Trzeciego”, „Elżbieta II” ➜ „Elżbieta Druga”. */
const IMIE_K = /^(Elżbiet|Katarzyn|Wiktori|Mari|Ann|Kleopatr|Małgorzat|Krystyn|Izabel|Zofi|Jadwig|Joann|Marii|Berenik|Arsino)/;
function numer(im, n) { const k = IMIE_K.test(im) ? (/a$/.test(im) ? 'a' : /[ęą]$/.test(im) ? 'ą' : 'ej') : /(ego|a)$/.test(im) ? 'ego' : /(owi|emu)$/.test(im) ? 'emu' : /(em|ym|im|ie|u)$/.test(im) ? 'ym' : 'y'; const w = porzadkowy(n, k); return w[0].toUpperCase() + w.slice(1); }

/** Najpierw to, co ma własną odmianę (lata, daty, wieki, władcy), potem liczby z jednostką, na końcu gołe liczby i skróty. */
export function naGlos(tekst) {
  let t = ' ' + String(tekst).replace(/[\u00a0\u202f\u2009]/g, ' ') + ' ';
  const rok = (x, k) => porzadkowy(+x, k), zam = (s, f, fl) => { t = t.replace(re(s, fl), f); };
  // skróty, od których zależy odmiana
  zam('(?:H2O|H₂O)(?!\\p{L})', 'ha dwa o'); zam('(?:CO2|CO₂)(?!\\p{L})', 'ce o dwa'); zam('(\\p{L})(\\d)', '$1 $2'); zam('(\\d)(\\p{Lu}\\p{Ll})', '$1 $2');
  zam('(\\s)(\\d{3,4}) r\\.(?=\\s+\\p{Lu}|\\s*$)', '$1$2 roku.'); zam('(\\s)(\\d{3,4}) r\\.', '$1$2 roku'); zam('([IVX]+) w\\.(?=\\s+\\p{Lu}|\\s*$)', '$1 wieku.'); zam('([IVX]+) w\\.', '$1 wieku');
  zam('p\\.\\s?n\\.\\s?e\\.(?=\\s+\\p{Lu}|\\s*$)', 'przed naszą erą.'); zam('p\\.\\s?n\\.\\s?e\\.', 'przed naszą erą'); zam('(\\s)n\\.\\s?e\\.', '$1naszej ery'); zam('n\\.\\s?p\\.\\s?m\\.(?=\\s+\\p{Lu}|\\s*$)', 'nad poziomem morza.'); zam('n\\.\\s?p\\.\\s?m\\.', 'nad poziomem morza'); zam('(\\s)ok\\.\\s', '$1około ');
  zam('(\\s|\\()[-−–](?=\\d)', '$1minus '); zam('(\\s(?:o|od|do|po|przed|około|O|Od|Do|Po|Przed|Około))? (\\d{1,2}):(\\d\\d)(?![\\d:])', (m, p, h, mi) => (+h > 24 || +mi > 59 ? m : `${p || ''} ${porzadkowy(+h, p ? 'ej' : 'a')}${+mi ? ' ' + (mi[0] === '0' ? 'zero ' : '') + slownie(+mi, 'k') : ''}`));
  zam('(\\s\\(?)(\\d{1,3})/(\\d{1,3})(?![\\d/])', (m, p, a, b) => (+b < 2 || +a >= +b ? m : `${p}${a === '1' && b === '2' ? 'pół' : `${a === '1' ? 'jedna' : slownie(+a, 'k')} ${porzadkowy(+b, odmien(+a, ['a', 'e', 'ych']))}`}`)); zam('(\\s\\(?)(\\d{1,3}):(\\d{1,3})(?![\\d:])', (m, p, a, b) => `${p}${slownie(+a)} do ${dopelniacz(+b)}`);
  zam('\\s\\((\\d{3,4})\\s?[–—-]\\s?(\\d{3,4})\\)', (m, a, b) => `, w latach od ${rok(a, 'ego')} do ${rok(b, 'ego')},`);
  zam('([Mm]iędzy) (\\d{1,2})\\.? a (\\d{1,2})\\.? rokiem', (m, p, a, b) => `${p} ${porzadkowy(+a, 'ym')} a ${porzadkowy(+b, 'ym')} rokiem`);
  zam('(\\s)(\\d{1,2})\\.(\\s)(\\p{Ll}+)', (m, p, a, o, s) => { const k = ZENSKIE.test(s) || /^klas/.test(s) ? (/a$/.test(s) ? 'a' : /[ęą]$/.test(s) ? 'ą' : 'ej') : /^(miejsc|piętr)/.test(s) ? (/e$|o$/.test(s) ? 'e' : /a$/.test(s) ? 'ego' : 'ym') : /^(roku|dnia|wieku|tygodnia|miesiąca)$/.test(s) ? 'ego' : /^(rok|dzień|wiek|tydzień|miesiąc)$/.test(s) ? 'y' : /^(dniu|tygodniu|miesiącu|semestrze)$/.test(s) ? 'ym' : ''; return k ? `${p}${porzadkowy(+a, k)}${o}${s}` : m; });
  zam('(\\s[Ww]) (\\d+)\\s?%', (m, p, a) => `${p} ${dopelniacz(+a)} procentach`); zam('(\\s[Oo]d) ([IVX]+) do ([IVX]+) wieku', (m, p, a, b) => `${p} ${porzadkowy(rzym(a), 'ego')} do ${porzadkowy(rzym(b), 'ego')} wieku`);
  // daty, lata, wieki
  zam(`(\\d{1,2}) (${MIES})(?: (\\d{3,4})(?:( roku)|(?= (?!\\d))|(?=[.,;)])))?`, (m, d, mi, r) => `${porzadkowy(+d, 'ego')} ${mi}${r ? ` ${rok(r, 'ego')} roku` : ''}`);
  zam('(w latach|lata|lat|latami|w roku|w) (\\d{3,4})\\s?[–—-]\\s?(\\d{2,4})(?: roku)?(?=[\\s.,;)])', (m, p, a, b) => { if (p === 'w' && a.length < 4) return m; const pel = b.length === 2 ? a.slice(0, a.length - 2) + b : b; return `${p === 'w' ? 'w latach' : p} od ${rok(a, 'ego')} do ${rok(pel, 'ego')}${/^w( roku)?$/.test(p) ? '' : ''}`; });
  zam('(\\s[Oo]d) (\\d{4}) (do|–) (\\d{4})(?: roku)?', (m, p, a, l, b) => `${p} ${rok(a, 'ego')} do ${rok(b, 'ego')} roku`);
  zam('(\\s(?:w|we|W|We|po|Po|o)) (\\d{3,4}) roku', (m, p, r) => `${p} ${rok(r, 'ym')} roku`); zam('(\\s(?:przed|Przed)) (\\d{3,4}) roku', (m, p, r) => `${p} ${rok(r, 'ym')} rokiem`); zam('(\\s)(\\d{3,4}) roku', (m, p, r) => `${p}${rok(r, 'ego')} roku`); zam('(\\s)(\\d{3,4}) rok(?=[\\s.,])', (m, p, r) => `${p}${rok(r, 'y')} rok`);
  zam('(\\s(?:w|W|po|od|do) roku|\\s[Rr]ok) (\\d{3,4})(?=[\\s.,;])', (m, p, r) => (/ok$/.test(p) && r.length < 4 ? m : `${p} ${rok(r, /ok$/.test(p) ? 'y' : /od|do/.test(p) ? 'ego' : 'ym')}`));
  zam('(\\s(?:w|W)) (1\\d{3}|20\\d\\d)(?=[.,;]|\\s+(?:i|oraz|a|przez|został\\w*|był\\w*|powstał\\w*|na|w|we|z|po|do|zbudowan\\w*|wynala\\w*|odkry\\w*)\\s)', (m, p, r) => `${p} ${rok(r, 'ym')} roku`);
  zam('(\\s(?:w|W)) latach (\\d)0\\.(?: ([IVX]+) wieku)?', (m, p, d, w) => `${p} latach ${konc(PORZ_DZ[d] || PORZ[10], 'ych')}${w ? ` ${porzadkowy(rzym(w), 'ego')} wieku` : ''}`); zam('(\\s)([Ll]ata?) (\\d)0\\.', (m, p, l, d) => `${p}${l} ${konc(PORZ_DZ[d] || PORZ[10], /t$/.test(l) ? 'ych' : 'e')}`);
  zam('(\\s)([IVX]+)-wieczn', (m, p, w) => `${p}${porzadkowy(rzym(w), 'o').replace(/ /g, '')}wieczn`);
  zam('(\\s\\S+\\s)([IVX]+)(?:( i |\\s?[–—-]\\s?)([IVX]+))? (wieku|wiek|wiekiem|wieki|wieków)(?!\\p{L})', (m, p, a, l, b, s) => { const k = s === 'wiek' ? 'y' : s === 'wiekiem' ? 'ym' : s === 'wieki' ? 'y' : s === 'wieku' && /\s(w|we|po|o)\s$/i.test(' ' + p) ? 'ym' : 'ego'; const nz = l && !/ i /.test(l); return `${p}${nz && k === 'ego' ? 'od ' : ''}${porzadkowy(rzym(a), k)}${b ? `${nz ? (k === 'ego' ? ' do ' : ' i ') : l}${porzadkowy(rzym(b), k)}` : ''} ${s}`; });
  zam('(\\s)([IVX]+)(?: i ([IVX]+))? (wojn|Wojn|Rzeczypospolit|Rzeczpospolit)(\\p{Ll}+)', (m, p, a, b, s, e) => { const k = /^R/.test(s) ? (/a$/.test(e) ? 'a' : /ą$/.test(e) ? 'ą' : 'ej') : ({ a: 'a', ę: 'ą', ą: 'ą' })[e] || 'ej'; return `${p}${porzadkowy(rzym(a), k)}${b ? ' i ' + porzadkowy(rzym(b), k) : ''} ${s}${e}`; });
  zam('(\\p{Lu}\\p{Ll}{2,}) ([IVX]{1,5})(?![\\p{L}\\d-])', (m, im, n) => `${im} ${numer(im, rzym(n))}`); zam('(\\s)([IVX]{2,5})(?![\\p{L}\\d-])', (m, p, n) => `${p}${porzadkowy(rzym(n), 'y')}`);
  // liczby z jednostką: przedziały, dopełniacz po „do”, „około”, „o długości”
  zam(`(\\s${D_PRZED}\\s(?:minus )?)?(${LICZBA})\\s?[–—-]\\s?(${LICZBA})\\s?(tys\\.|mln|mld|${NAZWA_J})(?![\\p{L}\\d²³])`, (m, p, a, b, j) => { const u = TYSIACE[j.replace('.', '')] || JEDNOSTKI[j]; return `${p || ' '}${/ od | do /i.test(p || '') ? '' : 'od '}${ile(a, null, 1)} do ${ile(b, u, 1)}`.replace(/^(\S)/, ' $1'); });
  zam(`(\\s[Oo]d\\s)(${LICZBA})\\s?(tys\\.|mln|mld|${NAZWA_J})?(?= do ${''}\\d)`, (m, p, a, j) => `${p}${ile(a, j ? TYSIACE[j.replace('.', '')] || JEDNOSTKI[j] : null, 1)}`);
  zam(`(\\s${D_PRZED}\\s(?:minus )?)?(${LICZBA})\\s?(tys\\.|mln|mld)(?:\\s(${NAZWA_J}))?(?![\\p{L}\\d²³])`, (m, p, a, j, k) => { const u = TYSIACE[j.replace('.', '')]; return `${p || ''}${a === '1' && !p ? u[0] : a === '1' ? u[3] : ile(a, u, p)}${k ? ' ' + JEDNOSTKI[k][2] : ''}`; }, 'giu');
  zam(`(\\s${D_PRZED}\\s(?:minus )?)?(${LICZBA})\\s?(${NAZWA_J})(?![\\p{L}\\d²³])`, (m, p, a, j) => `${p || ''}${ile(a, JEDNOSTKI[j], p)}`);
  // gołe liczby: „do 40 zębów” ➜ „do czterdziestu”, „w 3 miejscach” ➜ „w trzech”, „2 łapy” ➜ „dwie łapy”
  zam(`(\\s${D_PRZED}\\s(?:minus )?)?(${LICZBA})(?:\\s?[–—]\\s?(${LICZBA}))?(\\s+(\\p{L}+))?`, (m, p, a, b, sp, s) => {
    const r = s && ZENSKIE.test(s.toLowerCase()) ? 'k' : 'm', n = Number(a.replace(/\s/g, '').replace(',', '.')), m2 = b && Number(b.replace(/\s/g, '').replace(',', '.')); if (/(ami|laty|liczbami)$/.test(s || '') && !b) return `${p || ''}${{ 2: 'dwoma', 3: 'trzema', 4: 'czterema' }[n] || dopelniacz(n)}${sp}`;
    if (b && s && !p && Number.isInteger(n) && odmien(m2, [0, 0, 1]) === 0 && m2 - n <= 2 && m2 > n) return `${Array.from({ length: m2 - n + 1 }, (_, i) => slownie(n + i, r)).join(', ')}${sp}`;
    const d = !!p && !/(ami|em|ą)$/.test(s || '') || (/(ach|ech)$/.test(s || '') && s.length > 4);
    if (b) return / od | do /i.test(p || '') || odmien(m2, [0, 0, 1]) || d ? `${p || ''}${/ od | do /i.test(p || '') ? '' : 'od '}${ile(a, null, 1)} do ${ile(b, null, 1)}${sp || ''}` : `${p || ''}${ile(a, [,, , , r])} do ${ile(b, [,, , , r])}${sp || ''}`.replace(/undefined/g, '');
    const l = /,\d/.test(a) ? ile(a) : d ? (a === '1' && r === 'k' ? 'jednej' : dopelniacz(Number(a.replace(/\s/g, '')))) : a === '1' && /ę$/.test(s || '') ? 'jedną' : a === '1' && /[eo]$/.test(s || '') ? 'jedno' : slownie(Number(a.replace(/\s/g, '').replace(',', '.')), r); return `${p || ''}${l}${sp || ''}`;
  });
  // skróty bez odmiany
  for (const [a, b] of [['m\\.\\s?in\\.', 'między innymi'], ['tzw\\.\\s', ''], ['np\\.', 'na przykład'], ['itd\\.', 'i tak dalej'], ['itp\\.', 'i tym podobne'], ['tj\\.', 'to jest'], ['tzn\\.', 'to znaczy'], ['wg', 'według'], ['im\\.', 'imienia'], ['ul\\.', 'ulica'], ['dr', 'doktor'], ['prof\\.', 'profesor'], ['r\\.', 'roku'], ['tys\\.', 'tysięcy'], ['mln', 'milionów'], ['mld', 'miliardów']]) zam(`(\\s|\\()${a}(?![\\p{L}\\d])`, `$1${b}`, 'giu');
  zam('(\\s)([Śś])w\\.\\s(\\p{Lu}\\p{Ll}+)', (m, p, s, im) => `${p}${s}więt${/^(Ann|Mari|Barbar|Katarzyn|Łucj|Jadwig|Klar|Teres|Zofi|Helen)/.test(im) ? (/a$/.test(im) ? 'a' : 'ej') : /a$|ego$/.test(im) ? 'ego' : 'y'} ${im}`);
  return t.trim();
}
