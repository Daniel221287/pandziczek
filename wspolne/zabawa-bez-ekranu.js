import { uprosc } from './tekst.js';
import { sprawdzOdpowiedz } from './straznik.js';

// Jedna wskazówka na minutę. Przerwa na własną próbę jest częścią zabawy.
export const GRY_BEZ_EKRANU = [
  ['bez-kolory', 'Kolory', 'Farben', '🌈'],
  ['bez-dzwieki', 'Co słyszysz?', 'Geräusche', '👂'],
  ['bez-echo', 'Rób jak ja', 'Mach mit', '🐇'],
  ['bez-oddech', 'Oddech', 'Atmen', '🍃'],
  ['bez-porzadki', 'Sprzątanie', 'Aufräumen', '🧺'],
  ['bez-rytm', 'Ciche brawa', 'Leise klatschen', '👏'],
  ['bez-dlonie', 'Łapki', 'Pfötchen', '🐾'],
  ['bez-szyfr', 'Na hasło', 'Auf Zuruf', '🪄'],
  ['bez-pogoda', 'Pogoda', 'Wetter', '🌦️'],
  ['bez-orkiestra', 'Orkiestra', 'Orchester', '🎺'],
  ['bez-latarnia', 'Latarnia', 'Leuchtturm', '⚓'],
  ['bez-pociag', 'Pociąg', 'Zug', '🚂'],
  ['bez-lisc', 'Listek', 'Blatt', '🍂'],
  ['bez-mapa', 'Mapa', 'Karte', '🗺️'],
  ['bez-mis', 'Miś', 'Bär', '🧸'],
  ['bez-slady', 'Ślady na śniegu', 'Spuren im Schnee', '🐾'],
  ['bez-sople', 'Sople grają', 'Eiszapfen klingen', '🎺'],
  ['bez-zaspa', 'Co pod śniegiem?', 'Was liegt im Schnee?', '🌦️'],
];

