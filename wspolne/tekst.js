// Polszczyzna w małym palcu: normalizacja, liczebniki, odmiana i dzielenie na zdania.
// Działa tak samo w Node i w przeglądarce.
import { naGlos } from './czytanie.js';

const OGONKI = { ą: 'a', ć: 'c', ę: 'e', ł: 'l', ń: 'n', ó: 'o', ś: 's', ź: 'z', ż: 'z' };

/** małe litery, bez polskich znaków i interpunkcji: „Księżyc świeci?” -> „ksiezyc swieci” */
export function uprosc(t) {
  // „żeby” i „zęby” bez ogonków wyglądają tak samo, więc spójnik dostaje własną postać
  return String(t ?? '').normalize('NFC').toLowerCase().replace(/(^|[^\p{L}])żeby(?=$|[^\p{L}])/gu, '$1azeby').replace(/[ąćęłńóśźż]/g, (z) => OGONKI[z])
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9+\-*/=:%.,\s]/g, ' ').replace(/[.,:](?!\d)/g, ' ').replace(/\s+/g, ' ').trim();
}
export const slowa = (t) => uprosc(t).split(/[^a-z0-9]+/).filter(Boolean);

/** Wzorce kart: „=slon” to dokładne słowo, „ksiezyc” to początek słowa, „co to” to fraza (ostatnie słowo może być dłuższe), a „=nie lubi” to dokładna fraza. */
export function pasuje(wzor, tokeny, calosc = tokeny.join(' ')) {
  if (wzor.includes(' ')) return (' ' + calosc + ' ').includes(wzor[0] === '=' ? ' ' + wzor.slice(1) + ' ' : ' ' + wzor);
  if (wzor[0] === '=') return tokeny.includes(wzor.slice(1));
  return tokeny.some((s) => s.startsWith(wzor));
}

// ------------------------------------------------------------------ liczebniki

const JEDN = ['zero', 'jeden', 'dwa', 'trzy', 'cztery', 'pięć', 'sześć', 'siedem', 'osiem', 'dziewięć', 'dziesięć', 'jedenaście',
  'dwanaście', 'trzynaście', 'czternaście', 'piętnaście', 'szesnaście', 'siedemnaście', 'osiemnaście', 'dziewiętnaście'];
const DZIES = ['', '', 'dwadzieścia', 'trzydzieści', 'czterdzieści', 'pięćdziesiąt', 'sześćdziesiąt', 'siedemdziesiąt', 'osiemdziesiąt', 'dziewięćdziesiąt'];
const SETKI = ['', 'sto', 'dwieście', 'trzysta', 'czterysta', 'pięćset', 'sześćset', 'siedemset', 'osiemset', 'dziewięćset'];

/** Odmiana przez liczbę: odmien(5, ['pierożek','pierożki','pierożków']) -> 'pierożków' */
export function odmien(n, [jeden, kilka, wiele]) {
  n = Math.abs(n);
  if (n === 1) return jeden;
  const d = n % 10, s = n % 100;
  return d >= 2 && d <= 4 && !(s >= 12 && s <= 14) ? kilka : wiele;
}

/** 23 -> „dwadzieścia trzy”; rodzaj: m (pierożek), k (mandarynka), n (światełko) */
export function slownie(n, rodzaj = 'm') {
  if (!Number.isFinite(n)) return String(n);
  if (n < 0) return 'minus ' + slownie(-n, rodzaj);
  if (!Number.isInteger(n)) {
    const [c, u] = String(Math.round(n * 100) / 100).split('.');
    return u === '5' ? slownie(+c) + ' i pół' : slownie(+c) + ' przecinek ' + slownie(+u);
  }
  if (n >= 1e9) return String(n);
  const czesci = [];
  const grupa = (g) => {
    const w = [];
    if (g >= 100) w.push(SETKI[Math.floor(g / 100)]);
    g %= 100;
    if (g >= 20) { w.push(DZIES[Math.floor(g / 10)]); g %= 10; }
    if (g > 0) w.push(JEDN[g]);
    return w.join(' ');
  };
  const mln = Math.floor(n / 1e6), tys = Math.floor(n / 1000) % 1000, r = n % 1000;
  if (mln) czesci.push(mln === 1 ? 'milion' : grupa(mln) + ' ' + odmien(mln, ['milion', 'miliony', 'milionów']));
  if (tys) czesci.push(tys === 1 ? 'tysiąc' : grupa(tys) + ' ' + odmien(tys, ['tysiąc', 'tysiące', 'tysięcy']));
  if (r || !czesci.length) czesci.push(n === 0 ? 'zero' : grupa(r));
  let t = czesci.filter(Boolean).join(' ');
  if (rodzaj === 'k') { if (n === 1) t = 'jedna'; else t = t.replace(/\bdwa$/, 'dwie'); }
  if (rodzaj === 'n' && n === 1) t = 'jedno';
  return t;
}

