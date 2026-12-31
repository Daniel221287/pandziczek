// Zabawy dla głowy: prawda czy fałsz, łamigłówki, pisownia, angielski i wyzwania poza ekranem.
// Zdania „prawda czy fałsz” mają źródła w zrodla.js (id zaczyna się od p-).

/** gr: 's' = 6–8 lat, 'd' = 9–12 lat */
export const PRAWDA = [
  { id: 'p-slonce', gr: 's', t: 'Słońce to gwiazda.', ok: true, po: 'Słońce jest gwiazdą, tylko dużo bliżej nas niż wszystkie inne.' },
  { id: 'p-wieloryb', gr: 's', t: 'Wieloryb to ryba.', ok: false, po: 'Wieloryb to ssak. Oddycha powietrzem, dlatego wypływa na powierzchnię.' },
  { id: 'p-serca', gr: 's', t: 'Ośmiornica ma trzy serca.', ok: true, po: 'Ma aż trzy! I do tego niebieską krew.' },
  { id: 'p-strus', gr: 's', t: 'Struś ze strachu chowa głowę w piasek.', ok: false, po: 'To tylko takie powiedzenie. Kiedy struś nie może uciec, kładzie się płasko na ziemi, żeby trudniej było go zauważyć.' },
  { id: 'p-lod', gr: 's', t: 'Lód tonie w wodzie.', ok: false, po: 'Lód pływa, bo ma mniejszą gęstość niż woda.' },
  { id: 'p-ssak', gr: 's', t: 'Nietoperz to ptak.', ok: false, po: 'To ssak, i to jedyny, który naprawdę lata.' },
  { id: 'p-panda', gr: 's', t: 'Nowo narodzona panda waży mniej więcej tyle co tabliczka czekolady.', ok: true, po: 'Około stu gramów! A potem rośnie i rośnie, zupełnie jak mój apetyt na pierożki.' },
  { id: 'p-garby', gr: 's', t: 'Wielbłąd nosi w garbach wodę.', ok: false, po: 'W garbach jest tłuszcz, czyli zapas energii na długą drogę.' },
  { id: 'p-hipopotam', gr: 's', t: 'Hipopotam świetnie pływa.', ok: false, po: 'On nie umie pływać! Jest bardzo ciężki, więc odbija się nogami od dna.' },
  { id: 'p-koliber', gr: 's', t: 'Koliber potrafi lecieć do tyłu.', ok: true, po: 'Do tyłu, na boki, a nawet na chwilę do góry brzuchem!' },
  { id: 'p-koala', gr: 's', t: 'Koala potrafi spać dwadzieścia godzin na dobę.', ok: true, po: 'Je same liście, które dają mało energii, więc oszczędza siły.' },
  { id: 'p-zyrafa', gr: 's', t: 'Żyrafa ma w szyi więcej kości niż człowiek.', ok: false, po: 'Ma ich tyle samo, siedem, tylko każda jest bardzo długa.' },
  { id: 'p-wenus', gr: 'd', t: 'Wenus szybciej okrąża Słońce, niż obraca się wokół własnej osi.', ok: true, po: 'Wenus obraca się tak wolno, że jeden obrót zajmuje dwieście czterdzieści trzy ziemskie dni, a okrążenie Słońca tylko dwieście dwadzieścia pięć.' },
  { id: 'p-mur', gr: 'd', t: 'Wielki Mur Chiński widać gołym okiem z Księżyca.', ok: false, po: 'To mit. Nawet ze stacji kosmicznej trudno go dostrzec bez dobrego obiektywu.' },
  { id: 'p-goracy', gr: 'd', t: 'Piorun potrafi być gorętszy niż powierzchnia Słońca.', ok: true, po: 'I to około pięciu razy! Rozgrzewa powietrze do prawie dwudziestu ośmiu tysięcy stopni.' },
  { id: 'p-dwarazy', gr: 'd', t: 'Piorun nigdy nie uderza dwa razy w to samo miejsce.', ok: false, po: 'Uderza, i to często, zwłaszcza w rzeczy wysokie i spiczaste.' },
  { id: 'p-mars', gr: 'd', t: 'Mars jest czerwony, bo jest bardzo gorący.', ok: false, po: 'Ten kolor to rdza! Żelazo w marsjańskim pyle rdzewieje. A sam Mars jest zimny.' },
  { id: 'p-lato', gr: 'd', t: 'Kiedy w Polsce jest lato, Ziemia jest najbliżej Słońca.', ok: false, po: 'Jest wtedy najdalej! Pory roku robi przechylenie osi Ziemi, a nie odległość.' },
  { id: 'p-tlen', gr: 'd', t: 'Około połowy tlenu na Ziemi powstaje w oceanie.', ok: true, po: 'Robi go głównie plankton, czyli maleńkie organizmy unoszące się w wodzie.' },
  { id: 'p-mozg', gr: 'd', t: 'Człowiek używa tylko dziesięciu procent mózgu.', ok: false, po: 'To popularny mit. Naukowcy uważają, że używamy całego mózgu, i to każdego dnia.' },
  { id: 'p-krew', gr: 'd', t: 'Ośmiornica ma niebieską krew.', ok: true, po: 'Nasza krew przenosi tlen dzięki żelazu i jest czerwona. U ośmiornicy robi to miedź, więc krew jest niebieska.' },
  { id: 'p-rekiny', gr: 'd', t: 'Rekiny są na Ziemi dłużej niż drzewa.', ok: true, po: 'Ich historia ma około czterystu pięćdziesięciu milionów lat. Drzew jeszcze wtedy nie było!' },
  { id: 'p-slepe', gr: 'd', t: 'Nietoperze są ślepe.', ok: false, po: 'Widzą całkiem dobrze, a w ciemności wielu z nich pomaga jeszcze echo.' },
  { id: 'p-kosci', gr: 'd', t: 'Noworodek ma więcej kości niż dorosły.', ok: true, po: 'Około dwustu siedemdziesięciu, a dorosły trochę ponad dwieście. Część kości po prostu się zrasta.' },
  { id: 'p-pluton', gr: 'd', t: 'Astronomowie nadal zaliczają Plutona do ośmiu planet.', ok: false, po: 'Od dwa tysiące szóstego roku Pluton to planeta karłowata.' },
  { id: 'p-wschody', gr: 'd', t: 'Astronauci na stacji kosmicznej widzą szesnaście wschodów Słońca na dobę.', ok: true, po: 'Bo okrążają Ziemię mniej więcej co dziewięćdziesiąt minut.' },
  { id: 'p-cisza', gr: 'd', t: 'W kosmicznej próżni dobrze słychać wybuchy.', ok: false, po: 'W próżni dźwięk nie ma w czym wędrować, więc panuje tam cisza. Filmy trochę oszukują!' },
  { id: 'p-woda', gr: 'd', t: 'Większość wody na Ziemi nadaje się do picia.', ok: false, po: 'Ponad dziewięćdziesiąt sześć procent to słona woda w oceanach. Dlatego słodką warto oszczędzać.' },
  { id: 'p-nobel', gr: 'd', t: 'Maria Skłodowska-Curie dostała dwie Nagrody Nobla.', ok: true, po: 'Jedną z fizyki, a drugą z chemii. Pochodziła z Warszawy!' },
  { id: 'p-jowisz', gr: 'd', t: 'Największa planeta Układu Słonecznego ma najkrótszą dobę.', ok: true, po: 'Jowisz obraca się w niecałe dziesięć godzin!' },
  { id: 'p-diament', gr: 'd', t: 'Diament i grafit z ołówka są z tego samego pierwiastka.', ok: true, po: 'Oba to węgiel, tylko jego atomy są inaczej ułożone.' },
  { id: 'p-ptaki', gr: 'd', t: 'Wszystkie dinozaury wyginęły i nic po nich nie zostało.', ok: false, po: 'Została jedna grupa: ptaki! Naukowcy uważają je za żyjące dinozaury.' },
  { id: 'p-sokol', gr: 'd', t: 'Najszybszy ptak pędzi szybciej niż najszybsze zwierzę na lądzie.', ok: true, po: 'Sokół wędrowny nurkuje z prędkością ponad trzystu kilometrów na godzinę. Gepard nie ma szans!' },
  { id: 'p-sen', gr: 'd', t: 'Kiedy śpisz, mózg się wyłącza.', ok: false, po: 'Wręcz przeciwnie! Usuwa wtedy zbędne substancje i utrwala wspomnienia.' },
  { id: 'p-odleglosc', gr: 'd', t: 'Między Ziemią a Księżycem zmieściłoby się trzydzieści takich planet jak Ziemia.', ok: true, po: 'Księżyc jest dużo dalej, niż wygląda to na obrazkach w książkach.' },
  { id: 'p-pewnosc', gr: 'd', t: 'Jeśli AI brzmi pewnie, to na pewno ma rację.', ok: false, po: 'AI potrafi z wielką pewnością się pomylić. Dlatego ważne rzeczy sprawdzamy w innym miejscu.' },
  { id: 'p-halucynacja', gr: 'd', t: 'AI potrafi wymyślić książkę, która nie istnieje.', ok: true, po: 'Mówi się wtedy, że AI ma halucynacje. Układa pasujące słowa, ale nie sprawdza, czy taka książka naprawdę jest.' },
];