// Krok zawsze oznacza też krok palcami na siedząco. Bez rekwizytów i zadań na czas.
// Wyższe poziomy zmieniają sekwencję dźwięków i gestów, nie długość drogi.
const POKOJ = {
  'bez-latarnia': [
    [
      'Na błysk pomachaj dłonią, błysk!',
      'Błysk to machnięcie, noc to bezruch, błysk i noc!',
      'Błysk to machnięcie, noc to bezruch, a gwiazda to otwarta dłoń, gwiazda, błysk, noc!',
    ],
    [
      'Statek słyszy buu. Zrób mały krok i stań.',
      'Na buu zrób mały krok i stań, na szum pomachaj. Buu, szum!',
      'Buu to mały krok i postój, szum to fala dłoni, a cisza to odpoczynek. Szum, buu, cisza!',
    ],
    [
      'Pokaż dłonią małą falę, szu!',
      'Szu, szu, plum! Pokaż dwie fale dłonią, potem ją opuść.',
      'Szu to fala, plum to kropla z palca. Pokaż ręką szu, plum, szu, szu.',
    ],
    [
      'Dzwon na brzegu mówi bim. Zrób mały krok i odpocznij.',
      'Na bim zrób mały krok i stań, na bam pokaż łódkę z dłoni. Bim, bam!',
      'Bim to jeden mały krok i postój, bam to łódka z dłoni. Najpierw łódka, potem bim i znowu bam.',
    ],
    [
      'Wyłącz latarnię, chowając kciuk w dłoni.',
      'Zapaliła się latarnia. Pokaż kciuk, pomachaj nim i schowaj go.',
      'Latarnia mruga. Dwa razy pokaż i schowaj kciuk, a na koniec pomachaj statkom.',
    ],
  ],
  'bez-pociag': [
    [
      'Zrób koło pociągu z palców i powiedz ciuch.',
      'Zrób koło z palców, powiedz ciuch i rozprostuj palce.',
      'Na ciuch zrób koło z palców, na puff otwórz dłoń, ciuch, puff, ciuch!',
    ],
    [
      'Ciuch! Pociąg rusza o mały krok i staje.',
      'Na ciuch zrób mały krok i stań. Ciuch, a teraz pomachaj ze stacji.',
      'Ciuch oznacza mały krok i postój, a gwizd to machnięcie dłonią. Gwizd, ciuch, gwizd!',
    ],
    [
      'Puk, puk. Zastukaj palcem lekko w dłoń.',
      'Bilet do kontroli! Stuknij dwa razy w dłoń i pokaż kciuk.',
      'Puk, puk, szu, puk. Stuknij w dłoń w rytm pukania, na szu przesuń po niej palec.',
    ],
    [
      'Stacja Jagoda! Jeden krótki krok i postój.',
      'Na słowo stacja zrób mały krok i stań. Tunel, stacja, tunel!',
      'Tunel to daszek z dłoni, stacja to mały krok i postój. Tunel, stacja, tunel!',
    ],
    [
      'Pociąg zasypia. Powiedz cichutkie puff.',
      'Pokaż palcem, jak opada dymek, i powiedz ciche puff.',
      'Pociąg ziewa. Dwa razy powiedz puff, za drugim razem ciszej, a potem ułóż dłonie na kolanach.',
    ],
  ],
  'bez-lisc': [
    [
      'Na szu porusz palcami jak listkami, szu!',
      'Na szu porusz palcami, na kap opuść dłoń, szu, kap!',
      'Szu budzi palce, kap opuszcza dłoń, a wiatr nią kołysze, szu, wiatr, kap!',
    ],
    [
      'Szur! Listek wędruje o mały krok i przystaje.',
      'Na szur zrób mały krok i stań. Szur, a teraz pokaż palcami deszczyk.',
      'Szur to mały krok i postój, kap to deszcz z palców. Kap, szur, kap!',
    ],
    [
      'Pokaż z dłoni miseczkę na kroplę rosy.',
      'Kap, kap! Złap dwie krople na niby, raz jedną, raz drugą dłonią.',
      'Dłoń to liść. Na kap dotknij go palcem, na plum zamień dłonie, kap, plum, kap!',
    ],
    [
      'Słyszysz szelest? Zrób jeden mały krok i stań jak drzewko.',
      'Na las zrób mały krok i stań, a potem zakołysz dłonią jak gałązką. Las!',
      'Las to krótki krok i postój, a sad to zrywanie jabłka na niby. Sad, las, sad!',
    ],
    [
      'Listek siada na kolanie. Połóż na nim dłoń.',
      'Pokaż dłonią, jak listek kołysze się dwa razy i siada na kolanie.',
      'Dwa listki chcą spać. Zakołysz jedną dłonią, drugą odpowiedz i połóż obie na kolanach.',
    ],
  ],
  'bez-mapa': [
    [
      'Narysuj palcem na dłoni kropkę, tu zaczyna się mapa!',
      'Narysuj na dłoni kropkę i krótką drogę do skarbu.',
      'Na dłoni narysuj palcem kropkę, drogę i kółko dookoła skarbu.',
    ],
    [
      'Tup! Jeden mały krok i postój na wyspie.',
      'Na tup zrób mały krok i stań. Tup, a teraz narysuj palcem wyspę.',
      'Tup to mały krok i postój, wyspa to kółko z palców. Wyspa, tup, wyspa!',
    ],
    [
      'Kuku! Przywitaj papugę machnięciem dłoni.',
      'Na kuku pomachaj, a na kra pokaż dziób z palców. Kuku, kra!',
      'Kuku to machnięcie, kra to dziób z palców. Zapamiętaj głosy i pokaż je po kolei, kra, kuku, kra.',
    ],
    [
      'Oto brama! Zrób mały krok i zatrzymaj się.',
      'Przed bramą zrób mały krok i stań. Zapukaj palcem w dłoń dwa razy.',
      'Brama to krok i postój, klucz to ruch kciuka w bok. Brama, klucz i jeszcze raz klucz.',
    ],
    [
      'Skarb to uśmiech! Pokaż swój, jeśli chcesz.',
      'W skrzyni jest uśmiech. Otwórz dłonie jak wieko i uśmiechnij się do niego.',
      'Otwórz dłonie jak skrzynię. Wyjmij na niby uśmiech, załóż go i zamknij skrzynię.',
    ],
  ],
  'bez-mis': [
    [
      'Na mru pokaż misiową łapkę, mru!',
      'Na mru pokaż łapkę, na chrap połóż ją na kolanie, mru, chrap!',
      'Na mru pokaż łapkę, na chrap opuść ją, na miodek porusz kciukiem, mru, miodek, chrap!',
    ],
    [
      'Miś idzie po miodek. Jeden mały krok i odpoczynek.',
      'Na mru zrób mały krok i stań. Mru, a teraz pomachaj pszczółce.',
      'Mru to mały krok i postój, bzy to machnięcie palcami. Bzy, mru, bzy!',
    ],
    [
      'Pokaż, jak miś miesza miód palcem na niby.',
      'Mieszaj miód na niby, raz jednym palcem, raz drugim.',
      'Miś ma dwa słoiki. Zamieszaj na niby dwa razy jedną ręką i raz drugą, a potem odwrotnie.',
    ],
    [
      'Dzyń! Zrób mały krok i stań przed domkiem misia.',
      'Na dzyń zrób krótki krok i stań. Dzyń, a teraz pokaż palcami małe uszka.',
      'Dzyń to mały krok i postój, puk to stukanie w dłoń. Puk, dzyń, puk, puk!',
    ],
    [
      'Miś odpoczywa. Złóż dłonie jak poduszkę.',
      'Pomachaj misiowi na dobranoc i złóż dłonie jak poduszkę.',
      'Miś szuka poduszki. Pomachaj mu raz, złóż dłonie i zamrucz dwa razy cichutko.',
    ],
  ],
};

