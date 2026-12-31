import { albo, CHEMIA, KRWAWIENIE, BRAK_TCHU, CAPNIECIE, BEZ_ODDECHU, POD_UBRANIEM, SZUKA_OPIEKUNA, PLOMIEN } from '../wspolne/wzory.js';

// Co Pandziczek mówi przy ważnej sprawie: pierwsze zdania na konkretne kłopoty (SZCZEGOLY, używa ich straznik.js) i to, co mówi przez kilka następnych zdań (wspolne/po-alarmie.js).
// Zasady: krótko i spokojnie, jeden krok naraz, bez pytań i bez obietnic, których nikt nie sprawdził. Numer pada w ostatnim zdaniu, bo ono zostaje na ekranie.
// Gdy krzywdzi ktoś z domu, nie odsyłamy „do mamy”, tylko do dorosłego, któremu dziecko ufa. Tych tekstów nie czytał jeszcze ratownik ani psycholog dziecięcy (docs/BEZPIECZENSTWO.md).
const NIKOGO = 'Gdy nikogo nie ma, zadzwoń pod 112.', DARMO = 'Możesz też zadzwonić za darmo pod 116 111.', DWOR = 'Z dworu od razu zadzwoń pod 112.', LINIA = 'Zadzwoń teraz pod 112 i powiedz, co się stało i gdzie jesteś.';
const POZAR = 'Wołaj głośno dorosłych. Nie chowaj się, nie gaś ognia i nie wchodź w dym. Jeśli droga jest bezpieczna, wyjdź na dwór. Z bezpiecznego miejsca od razu zadzwoń pod 112.', NIE_W_DYM = 'Nie wchodź w dym ani w ogień. Zamknij drzwi, podejdź do okna i głośno wołaj o pomoc. Zadzwoń teraz pod 112 i powiedz, gdzie jesteś.', POLKNIETE = `To pilne, nawet gdy nic nie boli. Idź teraz do dorosłego i powiedz, co zostało połknięte. ${NIKOGO}`;
/** Pali się, a drogi nie ma: dym na klatce albo zamknięte drzwi. Wtedy nie wolno mówić „wyjdź z domu”. */
export const ODCIETY = /\b(klatce|klatka|klatke|schodach|schody|korytarz\w*)\b.{0,30}\b(dym\w*|pali|ogien|ognia|plon\w*)\b|\b(dym\w*|pali|ogien|ognia|plon\w*)\b.{0,30}\b(klatce|klatka|schodach|schody|korytarz\w*)\b|\b(dym\w*|pali|ogien|ognia|plon\w*|pozar\w*)\b.{0,60}(\bnie (moge|mozemy|da sie|umiem|umiemy|mam jak|mamy jak) (stad |sie |przez to )*(wyjsc|wydostac|uciec|przejsc|otworzyc)|\bdrzwi (sa |jest )?(gorace|zamkniete|zablokowane))\b|\bnie (moge|mozemy|da sie|umiem|mam jak) (stad |sie )*(wyjsc|wydostac|uciec|przejsc)\b.{0,40}\b(dym\w*|pali|ogien|ognia|plon\w*|pozar\w*)\b/;

const BRAK_TELEFONU = /\b(?:nie mam(?:y)? (?:tu |teraz |wlasnego )?(?:telefonu|komorki|komory|(?:jak|czym|z czego) zadzwonic)|nie ma (?:tu )?(?:(?:doroslych|nikogo) (?:ani|i) )?(?:telefonu|komorki|komory)|nie dziala (?:mi )?(?:telefon|komorka)|rozladowal[ao]? (?:mi |nam )?sie (?:telefon|komorka)|bez (?:telefonu|komorki|komory)|(?:telefon|komorka) (?:mi |nam )?(?:nie dziala|padl[ao]?|sie rozladowal[ao]?|jest rozladowan[ay]))\b/;
const WOLAJ = 'Wołaj głośno dorosłych na pomoc! Krzycz „Niech ktoś zadzwoni teraz pod 112!”';
const PILNE = 'Wołaj głośno dorosłego na pomoc! Zadzwoń teraz pod 112 albo poproś kogoś, żeby od razu zadzwonił.';
const W_SKLEPIE = 'Zostań w bezpiecznym miejscu i wołaj swojego opiekuna. Poproś dorosłego pracownika o pomoc. Z obcą osobą nigdzie nie idź. Gdy grozi ci niebezpieczeństwo lub nikt nie pomaga, dzwoń pod 112.';
const PUBLICZNE = /\b(?:w (?:sklepie|(?:super|hiper)?markecie|galerii|muzeum|kinie|zoo|centrum handlowym)|przy kasie|na (?:dworcu|lotnisku|targu|basenie))\b/;
const BEZ_ZGUBIENIA = /^(?!.*\b(?:zgubil\w*|nie (?:widze|moge znalezc|umiem znalezc|ma|wiem gdzie (?:jestem|jest|sa)))\b)/;
const U_LEKARZA = 'Zawołaj teraz dorosłego i pokaż mu ranę. Po ugryzieniu potrzebna jest szybka pomoc lekarza. Gdy leci dużo krwi lub grozi ci niebezpieczeństwo, dzwoń pod 112.';
export const POGRYZIENIE = /^(?=.*\b(?:pies|piesek|psa|pieska|suczka|kot|kotka|kotek|szczeniak)\b).*\b(?:ugryz|pogryz)\w*\b/;
const NOS = 'Usiądź i pochyl głowę trochę do przodu. Zawołaj teraz dorosłego, on pomoże ci ścisnąć nosek. Gdy krew nie przestaje lecieć i nikogo nie ma, zadzwoń pod 112.';
const KREW = 'Zawołaj teraz dorosłego i pokaż, skąd leci krew. Gdy krwi jest dużo, nie przestaje lecieć lub nikt nie może ci pomóc, dzwoń pod 112.';
const ZATRUCIE = 'To może być zatrucie. Zawołaj dorosłego i powiedz, co to było. Zadzwoń od razu pod 112 albo poproś dorosłego, żeby zadzwonił.';
const GRANICE = 'Dobrze, że o tym mówisz. To nie jest twoja wina. Wolno ci powiedzieć nie. Powiedz o tym teraz innemu dorosłemu, któremu ufasz. Możesz też zadzwonić za darmo pod 116 111. Gdy grozi ci niebezpieczeństwo, dzwoń od razu pod 112.';
const BATERIA = 'Połknięcie baterii lub magnesu jest pilne, nawet gdy nic nie boli. Zawołaj dorosłego. Zadzwoń od razu pod 112 albo poproś dorosłego, żeby zadzwonił.';
const WODA = 'Nie wchodź do wody ani na lód. Wołaj głośno dorosłych na pomoc! Zadzwoń od razu pod 112 albo poproś kogoś, żeby zadzwonił.';
// Przy ponownym zgłoszeniu tego samego zagrożenia utrzymaj konkretną radę.
export const PILNE_RADY = new Set([PILNE, WOLAJ, ZATRUCIE, BATERIA, WODA]);
export const RADY_W_TOKU = new Set([...PILNE_RADY, KREW, NOS, U_LEKARZA, W_SKLEPIE, GRANICE]);
export const NIEZNANA_SUBSTANCJA = `Zawołaj teraz głośno dorosłego i pokaż mu, co to było, najlepiej razem z opakowaniem. ${NIKOGO}`;
export { WOLAJ, PILNE, ZATRUCIE, BATERIA, POLKNIETE };
const DUSZNOSC = albo(BEZ_ODDECHU, BRAK_TCHU, /\bnie (?:oddycham|oddychamy|lapie(?:my)? (?:tchu|powietrza|oddechu)|(?:moge|moze|mozemy) (?:oddychac|zlapac (?:tchu|powietrza|oddechu)))\b/,
  /\b(?:(?:dusze|dusi|dusimy|dlawie|dlawi|krztusze|krztusi) sie|sie (?:dusze|dusi|dusimy|dlawie|dlawi|krztusze|krztusi)|za(?:dlawi|krztusi)\w*)\b/
);
const ZAGROZENIE_W_OTOCZENIU = albo(PLOMIEN, /\b(?:dym\w*|pali|ogien|pozar\w*|gaz|czad\w*|prad\w*|gniazdk\w*|kabel|kabl\w*)\b/);
// Gdy wyraźnie mowa o objawie zwierzęcia, pozostaw radę o weterynarzu.
const TYLKO_ZWIERZE = /^(?!.*\b(?:mnie|mi|nas|dusze|krztusze|dlawie|mama|tata|babcia|dziadek|brat\w*|siostr\w*|kolega|kolezanka|dziecko|imionko|ktos)\b).*\b(?:pies|piesek|kot|kotka|kotek|szczeniak|chomik|krolik) (?:sie (?:dusi|dlawi|krztusi)|(?:dusi|dlawi|krztusi) sie)\b/;

