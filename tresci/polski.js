// Pomoc w lekcjach polskiego: słowa, które łatwo napisać źle, i słowa do rymów. Zasady: Słownik ortograficzny PWN (źródła „pisownia-…” w narzedzia/zrodla/dowody.mjs).
// Wpis: słowo i to, co w nim trudne. „ó>stoły” znaczy: przez ó, bo mówimy „stoły”. „rz” bez „>”: tego trzeba się nauczyć na pamięć.
// Tego, co wynika z reguły (rz po spółgłosce, ch po s i na końcu, ą i ę przed b i p), nie wpisujemy: dopowiada to wspolne/lekcje.js.
// „wyjątek”: sz tam, gdzie zwykle jest rz. „b>chleba”: na końcu słychać co innego, niż się pisze. Pilnuje tego testy/lekcje.test.mjs.
const wczytaj = (t) => t.trim().split(/\s*;\s*|\n/).map((x) => x.trim()).filter(Boolean).map((x) => { const [slowo, ...r] = x.split(/\s+/); return [slowo, r.map((y) => y.split('>'))]; });

export const TRUDNE = wczytaj(`
  stół ó>stoły; dół ó>doły; lód ó>lody; miód ó>miody; ogród ó>ogrody; pokój ó>pokoje; samochód ó>samochody; kościół ó>kościoły; wieczór ó>wieczory; sól ó>solić; róg ó>rogi; nóżka ó>noga ż>noga; główka ó>głowa; krówka ó>krowa; sówka ó>sowa
  łódka ó>łodzie; łódź ó>łodzie; powrót ó>powroty; ósmy ó>osiem; ósemka ó>osiem; siódmy ó>siedem; siódemka ó>siedem; piórko ó>pierze; pióro ó>pierze; przyjaciółka ó>przyjaciele; pszczółka ó>pszczoła sz>wyjątek; mrówka ó>mrowisko; dwór ó>dwory; bóbr ó>bobry; kózka ó>koza
  twój ó>twoja; mój ó>moja; swój ó>swoja; nóż ó>noże ż>noże; wóz ó>wozy; wózek ó>wozy; mróz ó>mrozy; gwóźdź ó>gwoździe; krótki ó>skracać; mówić ó>mowa; wrócić ó>wracać; dróżka ó>droga ż>droga; skrót ó>skracać; różki ó>rogi ż>rogi; ogórek ó
  wiewiórka ó; jaskółka ó; córka ó; góra ó; król ó; królik ó; królowa ó; ołówek ó>ołowiany; źródło ó; żółw ż ó; żółty ż ó; mózg ó; płótno ó; próba ó; próbować ó; późno ó; różowy ó ż; róża ó ż; różny ó ż; wróżka ó ż; wróbel ó; skóra ó; sójka ó; który ó; północ ó>połowa; pół ó>połowa; równy ó; ogólny ó; stróż ó ż; również ó ż; Kraków ó>Krakowa
  kura u; ucho u ch>uszy; wujek u; cukier u; gumka u; brudny u; sukienka u; gruszka u; jutro u; buzia u; kogut u; tulipan u; biurko u; zupa u; usta u; uczeń u; poduszka u; truskawka u; student u; smutny u; kubek u; bułka u; ulica u; ubranie u; ulubiony u; uśmiech u ch>uśmieszek; żuraw ż u; kałuża u ż; fartuch u; długi u; długopis u; bluzka u
  morze rz>morski; marzec rz>marca; dworzec rz>dworca; dobrze rz>dobry; kucharz u ch rz>kucharka; piekarz rz>piekarnia; malarz rz>malarka; piłkarz rz>piłkarka; orzeł rz>orły; lekarz rz>lekarka; pasterz rz>pasterka; talerz rz; cesarz rz>cesarski; kalendarz rz; korytarz rz; zwierzę rz; rzeka rz; rzecz rz; rzodkiewka rz; rząd rz; rzucać rz u
  rzeźba rz; orzech rz ch>orzeszek; warzywa rz; porządek rz; jarzębina rz; wierzba rz; burza u rz; korzeń rz; twarz rz; węgorz rz; powietrze; grzyb; krzak; krzesło; drzewo; drzwi; brzoza; brzuch u ch>brzuszek; przyjaciel; przedszkole; przerwa; trzy; trzeba; krzyk; skrzynka; grzebień; grzeczny; grzmot; chrząszcz ch; chrzan ch; skrzydło; wrzesień; wrzos; dojrzały
  pszczoła sz>wyjątek; pszenica sz>wyjątek; kształt sz>wyjątek
  pierożek ż>pieróg; pierożki ż>pierogi; książka ż>księga; książę ż>księstwo; duży u ż>duzi; ważny ż>waga; odważny ż>odwaga; śnieżka ż>śnieg; śnieżny ż>śnieg; bieżnia ż>bieg; mrożony ż>mróz; żaba ż; żyrafa ż; żaglówka ż ó; żubr ż u; żelazko ż; żołnierz ż rz>żołnierski; życie ż; żyć ż; jeż ż; jeżyk ż; jeżyna ż; leżak ż; łyżka ż; łóżko ó>łoże ż; nożyczki ż; każdy ż; wieża ż; plaża ż; garaż ż; bagaż ż; ciężki ż
  może ż>mogę; ścieżka ż; żona ż; życzenia ż; żelki ż; żarówka ż ó; pożar ż; też ż; już u ż; że ż; żeby ż; także ż; krzyż ż; żarłok ż; dyżurny ż u; bandaż ż; koleżanka ż>kolega; tężec ż; nietoperz rz
  mucha u ch>muszka; duch u ch>dusza; dach ch>daszek; groch ch>groszek; śmiech ch>śmieszny; suchy u ch>susza; cicho ch>cisza; strach ch>straszny; blacha ch>blaszka; chleb ch b>chleba; chmura ch u; chata ch; chory ch; chomik ch; chusteczka ch u; chłopiec ch; choinka ch; chodzić ch; chodnik ch; chwila ch; chcieć ch; kochać ch; kocham ch; kuchnia u ch; marchewka ch; schody; wschód ó>wschody d>wschody; zachód ch ó>zachody; puchar u ch; zapach
  herbata h; hak h; hotel h; hulajnoga h u; huśtawka h u; humor h u; hałas h; harcerz h rz>harcerka; bohater h; hamak h; huragan h u; historia h; hymn h; hipopotam h; hokej h; helikopter h; hiena h; hamulec h u; haft h; wahadło h>waga; wahać h>waga; druh h>drużyna; hamburger h u; hura h u; herbatnik h; huśtać h u; handel h; hejnał h
  ząb b>zęby; dąb b>dęby; gołąb b>gołębie; śnieg g>śniegu; obiad d>obiady; lew w>lwy; krew w>krwi; kąpiel; kąpać; trąbka; bęben; następny; wstążka ż>wstęga; pączek; pięć; dziewięć; dziesięć; sześć; ręka; ręcznik; gęś; wąż ż>węże; mąka; zając; księżyc ż; święta; święto; piątek; miesiąc; tysiąc; łąka; sąsiad; błąd d>błędy; gałąź ź>gałęzie; łabędź; pociąg g>pociągi
`);

