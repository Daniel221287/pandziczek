// Druga półka bajek z wyborami. Zasady jak w zabawy.js: dwie drogi w każdej scenie, każda prowadzi do końca, nikt się nie boi i nikt nie jest wyśmiewany.
// `s` to słowa, po których poznajemy, o czym ma być bajka („opowiedz bajkę o smoku”): początki słów, „=” całe słowo.
export const BAJKI_NOWE = [
  { id: 'smok', tytul: 'Smok, który kichał bąbelkami', o: '🐉', od: 3, s: 'smok|smocz|=babelki|babelk', sceny: {
    start: { t: 'W jaskini za moim domkiem zamieszkał mały smok. Chciał ziać ogniem jak duże smoki, ale z noska leciały mu tylko bąbelki! Co z nim robimy?', n: 'zdziwienie', g: 'glowka', o: '🐉🫧', w: [['Dajemy mu ciepłej zupy 🍲', 'zupa', 'zup|ciepl'], ['Idziemy z nim na łąkę 🌼', 'laka', '=lake|=laka|idzi']] },
    zupa: { t: 'Smok zjadł całą miskę zupy i poprosił o dokładkę. Potem zakręciło go w nosku. A, a, apsik! I cała kuchnia była w bąbelkach. Hihihi!', n: 'smiech', g: 'chichot', o: '🍲🫧', d: 'jezyk' },
    laka: { t: 'Na łące smok kichnął raz, drugi i trzeci. Biedronki wskakiwały na bąbelki i latały na nich jak w balonikach!', n: 'radosc', g: 'podskok', o: '🌼🐞', d: 'jezyk' },
    jezyk: { t: 'Nagle przybiegł jeżyk i zawołał: ojej, ojej! Mieliśmy piknik, a tu wszędzie rozlał się dżem! Jak pomoże mały smok?', n: 'zdziwienie', o: '🦔🍓', w: [['Zrobi górę piany 🫧', 'piana', 'pian|=gore'], ['Pomacha skrzydłami 💨', 'skrzydla', 'skrzyd|pomach|macha']] },
    piana: { t: 'Smok nabrał powietrza i wypuścił całą górę piany. Raz, dwa i po dżemie! Talerzyki aż błyszczały.', n: 'duma', g: 'brawo', o: '🫧✨', d: 'koniec' },
    skrzydla: { t: 'Smok zamachał skrzydłami tak mocno, że okruszki poleciały prosto do wróbelków. A dżem? Dżem zlizałem ja. Mniam!', n: 'smiech', g: 'chichot', o: '💨🐦', d: 'koniec' },
    koniec: { t: 'Od tego dnia wszyscy prosili smoka o bąbelki, a o ogniu nikt już nie pamiętał. Czasem najfajniejsze jest właśnie to, co mamy trochę inne! Koniec bajeczki.', n: 'duma', g: 'kiwnij', o: '🐉❤️', koniec: 1 } } },

  { id: 'rakieta', tytul: 'Rakieta z kartonu', o: '🚀', od: 3, s: 'kosmos|kosmic|kosmit|kosmon|astronau|rakiet|planet|ksiezyc|=ufo', sceny: {
    start: { t: 'Znalazłem wielki karton i zrobiłem z niego rakietę. Pstryk, pas zapięty! Trzy, dwa, jeden, start! Dokąd lecimy?', n: 'radosc', g: 'podskok', o: '📦🚀', w: [['Na Księżyc 🌙', 'ksiezyc', 'ksiezyc'], ['Na planetę z lodów 🍦', 'lody', 'planet|=lodow|=lody']] },
    ksiezyc: { t: 'Na Księżycu wszystko waży mniej, więc skakałem wysoko jak piłeczka. Hop! Hop! Nagle zza kamyka ktoś zachichotał.', n: 'smiech', g: 'podskok', o: '🌙👣', d: 'kosmita' },
    lody: { t: 'Cała planeta była z lodów truskawkowych. Zrobiłem jeden krok i zjechałem na brzuszku aż na sam dół. Hihihi! A na dole ktoś już czekał.', n: 'smiech', g: 'chichot', o: '🍦🍓', d: 'kosmita' },
    kosmita: { t: 'To był malutki zielony kosmita. Miał smutną minkę, bo jego latający spodek nie chciał ruszyć. Jak mu pomagamy?', n: 'troska', g: 'przechyl', o: '👽🛸', w: [['Szukamy zgubionej śrubki 🔦', 'srubka', 'srub|szuk|zgub'], ['Śpiewamy mu piosenkę 🎵', 'piosenka', 'spiew|piosen']] },
    srubka: { t: 'Szukaliśmy pod każdym kamykiem. A śrubka siedziała w moim futerku! Kosmita ją przykręcił i spodek zamruczał jak kotek.', n: 'smiech', g: 'glowka', o: '🔧🛸', d: 'koniec' },
    piosenka: { t: 'Zaśpiewałem: la, la, la! Kosmita śmiał się tak mocno, że brzuszkiem wcisnął zielony guzik. Bzzz! I spodek ruszył.', n: 'smiech', g: 'chichot', o: '🎵🛸', d: 'koniec' },
    koniec: { t: 'Kosmita pomachał trzema łapkami i poleciał do domu. Ja też wróciłem, bo w kosmosie bardzo burczy w brzuszku. Koniec bajeczki!', n: 'radosc', g: 'pomachaj', o: '👽👋', koniec: 1 } } },

  { id: 'korona', tytul: 'Księżniczka i zaginiona korona', o: '👑', od: 3, s: 'ksiezni|ksiaz|ksieci|krolew|=krol|=krolu|=krola|krolow|=zamek|=zamku|rycerz|koron|=zabka|=zabie|=zabce', sceny: {
    start: { t: 'W zamku na górce mieszkała księżniczka Malina. Wieczorem miał być bal, a tu ojej, zginęła korona! Gdzie szukamy?', n: 'zdziwienie', g: 'glowka', o: '🏰👑', w: [['W ogrodzie 🌷', 'ogrod', 'ogrod'], ['W kuchni 🍰', 'kuchnia', 'kuchni']] },
    ogrod: { t: 'W ogrodzie były odciski małych kaloszy. To moje, zawołała księżniczka, rano sadziłam tu marchewki! A przy marchewkach coś błysnęło.', n: 'zdziwienie', o: '🥕✨', d: 'zabka' },
    kuchnia: { t: 'W kuchni piekł się tort wysoki aż do lampy. Kucharz powiedział: korony nie widziałem, ale coś rechocze pod oknem!', n: 'smiech', o: '🍰👂', d: 'zabka' },
    zabka: { t: 'Rech, rech! Przy fontannie siedziała żabka. A na czym siedziała? Na koronie! Co robimy?', n: 'smiech', g: 'chichot', o: '🐸👑', w: [['Grzecznie prosimy 💬', 'prosba', 'prosi|grzecz'], ['Proponujemy zamianę 🎁', 'zamiana', 'propon|zamian']] },
    prosba: { t: 'Księżniczka ukucnęła i powiedziała: proszę, oddasz mi koronę? Och, zarechotała żabka, a ja myślałam, że to stołeczek! I od razu oddała.', n: 'radosc', g: 'kiwnij', o: '🐸💬', d: 'koniec' },
    zamiana: { t: 'Przynieśliśmy żabce mięciutką poduszkę. Usiadła, podskoczyła i powiedziała: wygodniejsza niż korona! I zamiana gotowa.', n: 'radosc', g: 'brawo', o: '🐸🎁', d: 'koniec' },
    koniec: { t: 'Na balu tańczyli wszyscy: księżniczka w kaloszach, żabka na poduszce, a ja deptałem sobie po łapkach. Hihihi! Koniec bajeczki.', n: 'smiech', g: 'podskok', o: '👑🎵', koniec: 1 } } },

  { id: 'dinozaur', tytul: 'Dinozaur, który zaspał na śniadanie', o: '🦕', od: 3, s: 'dinoz|=dino|=dinusiu|tyranoz|tricerat', sceny: {
    start: { t: 'Rano ktoś zapukał w moje okno. Puk, puk! To był dinozaur z bardzo długą szyją. Zaspał i nie zdążył na śniadanie. Co mu dajemy?', n: 'zdziwienie', g: 'glowka', o: '🦕🪟', w: [['Wielką miskę sałaty 🥗', 'salata', 'salat|misk'], ['Naleśniki 🥞', 'nalesniki', 'nalesn']] },
    salata: { t: 'Dinozaur schrupał sałatę, potem ogórka, a potem popatrzył na mój bambus. O nie, bambus jest mój! No dobrze, jeden listek.', n: 'smiech', g: 'przechyl', o: '🥗🎋', d: 'zabawa' },
    nalesniki: { t: 'Podrzuciłem naleśnik tak wysoko, że wylądował dinozaurowi na głowie. Wyglądał jak czapeczka! Hihihi!', n: 'smiech', g: 'chichot', o: '🥞🦕', d: 'zabawa' },
    zabawa: { t: 'Po śniadaniu dinozaur chciał się pobawić, ale nie mieścił się na huśtawce. W co się bawimy?', n: 'radosc', o: '🌳🦕', w: [['W zjeżdżalnię z jego szyi 🎢', 'zjezdzalnia', 'zjezdz|szyi'], ['W chowanego 🌳', 'chowany', 'chowan']] },
    zjezdzalnia: { t: 'Wdrapałem się wysoko i ziuuu, zjechałem po długiej szyi prosto w stertę liści! I jeszcze raz, ziuuu!', n: 'radosc', g: 'podskok', o: '🦕🍂', d: 'koniec' },
    chowany: { t: 'Dinozaur schował się za małym drzewkiem i zamknął oczy. Myślał, że wtedy go nie widać! Szukałem bardzo długo, na niby. A kuku!', n: 'smiech', g: 'chichot', o: '🌳👀', d: 'koniec' },
    koniec: { t: 'Wieczorem dinozaur ziewnął tak szeroko, że zdmuchnął mi słuchawki. Pomachał ogonem i poszedł spać do swojej bajki. Koniec bajeczki!', n: 'pogoda', g: 'pomachaj', o: '🦕💤', koniec: 1 } } },

  { id: 'piraci', tytul: 'Skarb kapitana Kluski', o: '🏝️', od: 4, s: 'pirat|pirac|skarb|statek|statk|=morzu|=morze|kapitan|=wyspie|=wyspa|zeglar|marynarz', sceny: {
    start: { t: 'Zostałem piratem! Mój statek był z kanapy, a żagiel z koca. W butelce pływała mapa skarbu. Dokąd płyniemy najpierw?', n: 'duma', g: 'brawo', o: '⛵🗺️', w: [['Na Wyspę Papug 🦜', 'papugi', 'papug|wysp'], ['Do Jaskini Echa 📣', 'jaskinia', 'jaskin|=echa|=echo']] },
    papugi: { t: 'Papugi powtarzały każde moje słowo. Powiedziałem: dzień dobry! A one: dobry, dobry, dobry! Jedna szepnęła: skarb jest pod palmą.', n: 'smiech', g: 'chichot', o: '🦜🌴', d: 'krab' },
    jaskinia: { t: 'W jaskini zawołałem: halo! A echo odpowiedziało: alo, alo, alo! Na ścianie ktoś narysował palmę i krzyżyk.', n: 'zdziwienie', g: 'glowka', o: '📣🌴', d: 'krab' },
    krab: { t: 'Pod palmą stała skrzynia, a na niej siedział krab. Klap, klap szczypcami! Powiedział: otworzę, jeśli mnie rozśmieszysz. Co robimy?', n: 'zdziwienie', o: '🌴🦀', w: [['Robimy śmieszną minę 😜', 'mina', '=mine|=mina|smieszn'], ['Tańczymy taniec pandy 💃', 'taniec', 'tancz|taniec']] },
    mina: { t: 'Zrobiłem najśmieszniejszą minę świata: policzki jak baloniki i jedno uszko na bok. Krab śmiał się tak, że aż usiadł!', n: 'smiech', g: 'glowka', o: '😜🦀', d: 'koniec' },
    taniec: { t: 'Zatańczyłem, zaplątałem się we własne łapki i bęc! Krab klaskał szczypcami i wołał: jeszcze, jeszcze!', n: 'smiech', g: 'podskok', o: '💃🦀', d: 'koniec' },
    koniec: { t: 'W skrzyni nie było złota. Były kredki, piłka i ciasteczka dla całej załogi! Bo najlepszy skarb to taki, którym można się podzielić. Koniec bajeczki!', n: 'duma', g: 'brawo', o: '🍪⚽', koniec: 1 } } },

  { id: 'miau', tytul: 'Kotek, który zgubił miau', o: '🐱', od: 3, s: '=kot|=kocie|kotk|kotec|=koty|kociak|=pies|=psie|=psy|piesk|zwierz', sceny: {
    start: { t: 'Mały kotek obudził się i chciał powiedzieć: miau! A tu nic, cisza. Miau się zgubiło! Kogo pytamy o pomoc?', n: 'zdziwienie', g: 'przechyl', o: '🐱❓', w: [['Pieska 🐶', 'piesek', 'pies'], ['Krówkę 🐮', 'krowka', 'krow']] },
    piesek: { t: 'Piesek powiedział: weź moje hau! Kotek spróbował: hau? Wszystkie gołębie aż się obejrzały. Nie, to nie to!', n: 'smiech', g: 'chichot', o: '🐶🐦', d: 'plotek' },
    krowka: { t: 'Krówka powiedziała: weź moje muuu! Kotek spróbował: muuu? Wyszło tak grubo, że sam się zdziwił. Nie, to nie to!', n: 'smiech', g: 'chichot', o: '🐮🎵', d: 'plotek' },
    plotek: { t: 'Kotek usiadł na płotku i spuścił uszka. Co mu podpowiemy?', n: 'troska', g: 'przechyl', o: '🐱🌿', w: [['Żeby się porządnie przeciągnął 🙆', 'przeciaga', 'przeciag|porzad'], ['Żeby poszedł do mamy 🐈', 'mama', '=mamy|=mama|poszedl']] },
    przeciaga: { t: 'Kotek wyciągnął łapki daleko do przodu, a ogonek wysoko do góry. Ziewnął szeroko i z tego ziewnięcia wyskoczyło głośne: miau!', n: 'radosc', g: 'podskok', o: '🐱🎉', d: 'koniec' },
    mama: { t: 'Mama kotka przytuliła go i polizała po uszku. Zrobiło mu się tak miło, że zamruczał: mrrr. A zaraz potem samo wyskoczyło: miau!', n: 'radosc', g: 'kiwnij', o: '🐈❤️', d: 'koniec' },
    koniec: { t: 'Miau cały czas było w środku, tylko musiało się obudzić. Kotek obszedł całe podwórko i każdemu powiedział: miau, dzień dobry! Koniec bajeczki.', n: 'duma', g: 'pomachaj', o: '🐱☀️', koniec: 1 } } },

  { id: 'detektyw', tytul: 'Detektyw Pandziczek i znikające pierogi', o: '🔍', od: 5, s: 'detekt|tajemni|sledzt|zagink|znika', sceny: {
    start: { t: 'Wieczorem zostawiłem na stole dziesięć pierogów. Rano było ich siedem! Zakładam czapkę detektywa. Od czego zaczynamy śledztwo?', n: 'zdziwienie', g: 'glowka', o: '🥟❓', w: [['Badamy ślady na podłodze 🔍', 'slady', 'slad|badam|podlog'], ['Pytamy świadków 🦉', 'swiadkowie', 'swiadk|pytam']] },
    slady: { t: 'Na podłodze była mąka, a w niej odciski łapek. Przyłożyłem swoją. Pasowała idealnie! Zapisałem w notesie: sprawca ma duże, okrągłe łapki.', n: 'zdziwienie', o: '🐾📝', d: 'plan' },
    swiadkowie: { t: 'Sowa zza okna powiedziała: w nocy ktoś chodził po kuchni. Miał zamknięte oczy i różowe słuchawki. Zapisałem w notesie: sprawca ma dobry gust.', n: 'zdziwienie', o: '🦉📝', d: 'plan' },
    plan: { t: 'Ulepiłem nowe pierogi i postawiłem je na stole. Teraz trzeba przyłapać sprawcę! Jaki mamy plan?', n: 'duma', o: '🥟🕵️', w: [['Ustawiamy aparat 📷', 'aparat', 'ustaw|aparat'], ['Wieszamy dzwoneczek 🔔', 'dzwonek', 'wiesz|dzwon']] },
    aparat: { t: 'Rano obejrzałem zdjęcia. Wielka puchata panda szła przez sen prosto do talerza. Zaraz, zaraz. Przecież to ja!', n: 'zdziwienie', g: 'sluchawki', o: '📷🐼', d: 'koniec' },
    dzwonek: { t: 'W środku nocy zrobiło się: dzyń, dzyń! Otworzyłem oczy, a w łapce trzymałem pieroga. Zaraz, zaraz. Przecież to ja!', n: 'zdziwienie', g: 'sluchawki', o: '🔔🐼', d: 'koniec' },
    koniec: { t: 'Sprawa rozwiązana: chodzę przez sen, a drogę pokazuje mi brzuszek! Dobry detektyw sprawdza wszystkich, nawet siebie. Koniec bajeczki!', n: 'smiech', g: 'chichot', o: '🕵️🥟', koniec: 1 } } },
];