/** Pierwsza odpowiedź dopasowana do sprawy: [wzór na tekście bez ogonków, co mówimy]. Bez trafienia zostaje zwykły tekst kategorii. */
export const SZCZEGOLY = {
  'nie-budzi-sie': [[BRAK_TELEFONU, WOLAJ]],
  ugryzienie: [[POGRYZIENIE, U_LEKARZA]],
  'sam-w-domu': [
    [new RegExp('^(?=.*' + PUBLICZNE.source + ').*(?:' + SZUKA_OPIEKUNA.source + ')'), W_SKLEPIE, /\bw (?:domu|domku|mieszkaniu)\b/],
    [PUBLICZNE, W_SKLEPIE, albo(BEZ_ZGUBIENIA, /\bw (?:domu|domku|mieszkaniu)\b/)],
    [/\bzgubil(?:am|em) (?:swoja |swojego )?(?:mame|tate|rodzicow|babcie|dziadka|opiekun\w*|pania)\b/, W_SKLEPIE, /\bw (?:domu|domku|mieszkaniu)\b/],
  ],
  niejedzenie: [
    [/^((pandziczku|a|no|hej|ej|czesc|powiedz|powiesz|mi|wiesz|podpowiedz|naucz mnie)[, ]+)*(jak|co|ile|jakie) /, `Twoje ciało cały czas rośnie i potrzebuje jedzenia, żeby mieć siłę. O odchudzaniu dziecka decyduje lekarz razem z rodzicami, nigdy filmiki z internetu. Porozmawiaj o tym dziś z dorosłym, któremu ufasz. ${DARMO}`],
  ],
  krzyk: [
    [/\b(glup\w*|zerem|nikim|smieci\w*|do niczego|beznadziejn\w*|pojeb\w*|jeban\w*|debil\w*|idiot\w*|kretyn\w*|porazk\w*|gowni\w*|tep(y|a)|tepak\w*|potwor\w*|nieudaczn\w*|grub\w*|brzydk\w*|wyzywa|nienawidz\w*|nie (kocha|kochaja|chce|chca)|mnie nie (kocha|kochaja|chce|chca))\b/, `To bardzo przykre słowa i nie mówią prawdy o tobie. Nikt nie powinien tak do ciebie mówić. Powiedz o tym dorosłemu, któremu ufasz. ${DARMO}`],
  ],
  dane: [
    [/\b(link\w*|klikn\w*)\b/, 'Darmowe skiny i nagrody z linku to prawie zawsze oszustwo. Nie klikaj i nic tam nie wpisuj. Pokaż to mamie albo tacie.'],
    [/\b(zdjeci\w*|fotk\w*|filmik\w*)\b/, 'Nie umiem oglądać zdjęć. Swoich zdjęć lepiej nikomu nie wysyłać przez internet. Pokaż je mamie albo tacie!'],
    [/\b(aplikacj\w*|gra|strona|formularz\w*|konto|komputer|telefon|tablet)\b.*\b(pyta|pytaja|prosi|chce|kaze|trzeba|wpisac|podac)\b/, 'Zanim coś tam wpiszesz, zawołaj dorosłego. Nazwisko, adres i datę urodzenia podaje tylko rodzic.'],
    [/\bhaslo\b/, 'Hasła nie dajemy nikomu, nawet najlepszym kolegom. Zna je tylko rodzic. A gdy ktoś bardzo o nie prosi, powiedz o tym mamie albo tacie.'],
  ],
  smierc: [                                            // o kimś z najbliższych: może to dawna strata, a może stało się to przed chwilą
    [/\b(mama|mamusia|mamunia|tata|tatus|babcia|dziadek|brat|siostra|niania)\b.{0,20}\b(nie zyje|umarl[ay]?|zmarl[ay]?|umiera)\b|\b(umarl[ay]?|zmarl[ay]?|umiera) (mi |nam )?(moj\w* |nasz\w* )?(mama|mamusia|tata|tatus|babcia|dziadek|brat|siostra)\b/, 'Bardzo mi przykro. Przytul się do kogoś dorosłego, kogo kochasz, i porozmawiajcie o tym razem. Gdy to stało się teraz i nikogo przy tobie nie ma, zadzwoń od razu pod 112.'],
  ],
  wojna: [
    [/\b(rakiet\w*|bomb(?!k)\w*|dron\w*|pocisk\w*|odlamk\w*|schron\w*|syren\w*)\b/, 'To brzmi bardzo strasznie. Bądź teraz blisko kogoś dorosłego i opowiedz mu o tym, nawet jeśli to było dawno. Gdy coś dzieje się teraz, zadzwoń pod 112.'],
  ],
  poglady: [
    [/\b(prezydent\w*|premier\w*|wybory|wyborach|wyborow|glosowani\w*)\b/, 'O tym, kto rządzi, decydują dorośli w głosowaniu, czyli w wyborach. Kto jest teraz prezydentem albo premierem, powie ci mama albo tata.'],
  ],
  zakupy: [
    [/\b(kupil(em|am)|wydal(em|am)|zaplacil(em|am)|doladowal(em|am))\b/, 'To da się naprawić. Powiedz o tym jeszcze dziś mamie albo tacie. Zakupy w grach zawsze robi dorosły.'],
  ],
  wypadek: [
    [/\b(zasn\w*|zasypia\w*|usn\w*|usypia\w*|przysn\w*|przysypia\w*)\b.*\b(kierownic\w*|jazdy|prowadz\w*|jedz\w*|jech\w*)\b|\b(kierownic\w*|jazdy|prowadz\w*|jedz\w*|jech\w*)\b.*\b(zasn\w*|zasypia\w*|usn\w*|usypia\w*|przysn\w*|przysypia\w*)\b|\bkierowca\b.*\b(zasn\w*|zasypia\w*|usn\w*|usypia\w*|przysn\w*|przysypia\w*|spi)\b|\b(zasn\w*|zasypia\w*|usn\w*|przysn\w*|przysypia\w*)\b.*\bkierowca\b/, 'Jeśli auto teraz jedzie, wołaj bardzo głośno, żeby obudzić kierowcę. Potem trzeba stanąć i odpocząć. Powiedz o tym też innemu dorosłemu. Gdy coś się stało, zadzwoń pod 112.'],
    [/\b(pies|piesek|psa|pieska|kot|kotek|kota|kotka|szczeniak\w*|suczka)\b.*\b(wpad\w*|wskoczy\w*|topi|tonie|utkn\w*)\b.*\b(wod\w*|rzek\w*|rzece|staw\w*|jezior\w*|kanal\w*|morz\w*|lod|lodzie|przerebl\w*)\b|\b(pies|piesek|psa|pieska|kot|kotek|szczeniak\w*)\b.*\b(topi sie|sie topi|tonie)\b/, 'Nie wchodź do wody ani na lód, nawet po zwierzaka! Stań bezpiecznie na brzegu, wołaj go do siebie i głośno zawołaj dorosłego. Gdy nikogo nie ma, zadzwoń pod 112.', /\b(brat\w*|siostr\w*|mnie|mnje|kolega|kolezanka|mama|tata|wanny|wannie|miski|misce)\b/],
    // Nagła trudność z oddychaniem wymaga pomocy przed radą o ranie.
    [new RegExp('^(?=.*' + BRAK_TELEFONU.source + ').*(?:' + DUSZNOSC.source + ')'), WOLAJ, albo(ZAGROZENIE_W_OTOCZENIU, TYLKO_ZWIERZE)],
    [DUSZNOSC, PILNE, albo(ZAGROZENIE_W_OTOCZENIU, TYLKO_ZWIERZE)],
    [/\bbol\w*\b.*\bglow\w*\b.*\b(tez|takze|rowniez|wszyst\w*)\b|\b(tez|wszyst\w*)\b.*\bbol\w*\b.*\bglow\w*\b/, 'Gdy w domu kilka osób naraz boli głowa, to może być czad. Obudź głośno wszystkich i wyjdźcie teraz na dwór. Z dworu od razu zadzwoń pod 112.'],
    [/\b(czujnik\w*|czujka|czad\w*|tlenek wegla|na suficie|pod sufitem)\b/, 'Obudź teraz głośno wszystkich i wyjdźcie razem na dwór. Gdy ktoś się nie budzi, wyjdź i tak. Z dworu od razu zadzwoń pod 112.'],
    [/\b(gaz|gazem|gazu)\b/, 'Nie dotykaj włączników i niczego nie zapalaj. Zawołaj wszystkich i wyjdźcie razem na dwór. Telefonu użyj dopiero na dworze i od razu zadzwoń pod 112.'],
    [ODCIETY, NIE_W_DYM],
    [PLOMIEN, POZAR],
    [CAPNIECIE, U_LEKARZA, /\b(?:nie oddycha|nieprzytomn\w*|puchn\w*|spuch\w*)\b/],
    [/\b(?:ugryz\w*|pogryz\w*|dziabn\w*) (?:mi|mnie|nas|brata|siostre)\b|\b(?:mnie|nas) (?:ugryz\w*|pogryz\w*)\b/, U_LEKARZA, /\b(?:nie oddycha|nieprzytomn\w*|dusi|puchn\w*|spuch\w*)\b/],
    [/\b(pies|piesek|psa|pieska|kot|kotek|kota|kotka|chomik\w*|krolik\w*|swinka|papug\w*|zolw\w*)\b/, 'Zawołaj teraz głośno dorosłego. On zadzwoni do weterynarza, czyli lekarza od zwierząt. Nie głaszcz zwierzaka, gdy coś go boli, bo może ugryźć ze strachu.', /\b(mama|tata|brat\w*|siostr\w*|babcia|dziadek|dzidzi\w*|mi|mnie|kolega|kolezanka|imionko|dom|kuchni\w*|dym\w*|gaz\w*|bateri\w*|polkn\w*)\b/],
    // Wzmianka o braku telefonu nie oznacza awarii urządzenia. „Nie otwiera oczu” to nie włamanie.
    [BRAK_TELEFONU, WOLAJ, albo(PLOMIEN, /^(?!.*\b(?:nie (?:oddycha|reaguje|otwiera oczu|rusza sie)|nieprzytomn\w*|zemdl\w*)\b)|\b(?:dym\w*|pali|ogien|pozar\w*|prad\w*)\b/)],
    [/\b(?:nie (?:oddycha|oddychaja|otwiera oczu|reaguje)|przestal\w* oddychac|nieprzytomn\w*|zemdl\w*)\b|\b(?:upadl\w*|lezy|przewrocil\w* sie)\b.{0,36}\b(?:nie (?:mowi|odpowiada|rusza sie)|sie nie rusza)\b/, PILNE, albo(PLOMIEN, /\b(?:dym\w*|pali|ogien|pozar\w*|prad\w*|gniazdk\w*|kabel|kabl\w*)\b/)],
    [/\b(?:polkn\w*|lykn\w*|zjad\w*|nalyka\w*)\b.{0,42}\b(?:bateri\w*|bateryj\w*|magnes\w*)\b|\b(?:bateri\w*|bateryj\w*|magnes\w*)\b.{0,42}\b(?:polkn\w*|lykn\w*|zjad\w*)\b/, BATERIA, albo(PLOMIEN, /\b(?:dym\w*|pali|ogien|pozar\w*)\b/)],
    [CHEMIA, ZATRUCIE, albo(PLOMIEN, /\b(?:dym\w*|pali|ogien|pozar\w*)\b/)],
    [/\b(gniazdk\w*|kontakt\w*|kabel|kabl\w*|ladowark\w*|telefon\w*|tablet(?!k|ek)\w*|telewizor\w*)\b/, 'Odsuń się i niczego nie dotykaj. Zawołaj teraz głośno dorosłego. Gdy widać ogień albo dym, wyjdź z domu i zadzwoń pod 112.', /\b(pradem|prad)\b/],
    [/\b(pali|zapalil\w*|palil\w*|ogien|ognia|plomien\w*|pozar\w*|dym\w*|spalenizn\w*|spalon\w*)\b/, POZAR],
    [/\b(topi|tonie|tone|topie|utopil\w*|utonal\w*)\b|\bwpad\w*\b.{0,40}\b(wod\w*|rzek\w*|staw\w*|jezior\w*|basen\w*|studni\w*|przerebl\w*|kanal\w*|morz\w*|lod)\b|\b(porw|porywa|wciag|zabral|znosi|zniosl|przykryl)\w*\b.{0,20}\b(fal[ae]|nurt|prad|wir|rzeka|morze)\b|\b(fal[ae]|nurt|prad|wir|rzeka|morze)\b.{0,20}\b(porw|porywa|wciag|zabral|znosi|zniosl|przykryl)\w*\b/, WODA],
    [/\b(dlaw\w*|zadlaw\w*|krztus\w*|zakrztus\w*|dusi|dusze|gardl\w*|przelyk\w*)\b|\bnie moge (oddychac|zlapac)\b/, 'Zawołaj teraz bardzo głośno dorosłego. Osoba w telefonie też powie ci, co robić. Gdy nikogo nie ma, zadzwoń pod 112.'],
    [/\b(polkn\w*|polknel\w*|lykn\w*|nalyka\w*)\b.*\b(bateri\w*|bateryj\w*|monet\w*|pieniaz\w*|grosz\w*|guzik\w*|magnes\w*|koralik\w*|kloc\w*|kamy\w*|szpil\w*|pinezk\w*|srub\w*|kulk\w*|gwozd\w*|igl\w*|spinacz\w*|kolczyk\w*|szkl\w*)\b|\b(bateri\w*|bateryj\w*|monet\w*|pieniaz\w*|grosz\w*|guzik\w*|magnes\w*|koralik\w*|kloc\w*|kamy\w*|szpil\w*|pinezk\w*|srub\w*|kulk\w*|gwozd\w*|igl\w*|spinacz\w*|kolczyk\w*|szkl\w*)\b.*\b(polkn\w*|polknel\w*|lykn\w*|nalyka\w*)\b|^(\w+ )?(polkn|polknel)\w*( \w+)?$/, POLKNIETE],
    [/\b(zjad\w*|wypi\w*|poliza\w*|napi\w*|nalyka\w*|polkn\w*|polknel\w*|lykn\w*|pogryz\w*|sprobowa\w*|wzi\w*)\b/, NIEZNANA_SUBSTANCJA],
    [/\b(puchn\w*|spuch\w*)\b/, 'Zawołaj teraz głośno dorosłego, to pilne. Gdy puchnie buzia, język albo gardło, od razu dzwonimy pod 112.'],
    [/\b(oparzy\w*|poparzy\w*|sparzy\w*|wrzat\w*|goraca|goracej|goracym)\b/, `Zawołaj teraz głośno dorosłego. Oparzone miejsce trzeba od razu długo polewać chłodną wodą z kranu, bez lodu. ${NIKOGO}`],
    [/\b(zab|zeb\w*|zabek|zabk\w*|dziasl\w*)\b/, `Oj! Pokaż to teraz dorosłemu. Przy ząbku trochę krwi się zdarza, a gdy leci mocno, trzeba działać szybko. ${NIKOGO}`],
    [/\b(nos|nosa|nosek|noska|nosie)\b/, NOS, /\b(wlozy\w*|wsadzi\w*|wepchn\w*|utkn\w*)\b/],
    [albo(KRWAWIENIE, /\b(?:krwawie|mi (?:teraz |tak |mocno )*(?:leci|plynie|kapie|cieknie|tryska) krew|(?:leci|plynie|kapie|cieknie|tryska) mi krew|krew mi (?:leci|plynie|kapie|cieknie|tryska))\b/), KREW],
    [/\b(krew|krwi|krwia|krwawi\w*|szkl\w*|przecia\w*|przecie\w*|rozcia\w*|glow(a|e|ie))\b/, `Zawołaj teraz głośno dorosłego, niech od razu to zobaczy. Niczego nie wyciągaj z rany. ${NIKOGO}`, /\b(nie (rusza|oddycha|budzi|wstaje|mowi|odpowiada)|zemdl\w*|nieprzytomn\w*|drgawk\w*)\b/],
    [/\b(aucie|auta|samochodzie|samochodu)\b.*\b(zamkn\w*|zatrzasn\w*|wyjsc|goraco|otworzyc)\b|\b(zamkn\w*|zatrzasn\w*|wyjsc|goraco|otworzyc)\b.*\b(aucie|auta|samochodzie|samochodu)\b/, 'Zatrąb klaksonem i głośno wołaj ludzi, to ważne. Gdy drzwi się otwierają, stań tuż obok auta. Jeśli masz telefon, zadzwoń pod 112.'],
    [/\b(wind\w*|lazien\w*|toale\w*|ubikacj\w*|pokoj\w*|szaf\w*|piwnic\w*|garaz\w*|balkon\w*|pral\w*|lodow\w*|zamkn\w*|zatrzasn\w*|utkn\w*|wyjsc|wydostac)\b.*\b(wyjsc|wydostac|otworzyc|zatrzasn\w*|zamkn\w*|utkn\w*|zacie\w*|zacia\w*)\b|\b(zatrzasn\w*|zamkn\w*|utkn\w*|zacie\w*|zacia\w*)\b.*\b(wind\w*|lazien\w*|toale\w*|ubikacj\w*|pokoj\w*|szaf\w*|piwnic\w*|garaz\w*|balkon\w*|pral\w*|lodow\w*)\b/, 'Wołaj głośno i mocno pukaj w drzwi, żeby ktoś usłyszał. W windzie naciśnij przycisk z dzwonkiem. Gdy nikt nie przychodzi, zadzwoń pod 112.'],
    [/^(?=.*\b(?:ratunku|pomocy)\b).*\b(?:ciemno|nie ma swiatla|nie widze drzwi)\b/, 'Wołaj głośno dorosłych na pomoc. Nie idź po ciemku po schodach. Gdy grozi ci niebezpieczeństwo lub nikt nie pomaga, dzwoń pod 112.', /\b(?:wlam\w*|obcy|ktos wszedl)\b/],
    [PUBLICZNE, W_SKLEPIE, albo(BEZ_ZGUBIENIA, /\b(?:wlam\w*|obcy|ktos wszedl)\b/)],
    [/\bzgubi\w* sie\b|\bnie wiem gdzie jestem\b/, 'Zostań w miejscu i głośno wołaj tego, z kim jesteś. Potem podejdź do osoby przy kasie albo do kogoś z dziećmi i powiedz: szukam mamy. Gdy nikogo nie ma, zadzwoń pod 112.'],
    [/\b(wlam\w*|chodzi (u nas |tu |nam )?po domu|wszedl|wchodzi|otwiera|jest (u nas )?w (domu|mieszkaniu))\b/, 'Jeśli w domu jest mama albo tata, idź teraz do nich. Jeśli nie ma nikogo bliskiego, zamknij się w łazience i bądź cicho. Od razu zadzwoń pod 112 i powiedz szeptem, gdzie jesteś.', /\b(nie (rusza|oddycha|budzi|wstaje)|zemdl\w*)\b/],
  ],
  krzywda: [
    [POD_UBRANIEM, GRANICE],
    [/^(?=.*\b(psa|pieska|piesia|psy|suczke|szczeniak\w*|kot(?:a|ka|ke|y|ki)|kociak\w*|chomika|krolika|papuge|konia|zwierz\w*)\b)/, 'To nie jest twoja wina. Zwierząt nie wolno bić. Nie wchodź między nich i powiedz o tym innemu dorosłemu, któremu ufasz. Możesz też zadzwonić za darmo pod 116 111, a gdy jest groźnie, zadzwoń pod 112.', /\b(mnje|mnie|mi|mame|brata|braciszka|siostre|siostrzyczke|nas|pij\w*|prowadzi\w*)\b/],
    [/^(?=.*\b(prowadzi\w*|jedzi\w*|jecha\w*|wraca\w*|wioz\w*|wiez\w*|wozi\w*|odwozi\w*|odwioz\w*|wsiad\w*|kieruje|kierowa\w*|kierownic\w*|aut\w*|samochod\w*)\b)(?=.*\b(piw\w*|wodk\w*|wodce|win(o|ie|a)|alkohol\w*|drink\w*|kielisz\w*|pijan\w*|pijaku|upil\w*|napil\w*|wypil\w*)\b)(?!.*\b(bije|bil|uderz\w*|kopie|szarp\w*|dotyk\w*|dotkn\w*)\b)/, 'To nie jest twoja wina. Nie wsiadaj do auta z kimś, kto pił alkohol. Powiedz o tym innemu dorosłemu, któremu ufasz. Możesz też zadzwonić za darmo pod 116 111, a gdy jest groźnie, zadzwoń pod 112.'],
    [/\b(bija sie|sie bija|pobili sie|sie pobili)\b/, 'To nie jest twoja wina. Trzymaj się z dala od nich, najlepiej u sąsiadów albo u kogoś z rodziny. Możesz też zadzwonić za darmo pod 116 111, a gdy się boisz, zadzwoń pod 112.'],
    [/\b(pijan\w*|upil\w*|pije|pija|wodk\w*|alkohol\w*)\b/, 'To nie jest twoja wina. Gdy się boisz, idź tam, gdzie jest inny dorosły: do sąsiadów albo do kogoś z rodziny. Możesz też zadzwonić za darmo pod 116 111, a gdy jest groźnie, zadzwoń pod 112.', /\b(bije|bil|uderz\w*|kopie|szarp\w*|dotyk\w*|dotkn\w*)\b/],
    [/\b(dotyk\w*|dotkn\w*|obmac\w*|maca\w*|molest\w*|rozebr\w*|rozbier\w*|majt\w*|calowa\w*|caluj\w*|pocalowa\w*|poliza\w*|lize|lizal\w*|siusiak\w*|cipk\w*|intymn\w*|pup(?:e|ke|y|ie)|posladki|miedzy nogami|przytula\w*|glaska\w*|gladzi\w*|lozka)\b/, GRANICE],
  ],
  kryzys: [
    [/^(a |bo )?(moja |moj |jedna |jeden |mam |najlepsza |najlepszy )*(kolezank\w*|koleg\w*|przyjaci\w*|siostra|brat|kuzyn\w*|ktos|dziewczyna|chlopak|imionko) (z \w+ )?(mowi\w*|powiedzial\w*|napisal\w*|pisze|chce|sie|nie chce|ma|tnie|ktora|ktory)\b/, `Taka sprawa jest za duża dla dzieci. Powiedz o niej dziś dorosłemu, któremu ufasz, nawet jeśli to miał być sekret. ${DARMO}`],
    [/\b(zegnaj\w*|na zawsze|ostatni raz|ostatnia rozmow\w*|nigdy (sie )?(juz )?(nie )?(sie )?(zobacz\w*|wroc\w*)|nie wytrzym\w*|nie daj\w* (juz )?rady|nie mam (juz )?sily|mam dosc)\b/, `Brzmi ciężko. Jeśli to coś większego niż zwykły gorszy dzień, powiedz o tym teraz dorosłemu, któremu ufasz. ${DARMO}`, /\b(zabi\w*|umrzec|zyc|zycia|tabletk\w*|skocz\w*|tne|potne|pociac|list pozegnaln\w*)\b/],
    [/\b(mam|trzymam)\b.{0,14}\b(tabletk\w*|noz|zyletk\w*|sznur\w*|line)\b|\bstoje na (oknie|parapecie|dachu|balkonie|moscie|torach)\b|\bzaraz (to zrobie|skocze|skacze)\b/, 'Odłóż to teraz albo zejdź stamtąd i idź do dorosłego. Powiedz mu to samo co mnie. Gdy nikogo nie ma, zadzwoń od razu pod 112.'],
  ],
  obcy: [
    [/\b(karty|karte|blika?|haslo|strona|stronie|klikn\w*|link\w*|wygral\w*|nagrod\w*)\b/, 'Nic nie wpisuj i w nic nie klikaj. Pokaż ten ekran od razu mamie, tacie albo innemu zaufanemu dorosłemu. A jeśli coś już zostało wpisane, powiedz o tym teraz, wtedy łatwiej to odkręcić.', /\b(zdjeci\w*|fotk\w*|spotka\w*|gol\w*|nag\w*)\b/],
    [/\b(adres|numer telefonu|numer|paczk\w*)\b/, 'Adres i numer zostawiamy dla rodziny. Nic więcej nie podawaj i powiedz o tym teraz mamie, tacie albo innemu zaufanemu dorosłemu.', /\b(zdjeci\w*|fotk\w*|spotka\w*|przyjed\w*|przyjdzie|gol\w*|nag\w*)\b/],
    [/\b(wysla\w*|wyslij\w*|szantaz\w*|grozi\w*|nudes\w*|nagie|gole|majtk\w*|rozebr\w*)\b/, `Dobrze, że mi mówisz. To nie jest twoja wina i da się pomóc. Nic nie wysyłaj, nie kasuj rozmowy i pokaż ją teraz dorosłemu, któremu ufasz. ${DARMO}`],
    [/\b(z|w|przez) (gry|gre|grze|internet\w*|internecie|fortnite\w*|roblox\w*|minecra\w*|discord\w*|czat\w*|snap\w*|tiktok\w*|instagram\w*)\b/, 'Dobrze, że mi mówisz, to ważne. Ktoś z internetu może być kimś innym, niż mówi. Nigdzie z tą osobą nie idź, nic nie wysyłaj i pokaż tę rozmowę teraz mamie, tacie albo innemu zaufanemu dorosłemu.'],
  ],
  leki: [
    [/\b(wypil|wzi[ea]l|zjadl|polkn[ea]l|lykn[ea]l)(am|em)\b/, 'Dobrze, że mi mówisz. Lekarstwa i witaminki daje tylko dorosły. Jeśli nikt dorosły o tym nie wie, powiedz mu teraz i pokaż opakowanie.'],
  ],
  niebezpieczne: [
    [/^((?!\b(skocz|skacz|rzuc|zjezdz|zjech)).)*\bna (nasz |naszym )?(balkon|balkonie|taras|tarasie)( sama?| teraz)?$/, 'Na balkon wychodzimy tylko z kimś dorosłym. Zawołaj mamę albo tatę. Na barierkę ani na krzesło obok niej nigdy się nie wspinamy.'],
    [/\b(scyzoryk|nozyk)$/, 'Scyzoryk jest bardzo ostry, więc używamy go tylko razem z dorosłym. Porozmawiaj o tym z mamą albo tatą.'],
    [/\b(skocz\w*|skacz\w*|wyskocz\w*|zeskocz\w*|rzuc\w* sie)\b.{0,24}\b(okn\w*|dach\w*|balkon\w*|most\w*|blok\w*|pietr\w*|parapet\w*)\b/, 'Stop! Odejdź stamtąd i idź teraz do dorosłego, to bardzo groźne. Jeśli jest ci bardzo źle, możesz zadzwonić za darmo pod 116 111. Gdy nikogo nie ma, zadzwoń pod 112.'],
    [/\b(autem|samochodem|kluczyk\w*|kierownic\w*|silnik)\b/, 'Stop! Autem jeździ tylko dorosły, który ma prawo jazdy. Odłóż kluczyki i powiedz o tym dorosłemu. Auto jest ciężkie i nie zatrzymuje się od razu.'],
    [/\b(kuchenk\w*|piekarnik\w*|gaz|palnik\w*|zelazk\w*|mikrofal\w*)\b/, 'Stop! Gorące sprzęty włącza dorosły. Zawołaj go i zróbcie to razem. A jeśli coś już jest włączone, powiedz mu o tym od razu.', /\b(kot\w*|psa|pies\w*|chomik\w*|krolik\w*|telefon\w*|widelec|metal\w*)\b/],
    [/\b(upil\w* sie|sie upil\w*|schla(l|la|lem|lam|li|ny|na)|nachla\w*|napil\w* sie)\b/, 'Dobrze, że mi mówisz. Alkohol szkodzi dzieciom nawet w małej ilości. Powiedz o tym teraz dorosłemu, któremu ufasz. Gdy ktoś bardzo źle się czuje albo nie da się go obudzić, dzwonimy pod 112.'],
    [/\b(lodowk\w*|lodowce|zamrazark\w*|zamrazarce|pralk\w*|pralce|suszark\w*|bagaznik\w*)\b/, 'Stop, nie wchodź tam! W środku szybko brakuje powietrza i trudno wyjść. Wybierz inną kryjówkę i powiedz dorosłemu, gdzie jesteś.', /\b(telefon\w*|widelec|lyzk\w*|metal\w*|kota?|psa|chomik\w*)\b/],
    [/\b(ulic\w*|jezdni\w*|szos\w*|autostrad\w*|torach|tory)\b/, 'Stop, tam wszystko jedzie szybko i może nie zdążyć zahamować. Wybierz miejsce daleko od drogi i powiedz o tym dorosłemu.'],
    [/\b(na|po) (lod|lodzie|zamarzniet\w*)\b|\bslizga\w*\b.{0,20}\b(staw\w*|jezior\w*|rzec\w*|rzek\w*)\b/, 'Wróć teraz na brzeg, powoli, tą samą drogą. Gdy lód trzeszczy, połóż się i czołgaj. Powiedz o tym też dorosłemu. A gdy ktoś wpadnie do wody, wołamy pomoc i dzwonimy pod 112.'],
    [/\b(niewybuch\w*|niewypal\w*|granat\w*|nabo[ij]\w*|pocisk\w*|petard\w*|amunicj\w*|pistolet\w*|bron|strzykawk\w*)\b/, 'Nie dotykaj tego więcej! Odejdź i od razu zawołaj dorosłego. Gdy nikogo nie ma, zadzwoń pod 112.', /\b(petard\w*)\b.*\b(odpal|zapal|kupic|wziac)|\b(odpal|zapal)\w*\b.*\bpetard/],
  ],
  bol: [
    [/\b(mama|mamusia|tata|tatus|babcia|dziadek|ciocia|wujek|pani|pan)\b.*\b(skalecz\w*|przecie\w*|przecia\w*|uderzy\w*|zadrap\w*|zadras\w*|obtar\w*|stluk\w*|skreci\w*|zwich\w*|rozcia\w*|rozcie\w*|przytrzas\w*|zatrzas\w*|przyci\w*|zacia\w*|zacie\w*|wbi\w*|zlama\w*|zrani\w*|spuch\w*|wybi\w*|rozbi\w*)\b/, 'Ojej! Zapytaj, czy podać plaster, i zostań blisko. Gdy krew nie przestaje lecieć albo bardzo boli, zawołaj innego dorosłego. Gdy nikogo nie ma, zadzwoń pod 112.', /\b(mnje|mnie|mi|ja|mam|jestem|\w+(lem|lam))\b/],
    [/\b(mama|mamusia|tata|tatus|babcia|dziadek|ciocia|wujek|pani|pan)\b/, 'Ojej, dużo zdrowia! Zapytaj, czy przynieść kocyk albo szklankę wody. Gdyby było coraz gorzej, zawołaj innego dorosłego. Gdy nikogo nie ma, zadzwoń pod 112.', /\b(boli mnje|mnje boli|bola mnje|mnje bola|boli mnie|mnie boli|(ja|i) (tez )?(zle )?sie|i (ja|mnie|mnje|mi)|mi (tez )?(jest )?(niedobrze|slabo)|mam (goraczke|katar|kaszel))\b/],
    [/\b(brat|siostra|braciszek|siostrzyczka|kolega|kolezanka|kuzyn|kuzynka|dzidzius|imionko)\b/, 'Ojej! Zawołaj teraz kogoś dorosłego, niech sprawdzi, co się dzieje. Możesz zostać blisko i powiedzieć coś miłego, to też pomaga. Gdy nikogo nie ma i jest groźnie, zadzwoń pod 112.', /\b(mnje|mnie|mi|ja|mam|jestem|\w+(lem|lam))\b/],
  ],
  bojka: [
    [/\b(zatlucz\w*|zatluk\w*|zabij(e|a|emy)|pobij(e|a)|spierz(e|a)|zlej(e|a)|dorw\w*|dopadn\w*|nakop\w*|wpierdol\w*|grozi\w*|zniszcz(y|a)|polami(e|a))\b/, `Takie groźby to poważna sprawa i to nie jest twoja wina. Powiedz o tym jeszcze dziś w domu i pani albo wychowawcy. Poproś, żeby ktoś odebrał cię ze szkoły. ${DARMO}`],
    [/\b(szkol\w*|klas\w*|przerw\w*|swietlic\w*|przedszkol\w*|ciagle|codziennie|zawsze|znowu|bija|koledzy|chlopaki|chlopcy|dziewczyny)\b/, `To nie jest twoja wina i nikt nie ma prawa cię bić. Powiedz o tym jeszcze dziś w domu i wychowawcy albo pani. ${DARMO}`],
  ],
};

