// Język polski, angielski, świat i życie z programu nauczania: jeden temat, jedna funkcja. Matematyka mieszka w uklada.js.
// Zadanie: { t, d, zle, h, po, tab, wiersze, obr, wz, raz, kol, s }. Pola opisuje uklada.js, a do tego:
// kol: na głos obie odpowiedzi brzmią tak samo, więc mówi się „pierwsza” albo „druga”; s: skąd to wiemy (id źródeł).
// Podpowiedź nigdy nie zdradza odpowiedzi. Słowa, które dziecko ma dopiero napisać, głos mówi, a ekran ich nie pokazuje.
import { slownie, odmien, uprosc } from './tekst.js';
import { dlaczegoTak, ileGlosek, sylaby } from './lekcje.js';
import { TRUDNE } from '../tresci/polski.js';
import { ANGIELSKI, CZYTANIE, ODGLOSY } from '../tresci/zabawy.js';
import { PISOWNIA_DUZE, POWIEDZONKA } from '../tresci/glowka.js';
import { SLOWNICZEK, ZESTAWY } from '../tresci/slowniczek.js';
import { POJEMNIKI, QUIZY, SMIECI } from '../tresci/quizy.js';

const wielka = (t) => t[0].toLocaleUpperCase('pl') + t.slice(1), nazwa = (x) => uprosc(x).split(' ').filter(Boolean);
const naUcho = (slowo) => `[[👂 (posłuchaj)|~${slowo}]]`;
/** Pytanie z gotowego quizu, dopasowane do stopnia: najpierw łatwe, potem wszystkie. */
export const zQuizu = (k, id) => {
  const doSt = (n) => QUIZY[id].filter((x) => x.st <= n), l = doSt(k.st).length < 6 ? doSt(k.st + 1) : doSt(k.st), x = k.worek(`${id}-${k.st}`, l), dlugie = [x.d, ...x.zle].some((n) => n.length > 34) || x.zle.length < 2;
  const kol = !Object.keys(x.wz).length && (x.zle.length < 2 || id === 's-przecinki');
  return { t: x.t, d: x.d, zle: x.zle.length > 2 ? k.miesz(x.zle).slice(0, 2) : x.zle, h: x.h, po: x.po, obr: x.obr, wiersze: x.tab?.map((n) => [x.tab.length > 1 ? 'male' : 'duze', n]), wz: x.wz, s: x.s, raz: x.zle.length < 2, ...(kol ? { kol } : {}), ...(dlugie ? { dlugie } : {}) };
};

// ------------------------------------------------------------------ przedszkole i zerówka

