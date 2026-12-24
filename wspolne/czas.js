// Zegar i kalendarz: która godzina, jaki dziś dzień, kiedy święta, ile dni ma luty. Wszystko liczy program z zegarka urządzenia, więc nic się nie starzeje.
import { odmien, slownie, uprosc } from './tekst.js';
import { wielka } from './matematyka.js';
import { porzadkowy } from './czytanie.js';
import { DNI_MIA, MIES_DOP, MIES_MIA, MIES_SKROT, zaIle } from './kalendarz.js';

const przesun = ([m, d], r, n) => { const x = new Date(Date.UTC(r, m, d + n)); return [x.getUTCMonth(), x.getUTCDate()]; };
/** Wielkanoc wypada co roku kiedy indziej. Algorytm Meeusa, Jonesa i Butchera: rok ➜ [miesiąc od zera, dzień]. */
export function wielkanoc(r) {
  const f = Math.floor, a = r % 19, b = f(r / 100), c = r % 100, h = (19 * a + b - f(b / 4) - f((b - f((b + 8) / 25) + 1) / 3) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * f(c / 4) - h - (c % 4)) % 7, x = h + l - 7 * f((a + 11 * h + 22 * l) / 451) + 114;
  return [f(x / 31) - 1, (x % 31) + 1];
}
/** Tłusty czwartek jest zawsze pięćdziesiąt dwa dni przed Wielkanocą. */
export const tlustyCzwartek = (r) => przesun(wielkanoc(r), r, -52);

const DZIEN = 'd(?:zien|nia)';
// Święta i ważne dni: [wzorzec, miesiąc od zera albo funkcja roku, dzień, mianownik, dopełniacz]
const DATY = [
  ['(?:wielkanoc|wielkiej ?noc)', wielkanoc, 0, 'Wielkanoc', 'Wielkanocy'], ['tlust(?:y|ego) czwart(?:ek|ku)', tlustyCzwartek, 0, 'tłusty czwartek', 'tłustego czwartku'],
  ['sylwest', 11, 31, 'sylwester', 'sylwestra'], ['now(?:y|ego) rok', 0, 1, 'Nowy Rok', 'Nowego Roku'], ['(?:swiet[oa] )?(?:trzech|3) kroli', 0, 6, 'święto Trzech Króli', 'święta Trzech Króli'], ['mikolajk', 11, 6, 'mikołajki', 'mikołajek'],
  ['(?:swiet[oa]|' + DZIEN + ') niepodleglosci', 10, 11, 'Święto Niepodległości', 'Święta Niepodległości'], ['(?:wigili|swieta|swiat|boze narodzenie|bozego narodzenia|gwiazdk)', 11, 24, 'Wigilia', 'Wigilii'],
  [DZIEN + ' dziecka', 5, 1, 'Dzień Dziecka', 'Dnia Dziecka'], [DZIEN + ' ma(?:my|tki)', 4, 26, 'Dzień Mamy', 'Dnia Mamy'], [DZIEN + ' (?:taty|ojca)', 5, 23, 'Dzień Taty', 'Dnia Taty'], [DZIEN + ' babci', 0, 21, 'Dzień Babci', 'Dnia Babci'], [DZIEN + ' dziadk', 0, 22, 'Dzień Dziadka', 'Dnia Dziadka'],
  [DZIEN + ' kobiet', 2, 8, 'Dzień Kobiet', 'Dnia Kobiet'], [DZIEN + ' nauczyciel', 9, 14, 'Dzień Nauczyciela', 'Dnia Nauczyciela'], ['walentynk', 1, 14, 'dzień walentynek', 'walentynek'], ['prima ?aprilis', 3, 1, 'prima aprilis', 'prima aprilis'], ['(?:hall?ow|hell?ow|halou)\\w*', 9, 31, 'Halloween', 'Halloween'],
].map(([w, ...x]) => [new RegExp(`\\bile\\b.{0,24}\\bdni\\b.{0,24}\\bdo ${w}|\\bile (?:(?:jeszcze|jest|zostalo|czasu|nam|mi) ){0,4}do ${w}|\\b(?:kiedy|za ile) (?:(?:dni|czasu|juz|wreszcie|znowu|jest|sa|bedzie|beda|przyjda|przyjdzie|wypada|wypadaja|zaczna sie|ten|te) ){0,3}${w}`), ...x]);