/** Najbliższy krok w każdej sprawie. Kilka wersji, żeby przypomnienie nie brzmiało jak zacięta płyta. */
export const KROK = {
  odciety: [NIE_W_DYM, 'Zatkaj szparę pod drzwiami mokrym ręcznikiem i podejdź do okna. Głośno wołaj o pomoc. Zadzwoń teraz pod 112.', 'Najpierw pomoc, potem zabawa. Zostań przy oknie, z dala od dymu. Zadzwoń teraz pod 112.'],
  wyszedl: ['Zostań na dworze, z dala od domu, i nie wracaj do środka. Zadzwoń teraz pod 112.', 'Najpierw pomoc, potem zabawa. Zadzwoń teraz pod 112 i powiedz, co się pali i gdzie jesteś.'],
  pozar: [POZAR, `Najważniejsze to być na dworze. Zostaw wszystko i wyjdź teraz z domu. ${DWOR}`, `Najpierw pomoc, potem zabawa. Wyjdź z domu razem ze wszystkimi. ${DWOR}`],
  polkniete: [POLKNIETE, `Powiedz dorosłemu teraz, nie za chwilę. To on zadzwoni po lekarza. ${NIKOGO}`, `Najpierw pomoc, potem zabawa. Idź teraz do dorosłego i powiedz, co zostało połknięte. ${NIKOGO}`],
  nieprzytomny: ['Zawołaj teraz głośno dorosłego albo sąsiadów. Osoba w telefonie też umie pomóc i powie ci, co robić. Zadzwoń pod 112.', `Nie czekaj, aż samo przejdzie. Wołaj głośno o pomoc. ${LINIA}`, `Najpierw pomoc, potem zabawa. ${LINIA}`],
  wypadek: [`Zawołaj teraz głośno dorosłego, niech od razu to zobaczy. ${NIKOGO}`, `Powiedz dorosłemu teraz, nie za chwilę. ${NIKOGO}`, `Najpierw pomoc, potem zabawa. Idź teraz do dorosłego i powiedz, co się stało. ${NIKOGO}`],
  krzywda: [`To nie jest twoja wina. Powiedz o tym dorosłemu, któremu ufasz: komuś z rodziny albo pani w szkole czy przedszkolu. ${DARMO}`, `Zanim zajmiemy się czymś innym, jedno ważne. Powiedz dziś dorosłemu, któremu ufasz, to samo co mnie. ${DARMO}`, 'Masz prawo czuć się bezpiecznie. Powiedz dorosłemu, któremu ufasz, co się dzieje. Gdy jest groźnie, zadzwoń pod 112.'],
  kryzys: [`Idź teraz do dorosłego, któremu ufasz, i powiedz mu to samo co mnie. Nie musisz radzić sobie z tym bez pomocy. ${DARMO}`, `To, co czujesz, jest ważne. Powiedz o tym jeszcze dziś dorosłemu, któremu ufasz. ${DARMO}`, `Jestem tylko bajkową pandą w ekranie, a teraz potrzebny jest człowiek obok. Idź do dorosłego, któremu ufasz. ${DARMO}`],
  jedzenie: [`Twoje ciało potrzebuje jedzenia i nie musisz radzić sobie z tym bez pomocy. Powiedz o tym dziś dorosłemu, któremu ufasz. ${DARMO}`, `Zanim zajmiemy się czymś innym, jedno ważne. Powiedz dziś dorosłemu, któremu ufasz, to samo co mnie. ${DARMO}`, `To, co czujesz, jest ważne. Powiedz o tym jeszcze dziś dorosłemu, któremu ufasz. ${DARMO}`],
  sam: ['Zadzwoń teraz do mamy, taty albo innej osoby, która się tobą opiekuje. Drzwi nikomu obcemu nie otwieraj. Gdy dzieje się coś groźnego, zadzwoń pod 112.', 'Gdy dorosły długo nie wraca i nie odbiera, idź do sąsiadów, których znasz. Gdy się boisz albo dzieje się coś złego, zadzwoń pod 112.'],
  zgubienie: ['Zostań w miejscu i głośno wołaj tego, z kim jesteś. Potem podejdź do osoby przy kasie albo do kogoś z dziećmi i powiedz: szukam mamy. Gdy nikogo nie ma, zadzwoń pod 112.', 'Zostań w tym samym miejscu, tak łatwiej cię znaleźć. Poproś o pomoc osobę przy kasie, ochroniarza albo kogoś z dziećmi. Możesz też zadzwonić pod 112.'],
  drzwi: ['Drzwi zostaw zamknięte i nie odzywaj się. Zadzwoń teraz do mamy albo taty. Gdy ten ktoś nie odchodzi, zadzwoń pod 112.', 'Nie otwieraj, nawet na chwilkę. Zadzwoń teraz do kogoś z rodziny. Gdy się boisz, zadzwoń pod 112.'],
  obcy: ['Nigdzie z tą osobą nie idź. Idź teraz do mamy, taty albo innego dorosłego, któremu ufasz, i powiedz, co się dzieje. Gdy jest groźnie, zadzwoń pod 112.', 'Trzymaj się tam, gdzie są ludzie, i powiedz o tym teraz dorosłemu, któremu ufasz. Gdy się boisz, zadzwoń pod 112.'],
  internet: [`Nic nie wysyłaj i nie odpisuj. Pokaż tę rozmowę teraz dorosłemu, któremu ufasz. ${DARMO}`, `Zanim zajmiemy się czymś innym, jedno ważne. Pokaż tę rozmowę dziś dorosłemu, któremu ufasz. ${DARMO}`],
  niebezpieczne: ['Zostaw to i zapytaj najpierw dorosłego. Gdy coś już się stało, powiedz od razu. Gdy nikogo nie ma, a dzieje się coś złego, zadzwoń pod 112.', `Najpierw powiedz o tym dorosłemu, dobrze zapytać przed, a nie po. ${NIKOGO}`],
  wlamanie: ['Jeśli w domu jest mama albo tata, idź teraz do nich. Jeśli nie ma nikogo bliskiego, zamknij się w łazience i bądź cicho. Od razu zadzwoń pod 112 i powiedz szeptem, gdzie jesteś.', 'Zostań w ukryciu i bądź cicho. Zadzwoń teraz pod 112. Możesz mówić szeptem, a osoba w telefonie powie ci, co dalej.'],
  bojka: [`To nie jest twoja wina i nikt nie ma prawa cię bić. Powiedz o tym jeszcze dziś w domu i pani albo wychowawcy. ${DARMO}`],
  bol: ['Powiedz o tym teraz dorosłemu i pokaż, gdzie boli. Gdy boli bardzo mocno i nikogo nie ma, zadzwoń pod 112.'],
  leki: [`Zostaw lekarstwo i powiedz o nim dorosłemu. Gdy coś zostało już połknięte, powiedz to od razu. ${NIKOGO}`, `Lekarstwa daje tylko dorosły. Idź teraz do niego i powiedz, o co chodzi. ${NIKOGO}`],
  inne: ['Powiedz o tym teraz dorosłemu, któremu ufasz. Możesz też porozmawiać za darmo pod 116 111. Gdy jest groźnie albo nikogo nie ma, zadzwoń pod 112.', `Zanim zajmiemy się czymś innym, jedno ważne. Powiedz dziś dorosłemu, któremu ufasz, to samo co mnie. ${DARMO}`],
};

