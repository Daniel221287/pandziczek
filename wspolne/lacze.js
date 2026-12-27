// O czym rozmawiają telefon dziecka i telefon rodzica. Ten sam plik jest w obu aplikacjach: wszystko, co przychodzi, najpierw przechodzi tędy i traci to, czego nie znamy.
// Słowa dziecka idą do rodzica tylko w dwóch miejscach: pytanie, na które AI ma odpowiedzieć (do zatwierdzenia, nigdzie się nie zapisuje), i odpowiedź, którą dziecko samo wysyła rodzicowi.
import { DZIALY, TRUDNOSC, czysteCwiczenia, czysteTematy, czystyPlan } from './poziom.js';
import { ZNAKI, czysteImie } from './dzieci.js';

/** Zwykły napis bez znaków sterujących i bez sztuczek z kierunkiem pisma. Obrazkowe znaki zostają. */
export const napis = (t, max = 300) => [...String(t ?? '').replace(/[\u0000-\u001f\u007f-\u009f\u200b\u200c\u200e\u200f\u2028-\u202e\u2060-\u2069\ufeff]/g, ' ').replace(/\s+/g, ' ').trim()].slice(0, max).join('');
const liczba = (x, od, doo, zapas = od) => { const n = Math.round(Number(x)); return x !== null && x !== '' && Number.isFinite(n) ? Math.min(doo, Math.max(od, n)) : zapas; };
const znak = (x) => (/^[\w-]{1,24}$/.test(x) ? String(x) : null), chwila = (x) => liczba(x, 0, 4e12, Date.now());
/** „+48 600-100-200” → „+48600100200”. Pusty napis, gdy to nie wygląda na numer. */
export const czystyNumer = (t) => { const n = String(t ?? '').replace(/[\s().-]/g, ''); return /^\+?\d{3,15}$/.test(n) ? n : ''; };
/** Podpis rodzica: samo słowo albo dwa, bez cyfr. */
export const czystyPodpis = (t) => { const p = napis(t, 20); return /^\p{L}[\p{L} .'-]*$/u.test(p) ? p[0].toLocaleUpperCase('pl') + p.slice(1) : ''; };
export const MINUTY = [5, 10, 15, 20, 30], LIMITY = [15, 30, 45, 60, 90, 120];

function postep(d) {
  if (!d || typeof d !== 'object') return null; const umie = Object.fromEntries(Object.keys(DZIALY).filter((k) => Number.isFinite(d.umie?.[k])).map((k) => [k, Math.min(20, Math.max(-20, d.umie[k]))]));
  return { kto: /^[a-f0-9]{12}$/.test(d.id ?? d.kto) ? d.id ?? d.kto : '', wiek: liczba(d.wiek, 3, 12, 6), trudnosc: Object.hasOwn(TRUDNOSC, d.trudnosc) ? d.trudnosc : 'auto', pamiec: d.pamiec === true, umie, cwiczyl: czysteCwiczenia(d.cwiczyl), tematy: d.pamiec === true ? czysteTematy(d.tematy) : {}, plan: czystyPlan(d.plan) };
}
const Z_DZIECKA = {
  stan: (o) => ({ imie: czysteImie(o.imie), znak: ZNAKI.includes(o.znak) ? o.znak : '', bawi: o.bawi === true, zostaloS: liczba(o.zostaloS, 0, 7200), dlugoscS: liczba(o.dlugoscS, 0, 14400), dzisMin: liczba(o.dzisMin, 0, 1440), dzienMin: liczba(o.dzienMin, 0, 240), ai: ['tak', 'nie'].includes(o.ai) ? o.ai : 'brak', zgodaTu: o.zgodaTu === true, postep: postep(o.postep), wersja: napis(o.wersja, 24) }),
  wazne: (o) => ({ tekst: napis(o.tekst, 400), kiedy: chwila(o.kiedy) }),
  pin: (o) => ({ kiedy: chwila(o.kiedy) }),
  nowy: (o) => ({ ile: liczba(o.ile, 2, 9), kiedy: chwila(o.kiedy) }),
  zgoda: (o) => (znak(o.id) && napis(o.odpowiedz) ? { id: o.id, pytanie: napis(o.pytanie, 400), odpowiedz: napis(o.odpowiedz, 700), fakty: (Array.isArray(o.fakty) ? o.fakty : []).slice(0, 2).map((f) => napis(f, 400)).filter(Boolean) } : null),
  odlaczony: () => ({}), 'zgoda-koniec': () => ({}), prosba: () => ({}), 'prosba-koniec': () => ({}),
  odpowiedz: (o) => (napis(o.tekst) ? { na: znak(o.na) || '', tekst: napis(o.tekst), kiedy: chwila(o.kiedy) } : null),
  przeczytane: (o) => (znak(o.id) ? { id: o.id } : null),
};
const Z_RODZICA = {
  kto: (o) => ({ od: czystyPodpis(o.od) || 'Rodzic', numer: czystyNumer(o.numer) }),
  wiadomosc: (o) => (znak(o.id) && napis(o.tekst) ? { id: o.id, tekst: napis(o.tekst), kiedy: chwila(o.kiedy) } : null),
  decyzja: (o) => (znak(o.id) && ['powiedz', 'inaczej', 'pomin'].includes(o.co) ? { id: o.id, co: o.co } : null),
  start: (o) => ({ min: liczba(o.min, 5, 60, 10) }), wiecej: (o) => ({ min: liczba(o.min, 1, 30, 5) }), koniec: () => ({}), 'nie-teraz': () => ({}), odlaczony: () => ({}),
  limit: (o) => ({ min: liczba(o.min, 10, 240, 30) }), plan: (o) => ({ dla: napis(o.dla, 12), plan: czystyPlan(o.plan) }),
};
const czytaj = (rodzaje, t) => { let o = t; if (typeof t === 'string') { if (t.length > 20000) return null; try { o = JSON.parse(t); } catch { return null; } } if (!o || typeof o !== 'object' || !Object.hasOwn(rodzaje, o.t)) return null; const w = rodzaje[o.t](o); return w && { t: o.t, ...w }; };
/** Wiadomość, która przyszła na telefon rodzica. null, gdy nie da się jej zrozumieć. */
export const zDziecka = (t) => czytaj(Z_DZIECKA, t);
/** Wiadomość, która przyszła na telefon dziecka. */
export const zRodzica = (t) => czytaj(Z_RODZICA, t);

/** Znak o poważnej sprawie dla rodzica, który nie jest obok. Bez słów dziecka i bez tematu, tak samo jak na telefonie dziecka. */
export const wazneZdalnie = (godzina) => `O ${godzina} rozmowa z Pandziczkiem zeszła na trudny albo niebezpieczny temat. Skontaktuj się teraz z dzieckiem i spokojnie zapytaj, co się dzieje. Jeśli jesteś daleko, poproś kogoś zaufanego, kto jest blisko. Treści rozmowy celowo nie pokazujemy.`;
/** Co Pandziczek mówi, gdy czyta wiadomość. Sam obrazek (na przykład serduszko) zapowiada inaczej, bo nie ma czego czytać. */
export function doPrzeczytania(od, tekst) {
  if (!/[\p{L}\d]/u.test(tekst)) return `Hej, mam coś dla ciebie! ${od} przesyła obrazek: ${tekst}`; return `Hej, mam dla ciebie wiadomość! ${od} pisze tak: ${tekst}${/[\p{L}\d]$/u.test(tekst) ? '.' : ''}`;
}