const PORY = [['wiosna', 'wiosny', 2, 21, '🌷', 'Dni robią się coraz dłuższe, a na drzewach rosną listki.'], ['lato', 'lata', 5, 22, '☀️', 'Wieczorem długo jest jasno.'], ['jesień', 'jesieni', 8, 23, '🍂', 'Liście robią się kolorowe, a dni coraz krótsze.'], ['zima', 'zimy', 11, 22, '❄️', 'Dni są krótkie, a noce długie.']];
const poraRoku = (d) => { const x = d.getMonth() * 100 + d.getDate(); return x < 221 || x >= 1122 ? 3 : x < 522 ? 0 : x < 823 ? 1 : 2; };

// Całe pytanie musi być o czasie: „jaki dziś dzień” tak, „jaki dzień lubisz najbardziej” nie.
const PRZED = '^(?:(?:a|hej|ej|pandziczku|powiedz|mi|wiesz|czy wiesz|to) )*', KIEDY = '(?: (?:dzis|dzisiaj|teraz|jutro|pojutrze|wczoraj|przedwczoraj|jest|byl|byla|bylo|bedzie|mamy|to))*', PO = KIEDY + '(?: pandziczku)?$';
const JAKI_DZIEN = new RegExp(`${PRZED}(?:(?:dzis|dzisiaj|jutro|wczoraj|pojutrze) )?(?:jest |byl |bedzie )?(?:jaki|ktory)${KIEDY} dzien(?: tygodnia)?${PO}`), JAKA_DATA = new RegExp(`${PRZED}(?:jaka|podaj)${KIEDY}(?: dzisiejsza)? dat[ae]${PO}|${PRZED}(?:(?:dzis|dzisiaj|jutro|wczoraj|pojutrze) )?(?:jest |mamy |bylo |bedzie )?(?:ktorego|ktory)${PO}|${PRZED}(?:jaki|ktory)${KIEDY} dzien miesiaca${PO}`);
const JAKI = (co) => new RegExp(`${PRZED}(?:jaki|jaka|ktory)${KIEDY} ${co}${PO}`), JAKI_ROK = JAKI('rok'), JAKI_MIESIAC = JAKI('miesiac'), JAKA_PORA = JAKI('por[ae] roku');
const TYDZIEN = 'niedziel(?:a|i|e)|poniedzialek|poniedzialku|wtorek|wtorku|sroda|srody|srode|czwartek|czwartku|piatek|piatku|sobota|soboty|sobote|weekend|weekendu', NR = { nie: 0, pon: 1, wto: 2, sro: 3, czw: 4, pia: 5, sob: 6, wee: 7 };
const CZY_DZIS = new RegExp(`${PRZED}(?:czy )?(?:to )?(dzis|dzisiaj|jutro|pojutrze|wczoraj)(?: jest| byl| byla| bedzie| mamy| juz)* (${TYDZIEN})$`), DO_DNIA = new RegExp(`\\b(?:kiedy|za ile|ile)\\b(?: (?:dni|jeszcze|jest|bedzie|zostalo|wreszcie|juz|do|mi|nam))* (${TYDZIEN})$`);
const WTEDY = { przedwczoraj: -2, wczoraj: -1, jutro: 1, pojutrze: 2 }, ileWtedy = (u) => WTEDY[/\b(przedwczoraj|wczoraj|pojutrze|jutro)\b/.exec(u)?.[1]] || 0;
const MIESIACE = MIES_MIA.map((x) => uprosc(x)), ILE_DNI = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], ILE_DNI_MA = new RegExp(`\\bile (?:dni|dzionkow)(?: (?:ma|jest|w|liczy|miesiac))* (${MIES_MIA.map((x, i) => `${MIESIACE[i]}|${uprosc(['styczniu', 'lutym', 'marcu', 'kwietniu', 'maju', 'czerwcu', 'lipcu', 'sierpniu', 'wrześniu', 'październiku', 'listopadzie', 'grudniu'][i])}`).join('|')}|ten miesiac)$`);
const zostalo = (n) => (n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? 'zostały' : 'zostało');