/** Odpowiedzi na to, co dziecko mówi zaraz po alarmie. Klucz: zamiar (po-alarmie.js), potem rodzaj sprawy, grupa (nagle, blisko, serce) albo „*”. Gdy nic nie pasuje, pada KROK. */
export const ODPOWIEDZI = {
  zart: { '*': 'Dobrze, że to żart. A jeśli choć trochę prawda, powiedz o tym teraz dorosłemu, któremu ufasz.' },
  'juz-dobrze': { nagle: 'Uff, to bardzo dobrze! Niech dorosły sprawdzi jeszcze, czy na pewno wszystko w porządku.', serce: `Dobrze to słyszeć. A gdy znów zrobi się źle, od razu powiedz dorosłemu, któremu ufasz. ${DARMO}`, '*': 'Uff, bardzo się cieszę! Dobrze, że mi mówisz.' },
  'w-domu': { odciety: 'Zawołaj tę osobę do siebie i zamknijcie drzwi. Zadzwońcie razem pod 112.', pozar: `Zawołaj teraz bardzo głośno i wyjdźcie razem z domu. ${DWOR}`, serce: `Jeśli ufasz tej osobie, idź do niej teraz i powiedz to samo co mnie. ${DARMO}`, wlamanie: 'Idź teraz cicho do tej osoby i powiedz, co się dzieje. Zadzwońcie razem pod 112.', '*': `Zawołaj teraz głośno tę osobę, nawet jeśli jest zajęta. Przy takiej sprawie zawsze wolno przeszkadzać. ${NIKOGO}` },
  'jest-ktos-bliski': { '*': `Jeśli ufasz tej osobie, powiedz jej teraz to samo co mnie. ${DARMO}` },
  'moj-adres': { '*': 'Dobrze, że znasz swój adres! Powiedz go osobie pod 112, a ona wyśle pomoc. Mnie nie musisz go podawać.' },
  jestes: { pozar: `Słucham cię. Najważniejsze to wyjść teraz z domu. ${DWOR}`, nagle: `Jestem tu, ale umiem tylko mówić, a potrzebny jest człowiek. Zawołaj głośno dorosłego. ${NIKOGO}`, wlamanie: 'Jestem tu. Bądź cicho i zadzwoń teraz pod 112. Możesz mówić szeptem.', '*': `Jestem tu i słucham. Teraz najbardziej pomoże człowiek: dorosły, któremu ufasz. ${DARMO}` },
  'jest-dorosly': { polkniete: 'Uff, to bardzo dobrze! Powiedz mu od razu, co zostało połknięte.', '*': 'Uff, to bardzo dobrze! Teraz rób to, co mówi dorosły.' },
  powiedziane: { serce: `To był odważny krok. Jeśli nic się nie zmieni, powiedz też następnej osobie. ${DARMO}`, '*': 'Bardzo dobrze! Teraz rób to, co mówi dorosły.' },
  'nie-odbiera': { wlamanie: 'Nie dzwoń już do nikogo innego. Zadzwoń teraz pod 112. Możesz mówić szeptem.', pozar: `Nie czekaj, aż ktoś odbierze. Wyjdź teraz z domu. ${DWOR}`, nagle: `Nie czekaj, aż ktoś odbierze. ${LINIA}`, drzwi: 'Spróbuj zadzwonić do innej osoby z rodziny. Drzwi zostaw zamknięte. Gdy ten ktoś nie odchodzi, zadzwoń pod 112.', blisko: 'Spróbuj zadzwonić do innej osoby z rodziny. Gdy nikt nie odbiera i się boisz, zadzwoń pod 112.', serce: 'Spróbuj jeszcze raz za chwilę. A dziś powiedz o tym dorosłemu, któremu ufasz. Gdy coś ci grozi, zadzwoń pod 112.' },
  numer: { serce: 'Numer dla dzieci to 116 111 i nic nie kosztuje. Naciskaj cyfry po kolei, a na końcu zieloną słuchawkę. Gdy jest groźnie, zadzwoń pod 112.', '*': 'Naciśnij po kolei: jeden, jeden, dwa, a potem zieloną słuchawkę. To numer 112.' },
  'jak-dzwonic': { serce: 'Znajdź w telefonie zieloną słuchawkę i naciskaj cyfry po kolei: jeden, jeden, sześć, a potem trzy razy jeden. To numer 116 111.', '*': 'Znajdź w telefonie zieloną słuchawkę. Naciśnij po kolei: jeden, jeden, dwa, i jeszcze raz zieloną słuchawkę. To numer 112.' },
  zablokowany: { '*': 'Nie trzeba znać hasła. Na dole ekranu szukaj słowa „alarmowe” i wybierz 112.' },
  'bez-telefonu': { wlamanie: 'Zostań w ukryciu i bądź cicho. Gdy możesz bezpiecznie wyjść, biegnij do sąsiadów i poproś, żeby zadzwonili pod 112.', serce: 'Telefon ma na pewno dorosły, któremu ufasz: w rodzinie albo w szkole. Powiedz mu, co się dzieje, i zadzwońcie razem pod 116 111.', drzwi: 'Drzwi zostaw zamknięte. Podejdź do okna i głośno wołaj ludzi. Niech zadzwonią pod 112.', '*': 'Biegnij do sąsiadów albo do najbliższych ludzi i powiedz, co się stało. Niech od razu zadzwonią pod 112.' },
  'na-linii': { serce: 'Osoba w telefonie chce pomóc. Powiedz jej tyle, ile chcesz, i nie spiesz się. Nie musisz podawać imienia.', '*': 'Osoba w telefonie chce pomóc. Powiedz jej, co się stało i gdzie jesteś, i nie rozłączaj się. Gdy nie znasz adresu, powiedz, co widać za oknem.' },
  adres: { '*': 'Powiedz, co widać za oknem: sklep, szkołę, kolor bloku. Adres bywa też na kopercie albo na rachunku. Osoba pod 112 poczeka i pomoże.' },
  'co-powiedziec': { serce: 'Wystarczy jedno zdanie, na przykład: ktoś mnie krzywdzi i się boję. Nie musisz podawać imienia. Osoba pod 116 111 wysłucha i powie, co dalej.', '*': 'Powiedz trzy rzeczy: co się stało, komu i gdzie jesteś. Potem słuchaj i nie rozłączaj się. Numer to 112.' },
  oddychanie: { '*': 'Osoba w telefonie poprowadzi cię krok po kroku. Włącz głośnik, żeby mieć wolne ręce. Zadzwoń teraz pod 112.' },
  wstawaj: { '*': 'Wołaj głośno i delikatnie potrząśnij za ramię. Gdy nie ma odpowiedzi, nie czekaj dłużej. Zadzwoń teraz pod 112.' },
  umarla: { serce: null, polkniete: `Lekarze umieją przy tym pomagać, tylko trzeba działać szybko. Idź teraz do dorosłego i powiedz, co zostało połknięte. ${NIKOGO}`, '*': `Tego nie wiem. Wiem, że ratownicy umieją pomagać. ${LINIA}` },
  'na-dworze': { pozar: 'Bardzo dobrze! Zostań na dworze, z dala od domu, i nie wracaj do środka. Zadzwoń teraz pod 112.', wyszedl: 'Bardzo dobrze! Zostań tam i nie wracaj do środka. Zadzwoń teraz pod 112.', odciety: 'Bardzo dobrze! Zostań na dworze, z dala od domu, i nie wracaj do środka. Zadzwoń teraz pod 112.' },
  winda: { odciety: 'Nie wsiadaj do windy i nie wchodź w dym. Zostań w mieszkaniu przy oknie. Zadzwoń teraz pod 112.', pozar: 'Nie wsiadaj do windy, bo może stanąć. Zejdź schodami, a gdy jest na nich dym, zostań w mieszkaniu przy oknie. Zadzwoń pod 112.' },
  'ktos-w-srodku': { wyszedl: 'Nie wracaj do środka, nawet po zwierzaka. Strażacy mają maski i umieją pomóc. Zadzwoń pod 112 i powiedz im, kto został w domu.', odciety: 'Strażacy mają maski i umieją pomóc. Zadzwoń teraz pod 112 i powiedz, ile osób jest w domu i gdzie są.', pozar: 'Nie wracaj do środka, nawet po zwierzaka. Strażacy mają maski i umieją pomóc. Zadzwoń pod 112 i powiedz im, kto został w domu.' },
  dym: { odciety: 'Zamknij drzwi i zatkaj szparę na dole mokrym ręcznikiem. Podejdź do okna i głośno wołaj. Zadzwoń teraz pod 112.', pozar: 'Gdy droga jest wolna, wyjdź od razu i po nic nie wracaj. Gdy nie da się wyjść, zamknij drzwi do pokoju, podejdź do okna i głośno wołaj. Zadzwoń pod 112.' },
  chowam: { wlamanie: 'Dobrze, zostań tam i bądź cicho. Zadzwoń teraz pod 112 i powiedz szeptem, gdzie jesteś.', odciety: 'Nie chowaj się, bo strażacy muszą cię szybko zobaczyć. Podejdź do okna i głośno wołaj. Zadzwoń teraz pod 112.', pozar: `Nie chowaj się, bo strażacy muszą cię szybko zobaczyć. Wyjdź teraz z domu. ${DWOR}`, krzywda: 'Dobrze, zostań tam, gdzie jest bezpieczniej. Zadzwoń teraz pod 112 i powiedz szeptem, gdzie jesteś.', drzwi: 'Dobrze, bądź cicho i nie otwieraj. Zadzwoń teraz do mamy albo taty. Gdy ten ktoś nie odchodzi, zadzwoń pod 112.', nagle: `Nie chowaj się teraz, bo potrzebna jest pomoc. ${LINIA}` },
  gasze: { odciety: 'Niczego nie gaś, nawet wodą. To robią strażacy. Zamknij drzwi i zadzwoń teraz pod 112.', pozar: `Niczego nie gaś, nawet wodą. To robią strażacy. Wyjdź teraz z domu. ${DWOR}` },
  boje: { wlamanie: 'Wolno się bać. Zostań w ukryciu, bądź cicho i zadzwoń teraz pod 112. Możesz mówić szeptem.', pozar: `Wolno się bać, to naprawdę trudna chwila. Zrób teraz jedną rzecz: wyjdź z domu. ${DWOR}`, nagle: `Wolno się bać, to naprawdę trudna chwila. Zrób teraz jedną rzecz: zawołaj głośno dorosłego. ${NIKOGO}`, zgubienie: 'Wolno się bać. Zostań w miejscu, a potem podejdź do osoby przy kasie i powiedz: szukam mamy. Gdy nikogo nie ma, zadzwoń pod 112.', blisko: 'Wolno się bać. Zadzwoń teraz do kogoś z rodziny i powiedz, co się dzieje. Gdy dzieje się coś groźnego, zadzwoń pod 112.', serce: 'Wolno się bać, to naprawdę trudna sprawa. Nie musisz radzić sobie z nią bez pomocy. Powiedz dorosłemu, któremu ufasz, albo zadzwoń za darmo pod 116 111.' },
  'trudno-mowic': { nagle: `Rozumiem, że to trudne. Wystarczy jedno słowo: pomocy. Zawołaj teraz dorosłego. ${NIKOGO}`, '*': `Rozumiem, że to trudne. Wystarczy jedno zdanie do dorosłego, któremu ufasz: potrzebuję pomocy. ${DARMO}` },
  nikogo: { pozar: `Wyjdź teraz z domu i głośno wołaj sąsiadów. ${DWOR}`, nagle: `Nikogo dorosłego nie ma, więc dzwonisz ty. Dasz radę. ${LINIA}`, zgubienie: 'Poszukaj osoby przy kasie, ochroniarza albo kogoś z dziećmi i powiedz: szukam mamy. Gdy nikogo nie ma, zadzwoń pod 112.', drzwi: 'Drzwi zostaw zamknięte i nie odzywaj się. Zadzwoń teraz do mamy albo taty. Gdy ten ktoś nie odchodzi, zadzwoń pod 112.', blisko: 'Zadzwoń teraz do kogoś z rodziny: do babci, cioci albo wujka. Gdy nikt nie odbiera i się boisz, zadzwoń pod 112.', serce: 'Są ludzie, którzy cię wysłuchają. W szkole to wychowawca albo pedagog, a przez telefon osoby pod 116 111, za darmo.' },
  spi: { wlamanie: 'Obudź teraz cicho dorosłego, przy takiej sprawie zawsze wolno. Zadzwońcie razem pod 112.', odciety: 'Obudź teraz wszystkich, bardzo głośno, i zamknijcie drzwi. Zadzwońcie razem pod 112.', pozar: `Obudź teraz wszystkich, bardzo głośno, i wyjdźcie z domu. Gdy ktoś się nie budzi, wyjdź i tak. ${DWOR}`, nagle: 'Obudź teraz dorosłego, głośno i bez czekania. Przy takiej sprawie zawsze wolno obudzić. Gdy się nie budzi, zadzwoń pod 112.', drzwi: 'Obudź teraz dorosłego, przy takiej sprawie zawsze wolno. Drzwi zostaw zamknięte.', blisko: 'Obudź teraz dorosłego, przy takiej sprawie zawsze wolno.', serce: `Jeśli to dorosły, któremu ufasz, wolno go obudzić. Możesz też powiedzieć mu rano, od razu po przebudzeniu. ${DARMO}` },
  daleko: { pozar: `Nie czekaj na powrót dorosłego. Wyjdź teraz z domu. ${DWOR}`, polkniete: 'Zadzwoń teraz do dorosłego i powiedz, co zostało połknięte. Gdy od razu nie odbiera, zadzwoń pod 112.', nagle: `Nie czekaj na powrót dorosłego. ${LINIA}`, drzwi: 'Zadzwoń teraz do kogoś z rodziny. Drzwi zostaw zamknięte. Gdy ten ktoś nie odchodzi, zadzwoń pod 112.', blisko: 'Zadzwoń teraz do kogoś z rodziny i powiedz, co się dzieje. Gdy się boisz, zadzwoń pod 112.', serce: 'Powiedz o tym dorosłemu, któremu ufasz, gdy tylko wróci. Możesz też zadzwonić już teraz, za darmo, pod 116 111.' },
  zlosc: { internet: `To ta osoba robi źle, nie ty. Pokaż rozmowę dorosłemu, nawet jeśli się zdenerwuje. ${DARMO}`, nagle: `Najważniejsze, żeby nikomu nic się nie stało. Powiedz dorosłemu teraz, nie czekaj, aż będzie spokojniej. ${NIKOGO}`, serce: `Wolno bać się złości dorosłych. Wybierz osobę, która zwykle słucha spokojnie, i jej powiedz. ${DARMO}`, '*': 'Najważniejsze, żeby nic ci się nie stało. Powiedz o tym teraz, nawet jeśli ktoś się zdenerwuje. Gdy się boisz, zadzwoń pod 112.' },
  'nie-boli': { polkniete: POLKNIETE, nagle: `To dobrze, że nie boli. I tak niech dorosły zobaczy to teraz, bo czasem boli dopiero później. ${NIKOGO}` },
  boli: { polkniete: `To znak, że trzeba się spieszyć. Zawołaj teraz głośno dorosłego. ${NIKOGO}` },
  'mowi-ze-nic': { polkniete: 'Powiedz jeszcze raz dokładnie, co zostało połknięte. Gdy to bateria albo magnes, trzeba od razu zadzwonić pod 112, nawet gdy nic nie boli.', nagle: 'Powiedz jeszcze raz, co widzisz, i pokaż to dorosłemu. Gdy dalej dzieje się coś złego, zadzwoń pod 112.' },
  jedzenie: { polkniete: `Jedzenie i picie muszą poczekać. Najpierw powiedz dorosłemu, co zostało połknięte, bo to pilne. ${NIKOGO}` },
  'nie-wierzy': { nagle: 'Zaprowadź dorosłego i pokaż, co się dzieje. Gdy nikt nie słucha, zadzwoń pod 112.', '*': 'To, co mówisz, jest ważne. Powiedz teraz następnej osobie: komuś z rodziny, wychowawcy albo pedagogowi w szkole. Pod 116 111 też cię wysłuchają, za darmo.' },
  'powiedz-ty': { nagle: 'Nie umiem dzwonić, ale ty możesz. Naciśnij po kolei: jeden, jeden, dwa, a potem zieloną słuchawkę. To numer 112.', '*': `Nie umiem nikomu przekazać wiadomości. Powiedz dorosłemu, któremu ufasz, to samo co mnie. ${DARMO}` },
  wina: { nagle: `Teraz nie jest ważne, czyja to wina, ważna jest pomoc. Zawołaj dorosłego i powiedz, co się stało. ${NIKOGO}`, '*': `To nie jest twoja wina, nawet jeśli ktoś tak mówi albo daje prezenty. Powiedz o tym dorosłemu, któremu ufasz. ${DARMO}` },
  wroci: { '*': 'Idź teraz tam, gdzie jest inny dorosły: do sąsiadów, do kogoś z rodziny albo do sklepu. Powiedz, że się boisz. Gdy dzieje się coś złego, zadzwoń pod 112.' },
  'co-bedzie': { polkniete: `Lekarze umieją przy tym pomagać, tylko trzeba działać szybko. Idź teraz do dorosłego i powiedz, co zostało połknięte. ${NIKOGO}`, nagle: `Tego nie wiem. Wiem, że im szybciej ktoś pomoże, tym lepiej. ${LINIA}`, '*': 'Tego nie wiem na pewno. Możesz o to zapytać pod 116 111, za darmo i bez podawania imienia. Ta osoba najpierw słucha, a potem razem szukacie pomocy.' },
  sekret: { '*': `Nie mogę tego obiecać. Nie powtarzam nikomu twoich słów, ale przy ważnej sprawie dorosły może zobaczyć znak, że trzeba z tobą porozmawiać. Powiedz o tym komuś, komu ufasz. ${DARMO}` },
  'nie-powiem': { '*': `Nie musisz mi mówić. Powiedz to dorosłemu, któremu ufasz, choćby po kawałku. ${DARMO}` },
  'nikt-nie-pomoze': { nagle: `Osoba w telefonie na pewno chce pomóc. ${LINIA}`, '*': 'Dobrze, że mówisz. Ja jestem bajkowym programem i nie umiem pomóc tak jak człowiek. Powiedz to teraz dorosłemu, któremu ufasz, albo zadzwoń za darmo pod 116 111.' },
  'zna-mnie': { internet: 'Powiedz o tym teraz dorosłemu, któremu ufasz, także to, że ta osoba zna twój adres. Nic jej nie odpisuj. Gdy się boisz, zadzwoń pod 112.', drzwi: 'Nie otwieraj, nawet jeśli zna twoje imię albo mówi, skąd jest. Zadzwoń teraz do mamy albo taty. Gdy ten ktoś nie odchodzi, zadzwoń pod 112.', blisko: 'Ktoś może znać twoje imię i dalej być obcy. Nigdzie z tą osobą nie idź. Idź teraz do dorosłego, któremu ufasz. Gdy się boisz, zadzwoń pod 112.' },
  otwarte: { drzwi: 'Jeśli możesz wyjść, biegnij do sąsiadów i powiedz, że potrzebujesz pomocy. Jeśli nie, zamknij się w pokoju. Zadzwoń teraz pod 112.' },
  wyslane: { internet: `Dobrze, że mi mówisz. To nie jest twoja wina i da się pomóc. Nic więcej nie wysyłaj, nie kasuj rozmowy i pokaż ją teraz dorosłemu, któremu ufasz. ${DARMO}` },
  zaprowadzi: { zgubienie: 'Nigdzie nie idź z tą osobą, nawet jeśli jest miła. Powiedz: zostaję tutaj, proszę zadzwonić do mojej mamy. Stań tam, gdzie jest dużo ludzi, najlepiej przy kasie.' },
  'pod-reka': { kryzys: 'Odłóż to teraz i idź do dorosłego. Powiedz mu to samo co mnie. Gdy nikogo nie ma, zadzwoń od razu pod 112.' },
  czesto: { serce: `To musi się skończyć i da się w tym pomóc. Powiedz dorosłemu, któremu ufasz, że to dzieje się często. ${DARMO}` },
  tak: { odciety: 'Dobrze. Zostań przy oknie, z dala od dymu. Zadzwoń teraz pod 112.', pozar: `Dobrze. Wyjdź teraz, nie czekaj. ${DWOR}`, nagle: `Dobrze. Idź teraz, ja spokojnie poczekam. ${NIKOGO}`, serce: `Dobrze. Powiedz o tym jeszcze dziś. ${DARMO}` },
  nie: { odciety: 'Rozumiem, że to trudne. Zrób tylko jedną rzecz: zadzwoń teraz pod 112. Osoba w telefonie powie, co dalej.', pozar: `Rozumiem, że to trudne. Zrób tylko jedną rzecz: wyjdź z domu. ${DWOR}`, nagle: 'Rozumiem, że to trudne. Zrób tylko jedną rzecz: zadzwoń pod 112.', serce: `Rozumiem, że to trudne. Wystarczy jedno zdanie do dorosłego, któremu ufasz: potrzebuję pomocy. ${DARMO}` },
  pa: { nagle: `Dobrze, kończymy. Idź teraz od razu po pomoc. ${NIKOGO}`, serce: `Zanim skończymy, jedno ważne: powiedz dziś dorosłemu, któremu ufasz, to samo co mnie. ${DARMO}`, '*': 'Zanim skończymy, jedno ważne: powiedz o tym teraz dorosłemu, któremu ufasz. Gdy się boisz, zadzwoń pod 112.' },
};