// W każdym wierszu są trzy poziomy tej samej rundy. Zabawy po pokoju mają też wariant siedzący.
const RUCH = {
  ...POKOJ,
  'bez-rytm': [
    [
      'Kret puka do drzwi, a ty cichutko klaśnij.',
      'Kret i mysz pukają, klaśnij cicho dwa razy z przerwą.',
      'Kret puka, klaśnij dwa razy cicho, poczekaj i klaśnij raz.',
    ],
    [
      'Żabka skacze na listek. Klaśnij leciutko przy jej skoku.',
      'Żabka skacze po trzech listkach. Klaśnij trzy razy, cicho i równo.',
      'Żabka zmienia tempo. Klaśnij cichutko dwa razy powoli, potem dwa razy szybciej. Na ostatnim listku odpocznij.',
    ],
    [
      'Myszka ma czkawkę. Zrób jedno ciche klaśnięcie zamiast czkawki.',
      'Myszka ma czkawkę z przerwami. Klaśnij cicho raz, poczekaj chwilkę i klaśnij znowu.',
      'Kot złapał czkawkę od myszki. Klaśnij cichutko raz dla myszki, po chwili dwa razy dla kota. Powtórz całość równie cicho.',
    ],
    [
      'Ślimak dostał brawa. Klaśnij mu dwa razy, powoli i cichutko.',
      'Ślimak wygrał wyścig z sałatą. Klaśnij powoli dwa razy, a potem udawaj klaskanie bez dźwięku.',
      'Ślimak uczy sałatę klaskać. Zrób dwa ciche klaśnięcia i jedno bezgłośne. Teraz zacznij od bezgłośnego i dodaj dwa ciche.',
    ],
    [
      'Pękła bańka mydlana. Klaśnij raz, tak cicho jak potrafisz.',
      'Bańki pękają parami. Klaśnij leciutko dwa razy, zaczekaj i powtórz.',
      'Trzy bańki fruną nad poduszką. Klaśnij trzy razy, za każdym razem odrobinę ciszej. Czwartą bańkę przywitaj samym ruchem dłoni.',
    ],
  ],
  'bez-dlonie': [
    [
      'Porusz dwoma paluszkami jak uszami zajączka.',
      'Zginaj dwa palce na zmianę jak uszy zajączka.',
      'Pokaż uszy dwóch zajęcy, porusz jedną parą, potem obiema.',
    ],
    [
      'Twoje paluszki to łapki kotka. Zwijaj je powoli.',
      'Kotek ugniata niewidzialną poduszkę. Zwijaj i prostuj palce raz jednej, raz drugiej dłoni.',
      'Kocie łapki szykują posłanie. Zwijaj palce jednej dłoni i jednocześnie prostuj palce drugiej. Zamień dłonie rolami i daj kotkom odpocząć.',
    ],
    [
      'Mały palec to ogonek myszki. Pomachaj nim lekko.',
      'Myszka chowa ogonek. Porusz małym palcem, schowaj go w dłoni i znów pokaż.',
      'Dwie myszki machają ogonkami. Zwijaj mały palec jednej dłoni i prostuj mały palec drugiej. Teraz zamień ogonki rolami.',
    ],
    [
      'Dłoń to śpiący jeżyk. Rozłóż paluszki jak kolce.',
      'Jeżyk budzi się z drzemki. Prostuj paluszki po kolei jak kolce jeżyka.',
      'Jeżyk czesze kolce na dwa sposoby. Rozwiń palce po kolei od kciuka. Potem zwiń je po kolei od małego palca.',
    ],
    [
      'Kciuk to trąba słonia. Pomachaj nim powoli.',
      'Słoń wącha kwiatki. Zatocz kciukiem małe kółko i porusz resztą palców jak uszami.',
      'Słonie odkryły pachnący groszek. Jeden kciuk kręci kółko, a druga dłoń wachluje słonia. Teraz drugi słoń wącha, a pierwszy macha uszami.',
    ],
  ],
  'bez-szyfr': [
    [
      'Na słowo ser pomachaj paluszkami jak myszka, uwaga, ser!',
      'Na ser pomachaj palcami, na kota je schowaj, ser, kot!',
      'Na ser pomachaj, na kota zaciśnij dłoń, kot, płot, ser, kot!',
    ],
    [
      'Na hasło pączek zrób z palców kółko. Oto pączek!',
      'Pączek oznacza kółko z palców, a lukier oznacza otwartą dłoń. Przyjechał pączek. A za nim lukier!',
      'Pączek to kółko z palców, lukier to otwarta dłoń. Po słowie hop powtórz ostatni gest. Pączek, lukier, hop, pączek!',
    ],
    [
      'Na słowo ptak zamachaj dłońmi jak skrzydełkami. Leciał ptak!',
      'Ptak oznacza machanie skrzydełkami, a gniazdo to miseczka z dłoni. Wraca ptak. Już czeka gniazdo!',
      'Ptak to machanie dłońmi, a gniazdo to miseczka z dłoni. Na hasło jajko zwiń palce. Gniazdo, jajko, ptak, gniazdo!',
    ],
    [
      'Na hasło winda podnieś lekko kciuk. Jedzie winda!',
      'Na słowo góra podnieś kciuk, na słowo dół go opuść. Winda rusza. Góra, dół!',
      'W tej windzie wszystko działa odwrotnie. Na słowo góra opuść kciuk, na słowo dół go unieś. Dół, góra, dół, dół, góra!',
    ],
    [
      'Na hasło czary zakręć palcem małe kółko. Czary!',
      'Na hasło czary zakręć palcem kółko, na słowo puf otwórz dłoń. Zaczynamy sztuczkę. Czary, czary, puf!',
      'Czary to kółko palcem, a puf to otwarta dłoń. Na hasło żaba zegnij dwa palce. Czary, puf, żaba, czary, żaba!',
    ],
  ],
  'bez-pogoda': [
    [
      'Porusz paluszkiem jak kropelka i powiedz cicho kap.',
      'Opuszczaj po jednym palcu i mów przy tym cichutko kap.',
      'Porusz palcami obu dłoni, mówiąc na zmianę kap i plum.',
    ],
    [
      'Wietrzyk kołysze listek. Porusz dłonią i powiedz cichutko szu.',
      'Wiatr buja gałązką. Przesuń lekko dłoń w bok z cichym szu. Wróć bez dźwięku.',
      'Wiatr pomylił kierunki. Kołysz dłonią i mów szu tylko przy ruchu w jedną stronę. Teraz mów szu tylko przy powrocie.',
    ],
    [
      'Płatek śniegu ląduje na czapce. Opuść paluszek i szepnij puch.',
      'Dwa płatki tańczą w powietrzu. Opuść kolejno dwie dłonie, szepcząc za każdym razem puch.',
      'Płatki wirują w powietrzu. Zatocz dłońmi małe kółka, potem opuść jedną dłoń bezgłośnie. Drugą opuść z cichym puch i zamień dłonie rolami.',
    ],
    [
      'Słonko budzi się pod chmurką. Rozłóż palce i powiedz cicho aaa.',
      'Słońce bawi się z chmurką. Otwórz dłoń z cichym aaa, potem zwiń ją bezgłośnie.',
      'Słońce suszy kałużę. Gdy rozkładasz palce, powiedz aaa, a gdy je zwijasz, powiedz plum. Powtórz, tym razem zwijając palce wolniej.',
    ],
    [
      'Mgła otula pagórek. Przesuń łagodnie dłoń i zamrucz cicho.',
      'Mgła wędruje po łące. Przesuwaj powoli dłonie na boki i mrucz coraz ciszej.',
      'Mgła znika i wraca. Rozsuń trochę dłonie, mrucząc coraz ciszej. Zsuń je powoli, a na koniec szepnij buu.',
    ],
  ],
  'bez-orkiestra': [
    [
      'Otwórz dłoń jak kaczy dzióbek i powiedz cicho kwa.',
      'Otwórz dłoń jak dzióbek, powiedz kwa i zamknij dzióbek bezgłośnie.',
      'Jedna dłoń mówi kwa, druga kwik, teraz zamień ich głosy.',
    ],
    [
      'Czas na trąbkę komara. Zakręć paluszkiem i zabzycz cichutko.',
      'Komar stroi trąbkę. Kręć palcem małe kółka i bzycz coraz ciszej.',
      'Komar ma dwie trąbki. Gdy kręcisz kółka jednym palcem, bzycz, a przy drugim mrucz. Spróbuj zmienić trąbkę trzy razy.',
    ],
    [
      'Żaba gra na bębenku. Porusz kciukiem i powiedz cicho kum.',
      'Żabi bębenek ma czkawkę. Przy ruchu kciuka powiedz kum, przy ruchu małego palca hik.',
      'Dwa żabie bębenki dzielą się głosem. Unoś kciuki na zmianę, dodając ciche kum tylko do jednego. Potem oddaj głos drugiemu bębenkowi.',
    ],
    [
      'W orkiestrze dzwoni malutki dzwonek. Porusz dłonią i powiedz cichutko dzyń.',
      'Dzwonek ma własne echo. Porusz dłonią i powiedz cicho dzyń. Powtórz ten sam gest i powiedz dzyń jeszcze ciszej.',
      'Dzwonek uczy echo sztuczek. Porusz dłonią i powiedz dzyń, a drugą powtórz gest bezgłośnie. Zamień role, żeby teraz zabrzmiało tylko echo.',
    ],
    [
      'Dyrygentem jest kot. Unieś lekko palec i zamrucz jak kotek.',
      'Kot dyryguje orkiestrą. Gdy palec idzie w górę, zamrucz cicho. Gdy opada, przerwij mruczenie.',
      'Koci dyrygent zaprosił kaczkę. Na jeden wyprostowany palec zamrucz, na dwa powiedz kwa. Pokaż dwa palce, potem jeden, a na końcu schowaj oba.',
    ],
  ],
};