const LICZBY = new Map();
JEDN.forEach((s, i) => LICZBY.set(uprosc(s), i));
DZIES.forEach((s, i) => s && LICZBY.set(uprosc(s), i * 10));
SETKI.forEach((s, i) => s && LICZBY.set(uprosc(s), i * 100));
for (const [s, n] of Object.entries({
  jedna: 1, jedno: 1, dwie: 2, dwoch: 2, dwoma: 2, trzech: 3, trzema: 3, czterech: 4, pieciu: 5, szesciu: 6, siedmiu: 7, osmiu: 8,
  dziewieciu: 9, dziesieciu: 10, jednego: 1, jednej: 1, dwanasci: 12, piec: 5, szesc: 6, tysiac: 1000, tysiaca: 1000, dwustu: 200, trzystu: 300, pieciuset: 500, polowa: 0.5, zera: 0,
  jedenastu: 11, dwunastu: 12, trzynastu: 13, czternastu: 14, pietnastu: 15, szesnastu: 16, siedemnastu: 17, osiemnastu: 18, dziewietnastu: 19, dwudziestu: 20, trzydziestu: 30, czterdziestu: 40, piecdziesieciu: 50, szescdziesieciu: 60, siedemdziesieciu: 70, osiemdziesieciu: 80, dziewiecdziesieciu: 90, stu: 100, czterystu: 400, szesciuset: 600, siedmiuset: 700, osmiuset: 800, dziewieciuset: 900,
})) LICZBY.set(s, n);

/** Czyta liczby z wypowiedzi: „mam dwadzieścia trzy” -> [{wart:23, od:1, do:3}] (indeksy słów) */
export function liczbyW(t) {
  const tok = Array.isArray(t) ? t : uprosc(t).split(' ').filter(Boolean), w = [], TYS = /^tysi(ac\w{0,3}|ecy)$/;
  const doTysiaca = (i) => {                                              // setki, potem dziesiątki, potem jedności albo naście
    let j = i, suma = 0, ost = Infinity; while (j < tok.length && LICZBY.has(tok[j]) && !TYS.test(tok[j])) { const v = LICZBY.get(tok[j]), rzad = v >= 100 ? 3 : v >= 20 ? 2 : 1; if (rzad >= ost || (j > i && v === 0)) break; suma += v; ost = rzad; j++; if (rzad === 1 && v > 0) break; } return [suma, j];
  };
  for (let i = 0; i < tok.length;) {
    if (/^\d+([.,]\d+)?$/.test(tok[i])) { w.push({ wart: Number(tok[i].replace(',', '.')), od: i, do: i + 1 }); i++; continue; }
    let [suma, j] = doTysiaca(i);
    if (j < tok.length && TYS.test(tok[j]) && Number.isInteger(suma) && (j === i || suma)) { const [reszta, k] = doTysiaca(j + 1), pelna = Number.isInteger(reszta) && reszta; suma = (suma || 1) * 1000 + (pelna || 0); j = pelna ? k : j + 1; }      // „siedem tysięcy sześćset osiemdziesiąt trzy”
    if (j > i) { w.push({ wart: suma, od: i, do: j }); i = j; } else i++;
  }
  return w;
}

