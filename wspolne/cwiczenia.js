// Ćwiczenia do szkoły na życzenie: tabliczka mnożenia i dyktando. Funkcje dostają mózg (m) i mówią jego głosem, tak jak szkola.js.
// Dyktando nie ocenia: dziecko pisze na kartce i samo porównuje z tablicą. Pandziczek nie widzi kartki i mówi to wprost.
import { slownie, uprosc, odmowa } from './tekst.js';
import { zPulapka } from './lamiglowki.js';
import { dlaczegoTak } from './lekcje.js';
import { TRUDNE, TAK_SAMO } from '../tresci/polski.js';

const wielka = (t) => t[0].toLocaleUpperCase('pl') + t.slice(1), s = slownie;

/** Jedno pytanie z tabliczki. przez: „odpytaj mnie z tabliczki przez siedem”. Podpowiedź pokazuje drogę, nigdy wynik. */
export function zTabliczki(poziom = 8, los = Math.random, przez = 0) {
  const L = (a, b) => a + Math.floor(los() * (b - a + 1)), latwe = [2, 5, 10];
  const b = przez || (poziom <= 7 ? latwe[L(0, 2)] : poziom === 8 ? L(2, 6) : L(3, 9)), a = L(2, 10), w = a * b;
  if (poziom >= 9 && L(1, 3) === 1) return { rodzaj: 'matematyka', typ: 'dziel', tekst: `Ile to jest ${s(w)} podzielić przez ${s(b)}?`, wynik: a, h: `Pomyśl odwrotnie: ile razy ${s(b)} daje ${s(w)}?`, po: `${wielka(s(w))} podzielić przez ${s(b)} to ${s(a)}.`, obrazek: null, wybor: zPulapka(a, a + 1, los), ekran: { typ: 'tablica', wiersze: [['duze', `${w} : ${b} = ?`]] } };
  const h = a === 10 || b === 10 ? 'Przy dziesięciu wystarczy dopisać zero.' : a > 5 ? `Pięć razy ${s(b)} to ${s(5 * b)}. Dodaj do tego jeszcze ${a === 6 ? '' : `${s(a - 5)} razy `}${s(b)}.` : a === 2 ? `Dwa razy, czyli ${s(b)} i jeszcze raz ${s(b)}.` : `Skacz co ${s(b)}: ${Array.from({ length: a - 1 }, (_, i) => s(b * (i + 1))).join(', ')} i jeszcze jeden skok.`;
  return { rodzaj: 'matematyka', typ: 'razy', tekst: `Ile to jest ${s(a)} razy ${s(b)}?`, wynik: w, h, po: `${wielka(s(a))} razy ${s(b)} to ${s(w)}.`, obrazek: null, wybor: zPulapka(w, w + b, los), ekran: { typ: 'tablica', wiersze: [['duze', `${a} × ${b} = ?`]] } };
}

// ------------------------------------------------------------------ dyktando

const ILE = 5, KTORE = ['Pierwsze', 'Drugie', 'Trzecie', 'Czwarte', 'Ostatnie'], DWUZNACZNE = new Set(TAK_SAMO.flat().map((x) => x[0]));
const LICZBY = new Set(['trzy', 'sześć', 'pięć', 'dziewięć', 'dziesięć', 'tysiąc']), DO_DYKTANDA = TRUDNE.map((x) => x[0]).filter((x) => !DWUZNACZNE.has(x) && !LICZBY.has(x) && x === x.toLowerCase());
/** Im starsze dziecko, tym dłuższe słowa. */
export const slowaDyktanda = (poziom) => DO_DYKTANDA.filter((x) => (poziom <= 7 ? x.length <= 5 : poziom === 8 ? x.length >= 4 && x.length <= 7 : x.length >= 6));
/** Słowo słychać, ale na ekranie stoi „posłuchaj”: inaczej dyktando byłoby przepisywaniem. */
const szeptem = (x) => `[[👂 (posłuchaj)|~${x}]]`;

export function dyktando(m, nr = 1) {
  const x = m.zWorka('dyktando-' + Math.min(9, m.poziom('literki')), slowaDyktanda(m.poziom('literki')));
  return m.mow(`${nr === 1 ? 'Weź kartkę i ołówek. Ja mówię, a ty piszesz. Potem powiedz: gotowe! ' : ''}${KTORE[nr - 1]} słowo: ${szeptem(x)}. Jeszcze raz: ${szeptem(x)}.`, { zrodlo: 'dyktando', nastroj: 'pogoda', gest: 'kiwnij', zadanie: true, czeka: { typ: 'dyktando', x, nr, krok: 'pisze', wybor: [{ n: 'Gotowe ✅', tak: 1 }, { n: 'Powtórz 🔁', jeszcze: 1 }] } });
}
export function dyktandoWToku(m, c, tekst, dotyk) {
  const u = uprosc(tekst), o = { zrodlo: 'dyktando', gest: 'kiwnij' }, slow = u.split(' ').length;
  if (dotyk?.nie || (!dotyk && (odmowa(u.split(' ')) || /\b(koniec|konczymy|wystarczy|stop|dosc)\b/.test(u)) && slow <= 5)) return m.mow('Dobrze, chowamy ołówek. Fajnie się z tobą pisało!', { ...o, nastroj: 'radosc' });
  if (c.krok === 'dalej') return dotyk?.tak || /\b(tak|dalej|nastepne|jeszcze|dawaj|no|dobra|dobrze|pewnie|ok|okej)\b/.test(u) ? dyktando(m, c.nr + 1) : null;
  if (dotyk?.jeszcze || (/\b(powtorz|powtorzysz|jeszcze raz|jakie slowo|jakie to|nie slysz\w*)\b/.test(u) && slow <= 7)) return m.mow(`Mówię powolutku: ${szeptem(c.x)}.`, { ...o, nastroj: 'pogoda', zadanie: true, czeka: c });
  if (!dotyk && u === uprosc(c.x)) return m.mow('Tak, dokładnie to słowo! Teraz napisz je na kartce i powiedz: gotowe.', { ...o, nastroj: 'radosc', zadanie: true, czeka: c });
  if (!dotyk && !(/\b(gotowe|gotowy|gotowa|juz|napisal\w*|mam(?= (juz|to|gotowe|napisane|wszystko)\b|$)|skonczyl\w*|zrobione|pokaz|sprawdz\w*|nie wiem)\b/.test(u) && slow <= 6)) return null;
  const powod = dlaczegoTak(c.x)[0] || '', koniec = c.nr >= ILE;
  return m.mow(`Porównaj kartkę z tablicą: ${c.x}. ${powod}${koniec ? ' I to już całe dyktando! Kawał porządnej roboty. Pokaż kartkę komuś w domu.' : ''}`.trim(), { ...o, nastroj: koniec ? 'duma' : 'radosc', gest: koniec ? 'brawo' : 'kiwnij', ekran: { typ: 'tablica', wiersze: [['duze', c.x]] }, ...(koniec ? {} : { p: 'Piszemy następne?', zadanie: true, czeka: { ...c, krok: 'dalej', wybor: [{ n: 'Następne ✏️', tak: 1 }, { n: 'Koniec ✋', nie: 1 }] } }) });
}