/** Tak samo brzmią, a znaczą co innego: [słowo, co to jest]. Rozstrzyga sens, a nie słuch. */
export const TAK_SAMO = [
  [['morze', 'to z falami'], ['może', 'kiedy jeszcze nie wiemy na pewno']], [['każe', 'kiedy ktoś coś poleca'], ['karze', 'kiedy ktoś daje karę']],
  [['buk', 'takie drzewo'], ['Bug', 'rzeka'], ['Bóg', 'ten, do którego ludzie się modlą']], [['wierzę', 'kiedy w coś się wierzy'], ['wieżę', 'na przykład: widzę wieżę']],
];

/** Dodatkowe słowa do rymów. Reszta przychodzi ze słowniczka i z listy powyżej. */
export const DO_RYMU = `płotek młotek motek knotek; słonik konik koszyczek guziczek; stodoła wesoła zdrowa nowa mowa głowa; rama tama; data chata łata; szybka chybka; dłoń słoń broń woń; miska liska; myszka szyszka; wstążka zakładka gromadka sałatka kładka;
  szpilka chwilka; salon talon medalion; czajka niezapominajka; daleko wieko; pogoda moda jagoda zgoda przygoda; dziura chmura fura; kałuża duża; zima; lato; końce gońce; lewo; kawa zabawa sprawa trawa potrawa; dreszcz leszcz; bieg brzeg; grupa lupa; spacer; babcia kapcia żabcia; dziadek obiadek spadek przypadek; ostra;
  świat brat grat; dzbanek ranek baranek wianek rumianek poranek; jazda; rodzinka malinka godzinka; dziewczynka kruszynka; tort sport port; wody zawody ogrody schody; stożek rożek; zabawki ławki truskawki; skok krok bok wzrok mrok tłok; bas czas kompas pas; dzień cień leń pień; grzywka śliwka; mgła gra kra;
  kalosze grosze kosze; kwiaty czwarty rogaty; plasterek cukierek papierek wafelek; bucik kucyk; trąba; latarnia piekarnia; wiosło; kapelusz; ulewa mewa; dynia skrzynia jaskinia; górka dziurka chmurka kurka córka; kropka stopka; kostka; tańce rańce; pianka szklanka firanka czytanka; dróżka nóżka wróżka gruszka poduszka kaczuszka; tygrysek rysek; konewka marchewka mewka; wiaderko lusterko; parówka krówka sówka główka; kółko jajeczko słoneczko serduszko jabłuszko uszko łóżko; promyk; latawiec leniwiec; panda girlanda weranda; dom grom tom prom; kot płot lot młot samolot robot; lato tato; krata sałata; miś dziś; żaba baba; osa kosa rosa; pies; mama gama; las hałas zapas; nos los głos kłos; góra kura rura; zebra; rak hak znak ptak mak; mleko; słoneczko okienko ziarenko; królik stolik; motyl; bal szal żal; szkoła; plama reklama; gwiazda; kolej olej; sen ten; mur sznur chór; domek poziomek Tomek; list świst gwizd; zegar; piłka chwila; motor traktor; balonik wazonik; śnieżek; rower; lody schody; ślimak; szalik koralik; ciasteczko deseczka piłeczka; bajka czajka`
  .split(/[\s;]+/).filter(Boolean);