/** Odpowiedź na pytanie o czas albo null. m to Pandziczek (mozg.js), u: tekst bez ogonków i znaków. */
export function czas(m, u) {
  const d = m.teraz(), plus = (n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n), mow = (t, o) => m.mow(t, { zrodlo: 'zegar', nastroj: 'radosc', gest: 'kiwnij', ...o });
  const kartka = (x, co, kiedy) => ({ ekran: { typ: 'kalendarz', wpisy: [{ gora: MIES_SKROT[x.getMonth()], srodek: String(x.getDate()), co, kiedy }] } });
  const doDnia = ([mies, dzien, kto, kogo], data) => {
    const dzis = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()), kiedy = (r) => Date.UTC(r, ...(typeof mies === 'function' ? mies(r) : [mies, dzien])); let cel = kiedy(d.getFullYear()); if (cel < dzis) cel = kiedy(d.getFullYear() + 1);
    const n = Math.round((cel - dzis) / 864e5), x = plus(n), o = { gest: 'podskok', ...kartka(x, wielka(kto), zaIle(n).replace(slownie(n), String(n))) }, ile = `${zostalo(n)} jeszcze ${slownie(n)} dni`;
    return mow(n === 0 ? `To już dzisiaj! Dziś jest ${kto}. Hurra!` : n === 1 ? `To już jutro! Jeszcze tylko jeden dzień do ${kogo}.` : data ? `${wielka(kto)} ${/ajki$/.test(kto) ? 'są' : 'jest'} ${porzadkowy(x.getDate(), 'ego')} ${MIES_DOP[x.getMonth()]}. Policzyłem na łapkach: ${ile}!` : `Policzyłem na łapkach: do ${kogo} ${ile}!`, o);
  };
  if (/\b(ktora|jaka) (jest )?(teraz )?godzina\b|\bktora jest\b/.test(u)) {
    const g = d.getHours(), min = d.getMinutes(), G = ['północ', 'pierwsza', 'druga', 'trzecia', 'czwarta', 'piąta', 'szósta', 'siódma', 'ósma', 'dziewiąta', 'dziesiąta', 'jedenasta', 'dwunasta', 'trzynasta', 'czternasta', 'piętnasta', 'szesnasta', 'siedemnasta', 'osiemnasta', 'dziewiętnasta', 'dwudziesta', 'dwudziesta pierwsza', 'dwudziesta druga', 'dwudziesta trzecia'][g];
    return mow(`Mój zegarek mówi, że jest ${G}${min ? ' ' + slownie(min, 'k') : ''}. Tik, tak!`, { nastroj: 'pogoda', obrazek: '🕐' });
  }
  const pora = /\b(?:kiedy|za ile|ile\b.{0,24}\bdo)\b.{0,24}\b(wiosn|lat[oa]|jesien|zim)/.exec(u), jest = poraRoku(d);
  if (pora) {
    const x = { wiosn: 0, lato: 1, lata: 1, jesien: 2, zim: 3 }[pora[1]], [kto, kogo, mies, dzien] = PORY[x];
    return x === jest ? mow(`${wielka(kto)} jest właśnie teraz! Wyjrzyj przez okno i powiedz, co widzisz.`, { gest: 'podskok', obrazek: '📅' }) : doDnia([mies, dzien, kto, kogo]);
  }
  if (JAKA_PORA.test(u)) return mow(`Teraz jest ${PORY[jest][0]}! ${PORY[jest][5]}`, { obrazek: PORY[jest][4] });
  if (/\b(kiedy|za ile|ile\b.{0,24}\bdo)\b.{0,16}\bwakacj/.test(u)) return mow('Wielkie wakacje zaczynają się pod koniec czerwca i trwają cały lipiec i sierpień. Hurra!', { gest: 'podskok', obrazek: '🏖️' });
  if (/\b(kiedy|za ile|ile\b.{0,24}\bdo)\b.{0,16}\bferi[ei]/.test(u)) return mow('Ferie zimowe są zwykle w styczniu albo w lutym, ale nie wszędzie w tym samym czasie. Dokładną datę zna twoja szkoła.', { obrazek: '⛷️' });
  for (const [re, ...x] of DATY) if (re.test(u)) return doDnia(x, /\bkiedy\b/.test(u));
  if (JAKI_ROK.test(u)) return mow(`Mamy rok ${porzadkowy(d.getFullYear(), 'y')}.`, { ekran: { typ: 'tablica', wiersze: [['duze', String(d.getFullYear())]] } });
  if (JAKI_MIESIAC.test(u)) return mow(`Jest ${MIES_MIA[d.getMonth()]}, ${porzadkowy(d.getMonth() + 1, 'y')} miesiąc roku.`, kartka(d, MIES_MIA[d.getMonth()], 'teraz'));
  const n = ileWtedy(u), x = plus(n), dt = x.getDay(), kiedy = n ? wielka(/\b(przedwczoraj|wczoraj|pojutrze|jutro)\b/.exec(u)[1]) : 'Dzisiaj', byl = n < 0 ? (/a$/.test(DNI_MIA[dt]) ? 'była' : 'był') : n ? 'będzie' : 'jest';
  if (JAKA_DATA.test(u)) return mow(`${kiedy} ${byl} ${DNI_MIA[dt]}, ${porzadkowy(x.getDate(), 'y')} ${MIES_DOP[x.getMonth()]}.`, kartka(x, DNI_MIA[dt], kiedy.toLowerCase()));
  if (JAKI_DZIEN.test(u)) return mow(`${kiedy} ${byl} ${DNI_MIA[dt]}!`, kartka(x, DNI_MIA[dt], kiedy.toLowerCase()));
  const czy = CZY_DZIS.exec(u); if (czy) { const c = NR[czy[2].slice(0, 3)], tak = c === 7 ? dt === 0 || dt === 6 : c === dt; return mow(`${tak ? 'Tak!' : 'Nie,'} ${tak ? kiedy : kiedy.toLowerCase()} ${byl} ${DNI_MIA[dt]}.`, kartka(x, DNI_MIA[dt], kiedy.toLowerCase())); }
  const doD = DO_DNIA.exec(u); if (doD) {
    const c = NR[doD[1].slice(0, 3)], w = c === 7, dzis = d.getDay(), ile = w ? (dzis === 0 || dzis === 6 ? 0 : 6 - dzis) : (c - dzis + 7) % 7, y = plus(ile), nazwa = w ? 'weekend' : DNI_MIA[c];
    return ile ? mow(`${wielka(nazwa)} będzie ${zaIle(ile).replace(/^za (\S+) dni$/, (_, a) => `za ${a} ${odmien(ile, ['dzień', 'dni', 'dni'])}`)}. Dzisiaj jest ${DNI_MIA[dzis]}.`, kartka(y, DNI_MIA[y.getDay()], zaIle(ile).replace(slownie(ile), String(ile)))) : mow(`${wielka(nazwa)} jest właśnie dzisiaj! Hurra!`, { gest: 'podskok', ...kartka(d, DNI_MIA[dzis], 'dzisiaj') });
  }
  const mies = ILE_DNI_MA.exec(u); if (mies) {
    const i = mies[1] === 'ten miesiac' ? d.getMonth() : MIESIACE.findIndex((y) => mies[1].slice(0, 3) === y.slice(0, 3) && (y.slice(0, 3) !== 'maj' || /^maj/.test(mies[1]))), ile = ILE_DNI[i]; if (i < 0) return null;
    return mow(i === 1 ? 'Luty ma dwadzieścia osiem dni, a co cztery lata dwadzieścia dziewięć. To najkrótszy miesiąc w roku!' : `${wielka(MIES_MIA[i])} ma ${slownie(ile)} dni.`, { obrazek: '📅' });
  }
  return null;
}
