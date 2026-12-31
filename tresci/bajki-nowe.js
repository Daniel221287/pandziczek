// Druga półka bajek z wyborami. Zasady jak w zabawy.js: dwie drogi w każdej scenie, każda prowadzi do końca, nikt się nie boi i nikt nie jest wyśmiewany.
// `s` to słowa, po których poznajemy, o czym ma być bajka („opowiedz bajkę o smoku”): początki słów, „=” całe słowo.
export const BAJKI_NOWE = [
  { id: 'wawel', tytul: 'Smok wawelski i ostre pierogi', o: '🐲', od: 4, s: 'wawel|skub|szewczyk|legend', sceny: {
    start: { t: 'Dawno, dawno temu pod Wawelem mieszkał smok. Co wieczór na cały Kraków niosło się głośne: burrr! Poszliśmy tam z szewczykiem Skubą. Jak wchodzimy do jaskini?', n: 'zdziwienie', o: '🏰🐲', w: [['Na paluszkach 🤫', 'cicho', 'palusz|cich'], ['Z piosenką 🎵', 'glosno', 'piosen|spiew|glosn']] },
    cicho: { t: 'Szliśmy cichutko, krok za krokiem. Nagle: burrr! Skuba aż podskoczył. A to tylko mój brzuszek! Hihihi! Smok wyjrzał i westchnął: mnie też tak burczy.', n: 'smiech', o: '🤫🐼', d: 'glod' },
    glosno: { t: 'Zaśpiewaliśmy: la, la, la! A z jaskini ktoś dośpiewał: burrr! To wcale nie był ryk. To smokowi burczało w brzuchu!', n: 'smiech', o: '🎵🐲', d: 'glod' },
    glod: { t: 'Smok był strasznie głodny. Zjadał ludziom obiady, a raz zjadł nawet kapelusz burmistrza! Skuba szepnął: ugotujmy mu coś specjalnego. Co gotujemy?', n: 'zdziwienie', o: '🐲🎩', w: [['Pierogi z pieprzem 🥟', 'pieprz', 'pierog|pieprz'], ['Zupę z chrzanem 🍲', 'chrzan', 'zup|chrzan']] },
    pieprz: { t: 'Wsypałem do pierogów cały worek pieprzu. Smok połknął sto naraz, zrobił wielkie oczy i... ziuuu! Buchnął ogniem aż do chmur.', n: 'zdziwienie', g: 'podskok', o: '🥟🔥', d: 'koniec-pieprz' },
    chrzan: { t: 'Skuba starł górę chrzanu, aż wszystkim poleciały łzy. Smok wypił cały gar, zrobił się czerwony jak burak i... ziuuu! Buchnął ogniem aż do chmur.', n: 'zdziwienie', g: 'podskok', o: '🍲🔥', d: 'koniec-chrzan' },
    'koniec-pieprz': { t: 'Potem pobiegł do Wisły i pił, pił, pił. Odtąd co niedzielę dostawał pierogi, ale już bez pieprzu! A pod Wawelem do dziś stoi smok z brązu i naprawdę zieje ogniem. Koniec bajeczki!', n: 'duma', o: '🐲🥟', koniec: 1 },
    'koniec-chrzan': { t: 'Potem pobiegł do Wisły i pił, aż rybki zawołały: zostaw trochę dla nas! Odtąd jadł już tylko pomidorową. A pod Wawelem do dziś stoi smok z brązu i naprawdę zieje ogniem. Koniec bajeczki!', n: 'duma', o: '🐲🐟', koniec: 1 } } },

  { id: 'smok', tytul: 'Smok, który kichał bąbelkami', o: '🐉', od: 3, s: 'smok|smocz|=babelki|babelk', sceny: {
    start: { t: 'W jaskini za moim domkiem zamieszkał mały smok. Chciał ziać ogniem jak duże smoki, ale z noska leciały mu tylko bąbelki! Co z nim robimy?', n: 'zdziwienie', g: 'glowka', o: '🐉🫧', w: [['Dajemy mu ciepłej zupy 🍲', 'zupa', 'zup|ciepl'], ['Idziemy z nim na łąkę 🌼', 'laka', '=lake|=laka|idzi']] },
    zupa: { t: 'Smok zjadł całą miskę zupy i poprosił o dokładkę. Potem zakręciło go w nosku. A, a, apsik! I cała kuchnia była w bąbelkach. Hihihi!', n: 'smiech', g: 'chichot', o: '🍲🫧', d: 'jezyk' },
    laka: { t: 'Na łące smok kichnął raz, drugi i trzeci. Biedronki wskakiwały do bąbelków i latały w nich jak w balonikach!', n: 'radosc', g: 'podskok', o: '🌼🐞', d: 'jezyk' },
    jezyk: { t: 'Nagle przybiegł jeżyk i zawołał: ojej, ojej! Mieliśmy piknik, a tu wszędzie rozlał się dżem! Jak pomoże mały smok?', n: 'zdziwienie', o: '🦔🍓', w: [['Zrobi górę piany 🫧', 'piana', 'pian|=gore'], ['Pomacha skrzydłami 💨', 'skrzydla', 'skrzyd|pomach|macha']] },
    piana: { t: 'Smok nabrał powietrza i wypuścił całą górę piany. Raz, dwa i po dżemie! Talerzyki aż błyszczały.', n: 'duma', g: 'brawo', o: '🫧✨', d: 'koniec' },
    skrzydla: { t: 'Smok zamachał skrzydłami tak mocno, że okruszki poleciały prosto do wróbelków. A dżem? Dżem zlizałem ja. Mniam!', n: 'smiech', g: 'chichot', o: '💨🐦', d: 'koniec' },
    koniec: { t: 'Od tego dnia wszyscy prosili smoka o bąbelki, a o ogniu nikt już nie pamiętał. Czasem najfajniejsze jest właśnie to, co mamy trochę inne! Koniec bajeczki.', n: 'duma', g: 'kiwnij', o: '🐉❤️', koniec: 1 } } },

  { id: 'rakieta', tytul: 'Rakieta z kartonu', o: '🚀', od: 3, s: 'kosmos|kosmic|kosmit|kosmon|astronau|rakiet|planet|ksiezyc|=ufo', sceny: {
    start: { t: 'Znalazłem wielki karton i zrobiłem z niego rakietę. Pstryk, pas zapięty! Trzy, dwa, jeden, start! Dokąd lecimy?', n: 'radosc', g: 'podskok', o: '📦🚀', w: [['Na Księżyc 🌙', 'ksiezyc', 'ksiezyc'], ['Na planetę z lodów 🍦', 'lody', 'planet|=lodow|=lody']] },
    ksiezyc: { t: 'Na Księżycu wszystko waży mniej, więc skakałem wysoko jak piłeczka. Hop! Hop! Nagle zza kamyka ktoś głośno westchnął.', n: 'smiech', g: 'podskok', o: '🌙👣', d: 'kosmita' },
    lody: { t: 'Cała planeta była z lodów truskawkowych. Zrobiłem jeden krok i zjechałem na brzuszku aż na sam dół. Hihihi! A na dole ktoś już czekał.', n: 'smiech', g: 'chichot', o: '🍦🍓', d: 'kosmita' },
    kosmita: { t: 'To był malutki zielony kosmita. Miał smutną minkę, bo jego latający spodek nie chciał ruszyć. Jak mu pomagamy?', n: 'troska', g: 'przechyl', o: '👽🛸', w: [['Szukamy zgubionej śrubki 🔦', 'srubka', 'srub|szuk|zgub'], ['Śpiewamy mu piosenkę 🎵', 'piosenka', 'spiew|piosen']] },
    srubka: { t: 'Szukaliśmy wszędzie, nawet pod spodkiem. A śrubka siedziała w moim futerku! Kosmita ją przykręcił i spodek zamruczał jak kotek.', n: 'smiech', g: 'glowka', o: '🔧🛸', d: 'koniec-srubka' },
    piosenka: { t: 'Zaśpiewałem: la, la, la! Kosmita śmiał się tak mocno, że brzuszkiem wcisnął zielony guzik. Bzzz! I spodek ruszył.', n: 'smiech', g: 'chichot', o: '🎵🛸', d: 'koniec-piosenka' },
    'koniec-srubka': { t: 'Kosmita pomachał trzema łapkami i poleciał do domu. A w moim futerku do dziś czasem coś dzwoni. Może jeszcze jedna śrubka? Koniec bajeczki!', n: 'smiech', o: '👽👋', koniec: 1 },
    'koniec-piosenka': { t: 'Kosmita pomachał trzema łapkami i odleciał, nucąc: la, la, la. Teraz tę piosenkę śpiewa cała jego planeta! Koniec bajeczki!', n: 'smiech', o: '👽👋', koniec: 1 } } },

  { id: 'korona', tytul: 'Księżniczka i zaginiona korona', o: '👑', od: 3, s: 'ksiezni|ksiaz|ksieci|krolew|=krol|=krolu|=krola|krolow|=zamek|=zamku|rycerz|koron|=zabka|=zabie|=zabce', sceny: {
    start: { t: 'W zamku na górce mieszkała księżniczka Malina. Wieczorem miał być bal, a tu ojej, zginęła korona! Gdzie szukamy?', n: 'zdziwienie', g: 'glowka', o: '🏰👑', w: [['W ogrodzie 🌷', 'ogrod', 'ogrod'], ['W kuchni 🍰', 'kuchnia', 'kuchni']] },
    ogrod: { t: 'W ogrodzie były odciski małych kaloszy. To moje, zawołała księżniczka, rano sadziłam tu marchewki! A przy marchewkach coś błysnęło.', n: 'zdziwienie', o: '🥕✨', d: 'zabka' },
    kuchnia: { t: 'W kuchni piekł się tort wysoki aż do lampy. Kucharz powiedział: korony nie widziałem, ale coś rechocze pod oknem!', n: 'smiech', o: '🍰👂', d: 'zabka' },
    zabka: { t: 'Rech, rech! Siedziała tam żabka. A na czym siedziała? Na koronie! Co robimy?', n: 'smiech', g: 'chichot', o: '🐸👑', w: [['Grzecznie prosimy 💬', 'prosba', 'prosi|grzecz'], ['Proponujemy zamianę 🎁', 'zamiana', 'propon|zamian']] },
    prosba: { t: 'Księżniczka ukucnęła i powiedziała: proszę, oddasz mi koronę? Och, zarechotała żabka, a ja myślałam, że to stołeczek! I od razu oddała.', n: 'radosc', g: 'kiwnij', o: '🐸💬', d: 'koniec-prosba' },
    zamiana: { t: 'Przynieśliśmy żabce mięciutką poduszkę. Usiadła, podskoczyła i powiedziała: wygodniejsza niż korona! I zamiana gotowa.', n: 'radosc', g: 'brawo', o: '🐸🎁', d: 'koniec-zamiana' },
    'koniec-prosba': { t: 'Na balu żabka siedziała na prawdziwym stołeczku, tuż obok księżniczki. A ja deptałem sobie po łapkach. Hihihi! Koniec bajeczki.', n: 'smiech', o: '👑🎵', koniec: 1 },
    'koniec-zamiana': { t: 'Na balu żabka skakała po swojej nowej poduszce, hop, hop! A ja deptałem sobie po łapkach. Hihihi! Koniec bajeczki.', n: 'smiech', o: '👑🎵', koniec: 1 } } },

  { id: 'dinozaur', tytul: 'Dinozaur, który zaspał na śniadanie', o: '🦕', od: 3, s: 'dinoz|=dino|=dinusiu|tyranoz|tricerat', sceny: {
    start: { t: 'Rano ktoś zapukał w moje okno. Puk, puk! To był dinozaur z bardzo długą szyją. Zaspał i nie zdążył na śniadanie. Co mu dajemy?', n: 'zdziwienie', g: 'glowka', o: '🦕🪟', w: [['Wielką miskę sałaty 🥗', 'salata', 'salat|misk'], ['Naleśniki 🥞', 'nalesniki', 'nalesn']] },
    salata: { t: 'Dinozaur schrupał sałatę, potem ogórka, a potem popatrzył na mój bambus. O nie, bambus jest mój! No dobrze, jeden listek.', n: 'smiech', g: 'przechyl', o: '🥗🎋', d: 'zabawa' },
    nalesniki: { t: 'Podrzuciłem naleśnik tak wysoko, że wylądował dinozaurowi na głowie. Wyglądał jak czapeczka! Hihihi!', n: 'smiech', g: 'chichot', o: '🥞🦕', d: 'zabawa' },
    zabawa: { t: 'Po śniadaniu dinozaur chciał się pobawić, ale nie mieścił się na huśtawce. W co się bawimy?', n: 'radosc', o: '🌳🦕', w: [['W zjeżdżalnię z jego szyi 🎢', 'zjezdzalnia', 'zjezdz|szyi'], ['W chowanego 🌳', 'chowany', 'chowan']] },
    zjezdzalnia: { t: 'Wdrapałem się wysoko i ziuuu, zjechałem po długiej szyi prosto w stertę liści! I jeszcze raz, ziuuu!', n: 'radosc', g: 'podskok', o: '🦕🍂', d: 'koniec-zjezdzalnia' },
    chowany: { t: 'Dinozaur schował się za małym drzewkiem i zamknął oczy. Myślał, że wtedy go nie widać! Szukałem bardzo długo, na niby. A kuku!', n: 'smiech', g: 'chichot', o: '🌳👀', d: 'koniec-chowany' },
    'koniec-zjezdzalnia': { t: 'Wieczorem dinozaur ziewnął tak szeroko, że zdmuchnął mi słuchawki. A ja miałem w futerku pełno liści! Koniec bajeczki!', n: 'smiech', o: '🦕💤', koniec: 1 },
    'koniec-chowany': { t: 'Wieczorem dinozaur znowu zamknął oczy. Ale tym razem naprawdę zasnął. Cii, już go nie szukamy! Koniec bajeczki!', n: 'smiech', o: '🦕💤', koniec: 1 } } },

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
  // Cztery pory roku, święta i wakacje. Dwa wybory na każdej drodze.
  { id: 'wiosna', tytul: 'Kto puka pod trawą', o: '🌱', od: 3, s: 'wiosn|wiosen|krokus', sceny: {
    start: { t: 'Puk, puk! Ziemia w ogródku poruszyła się leciutko. Przyłożyłem ucho do trawy. Kto tam puka?', n: 'zdziwienie', o: '🌱', w: [['Kret 🐾', 'lewo', 'kret'], ['Krokus 🌷', 'prawo', 'krokus']] },
    lewo: { t: 'Kret wytknął nos spod ziemi. Chciał otworzyć drzwi, ale wyszło mu okno.', n: 'radosc', o: '🐾', d: 'wybor' },
    prawo: { t: 'Krokus zwinął płatki w piąstkę. Pukał nią od środka w grudkę ziemi.', n: 'radosc', o: '🌷', d: 'wybor' },
    wybor: { t: 'Tuż obok podskoczyły trzy zielone czubki. Wiosna prosiła o więcej muzyki. Na czym zagramy?', n: 'zdziwienie', o: '🌱', w: [['Na listku 🍃', 'pierwsza', 'list|lisc'], ['Na bębenku 🥁', 'druga', 'beb']] },
    pierwsza: { t: 'Dmuchałem w listek. Fiu, fiu! Każdy czubek rozwinął po jednym listku.', n: 'duma', o: '🍃', d: 'finalA' },
    druga: { t: 'Bum, bum! Trzy czubki wyskoczyły ponad trawę. Każdy miał żółtą trąbkę.', n: 'duma', o: '🥁', d: 'finalB' },
    finalA: { t: 'Teraz wiatr grał na czterech listkach. A ja tańczyłem po trawie na paluszkach. Koniec bajeczki.', n: 'pogoda', o: '🍃', koniec: true },
    finalB: { t: 'Żonkile zagrały mi pobudkę. Obudził się nawet mój drugi kapeć. Koniec bajeczki.', n: 'pogoda', o: '🥁', koniec: true },
  } },

  { id: 'lato', tytul: 'Cień z długimi uszami', o: '🌻', od: 3, s: '=lecie|=lato|letni|slonecznik', sceny: {
    start: { t: 'Latem mój cień dostał uszy długie jak marchewki. Sprawdziłem własne. Nadal okrągłe! Co stoi za mną?', n: 'zdziwienie', o: '🌻', w: [['Zając 🐰', 'lewo', 'zajac|zajecz'], ['Słonecznik 🌻', 'prawo', 'slonecz']] },
    lewo: { t: 'Zając poprawił jedno ucho. Mój cień poprawił je w tej samej chwili.', n: 'radosc', o: '🐰', d: 'wybor' },
    prawo: { t: 'Słonecznik pochylił dwa liście tuż nad moją głową. Oto moje nowe uszy!', n: 'radosc', o: '🌻', d: 'wybor' },
    wybor: { t: 'Zrobiliśmy na trawie teatr cieni. Biedronki zajęły pierwszy rząd. Co pokażemy?', n: 'zdziwienie', o: '🌻', w: [['Motyla 🦋', 'pierwsza', 'motyl'], ['Kraba 🦀', 'druga', 'krab']] },
    pierwsza: { t: 'Złączyłem łapki i poruszyłem palcami. Cień zatrzepotał skrzydłami.', n: 'duma', o: '🦋', d: 'finalA' },
    druga: { t: 'Rozstawiłem palce jak szczypce. Kłap, kłap! Mój krab chodził bokiem.', n: 'duma', o: '🦀', d: 'finalB' },
    finalA: { t: 'Mały motyl usiadł dokładnie na jego nosie. Kurtyna w kropki opadła, gdy biedronki zerwały się do lotu. Koniec bajeczki.', n: 'pogoda', o: '🦋', koniec: true },
    finalB: { t: 'Ukłoniłem się bokiem. Biedronki też spróbowały i poturlały się ze śmiechu. Koniec bajeczki.', n: 'pogoda', o: '🦀', koniec: true },
  } },

  { id: 'jesien', tytul: 'Poczta pod klonem', o: '🍁', od: 3, s: 'jesien|kasztan|zoledz', sceny: {
    start: { t: 'Jesienią wiatr wsunął mi za kołnierz czerwony list. Na listku były trzy dziurki i ślad łapki. Kogo zapytamy o adres?', n: 'zdziwienie', o: '🍁', w: [['Jeża 🦔', 'lewo', 'jez'], ['Wiewiórkę 🐿️', 'prawo', 'wiewior']] },
    lewo: { t: 'Jeż przyłożył listek do igiełek. Pasowały trzy dziurki, ale ślad łapki był za mały.', n: 'radosc', o: '🦔', d: 'wybor' },
    prawo: { t: 'Wiewiórka obejrzała listek pod słońce. Zobaczyła na nim malutką mapę parku.', n: 'radosc', o: '🐿️', d: 'wybor' },
    wybor: { t: 'Trop prowadził pod stary klon. W dziupli mieszkała myszka. Jak doręczymy list?', n: 'zdziwienie', o: '🍁', w: [['Zapukamy 🐾', 'pierwsza', 'puk|zapuk'], ['Puścimy z wiatrem 💨', 'druga', 'wiatr|pust|pusc']] },
    pierwsza: { t: 'Puk, puk, puk! Myszka wytknęła wąsy przez trzy dziurki.', n: 'duma', o: '🐾', d: 'finalA' },
    druga: { t: 'Dmuchnąłem leciutko. List wpadł prosto do mysiej kołyski.', n: 'duma', o: '💨', d: 'finalB' },
    finalA: { t: 'To było zaproszenie na jesienny bal. Myszka miała już maskę, a ja czerwony kołnierz. Koniec bajeczki.', n: 'pogoda', o: '🐾', koniec: true },
    finalB: { t: 'Myszka otuliła nim ogonek. A wiatr za oknem szumiał jej do snu. Koniec bajeczki.', n: 'pogoda', o: '💨', koniec: true },
  } },

  { id: 'zima', tytul: 'Bałwanek na opak', o: '⛄', od: 3, s: 'zimie|=zima|zimow|balwan|sniezyn', sceny: {
    start: { t: 'Zimą ulepiliśmy bałwanka. Stał na głowie i machał do mnie stopami. Czego mu brakuje?', n: 'zdziwienie', o: '⛄', w: [['Czapki 🧢', 'lewo', 'czap'], ['Szala 🧣', 'prawo', 'szal']] },
    lewo: { t: 'Położyłem czapkę na samym szczycie. Wystawały z niej dwie śniegowe pięty.', n: 'radosc', o: '🧢', d: 'wybor' },
    prawo: { t: 'Owinąłem go szalem. Frędzle zamiatały śnieg tuż obok marchewkowego nosa.', n: 'radosc', o: '🧣', d: 'wybor' },
    wybor: { t: 'Bałwanek poprosił o pamiątkę. Co namalujemy?', n: 'zdziwienie', o: '⛄', w: [['Całą postać 🖼️', 'pierwsza', 'cal|postac'], ['Samą buzię 🎨', 'druga', 'sam|buzi']] },
    pierwsza: { t: 'Narysowałem bałwanka i obróciłem kartkę. Teraz stał jak trzeba.', n: 'duma', o: '🖼️', d: 'finalA' },
    druga: { t: 'Namalowałem tylko buzię. Zamiast ramki dorysowałem ślady stóp.', n: 'duma', o: '🎨', d: 'finalB' },
    finalA: { t: 'Za to z nieba wyrastały choinki. Bałwanek nazwał rysunek lasem do góry nogami. Koniec bajeczki.', n: 'pogoda', o: '🖼️', koniec: true },
    finalB: { t: 'Bałwanek przytulił portret. Od tej chwili miał aż dwa marchewkowe nosy. Koniec bajeczki.', n: 'pogoda', o: '🎨', koniec: true },
  } },

  { id: 'pisanki', tytul: 'Pisanka bez wzorków', o: '🥚', od: 3, s: 'pisank|pisanc|wielkanoc|wielkanocn', sceny: {
    start: { t: 'W wielkanocnym koszyku leżała biała drewniana pisanka. Pędzelek gilgotał ją po brzuszku. Co na niej namalujemy?', n: 'zdziwienie', o: '🥚', w: [['Kropki 🔵', 'lewo', 'krop'], ['Paski 🎨', 'prawo', 'pask|pas']] },
    lewo: { t: 'Pac, pac! Dziewięć kropek usiadło rządkiem. Dziesiątą znalazłem na nosie.', n: 'radosc', o: '🔵', d: 'wybor' },
    prawo: { t: 'Pasek gonił pasek dookoła jajka. Zakręciło mi się w oczach od patrzenia.', n: 'radosc', o: '🎨', d: 'wybor' },
    wybor: { t: 'Gdy farba wyschła, pisanka cicho zagwizdała. Chciała mieć towarzystwo. Kogo jej przedstawimy?', n: 'zdziwienie', o: '🥚', w: [['Kurczaczka 🐥', 'pierwsza', 'kurcz'], ['Zajączka 🐰', 'druga', 'zaj']] },
    pierwsza: { t: 'Papierowy kurczaczek zagwizdał w odpowiedzi. Fiu, fiu! W koszyku zaczął się koncert.', n: 'duma', o: '🐥', d: 'finalA' },
    druga: { t: 'Zajączek z materiału poruszył uszami w rytm gwizdania. Potem ukłonił się nisko.', n: 'duma', o: '🐰', d: 'finalB' },
    finalA: { t: 'Na bis pisanka potoczyła się po serwetce. Tak właśnie tańczą jajka. Koniec bajeczki.', n: 'pogoda', o: '🐥', koniec: true },
    finalB: { t: 'Pisanka usadowiła się między jego łapkami. Miała teraz najmiększą podstawkę na świecie. Koniec bajeczki.', n: 'pogoda', o: '🐰', koniec: true },
  } },

  { id: 'wakacje', tytul: 'Muszelka z biletem', o: '🏖️', od: 3, s: 'wakac|muszelk|muszelc|plaz', sceny: {
    start: { t: 'Na wakacjach znalazłem w torbie muszelkę. Miała bilet na pociąg z piasku. Który wagon wybiera?', n: 'zdziwienie', o: '🏖️', w: [['Z oknem 🪟', 'lewo', 'okn'], ['Z balkonem 🏰', 'prawo', 'balkon']] },
    lewo: { t: 'Wyżłobiłem okienko palcem. Muszelka zobaczyła w nim całe morze.', n: 'radosc', o: '🪟', d: 'wybor' },
    prawo: { t: 'Dostawiłem balkon z płaskiego kamyka. Zmieściła się muszelka i jej cień.', n: 'radosc', o: '🏰', d: 'wybor' },
    wybor: { t: 'Ciuch, ciuch! Tory kończyły się tuż przy ręczniku. Jak nazwiemy ostatnią stację?', n: 'zdziwienie', o: '🏖️', w: [['Port ⚓', 'pierwsza', 'port'], ['Lodziarnia 🍦', 'druga', 'lodz|lodziar']] },
    pierwsza: { t: 'Na stacji Port czekała łódka z papieru. Muszelka zatrąbiła jak wielki statek.', n: 'duma', o: '⚓', d: 'finalA' },
    druga: { t: 'W lodziarni układałem kulki z piasku. Muszelka zamówiła jedną o smaku wakacji.', n: 'duma', o: '🍦', d: 'finalB' },
    finalA: { t: 'Łódka została na suchym ręczniku. Morze przypłynęło do nas w szumie muszelki. Koniec bajeczki.', n: 'pogoda', o: '⚓', koniec: true },
    finalB: { t: 'Ułożyłem na piasku słonko z promykami. Taki deser można oglądać całe popołudnie. Koniec bajeczki.', n: 'pogoda', o: '🍦', koniec: true },
  } },

  { id: 'dozynki', tytul: 'Wieniec dla wróbla', o: '🌾', od: 3, s: 'dozyn|zbiory|zbiorach', sceny: {
    start: { t: 'Na dożynkach stał wielki wieniec ze zboża. Wróbelek chciał taki sam, tylko malutki. Z czego go zrobimy?', n: 'zdziwienie', o: '🌾', w: [['Z trawy 🌿', 'lewo', 'traw'], ['Ze słomy 🌾', 'prawo', 'slom']] },
    lewo: { t: 'Splotłem trzy źdźbła trawy. Jedno odstawało jak zielone piórko.', n: 'radosc', o: '🌿', d: 'wybor' },
    prawo: { t: 'Słomka cichutko zatrzeszczała. Skręciłem ją w kółko wielkości bransoletki.', n: 'radosc', o: '🌾', d: 'wybor' },
    wybor: { t: 'Wróbel wskoczył do środka. Wieniec opadł mu aż do nóżek. Co z nim zrobimy?', n: 'zdziwienie', o: '🌾', w: [['Gniazdko 🪺', 'pierwsza', 'gniazd'], ['Huśtawkę 🍃', 'druga', 'hust']] },
    pierwsza: { t: 'Wróbel wyścielił kółko puchem. Usiadł i sprawdził sprężynki. Hop, hop!', n: 'duma', o: '🪺', d: 'finalA' },
    druga: { t: 'Położyłem kółko na giętkiej gałązce. Wiatr zakołysał nim jak huśtawką.', n: 'duma', o: '🍃', d: 'finalB' },
    finalA: { t: 'Obok przysiadł drugi wróbel. Wystarczył jeden wieniec na dwa ptasie ogonki. Koniec bajeczki.', n: 'pogoda', o: '🪺', koniec: true },
    finalB: { t: 'Ćwir, ćwir! Wróbel dyrygował skrzydłami. Całe pole falowało w takt jego ćwierkania. Koniec bajeczki.', n: 'pogoda', o: '🍃', koniec: true },
  } },

  { id: 'andrzejki', tytul: 'Kapcie w kolejce', o: '👟', od: 3, s: 'andrzejk|andrzejc', sceny: {
    start: { t: 'W andrzejki ustawiliśmy buty w rzędzie aż do drzwi. Kto pierwszy dotknie progu, wymyśli zabawę. Który but przestawiamy?', n: 'zdziwienie', o: '👟', w: [['Trampek 👟', 'lewo', 'tramp'], ['Kalosz 👢', 'prawo', 'kalosz']] },
    lewo: { t: 'Trampek podskoczył, a sznurówka zafalowała jak ogon. Pac! Dotknął progu.', n: 'radosc', o: '👟', d: 'wybor' },
    prawo: { t: 'Kalosz stawiał wielkie kroki. Klap! Oparł gumowy nos o próg.', n: 'radosc', o: '👢', d: 'wybor' },
    wybor: { t: 'Ze zwycięskiego buta wypadły dwa papierowe bilety. Co na nich widać?', n: 'zdziwienie', o: '👟', w: [['Księżyc 🌙', 'pierwsza', 'ksiezyc'], ['Balon 🎈', 'druga', 'balon']] },
    pierwsza: { t: 'Zgasiliśmy dużą lampę. Na ścianie pojawił się cień mojego ucha.', n: 'duma', o: '🌙', d: 'finalA' },
    druga: { t: 'Nadąłem policzki jak balon i powoli wypuściłem powietrze. Pffff!', n: 'duma', o: '🎈', d: 'finalB' },
    finalA: { t: 'Potem dołączyło drugie ucho. Dwa półksiężyce na jeden wieczór! Koniec bajeczki.', n: 'pogoda', o: '🌙', koniec: true },
    finalB: { t: 'Wszyscy odgadli zagadkę bez słów. Tylko mój kapeć obstawiał śpiącego jeża. Koniec bajeczki.', n: 'pogoda', o: '🎈', koniec: true },
  } },

  { id: 'wigilia', tytul: 'Ciche miejsce przy stole', o: '🎄', od: 3, s: 'wigil|oplatk', sceny: {
    start: { t: 'W Wigilię został na stole jeden pusty talerz. Obok niego leżała serwetka. W co ją złożymy?', n: 'zdziwienie', o: '🎄', w: [['W łódkę ⛵', 'lewo', 'lodk|lodz'], ['W wachlarz 🍃', 'prawo', 'wachl']] },
    lewo: { t: 'Zagiąłem dwa rogi. Łódka popłynęła po białym obrusie, mijając wyspę z makowca.', n: 'radosc', o: '⛵', d: 'wybor' },
    prawo: { t: 'Złożyłem papier w harmonijkę. Lekko poruszyłem wachlarzem i zapachniało pomarańczą.', n: 'radosc', o: '🍃', d: 'wybor' },
    wybor: { t: 'Dzyń! Za drzwiami czekała sąsiadka z małym zawiniątkiem. Zaprosiliśmy ją do stołu. Co przyniosła?', n: 'zdziwienie', o: '🎄', w: [['Pierniczki 🍪', 'pierwsza', 'piernicz|piernik'], ['Dzwoneczek 🔔', 'druga', 'dzwon']] },
    pierwsza: { t: 'Każdy pierniczek wyglądał jak ktoś z nas. Mój miał jedno uszko mniejsze.', n: 'duma', o: '🍪', d: 'finalA' },
    druga: { t: 'Sąsiadka postawiła na stole dzwoneczek. Dzwonił cichutko przy każdym poruszeniu obrusa.', n: 'duma', o: '🔔', d: 'finalB' },
    finalA: { t: 'Odgryzłem drugie uszko. Teraz pierniczek był okrągły jak pełnia za oknem. Koniec bajeczki.', n: 'pogoda', o: '🍪', koniec: true },
    finalB: { t: 'Gdy wszyscy usiedli, dzwoneczek ucichł. Za to opowieści słychać było aż do nocy. Koniec bajeczki.', n: 'pogoda', o: '🔔', koniec: true },
  } },

  { id: 'nowyrok', tytul: 'Pierwsza kartka roku', o: '📅', od: 3, s: '=nowym roku|=nowy rok|sylwestr|noworocz', sceny: {
    start: { t: 'W pierwszy poranek roku kalendarz kichnął. Apsik! Styczeń wylądował na dywanie. Jak go przywitamy?', n: 'zdziwienie', o: '📅', w: [['Szeptem 🤫', 'lewo', 'szept|szep'], ['Oklaskami 👏', 'prawo', 'oklask|klask']] },
    lewo: { t: 'Szepnąłem mu dzień dobry. Styczeń przeciągnął się i rozprostował zagięty róg.', n: 'radosc', o: '🤫', d: 'wybor' },
    prawo: { t: 'Klasnąłem dwa razy. Styczeń zatrzepotał kartkami jak skrzydełkami.', n: 'radosc', o: '👏', d: 'wybor' },
    wybor: { t: 'Zaznaczyliśmy na kartce pierwszy dzień. Zostało dość miejsca na jeden mały rysunek. Co narysujemy?', n: 'zdziwienie', o: '📅', w: [['Ślady 👣', 'pierwsza', 'slad'], ['Słońce ☀️', 'druga', 'slonc']] },
    pierwsza: { t: 'Zostawiłem na papierze dwa ślady łapek. Styczeń dorysował kolejne dwa.', n: 'duma', o: '👣', d: 'finalA' },
    druga: { t: 'Narysowałem kółko i promienie. Jeden promyk zawinął się w uśmiech.', n: 'duma', o: '☀️', d: 'finalB' },
    finalA: { t: 'Nasza ścieżka prowadziła aż do jutra. Pod drugą kartką czekał już ołówek. Koniec bajeczki.', n: 'pogoda', o: '👣', koniec: true },
    finalB: { t: 'Powiesiliśmy kalendarz przy oknie. Od rana miałem w pokoju dwa słońca. Koniec bajeczki.', n: 'pogoda', o: '☀️', koniec: true },
  } },

  // Codzienne sprawy. Przedszkole poprzedza ogólne „o dniu”.
  { id: 'przedszkole', tytul: 'Kapcie na uszach', o: '🎒', od: 3, s: 'przedszk|kapci', sceny: {
    start: { t: 'Pierwszy raz szedłem do przedszkola. Kapcie włożyłem już w domu, ale na uszy. Pani Tulinka pokazała mi szatnię. Jaki znaczek wybieramy na moją szafkę?', n: 'zdziwienie', g: 'glowka', o: '🎒🐼', w: [['Gruszkę 🍐', 'gruszka', 'grusz'], ['Ślimaka 🐌', 'slimak', 'slimak']] },
    gruszka: { t: 'Pod gruszką powiesiłem worek. Potem grzecznie powiedziałem dzień dobry. Nikt nie odpowiedział, bo mówiłem do kurtki.', n: 'smiech', g: 'chichot', o: '🍐🧥', d: 'sala' },
    slimak: { t: 'Nakleiłem ślimaka i czekałem, aż ruszy. Czekałem i czekałem. Olmek szepnął mi, że to naklejka. No tak, hihi.', n: 'smiech', g: 'chichot', o: '🐌👀', d: 'sala' },
    sala: { t: 'W sali było dużo zabawek i dużo nowych głosów. Mama obiecała wrócić po podwieczorku. Dostałem od niej buziaka w łapkę. Co robimy najpierw?', n: 'pogoda', o: '🧸🐾', w: [['Budujemy most z klocków 🧱', 'most', 'bud|most|klock'], ['Siadamy przy oknie 🪟', 'okno', 'siad|okn']] },
    most: { t: 'Olmek podawał klocki, a ja układałem. Most wyszedł krzywy jak banan. Przejechały po nim trzy autka i jedna skarpetka.', n: 'duma', g: 'brawo', o: '🧱🚗', d: 'koniec-most' },
    okno: { t: 'Przy oknie siedziała już dziewczynka Fruwinka. Razem liczyliśmy ptaki na płocie. Naliczyłem pięć, a jeden okazał się rękawiczką.', n: 'smiech', g: 'chichot', o: '🪟🐦', d: 'koniec-okno' },
    'koniec-most': { t: 'Po podwieczorku drzwi się otworzyły i przyszła mama. Opowiadałem jej o moście przez całą drogę. Wieczorem kapcie stanęły przy łóżku, nos przy nosie. Ziewnąłem i one chyba też. Koniec bajeczki.', n: 'pogoda', o: '🌙🛏️', koniec: true },
    'koniec-okno': { t: 'Po podwieczorku zobaczyłem przez okno mamę. Pomachałem jej, a Fruwinka pomachała razem ze mną. Wieczorem policzyłem jeszcze ptaki na piżamie. Przy trzecim zasnąłem. Koniec bajeczki.', n: 'pogoda', o: '🐦🌙', koniec: true } } },

  { id: 'klotnia', tytul: 'Jedna koparka i cztery łapy', o: '🚜', od: 3, s: 'klotn|kloci|pokloci|sprzecz|kopark|koparc', sceny: {
    start: { t: 'Znalazłem w piaskownicy czerwoną koparkę. Borsuk Mufek też ją znalazł, tylko z drugiej strony. Obaj krzyknęliśmy razem „moja”. Co teraz robimy?', n: 'zdziwienie', g: 'przechyl', o: '🚜🦡', w: [['Siadamy na piasku 🏖️', 'siadamy', 'siad|pias'], ['Pytamy koparkę 🚜', 'pytamy', 'pyta|kopark']] },
    siadamy: { t: 'Usiedliśmy obaj, plecami do siebie. Było cicho i trochę łaskotało. To futerko Mufka wlazło mi do ucha. Mufek parsknął pierwszy.', n: 'smiech', g: 'chichot', o: '🐼🦡', d: 'pomysl' },
    pytamy: { t: 'Zapytałem koparkę, czyja jest. Milczała. Mufek przystawił ucho. Podobno koparka chce kopać. Też to usłyszałem, choć miałem na uszach słuchawki.', n: 'smiech', g: 'sluchawki', o: '🚜👂', d: 'pomysl' },
    pomysl: { t: 'Koparka miała jedną łyżkę, a nas było dwóch. Obok leżało puste wiaderko. Jak się bawimy?', n: 'pogoda', o: '🚜🚜', w: [['Kopiemy i wozimy piasek 🚜', 'wozi', 'wozi|piasek|piask'], ['Kopiemy na zmianę ⏳', 'zmiana', 'zmian']] },
    wozi: { t: 'Mufek kopał, a ja woziłem piasek wiaderkiem. Zapomniałem tylko, że wiaderko ma dziurkę. Za mną powstała piękna, długa droga.', n: 'smiech', g: 'chichot', o: '🚜🐾', d: 'koniec-wozi' },
    zmiana: { t: 'Liczyliśmy do dziesięciu i podawaliśmy sobie koparkę. Ja po sześciu zawsze mówiłem dziewięć. Mufek pokazał mi siedem i osiem na palcach.', n: 'smiech', g: 'kiwnij', o: '🔢🚜', d: 'koniec-zmiana' },
    'koniec-wozi': { t: 'Wieczorem koparka pojechała tą drogą pod ławkę. Nakryliśmy ją liściem, żeby miała kołdrę. Mufek ziewnął, ja ziewnąłem, a łyżka opadła na piasek. Koniec bajeczki.', n: 'pogoda', o: '🚜🍃', koniec: true },
    'koniec-zmiana': { t: 'Wykopaliśmy dołek w sam raz na jedną koparkę. Położyliśmy ją tam spać. Potem liczyliśmy szeptem do dziesięciu. Przy ośmiu Mufek już chrapał. Koniec bajeczki.', n: 'pogoda', o: '🦡💤', koniec: true } } },

  { id: 'ciemno', tytul: 'Pokój jak jagoda', o: '🌌', od: 3, s: 'ciemn|=ciemku', sceny: {
    start: { t: 'Zgasiłem lampkę i pokój zrobił się granatowy jak jagoda. Powiedziałem dobranoc do kotka. To była moja czapka. Jak poznajemy pokój po ciemku?', n: 'smiech', g: 'chichot', o: '🌌🧢', w: [['Uszami 👂', 'uszami', 'usz|uch|sluch'], ['Łapkami 🐾', 'lapkami', 'lap|dotyk']] },
    uszami: { t: 'Nastawiłem uszy. Zegar robił tik, a kaloryfer robił pyk. Coś mruczało bardzo blisko. To był mój brzuch po kolacji.', n: 'smiech', g: 'glowka', o: '👂🕰️', d: 'noc' },
    lapkami: { t: 'Dotknąłem czegoś miękkiego. Poduszka. Dotknąłem czegoś okrągłego i puchatego. Długo zgadywałem, a to było moje kolano.', n: 'smiech', g: 'chichot', o: '🐾🛏️', d: 'noc' },
    noc: { t: 'Za oknem też było ciemno. Noc układała wszystko do snu, po kolei. Komu pomagamy powiedzieć dobranoc?', n: 'pogoda', o: '🌌🪟', w: [['Drzewom 🌳', 'drzewa', 'drzew'], ['Kolorom 🎨', 'kolory', 'kolor']] },
    drzewa: { t: 'Szepnąłem drzewom dobranoc. Gałęzie pokiwały powoli, jedna po drugiej. Ja też kiwałem, aż poduszka złapała moją głowę.', n: 'pogoda', g: 'kiwnij', o: '🌳🌙', d: 'koniec-drzewa' },
    kolory: { t: 'Dobranoc, czerwony. Dobranoc, żółty. Dobranoc, zielony. Czarnego na futerku szukałem długo, bo już się schował.', n: 'smiech', g: 'przechyl', o: '🎨🌙', d: 'koniec-kolory' },
    'koniec-drzewa': { t: 'Na gałęzi spał ptak, a pod drzewem spał jeż. W pokoju spała czapka. Było ciemno, ciepło i miękko. Koniec bajeczki.', n: 'pogoda', o: '🌳💤', koniec: true },
    'koniec-kolory': { t: 'Kolory spały pod ciemną kołdrą, jeden obok drugiego. Rano wstaną i wrócą na swoje miejsca. Czerwony już cicho chrapał. Ja zaraz po nim. Koniec bajeczki.', n: 'pogoda', o: '🎨💤', koniec: true } } },

  { id: 'zab', tytul: 'Ząb, który się bujał', o: '🦷', od: 4, s: '=zab|=zabku|=zabek|=zeba|=zebie|=zeby|=zebach|mleczak', sceny: {
    start: { t: 'Bóbr Dyrdek miał ząb, który bujał się jak huśtawka. Chciałem go obejrzeć w lusterku. Zobaczyłem tylko własny nos. Co Dyrdek je dziś na obiad?', n: 'zdziwienie', g: 'glowka', o: '🦫🦷', w: [['Zupę z dyni 🎃', 'zupa', 'zup|dyni'], ['Banana 🍌', 'banan', 'banan']] },
    zupa: { t: 'Dyrdek jadł powoli, a ząb bujał się na boki. Nagle coś stuknęło o łyżkę. Myślałem, że to groszek. To był ząb.', n: 'zdziwienie', g: 'glowka', o: '🥣🦷', d: 'dziurka' },
    banan: { t: 'Dyrdek ugryzł banana i spojrzał na niego zdziwiony. W bananie siedział mały biały ząb. Pogratulowałem bananowi, że mu wyrósł.', n: 'smiech', g: 'chichot', o: '🍌🦷', d: 'dziurka' },
    dziurka: { t: 'Dyrdek dotknął językiem dziurki. Teraz zamiast sowa mówił fowa. Spodobało mu się i powiedział tak jeszcze pięć razy. Gdzie kładziemy ząb na noc?', n: 'smiech', o: '🦫🦉', w: [['Do pudełka po guzikach 📦', 'pudelko', 'pudel|guzik'], ['Do skarpetki 🧦', 'skarpetka', 'skarpet']] },
    pudelko: { t: 'Ząb zastukał w pudełku. Tik, tik, tik. Zatańczyliśmy do tego powoli, na lewej nodze. Ja na prawej, bo mi się pomyliło.', n: 'radosc', g: 'glowka', o: '📦🎵', d: 'koniec-pudelko' },
    skarpetka: { t: 'Włożyliśmy ząb do skarpetki, a skarpetkę na półkę. Potem długo szukałem drugiej skarpetki. Miałem ją na uchu.', n: 'smiech', g: 'chichot', o: '🧦🐼', d: 'koniec-skarpetka' },
    'koniec-pudelko': { t: 'Wieczorem pudełko stało cicho przy łóżku. Za oknem usiadła sowa. Dobranoc, fowo, szepnął Dyrdek. Zamknął oczy, a ząb już spał w pudełku. Koniec bajeczki.', n: 'pogoda', o: '🦉🌙', koniec: true },
    'koniec-skarpetka': { t: 'Wieczorem skarpetka leżała zwinięta jak mały kotek. Dyrdek ziewnął, a przez dziurkę wyleciał cichy gwizd. Fiu. Odgwizdałem mu spod kołdry i zasnęliśmy. Koniec bajeczki.', n: 'pogoda', o: '🧦🌙', koniec: true } } },

  { id: 'babcia', tytul: 'Cicho u babci Peluni', o: '👵', od: 3, s: 'babci|babun|peluni', sceny: {
    start: { t: 'Moja babcia Pelunia była chora i leżała w łóżku. Doktor już u niej był. Babcia dużo spała i mówiła cichutko. Co jej przynosimy?', n: 'troska', g: 'przechyl', o: '👵🛏️', w: [['Rysunek 🖍️', 'rysunek', 'rysun'], ['Cichą piosenkę 🎵', 'piosenka', 'piosen|cich']] },
    rysunek: { t: 'Narysowałem babcię w ogrodzie. Babcia popatrzyła i pochwaliła ładny czajnik. Obróciłem kartkę i teraz było dobrze.', n: 'smiech', g: 'chichot', o: '🖍️🌷', d: 'obok' },
    piosenka: { t: 'Nuciłem cichutko, całkiem bez słów. Słów zapomniałem już na schodach. Babcia stukała palcem w kołdrę do rytmu.', n: 'pogoda', g: 'sluchawki', o: '🎵👵', d: 'obok' },
    obok: { t: 'Babcia się uśmiechnęła, ale była zmęczona. Poklepała miejsce obok siebie. Co robimy przy babci?', n: 'troska', g: 'kiwnij', o: '👵🐼', w: [['Trzymamy ją za rękę 🤝', 'reka', 'trzym|=reke|=reka'], ['Mówimy, co widać za oknem 🪟', 'okno', 'okn|widac|mowimy']] },
    reka: { t: 'Ręka babci była ciepła, a moja łapka duża. Babcia nazwała mnie swoją futrzaną rękawiczką. Siedzieliśmy i nic nie trzeba było mówić.', n: 'pogoda', g: 'kiwnij', o: '🤝🐾', d: 'koniec-reka' },
    okno: { t: 'Pokazałem babci szarego gołębia na dachu. Chyba o czymś myślał. Gołąb bardzo długo się nie ruszał. Babcia szepnęła, że to komin.', n: 'smiech', g: 'chichot', o: '🪟🏠', d: 'koniec-okno' },
    'koniec-reka': { t: 'Babcia zasnęła i chrapała cichutko, jak mały czajnik. Mama nakryła mnie kocem. Zamknąłem oczy tylko na chwilkę. Chwilka była długa i ciepła. Koniec bajeczki.', n: 'pogoda', o: '👵💤', koniec: true },
    'koniec-okno': { t: 'Babcia śmiała się cicho, aż kołdra podskakiwała. Potem ziewnęła, a ja zaraz po niej. Powiedziałem dobranoc babci i dobranoc kominowi. Jutro zajrzę do nich znowu. Koniec bajeczki.', n: 'pogoda', o: '🏠🌙', koniec: true } } },

  { id: 'braciszek', tytul: 'Braciszek jak bochenek', o: '👶', od: 3, s: 'brat|braci|bobas|dzidzi|niemowl', sceny: {
    start: { t: 'Zajączkowi Fimkowi urodził się braciszek Pulek. Był mały jak bochenek chleba. Przyniosłem mu piłkę, a on nie umiał jeszcze siedzieć. Co mu pokazujemy?', n: 'zdziwienie', g: 'przechyl', o: '🐰👶', w: [['Śmieszne uszy 🐰', 'uszy', 'usz|smieszn'], ['Skarpetkę w kropki 🧦', 'kropki', 'skarpet|krop']] },
    uszy: { t: 'Fimek zrobił ze swoich uszu kokardę. Też próbowałem, ale moje uszy są za krótkie. Pulek patrzył i puścił mały bąbelek.', n: 'smiech', g: 'glowka', o: '🐰🎀', d: 'dywan' },
    kropki: { t: 'Kropki tańczyły na łapce Fimka. Pulek szeroko otworzył oczy. Ja też, bo to była moja skarpetka.', n: 'smiech', g: 'chichot', o: '🧦👀', d: 'dywan' },
    dywan: { t: 'Nagle Pulek zapłakał i mama zajączków wzięła go na ręce. Fimek usiadł na dywanie i długo skubał frędzle. Co proponujemy Fimkowi?', n: 'troska', g: 'przechyl', o: '🐰🧶', w: [['Miejsce obok mamy 🛋️', 'miejsce', 'miejsc|obok|=mama|=mamie'], ['Zabawę tylko we dwóch 🎲', 'zabawa', 'zabaw|dwoch']] },
    miejsce: { t: 'Mama miała dwa kolana. Na jednym leżał Pulek. Na drugim usiadł Fimek. Szukałem jeszcze trzeciego kolana, ale nie było.', n: 'smiech', g: 'glowka', o: '🛋️🐰', d: 'koniec-miejsce' },
    zabawa: { t: 'Zbudowaliśmy z poduszek norkę na dwie osoby. Fimek wszedł cały, a ja tylko do pasa. Moje nogi zostały na dywanie.', n: 'smiech', g: 'chichot', o: '🐰🐼', d: 'koniec-zabawa' },
    'koniec-miejsce': { t: 'Usiadłem więc obok, na dywanie. Mama nuciła, a Fimek oparł głowę o jej ramię. Pulek spał, Fimek spał i frędzle też leżały spokojnie. Koniec bajeczki.', n: 'pogoda', o: '🐰💤', koniec: true },
    'koniec-zabawa': { t: 'Wieczorem mama zajrzała do norki i pocałowała Fimka w czoło. Potem pocałowała moją piętę. Pulek spał obok, a my szeptaliśmy coraz ciszej. Koniec bajeczki.', n: 'pogoda', o: '🐾🌙', koniec: true } } },

  { id: 'zguba', tytul: 'Gdzie się podział Paputek', o: '🐘', od: 3, s: 'przytulank|przytulanc|maskot|pluszak|pluszow|paput|=zgubionym misiu|=zgubionym misku', sceny: {
    start: { t: 'Myszka Limka nie mogła znaleźć swojej przytulanki. To był słonik Paputek, miękki i trochę wytarty. Włożyłem buty do szukania, oba lewe. Gdzie szukamy?', n: 'troska', g: 'przechyl', o: '🐭🐘', w: [['W koszu z praniem 🧺', 'pranie', 'prani|kosz'], ['Pod łóżkiem 🛏️', 'lozko', 'lozk']] },
    pranie: { t: 'W koszu były ręczniki, piżama i coś długiego, szarego. Trąba, zawołałem i pociągnąłem delikatnie. To był rękaw mojej bluzy.', n: 'smiech', g: 'chichot', o: '🧺👕', d: 'zapach' },
    lozko: { t: 'Pod łóżkiem leżała kredka, guzik i spory kłębek kurzu. Powitałem kłębek jak starego słoniowego przyjaciela. Kłębek poleciał dalej.', n: 'smiech', g: 'chichot', o: '🛏️🖍️', d: 'zapach' },
    zapach: { t: 'Limka westchnęła i oparła się o moją łapę. Powiedziała, że Paputek pachnie bułką i kocem. Jak szukamy dalej?', n: 'troska', g: 'kiwnij', o: '🐭🐾', w: [['Idziemy za zapachem 👃', 'nos', 'zapach|nosem'], ['Przypominamy sobie poranek 🌅', 'poranek', 'przypom|poran|=rano']] },
    nos: { t: 'Najpierw poczułem mydło. Potem kapcie. Wreszcie bułkę. Zapach prowadził do kuchni, pod sam stół. Siedział tam Paputek z okruszkiem na trąbie.', n: 'radosc', g: 'brawo', o: '👃🐘', d: 'koniec-nos' },
    poranek: { t: 'Rano Limka jadła bułkę, a Paputek siedział na krześle. Potem na tym krześle usiadłem ja. Sprawdziłem spodnie. Paputek wisiał z tyłu na szelce.', n: 'smiech', g: 'chichot', o: '🪑🐘', d: 'koniec-poranek' },
    'koniec-nos': { t: 'Limka przytuliła słonika i od razu zrobiła się senna. Okruszek spadł mi na nos. Paputek leżał pod jej brodą, tam gdzie zawsze. Koniec bajeczki.', n: 'pogoda', o: '🐭💤', koniec: true },
    'koniec-poranek': { t: 'Limka zdjęła Paputka z szelki i nakryła go rogiem kołdry. Przed snem jeszcze raz obejrzałem swoje spodnie. Nikt już na nich nie jechał. Koniec bajeczki.', n: 'pogoda', o: '🐘🌙', koniec: true } } },

  { id: 'deszcz', tytul: 'Parasol do góry nogami', o: '🌧️', od: 3, s: 'deszcz|kaluz|ulew|parasol|kalosz', bez: 'traktor|ciagnik', sceny: {
    start: { t: 'Od rana padał deszcz. Wyszedłem z parasolem, a i tak mokłem. Trzymałem go do góry nogami. Co robimy w deszczu?', n: 'smiech', g: 'chichot', o: '🌧️☂️', w: [['Skaczemy przez kałuże 💦', 'kaluze', 'skacz|skak|kaluz'], ['Słuchamy kropli 👂', 'krople', 'sluch|kropl']] },
    kaluze: { t: 'Hop przez małą kałużę, hop przez średnią. Przy dużej wylądowałem dokładnie w środku. Kaczka przesunęła się i zrobiła mi miejsce.', n: 'radosc', g: 'podskok', o: '💦🦆', d: 'sciezka' },
    krople: { t: 'Na liściu krople robiły pac. Na wiadrze robiły bum. Na moim nosie zrobiły apsik, ale to chyba byłem ja.', n: 'smiech', g: 'sluchawki', o: '🍃💧', d: 'sciezka' },
    sciezka: { t: 'Na ścieżce spotkaliśmy ślimaka Dudlika. Niósł swój domek i wcale się nie spieszył. Co robimy z Dudlikiem?', n: 'pogoda', g: 'pomachaj', o: '🐌🌧️', w: [['Idziemy jego krokiem 👣', 'krok', 'krok|idziem'], ['Puszczamy łódkę z kory ⛵', 'lodka', 'lodk|kory|puszcz']] },
    krok: { t: 'Szliśmy powoli, jeszcze wolniej, najwolniej. Dudlik i tak mnie wyprzedził. Zagapiłem się na własny kalosz.', n: 'smiech', g: 'glowka', o: '🐌🐼', d: 'koniec-krok' },
    lodka: { t: 'Łódka popłynęła wzdłuż ścieżki, a my szliśmy obok. Jako kapitan pokazałem łapką w lewo. Łódka spokojnie popłynęła w prawo.', n: 'smiech', g: 'chichot', o: '⛵💧', d: 'koniec-lodka' },
    'koniec-krok': { t: 'W domu zdjąłem mokre skarpetki i wypiłem ciepłe kakao. Deszcz stukał coraz ciszej. Dudlik schował się do domku, a ja pod koc. Kap. Koniec bajeczki.', n: 'pogoda', o: '🐌💤', koniec: true },
    'koniec-lodka': { t: 'Łódka stanęła przy kępce trawy, jak w porcie. Dudlik wszedł na pokład i schował rogi. Ja wróciłem do domu, do suchej piżamy. Za oknem deszcz szeptał cicho. Kap, kap. Koniec bajeczki.', n: 'pogoda', o: '⛵🌙', koniec: true } } },

  { id: 'przeprowadzka', tytul: 'Dom w kartonach', o: '📦', od: 4, s: 'przeprow|mieszkani|=nowym domu|=nowym domku|kartonach', sceny: {
    start: { t: 'Jeż Kluczek przeprowadzał się do nowego domu. Wszystko jechało w kartonach, nawet lampa. Pomagałem pakować i zapakowałem też siebie. Co Kluczek bierze do plecaka?', n: 'smiech', g: 'chichot', o: '🦔📦', w: [['Kamyk spod starych drzwi 🚪', 'kamyk', 'kamy|kamie|drzwi'], ['Ulubiony kubek ☕', 'kubek', 'kubek|kubk|ulubion']] },
    kamyk: { t: 'Kluczek wsunął kamyk do plecaka. Pomachał staremu oknu, drzwiom i wycieraczce. Ja pomachałem skrzynce na listy, a ona odmachała klapką. To był wiatr.', n: 'pogoda', g: 'pomachaj', o: '🚪👋', d: 'nowy' },
    kubek: { t: 'Kluczek owinął kubek w szalik. Pożegnał kuchnię, korytarz i trzeci schodek, ten skrzypiący. Szalika szukałem potem długo, bo był mój.', n: 'pogoda', g: 'glowka', o: '☕🧣', d: 'nowy' },
    nowy: { t: 'W nowym domu pachniało farbą, a kroki robiły echo. Kluczek stanął pośrodku pustego pokoju. Od czego zaczynamy?', n: 'zdziwienie', g: 'przechyl', o: '🏠🦔', w: [['Od łóżka 🛏️', 'lozko', 'lozk'], ['Od okna 🪟', 'okno', 'okn']] },
    lozko: { t: 'Złożyliśmy łóżko, ale została jedna deska. Oglądałem ją bardzo mądrze ze wszystkich stron. To była deska do krojenia.', n: 'smiech', g: 'chichot', o: '🛏️🔧', d: 'koniec-lozko' },
    okno: { t: 'Za oknem rosła grusza, a na płocie siedziała sroka. Pomachałem do pandy w szybie. Bardzo miła, robiła wszystko to samo co ja.', n: 'smiech', g: 'pomachaj', o: '🪟🐼', d: 'koniec-okno' },
    'koniec-lozko': { t: 'Kluczek położył się i słuchał nowego domu. Podłoga skrzypnęła, prawie jak w starym. Skarb z plecaka stał przy poduszce. Kluczek ziewnął, a echo ziewnęło za nim. Koniec bajeczki.', n: 'pogoda', o: '🦔💤', koniec: true },
    'koniec-okno': { t: 'Skarb z plecaka stanął na parapecie. Na ulicy zapaliła się latarnia i pokój zrobił się złoty. Położyliśmy się pod oknem i mówiliśmy coraz ciszej. Koniec bajeczki.', n: 'pogoda', o: '🪟🌙', koniec: true } } },

  { id: 'zlosc', tytul: 'Złość od uszu po pięty', o: '😤', od: 3, s: 'zlosc|zloszcz|rozzlo|zezlo|gniew|wsciek', sceny: {
    start: { t: 'Moja wieża przewróciła się przy ostatnim klocku. Zrobiłem się zły od uszu aż po pięty. Nawet futerko mi stanęło. Co robimy z taką złością?', n: 'troska', o: '😤🧱', w: [['Tupiemy 👣', 'tupanie', 'tup'], ['Gnieciemy gazetę 📰', 'gazeta', 'gniec|gniot|gazet']] },
    tupanie: { t: 'Tup, tup, tup dookoła dywanu. Przy trzecim kółku zgubiłem kapeć. Przy czwartym wszedłem w niego z powrotem, tylko tyłem.', n: 'smiech', g: 'podskok', o: '👣🐼', d: 'orzech' },
    gazeta: { t: 'Gniotłem starą gazetę, aż głośno szeleściła. Wyszła z niej kula wielka jak arbuz. Chciałem ją kopnąć, a kopnąłem własny kapeć.', n: 'smiech', g: 'glowka', o: '📰🐼', d: 'orzech' },
    orzech: { t: 'Złość zrobiła się mniejsza, taka jak orzech. Siedziała jeszcze w brzuchu i mruczała. Na co mamy teraz ochotę?', n: 'pogoda', g: 'przechyl', o: '🌰🐼', w: [['Przytulić się 🤗', 'przytulenie', 'przytul'], ['Posiedzieć pod kocem ⛺', 'namiot', 'posied|=koc|kocem']] },
    przytulenie: { t: 'Mama otworzyła ramiona i wszedłem w nie cały. Opowiedziałem wszystko o wieży, z nosem w jej swetrze. Mama usłyszała tylko moje mruczenie.', n: 'smiech', g: 'kiwnij', o: '🤗🐼', d: 'koniec-przytulenie' },
    namiot: { t: 'Zrobiłem z koca namiot. Na wejściu powiesiłem kartkę „Nie wchodzić”. Potem przeczytałem ją i grzecznie czekałem na zewnątrz. Zaraz, zaraz, przecież to mój namiot.', n: 'smiech', g: 'chichot', o: '⛺📝', d: 'koniec-namiot' },
    'koniec-przytulenie': { t: 'Złość zrobiła się mała jak ziarenko maku. Klocki leżały na dywanie i odpoczywały. Mama kołysała mnie powoli, a sweter pachniał domem. Zasnąłem w pół słowa. Koniec bajeczki.', n: 'pogoda', o: '🐼💤', koniec: true },
    'koniec-namiot': { t: 'Pod kocem było ciepło i cicho. Złość zwinęła się w kłębek obok mnie. Oddychałem powoli, a koc unosił się i opadał. Po chwili spaliśmy oboje. Koniec bajeczki.', n: 'pogoda', o: '⛺🌙', koniec: true } } },

  // Wieczorne opowieści. Dziecko wybiera gotowe motywy. Nie zapisujemy jego dnia.
  { id: 'mojdzien', tytul: 'Kieszeń na dzisiaj', o: '⭐', od: 3, s: '=dniu|=dzisiejszym|kieszen', bez: 'przedszk', sceny: {
    start: { t: 'W piżamie mam kieszeń na jeden dźwięk z dzisiaj. Tylko gdzie go szukać? Wybierz chwilę ze swojego dnia albo ją wymyśl.', n: 'pogoda', o: '☀️', w: [['Na spacerze 🌳', 'spacer', 'spacer|dwor|park'], ['W domu 🏠', 'dom', 'dom|pokoj']] },
    spacer: { t: 'Wyszedłem na paluszkach. Kieszeń nastawiła uszu. Co było dziś słychać na spacerze?', n: 'zdziwienie', o: '🌳', w: [['Kroki 👣', 'kroki', 'krok|tup'], ['Wiatr 🍃', 'wiatr', 'wiatr|szum']] },
    dom: { t: 'Zajrzałem pod stół. Ojej, moja kieszeń też zagląda! Jaki dźwięk z domu do niej wpadnie?', n: 'smiech', o: '🏠', w: [['Śmiech 😄', 'smiech', 'smiech|chichot'], ['Stuk klocków 🧱', 'klocki', 'stuk|klock']] },
    kroki: { t: 'Tup, tup. W kieszeni maszerowały dwa małe kroki. Jeden ziewnął, drugi przykrył go listkiem. I już śnił im się nasz spacer. Koniec bajeczki.', n: 'pogoda', o: '👣🍃', koniec: true },
    wiatr: { t: 'Szuuu. Wiatr ze spaceru napompował mi kieszeń jak żagiel. Popłynąłem na poduszce aż do portu pod kołdrą. Koniec bajeczki.', n: 'pogoda', o: '🍃⛵', koniec: true },
    smiech: { t: 'Hihi! Śmiech z domu połaskotał mnie przez piżamę. A gdy ziewnąłem, ziewnął razem ze mną. Teraz śpi w kieszonce. Koniec bajeczki.', n: 'smiech', o: '😄🌙', koniec: true },
    klocki: { t: 'Stuk. Stuk. To klocki z domu budowały w kieszonce małe łóżko. Na koniec wgramolił się do niego ostatni stuk. Dobranoc, stuku! Koniec bajeczki.', n: 'pogoda', o: '🧱🌙', koniec: true },
  } },
  { id: 'dlonie', tytul: 'Scena na dwóch dłoniach', o: '👏', od: 3, s: 'dlon|paluszk|palcach', sceny: {
    start: { t: 'Otwórz jedną dłoń. To nasza scena. W drugiej dłoni czeka aktor. Kto dziś wystąpi?', n: 'duma', o: '👏', w: [['Pajączek 🕷️', 'pajak', 'paja'], ['Ptaszek 🐦', 'ptak', 'ptak|ptasz|wrob']] },
    pajak: { t: 'Niech dwa palce pospacerują po dłoni. Tup, tup. Pajączek niesie nitkę. Nagle... apsik! Co wyczaruje z nitki?', n: 'smiech', o: '🕷️', w: [['Kółko ⚽', 'kolko', 'kolk|kolo'], ['Fale 🌊', 'fale', 'fal']] },
    ptak: { t: 'Złącz kciuk z palcem. To dzióbek. Otwórz go i zamknij. Ćwir! Ptaszek szuka gniazdka. Gdzie je zrobimy?', n: 'pogoda', o: '🐦', w: [['Na dłoni ✋', 'gniazdo', 'dlon|rece'], ['Pod skrzydłem 🐦', 'skrzydlo', 'skrzyd']] },
    kolko: { t: 'Narysuj palcem kółko na dłoni. Pajączek zrobił z niego obręcz i hop, przeskoczył! Teraz ukłon dwóch palców. Koniec bajeczki.', n: 'radosc', o: '🕷️⚽', koniec: true },
    fale: { t: 'Poprowadź palec w górę i w dół po dłoni. Pajączek płynie po falach na listku. Dobija do kciuka i kłania się nisko. Koniec bajeczki.', n: 'radosc', o: '🕷️🍃', koniec: true },
    gniazdo: { t: 'Zwiń dłoń w miseczkę. Dzióbek siada w środku. Ćwir, ćwir... Ćśśś. Zasnął mi aktor. To ja się ukłonię. Koniec bajeczki.', n: 'pogoda', o: '🐦🌙', koniec: true },
    skrzydlo: { t: 'Nakryj dzióbek drugą dłonią jak skrzydłem. Nagle spod skrzydła słychać chrapanie. Chrrr! To ja! Koniec bajeczki.', n: 'smiech', o: '🐦🌙', koniec: true },
  } },
  // Tylko na życzenie. Zwykłe losowanie (od <= wiek) zawsze ma dać dziecku wybór.
  { id: 'latarenka', tytul: 'Latarenka na dobranoc', o: '🌙', od: Infinity, s: 'lataren', sceny: {
    start: { t: 'Nad łąką leciał ostatni świetlik. Niósł małą latarenkę. Pod listkiem spał już ślimak. Świetlik przykręcił światełko. Na gałązce spały dwa wróbelki. Świetlik przykręcił je jeszcze troszkę. A pod kocykiem leżałem ja. Zrobiłem mu miejsce koło uszka. Latarenka zgasła. Dobranoc, świetliku. Koniec bajeczki.', n: 'pogoda', o: '🌙', koniec: true },
  } },
];