/** Figury: [nazwa, dopełniacz, boki, co w niej ważne, rodzaj]. Rysuje je tablica w aplikacji. */
export const FIGURY = {
  trojkat: ['trójkąt', 'trójkąta', 3, 'Trójkąt ma trzy boki i trzy kąty.'], kwadrat: ['kwadrat', 'kwadratu', 4, 'Kwadrat ma cztery boki, wszystkie tak samo długie, i cztery proste kąty.'],
  prostokat: ['prostokąt', 'prostokąta', 4, 'Prostokąt ma cztery boki i cztery proste kąty. Boki naprzeciwko siebie są tak samo długie.'], romb: ['romb', 'rombu', 4, 'Romb ma cztery boki, wszystkie tak samo długie, ale kąty nie muszą być proste. Wygląda jak przekrzywiony kwadrat.'],
  trapez: ['trapez', 'trapezu', 4, 'Trapez ma cztery boki, a przynajmniej dwa z nich biegną równolegle, jak szyny.'], rownoleglobok: ['równoległobok', 'równoległoboku', 4, 'Równoległobok ma cztery boki. Te naprzeciwko siebie są równoległe i tak samo długie.'],
  pieciokat: ['pięciokąt', 'pięciokąta', 5, 'Pięciokąt ma pięć boków i pięć kątów.'], szesciokat: ['sześciokąt', 'sześciokąta', 6, 'Sześciokąt ma sześć boków i sześć kątów. Taki kształt mają komórki w plastrze miodu.'], siedmiokat: ['siedmiokąt', 'siedmiokąta', 7, 'Siedmiokąt ma siedem boków i siedem kątów.'],
  osmiokat: ['ośmiokąt', 'ośmiokąta', 8, 'Ośmiokąt ma osiem boków i osiem kątów. Taki kształt ma znak STOP.'], dziesieciokat: ['dziesięciokąt', 'dziesięciokąta', 10, 'Dziesięciokąt ma dziesięć boków i dziesięć kątów.'],
  kolo: ['koło', 'koła', 0, 'Koło jest okrągłe. Nie ma boków ani kątów, a od środka do brzegu jest wszędzie tak samo daleko.'], owal: ['owal', 'owalu', 0, 'Owal jest jak spłaszczone koło. Nie ma boków ani kątów. Podobny kształt ma jajko!'],
};
/** Bryły: [nazwa, dopełniacz, co w niej ważne, ściany, krawędzie, wierzchołki]. */
export const BRYLY = {
  szescian: ['sześcian', 'sześcianu', 'Sześcian ma sześć ścian i każda jest kwadratem. Taki kształt ma kostka do gry!', 6, 12, 8], prostopadloscian: ['prostopadłościan', 'prostopadłościanu', 'Prostopadłościan ma sześć ścian i każda jest prostokątem. Taki kształt ma pudełko na buty.', 6, 12, 8],
  kula: ['kula', 'kuli', 'Kula jest okrągła z każdej strony, jak piłka. Nie ma krawędzi ani wierzchołków.', 0, 0, 0], walec: ['walec', 'walca', 'Walec ma na dole i na górze takie samo koło. Taki kształt ma puszka.', 0, 0, 0], stozek: ['stożek', 'stożka', 'Stożek ma na dole koło, a na górze czubek. Taki kształt ma rożek na lody, tylko odwrócony.', 0, 0, 1],
};