const GLOSKI = {
  k: [['kot', '🐱'], ['krowa', '🐄'], ['klucz', '🔑'], ['kura', '🐔'], ['kwiat', '🌷']], m: [['motyl', '🦋'], ['marchewka', '🥕'], ['małpa', '🐵'], ['mama', '👩']], b: [['banan', '🍌'], ['balon', '🎈'], ['but', '👟'], ['burza', '⛈️']],
  d: [['dom', '🏠'], ['delfin', '🐬'], ['dynia', '🎃']], s: [['sowa', '🦉'], ['ser', '🧀'], ['samolot', '✈️'], ['słoń', '🐘'], ['serce', '❤️']], r: [['ryba', '🐟'], ['rower', '🚲'], ['robot', '🤖'], ['rakieta', '🚀']], l: [['lody', '🍦'], ['lew', '🦁'], ['lalka', '🪆']],
  p: [['panda', '🐼'], ['pociąg', '🚂'], ['pomidor', '🍅'], ['parasol', '☂️']], t: [['telefon', '📱'], ['tęcza', '🌈'], ['tort', '🎂'], ['tygrys', '🐯']], o: [['oko', '👁️'], ['owca', '🐑'], ['okulary', '👓'], ['ogórek', '🥒']], a: [['auto', '🚗'], ['ananas', '🍍'], ['arbuz', '🍉']],
  ż: [['żaba', '🐸'], ['żyrafa', '🦒'], ['żółw', '🐢']], z: [['zebra', '🦓'], ['zegar', '⏰'], ['zamek', '🏰']], j: [['jabłko', '🍎'], ['jeż', '🦔'], ['jajko', '🥚']],
};
const RYMY = [['kotek', '🐱', 'młotek', '🔨'], ['rakieta', '🚀', 'skarpeta', '🧦'], ['słoń', '🐘', 'dłoń', '✋'], ['smok', '🐉', 'sok', '🧃'], ['kura', '🐔', 'chmura', '☁️'], ['krowa', '🐄', 'sowa', '🦉'], ['jagoda', '🫐', 'woda', '💧'], ['kaczka', '🦆', 'paczka', '📦'], ['kapusta', '🥬', 'usta', '👄'], ['buty', '👟', 'nuty', '🎵'], ['pszczoła', '🐝', 'szkoła', '🏫'], ['mapa', '🗺️', 'kanapa', '🛋️'], ['trąbka', '🎺', 'gąbka', '🧽'], ['burza', '⛈️', 'róża', '🌹'], ['rękawiczki', '🧤', 'nożyczki', '✂️'], ['telefon', '📱', 'mikrofon', '🎤'], ['lód', '🧊', 'miód', '🍯']];
const DO_KLASKANIA = [['kot', '🐱'], ['ser', '🧀'], ['dom', '🏠'], ['lody', '🍦'], ['kura', '🐔'], ['ryba', '🐟'], ['żaba', '🐸'], ['banan', '🍌'], ['rower', '🚲'], ['tygrys', '🐯'], ['rakieta', '🚀'], ['truskawka', '🍓'], ['samolot', '✈️'], ['pomidor', '🍅'], ['telefon', '📱'], ['parasol', '☂️'], ['zabawa', '🎉'], ['czekolada', '🍫'], ['lokomotywa', '🚂'], ['helikopter', '🚁'], ['biedronka', '🐞'], ['hipopotam', '🦛']];
// kto ile waży: porównujemy tylko rzeczy, między którymi różnica jest naprawdę duża
const WAGA = [['piórko', '🪶', 0], ['listek', '🍃', 0], ['mysz', '🐭', 1], ['jabłko', '🍎', 2], ['kot', '🐱', 4], ['arbuz', '🍉', 4], ['rower', '🚲', 5], ['krowa', '🐄', 7], ['samochód', '🚗', 8], ['słoń', '🐘', 10], ['samolot', '✈️', 12]];
const PASKI = [['Czerwony 🟥', '🟥', 'czerwon'], ['Niebieski 🟦', '🟦', 'niebiesk'], ['Zielony 🟩', '🟩', 'zielon'], ['Żółty 🟨', '🟨', 'zolt']];
const RZECZY = [['kot', '🐱', 'kotem'], ['pies', '🐶', 'psem'], ['jabłko', '🍎', 'jabłkiem'], ['piłka', '⚽', 'piłką'], ['słońce', '☀️', 'słońcem'], ['kwiatek', '🌷', 'kwiatkiem'], ['auto', '🚗', 'autem'], ['ryba', '🐟', 'rybą'], ['dom', '🏠', 'domem'], ['gwiazda', '⭐', 'gwiazdą']];
const naz = ([n, o]) => `${wielka(n)} ${o}`, wzorce = (l) => Object.fromEntries(l.map((x) => [naz(x), ['=' + uprosc(x[0]), ...(x[0].length > 4 ? [uprosc(x[0]).slice(0, 5)] : [])]]));

// ------------------------------------------------------------------ szkoła