/** Łamigłówki: jak ZAGADKI, tylko trzeba pomyśleć. od = wiek. */
export const LAMIGLOWKI = [
  { t: 'Ma mnóstwo zębów, a nikogo nie gryzie. Co to?', a: 'Grzebień', o: '🪮', w: 'grzebien|grzebyk', h: 'Używasz go rano przed lustrem.', z: ['Rekin 🦈', 'Widelec 🍴'], od: 6 },
  { t: 'Im więcej wyciera, tym bardziej jest mokry. Co to?', a: 'Ręcznik', o: '🛁', w: 'recznik|scierk', h: 'Wisi w łazience.', z: ['Kran 🚰', 'Parasol ☂️'], od: 6 },
  { t: 'Rośnie głową w dół i boi się słońca. Co to?', a: 'Sopel', o: '🧊', w: 'sopel|sople', h: 'Zimą wisi na dachu.', z: ['Nietoperz 🦇', 'Marchewka 🥕'], od: 6 },
  { t: 'Trzeba to rozbić, żeby zjeść. Co to?', a: 'Jajko', o: '🥚', w: 'jajk|=jajo', h: 'Bywa na miękko i na twardo.', z: ['Szklanka 🥛', 'Lizak 🍭'], od: 6 },
  { t: 'Im więcej z niej zabierasz, tym jest większa. Co to?', a: 'Dziura', o: '🕳️', w: 'dziur|=dol|dolek', h: 'Można ją wykopać łopatą.', z: ['Góra ⛰️', 'Torba 👜'], od: 7 },
  { t: 'W każdym kącie pokoju siedzi jeden kot i widzi trzy inne koty. Pokój ma cztery kąty. Ile jest kotów?', a: 'Cztery', o: '🐈', w: 'czter|=4', h: 'Narysuj pokój i postaw po jednym kocie w każdym rogu.', z: ['Szesnaście 🐾', 'Dwanaście 🐾'], od: 7, po: 'Cztery! Każdy kot widzi po prostu trzy pozostałe.' },
  { t: 'Co jest cięższe: kilogram piór czy kilogram żelaza?', a: 'Tyle samo', o: '⚖️', w: 'tyle samo|=samo|=rowno|=rowne|jednakowo|tak samo', h: 'Posłuchaj uważnie: kilogram i kilogram.', z: ['Żelazo 🔩', 'Pióra 🪶'], od: 7, po: 'Tyle samo! Kilogram to zawsze kilogram, tylko piór byłaby ogromna sterta.' },
  { t: 'Mama Kuby ma troje dzieci. Najstarsza jest Ola, średnia jest Ala. Jak ma na imię trzecie?', a: 'Kuba', o: '👦', w: 'kub|jakub', h: 'Wróć do pierwszych trzech słów.', z: ['Ela 👧', 'Ula 👧'], od: 7, po: 'Kuba! Odpowiedź była na samym początku.' },
  { t: 'Ma miasta, ale nie ma w nich domów. Ma rzeki, ale nie ma w nich wody. Co to?', a: 'Mapa', o: '🗺️', w: 'map', h: 'Można ją złożyć i schować do plecaka.', z: ['Film 🎬', 'Pustynia 🏜️'], od: 8 },
  { t: 'Wyprzedzasz w biegu osobę, która jest druga. Które miejsce teraz zajmujesz?', a: 'Drugie', o: '🏃', w: 'drug|=2', h: 'Ktoś dalej biegnie z przodu.', z: ['Pierwsze 🥇', 'Trzecie 🥉'], od: 8, po: 'Drugie! Zajmujesz miejsce tej osoby, a pierwsza nadal jest przed tobą.' },
  { t: 'Które miesiące mają co najmniej dwadzieścia osiem dni?', a: 'Wszystkie', o: '📅', w: 'wszystk|=kazdy|dwanascie|=12', h: '„Co najmniej” znaczy tyle lub więcej. Czy w styczniu jest dwudziesty ósmy dzień?', z: ['Tylko luty ❄️', 'Żaden 🚫'], od: 8, po: 'Wszystkie! Każdy miesiąc ma dwudziesty ósmy dzień.' },
  { t: 'Rolnik miał siedemnaście owiec. Uciekły wszystkie oprócz dziewięciu. Ile mu zostało?', a: 'Dziewięć', o: '🐑', w: 'dziewiec|=9', h: 'Co znaczy: wszystkie oprócz?', z: ['Osiem 🐏', 'Siedemnaście 🐏'], od: 8, po: 'Dziewięć! Wszystkie oprócz dziewięciu, czyli te dziewięć zostało.' },
  { t: 'Zostaje w rogu, a mimo to podróżuje po całym świecie. Co to?', a: 'Znaczek pocztowy', o: '✉️', w: 'znacz|=znak', h: 'Przyklejasz go na kopercie.', z: ['Pająk 🕷️', 'Kompas 🧭'], od: 9 },
  { t: 'Które słowo w słowniku zawsze jest napisane źle?', a: 'Słowo źle', o: '📖', w: '=zle|slowo zle', h: 'Przeczytaj pytanie jeszcze raz, słowo po słowie.', z: ['Żółw 🐢', 'Gżegżółka 🐦'], od: 9, po: 'To słowo: źle! Zawsze jest tam napisane źle, bo tak brzmi.' },
  { t: 'Trzy koty łapią trzy myszy w trzy minuty. Ile minut potrzebuje sto takich kotów, żeby złapać sto myszy?', a: 'Trzy', o: '🐱', w: '=trzy|=3|trzech', h: 'Każdy kot zajmuje się swoją jedną myszą.', z: ['Sto ⏳', 'Trzysta ⏳'], od: 9, po: 'Trzy! Każdy kot łapie jedną mysz w trzy minuty, a wszystkie polują naraz.' },
  { t: 'Dwóch ojców i dwóch synów łowiło ryby. Każdy złowił jedną, a razem mają tylko trzy. Jak to możliwe?', a: 'To dziadek, tata i syn', o: '🎣', w: 'dziad|wnuk|=trzech|trzy osoby', h: 'Ktoś jest jednocześnie ojcem i synem.', z: ['Jedna uciekła 🐟', 'Ktoś skłamał 🤥'], od: 9, po: 'To dziadek, tata i syn! Tata jest i ojcem, i synem, więc osób jest trzy.' },
  { t: 'Ślimak wspina się na słup wysoki na pięć metrów. W dzień wchodzi trzy metry, a w nocy zsuwa się o dwa. Którego dnia dojdzie na szczyt?', a: 'Trzeciego', o: '🐌', w: 'trzeci|=3|=trzy', h: 'Policz dzień po dniu. Na szczycie już się nie zsunie.', z: ['Piątego 🐚', 'Czwartego 🐚'], od: 10, po: 'Trzeciego! Rano trzeciego dnia jest na dwóch metrach, wchodzi trzy i jest na górze.' },
  { t: 'Długopis i gumka kosztują razem jedenaście złotych. Długopis jest o dziesięć złotych droższy od gumki. Ile kosztuje gumka?', a: 'Pięćdziesiąt groszy', o: '🖊️', w: 'piecdziesiat|=50|pol zlot|polowe', h: 'Gdyby gumka kosztowała złotówkę, długopis kosztowałby jedenaście. Razem za dużo!', z: ['Złotówkę 🪙', 'Dwa złote 🪙'], od: 10, po: 'Pięćdziesiąt groszy! Wtedy długopis kosztuje dziesięć złotych pięćdziesiąt groszy i razem jest jedenaście.' },
  { t: 'Podziel trzydzieści przez połówkę i dodaj dziesięć. Ile wychodzi?', a: 'Siedemdziesiąt', o: '➗', w: 'siedemdziesiat|=70', h: 'Ile połówek mieści się w trzydziestu?', z: ['Dwadzieścia pięć 🤔', 'Czterdzieści 🤔'], od: 11, po: 'Siedemdziesiąt! W trzydziestu mieści się sześćdziesiąt połówek, a do tego dziesięć.' },
  { t: 'Przedwczoraj Kuba miał dziesięć lat, a w przyszłym roku skończy trzynaście. Dziś jest pierwszy stycznia. Kiedy Kuba ma urodziny?', a: 'Trzydziestego pierwszego grudnia', o: '🎂', w: 'grudn|=31|sylwest', h: 'Wczoraj był ostatni dzień roku.', z: ['Pierwszego stycznia 🎆', 'Drugiego stycznia ❄️'], od: 11, po: 'Trzydziestego pierwszego grudnia! Wczoraj skończył jedenaście, w tym roku skończy dwanaście, a w przyszłym trzynaście.' },
  { t: 'Zegar bije co godzinę tyle razy, która jest godzina. Ile uderzeń usłyszysz od pierwszej do szóstej włącznie?', a: 'Dwadzieścia jeden', o: '🕕', w: 'dwadziescia jeden|=21', h: 'Dodaj po kolei: jeden, dwa, trzy i tak do sześciu.', z: ['Sześć 🔔', 'Osiemnaście 🔔'], od: 10, po: 'Dwadzieścia jeden! Jeden, dwa, trzy, cztery, pięć i sześć, wszystko razem.' },
  { t: 'Tola miała sześć lat, kiedy jej brat miał połowę tego. Dziś Tola ma dwanaście. Ile lat ma brat?', a: 'Dziewięć', o: '👫', w: 'dziewiec|=9', h: 'O ile lat brat jest młodszy? To się nigdy nie zmienia.', z: ['Sześć 🎈', 'Trzy 🎈'], od: 9, po: 'Dziewięć! Brat jest zawsze o trzy lata młodszy.' },
];