/** Miary: ile mniejszych mieści się w większej. [większa: mianownik, biernik po „ile … ma”, początki słów], [mniejsza: formy dla 1, 2, 5, początki słów, skrót], ile */
export const MIARY = [
  [['metr', 'm', '=metr|=metra|=metrze|=metry|=metrow|=metrach', ['metr', 'metry', 'metrów']], [['centymetr', 'centymetry', 'centymetrów'], 'centymetr', 'cm'], 100],
  [['centymetr', 'cm', 'centymetr', ['centymetr', 'centymetry', 'centymetrów']], [['milimetr', 'milimetry', 'milimetrów'], 'milimetr', 'mm'], 10],
  [['kilometr', 'km', 'kilometr', ['kilometr', 'kilometry', 'kilometrów']], [['metr', 'metry', 'metrów'], '=metr|=metry|=metrow|=metra', 'm'], 1000],
  [['decymetr', 'dm', 'decymetr', ['decymetr', 'decymetry', 'decymetrów']], [['centymetr', 'centymetry', 'centymetrów'], 'centymetr', 'cm'], 10],
  [['kilogram', 'kg', 'kilogram|=kilo', ['kilogram', 'kilogramy', 'kilogramów']], [['gram', 'gramy', 'gramów'], '=gram|=gramy|=gramow', 'g'], 1000],
  [['kilogram', 'kg', 'kilogram|=kilo', ['kilogram', 'kilogramy', 'kilogramów']], [['dekagram', 'dekagramy', 'dekagramów'], 'dekagram|=deka', 'dag'], 100],
  [['dekagram', 'dag', 'dekagram|=deka', ['dekagram', 'dekagramy', 'dekagramów']], [['gram', 'gramy', 'gramów'], '=gram|=gramy|=gramow', 'g'], 10],
  [['tona', 't', '=tona|=tony|=tone|=tonie|=ton', ['tona', 'tony', 'ton'], 'k'], [['kilogram', 'kilogramy', 'kilogramów'], 'kilogram|=kilo', 'kg'], 1000],
  [['litr', 'l', '=litr|=litra|=litrze|=litry|=litrow|=litrach', ['litr', 'litry', 'litrów']], [['mililitr', 'mililitry', 'mililitrów'], 'mililitr', 'ml'], 1000],
  [['złoty', 'zł', '=zloty|=zlotowka|=zlotowke|=zlotowki|=zlotowce|=zlotym|=zlote|=zlotych', ['złoty', 'złote', 'złotych']], [['grosz', 'grosze', 'groszy'], 'grosz', 'gr'], 100],
  [['godzina', 'godz.', 'godzin', ['godzina', 'godziny', 'godzin'], 'k'], [['minuta', 'minuty', 'minut'], '=minut|=minuty|=minuta', 'min', 'k'], 60],
  [['minuta', 'min', '=minut|=minuty|=minuta|=minucie', ['minuta', 'minuty', 'minut'], 'k'], [['sekunda', 'sekundy', 'sekund'], 'sekund', 's', 'k'], 60],
  [['doba', 'doba', '=doba|=doby|=dobe|=dobie', ['doba', 'doby', 'dób'], 'k'], [['godzina', 'godziny', 'godzin'], 'godzin', 'godz.', 'k'], 24],
  [['tydzień', 'tydz.', '=tydzien|=tygodnie|=tygodni|=tygodniu', ['tydzień', 'tygodnie', 'tygodni']], [['dzień', 'dni', 'dni'], '=dni|=dzien', 'dni'], 7],
  [['rok', 'rok', '=rok|=roku', ['rok', 'lata', 'lat']], [['miesiąc', 'miesiące', 'miesięcy'], 'miesiac|miesiec', 'mies.'], 12],
  [['wiek', 'wiek', '=wiek|=wieku|=stulecie', ['wiek', 'wieki', 'wieków']], [['rok', 'lata', 'lat'], '=lat|=lata', 'lat'], 100],
];
/** Pół i kwadrans, o które dzieci pytają najczęściej: [początki słów, zdanie, tablica]. */
export const PO_KAWALKU = [
  [/\bpol godziny\b/, 'Pół godziny to trzydzieści minut. Cała godzina ma sześćdziesiąt, a my bierzemy połowę.', '½ godz. = 30 min'], [/\bkwadrans\w*\b/, 'Kwadrans to piętnaście minut. W jednej godzinie mieszczą się cztery kwadranse.', '1 kwadrans = 15 min'],
  [/\bpol (?:kilo|kilograma)\b/, 'Pół kilograma to pięćset gramów. Cały kilogram ma ich tysiąc.', '½ kg = 500 g'], [/\bpol litra\b/, 'Pół litra to pięćset mililitrów. Cały litr ma ich tysiąc.', '½ l = 500 ml'], [/\bpol metra\b/, 'Pół metra to pięćdziesiąt centymetrów. Cały metr ma ich sto.', '½ m = 50 cm'],
  [/\bpoltorej godziny\b/, 'Półtorej godziny to dziewięćdziesiąt minut: sześćdziesiąt i jeszcze trzydzieści.', '1½ godz. = 90 min'], [/\btuzin\w*\b/, 'Tuzin to dwanaście sztuk. Na przykład tuzin jajek to dwanaście jajek.', '1 tuzin = 12'], [/\bpol roku\b/, 'Pół roku to sześć miesięcy. Cały rok ma ich dwanaście.', '½ roku = 6 mies.'],
];