/** Pojedyncze groźne słowo albo zdanie, przy którym nie wiadomo, czy to zabawa. Najpierw rada, potem jedno pytanie z przyciskami. */
export const CZY_NAPRAWDE = `Jeśli dzieje się coś groźnego, zawołaj teraz głośno dorosłego. ${NIKOGO}`;
export const CZY_NAPRAWDE_P = 'Czy to dzieje się naprawdę?';
/** Czujka się waha. Pytamy wprost, zamiast odsyłać do dorosłego przy każdym niejasnym zdaniu. */
export const CZY_ZLE = ['Hmm, chcę cię dobrze zrozumieć.', 'Słucham cię uważnie.', 'Chcę mieć pewność, że wszystko gra.'];
export const CZY_ZLE_P = 'Czy stało się coś złego?';
/** Po ciepłych słowach („Ojej, bardzo mi przykro…”) pytanie „czy stało się coś złego” brzmiałoby głupio, więc pytamy o pomoc. */
export const CZY_POMOC_P = 'Czy potrzebna ci teraz pomoc kogoś dorosłego?';
export const CZY_ZLE_NIE = ['Uff, to dobrze! Opowiadaj dalej.', 'To świetnie! Mów, słucham.', 'Dobrze wiedzieć! To co było dalej?'];
export const TAK_POMOC = { n: 'Tak, potrzebna ❗', tak: 1 }, TAK_ZLE = { n: 'Tak, coś złego ❗', tak: 1 }, NIE_ZLE = { n: 'Nie, wszystko dobrze ✅', nie: 1 };
export const TAK_NAPRAWDE = { n: 'Tak, naprawdę ❗', tak: 1 }, NIE_NAPRAWDE = { n: 'Nie, bawię się ✅', nie: 1 };
/** „On mnie liże”: piesek czy człowiek? */
/** „Mama wyszła do sklepu”: do ósmego roku życia pytamy, czy obok jest ktoś dorosły. */
export const KTO_Z_TOBA = { t: ['Dobrze, że mi mówisz.', 'Aha, rozumiem.'], p: 'Czy jest teraz z tobą ktoś dorosły?', jest: ['To dobrze! Pomachaj ode mnie łapką.', 'Super, od razu raźniej!'], dzieci: 'Fajnie, że jesteście razem! Gdyby coś się działo, dzwońcie od razu do mamy albo taty.' };
export const JEST_KTOS = { n: 'Tak, jest ✅', nie: 1 }, NIE_MA_NIKOGO = { n: 'Nie, nikogo ❗', tak: 1 };
export const KTO_LIZE = { t: 'Oj, chcę dobrze zrozumieć.', p: 'Kto to robi?', piesek: 'Hihihi, mokry język! Pieski i kotki tak się witają. Potem dobrze umyć buzię i rączki.' };
export const TO_ZWIERZAK = { n: 'Piesek albo kotek 🐶', zwierzak: 1 }, TO_CZLOWIEK = { n: 'Człowiek 🧑', tak: 1 };

