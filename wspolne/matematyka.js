// Matematyka liczona kodem, nie zgadywana przez model.
import { uprosc, liczbyW, slownie, odmien, zdania } from './tekst.js';
import { zadanieDuze } from './lamiglowki.js';
import { zadanieSrednie } from './rachunki.js';

export const RZECZY = [
  { r: 'm', f: ['pierożek', 'pierożki', 'pierożków'], znak: '🥟' },
  { r: 'm', f: ['bambusek', 'bambuski', 'bambusków'], znak: '🎋' },
  { r: 'k', f: ['mandarynka', 'mandarynki', 'mandarynek'], znak: '🍊' },
  { r: 'k', f: ['bombka', 'bombki', 'bombek'], znak: '🔮' },
  { r: 'm', f: ['pierniczek', 'pierniczki', 'pierniczków'], znak: '🍪' },
  { r: 'n', f: ['jabłuszko', 'jabłuszka', 'jabłuszek'], znak: '🍎' },
  { r: 'k', f: ['gwiazdka', 'gwiazdki', 'gwiazdek'], znak: '⭐' },
  { r: 'n', f: ['serduszko', 'serduszka', 'serduszek'], znak: '💗' },
];
// biernik: „mam jedną mandarynkę”, „mam jeden pierożek”
export const biernik = (n, x) => (n === 1 && x.r === 'k' ? 'jedną ' + x.f[0].replace(/a$/, 'ę') : `${slownie(n, x.r)} ${odmien(n, x.f)}`);
export const mianownik = (n, x) => `${slownie(n, x.r)} ${odmien(n, x.f)}`;

