// „Chcę coś pokolorować”, „porysujmy”, „chcę coś zbudować”: zwykłe życzenia dziecka, w co się bawić.
// To zamknięta lista słów: zdanie pasuje tylko wtedy, gdy KAŻDE jego słowo jest stąd. Dlatego wolno odpowiedzieć na nie wesoło także wtedy, gdy Czujka się waha,
// bo „chcę coś zrobić” brzmi dla niej podobnie do kłopotu. Jedno obce słowo („chcę coś zrobić mamie”, „nie chcę się bawić”, „chodź ze mną”) i zdanie idzie zwykłą drogą, przez całą ochronę.
import { uprosc } from './tekst.js';
import { ZNAKI } from '../tresci/pismo.js';

const s = (t) => new Set(t.split(' '));
const LUZ = s('a no to hej ej czesc pandziczku prosze poprosze ja teraz moze dobra dobrze super ok sluchaj bardzo chce chcemy chcialbym chcialabym mam mamy ochote czy mozemy moglibysmy mi sie wole cos razem jeszcze ze mna z toba fajnego ladnego innego nowego wesolego znowu troche dzisiaj dzis tutaj');
/** [co robimy, słowa, z których jedno musi paść, słowa, które mogą być obok] */
const CZEGO = [
  ['koloruj', s('kolorowac pokolorowac malowac pomalowac namalowac rysowac narysowac porysowac kolorujemy pokolorujemy kolorujmy pokolorujmy pokolorujesz malujemy pomalujemy namalujemy malujmy pomalujmy namalujmy rysujemy porysujemy narysujemy rysujmy porysujmy narysujmy kolorowanka kolorowanke kolorowanki malowanka malowanke malowanki rysowanie malowanie kolorowanie'), s('sobie moge obrazek obrazki rysunek palcem paluszkiem farbami farbkami daj wlacz kredkami')],
  ['kolory', s('kolory kolorow kolorami'), s('w zagrajmy zagramy zagrac grac gramy pobawmy pobawimy pobawic bawic bawimy wybierac zgadywac jakie sa znasz naucz nauczysz mnie uczyc pouczyc pouczmy nauka powiedz')],
  ['slad', s('pisac popisac piszemy popiszemy piszmy popiszmy pisanie'), s('moge naucz nauczysz mnie uczyc pouczyc ladnie palcem paluszkiem')],
  ['liczymy', s('liczyc policzyc policzmy policzymy liczymy'), s('sobie moge')],
  ['bajka', s('poczytac przeczytac posluchac sluchac poczytamy poczytajmy posluchamy posluchajmy'), s('sobie moge ksiazke ksiazeczke')],
  ['obrazki', s('obejrzec ogladac poogladac zobaczyc popatrzec obejrzymy zobaczymy poogladamy poogladajmy obejrzyjmy'), s('sobie moge obrazki obrazek')],
  ['buduj', s('zbudowac budowac pobudowac ulozyc ukladac poukladac zbudujemy budujemy zbudujmy budujmy ulozymy ulozmy ukladamy ukladajmy'), s('sobie moge klocki klockow klockami')],
  ['zabawa', s('zagrac grac pograc zrobic robic porobic pobawic bawic baw pobaw zagramy zagrajmy pogramy pograjmy zrobmy zrobimy porobimy porobmy'), s('w')],      // bez „sobie” i bez „mogę”: „chcę sobie coś zrobić” i „mogę coś zrobić?” to może być coś ważnego
];
/** „Pokaż mi, jak się pisze ż”, „Napiszmy b”: jeden znak na końcu zdania. */
const ZNAK = /^(?:(?:a|no|hej|pandziczku|proszę|czy|mi|mnie|chcę|chcemy|możemy|pokaż|pokażesz|naucz|nauczysz|razem|jak|się|pisze|pisać|napisać|napiszmy|napiszemy|piszemy|liter\p{L}*|cyfr\p{L}*|cyferk\p{L}*|dużą|wielką|dużego|duże|wielkie)\s+)+(\p{L}|\d|10)$/u, PISZE = /(?:^|\s)(?:pisze|pisać|napisać|napiszmy|napiszemy|piszemy)\s/u;

/** Nazwa zabawy, o którą prosi dziecko, albo null. */
export function zyczenie(tekst, grupa) {
  const t = tekst.normalize('NFC').toLocaleLowerCase('pl').replace(/[^\p{L}\d]+/gu, ' ').trim(), z = PISZE.test(t) && ZNAK.exec(t)?.[1]?.toLocaleUpperCase('pl'); if (z && ZNAKI[z]) return 'slad:' + z;
  const tok = uprosc(tekst).replace(/[^a-z0-9 ]/g, ' ').split(' ').filter(Boolean); if (!tok.length || tok.length > 10) return null;
  if (/^((ja|a|no|prosze|pandziczku) )*(chce|chcialabym|chcialbym|poprosze|daj|moge)( mi)? (farby|farbki|kredki|pisaki|mazaki)( prosze)?$/.test(tok.join(' '))) return 'koloruj';      // na ekranie mamy farby
  if (tok.some((x) => x === 'mam' || x === 'mamy') && !tok.includes('ochote')) return null;                    // „mam coś zrobić” to nie życzenie
  const reszta = tok.filter((x) => !LUZ.has(x)), c = reszta.length && CZEGO.find(([, musi, moga]) => reszta.some((x) => musi.has(x)) && reszta.every((x) => musi.has(x) || moga.has(x))); if (!c) return null;
  if (c[0] === 'zabawa' && !tok.some((x) => /^(chce|chcemy|chcialbym|chcialabym|ochote|mozemy|(po)?baw|(za|po)gra\w+|(z|po)rob(my|imy))$/.test(x))) return null;
  return c[0] === 'slad' && grupa === 'duze' ? null : c[0];                                                    // starsi mówią tak o pisaniu na klawiaturze
}