export const WIECZOR = ['bez-wieczor', 'Do snu', 'Zur Ruhe', '🌙'];
const DOBRANOC = 'Dobranoc! Odpoczywaj spokojnie. Do jutra!';
const SPOKOJNIE = [
  'Dziękuję za wspólną zabawę. Usiądźmy wygodnie.',
  'Dobrze nam tak razem. Mamy chwilę na odpoczynek.',
  'Łapki już odpoczywają. Nic więcej nie trzeba.',
  'Dziękuję za tę chwilkę. Teraz posłuchajmy ciszy.',
  'Miło mi tu z tobą. Zostawmy chwilę na ciszę.',
];

// Skrót drogi BA z „Dwóch miseczek księżyca” 5B, 95980aed, bez pytań wymagających wyboru.
const BAJKA = [
  'Na nocnym stoliku stała błękitna miseczka z wodą. W środku pływał księżyc. Okrągły jak guzik od mojej piżamy.',
  'Myszka Tula leżała w łóżku pod oknem. Jej brat, Tupek, miał łóżko obok półki. On też chciał widzieć księżyc.',
  'Tula podniosła małe lusterko. W lusterku zobaczyłem własny nos. Potem kawałek nieba i księżyc.',
  'Tula przysunęła poduszkę do ściany. Zrobiła miejsce dla brata. A gdyby tak dać księżycowi drugą miseczkę?',
  'Obok błękitnej postawiłem żółtą. Tula nabrała łyżeczkę wody z błękitnej miseczki. Tupek przeniósł następną.',
  'Woda się uspokoiła. W błękitnej miseczce kołysał się cały księżyc. W żółtej też cały.',
];