/** Pisownia dla starszych: [dobrze, źle, dlaczego]. Dziecko wybiera wzrokiem. */
export const PISOWNIA_DUZE = [
  ['na pewno', 'napewno', 'Na pewno piszemy zawsze osobno.'], ['To się naprawdę stało.', 'To się na prawdę stało.', 'Naprawdę, kiedy znaczy rzeczywiście, piszemy razem.'], ['w ogóle', 'wogóle', 'W ogóle piszemy osobno, zawsze.'], ['od razu', 'odrazu', 'Od razu piszemy osobno.'],
  ['na razie', 'narazie', 'Na razie piszemy osobno.'], ['z powrotem', 'spowrotem', 'Z powrotem piszemy osobno i przez zet.'], ['przede wszystkim', 'przedewszystkim', 'Przede wszystkim to dwa osobne słowa.'], ['wziąć', 'wziąść', 'Wziąć, tak jak zająć i zdjąć. Bez dodatkowego eś.'],
  ['włączyć', 'włanczyć', 'Włączyć pisze się przez ą, tak jak łączyć.'], ['wahać się', 'wachać się', 'Wahać się piszemy przez samo ha, tak jak wahadło.'], ['wąchać', 'wąhać', 'Wąchać piszemy przez ce ha, tak jak węch.'], ['bohater', 'bochater', 'Bohater ma w środku samo ha.'],
  ['jarzębina', 'jażębina', 'Jarzębina pisze się przez er zet.'], ['rzeżucha', 'żeżucha', 'Rzeżucha zaczyna się od er zet, a w środku ma ż z kropką.'], ['gżegżółka', 'grzegrzółka', 'Gżegżółka to nazwa kukułki używana w gwarze. Oba ż są z kropką!'], ['chrząszcz', 'hrząszcz', 'Chrząszcz zaczyna się od ce ha.'],
  ['porządek', 'pożądek', 'Porządek pisze się przez er zet, bo kryje się w nim rząd.'], ['pójdę', 'pujdę', 'Pójdę pisze się przez ó kreskowane.'], ['umiem', 'umię', 'Mówimy i piszemy: umiem, rozumiem.'], ['marchew', 'marhew', 'Marchew pisze się przez ce ha.'],
  ['kluczyk', 'klóczyk', 'Kluczyk pisze się przez zwykłe u, tak jak klucz.'], ['żyrafa', 'rzyrafa', 'Żyrafa pisze się przez ż z kropką.'], ['harcerz', 'charcerz', 'Harcerz zaczyna się od samego ha, a kończy na er zet.'], ['huśtawka', 'chuśtawka', 'Huśtawka pisze się przez samo ha.'],
  ['Sąsiad to Warszawiak.', 'Sąsiad to warszawiak.', 'Od dwa tysiące dwudziestego szóstego roku mieszkańców miast piszemy wielką literą.'], ['Kościół Mariacki', 'kościół Mariacki', 'Od dwa tysiące dwudziestego szóstego roku słowa kościół, most, plac i pałac na początku nazwy piszemy wielką literą.'], ['jeszcze niemilszy wiatr', 'jeszcze nie milszy wiatr', 'Nie z przymiotnikiem piszemy razem, a od dwa tysiące dwudziestego szóstego roku także wtedy, gdy porównujemy: niemiły, niemilszy.'],
];