/** Tekst do przeczytania na głos: cyfry słownie, skróty rozwinięte, bez ozdobników. */
export function doCzytania(t) {
  return naGlos(String(t)
    .replace(/(\d+)\s*[+]\s*(\d+)/g, '$1 plus $2').replace(/(\d+)\s*[-−–]\s*(\d+)(?=\s*=)/g, '$1 minus $2')
    .replace(/(\d+)\s*[×x*·]\s*(\d+)/g, '$1 razy $2').replace(/(\d+)\s*[:÷]\s*(\d+)(?=\s*=)/g, '$1 podzielić przez $2')
    .replace(/\s=\s/g, ' to ')
    .replace(/\b116\s?111\b/g, 'sto szesnaście, sto jedenaście').replace(/\b112\b/g, 'sto dwanaście')
    .replace(/\b800\s?12\s?12\s?12\b/g, 'osiemset, dwanaście, dwanaście, dwanaście'))
    .replace(/\bAI\b/g, 'ej aj').replace(/\bnp\./gi, 'na przykład').replace(/\bitd\./gi, 'i tak dalej').replace(/\bczyli:/gi, 'czyli')
    .replace(/[\p{Extended_Pictographic}\p{Emoji_Modifier}\p{Regional_Indicator}\u200d\ufe0f\u20e3]+/gu, ' ').replace(/[„”"«»()*_#~]/g, '').replace(/\s*[—–]\s*/g, ', ').replace(/…/g, '...').replace(/\s+/g, ' ').trim();
}

const ANG = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;
/** Nazwy, które zapisuje się inaczej, niż się je czyta: [[Reykjavik|~Rejkiawik]]. Mówi je ten sam polski głos. */
const WYMOWA = /\[\[[^|\]]+\|~([^\]]+)\]\]/g;
/** To, co widać na ekranie: [[cat|ket]] -> cat */
export const naEkran = (t) => String(t).replace(ANG, '$1');
/** To, co mówi polski głos, gdy nie ma angielskiego: [[cat|ket]] -> ket */
export const poPolsku = (t) => String(t).replace(WYMOWA, '$1').replace(ANG, '$2');
/** Kawałki do syntezy: polskie zdania i angielskie słówka osobno, w kolejności. */
export function kawalkiMowy(t0) {
  const w = [], t = String(t0).replace(WYMOWA, '$1'); let i = 0;
  for (const m of t.matchAll(ANG)) { if (m.index > i) w.push({ jezyk: 'pl', tekst: t.slice(i, m.index) }); w.push({ jezyk: 'en', tekst: m[1], zapis: m[2] }); i = m.index + m[0].length; }
  if (i < t.length) w.push({ jezyk: 'pl', tekst: t.slice(i) });
  return w.map((k) => ({ ...k, tekst: k.tekst.trim() })).filter((k) => /[\p{L}\d]/u.test(k.tekst));
}