const ZADANIA = {
  'bez-slady': [
    'Zrób palcem na dłoni małe ślady myszki.',
    'Teraz zając! Dwa palce razem przeskakują z miejsca na miejsce.',
    'Kto zostawił długą kreskę? To ogonek. Przesuń palcem po dłoni.',
    'Dwie kropki i kreska. Pokaż na dłoni, którędy szła myszka.',
    'Spada świeży śnieg. Przykryj ślady drugą dłonią i odpocznij.',
  ],
  'bez-sople': [
    'Dotknij kciukiem palca, jak sopla. Dzyń!',
    'Drugi sopel gra plum. Dotknij kciukiem innego palca.',
    'Kropelki grają po kolei. Pokaż palcami dzyń, potem plum.',
    'Teraz odwrotnie. Plum, dzyń, dzyń. Który palec gra dwa razy?',
    'Wymyśl melodię dla dwóch sopli. Na koniec pozwól dłoniom odpocząć.',
  ],
  'bez-zaspa': [
    'Schowaj kciuk w dłoni jak nasionko pod śniegiem.',
    'Słońce grzeje zaspę. Otwórz dłoń odrobinkę. Widzisz już nasionko?',
    'Pokaż jeden palec. Z nasionka wyrasta pierwszy listek.',
    'Dołącz drugi palec. Wiatr kołysze dwoma listkami, raz w lewo, raz w prawo.',
    'Śnieg stopniał. Rozłóż palce jak płatki kwiatu. Jaki ma kolor w twojej wyobraźni?',
  ],
  [WIECZOR[0]]: [
    'Pokaż dłońmi okrągły księżyc.',
    'Zwiń dłonie w miseczkę. Zakołysz nią lekko, a potem pozwól jej odpocząć.',
    'Dwa paluszki to wąsiki myszki. Porusz nimi i ułóż dłonie wygodnie. Posłuchaj bajki o dwóch miseczkach księżyca.',
    ...BAJKA,
    'Tula przykryła bratu łapki. Tupek przykrył jej ogonek. Odpocznijmy razem w ciszy.',
  ],
  ...RUCH,
  'bez-kolory': [
    'Wypatrz z miejsca coś zielonego w pokoju.',
    'A teraz coś żółtego jak słoneczko. Jeśli nic nie widać, wyobraź sobie banana.',
    'Gdzie się schował niebieski kolor? Szukaj samymi oczami.',
    'Moje uszy są czarne. Rozejrzyj się za czymś w kolorze moich uszu.',
    'Na koniec wybierz ulubiony kolor. Poszukaj go w pokoju albo wymyśl zabawkę w tym kolorze.',
  ],
  'bez-dzwieki': [
    'Miau, miau! Kto tak mruczy?',
    'Kwacze mi coś w brzuszku. Kwa, kwa! Kto to?',
    'Tik tak, tik tak. Co tak tyka na ścianie?',
    'Hau, hau! Kto tak szczeka?',
    'Bzz, bzz! Kto tak bzyczy nad kwiatkiem?',
  ],
  'bez-echo': [
    'Pomachaj łapką na powitanie tak jak ja!',
    'Jestem zajączkiem. Pokazuję dłońmi długie uszy. Teraz twoja kolej.',
    'Jestem kaczuszką. Z dłoni robię dziób i mówię kwa, kwa!',
    'Palcami stukam lekko o kolano. Kap, kap, kap. Teraz twój deszczyk.',
    'Robię śmieszną minę. Nadymam policzki i już się śmieję. Wymyśl swoją minę.',
  ],
  'bez-oddech': [
    'Usiądź wygodnie i oddychaj tak, jak ci miło.',
    'Wyobraź sobie kwiatek. Powąchaj go lekko i swobodnie wypuść powietrze.',
    'Na łapce mam piórko na niby. Przy zwykłym wydechu piórko lekko się porusza.',
    'Płynie chmurka. Oddychaj po swojemu i pomyśl, dokąd ona płynie.',
    'Moje łapki odpoczywają. Możesz oprzeć dłonie na kolanach i spokojnie pooddychać.',
  ],
  'bez-porzadki': [
    'Masz minutę na odłożenie lekkiej zabawki obok ciebie. Bez pośpiechu!',
    'Minuta na pluszaka. Jeśli jest pod ręką, ułóż go wygodnie.',
    'Teraz minuta dla kredek. Te obok ciebie mogą wrócić do pudełka.',
    'Minuta na mały klocek. Jeśli jest blisko, odłóż go do innych klocków.',
    'Ostatnia minuta. Zerknij z miejsca, co już jest na swoim miejscu. Reszta może poczekać.',
  ],
};