/** Angielski dla starszych: całe powiedzonka. dos = dosłownie, f = jak czyta to polski głos. */
export const POWIEDZONKA = [
  { en: 'a piece of cake', f: 'e pis of kejk', pl: 'bułka z masłem, czyli coś łatwego', dos: 'kawałek ciasta', o: '🍰', s: 'piece|=pis|kejk|cake' }, { en: "it's raining cats and dogs", f: 'its rejning kets end dogs', pl: 'leje jak z cebra', dos: 'pada kotami i psami', o: '🌧️', s: 'rain|rejn|cats|kets|dogs' },
  { en: 'break a leg', f: 'brejk e leg', pl: 'połamania nóg, czyli powodzenia', dos: 'złam nogę', o: '🎭', s: 'break|brejk|=leg' }, { en: "I'm all ears", f: 'ajm ol irz', pl: 'zamieniam się w słuch', dos: 'jestem cały z uszu', o: '👂', s: 'ears|=irz|=irs|=ajm' },
  { en: 'practice makes perfect', f: 'praktis mejks perfekt', pl: 'trening czyni mistrza', dos: 'ćwiczenie robi doskonale', o: '🏅', s: 'practice|prakt|perfe' }, { en: 'better late than never', f: 'beter lejt den newer', pl: 'lepiej późno niż wcale', dos: 'lepiej późno niż nigdy', o: '⏰', s: 'better|beter|late|lejt|never|newer' },
  { en: 'spill the beans', f: 'spil de binz', pl: 'wygadać się', dos: 'rozsypać fasolę', o: '🫘', s: 'spill|=spil|beans|=bins|=binz' }, { en: 'once in a blue moon', f: 'łans in e blu mun', pl: 'bardzo, bardzo rzadko', dos: 'raz na niebieski księżyc', o: '🌕', s: 'once|=lans|blue|=blu|moon|=mun' },
  { en: 'hold your horses', f: 'hold jor horsyz', pl: 'spokojnie, nie tak szybko', dos: 'trzymaj swoje konie', o: '🐎', s: 'hold|hors' }, { en: 'under the weather', f: 'ander de łeder', pl: 'czuć się kiepsko', dos: 'być pod pogodą', o: '🤒', s: 'under|ander|weather|leder|weder' },
  { en: 'time flies', f: 'tajm flajz', pl: 'czas szybko mija', dos: 'czas fruwa', o: '⏳', s: 'time|tajm|flies|flajz|flajs' }, { en: 'cool as a cucumber', f: 'kul ez e kjukamber', pl: 'z zimną krwią, na spokojnie', dos: 'chłodny jak ogórek', o: '🥒', s: 'cool|=kul|cucumb|kjukamb|kukamb' },
  { en: 'see you later', f: 'si ju lejter', pl: 'do zobaczenia później', dos: 'zobaczę cię później', o: '👋', s: '=see|=si|later|lejter' }, { en: 'what do you think?', f: 'łot du ju fink', pl: 'co o tym myślisz?', dos: 'co ty myślisz', o: '💭', s: 'what|=lot|think|=fink|=sink' },
  { en: 'I have no idea', f: 'aj hew noł ajdija', pl: 'nie mam pojęcia', dos: 'nie mam pomysłu', o: '🤷', s: 'have|=hew|=hef|idea|ajdij' }, { en: 'give me five', f: 'giw mi fajw', pl: 'przybij piątkę', dos: 'daj mi pięć', o: '✋', s: 'give|=giw|=gif|five|fajw|fajf' },
];

