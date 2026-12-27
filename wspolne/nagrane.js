// Nagrania głosu Pandziczka: jak podzielić wypowiedź na zdania i jak znaleźć nagranie każdego z nich.
// Tego samego pliku używa aplikacja (nagrania.js) i narzędzie, które nagrania pakuje (narzedzia/nagrania), więc podział zawsze się zgadza.
import { doCzytania, kawalkiMowy, zdania } from './tekst.js';

const slychac = (t) => /[\p{L}\d]/u.test(t);
/** Wypowiedź ➜ [[język, zdanie], …], dokładnie tak, jak to słychać: cyfry słownie, angielskie słówka osobno. */
export const jednostki = (tekst, jezyk = '') => (jezyk && jezyk !== 'pl' ? [{ jezyk, tekst: String(tekst) }] : kawalkiMowy(tekst)).flatMap((k) => zdania(k.jezyk === 'pl' ? doCzytania(k.tekst) : k.tekst).filter(slychac).map((z) => [k.jezyk, z]));
/** Numer nagrania: 48 bitów z języka i zdania. Zwraca [pierwsze 16 bitów, pozostałe 32], w tej kolejności są ułożone w spisie. */
export function numer(jezyk, zdanie) {
  let a = 0xdeadbeef, b = 0x41c6ce57; for (const z of `${jezyk}|${zdanie}`) { const c = z.codePointAt(0); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return [b & 0xffff, a >>> 0];
}
/** Imion nie nagrywamy: „Cześć, Zosiu!” ➜ „Cześć!”, „Zosiu, chodź!” ➜ „Chodź!”. Usuwa tylko podane imiona. Pusty napis: było samo imię, nie ma czego mówić. */
export function bezImienia(zdanie, imiona = []) {
  let z = zdanie; for (const i of imiona) {
    if (!i) continue; if (z.replace(/[.!?…]+$/, '') === i) return ''; if (z.startsWith(i + ', ')) z = z[i.length + 2].toUpperCase() + z.slice(i.length + 3);
    z = z.replaceAll(`, ${i},`, ','); const k = z.lastIndexOf(`, ${i}`); if (k > 0 && /^[.!?…]*$/.test(z.slice(k + i.length + 2))) z = z.slice(0, k) + z.slice(k + i.length + 2);
  } return z;
}
export const napisNumeru = ([g, d]) => g.toString(16).padStart(4, '0') + d.toString(16).padStart(8, '0');