const DZWIEKI = [
  ['kot', 'kotek', 'kotek mruczy', 'miau', 'miau miau', 'miauczy kot', 'słyszę kota'],
  ['kaczka', 'kaczuszka', 'kaczor', 'kwa', 'kwa kwa'],
  ['zegar', 'zegarek', 'budzik', 'tik tak', 'tik tak tik tak'],
  ['pies', 'piesek', 'piesek szczeka', 'hau', 'hau hau'],
  ['pszczoła', 'pszczółka', 'trzmiel', 'mucha', 'bzz', 'bzz bzz'],
];
const ODPOWIEDZI = ['To kotek!', 'To kaczka!', 'To zegar!', 'To piesek!', 'Może to być pszczoła!'];
const POCHWALY = [
  'Brawo za próbę! Teraz chwila dla ciebie.',
  'Podoba mi się, że próbujesz. Odpocznijmy chwilkę.',
  'Piątka za próbę! Mamy jeszcze chwilę.',
  'Brawo, każda próba się liczy. Zróbmy małą przerwę.',
  'Jak miło, że próbujesz! Odetchnijmy chwilkę.',
];
const KONIEC = 'Kończymy zabawę. Dziękuję za wspólny czas!';
const CZAS = 'Minęło pięć minut. Brawo za próbę! Pora odpocząć.';
const ODPOCZYNEK = 'Zrobimy sobie przerwę. Jeśli chcesz, posłuchaj przez chwilę ciszy.';
const BEZ_OCENY = 'Możemy dalej odpoczywać.';
const PAUZA = { odpoczynek: true, poziomGry: 1, nastepnyPoziom: 1 };
const PRZERWA = 'Zróbmy przerwę.';
const START = 'Gramy pięć minut.';
const SPACER = 'Pięć minut zabawy, patrz przed siebie, kroki tylko z dorosłym po wolnej podłodze lub na siedząco palcami.';
const SYGNAL = 'Po sygnale mów gotowe lub stop.';