/** Podział na zdania; skróty i wielokropki nie tną, a krótkie okrzyki doklejają się do następnego zdania. */
export function zdania(t) {
  const wstawki = [];                                                                  // [[…|~słowo]] idzie w całości: cięcie w środku pokazałoby na ekranie to, co ma być tylko słychać
  const surowe = String(t).replace(/\[\[[^\]]*\]\]/g, (x) => `\uE000${wstawki.push(x) - 1}\uE001`).replace(/\s+/g, ' ').trim().match(/[^.!?…]+(?:[.!?…]+["”]?|$)/g) || [];
  const w = [];
  for (const s of surowe.map((x) => x.trim()).filter(Boolean)) {
    const pop = w[w.length - 1];
    if (pop && (/\b(np|itd|itp|dr|ul|nr|m\.in)\.$/i.test(pop) || /^[a-ząćęłńóśźż]/.test(s))) w[w.length - 1] += ' ' + s;
    else w.push(s);
  }
  return wstawki.length ? w.map((z) => z.replace(/\uE000(\d+)\uE001/g, (_, i) => wstawki[i])) : w;
}

/** Zdania sklejone w porcje do syntezy: krótkie „Hihihi!” nie robi osobnej dziury w głosie. */
export function porcje(t, min = 34, max = 190) {
  const w = [];
  for (const z of zdania(t)) {
    const pop = w[w.length - 1];
    if (pop && pop.length < min && pop.length + z.length < max) w[w.length - 1] += ' ' + z;
    else w.push(z);
  }
  if (w.length > 1 && w[w.length - 1].length < 14 && w[w.length - 2].length + w[w.length - 1].length < max) w.push([w.splice(-2, 1)[0], w.pop()].join(' '));
  return w;
}

/** Podpis w drugim języku pocięty tak, żeby każda porcja miała pod sobą swoje zdania. Tniemy tylko między zdaniami. */
export function podpisDoPorcji(podpis, czesci) {
  if (czesci.length < 2) return [podpis]; const z = zdania(podpis), dl = (l) => l.reduce((s, x) => s + x.length, 0), w = czesci.map(() => []), razem = dl(z) || 1, cale = dl(czesci) || 1; let od = 0;
  for (const x of z) { const srodek = (od + x.length / 2) / razem; od += x.length; let i = 0, s = 0; while (i < czesci.length - 1 && (s += czesci[i].length) / cale < srodek) i++; w[i].push(x); }
  for (let i = 0; i < w.length; i++) if (!w[i].length) w[i] = w[i - 1] || w.find((l) => l.length) || []; return w.map((l) => l.join(' '));
}

/** Losowanie bez powtórek pod rząd (każdy worek pamięta ostatnie użycia). */
export class Worek {
  constructor(rzeczy, los = Math.random) { this.rzeczy = rzeczy; this.los = los; this.zostalo = []; this.ost = null; }
  wez() {
    if (!this.rzeczy.length) return undefined;
    if (!this.zostalo.length) {
      this.zostalo = [...this.rzeczy];
      if (this.zostalo.length > 1 && this.ost) this.zostalo = this.zostalo.filter((x) => x !== this.ost);
    }
    this.ost = this.zostalo.splice(Math.floor(this.los() * this.zostalo.length), 1)[0];
    return this.ost;
  }
}

export function odcisk(t) {                    // krótki, stabilny skrót (FNV-1a 53 bity), nie do celów kryptograficznych
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (const z of String(t)) { const c = z.codePointAt(0); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
}

/** Samo „nie, dziękuję”, a nie zdanie, w którym „nie” tylko pada („nie mam psa”, „nikt mnie nie lubi”). `tok` to słowa bez ogonków. */
const W_ODMOWIE = new Set(('nie niee nieee nope e o oj no ale a to ja juz dzieki dziekuje prosze pandziczku teraz chyba raczej na razie chce chcemy mi nam sie wystarczy dosc stop przerwa koniec konczymy innym razem potem pozniej jutro ' +
  'trzeba musisz lubie tego tej tym mam mamy ochoty moze jeszcze wiecej bawic grac gadac rozmawiac sluchac robic opowiadaj mow pytaj graj rob tak dalej dzis dzisiaj zostaw niewazne nudne nudzi mnie').split(' '));
const NIE_O_TYM = /^(?:(?:no|o|oj|ale|a|ja|juz|pandziczku) )*nie (?:chce|chcemy|lubie)(?: mi| nam)?(?: sie)?(?: juz)? (?:o|sluchac|wiedziec|zagad\w+|bajk\w+|bajecz\w+|zabaw\w*|liczen\w*|liczyc|quiz\w*|pytan\w*|zart\w*|ciekawost\w+|angielsk\w*|tej|tego|takich|takiej)\b/;
export const odmowa = (tok) => tok.length <= 7 && tok.some((s) => /^(nie+|nope|wystarczy|dosc|stop|koniec|przerwa|zostaw|konczymy)$/.test(s)) && (tok.every((s) => W_ODMOWIE.has(s)) || NIE_O_TYM.test(tok.join(' ')) || /^(?:(?:no|o|oj|ale) )*nie bo\b/.test(tok.join(' ')));