/** Wyzwania od Pandziczka: wszystkie poza ekranem. gr: m = do 5 lat, s = 6–8, d = 9–12 */
export const WYZWANIA = [
  { gr: 'ms', o: '🔴', t: 'Znajdź w domu trzy czerwone rzeczy i ułóż je w rządku, od najmniejszej do największej.' }, { gr: 'ms', o: '🖍️', t: 'Narysuj zwierzątko, które nie istnieje, i wymyśl mu imię.' }, { gr: 'ms', o: '🌉', t: 'Zbuduj z klocków most, pod którym przejedzie autko.' }, { gr: 'ms', o: '🐧', t: 'Przejdź przez cały pokój jak pingwin, a potem jak kot. Cicho i miękko!' },
  { gr: 'ms', o: '💬', t: 'Powiedz dziś komuś w domu trzy miłe rzeczy.' }, { gr: 's', o: '🥤', t: 'Zbuduj wieżę z dziesięciu kubków albo książek. Ile pięter wytrzyma?' }, { gr: 's', o: '👀', t: 'Połóż na stole osiem drobiazgów, popatrz minutę, przykryj je i wymień wszystkie. Potem niech spróbuje ktoś inny.' },
  { gr: 'sd', o: '🎒', t: 'Zapytaj kogoś starszego, w co się bawił w twoim wieku. Poproś, żeby cię tego nauczył.' }, { gr: 'sd', o: '👂', t: 'Zamknij na minutę oczy i słuchaj. Ile różnych dźwięków uda ci się policzyć?' },
  { gr: 'd', o: '🥪', t: 'Napisz instrukcję robienia kanapki dla robota. Potem poproś kogoś, żeby wykonał ją dokładnie, słowo po słowie. Będzie śmiesznie! Tak samo dokładnie trzeba mówić do komputera.' },
  { gr: 'd', o: '🧊', t: 'Nalej wodę do szklanki z kostką lodu, aż po same brzegi. Zgadnij, czy woda się przeleje, kiedy lód się stopi. Potem sprawdź!' }, { gr: 'd', o: '✈️', t: 'Zrób papierowy samolot i zmierz, jak daleko leci. Potem zmień w nim tylko jedną rzecz i zmierz znowu. Tak właśnie pracują naukowcy.' },
  { gr: 'd', o: '🗺️', t: 'Narysuj plan swojego mieszkania z lotu ptaka, z legendą. Schowaj w domu skarb, zaznacz go krzyżykiem i daj komuś plan do szukania.' }, { gr: 'd', o: '🔐', t: 'Wymyśl własny szyfr i zostaw komuś z domu zaszyfrowaną wiadomość. Klucz schowaj w innym miejscu.' },
  { gr: 'd', o: '📰', t: 'Wybierz jedną ciekawostkę z internetu i razem z kimś dorosłym sprawdźcie ją w dwóch różnych miejscach. Zgadza się?' }, { gr: 'd', o: '🎓', t: 'Naucz kogoś w domu jednej rzeczy, którą umiesz lepiej od niego. Uczenie innych to najlepsza nauka!' }, { gr: 'd', o: '🌙', t: 'Popatrz wieczorem na Księżyc i narysuj jego kształt. Zrób to samo za tydzień i porównaj.' },
];