export function runda(nazwa) {
  if (typeof nazwa !== 'string') return null;
  const [gra, nr = '0', ...reszta] = nazwa.split(':');
  if (reszta.length || !Object.hasOwn(ZADANIA, gra) || !/^\d$/.test(nr) || Number(nr) >= ZADANIA[gra].length) return null;
  return { gra, nr: Number(nr) };
}

function odpowiedz(m, tekst, tryb, rundaGry = null, opcje = {}) {
  const r = sprawdzOdpowiedz(tekst, { wiek: m.wiek });
  if (!r.ok || r.tekst !== tekst) { tekst = PRZERWA; tryb = 'koniec'; opcje = {}; }
  return m.mow(tekst, { zrodlo: 'bez-ekranu', bezEkranu: tryb, rundaGry, ...opcje, gest: 'kiwnij', prywatne: true });
}

function zagadka(gra, nr, glos = false, poziom = 1) {
  // Po minucie rozwiązanie też usłyszy dziecko, które nie używa mikrofonu.
  const start = gra === WIECZOR[0] ? 'Za dziesięć minut powiemy sobie dobranoc.' : Object.hasOwn(POKOJ, gra) ? SPACER : START;
  const przed = !nr ? start + (glos ? ' ' + SYGNAL : '') + ' ' : gra === 'bez-dzwieki' ? ODPOWIEDZI[nr - 1] + ' ' : '';
  const zadanie = ZADANIA[gra][nr];
  return przed + (Array.isArray(zadanie) ? zadanie[poziom - 1] : zadanie);
}

export function zadanieBezEkranu(m, nazwa) {
  // Wyłącznie dwie karty ostatniego zadania. Żaden fragment wejścia nie staje się tekstem.
  if (typeof nazwa === 'string' && nazwa.startsWith('bez-karta:')) {
    const karta = /^bez-karta:(bez-[a-z]+:[0-9]):([01])$/.exec(nazwa);
    const odp = m.ostatnie?.odp;
    if (karta && karta[0] === nazwa && karta[1] === odp?.rundaGry &&
        (karta[2] === '1' || (odp.bezEkranu === 'zadanie' && !odp.odpoczynek))) {
      const wynik = probaBezEkranu(m, karta[1], karta[2] === '0' ? 'Gotowe' : 'Powtórz');
      if (wynik) return wynik;
    }
    return odpowiedz(m, PRZERWA, 'koniec');
  }
  if (nazwa === 'bez-dobranoc') return odpowiedz(m, DOBRANOC, 'koniec', null, { koniec: true });
  if (nazwa === 'bez-rozwiazanie') return odpowiedz(m, ODPOWIEDZI[4] + ' ' + CZAS, 'koniec');
  if (nazwa === 'bez-koniec' || nazwa === 'bez-czas') {
    return odpowiedz(m, nazwa === 'bez-czas' ? CZAS : KONIEC, 'koniec');
  }
  const krok = runda(nazwa);
  if (!krok) return;
  if (m.ostatniaMinuta) return odpowiedz(m, PRZERWA, 'koniec');
  const { gra, nr } = krok;
  if (gra === WIECZOR[0]) {
    return odpowiedz(m, zagadka(gra, nr, nazwa.endsWith(':0')), 'zadanie', gra + ':' + nr,
      { bajkaWieczorna: nr >= 3 && nr < 3 + BAJKA.length });
  }
  const przed = m.ostatnie?.odp;
  const poprzednia = runda(przed?.rundaGry);
  // Tylko poprzednia wypowiedź. Bez profilu, zachowywania wyników ani oceny na podstawie ciszy.
  const ciag = poprzednia?.gra === gra && poprzednia.nr < nr;
  const poczatek = m.wiek >= 10 ? 3 : m.wiek >= 8 ? 2 : 1;
  const poziomGry = ciag ? (przed.nastepnyPoziom ?? przed.poziomGry ?? poczatek) : poczatek;
  const przedRunda = ciag ? (przed.trudnosci ?? 0) : 0;
  if (przedRunda >= 2 && Object.hasOwn(RUCH, gra)) {
    return odpowiedz(m, ODPOCZYNEK, 'zadanie', gra + ':' + nr, PAUZA);
  }
  return odpowiedz(m, zagadka(gra, nr, nazwa.endsWith(':0'), poziomGry), 'zadanie',
    gra + ':' + nr, Object.hasOwn(RUCH, gra) ? { poziomGry, przedRunda, trudnosci: przedRunda } : {});
}