const DZIALANIA = [
  [/\b(?:plus|dodac|dodaj|dodane do|i jeszcze)\b|\+/, '+'],
  [/\b(?:minus|odjac|odejmij|odjete)\b|\s-\s/, '-'],
  [/\b(?:razy|pomnozyc przez|pomnozone przez|pomnoz przez)\b|\*/, '*'],
  [/\b(?:podzielic (?:na|przez)|podzielone (?:na|przez)|podziel (?:na|przez)|dzielone (?:na|przez))\b|\//, '/'],
];
export const policz = (a, d, b) => (d === '+' ? a + b : d === '-' ? a - b : d === '*' ? a * b : b ? a / b : NaN);
export const SLOWNIE_D = { '+': 'plus', '-': 'minus', '*': 'razy', '/': 'podzielić przez' };

/** Ułamki, przecinki, procenty, potęgi, godziny i dłuższe zadania liczy matematyka-starsza.js. Tu wyszedłby wynik z kawałka zdania („jedna druga plus jedna czwarta” ➜ jeden plus jeden), więc wolimy null. */
const UL = '(?:jedn(?:a|ej)|dwie|trzy|cztery|piec|szesc|siedem|osiem|dziewiec|dziesiec|\\d+) (?:drug|trzeci|czwart|piat|szost|siodm|osm|dziewiat|dziesiat|setn|tysieczn|[a-z]{3,}(?:nast|dziest|dziesiat))(?:a|e|ie|ich|ch|ych|iej|ej)\\b';
export const ULAMKOWE = new RegExp(`\\d[.,/]\\d|%|\\b(?:przecinek|procent\\w*|pol|polow\\w+|poltor\\w+|cwierc\\w*)\\b|\\b${UL}`), NIE_TU = /\^|\b(?:poteg\w*|pierwiast\w*|nawias\w*|do (?:kwadratu|szescianu)|(?:odjac|odje\w+|odejmij) od)\b/;
const WYNIK = /^(?:to|=|jest|daje|wynosi|bedzie|rowna)$/, PYTANIE = /(?:^| )(?:ile|to|jest|bedzie|daje|wynosi|oblicz|policz|a|i|wiec|czyli)$/, DODATEK = /^(?:ile|to|=|jest|bedzie|razem|prosze|pandziczku|teraz|wynosi|daje)$/;

/** Rozpoznaje proste działanie w pytaniu dziecka: „ile to jest dwa plus trzy?” */
export function znajdzDzialanie(tekst) {
  const u = uprosc(tekst); if (ULAMKOWE.test(u.replace(/(^|\D)\d+\/\d+(?!\S)/g, '$1')) || NIE_TU.test(u) || /[√∛²³½¼¾^]/.test(String(tekst)) || (u.match(/\d+\/\d+/g) || []).some((x) => { const [g, d] = x.split('/'); return +g % +d; })) return null;      // „3/4” to ułamek, a nie trzy na cztery osoby
  if (/\d[-:]\d/.test(u) && !/\bile\b|\boblicz|\bpolicz|\bwynosi\b|\browna\b|=/.test(u)) return null;      // „wygraliśmy 3:2”, „jest 12:30”, „6-7” to nie działanie
  const t = ' ' + uprosc(tekst).replace(/(\d)\s?x\s?(?=\d)/g, '$1*').replace(/(\d)\s?:\s?(?=\d)/g, '$1/').replace(/([+*/=])/g, ' $1 ').replace(/(\d)-(?=\d)/g, '$1 - ') + ' ';
  const ile = [];
  for (const [re, d] of DZIALANIA) { const g = new RegExp(re.source, 'g'); for (const m of t.matchAll(g)) ile.push({ d, i: m.index, k: m.index + m[0].length }); }
  if (ile.length > 1) return lancuch(t, ile.sort((a, b) => a.i - b.i));
  if (!ile.length) return null;
  const { d, i, k } = ile[0];
  const L = liczbyW(t.slice(0, i)), P = liczbyW(t.slice(k));
  if (!L.length || !P.length) return null;
  const lewyTok = t.slice(0, i).trim().split(' ');
  const a = L[L.length - 1], b = P[0];
  if (lewyTok.length - a.do > 1 || b.od > 1) return null;       // liczby muszą stać tuż przy działaniu
  if (a.wart > 1000 || b.wart > 1000) return null;
  const srodek = lewyTok.slice(a.do), po = t.slice(k).trim().split(' ').filter(Boolean).slice(b.do), rzecz = po.find((s) => !DODATEK.test(s));
  if ((P.length > 1 && !WYNIK.test(po[0] || '')) || (L.length > 1 && !PYTANIE.test(lewyTok.slice(0, a.od).join(' ')))) return null;      // „8 razy 5 przez 2”: liczba, której byśmy nie użyli
  if (srodek.length && rzecz && srodek[0].slice(0, 3) !== rzecz.slice(0, 3)) return null;                                          // „2 m plus 30 cm”, „5 lat plus 3 koty”
  if (d === '/' && a.wart % b.wart && /\b(?:[01]?\d|2[0-4]):[0-5]\d\b/.test(u)) return null;                                      // „ile to 12:30” to godzina
  return { a: a.wart, d, b: b.wart, wynik: policz(a.wart, d, b.wart) };
}

/** „dwa plus dwa minus jeden”: samo dodawanie i odejmowanie, po kolei, najwyżej cztery kroki. */
function lancuch(t, ile) {
  if (ile.length > 4 || ile.some((x) => x.d !== '+' && x.d !== '-')) return null;
  const kaw = ile.map((x, n) => t.slice(n ? ile[n - 1].k : 0, x.i)).concat(t.slice(ile[ile.length - 1].k)).map((k) => k.trim().split(' ').filter(Boolean)), l = kaw.map((k) => liczbyW(k));
  if (l.some((x) => !x.length || x.some((y) => y.wart > 1000)) || kaw[0].length - l[0][l[0].length - 1].do > 0 || l.slice(1).some((x) => x[0].od > 0) || l.slice(1, -1).some((x, n) => x.length > 1 || kaw[n + 1].length > x[0].do)) return null;
  if (l.at(-1).length > 1 && !WYNIK.test(kaw.at(-1)[l.at(-1)[0].do] || '')) return null;                                           // „2 plus 3 minus 1 przez 2”
  const a = l[0][l[0].length - 1].wart, kroki = []; let w = a;
  ile.forEach((x, n) => { const b = l[n + 1][0].wart, po = policz(w, x.d, b); kroki.push({ a: w, d: x.d, b, wynik: po }); w = po; });
  return kroki.some((k) => k.wynik < 0) ? null : { kroki, wynik: w };
}

/** Wyjaśnienie działania głosem Pandziczka. */
export function wyjasnij({ a, d, b, wynik, kroki }, wiek = 6) {
  if (kroki) return `Liczymy po kolei! ${kroki.map((k) => `${wielka(slownie(k.a))} ${SLOWNIE_D[k.d]} ${slownie(k.b)} to ${slownie(k.wynik)}.`).join(' ')} Wychodzi ${slownie(wynik)}!`;
  if (d === '/' && b === 0) return 'Ojejku, przez zero nie da się podzielić! To tak, jakby rozdać bambuski nikomu. Hihihi!';
  if (d === '-' && wynik < 0) return `${wielka(slownie(a))} minus ${slownie(b)} to mniej niż zero, czyli ${slownie(wynik)}. Takie liczby poznaje się później w szkole!`;
  if (d === '/' && !Number.isInteger(wynik)) return `To nie dzieli się po równo. Wychodzi ${slownie(Math.floor(wynik))} i jeszcze zostaje ${slownie(a - Math.floor(wynik) * b)}.`;
  const zd = `${wielka(slownie(a))} ${SLOWNIE_D[d]} ${slownie(b)} to ${slownie(Number.isInteger(wynik) ? wynik : Math.round(wynik * 1000) / 1000)}`; if (![a, b].every(Number.isInteger)) return `${zd}.`;      // z przecinkiem nie ma czego położyć na talerzyku
  const x = RZECZY[(a * 3 + b) % RZECZY.length];
  if (d === '+' && a <= 10 && b <= 10 && a > 0 && b > 0) return `${zd}! Wyobraź sobie: ${mianownik(a, x)} i jeszcze ${mianownik(b, x)}. Razem robi się ${mianownik(wynik, x)}.`;
  if (d === '-' && a <= 12 && b > 0 && wynik >= 0) return wynik === 0 ? `${zd}! Było ${mianownik(a, x)}, schowaliśmy wszystkie i nie ma już nic.` : `${zd}! Mam ${biernik(a, x)}, chowam ${biernik(b, x)} i ${wynik === 1 || (wynik >= 2 && wynik <= 4) ? (wynik === 1 ? 'zostaje' : 'zostają') : 'zostaje'} ${mianownik(wynik, x)}.`;
  if (d === '*' && a <= 5 && b <= 5 && a > 1 && b > 1) return `${zd}! To tak, jakby ${slownie(a)} razy położyć na stole ${biernik(b, x)}.`;
  if (d === '/' && a <= 30 && b > 1) return `${zd}! Rozdaję ${biernik(a, x)} po równo na ${slownie(b)} ${odmien(b, ['talerzyk', 'talerzyki', 'talerzyków'])} i na każdym ${wynik % 10 >= 2 && wynik % 10 <= 4 && !(wynik % 100 >= 12 && wynik % 100 <= 14) ? 'są' : 'jest'} ${slownie(wynik, x.r)}.`;
  return `${zd}!` + (wiek <= 6 ? ' Ale duże liczby!' : '');
}
export const wielka = (t) => t.charAt(0).toUpperCase() + t.slice(1);

/** Zadania na dany poziom (poziom.js): na początku to wiek dziecka, a potem tyle, ile naprawdę umie. */
export function noweZadanie(wiek = 6, los = Math.random) {
  for (let i = 0; ; i++) { const z = losowe(wiek, los); if (i > 20 || !z.h || !new RegExp(`(^|[^\\p{L}])${slownie(z.wynik)}(?=$|[^\\p{L}])`, 'iu').test(z.h)) return z; }   // podpowiedź nie może zdradzać wyniku
}
function losowe(wiek, los) {
  if (wiek >= 9) return zadanieDuze(wiek, los);
  const L = (a, b) => a + Math.floor(los() * (b - a + 1)); if (wiek === 8 || (wiek === 7 && L(1, 5) <= 2)) return zadanieSrednie(wiek, los);
  const x = RZECZY[L(0, RZECZY.length - 1)];
  const typ = wiek <= 4 ? 'licz' : wiek <= 6 ? ['+', '+', '-', 'licz'][L(0, 3)] : ['+', '-', '*'][L(0, 2)];
  let a, b, d = typ, wynik, tekst, obrazek = null;
  if (typ === 'licz') {
    a = L(1, wiek <= 4 ? 5 : 9); b = 0; d = '+'; wynik = a; obrazek = x.znak.repeat(a);
    tekst = `Popatrz na obrazek i policz ze mną, powolutku. Ile widzisz ${x.f[2]}?`;
  } else if (typ === '+') {
    const max = wiek <= 6 ? 5 : 20;
    a = L(1, max); b = L(1, max); wynik = a + b;
    if (a <= 6 && b <= 6) obrazek = `${x.znak.repeat(a)}  +  ${x.znak.repeat(b)}`;
    tekst = L(0, 1) ? `Mam ${biernik(a, x)} na jednym talerzyku i ${slownie(b, x.r === 'k' && b === 1 ? 'm' : x.r).replace(/^jeden$/, x.r === 'k' ? 'jedną' : 'jeden')} na drugim. Jak myślisz, ile mam wszystkich? Mój brzuszek już próbuje policzyć po swojemu!`
      : `W koszyczku ${byc(a)} ${mianownik(a, x)}. Dokładam jeszcze ${biernik(b, x)}. Ile jest teraz razem?`;
  } else if (typ === '-') {
    const max = wiek <= 6 ? 8 : 20;
    a = L(2, max); b = L(1, a - 1); wynik = a - b;
    if (a <= 10) obrazek = x.znak.repeat(a);
    tekst = `Mam ${biernik(a, x)}. Ojej, ${biernik(b, x)} gdzieś mi się ${b === 1 ? 'poturlał' + (x.r === 'k' ? 'a' : x.r === 'n' ? 'o' : '') : b % 10 >= 2 && b % 10 <= 4 && !(b % 100 >= 12 && b % 100 <= 14) ? 'poturlały' : 'poturlało'}! Ile mi zostało?`
      .replace(/Ojej, jedną (\S+)ę /, 'Ojej, jedna $1a ');
  } else {
    a = L(2, 5); b = L(2, 5); wynik = a * b;
    if (a * b <= 20) obrazek = Array(a).fill(x.znak.repeat(b)).join('  ');
    tekst = `Stoi ${slownie(a)} ${odmien(a, ['talerzyk', 'talerzyki', 'talerzyków'])}, a na każdym ${byc(b)} ${mianownik(b, x)}. Ile to razem?`.replace(/^Stoi (dwa|trzy|cztery) /, 'Stoją $1 ');
  }
  return { rodzaj: 'matematyka', a, d, b, wynik, tekst, obrazek, wybor: wybor(wynik, los) };
}
const byc = (n) => { const d = n % 10, s = n % 100; return n === 1 || !(d >= 2 && d <= 4) || (s >= 12 && s <= 14) ? 'leży' : 'leżą'; };

function wybor(w, los) {
  const z = new Set([w]); let i = 0;
  while (z.size < 3 && i++ < 60) { const k = w + (Math.floor(los() * 7) - 3 || 1); if (k >= 0) z.add(k); }
  return [...z].sort((a, b) => a - b);
}

/** Pilnuje rachunków w odpowiedzi modelu. Zwraca listę błędnych działań. */
export function zleRachunki(tekst) { return zdania(tekst).flatMap(zleWZdaniu); }
function zleWZdaniu(tekst) {
  const t = uprosc(String(tekst).replace(/[×·]/g, '*').replace(/÷/g, '/')).replace(/([+*/=])/g, ' $1 ').replace(/\s+/g, ' ');
  const zle = [];
  const W = '(?!(?:plus|minus|razy|dodac|odjac|podzielic|przez|to|jest|daje|rowna|wynosi)\\b)[a-z]+', L = `(\\d+|(?:${W} ){0,7}${W})`, K = `(\\d+|(?:${W} ){0,7}?${W})`;      // „dwa tysiące siedemset czterdzieści cztery” to pięć słów
  const re = new RegExp(`\\b${L} (plus|minus|razy|\\+|-|\\*|dodac|odjac|podzielic przez|/) ${K} (?:to|=|jest|daje|rowna sie|wynosi) (?:razem |dokladnie )?(?=${L})`, 'g');      // wynik tylko podglądamy, bo „…to trzy, a dwadzieścia pięć przez pięć…” zaczyna już następne działanie
  for (const m of t.matchAll(re)) {
    const A = liczbyW(m[1]), B = liczbyW(m[3]), C = liczbyW(m[4]);
    if (ULAMKOWE.test(`${m[0]}${m[4]}`) || /\b(?:x|y|iks\w*|igrek\w*)\b/.test(m[0]) || /\b(?:plus|minus|razy|dodac|odjac|przez|przecinek) $|[-+*/] $/.test(t.slice(0, m.index))) continue;     // „jedna druga plus jedna czwarta to trzy czwarte”, „dwa plus trzy razy cztery to czternaście”: tu widać tylko kawałek
    if (!A.length || B.length !== 1 || !C.length || /\b(mniej|wiecej|niz|ponad|prawie|okolo)\b/.test(m[4])) continue;     // „to mniej niż zero” nie podaje wyniku, a „trzy razy po trzy i jeszcze trzy to dwanaście” to dwa działania
    const d = { plus: '+', '+': '+', dodac: '+', minus: '-', '-': '-', odjac: '-', razy: '*', '*': '*', 'podzielic przez': '/', '/': '/' }[m[2]];
    const w = policz(A[A.length - 1].wart, d, B[0].wart);
    if (Math.abs(w - C[0].wart) > 1e-9) zle.push({ a: A[A.length - 1].wart, d, b: B[0].wart, podano: C[0].wart, wynik: w });
  }
  return zle;
}