const CZESCI = {
  rzeczownik: { p: 'Rzeczownik odpowiada na pytania: kto, co.', l: ['pies', 'szkoła', 'radość', 'drzewo', 'książka', 'deszcz', 'rower', 'zupa', 'nauczycielka', 'morze', 'przyjaźń', 'kolano'] },
  czasownik: { p: 'Czasownik mówi, co ktoś robi albo co się dzieje.', l: ['biega', 'śpi', 'czyta', 'rysuje', 'skacze', 'gotuje', 'śpiewa', 'pływa', 'pada', 'szukamy', 'napisał', 'pomyślę'] },
  przymiotnik: { p: 'Przymiotnik odpowiada na pytania: jaki, jaka, jakie.', l: ['zielony', 'wesoła', 'duże', 'cicha', 'smaczny', 'zimne', 'szybki', 'okrągła', 'puszysty', 'kolorowe', 'mądra', 'nocny'] },
};
const CZESCI_DUZE = {
  ...CZESCI,
  przysłówek: { p: 'Przysłówek odpowiada na pytania: jak, gdzie, kiedy.', l: ['szybko', 'cicho', 'często', 'głośno', 'daleko', 'pięknie', 'późno', 'wesoło'] },
  liczebnik: { p: 'Liczebnik mówi, ile czegoś jest albo które z kolei.', l: ['pięć', 'trzeci', 'dwadzieścia', 'sto', 'siódmy', 'oboje', 'dwanaście'] },
  zaimek: { p: 'Zaimek zastępuje inne słowo, na przykład czyjeś imię.', l: ['ona', 'ja', 'mój', 'ktoś', 'nikt', 'ten', 'my'] },
  przyimek: { p: 'Przyimek to małe słówko, które stoi przed rzeczownikiem i pokazuje na przykład miejsce.', l: ['na', 'pod', 'przez', 'do', 'nad', 'dla', 'przy'] },
  spójnik: { p: 'Spójnik łączy słowa albo części zdania.', l: ['i', 'albo', 'ale', 'lecz', 'więc', 'oraz', 'ponieważ'] },
};
// [słowo, przeciwne, grupa]: złe odpowiedzi biorą się tylko z innych grup, żeby dwie nigdy nie pasowały naraz
const PRZECIWNE = {
  przymiotniki: [['duży', 'mały', 1], ['wysoki', 'niski', 1], ['długi', 'krótki', 1], ['gruby', 'cienki', 1], ['szeroki', 'wąski', 1], ['głęboki', 'płytki', 1], ['gorący', 'zimny', 2], ['mokry', 'suchy', 3], ['dobry', 'zły', 4], ['wesoły', 'smutny', 4], ['odważny', 'tchórzliwy', 4], ['nowy', 'stary', 5], ['jasny', 'ciemny', 6], ['czysty', 'brudny', 7], ['twardy', 'miękki', 8], ['silny', 'słaby', 8], ['łatwy', 'trudny', 8], ['lekki', 'ciężki', 8], ['pełny', 'pusty', 9], ['głośny', 'cichy', 10], ['otwarty', 'zamknięty', 11], ['pierwszy', 'ostatni', 12]],
  przysłówki: [['szybko', 'powoli', 1], ['wcześnie', 'późno', 1], ['głośno', 'cicho', 2], ['blisko', 'daleko', 3], ['wysoko', 'nisko', 3], ['zawsze', 'nigdy', 4], ['jasno', 'ciemno', 5], ['dobrze', 'źle', 6], ['dużo', 'mało', 7]],
  rzeczowniki: [['dzień', 'noc', 1], ['początek', 'koniec', 2], ['wejście', 'wyjście', 2], ['przód', 'tył', 3], ['góra', 'dół', 3], ['zima', 'lato', 4], ['śmiech', 'płacz', 5], ['przyjaciel', 'wróg', 6], ['prawda', 'kłamstwo', 7]],
  czasowniki: [['kupować', 'sprzedawać', 1], ['otwierać', 'zamykać', 2], ['zaczynać', 'kończyć', 2], ['wsiadać', 'wysiadać', 3], ['wchodzić', 'wychodzić', 3], ['zapalać', 'gasić', 4], ['budować', 'burzyć', 5], ['płakać', 'śmiać się', 6]],
};
const NAZWY = [['nazwa miasta', ['Warszawa', 'Kraków', 'Gdańsk', 'Poznań', 'Lublin'], 1, 'Nazwy miast piszemy wielką literą.', ['wielka-litera']], ['nazwa rzeki', ['Wisła', 'Odra', 'Warta', 'Bug'], 1, 'Nazwy rzek piszemy wielką literą.', ['wielka-litera']], ['imię', ['Zosia', 'Olek', 'Hania', 'Tymek'], 1, 'Imiona piszemy wielką literą.', ['wielka-litera']], ['nazwa państwa', ['Polska', 'Litwa', 'Hiszpania', 'Japonia'], 1, 'Nazwy państw piszemy wielką literą.', ['wielka-litera']], ['nazwa mieszkanki miasta', ['Krakowianka', 'Warszawianka', 'Poznanianka', 'Gdańszczanka'], 1, 'Od dwa tysiące dwudziestego szóstego roku mieszkanki i mieszkańców miast piszemy wielką literą. Dawniej pisało się małą.', ['-']],
  ['nazwa dnia tygodnia', ['wtorek', 'środa', 'piątek', 'niedziela'], 0, 'Dni tygodnia piszemy po polsku małą literą.', ['nauka-male-dni']], ['nazwa miesiąca', ['styczeń', 'marzec', 'lipiec', 'grudzień'], 0, 'Miesiące piszemy po polsku małą literą.', ['nauka-male-miesiace']], ['zwykłe słowo', ['krzesło', 'miasto', 'rzeka', 'ołówek'], 0, 'Zwykłe słowa w środku zdania piszemy małą literą.', ['-']]];
