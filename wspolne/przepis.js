// Przepis na grę: co w niej jest, jak wygląda jej program i jak ją wysłać komuś linkiem. Ten plik niczego więcej nie wczytuje, bo ktoś, kto dostał samą grę, nie potrzebuje całego Pandziczka.
// W linku są tylko nazwy i liczby z zamkniętej listy (tresci/gry.js): ani imienia, ani wieku, ani słów dziecka. A cokolwiek spoza listy po prostu nie jest grą.
import { BOHATER, MIEJSCE, RZECZ } from '../tresci/gry.js';

export const lista = (l) => l.map((x) => RZECZ[x].kilka).join(' i ');
const znaki = (l, lacznik = ' albo ') => l.map((x) => RZECZ[x].znak).join(lacznik), zn = (p) => BOHATER[p.kto].znak || '🐼', wielka = (t) => t[0].toLocaleUpperCase('pl') + t.slice(1);
const RUSZA = { lapie: ['', 'łapie', 'omija'], skacze: ['biegnie, ', 'zbiera', 'przeskakuje'], leci: ['leci, ', 'zbiera', 'omija'], jedzie: ['jedzie, ', 'zbiera', 'omija'] };
/** Jak się gra: jedno krótkie zdanie na każdy rodzaj gry. */
export const JAK_GRAC = { lapie: 'Przesuwaj palcem w bok!', skacze: 'Dotknij ekranu, a będzie skok!', leci: 'Przesuwaj palcem w górę i w dół!', jedzie: 'Przesuwaj palcem w górę i w dół!', stuka: 'Dotykaj szybko, zanim zniknie!' };
/** To samo dla kogoś, kto gra na komputerze. */
export const JAK_MYSZKA = { lapie: 'Ruszaj myszką w bok!', skacze: 'Kliknij, a będzie skok!', leci: 'Ruszaj myszką w górę i w dół!', jedzie: 'Ruszaj myszką w górę i w dół!', stuka: 'Klikaj szybko, zanim zniknie!' };

/** Jedno zdanie o grze: „Kot łapie rybki i omija kałuże.” */
export function oGrze(p) {
  if (p.rodzaj === 'stuka') return `Pojawiają się ${lista(p.dobre)}. Trzeba ich dotykać, zanim znikną.${p.zle.length ? ` Ale uwaga na ${lista(p.zle)}!` : ''}`;
  const [a0, l, o] = RUSZA[p.rodzaj], a = p.tlo === 'woda' && p.rodzaj === 'leci' ? 'płynie, ' : a0, k = wielka(BOHATER[p.kto].n); if (!p.zle.length || !p.dobre.length) return `${k} ${a.replace(', ', ' i ')}${p.dobre.length ? l : o} ${lista(p.dobre.length ? p.dobre : p.zle)}.`;
  return `${k} ${a}${l} ${lista(p.dobre)}${p.dobre.length + p.zle.length > 2 ? ', a' : ' i'} ${o} ${lista(p.zle)}.`;
}
/** Tytuł na okładkę i do wiadomości. Od zdania o grze różni się tylko tam, gdzie zdań byłoby kilka. */
export const tytul = (p) => (p.rodzaj === 'stuka' ? `Łap ${lista(p.dobre)}, zanim znikną${p.zle.length ? `, i uważaj na ${lista(p.zle)}` : ''}!` : oGrze(p));
/** Do pokazania na ekranie: samotne „i” albo „a” nie zostaje na końcu linii. */
export const twarde = (t) => t.replace(/ ([aiowuz]) /g, ' $1\u00a0');
/** Program z klocków, tak jak go widać na ekranie. `w` to wcięcie: te klocki są w środku pętli. */
export function klocki(p) {
  const Z = zn(p), D = znaki(p.dobre), X = znaki(p.zle), b = p.blad, plywa = p.tlo === 'woda' && p.rodzaj === 'leci' ? 'płynie' : { leci: 'leci', jedzie: 'jedzie' }[p.rodzaj];
  const ruch = p.rodzaj === 'lapie' ? (b === 'odwrotnie' ? `Palec w lewo: ${Z} idzie w prawo` : `Palec w bok: ${Z} idzie za nim`) : p.rodzaj === 'skacze' ? `Dotknięcie: ${Z} skacze` : p.rodzaj === 'stuka' ? 'Dotknięcie: ta rzecz znika' : b === 'odwrotnie' ? `Palec w górę: ${Z} ${plywa} w dół` : `Palec w górę i w dół: ${Z} ${plywa}`;
  return [
    { id: 'start', t: `Start: ${MIEJSCE[p.tlo].n}${p.zle.length || b === 'serce' ? `, ${p.serca} ❤️` : ''}` }, { id: 'ruch', t: ruch },
    { id: 'petla', t: `Powtarzaj aż do ${b === 'cel' ? 500 : p.cel} ${p.cel === 1 && b !== 'cel' ? 'punktu' : 'punktów'}` },
    { id: 'leci', w: 1, t: `${p.rodzaj === 'lapie' ? 'Zrzucaj' : 'Pokazuj'} ${[znaki(p.dobre, ' '), znaki(p.zle, ' ')].filter(Boolean).join(' i ')}, prędkość ${b === 'szybko' ? 30 : p.tempo}` },
    p.dobre.length ? { id: 'dobre', w: 1, t: `Jeżeli ${p.rodzaj === 'stuka' ? 'to' : Z + ' złapie'} ${D}: ${b === 'serce' ? '−1 ❤️' : `+${b === 'zero' ? 0 : 1} ${b === 'zero' ? 'punktów' : 'punkt'}`}` } : { id: 'dobre', w: 1, t: `Jeżeli ${Z} ominie ${X}: +1 punkt` },
    ...(p.zle.length ? [{ id: 'zle', w: 1, t: `Jeżeli ${p.rodzaj === 'stuka' ? 'to' : Z + ' dotknie'} ${X}: ${b === 'nagroda' ? '+1 punkt' : '−1 ❤️'}` }] : []),
  ];
}