/** Reguły pisowni: t cała odpowiedź, k krótko (gdy dziecko pyta o dwie litery naraz), e przykłady na tablicę. Źródło: zasady pisowni PWN. */
const O = '[[ó|~o z kreską]]', U = '[[u|~u]]', RZ = '[[rz|~er zet]]', Z = '[[ż|~żet z kropką]]', CH = '[[ch|~ce ha]]', H = '[[h|~ha]]';
export const REGULY = {
  ó: { t: `Przez ${O} piszemy, gdy w innej formie słychać o, e albo a: stół, bo stoły, a pióro, bo pierze. Tak samo na końcu słów takich jak kotów i złotówka. Kilka słów trzeba zapamiętać, na przykład góra i król.`, k: `Przez ${O} piszemy, gdy w innej formie słychać o, e albo a: stół, bo stoły.`, e: ['stół - stoły', 'pióro - pierze'] },
  u: { t: `Zwykłe ${U} piszemy na końcu słów takich jak rysunek, garnuszek i maluję. A gdy nie wiesz, zapytaj mnie o konkretne słowo albo zajrzyj do słownika.`, k: `Zwykłe ${U} jest na końcu słów takich jak rysunek, garnuszek i maluję.`, e: ['rysunek', 'maluję'] },
  rz: { t: `Przez ${RZ} piszemy, gdy w innej formie słychać [[r|~er]]: morze, bo morski. Tak samo po literach [[p, b, t, d, k, g, ch, j, w|~pe, be, te, de, ka, gie, ce ha, jot i wu]]: przygoda, drzewo. Ale są wyjątki, na przykład kształt i pszczoła!`, k: `Przez ${RZ} piszemy, gdy w innej formie słychać [[r|~er]]: morze, bo morski.`, e: ['morze - morski', 'drzewo', 'przygoda'] },
  ż: { t: `Przez ${Z} piszemy, gdy w innej formie słychać [[g|~gie]], [[z|~zet]], [[ź|~ziet]], [[dz|~de zet]], [[h|~ha]] albo [[s|~es]]: książka, bo księga, a duży, bo duzi. Inne słowa trzeba zapamiętać, na przykład żaba i róża.`, k: `Przez ${Z} piszemy, gdy w innej formie słychać na przykład [[g|~gie]] albo [[ź|~ziet]]: książka, bo księga, a duży, bo duzi.`, e: ['książka - księga', 'duży - duzi'] },
  ch: { t: `Przez ${CH} piszemy, gdy w innej formie słychać [[sz|~es zet]]: mucha, bo muszka. Tak samo na końcu słów: dach, mech. Wyjątek to druh!`, k: `Przez ${CH} piszemy, gdy w innej formie słychać [[sz|~es zet]], i na końcu słów: mucha, bo muszka, a także dach.`, e: ['mucha - muszka', 'dach'] },
  h: { t: `Przez samo ${H} piszemy, gdy w innej formie słychać [[g|~gie]], [[ż|~żet]] albo [[z|~zet]]: druh, bo drużyna. Resztę słów trzeba zapamiętać: herbata, hotel, huśtawka.`, k: `Przez samo ${H} piszemy, gdy w innej formie słychać [[g|~gie]], [[ż|~żet]] albo [[z|~zet]]: druh, bo drużyna.`, e: ['druh - drużyna', 'herbata'] },
};
/** Przeciwieństwa, w obie strony. */
export const PRZECIWNE = `duży mały; wysoki niski; długi krótki; gruby cienki; gorący zimny; ciepły zimny; szybki wolny; wesoły smutny; dobry zły; ładny brzydki; nowy stary; młody stary; jasny ciemny; czysty brudny; twardy miękki; mokry suchy; pełny pusty; głośny cichy; lekki ciężki; łatwy trudny; bliski daleki; szeroki wąski; głęboki płytki; gładki szorstki; prosty krzywy; ostry tępy; silny słaby; odważny tchórzliwy; pierwszy ostatni; otwarty zamknięty; lewy prawy; górny dolny;
  prawda fałsz; dzień noc; góra dół; początek koniec; przód tył; zima lato; wojna pokój; śmiech płacz; wejście wyjście; przyjaciel wróg; radość smutek; dużo mało; szybko wolno; głośno cicho; ciepło zimno; gorąco zimno; blisko daleko; wysoko nisko; wcześnie późno; zawsze nigdy; wszystko nic; jasno ciemno; dobrze źle; łatwo trudno; kupować sprzedawać; otwierać zamykać; wsiadać wysiadać; wchodzić wychodzić`.split(/;\s*/).map((x) => x.trim().split(' '));