const LITERY = { ó: ['ó kreskowane', ['kreskow']], u: ['u zwykłe', ['zwykl', 'otwart']], rz: ['rz', ['=er', '=erzet', '=rz']], ż: ['ż z kropką', ['kropk']], ch: ['ch', ['=ce', '=ceha', '=ch']], h: ['samo h', ['samo', 'samym']] }, PARA = { ó: 'u', u: 'ó', rz: 'ż', ż: 'rz', ch: 'h', h: 'ch' };
/** Słowa z luką: tylko takie, w których trudna litera stoi raz, więc wiadomo, o którą chodzi. */
const Z_LUKA = TRUDNE.flatMap(([slowo, l]) => l.map(([z]) => [slowo, z])).filter(([slowo, z]) => PARA[z] && slowo === slowo.toLowerCase() && slowo.split(z).length === 2 && !(z === 'h' && slowo.includes('ch')) && !(z === 'u' && /[aeąę]u/.test(slowo)));
const DO_LITER = [['kot', 0], ['lampa', 0], ['rower', 0], ['banan', 0], ['tygrys', 0], ['motyl', 0], ['szafa', 1], ['czapka', 1], ['rzeka', 1], ['chleb', 1], ['dzwon', 1], ['kosz', 1], ['klucz', 1], ['morze', 1], ['dach', 1], ['szczotka', 2], ['deszcz', 2], ['chrząszcz', 2], ['ciasto', 2], ['dzieci', 2], ['siano', 2]];
const SYLABOWE = ['dom', 'lampa', 'rower', 'szkoła', 'kolega', 'zabawa', 'czekolada', 'komputer', 'telewizor', 'biblioteka', 'lodówka', 'tablica', 'deszcz', 'chmura', 'biedronka', 'wakacje', 'hipopotam', 'lokomotywa', 'marmolada', 'samochód', 'ołówek', 'drzewo', 'pająk', 'wielbłąd'];
const DNI = ['poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota', 'niedziela'], MIES = ['styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec', 'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień'], PORY = ['wiosna', 'lato', 'jesień', 'zima'];
/** Zestawy angielskich słów: [polskie, angielskie, wymowa]. */
const SLOWKA = ZESTAWY.map((z) => (z.l ? z.l.map((p) => SLOWNICZEK.find((x) => x[0] === p)).filter(Boolean).map((x) => x.slice(0, 3)) : z.ciag.map(([en, f], i) => [(z.ciag.length === 7 ? DNI : z.ciag.length === 12 ? MIES : PORY)[i], en, f])));
const ANG = [[3, 4, 5, 8], [3, 4, 5, 6, 7, 8, 9], ZESTAWY.map((_, i) => i)];

