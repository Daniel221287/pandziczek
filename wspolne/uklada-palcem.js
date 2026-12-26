// Zadania do pisania palcem po śladzie: co ćwiczyć w którym temacie i co o tym powiedzieć. Kształty stoją w tresci/pismo.js.
import { slownie } from './tekst.js';
import { NAZWY_LITER } from '../tresci/zabawy.js';
import { DO_SLOW, SLOWA_LITER, SZLACZKI } from '../tresci/pismo.js';

const l = (s) => s.split(' '), DUZA = (z) => z.toLocaleUpperCase('pl'), MALA = (z) => z !== DUZA(z);
export const CYFRA = /^\d+$/, wielka = (t) => DUZA(t[0]) + t.slice(1);
/** Trzy stopnie trudności w każdym temacie: najpierw proste kreski, potem łuki, a na końcu litery z ogonkami i kreseczkami. */
export const PULE = {
  'p-szlaczki': [['deszcz', 'drozki', 'gory', 'fale', 'slonko', 'domek'], ['gory', 'fale', 'skoki', 'domek', 'slonko', 'serce'], ['skoki', 'petelki', 'slimak', 'serce', 'fale', 'domek']],
  'p-pisze': [l('L I T E F H O 1 4 7 0'), l('A C D M N P U W Z J K Y 2 3 5 6 8 9'), l('B G R S Ł Ż Ó Ć Ę Ą 10 8 5')],
  'm-pisze': [l('l i o c a t u n m r s'), l('d b p k e w z j y h ł f g ż ó'), [...l('ą ę ć ń ś ź'), ...DO_SLOW.map((x) => x[0])]],
};
/** 1: cyfra, 2: słowo, 0: litera albo szlaczek. */
export const rodzaj = (z) => (CYFRA.test(z) ? 1 : z.length > 1 && !SZLACZKI[z] ? 2 : 0);
export const TEMAT_ZNAKU = (z) => (SZLACZKI[z] ? 'p-szlaczki' : rodzaj(z) === 2 || (!rodzaj(z) && MALA(z)) ? 'm-pisze' : 'p-pisze');
const litera = (z) => `[[${z}|${NAZWY_LITER[DUZA(z)] || SLOWNIE_LITERA[DUZA(z)]}]]`, SLOWNIE_LITERA = { Ą: 'ą', Ę: 'ę', Ć: 'cie', Ń: 'eń', Ó: 'ó z kreską', Ź: 'ziet' };
/** „literkę B”, „małą literkę a”, „cyfrę trzy”, „słowo kot”. Cyfra jest na ekranie, więc w zdaniu wystarczy słowo. */
export const biernik = (z) => (SZLACZKI[z] ? SZLACZKI[z][1] : [`${MALA(z) ? 'małą ' : ''}literkę ${litera(z)}`, `${z.length > 1 ? 'liczbę' : 'cyfrę'} ${CYFRA.test(z) ? slownie(+z) : ''}`, `słowo: ${z}`][rodzaj(z)]);
export const obrazekZnaku = (z) => (SZLACZKI[z] ? SZLACZKI[z][3] : rodzaj(z) === 2 ? DO_SLOW.find((x) => x[0] === z)?.[1] : SLOWA_LITER[DUZA(z)]?.[1]);
/** Zdanie po napisaniu: litera dostaje swoje słowo, a cyfra tyle paluszków, ile znaczy. */
export function poNapisaniu(z, maly) {
  if (SZLACZKI[z]) return 'Taki szlaczek ćwiczy rękę do pisania liter.'; const n = +z, x = SLOWA_LITER[DUZA(z)];
  if (rodzaj(z) === 1) return n === 0 ? 'To zero, czyli nic a nic.' : `To ${n > 9 ? 'liczba' : 'cyfra'} ${slownie(n)}.${maly ? ' Pokaż mi tyle palców!' : ''}`;
  return rodzaj(z) === 2 ? `Jest całe słowo: ${z}!` : x ? `${MALA(z) ? 'Mała literka' : 'Literka'} ${litera(z)}${x[2] ? ` siedzi w słowie ${x[0]}` : `, jak ${x[0]}`}!` : '';
}
/** Tematy z programu: znak do napisania zamiast pytania. Rodzic widzi to samo zdanie i sam znak. */
export const UKLADA_PALCEM = Object.fromEntries(Object.keys(PULE).map((id) => [id, (k) => { const slad = k.worek(`${id}-${k.st}`, PULE[id][k.st]); return { slad, t: `${SZLACZKI[slad] ? 'Narysuj' : 'Napisz'} palcem ${biernik(slad)}.`, h: '', po: poNapisaniu(slad, false) }; }]));
