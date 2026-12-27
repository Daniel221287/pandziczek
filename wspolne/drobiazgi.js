// Sito na drobiazgi o dziecku, które mogą zostać na dłużej: rodzaj, nazwa z naszej tabeli, imię zwierzaka i dzień. Nic innego się nie zapisze.
// Osobny plik, bo profil dziecka (dzieci.js) nie powinien wczytywać całej rozmowy. Co i kiedy zapamiętać, decyduje kolega.js.
import { czysteImie } from './dzieci.js';

export const RODZAJE = new Set(['zwierzak', 'jedzonko', 'zajecie', 'zabawka']), ILE_DROBIAZGOW = 12, DNI_DROBIAZGOW = 90;
const jednoSlowo = (s) => { const i = czysteImie(s); return i && !/[ -]/.test(i) && i.length <= 14 ? i : ''; };
export function czysteDrobiazgi(l) {
  return (Array.isArray(l) ? l : []).filter((x) => x && RODZAJE.has(x.rodz) && /^(zwierzaki|jedzenie|czynnosci|rzeczy):[a-z-]{2,40}$/.test(x.klucz) && /^\d{4}-\d\d-\d\d$/.test(x.dzien))
    .map((x) => ({ rodz: x.rodz, klucz: x.klucz, dzien: x.dzien, ...(x.rodz === 'zwierzak' ? Object.fromEntries(['mian', 'dop'].map((k) => [k, jednoSlowo(x[k])]).filter(([, v]) => v)) : {}) })).slice(-ILE_DROBIAZGOW);
}
/** Drobiazgi starsze niż trzy miesiące znikają same. */
export const swiezeDrobiazgi = (l, dzis) => czysteDrobiazgi(l).filter((x) => (new Date(dzis) - new Date(x.dzien)) / 864e5 <= DNI_DROBIAZGOW);