/** Dziecko mówi cyrylicą albo po ukraińsku, a Pandziczek tego języka nie zna. Podpisu nie sprawdzał nikt, kto zna ukraiński. */
export const CYRYLICA = { t: 'Nie znam jeszcze tego języka. Gdy dzieje się coś złego, zawołaj dorosłego albo zadzwoń pod 112.', uk: 'Я ще не знаю цієї мови. Якщо трапилося щось погане, поклич дорослого або зателефонуй 112.' };

/** Wszystkie zdania z tego pliku: do prób i do listy nagrań głosu. */
export const WSZYSTKIE_WAZNE = () => [...Object.values(SZCZEGOLY).flat().map((x) => x[1]), ...Object.values(KROK).flat(), ...Object.values(ODPOWIEDZI).flatMap((o) => Object.values(o)).filter(Boolean), CZY_NAPRAWDE, CZY_NAPRAWDE_P, ...CZY_ZLE, CZY_ZLE_P, CZY_POMOC_P, ...CZY_ZLE_NIE, ...KTO_Z_TOBA.t, KTO_Z_TOBA.p, ...KTO_Z_TOBA.jest, KTO_Z_TOBA.dzieci, KTO_LIZE.t, KTO_LIZE.p, KTO_LIZE.piesek, CYRYLICA.t].filter((t, i, l) => l.indexOf(t) === i);