// Wywołuje Mozg po swoich regułach i Czujce. Nie twórz czeka.typ = 'scenka'.
// Pojedyncze słowo o zagrożeniu ma przejść tak samo jak w zwykłej rozmowie.
export function probaBezEkranu(m, nazwa, tekst) {
  const krok = runda(nazwa);
  if (!krok || m.ostatniaMinuta || m.czeka || m.sprawa || m.niepewne || m.obcy) return;
  const ostatnia = m.ostatnie?.odp;
  if (ostatnia?.rundaGry !== nazwa || !['zadanie', 'proba'].includes(ostatnia.bezEkranu)) return;
  const t = uprosc(tekst);
  const { gra, nr } = krok;
  if (/^(stop|stopp|koniec|juz koniec|konczymy|konczymy zabawe|koniec zabawy|dosc|dosyc|nie chce|nie|wystarczy|przestan)$/.test(t)) return odpowiedz(m, KONIEC, 'koniec');
  const { poziomGry, przedRunda, trudnosci } = ostatnia;
  if (/^(powtorz|jeszcze raz|powiedz jeszcze raz)$/.test(t)) {
    if (ostatnia.odpoczynek) return odpowiedz(m, ODPOCZYNEK, 'zadanie', nazwa, PAUZA);
    if (!poziomGry) return zadanieBezEkranu(m, nr ? nazwa : gra);
    // Powtarzamy to samo polecenie. Dopiero następne może być prostsze.
    return odpowiedz(m, zagadka(gra, nr, false, poziomGry), 'zadanie', nazwa,
      { poziomGry, przedRunda, trudnosci, nastepnyPoziom: Math.max(1, poziomGry - 1) });
  }
  const proba = /^(gotowe|ok|juz|jest|tak|tak jest|widze|widzialem|widzialam|mam|mam to|nie znalazlem|nie znalazlam|udalo sie|sprobowalam|sprobowalem|probuje|nie wiem|nie udalo sie|nie ma|zrobione|zrobione juz|dalej|pomijam)$/u.test(t);
  const dzwiek = gra === 'bez-dzwieki' && DZWIEKI.some(l => l.some(s => uprosc(s) === t.replace(/^(?:to jest |to |jest |chyba )/u, '')));
  const kolor = gra === 'bez-kolory' && /^(?:(?:widze|mam|to jest|to) )?(?:zielon|zolt|niebiesk|czarn|czerwon|rozow|fioletow|bial)(?:y|i|a|e|ie)$/.test(t);
  const odglos = (gra === 'bez-pogoda' && /^(kap|plum|szu|puch|aaa|mrr+)( (kap|plum|szu|puch|aaa|mrr+))*$/.test(t)) ||
    (gra === 'bez-orkiestra' && /^(kwa|kwik|bzz+|kum|hik|dzyn|mrr+)( (kwa|kwik|bzz+|kum|hik|dzyn|mrr+))*$/.test(t));
  if (!proba && !dzwiek && !kolor && !odglos) return;
  if (ostatnia.odpoczynek) return odpowiedz(m, BEZ_OCENY, 'proba', nazwa, PAUZA);
  if (gra === WIECZOR[0]) return odpowiedz(m, SPOKOJNIE[nr % SPOKOJNIE.length], 'proba', nazwa);
  const pochwala = gra === 'bez-dzwieki' ? 'Brawo za próbę! ' + ODPOWIEDZI[nr] : POCHWALY[nr];
  if (!poziomGry) return odpowiedz(m, pochwala, 'proba', nazwa);
  const latwiej = /^(nie wiem|nie udalo sie|nie ma|nie znalazlem|nie znalazlam|pomijam)$/.test(t);
  const trudniej = odglos || /^(gotowe|udalo sie|zrobione|zrobione juz)$/.test(t);
  const zmiana = latwiej ? -1 : trudniej ? 1 : 0;
  const nastepnyPoziom = Math.max(1, Math.min(3, poziomGry + zmiana));
  // Dwie odpowiedzi w tej samej minucie nie tworzą dwóch trudnych rund.
  const wynik = latwiej ? przedRunda + 1 : trudniej ? 0 : trudnosci;
  return odpowiedz(m, pochwala, 'proba', nazwa, { poziomGry, nastepnyPoziom, przedRunda, trudnosci: wynik });
}

export function kwestieBezEkranu() {
  return [ODPOCZYNEK, BEZ_OCENY, DOBRANOC, ...SPOKOJNIE, KONIEC, CZAS, ODPOWIEDZI[4] + ' ' + CZAS, PRZERWA, ...POCHWALY, ...ODPOWIEDZI.map(t => 'Brawo za próbę! ' + t),
    ...Object.keys(ZADANIA).flatMap(gra => Object.hasOwn(RUCH, gra)
      ? [1, 2, 3].map(p => zagadka(gra, 0, true, p)) : zagadka(gra, 0, true)),
    ...Object.keys(ZADANIA).flatMap(gra => ZADANIA[gra].flatMap((r, i) =>
      Array.isArray(r) ? r.map((_, j) => zagadka(gra, i, false, j + 1)) : zagadka(gra, i)))];
}