// ------------------------------------------------------------------ gra w linku

/** Adres strony, na której Pandziczek stoi publicznie. Tam prowadzi link z aplikacji na telefon i z domowego komputera, bo do nich babcia nie zajrzy. */
export const STRONA = 'https://daniel221287.github.io/pandziczek/';
const liczba = (x, naj) => (/^[1-9]\d?$/.test(x) && Number(x) <= naj ? Number(x) : null), rzeczy = (x) => (x === '0' ? [] : x.split('-'));

/** „1.lapie.kot.rybki.kaluze.laka.5.3.2.1” z powrotem na przepis. Link mógł napisać ktokolwiek, więc liczy się tylko to, co stoi na liście; w każdym innym wypadku null. Pierwsza cyfra to numer zapisu, na wypadek gdyby gry kiedyś umiały więcej. */
export function czytajPrzepis(t) {
  const c = typeof t === 'string' && t.length <= 120 ? t.split('.') : []; if (c.length !== 10 || c[0] !== '1') return null;
  const [, rodzaj, kto, d, z, tlo] = c, dobre = rzeczy(d), zle = rzeczy(z), razem = [...dobre, ...zle], [cel, serca, tempo, ile] = [[6, 30], [7, 5], [8, 5], [9, 3]].map(([i, naj]) => liczba(c[i], naj));
  if (!Object.hasOwn(JAK_GRAC, rodzaj) || !Object.hasOwn(BOHATER, kto) || !Object.hasOwn(MIEJSCE, tlo) || !(cel && serca && tempo && ile)) return null;
  if (!razem.length || dobre.length > 2 || zle.length > 2 || new Set(razem).size !== razem.length || razem.some((x) => !Object.hasOwn(RZECZ, x)) || (rodzaj === 'stuka' && !dobre.length)) return null;
  return { rodzaj, kto, dobre, zle, tlo, cel, serca, tempo, ile };
}
/** Przepis jako krótki tekst do linku. Null, gdy to gra z błędem do znalezienia albo coś, czego odbiorca nie umiałby otworzyć. */
export function zapiszPrzepis(p) {
  if (!p || p.blad) return null; const t = ['1', p.rodzaj, p.kto, p.dobre.join('-') || '0', p.zle.join('-') || '0', p.tlo, p.cel, p.serca, p.tempo, p.ile].join('.'); return czytajPrzepis(t) ? t : null;
}
/** Gra z adresu strony (to, co po znaku #) albo null. Kropkę czy nawias, które ktoś dopisał zaraz za linkiem, pomijamy. */
export function graZAdresu(hash) { let h = ''; try { h = decodeURIComponent(String(hash || '')); } catch { return null; } const [, t] = /^#gra=([\w.-]{1,120}?)[.,!?)\s]*$/.exec(h) || []; return t ? czytajPrzepis(t) : null; }
/** Link do gry. Wszystko po znaku # zostaje w telefonie: strona, która wysyła pliki, tego nie widzi. */
export const linkDoGry = (p, strona = STRONA) => `${strona}#gra=${zapiszPrzepis(p)}`;
/** Gotowa wiadomość do wysłania. Dorosły może ją potem zmienić po swojemu. */
export const wiadomosc = (p) => `Mamy własną grę! ${tytul(p)} Dotknij linku i zagraj:`;

/** Gry, w które dziecko grało od otwarcia aplikacji, najnowsza pierwsza. Poprawiona gra zastępuje swoją poprzednią wersję. */
export const dopiszGre = (gry, p, ile = 4) => { const t = p?.nr && zapiszPrzepis(p); return t ? [p, ...gry.filter((x) => x.nr !== p.nr && zapiszPrzepis(x) !== t)].slice(0, ile) : gry; };