export const UKLADA_SLOWA = {
  'p-gloska': (k) => { const g = k.worek('p-gloska', Object.keys(GLOSKI)), [a, b] = k.miesz(GLOSKI[g]), bliskie = { s: 'zż', z: 'sż', ż: 'zs', b: 'p', p: 'b', d: 't', t: 'd' }[g] || '', inne = k.miesz(Object.keys(GLOSKI).filter((x) => x !== g && !bliskie.includes(x))).slice(0, 2).map((x) => k.z1(GLOSKI[x])), l = [b, ...inne]; return { t: `Posłuchaj: ${a[0]}. Które słowo zaczyna się tak samo?`, d: naz(b), zle: inne.map(naz), obr: a[1], h: `Wymów powoli: ${a[0]}. Co słychać na samym początku? Teraz powiedz nazwy obrazków.`, po: `${wielka(a[0])} i ${b[0]} zaczynają się tak samo.`, wz: wzorce(l) }; },
  'p-sylaby': (k) => { const [slowo, o] = k.worek('p-sylaby', DO_KLASKANIA.filter(([x]) => sylaby(x).length <= (k.st ? 5 : 3))), l = sylaby(slowo), w = l.length; return { t: `Klaśnij tyle razy, ile części ma to słowo: ${slowo}. Ile było klaśnięć?`, w, wybor: ((p) => [p, p + 1, p + 2])(Math.max(1, w - k.L(0, 2))), obr: o, h: `Powiedz to słowo powolutku i klaszcz przy każdej części: ${slowo}.`, po: `${wielka(l.join(', '))}. ${w === 1 ? 'To tylko jedno klaśnięcie!' : `To ${slownie(w, 'n')} ${odmien(w, ['klaśnięcie', 'klaśnięcia', 'klaśnięć'])}!`}` }; },
  'p-rymy': (k) => { const x = k.worek('p-rymy', RYMY), [a, oa, b, ob] = k.los() < .5 ? x : [x[2], x[3], x[0], x[1]], kon = (n) => uprosc(n).slice(-2), inne = k.miesz(RYMY.filter((y) => y !== x).map((y) => [y[0], y[1]]).filter(([n]) => kon(n) !== kon(a) && (k.st || uprosc(n).slice(-1) !== uprosc(a).slice(-1)))).slice(0, 2), l = [[b, ob], ...inne]; return { t: `Co się rymuje ze słowem ${a}?`, d: naz([b, ob]), zle: inne.map(naz), obr: oa, h: `Wymów powoli: ${a}. A teraz nazwy obrazków. Co kończy się bardzo podobnie?`, po: `${wielka(a)}, ${b}. Słyszysz? To rym!`, wz: wzorce(l) }; },
  'p-czytam': (k) => { const l = CZYTANIE.filter(([x]) => k.st > 1 || x.length <= (k.st ? 5 : 4)), [slowo, o] = k.worek('p-czytam-' + k.st, l), reszta = k.miesz(CZYTANIE.filter((x) => x[0] !== slowo)), ta = reszta.find((x) => x[0][0] === slowo[0]), inne = [...(ta ? [ta] : []), ...reszta.filter((x) => x !== ta)].slice(0, 2); return { t: 'Przeczytaj słowo na tablicy, literka po literce. Który obrazek do niego pasuje?', d: o, zle: inne.map((x) => x[1]), tab: slowo, h: 'Pokazuj paluszkiem każdą literkę po kolei, a na końcu powiedz wszystkie razem.', po: `Tu jest napisane: ${slowo.toLowerCase()}!`, wz: Object.fromEntries([[slowo, o], ...inne].map(([n, e]) => [e, [uprosc(n).length < 5 ? '=' + uprosc(n) : uprosc(n).slice(0, 5)]])) }; },
  'p-zwierzeta': (k) => {
    if (k.los() < .5) return zQuizu(k, 'p-zwierzeta');
    const l = ODGLOSY.slice(0, 21), x = k.worek('p-odglosy', l.filter((y) => !/Kurczaczek|Myszka/.test(y[1]))), inne = k.miesz(l.filter((y) => y !== x && y[2].slice(0, 2) !== x[2].slice(0, 2) && y[3] !== x[3])).slice(0, 2), N = (y) => `${y[1]} ${y[3]}`;
    return { t: `Kto tak robi: ${x[2]}?`, d: N(x), zle: inne.map(N), h: 'Popatrz na obrazki i zrób po kolei odgłos każdego zwierzątka.', po: `${x[1]} robi: ${x[2]}!`, wz: Object.fromEntries([x, ...inne].map((y) => [N(y), y[0].split('|')])) };
  },
  'p-smieci': (k) => { const [co, o, p] = k.worek('smieci', SMIECI), inne = k.miesz(Object.keys(POJEMNIKI).filter((x) => x !== p)).slice(0, 2), N = (x) => POJEMNIKI[x][0]; return { t: `Mam ${co}. Do którego pojemnika to wrzucić?`, d: N(p), zle: inne.map(N), obr: o, h: 'Pomyśl, z czego to jest: z papieru, ze szkła, z plastiku, z metalu, a może to resztki roślin?', po: POJEMNIKI[p][2], wz: Object.fromEntries([p, ...inne].map((x) => [N(x), [POJEMNIKI[x][1]]])), s: ['nauka-pojemniki'] }; },
  'p-ang': (k) => { const x = k.worek('p-ang', ANGIELSKI), inne = k.miesz(ANGIELSKI.filter((y) => y.o !== x.o && (!/[🟥🟦🟩🟨🩷]/u.test(x.o) || /[🟥🟦🟩🟨🩷]/u.test(y.o)))).slice(0, 2), mow = (y) => `[[${y.en}|${y.f}]]`; return { t: `Który obrazek to po angielsku ${mow(x)}?`, d: x.o, zle: inne.map((y) => y.o), obr: '👂', h: `Posłuchaj jeszcze raz: ${mow(x)}.`, po: `${wielka(x.pl)} to po angielsku ${mow(x)}.`, wz: Object.fromEntries([x, ...inne].map((y) => [y.o, [uprosc(y.pl).split(' ').map((n) => n.slice(0, 5)).join('+')]])) }; },
  'p-miary': (k) => {
    if (k.los() < .4) { const p = k.miesz(PASKI).slice(0, 3), d = k.miesz([2, 3, 4, 5, 6, 7, 8]).slice(0, 3), naj = k.los() < .5, i = d.indexOf((naj ? Math.max : Math.min)(...d)); return { t: `Popatrz na paski. Który jest ${naj ? 'najdłuższy' : 'najkrótszy'}?`, d: p[i][0], zle: p.filter((_, j) => j !== i).map((x) => x[0]), wiersze: p.map((x, j) => ['klocek', x[1].repeat(d[j])]), h: 'Policz klocki w każdym pasku.', po: `${naj ? 'Najdłuższy' : 'Najkrótszy'} jest ${p[i][0].split(' ')[0].toLowerCase()}. Ma ${naj ? 'najwięcej' : 'najmniej'} klocków: ${slownie(d[i])}.`, wz: Object.fromEntries(p.map((x) => [x[0], [x[2]]])) }; }
    let l; do l = k.miesz(WAGA).slice(0, 3); while ([[0, 1], [0, 2], [1, 2]].some(([a, b]) => Math.abs(l[a][2] - l[b][2]) < 2));
    const ciezkie = k.los() < .5, s = [...l].sort((a, b) => (ciezkie ? b[2] - a[2] : a[2] - b[2]));
    return { t: `Co jest ${ciezkie ? 'najcięższe' : 'najlżejsze'}?`, d: naz(s[0]), zle: s.slice(1).map(naz), obr: '⚖️', h: ciezkie ? 'Wyobraź sobie, że bierzesz każdą rzecz na ręce. Przy której najbardziej się zmęczysz?' : 'Wyobraź sobie, że kładziesz każdą rzecz na dłoni. Której prawie nie poczujesz?', po: `${wielka(s[0][0])} waży ${ciezkie ? 'najwięcej' : 'najmniej'}.`, wz: wzorce(l) };
  },
  'p-kierunki': (k) => {
    const l = k.miesz(RZECZY).slice(0, 3), i = k.L(0, 2), pion = !k.st || k.los() < .5, [a, b, c] = l;
    const t = i === 1 ? `Co jest pośrodku, między ${a[2]} a ${c[2]}?` : pion ? (i ? 'Co jest na samym dole?' : 'Co jest na samej górze?') : i ? 'Co jest po prawej stronie?' : 'Co jest po lewej stronie?';
    return { t, d: naz(l[i]), zle: l.filter((_, j) => j !== i).map(naz), wiersze: pion ? l.map((x) => ['duze', x[1]]) : [['duze', l.map((x) => x[1]).join('   ')]], h: i === 1 ? 'Szukaj obrazka, który ma sąsiada z dwóch stron.' : pion ? 'Góra jest bliżej sufitu, a dół bliżej podłogi.' : 'Czytamy zawsze od lewej do prawej.', po: `${i === 1 ? 'Pośrodku' : pion ? (i ? 'Na dole' : 'Na górze') : i ? 'Po prawej' : 'Po lewej'} jest ${l[i][0]}.`, wz: wzorce(l) };
  },

  'm-gloski': (k) => {
    const co = k.L(0, k.st ? 3 : 2), [slowo] = k.worek('m-gloski', DO_LITER.filter((x) => x[1] <= k.st));
    if (co === 0) { const w = [...slowo].length; return { t: 'Popatrz na słowo na tablicy. Ile ma liter?', w, wybor: ((p) => [p, p + 1, p + 2])(w - k.L(0, 2)), tab: slowo, h: 'Licz każdy znak osobno, także wtedy, gdy dwa znaki razem dają jeden dźwięk.', po: `To słowo ma ${slownie(w, 'k')} ${odmien(w, ['literę', 'litery', 'liter'])}.` }; }
    if (co === 1) { const w = ileGlosek(slowo), n = [...slowo].length; return { t: 'Powiedz słowo z tablicy na głos. Ile słyszysz głosek?', w, wybor: n !== w ? [w, n, k.L(0, 1) ? w - 1 : n + 1].sort((a, b) => a - b) : ((p) => [p, p + 1, p + 2])(w - k.L(0, 2)), tab: slowo, h: 'Głoski słyszymy, a litery widzimy. Pamiętaj, że na przykład es zet to jeden dźwięk.', po: `To ${slownie(w, 'k')} ${odmien(w, ['głoska', 'głoski', 'głosek'])}, ${n === w ? 'tyle samo co liter' : `a liter jest więcej: ${slownie(n, 'k')}`}.`, s: ['gloska-litera'] }; }
    if (co === 2) { const d = k.z1([...'aeiouyó']), zle = k.miesz([...'bcdfgklmnprstwz']).slice(0, 2); return { t: 'Która z tych liter oznacza samogłoskę?', d, zle, obr: '🔤', h: 'Samogłoskę da się długo śpiewać z szeroko otwartą buzią.', po: 'Samogłoski zapisujemy literami: a, ą, e, ę, i, o, ó, u, y.', s: ['samogloski'], wz: Object.fromEntries([d, ...zle].map((x) => [x, ['=' + ({ y: 'igrek', ó: 'kreskowane' }[x] || uprosc(x))]])) }; }
    let l; do l = k.miesz(SYLABOWE).slice(0, 3); while (new Set(l.map((x) => uprosc(x)[0])).size < 3);
    const s = [...l].sort((a, b) => a.localeCompare(b, 'pl')); return { t: 'Które z tych słów jest pierwsze w słowniku, czyli w kolejności alfabetycznej?', d: s[0], zle: s.slice(1), obr: '📚', h: 'Popatrz na pierwsze litery i powiedz alfabet od początku.', po: `Kolejność jest taka: ${s.join(', ')}.` };
  },
  'm-sylaby': (k) => { const slowo = k.worek('m-sylaby', SYLABOWE), l = sylaby(slowo), w = l.length; return { t: 'Ile sylab ma słowo na tablicy?', w, wybor: ((p) => [p, p + 1, p + 2])(Math.max(1, w - k.L(0, 2))), tab: slowo, h: 'W każdej sylabie jest jedna samogłoska. Policz samogłoski, ale uważaj na i, które tylko zmiękcza.', po: `${w === 1 ? 'Tylko jedna sylaba, bo jest jedna samogłoska.' : `To ${slownie(w, 'k')} ${odmien(w, ['sylaba', 'sylaby', 'sylab'])}, na przykład: ${l.join(', ')}.`}`, s: ['sylaba'] }; },
  'm-orto': (k) => { const [slowo, z] = k.worek('m-orto', Z_LUKA), i = slowo.indexOf(z), p = LITERY[z][0], inna = PARA[z], N = (x) => LITERY[x][0]; return { t: `Zapisz w myślach słowo: ${naUcho(slowo)}. Czego brakuje na tablicy?`, d: p, zle: [N(inna)], tab: slowo.slice(0, i) + ' _ ' + slowo.slice(i + z.length), wierszePo: [['duze', slowo]], h: '', po: dlaczegoTak(slowo, z)[0], raz: true, wz: { [p]: LITERY[z][1], [N(inna)]: LITERY[inna][1] }, s: ['lekcja-pisownia'] }; },
  'm-czesci': (k) => czesci(k, CZESCI, 'm-czesci'),
  'm-przeciwne': (k) => { const kl = k.z1(Object.keys(PRZECIWNE)), x = k.worek('m-przeciwne-' + kl, PRZECIWNE[kl]), [a, b] = k.los() < .5 ? x : [x[1], x[0]], inne = []; for (const y of k.miesz(PRZECIWNE[kl].filter((q) => q[2] !== x[2]))) if (inne.length < 2 && !inne.some((q) => q[2] === y[2])) inne.push(y); return { t: `Jakie słowo znaczy coś przeciwnego niż ${a}?`, d: b, zle: inne.map((y) => k.z1([y[0], y[1]])), obr: '↔️', h: `Wyobraź sobie coś zupełnie odwrotnego niż ${a}. Jak to nazwiesz?`, po: `Przeciwieństwo to ${b}.` }; },
  'm-wielka': (k) => { const [co, l, duza, po, s] = k.worek('m-wielka', NAZWY), slowo = k.z1(l), D = wielka(slowo), M = D[0].toLocaleLowerCase('pl') + D.slice(1); return { t: `W środku zdania stoi ${co}: ${naUcho(slowo)}. Jak ją zapiszesz?`.replace('Jak ją', /^(imię|zwykłe)/.test(co) ? 'Jak je' : 'Jak ją'), d: duza ? D : M, zle: [duza ? M : D], obr: '✍️', h: '', po, raz: true, kol: true, wz: { [D]: ['wielk', 'duza', 'duzej'], [M]: ['mala', 'malej'] }, s: s.filter((x) => x !== '-') }; },
  'm-ang': (k) => {
    const nr = k.z1(ANG[k.st]), zb = SLOWKA[nr], x = k.worek('m-ang-' + nr, zb), inne = k.miesz(zb.filter((y) => y !== x && y[1] !== x[1])).slice(0, 2), mow = (y) => `[[${y[1]}|${y[2]}]]`, l = [x, ...inne];
    if (k.los() < .5) return { t: `Co znaczy po polsku ${mow(x)}?`, d: x[0], zle: inne.map((y) => y[0]), obr: '🇬🇧', h: `Posłuchaj jeszcze raz: ${mow(x)}. To słowo z grupy: ${ZESTAWY[nr].pl.toLowerCase()}.`, po: `${wielka(x[0])} to po angielsku ${mow(x)}.`, tab: x[1] };
    return { t: `Jak powiesz po angielsku ${x[0]}?`, d: x[1], zle: inne.map((y) => y[1]), obr: '🇬🇧', h: `Przeczytaj na głos: ${k.miesz(l).map(mow).join(', ')}. Które z nich już znasz?`, po: `${wielka(x[0])} to po angielsku ${mow(x)}.`, wz: Object.fromEntries(l.map((y) => [y[1], [...new Set([nazwa(y[1]).join('+'), nazwa(y[2]).join('+')])]])) };
  },

  's-czesci': (k) => czesci(k, k.st ? CZESCI_DUZE : Object.fromEntries(Object.entries(CZESCI_DUZE).slice(0, 5)), 's-czesci'),
  's-orto': (k) => { const [d, zl, po] = k.worek('s-orto', PISOWNIA_DUZE); return { t: 'Jedna wersja jest dobra, a druga ma błąd. Która jest dobra?', d, zle: [zl], obr: '✍️', h: '', po, raz: true, kol: true, s: ['lekcja-pisownia'] }; },
  's-ang': (k) => { if (k.los() < .65) return zQuizu(k, 's-ang-zdania'); const x = k.worek('s-ang', POWIEDZONKA), inne = k.miesz(POWIEDZONKA.filter((y) => y !== x)).slice(0, 2); return { t: `Co po polsku znaczy powiedzonko [[${x.en}|${x.f}]]${/\?$/.test(x.en) ? '' : '?'}`, d: x.pl, zle: inne.map((y) => y.pl), obr: x.o, tab: x.en, h: x.dos.includes(x.pl.replace(/[?!.]/g, '')) ? `Posłuchaj jeszcze raz: [[${x.en}|${x.f}]]${/\?$/.test(x.en) ? '' : '.'}` : `Dosłownie to: ${x.dos}. A co to może znaczyć naprawdę?`, po: `[[${wielka(x.en)}|${x.f}]] to po naszemu: ${x.pl.replace(/[?!.]$/, '')}.` }; },
};
function czesci(k, CZ, id) {
  const cz = k.worek(id, Object.keys(CZ)), slowo = k.worek(`${id}-${cz}`, CZ[cz].l), inne = k.miesz(Object.keys(CZ).filter((x) => x !== cz)).slice(0, 2);
  if (k.los() < .5) return { t: 'Jaką częścią mowy jest słowo na tablicy?', d: cz, zle: inne, tab: slowo, h: k.miesz([cz, ...inne]).map((x) => CZ[x].p).join(' '), po: `To ${cz}. ${CZ[cz].p}`, s: CZESCI[cz] ? [cz] : [] };
  const zle = inne.map((x) => k.worek(`${id}-${x}`, CZ[x].l)); return { t: `Które z tych słów to ${cz}?`, d: slowo, zle, obr: '🔍', h: CZ[cz].p, po: `${CZ[cz].p} Dlatego to: ${slowo}.`, s: CZESCI[cz] ? [cz] : [] };
}
for (const id of Object.keys(QUIZY)) if (!UKLADA_SLOWA[id] && id !== 's-ang-zdania') UKLADA_SLOWA[id] = (k) => zQuizu(k, id);
