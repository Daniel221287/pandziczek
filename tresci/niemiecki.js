// Dla dzieci, które mieszkają w Niemczech i rozumieją po polsku, ale wstydzą się mówić: niemieckie słówka, podpisy i krótkie zdania.
// Pandziczek mówi po polsku. Niemiecki jest tylko podpowiedzią pod spodem.

/** Do każdego hasła ze słowniczka: jak to jest po niemiecku (rzeczowniki z rodzajnikiem). Czego nie da się podać jednym słowem, tego tu nie ma. */
export const PO_NIEMIECKU = new Map(`czerwony=rot; niebieski=blau; zielony=grün; żółty=gelb; czarny=schwarz; biały=weiß; różowy=rosa; pomarańczowy=orange; fioletowy=lila; brązowy=braun; szary=grau; złoty=golden; srebrny=silbern; kolorowy=bunt;
duży=groß; mały=klein; ładny=hübsch; piękny=schön; szybki=schnell; wolny=langsam; wesoły=fröhlich; smutny=traurig; zmęczony=müde; głodny=hungrig; dobry=gut; zimny=kalt; ciepły=warm; gorący=heiß; nowy=neu; stary=alt; młody=jung; długi=lang; krótki=kurz; wysoki=hoch; silny=stark; mądry=klug; śmieszny=lustig; mój=mein; twój=dein; miły=nett; słodki=süß; łatwy=leicht; trudny=schwierig; ciekawy=interessant;
pies=der Hund; szczeniak=der Welpe; kot=die Katze; koń=das Pferd; krowa=die Kuh; świnka=das Schwein; świnka morska=das Meerschweinchen; owca=das Schaf; koza=die Ziege; kura=das Huhn; kurczak=das Hähnchen; kaczka=die Ente; ptak=der Vogel; papuga=der Papagei; sowa=die Eule; ryba=der Fisch; rekin=der Hai; delfin=der Delfin; wieloryb=der Wal; królik=das Kaninchen; chomik=der Hamster; mysz=die Maus; wiewiórka=das Eichhörnchen; jeż=der Igel; lis=der Fuchs; wilk=der Wolf; niedźwiedź=der Bär; miś=der Teddybär; lew=der Löwe; tygrys=der Tiger; słoń=der Elefant; żyrafa=die Giraffe; zebra=das Zebra; małpa=der Affe; kangur=das Känguru; krokodyl=das Krokodil; żółw=die Schildkröte; żaba=der Frosch; wąż=die Schlange; pająk=die Spinne; motyl=der Schmetterling; pszczoła=die Biene; mrówka=die Ameise; biedronka=der Marienkäfer; ślimak=die Schnecke; panda=der Panda; pingwin=der Pinguin; dinozaur=der Dinosaurier; smok=der Drache; jednorożec=das Einhorn; renifer=das Rentier; zwierzę=das Tier;
mama=die Mama; tata=der Papa; rodzice=die Eltern; brat=der Bruder; siostra=die Schwester; babcia=die Oma; dziadek=der Opa; wujek=der Onkel; ciocia=die Tante; przyjaciel=der Freund; przyjaciółka=die Freundin; kolega=der Freund; koleżanka=die Freundin; rodzina=die Familie; dziecko=das Kind; dzieci=die Kinder; chłopiec=der Junge; dziewczynka=das Mädchen; nauczyciel=der Lehrer; uczeń=der Schüler; lekarz=der Arzt; strażak=der Feuerwehrmann; policjant=der Polizist; astronauta=der Astronaut; król=der König; królowa=die Königin; księżniczka=die Prinzessin; książę=der Prinz; piłkarz=der Fußballspieler;
głowa=der Kopf; oko=das Auge; oczy=die Augen; ucho=das Ohr; uszy=die Ohren; nos=die Nase; usta=der Mund; ząb=der Zahn; zęby=die Zähne; włosy=die Haare; ręka=die Hand; noga=das Bein; stopa=der Fuß; palec=der Finger; brzuch=der Bauch; serce=das Herz; twarz=das Gesicht; kolano=das Knie;
dom=das Haus; pokój=das Zimmer; kuchnia=die Küche; łazienka=das Badezimmer; ogród=der Garten; okno=das Fenster; drzwi=die Tür; stół=der Tisch; krzesło=der Stuhl; łóżko=das Bett; lampa=die Lampe; zegar=die Uhr; klucz=der Schlüssel; telewizor=der Fernseher; telefon=das Telefon; komputer=der Computer; tablet=das Tablet; kubek=der Becher; talerz=der Teller; łyżka=der Löffel; widelec=die Gabel; pudełko=die Schachtel; koc=die Decke; poduszka=das Kissen; zabawka=das Spielzeug; lalka=die Puppe; klocki=die Bauklötze; piłka=der Ball; gra=das Spiel; balon=der Luftballon; rower=das Fahrrad; hulajnoga=der Roller; samochód=das Auto; auto=das Auto; autobus=der Bus; pociąg=der Zug; samolot=das Flugzeug; statek=das Schiff; łódka=das Boot; rakieta=die Rakete; robot=der Roboter; słuchawki=die Kopfhörer; książka=das Buch; bajka=das Märchen; piosenka=das Lied; muzyka=die Musik; film=der Film; obrazek=das Bild; zdjęcie=das Foto; zagadka=das Rätsel; przygoda=das Abenteuer; marzenie=der Traum; niespodzianka=die Überraschung; magia=die Magie; zamek=das Schloss; plac zabaw=der Spielplatz; basen=das Schwimmbad; wakacje=die Ferien; piłka nożna=der Fußball; koszykówka=der Basketball; siatkówka=der Volleyball; kino=das Kino; sklep=der Laden; miasto=die Stadt; wieś=das Dorf; ulica=die Straße; Polska=Polen;
szkoła=die Schule; klasa=die Klasse; lekcja=die Schulstunde; praca domowa=die Hausaufgaben; matematyka=die Mathematik; ołówek=der Bleistift; kredka=der Buntstift; długopis=der Kugelschreiber; papier=das Papier; zeszyt=das Heft; nożyczki=die Schere; klej=der Kleber; plecak=der Rucksack; pytanie=die Frage; odpowiedź=die Antwort; liczba=die Zahl; litera=der Buchstabe; alfabet=das Alphabet; kolor=die Farbe; przerwa=die Pause; pomysł=die Idee; sztuczna inteligencja=die künstliche Intelligenz; imię=der Vorname;
chleb=das Brot; bułka=das Brötchen; kanapka=das Butterbrot; masło=die Butter; ser=der Käse; jajko=das Ei; mleko=die Milch; woda=das Wasser; sok=der Saft; herbata=der Tee; kakao=der Kakao; cukier=der Zucker; sól=das Salz; miód=der Honig; owoc=die Frucht; jabłko=der Apfel; gruszka=die Birne; banan=die Banane; truskawka=die Erdbeere; malina=die Himbeere; wiśnia=die Kirsche; winogrona=die Weintrauben; cytryna=die Zitrone; pomarańcza=die Orange; arbuz=die Wassermelone; śliwka=die Pflaume; warzywo=das Gemüse; marchewka=die Karotte; ziemniak=die Kartoffel; pomidor=die Tomate; ogórek=die Gurke; cebula=die Zwiebel; zupa=die Suppe; makaron=die Nudeln; ryż=der Reis; pizza=die Pizza; frytki=die Pommes; naleśniki=die Pfannkuchen; pierogi=die Piroggen; lody=das Eis; ciasto=der Kuchen; ciastko=der Keks; czekolada=die Schokolade; cukierek=das Bonbon; orzech=die Nuss; śniadanie=das Frühstück; obiad=das Mittagessen; kolacja=das Abendessen; jedzenie=das Essen; bambus=der Bambus;
buty=die Schuhe; spodnie=die Hose; sukienka=das Kleid; spódnica=der Rock; koszulka=das T-Shirt; sweter=der Pullover; kurtka=die Jacke; czapka=die Mütze; szalik=der Schal; rękawiczki=die Handschuhe; skarpetki=die Socken; okulary=die Brille; piżama=der Schlafanzug;
słońce=die Sonne; księżyc=der Mond; gwiazda=der Stern; niebo=der Himmel; chmura=die Wolke; deszcz=der Regen; śnieg=der Schnee; lód=das Eis; wiatr=der Wind; burza=das Gewitter; tęcza=der Regenbogen; drzewo=der Baum; liść=das Blatt; kwiat=die Blume; trawa=das Gras; las=der Wald; dżungla=der Dschungel; pustynia=die Wüste; morze=das Meer; ocean=der Ozean; jezioro=der See; rzeka=der Fluss; góra=der Berg; wyspa=die Insel; kamień=der Stein; ogień=das Feuer; Ziemia=die Erde; świat=die Welt; kosmos=das Weltall; planeta=der Planet;
wiosna=der Frühling; lato=der Sommer; jesień=der Herbst; zima=der Winter; dzień=der Tag; noc=die Nacht; rano=am Morgen; wieczór=der Abend; tydzień=die Woche; miesiąc=der Monat; rok=das Jahr; dzisiaj=heute; jutro=morgen; wczoraj=gestern; poniedziałek=Montag; wtorek=Dienstag; środa=Mittwoch; czwartek=Donnerstag; piątek=Freitag; sobota=Samstag; niedziela=Sonntag; weekend=das Wochenende; styczeń=Januar; luty=Februar; marzec=März; kwiecień=April; maj=Mai; czerwiec=Juni; lipiec=Juli; sierpień=August; wrzesień=September; październik=Oktober; listopad=November; grudzień=Dezember;
święta=Weihnachten; Wigilia=Heiligabend; choinka=der Weihnachtsbaum; prezent=das Geschenk; Mikołaj=der Weihnachtsmann; bałwan=der Schneemann; anioł=der Engel; sanki=der Schlitten; bombka=die Weihnachtskugel; piernik=der Lebkuchen; kolęda=das Weihnachtslied; płatek śniegu=die Schneeflocke; urodziny=der Geburtstag;
biegać=rennen; skakać=springen; pływać=schwimmen; czytać=lesen; pisać=schreiben; rysować=zeichnen; śpiewać=singen; tańczyć=tanzen; spać=schlafen; jeść=essen; pić=trinken; bawić się=spielen; iść=gehen; chodzić=laufen; myśleć=denken; słuchać=zuhören; widzieć=sehen; lubić=mögen; kochać=lieben; pomagać=helfen; uczyć się=lernen; gotować=kochen;
dzień dobry=guten Tag; dobry wieczór=guten Abend; dobranoc=gute Nacht; cześć=hallo; do widzenia=auf Wiedersehen; pa pa=tschüss; do zobaczenia=bis bald; dziękuję=danke; proszę=bitte; przepraszam=Entschuldigung; nie ma za co=gern geschehen; kocham cię=ich hab dich lieb; lubię cię=ich mag dich; tak=ja; nie=nein; nie wiem=ich weiß nicht; nie rozumiem=ich verstehe nicht; mam na imię=ich heiße; jak masz na imię=wie heißt du; ile masz lat=wie alt bist du; która godzina=wie spät ist es; jak się masz=wie geht es dir; wesołych świąt=frohe Weihnachten; szczęśliwego nowego roku=ein frohes neues Jahr; wszystkiego najlepszego=alles Gute; powodzenia=viel Glück; miłego dnia=schönen Tag; smacznego=guten Appetit; na zdrowie=Gesundheit; dlaczego=warum; kto=wer; gdzie=wo; kiedy=wann; ja=ich; ty=du`
  .split(/;\s*/).map((x) => x.trim().split('=')));

/** Zabawa w słówka: obrazek i pytanie „co to jest?”. Złe odpowiedzi są zawsze z tej samej półki, żeby było nad czym pomyśleć. */
export const SLOWKA_Z_OBRAZKIEM = [
  'pies🐶 kot🐱 koń🐴 krowa🐮 świnka🐷 owca🐑 kura🐔 kaczka🦆 papuga🦜 sowa🦉 ryba🐟 rekin🦈 delfin🐬 wieloryb🐳 królik🐰 mysz🐭 jeż🦔 lis🦊 wilk🐺 lew🦁 tygrys🐯 słoń🐘 żyrafa🦒 małpa🐵 krokodyl🐊 żółw🐢 żaba🐸 pająk🕷️ motyl🦋 pszczoła🐝 mrówka🐜 biedronka🐞 ślimak🐌 pingwin🐧 smok🐉 jednorożec🦄',
  'chleb🍞 ser🧀 jajko🥚 mleko🥛 miód🍯 jabłko🍎 gruszka🍐 banan🍌 truskawka🍓 wiśnia🍒 winogrona🍇 cytryna🍋 arbuz🍉 marchewka🥕 ziemniak🥔 pomidor🍅 ogórek🥒 zupa🍲 makaron🍝 ryż🍚 pizza🍕 frytki🍟 naleśniki🥞 pierogi🥟 lody🍦 ciasto🍰 ciastko🍪 czekolada🍫 cukierek🍬',
  'dom🏠 drzwi🚪 łóżko🛏️ zegar🕰️ klucz🔑 telefon📱 komputer💻 łyżka🥄 pudełko📦 piłka⚽ balon🎈 słuchawki🎧 książka📖 plecak🎒 ołówek✏️ kredka🖍️ nożyczki✂️',
  'rower🚲 hulajnoga🛴 samochód🚗 autobus🚌 pociąg🚆 samolot✈️ statek🚢 rakieta🚀',
  'słońce☀️ księżyc🌙 gwiazda⭐ chmura☁️ deszcz🌧️ śnieg❄️ tęcza🌈 drzewo🌳 liść🍁 kwiat🌸 góra⛰️ wyspa🏝️ ogień🔥',
  'choinka🎄 prezent🎁 Mikołaj🎅 bałwan⛄ sanki🛷 anioł👼', 'buty👟 spodnie👖 sukienka👗 koszulka👕 kurtka🧥 szalik🧣 rękawiczki🧤 skarpetki🧦 okulary👓',
  'oko👁️ ucho👂 nos👃 usta👄 ząb🦷 ręka✋ noga🦵 stopa🦶 serce❤️',
].map((l) => l.split(' ').map((x) => /^(\p{L}+)(.+)$/u.exec(x).slice(1)));

// ------------------------------------------------------------------ powitania i stałe zdania: [po polsku, po niemiecku]

export const POWITANIA_DE = {
  zwykly: [['Cześć, {i}! Tu Pandziczek, twoja bajkowa panda AI! Mówię po polsku, a po niemiecku trochę podpowiadam. Od czego zaczynamy?', 'Hallo, {i}! Hier ist Pandziczek, dein Märchen-Panda mit KI! Ich spreche Polnisch und helfe dir ein bisschen auf Deutsch. Womit fangen wir an?'],
    ['Hej, {i}! To ja, Pandziczek, gadająca panda AI! Pogadamy troszkę po polsku? Wybierz, co ci się podoba!', 'Hey, {i}! Ich bin’s, Pandziczek, der sprechende KI-Panda! Reden wir ein bisschen Polnisch? Such dir etwas aus!'],
    ['Puk, puk! Tu Pandziczek, panda AI! Cześć, {i}! Każde polskie słówko to pierożek dla mojego brzuszka. Hihihi! Co robimy?', 'Klopf, klopf! Hier ist Pandziczek, der KI-Panda! Hallo, {i}! Jedes polnische Wort ist wie eine Pirogge für meinen Bauch. Hihihi! Was machen wir?']],
  swiateczny: [['Cześć, {i}! Tu Pandziczek, twoja bajkowa panda AI w czapeczce Mikołaja! Poćwiczymy polski na święta? Wybierz, od czego zaczynamy!', 'Hallo, {i}! Hier ist Pandziczek, dein Märchen-Panda mit KI und Weihnachtsmütze! Üben wir Polnisch für Weihnachten? Such dir aus, womit wir anfangen!'],
    ['Dzyń, dzyń! Cześć, {i}! To ja, Pandziczek, gadająca panda AI! Mówię po polsku, a po niemiecku trochę podpowiadam. Co robimy?', 'Kling, kling! Hallo, {i}! Ich bin’s, Pandziczek, der sprechende KI-Panda! Ich spreche Polnisch und helfe dir ein bisschen auf Deutsch. Was machen wir?'],
    ['Hej, {i}! Tu Pandziczek, panda AI! Pierożki już pachną, a ja mam nowe polskie słówka. Co wybierasz?', 'Hey, {i}! Hier ist Pandziczek, der KI-Panda! Die Piroggen duften schon, und ich habe neue polnische Wörter. Was wählst du?']],
};
export const POWITANIA_DE_DUZE = {
  zwykly: [['Cześć, {i}! Tu Pandziczek, panda AI. Po polsku mówię świetnie, a po niemiecku trochę się potykam. Od czego zaczynamy?', 'Hallo, {i}! Hier ist Pandziczek, ein KI-Panda. Polnisch kann ich super, auf Deutsch stolpere ich ein bisschen. Womit fangen wir an?'],
    ['Hej, {i}! To ja, Pandziczek, panda AI. Dwa języki to jak dwa zestawy słuchawek. Co dziś ćwiczymy?', 'Hey, {i}! Ich bin’s, Pandziczek, ein KI-Panda. Zwei Sprachen sind wie zwei Paar Kopfhörer. Was üben wir heute?']],
  swiateczny: [['Cześć, {i}! Tu Pandziczek, panda AI w czapce Mikołaja. Poćwiczymy polski, zanim wszyscy usiądą do stołu? Od czego zaczynamy?', 'Hallo, {i}! Hier ist Pandziczek, ein KI-Panda mit Weihnachtsmütze. Üben wir Polnisch, bevor sich alle an den Tisch setzen? Womit fangen wir an?'],
    ['Hej, {i}! To ja, Pandziczek, panda AI. Dwa języki to jak dwa zestawy prezentów. Co dziś ćwiczymy?', 'Hey, {i}! Ich bin’s, Pandziczek, ein KI-Panda. Zwei Sprachen sind wie doppelte Geschenke. Was üben wir heute?']],
};
/** Pierwsze spotkanie: to samo, co POZNANIE w zabawy.js, tylko podpis. {z}: gdy dorosły zatwierdza odpowiedzi. */
export const POZNANIE_PODPIS = { male: 'Hallo, {i}! Ich bin Pandziczek, ein Märchen-Panda mit KI! Ich bin kein echtes Tier, sondern ein sprechendes Programm mit einem dicken Bauch. Hihihi! Wenn dich etwas bedrückt, sag es immer einem Erwachsenen.{z} Und jetzt tippe auf meinen Bauch! Worüber reden wir?',
  duze: 'Hallo, {i}! Ich bin Pandziczek, ein sprechender KI-Panda. Ich bin ein Programm, deshalb irre ich mich manchmal, und es lohnt sich, mich zu überprüfen. Unsere Gespräche speichere ich nicht.{z} Wenn du mir etwas wirklich Ernstes erzählst, sieht ein Erwachsener nur ein Zeichen, dass er mit dir reden sollte. Deine Worte sieht er nicht. Womit fangen wir an?' };
export const DOROSLY_SPRAWDZA_PODPIS = { male: ' Manchmal prüft ein Erwachsener, ob ich gut antworte, und sieht dann deine Frage.', duze: ' Im Moment prüft ein Erwachsener meine Antworten, deshalb sieht er auch einen Teil deiner Fragen.' };

/** Zdania, które Pandziczek mówi najczęściej, i te, przy których podpis jest najważniejszy. Klucz to dokładny tekst po polsku. */
export const NA_EKRANIE_DE = {                                                                       // krótkie napisy pod Pandziczkiem
  'Słucham cię!': 'Ich höre zu!', 'Wybierz zabawę': 'Spiel aussuchen', 'Dotknij i mów': 'Tipp und sprich', 'Dotknij brzuszka i mów': 'Tipp auf den Bauch und sprich', 'Pyta dorosłego': 'Fragt Erwachsene',
  Zabawy: 'Spiele', Napisz: 'Schreib',
};
/** Zabawy na półce. Klucze jak w ikony.js. */
/** Nazwy działów półki. */
export const DZIALY_DE = { rozmowa: 'Plaudern', gry: 'Spiele und KI', glowa: 'Knobeln', nauka: 'Lernen', palcem: 'Malen und Schreiben', swiat: 'Die Welt', dzien: 'Mein Tag', polski: 'Polnisch sprechen' };
export const POLKA_DE = { gra: 'Spiel bauen', droga: 'Pfeile legen', nauka: 'Mein Lernplan', slad: 'Schreiben', koloruj: 'Ausmalen', kolory: 'Farben', globus: 'Globus', rekordy: 'Rekorde', rozmowki: 'Gespräche', slowka: 'Wörter', pogaduchy: 'Plaudern', bajka: 'Märchen', zagadka: 'Rätsel', odglosy: 'Tiere', liczymy: 'Rechnen', coumiem: 'Mein Können', literki: 'Buchstaben', uczucia: 'Gefühle', pamiec: 'Merkspiel', ciekawostka: 'Wusstest du?', angielski: 'Englisch', wyzwanie: 'Aufgabe', zart: 'Witze', oddech: 'Atmen', odcinki: 'Folgen', kalendarz: 'Kalender', misje: 'KI-Schule', prawda: 'Stimmt das?', lamiglowka: 'Knobeln', szyfr: 'Geheimschrift' };
export const PODPISY_DE = [
  ['Ojej, nie dosłyszałem. Powiedz jeszcze raz, troszkę głośniej!', 'Oje, das habe ich nicht verstanden. Sag es noch einmal, ein bisschen lauter!'],
  ['Hmm, słuchaweczki mi się zsunęły. Powtórzysz jeszcze raz?', 'Hm, meine Kopfhörer sind verrutscht. Sagst du es noch einmal?'],
  ['Coś zaszumiało mi w uszku. Spróbujmy jeszcze raz!', 'In meinem Ohr hat es gerauscht. Versuchen wir es noch einmal!'],
  ['Dziękuję, że mi o tym mówisz. Opowiedz o tym też komuś dorosłemu, komu ufasz. Dorośli umieją pomóc o wiele lepiej niż mała panda.', 'Danke, dass du mir das sagst. Erzähl es auch einem Erwachsenen, dem du vertraust. Erwachsene können viel besser helfen als ein kleiner Panda.'],
  ['Dobrze, że mi to mówisz. Jeśli coś cię martwi albo boli, powiedz o tym mamie, tacie albo innemu dorosłemu, któremu ufasz.', 'Gut, dass du mir das sagst. Wenn dich etwas bedrückt oder dir etwas wehtut, sag es Mama, Papa oder einem anderen Erwachsenen, dem du vertraust.'],
  ['Rozumiem. Opowiedz mi o tym więcej. A jeśli dzieje się coś złego, zawołaj teraz kogoś dorosłego.', 'Ich verstehe. Erzähl mir mehr davon. Und wenn etwas Schlimmes passiert, ruf jetzt einen Erwachsenen.'],
  ['Aha, słucham cię! Opowiedz mi o tym coś jeszcze.', 'Aha, ich höre dir zu! Erzähl mir noch etwas davon.'],
  ['Wracamy do bajki?', 'Zurück zum Märchen?'], ['To co, wracamy do bajki?', 'Na, zurück zum Märchen?'], ['Wracamy do zagadki?', 'Zurück zum Rätsel?'], ['To co, wracamy do zagadki?', 'Na, zurück zum Rätsel?'],
  ['Wracamy do zadania?', 'Zurück zur Aufgabe?'], ['To co, wracamy do zadania?', 'Na, zurück zur Aufgabe?'], ['Wracamy do zabawy?', 'Zurück zum Spiel?'], ['To co, wracamy do zabawy?', 'Na, zurück zum Spiel?'], ['Wracamy do rysowania?', 'Malen wir weiter?'], ['To co, wracamy do rysowania?', 'Na, malen wir weiter?'],
  ['Bajka poczeka!', 'Das Märchen wartet!'], ['A bajka grzecznie poczeka.', 'Und das Märchen wartet ganz brav.'], ['Zagadka poczeka!', 'Das Rätsel wartet!'], ['Zadanie poczeka!', 'Die Aufgabe wartet!'], ['Zabawa poczeka!', 'Das Spiel wartet!'], ['Rysunek poczeka!', 'Das Bild wartet!'],
  ['Tego bajka nie zdradza, więc możesz to wymyślić po swojemu!', 'Das verrät das Märchen nicht, also darfst du es dir selbst ausdenken!'],
  ['Słucham cię. I co było dalej?', 'Ich höre dir zu. Und wie ging es weiter?'],
  ['Mhm! Mów dalej, słucham całymi uszkami.', 'Mhm! Erzähl weiter, ich bin ganz Ohr.'],
  ['O, tego jeszcze nie słyszałem! Opowiesz mi więcej?', 'Oh, das habe ich noch nie gehört! Erzählst du mir mehr?'],
  ['Słucham, słucham! Moje uszka aż się nastawiły.', 'Ich höre, ich höre! Meine Ohren haben sich schon aufgestellt.'],
  ['Rozumiem. Opowiedz mi o tym więcej.', 'Ich verstehe. Erzähl mir mehr davon.'],
  ['Słucham cię uważnie. Co było potem?', 'Ich höre dir genau zu. Was war danach?'],
  ['Dziękuję, że mi mówisz. Powiedz mi o tym jeszcze trochę.', 'Danke, dass du es mir sagst. Erzähl mir noch ein bisschen davon.'],
  ['Słucham. Co było dalej?', 'Ich höre zu. Wie ging es weiter?'],
  ['Aha. Powiedz coś więcej, bo chcę dobrze zrozumieć.', 'Aha. Sag mir etwas mehr, damit ich es richtig verstehe.'],
  ['Mów dalej, słucham.', 'Erzähl weiter, ich höre zu.'],
  ['O, tego jeszcze nie słyszałem. Opowiesz więcej?', 'Oh, das habe ich noch nicht gehört. Erzählst du mehr?'],
  ['Nic nie szkodzi! To może ja coś zaproponuję.', 'Macht nichts! Dann schlage ich etwas vor.'],
  ['W porządku, ja też czasem nie wiem. Wybierz coś dla nas!', 'Alles gut, ich weiß es manchmal auch nicht. Such etwas für uns aus!'],
  ['Dziękuję, że mi o tym mówisz. Opowiedz o tym też komuś dorosłemu w domku.', 'Danke, dass du mir das erzählst. Erzähl es auch einem Erwachsenen zu Hause.'],
  ['Słucham całymi uszkami! Nie wszystko jeszcze rozumiem, ale mama, tata albo ktoś bliski na pewno chętnie też posłucha.', 'Ich bin ganz Ohr! Ich verstehe noch nicht alles, aber Mama, Papa oder jemand, der dir nahesteht, hört dir bestimmt auch gern zu.'],
  ['Aha, słucham cię! Możesz powiedzieć mi to innymi słowami. A jak to coś ważnego, powiedz też komuś dorosłemu.', 'Aha, ich höre dir zu! Du kannst es mir auch mit anderen Worten sagen. Und wenn es etwas Wichtiges ist, sag es auch einem Erwachsenen.'],
  ['Słucham cię, choć nie wszystko jeszcze rozumiem. Opowiedz o tym też komuś dorosłemu w domu.', 'Ich höre dir zu, auch wenn ich noch nicht alles verstehe. Erzähl es auch einem Erwachsenen zu Hause.'],
  ['Hmm, tego jeszcze nie łapię. Powiesz mi to innymi słowami?', 'Hm, das verstehe ich noch nicht. Sagst du es mir mit anderen Worten?'],
  ['Słucham! Tylko nie wszystko rozumiem, bo dopiero się uczę. Opowiedz mi o tym trochę inaczej.', 'Ich höre zu! Ich verstehe nur noch nicht alles, weil ich erst lerne. Erzähl es mir ein bisschen anders.'],
  ['Moje uszka usłyszały, ale główka jeszcze nie wie, o co chodzi. Powiedz to troszkę prościej.', 'Meine Ohren haben es gehört, aber mein Kopf weiß noch nicht, was gemeint ist. Sag es ein bisschen einfacher.'],
  ['Tego jeszcze nie łapię. Powiesz to innymi słowami?', 'Das verstehe ich noch nicht. Sagst du es mit anderen Worten?'],
  ['Słucham, ale nie wszystko rozumiem, bo ciągle się uczę. Spróbuj to powiedzieć trochę prościej.', 'Ich höre zu, verstehe aber nicht alles, weil ich noch lerne. Versuch, es etwas einfacher zu sagen.'],
  ['Słyszę cię dobrze, tylko nie wiem, o co chodzi. Powiedz mi coś więcej.', 'Ich höre dich gut, ich weiß nur nicht, worum es geht. Erzähl mir etwas mehr.'],
  ['Powiedz to jeszcze raz, innymi słowami, bo chcę dobrze zrozumieć. A jeśli to coś ważnego, powiedz też komuś dorosłemu.', 'Sag es noch einmal mit anderen Worten, denn ich möchte dich gut verstehen. Und wenn es etwas Wichtiges ist, sag es auch einem Erwachsenen.'],
  ['Dziękuję, że mi mówisz. Takie rzeczy warto też obgadać na żywo z kimś dorosłym, komu ufasz.', 'Danke, dass du es mir sagst. Über so etwas spricht man am besten auch direkt mit einem Erwachsenen, dem man vertraut.'],
  ['Hmmm, niech pomyślę...', 'Hm, lass mich überlegen...'],
  ['Ooo, ciekawe pytanko! Już szukam w główce...', 'Oh, spannende Frage! Ich suche schon in meinem Kopf...'],
  ['Chwileczkę, poprawię słuchaweczki i pomyślę...', 'Einen Moment, ich rücke meine Kopfhörer zurecht und denke nach...'],
  ['Oj, to wymaga myślenia dwiema łapkami...', 'Oh, dafür muss ich mit beiden Pfoten nachdenken...'],
  ['Czekaj, czekaj, już prawie mam...', 'Warte, warte, ich habe es fast...'],
  ['Zapytam jeszcze dorosłego, czy dobrze to wytłumaczę.', 'Ich frage noch einen Erwachsenen, ob ich es richtig erkläre.'],
  ['Hmmm, zapytajmy o to razem mamę albo tatę!', 'Hm, fragen wir zusammen Mama oder Papa!'],
  ['Ojej, moje uszka nic nie słyszą! Wybierz zabawę na półeczce.', 'Oje, meine Ohren hören nichts! Such dir ein Spiel im Regal aus.'],
  ['Hmmm, moje uszka dopiero się budzą. Spróbujmy za chwileczkę!', 'Hm, meine Ohren wachen gerade erst auf. Versuchen wir es gleich noch einmal!'],
  ['Ojej, coś zaszumiało! Wybierz zabawę na półeczce.', 'Oje, da hat etwas gerauscht! Such dir ein Spiel im Regal aus.'],
  ['Hmmm, tu wolę nie zgadywać. Zapytajmy o to razem mamę albo tatę!', 'Hm, hier möchte ich lieber nicht raten. Fragen wir zusammen Mama oder Papa!'],
  ['Ojej, tego nie jestem pewien. Najlepiej sprawdzić to z kimś dorosłym.', 'Oje, da bin ich mir nicht sicher. Am besten schaust du mit einem Erwachsenen nach.'],
  ['O, to pytanko jest trudniejsze niż liczenie moich łapek! Zapytaj mamę albo tatę, a potem możemy pogadać o czymś innym.', 'Oh, diese Frage ist schwerer, als meine Pfoten zu zählen! Frag Mama oder Papa, und danach können wir über etwas anderes reden.'],
  ['Fajnie się z tobą gadało! Teraz odpocznij, napij się wody i pobaw się czymś bez ekranu. Pa, pa!', 'Es war schön, mit dir zu reden! Ruh dich jetzt aus, trink etwas Wasser und spiel etwas ohne Bildschirm. Tschüss!'],
  ['Pora na przerwę! Moje łapki idą odpocząć, a ty opowiedz komuś w domku, co dziś robiliśmy. Pa, pa!', 'Zeit für eine Pause! Meine Pfoten ruhen sich aus, und du erzählst jemandem zu Hause, was wir heute gemacht haben. Tschüss!'],
  ['Dobrze się z tobą gadało, {i}! Zrób teraz przerwę od ekranu, napij się wody i rozprostuj nogi. Cześć!', 'Es war schön, mit dir zu reden, {i}! Mach jetzt eine Pause vom Bildschirm, trink etwas Wasser und beweg dich ein bisschen. Tschüss!'],
  ['Pora na przerwę, {i}. Opowiedz komuś w domu, co dziś było najciekawsze. Cześć!', 'Zeit für eine Pause, {i}. Erzähl jemandem zu Hause, was heute am spannendsten war. Tschüss!'],
  ['Mój bambusowy zegar mówi, że zaraz kończymy. Jeszcze chwileczka i robimy przerwę!', 'Meine Bambusuhr sagt, dass wir gleich aufhören. Noch einen Moment, dann machen wir Pause!'],
  ['Zaraz pora na przerwę. Dokończmy spokojnie to, co zaczęliśmy!', 'Gleich ist Pause. Machen wir in Ruhe fertig, was wir angefangen haben!'],
  ['Bambusowy zegar pokazuje, że zaraz przerwa. Dokończmy to, co zaczęliśmy.', 'Die Bambusuhr zeigt: Gleich ist Pause. Machen wir fertig, was wir angefangen haben.'],
  ['Jeszcze chwila i kończymy. Ostatnia rzecz na dziś!', 'Noch einen Moment, dann hören wir auf. Die letzte Sache für heute!'],
  // zwykła rozmowa i wskazówki w zabawach
  ['Hmm, nie wiem, czy to na żarty, czy naprawdę. Jeśli to dzieje się naprawdę, opowiedz o tym zaraz mamie, tacie albo innemu dorosłemu, któremu ufasz. A gdy jest groźnie, dzwonimy pod 112.', 'Hm, ich weiß nicht, ob das ein Witz ist oder ob es stimmt. Wenn es wirklich passiert, erzähl es gleich Mama, Papa oder einem anderen Erwachsenen, dem du vertraust. Und wenn es gefährlich ist, rufen wir die 112 an.'],
  ['Dobrze, już cichutko siedzę. Jak będziesz mieć ochotę, dotknij mojego brzuszka.', 'Gut, ich bin jetzt ganz leise. Wenn du Lust hast, tipp auf meinen Bauch.'],
  ['Zawołaj głośno jeszcze raz albo pójdź poszukać. Ja spokojnie poczekam!', 'Ruf noch einmal laut oder geh nachschauen. Ich warte hier in Ruhe!'],
  ['Super pomysł! Czego się dzisiaj pouczymy?', 'Super Idee! Was lernen wir heute?'],
  ['Dobrze, nie ma sprawy! Możemy pogadać o czymś innym albo chwilę odpocząć.', 'Gut, kein Problem! Wir können über etwas anderes reden oder kurz Pause machen.'],
  ['Super! O czym teraz pogadamy?', 'Super! Worüber reden wir jetzt?'],
  ['Dobrze! O czym teraz pogadamy?', 'Gut! Worüber reden wir jetzt?'],
  ['Dobrze! To możemy pogadać o czymś innym albo po prostu chwilę posiedzieć.', 'Gut! Dann können wir über etwas anderes reden oder einfach kurz sitzen.'],
  ['Dobrze! Było super. Moje łapki też chętnie odpoczną.', 'Gut! Das war super. Meine Pfoten ruhen sich auch gern aus.'],
  ['Jasne! Fajnie się bawiłem. Teraz mała przerwa dla brzuszka.', 'Klar! Das hat Spaß gemacht. Jetzt hat mein Bauch eine kleine Pause.'],
  ['Jasne! To powiedz, na co masz ochotę.', 'Klar! Dann sag mir, worauf du Lust hast.'],
  ['Nic nie szkodzi! Jak ci się przypomni, chętnie posłucham.', 'Macht nichts! Wenn es dir wieder einfällt, höre ich gern zu.'],
  ['Idzie ci świetnie! Chcesz coś trudniejszego?', 'Das läuft super bei dir! Möchtest du etwas Schwierigeres?'],
  ['Ale tempo! Mam trudniejsze. Bierzemy?', 'Was für ein Tempo! Ich habe etwas Schwierigeres. Machen wir das?'],
  ['To dla ciebie już pestka. Spróbujemy trudniejszego?', 'Das ist für dich schon kinderleicht. Probieren wir etwas Schwierigeres?'],
  ['I to już wszystko! Teraz wiem, jakie zadania będą dla ciebie w sam raz.', 'Und das war schon alles! Jetzt weiß ich, welche Aufgaben genau richtig für dich sind.'],
  ['Zostało ostatnie. Gotowe łapki?', 'Eine ist noch übrig. Sind die Pfoten bereit?'],
  ['Lecimy dalej?', 'Machen wir weiter?'],
  ['To już całkiem sporo! Robimy przerwę czy gramy dalej?', 'Das war schon ziemlich viel! Machen wir Pause oder spielen wir weiter?'],
  ['Dobrze, kończymy tę zabawę. Fajnie było!', 'Gut, wir hören mit dem Spiel auf. Das war schön!'],
  ['Popatrz na moją minkę. Jak myślisz, co teraz czuję?', 'Schau mein Gesicht an. Was glaubst du, wie fühle ich mich gerade?'],
  ['Przeczytaj słowo na ekranie, po jednej literce. Który obrazek do niego pasuje?', 'Lies das Wort auf dem Bildschirm, Buchstabe für Buchstabe. Welches Bild passt dazu?'],
  ['Popatrz uważnie na obrazki i zapamiętaj je. Zaraz jeden schowa mi się za brzuszkiem!', 'Schau dir die Bilder genau an und merk sie dir. Gleich versteckt sich eins hinter meinem Bauch!'],
  ['Hmmm, nie jestem pewien, czy dobrze usłyszałem. Powiedz jeszcze raz albo dotknij obrazka!', 'Hm, ich bin nicht sicher, ob ich dich richtig gehört habe. Sag es noch einmal oder tipp auf ein Bild!'],
  ['Hmmm, wybierz proszę jedną z dróg na ekranie albo powiedz ją na głos!', 'Hm, such dir bitte einen Weg auf dem Bildschirm aus oder sag ihn laut!'],
  ['Możesz policzyć na paluszkach albo na obrazku.', 'Du kannst mit den Fingern zählen oder auf dem Bild.'],
  ['Dotykaj paluszkiem każdego obrazka po kolei.', 'Tipp mit dem Finger auf jedes Bild, eins nach dem anderen.'],
  ['Jeszcze nic nie zdążyłem powiedzieć! Hihihi! Zapytaj mnie o coś.', 'Ich habe ja noch gar nichts gesagt! Hihihi! Frag mich etwas.'],
  ['O, zabawa! Możesz wybrać obrazek albo powiedzieć na głos: zagadka, bajeczka, liczenie, minki albo gra w pamięć.', 'Oh, spielen! Such dir ein Bild aus oder sag es laut auf Polnisch.'],
  ['Hurra, bawimy się! Wybierz coś z obrazków albo powiedz: pobawmy się w literki!', 'Hurra, wir spielen! Such dir ein Bild aus oder sag laut: pobawmy się w literki!'],
  ['Mam łamigłówki, szyfry, prawdę i fałsz albo misje w Szkole AI. Na co masz ochotę?', 'Ich habe Knobelaufgaben, Geheimschriften, „Stimmt das?“ und Missionen in der KI-Schule. Worauf hast du Lust?'],
  ['Możemy złamać szyfr, poćwiczyć matmę albo sprawdzić, czy dasz się nabrać w prawdę i fałsz. Co wybierasz?', 'Wir können eine Geheimschrift knacken, Mathe üben oder testen, ob du auf einen Trick hereinfällst. Was nimmst du?'],
  ['Ojejku, jeszcze nie. Spróbujmy jeszcze raz, powolutku. Ja też czasami liczę swoje łapki od nowa!', 'Oje, noch nicht. Versuchen wir es noch einmal, ganz langsam. Ich zähle meine Pfoten auch manchmal neu!'],
  ['Oj, to nie to. Spróbuj jeszcze raz, mamy czas.', 'Hm, das ist es nicht. Versuch es noch einmal, wir haben Zeit.'],
  ['Hmmm, jeszcze nie to. Nic nie szkodzi, próbujemy dalej!', 'Hm, das ist es noch nicht. Macht nichts, wir versuchen es weiter!'],
  ['Hmmm, drapię się po główce i nie wiem! Powiedz mi, proszę!', 'Hm, ich kratze mich am Kopf und weiß es nicht! Sag es mir bitte!'],
  ['Ojej, myślę całym brzuszkiem i nic! Poddaję się. Jaka jest odpowiedź?', 'Oje, ich denke mit dem ganzen Bauch und nichts! Ich gebe auf. Wie heißt die Antwort?'],
  // pogaduchy: pytanie ma być jasne od razu, bo tu dziecko mówi najwięcej
  ['Gdyby twój pluszak umiał mówić, co by powiedział?', 'Wenn dein Kuscheltier sprechen könnte, was würde es sagen?'],
  ['A w co lubicie się razem bawić?', 'Und was spielt ihr gern zusammen?'],
  ['Jaki kolor ma dziś twój humor?', 'Welche Farbe hat deine Laune heute?'],
  ['Co pomaga, żeby był jeszcze weselszy?', 'Was hilft, damit sie noch fröhlicher wird?'],
  ['Co dobrego było dzisiaj do jedzonka?', 'Was gab es heute Leckeres zu essen?'],
  ['A co zjemy na pikniku?', 'Und was essen wir beim Picknick?'],
  ['Jedziemy na wyprawę! Co pakujemy do plecaka?', 'Wir machen einen Ausflug! Was packen wir in den Rucksack?'],
  ['Dokąd idziemy?', 'Wohin gehen wir?'],
  ['Jakim zwierzątkiem chcesz być przez jeden dzień?', 'Welches Tier möchtest du einen Tag lang sein?'],
  ['A jaki wydajesz dźwięk?', 'Und welches Geräusch machst du?'],
  ['Kto umie cię najlepiej rozśmieszyć?', 'Wer bringt dich am besten zum Lachen?'],
  ['A jak ty rozśmieszysz tę osobę?', 'Und wie bringst du diese Person zum Lachen?'],
  ['Co narysujesz dziś na wielkiej kartce?', 'Was malst du heute auf ein großes Blatt?'],
  ['A jakich kolorów użyjesz?', 'Und welche Farben nimmst du?'],
  ['Budujemy domek dla pandy! Co musi w nim być?', 'Wir bauen ein Haus für einen Panda! Was muss drin sein?'],
  ['A kto będzie w nim mieszkał razem ze mną?', 'Und wer wohnt dort mit mir zusammen?'],
  ['Co fajnego robisz, kiedy pada deszcz?', 'Was machst du Schönes, wenn es regnet?'],
  ['A kiedy świeci słońce?', 'Und wenn die Sonne scheint?'],
  ['Jaka jest twoja ulubiona zabawa?', 'Was spielst du am liebsten?'],
  ['Kogo zaprosisz do niej dzisiaj?', 'Wer darf heute mitspielen?'],
  ['Dostajesz supermoc, ale tylko na jeden dzień. Jaką wybierasz?', 'Du bekommst eine Superkraft, aber nur für einen Tag. Welche nimmst du?'],
  ['Co robisz z nią najpierw?', 'Was machst du damit zuerst?'],
  ['Lecisz na Marsa i możesz zabrać trzy rzeczy. Co pakujesz?', 'Du fliegst zum Mars und darfst drei Sachen mitnehmen. Was packst du ein?'],
  ['A kogo zabierasz ze sobą?', 'Und wen nimmst du mit?'],
  ['Gdyby zwierzęta umiały mówić, które byłoby najbardziej wygadane?', 'Wenn Tiere sprechen könnten, welches würde am meisten reden?'],
  ['A które wolałoby milczeć?', 'Und welches würde lieber schweigen?'],
  ['Wymyślasz nowy przedmiot w szkole. Jaki to przedmiot?', 'Du erfindest ein neues Schulfach. Welches ist es?'],
  ['Co będzie na pierwszej lekcji?', 'Was kommt in der ersten Stunde dran?'],
  ['Wolisz rozmawiać ze zwierzętami czy znać wszystkie języki świata?', 'Möchtest du lieber mit Tieren reden oder alle Sprachen der Welt können?'],
  ['O co pytasz najpierw?', 'Was fragst du zuerst?'],
  ['Jaki wynalazek jest według ciebie najlepszy na świecie?', 'Welche Erfindung ist für dich die beste der Welt?'],
  ['A czego nikt jeszcze nie wymyślił, a bardzo by się przydało?', 'Und was hat noch niemand erfunden, obwohl man es gut brauchen könnte?'],
  ['Rządzisz domem przez jeden dzień. Jaka jest twoja pierwsza decyzja?', 'Du bestimmst zu Hause einen Tag lang alles. Was entscheidest du zuerst?'],
  ['A co zostaje dokładnie tak, jak jest?', 'Und was bleibt genau so, wie es ist?'],
  ['Co ostatnio rozśmieszyło cię najbardziej?', 'Worüber hast du zuletzt am meisten gelacht?'],
  ['A kto z twoich bliskich ma najzabawniejszy śmiech?', 'Und wer in deiner Familie hat das lustigste Lachen?'],
  ['Czego chcesz się nauczyć w najbliższym czasie?', 'Was möchtest du als Nächstes lernen?'],
  ['Kto może ci w tym pomóc?', 'Wer kann dir dabei helfen?'],
  ['Co było dzisiaj najlepsze?', 'Was war heute das Beste?'],
  ['A co było trochę trudne?', 'Und was war ein bisschen schwierig?'],
  ['Budujesz domek na drzewie. Co musi w nim być?', 'Du baust ein Baumhaus. Was muss drin sein?'],
  ['Kogo zapraszasz jako pierwszego gościa?', 'Wen lädst du als Erstes ein?'],
  ['Co umiesz tak dobrze, że można by tego uczyć innych?', 'Was kannst du so gut, dass man es anderen beibringen könnte?'],
  ['Jak wytłumaczyć to komuś, kto robi to pierwszy raz?', 'Wie erklärst du es jemandem, der es zum ersten Mal macht?'],
  ['Gdyby można było cofnąć się w czasie, do jakiej epoki lecisz?', 'Wenn du durch die Zeit reisen könntest, wohin würdest du fliegen?'],
  ['Co chcesz tam sprawdzić na własne oczy?', 'Was möchtest du dort mit eigenen Augen sehen?'],
  ['Masz jedną reklamę do pokazania całemu światu. Co ma na niej być?', 'Du darfst der ganzen Welt ein einziges Plakat zeigen. Was ist drauf?'],
  ['Dlaczego akurat to?', 'Warum gerade das?'],
  // Krótkie odzywki: „poczekaj”, „to za trudne”, „daj inną”.
  ['Jasne, poczekam! Poprawię sobie słuchaweczki.', 'Klar, ich warte! Ich rücke mir die Kopfhörer zurecht.'],
  ['Spokojnie, poczekam. Mnie się nigdzie nie spieszy.', 'Ganz in Ruhe, ich warte. Ich habe es nicht eilig.'],
  ['Jasne! Na co masz ochotę?', 'Klar! Worauf hast du Lust?'],
  ['Dobrze, zmieniamy! Co wybierasz?', 'Gut, wir machen etwas anderes! Was möchtest du?'],
  ['Teraz twoja kolej! Zgaduj śmiało.', 'Jetzt bist du dran! Rate einfach.'],
  ['Czekam na twoją odpowiedź. Powiedz ją albo dotknij na ekranie!', 'Ich warte auf deine Antwort. Sag sie oder tippe auf den Bildschirm!'],
  ['Teraz ty wybierasz! Powiedz to albo dotknij na ekranie.', 'Jetzt wählst du! Sag es oder tippe auf den Bildschirm.'],
  ['Teraz ty decydujesz, co będzie dalej! Wybierz drogę.', 'Jetzt entscheidest du, wie es weitergeht! Wähle einen Weg.'],
  ['Najpierw zgadnij, a potem wszystko ci powiem!', 'Rate zuerst, dann erzähle ich dir alles!'],
  ['W bajkach tak już bywa! Hihihi! Wybierz, co będzie dalej.', 'Im Märchen ist das eben so! Hihihi! Wähle, wie es weitergeht.'],
  ['Więcej o tym nie wiem. Resztę sprawdź z kimś dorosłym albo w książce.', 'Mehr weiß ich darüber nicht. Schau mit einem Erwachsenen oder in einem Buch nach.'],
  ['Naprawdę! Też się zdziwiłem, kiedy się o tym dowiedziałem. Możesz mnie zapytać, skąd to wiem.', 'Wirklich! Ich habe auch gestaunt, als ich das erfahren habe. Du kannst mich fragen, woher ich das weiß.'],
  ['Serio, serio! Hihihi!', 'Echt, wirklich! Hihihi!'],
  ['Hihihi, nie! To był tylko żart.', 'Hihihi, nein! Das war nur ein Witz.'],
  ['To bajeczka, więc wszystko jest wymyślone. Hihihi!', 'Das ist ein Märchen, also ist alles ausgedacht. Hihihi!'],
  ['Hmmm, tego już nie wiem! To świetne pytanie do kogoś dorosłego albo do książki.', 'Hmmm, das weiß ich nicht! Das ist eine tolle Frage für einen Erwachsenen oder für ein Buch.'],
  ['Powiedz mi całe pytanie, a ja nadstawię uszka!', 'Sag mir die ganze Frage, ich spitze die Ohren!'],
  ['Skoro łatwe, to mów odpowiedź! Hihihi!', 'Wenn es so leicht ist, dann sag mir die Antwort! Hihihi!'],
  ['Oho, sprytna główka! To może coś trudniejszego?', 'Oho, kluges Köpfchen! Wie wäre es mit etwas Schwierigerem?'],
  ['Nic nie szkodzi! Wybierzmy coś łatwiejszego.', 'Macht nichts! Nehmen wir etwas Leichteres.'],
  ['Ojej, zgaduję... pierożek? Hihihi! Lepiej ty mi powiedz.', 'Oje, ich rate... eine Pirogge? Hihihi! Sag du es mir lieber.'],
  ['Chętnie, tylko teraz nie mamy żadnej zagadki.', 'Gern, aber wir haben gerade kein Rätsel.'],
  // „Kto widzi, co mówię?” ma być jasne w obu językach.
  ['Nie zapisuję tego, co mówisz, i nie powtarzam twoich słów. Ale gdy coś jest bardzo ważne albo groźne, daję dorosłemu znak, żeby z tobą porozmawiał. Dorośli umieją pomóc!', 'Ich speichere nicht, was du sagst, und wiederhole deine Worte nicht. Aber wenn etwas sehr wichtig oder gefährlich ist, gebe ich einem Erwachsenen ein Zeichen, damit er mit dir redet. Erwachsene können helfen!'],
  ['Niczego nie zapisuję. Czasem dorosły sprawdza, czy mądrze odpowiadam, i wtedy widzi twoje pytanie. A gdy coś jest bardzo ważne albo groźne, daję mu znak, żeby z tobą porozmawiał.', 'Ich speichere nichts. Manchmal prüft ein Erwachsener, ob ich klug antworte, und sieht dann deine Frage. Und wenn etwas sehr wichtig oder gefährlich ist, gebe ich ihm ein Zeichen, damit er mit dir redet.'],
  ['Niczego nie zapisuję i nie powtarzam twoich słów. Jest jeden wyjątek: przy czymś naprawdę poważnym dorosły widzi znak, że warto z tobą porozmawiać. Bez szczegółów, więc najlepiej opowiedzieć mu o tym własnymi słowami.', 'Ich speichere nichts und wiederhole deine Worte nicht. Eine Ausnahme gibt es: Bei etwas wirklich Ernstem sieht ein Erwachsener ein Zeichen, dass er mit dir reden sollte. Ohne Einzelheiten, also erzähl es ihm am besten mit deinen eigenen Worten.'],
  ['Mówię uczciwie: gdy nie mam gotowej odpowiedzi, dorosły najpierw czyta twoje pytanie i to, co chcę powiedzieć. Rozmów nie zapisuję. A przy czymś naprawdę poważnym dorosły widzi tylko znak, że warto z tobą porozmawiać.', 'Ganz ehrlich: Wenn ich keine fertige Antwort habe, liest zuerst ein Erwachsener deine Frage und das, was ich sagen will. Gespräche speichere ich nicht. Und bei etwas wirklich Ernstem sieht ein Erwachsener nur ein Zeichen, dass er mit dir reden sollte.'],
];

/** Zdrobnienia z zabawy w angielskie słówka. */
export const ZDROBNIENIA_DE = { kotek: 'die Katze', piesek: 'der Hund', rybka: 'der Fisch', ptaszek: 'der Vogel', 'słoneczko': 'die Sonne', gwiazdka: 'der Stern', domek: 'das Haus' };
/** Gdy Pandziczek mówi coś z troską, a dokładnego podpisu nie ma. */
export const TROSKA_DE = 'Das klingt nicht leicht. Erzähl es auch Mama, Papa oder einem anderen Erwachsenen, dem du vertraust.';
/** Drugi wiersz na najczęstszych przyciskach. */
export const PRZYCISKI_DE = { 'Wracamy ▶️': 'Weiter', 'Zagraj ▶️': 'Spielen', 'Układamy ▶️': 'Los geht es', 'Podpowiedź 💡': 'Tipp', 'Zmień coś ✏️': 'Etwas ändern', 'Wystarczy ✋': 'Genug', 'Jeszcze raz ▶️': 'Noch einmal', 'Inny błąd 🐞': 'Anderer Fehler', 'Znajdź błąd 🐞': 'Fehler suchen', 'Łatwiej 🐢': 'Leichter', 'Szybciej ⏩': 'Schneller', 'Wolniej 🐌': 'Langsamer', 'Więcej przeszkód 🚧': 'Mehr Hindernisse', 'Mniej przeszkód 🚧': 'Weniger Hindernisse', 'Dodaj przeszkody 🚧': 'Hindernisse dazu', 'Inny bohater 🎭': 'Andere Figur', 'Inne miejsce 🏝️': 'Anderer Ort', 'Niech skacze 🐸': 'Soll springen', 'Pokaż mi 👀': 'Zeig es mir', 'Inna literka 🔁': 'Anderer Buchstabe', 'Inna cyfra 🔁': 'Andere Zahl', 'Inne słowo 🔁': 'Anderes Wort', 'Inny szlaczek 🔁': 'Anderes Muster', 'Inny obrazek 🔁': 'Anderes Bild', 'Gotowe ✅': 'Fertig', 'Wymyśl swoją ✨': 'Denk dir was aus', 'Jeszcze raz 🔁': 'Noch einmal', 'Dorysuj 🖍️': 'Noch jemand', 'Losuj 🎲': 'Zufall', 'Inne 🔁': 'Andere', 'Nic, gotowe ✅': 'Nichts, fertig', 'Dziewczynkę 👧': 'Ein Mädchen', 'Chłopca 👦': 'Einen Jungen', 'Tak ▶️': 'Ja', 'Nie teraz ✋': 'Jetzt nicht', 'Powiedz! 👂': 'Sag es!', 'Jeszcze jedno ▶️': 'Noch eins', 'Dalej ▶️': 'Weiter', 'Wystarczy ✋': 'Das reicht', 'Przerwa ✋': 'Pause', 'Jeszcze raz 🔊': 'Noch einmal', 'Następne słówko ▶️': 'Nächstes Wort', 'Następne ▶️': 'Weiter', 'Inne pytanie 🔁': 'Andere Frage', 'Prawda ✅': 'Stimmt', 'Fałsz ❌': 'Stimmt nicht', 'Nie ✋': 'Nein',
  'Rozmówki 💬': 'Gespräche', 'Słówka 🔤': 'Wörter', 'Bajeczka 📖': 'Märchen', 'Ciekawostka 🌍': 'Wusstest du?', 'Ciekawostka ✨': 'Wusstest du?', 'Co je? 😋': 'Was frisst es?', 'Gdzie mieszka? 🌍': 'Wo lebt es?', 'Gdzie mieszka? 🏡': 'Wo wohnt es?', 'Ile waży? ⚖️': 'Wie schwer?', 'Ile żyje? 🎂': 'Wie alt wird es?', 'Jak szybko? 💨': 'Wie schnell?', 'Ile mierzy? 📏': 'Wie groß?', 'Inne zwierzę 🐾': 'Anderes Tier', 'Zagadka ❓': 'Rätsel', 'Pogadajmy 💬': 'Reden', 'Łamigłówka 🧠': 'Knobeln', 'Szkoła AI 🤖': 'KI-Schule' };

/** Dziecko powiedziało coś po niemiecku i nie wiemy co. Żadnego poprawiania ani zawstydzania. */
export const PO_NIEMIECKU_TROCHE = [
  ['Po niemiecku rozumiem tylko troszkę. Spróbuj po polsku, wystarczy jedno słówko! A jeśli to coś ważnego, powiedz to od razu dorosłemu.', 'Auf Deutsch verstehe ich nur ein bisschen. Versuch es auf Polnisch, ein einziges Wort reicht! Und wenn es etwas Wichtiges ist: Sag es gleich einem Erwachsenen.'],
  ['Hmm, mój niemiecki jeszcze raczkuje! Powiedz to po polsku, jak umiesz, albo wybierz coś z obrazków. Ważne sprawy opowiadaj od razu dorosłemu.', 'Hm, mein Deutsch krabbelt noch! Sag es auf Polnisch, so gut du kannst, oder such dir etwas aus. Wichtige Sachen erzählst du am besten gleich einem Erwachsenen.'],
];
export const PO_ANGIELSKU_TROCHE = [
  ['Po angielsku rozumiem tylko troszkę. Spróbuj po polsku, wystarczy jedno słówko! A jeśli to coś ważnego, powiedz to od razu dorosłemu.', 'I only understand a little English. Try it in Polish, one word is enough! And if it is something important, tell a grown-up right away.'],
];
export const NIE_MAM_DE = ['Tego słówka nie mam w swoim słowniczku, a zgadywać nie chcę. Zapytaj o nie kogoś dorosłego.', 'Dieses Wort steht nicht in meinem Wörterbuch, und raten möchte ich nicht. Frag einen Erwachsenen danach.'];

// ------------------------------------------------------------------ „pomost”: zwykłe niemieckie zdanie dziecka i to samo po polsku

/** w: wzór na słowach bez umlautów i znaków; pl, de: zdanie na tablicę; jako: Pandziczek odpowiada tak, jak na to polskie zdanie; zabawa: od razu ją zaczyna. */
export const POMOST = [
  { w: /^(ich hab(e)?|hab) (so |grossen? |total |voll )*hunger/, pl: 'Chce mi się jeść!', de: 'Ich habe Hunger!', t: 'Powiedz to w domu, na pewno coś się znajdzie.' },
  { w: /^(ich hab(e)?|hab) (so |grossen? |total |voll )*durst/, pl: 'Chce mi się pić!', de: 'Ich habe Durst!', t: 'Łyk wody zawsze dobrze robi.' },
  { w: /^ich bin (so |sehr |total |voll |ganz )*mude/, pl: 'Chce mi się spać!', de: 'Ich bin müde!', t: 'Każdy brzuszek potrzebuje odpoczynku.' },
  { w: /^(mir ist|es ist|ist) (so |sehr |total |voll )*langweilig/, pl: 'Nudzi mi się!', de: 'Mir ist langweilig!', t: 'Na nudę mam półkę pełną zabaw.' },
  { w: /^(mir ist|ist mir) (so |sehr |total )*kalt/, pl: 'Zimno mi!', de: 'Mir ist kalt!', t: 'Ciepły sweter pomoże.' },
  { w: /^(mir ist|ist mir) (so |sehr |total |zu )*(heiss|warm)/, pl: 'Gorąco mi!', de: 'Mir ist heiß!', t: 'Zdejmij coś i napij się wody.' },
  { w: /^ich muss (mal |jetzt |dringend |ganz )*(aufs? (klo|toilette)|auf die toilette|pipi|pinkeln|gross|klein)/, pl: 'Muszę do toalety!', de: 'Ich muss aufs Klo!', t: 'Leć, ja tu poczekam!' },
  { w: /^wo ist (die toilette|das klo|das bad)/, pl: 'Gdzie jest toaleta?', de: 'Wo ist die Toilette?', t: 'Zapytaj o to kogoś dorosłego.' },
  { w: /^(na )?wie geht s?( es)?( dir)?( heute)?$|^wie gehts( dir)?( heute)?$|^wie geht es dir/, pl: 'Jak się masz?', de: 'Wie geht es dir?', t: 'Ja mam się świetnie, brzuszek pełen pierożków!' },
  { w: /^(mir geht s|mir geht es|mir gehts|es geht mir) (sehr |ganz |richtig )*(gut|super|prima)/, pl: 'Mam się dobrze!', de: 'Mir geht es gut!', t: 'Hurra, to mamy dobry dzień!' },
  { w: /^guten morgen/, pl: 'Dzień dobry!', de: 'Guten Morgen!', t: 'Dzień dobry, dzień dobry!' }, { w: /^guten tag/, pl: 'Dzień dobry!', de: 'Guten Tag!', t: 'Dzień dobry, dzień dobry!' },
  { w: /^guten abend/, pl: 'Dobry wieczór!', de: 'Guten Abend!', t: 'Dobry wieczór!' }, { w: /^gute nacht/, pl: 'Dobranoc!', de: 'Gute Nacht!', t: 'Śpij dobrze i kolorowych snów!' },
  { w: /^(tschuss\w*|tschau|auf wiedersehen|bis bald|bis morgen|bis spater)( pandziczek)?$/, pl: 'Pa, pa!', de: 'Tschüss!', jako: 'pa pa' },
  { w: /^(hallo|hey|hi|servus|moin)( pandziczek| panda)?$/, pl: 'Cześć!', de: 'Hallo!', t: 'Cześć, cześć! Macham łapką.' },
  { w: /^(vielen |lieben )?dank(e)?( schon| dir| pandziczek| sehr)*$/, pl: 'Dziękuję!', de: 'Danke!', t: 'Nie ma za co!' },
  { w: /^bitte( schon| sehr)?$/, pl: 'Proszę!', de: 'Bitte!', t: 'To magiczne słowo, działa wszędzie.' },
  { w: /^(entschuldigung|tut mir leid|es tut mir leid|sorry)$/, pl: 'Przepraszam!', de: 'Entschuldigung!', t: 'Nic się nie stało!' },
  { w: /^(ich )?(versteh(e)?|verstehe) (das |dich |es |dich leider |leider )*nicht|^was hast du gesagt|^wie bitte$/, pl: 'Nie rozumiem.', de: 'Ich verstehe nicht.', t: 'Nic nie szkodzi! Możesz też poprosić: Powiedz wolniej, proszę!' },
  { w: /(sprich|rede|red) (bitte |mal |ein bisschen |etwas )*langsamer|nicht so schnell/, pl: 'Powiedz wolniej, proszę!', de: 'Sprich bitte langsamer!', t: 'Już zwalniam, jak żółwik.' },
  { w: /^(kannst du (das )?)?(bitte )?(noch ?mal|noch einmal|wiederhol\w*)( bitte| sagen| wiederholen)*$|^sag (das |es )?(bitte )?(noch ?mal|noch einmal)/, pl: 'Jeszcze raz, proszę!', de: 'Noch einmal, bitte!', jako: 'powtórz' },
  { w: /^wie (heisst|heist) du/, pl: 'Jak masz na imię?', de: 'Wie heißt du?', jako: 'jak masz na imię', odp: 'Ich heiße Pandziczek!' }, { w: /^wer bist du/, pl: 'Kim jesteś?', de: 'Wer bist du?', jako: 'kim jesteś', odp: 'Ich bin Pandziczek, ein KI-Panda wie aus einem Märchen. Ich bin ein Programm und kein echtes Tier.' },
  { w: /^bist du (echt|ein echter panda|ein mensch|ein roboter|ein computer|eine ki|lebendig)/, pl: 'Jesteś prawdziwy?', de: 'Bist du echt?', jako: 'czy jesteś prawdziwy', odp: 'Ich bin ein Programm mit KI, kein echter Panda und kein Mensch.' }, { w: /^wie alt bist du/, pl: 'Ile masz lat?', de: 'Wie alt bist du?', jako: 'ile masz lat' },
  { w: /^(ich heisse|mein name ist|ich bin (der|die) \w+$)/, pl: 'Mam na imię...', de: 'Ich heiße ...', t: 'I tu dodajesz swoje imię.' },
  { w: /(frohe|frohliche|schone) weihnachten/, pl: 'Wesołych świąt!', de: 'Frohe Weihnachten!', t: 'Wesołych świąt!' }, { w: /(frohes|gutes|schones) neues( jahr)?|guten rutsch/, pl: 'Szczęśliwego nowego roku!', de: 'Ein frohes neues Jahr!', t: 'I dużo pierożków!' },
  { w: /alles (gute|liebe)( zum geburtstag)?/, pl: 'Wszystkiego najlepszego!', de: 'Alles Gute!', t: 'Hurra, sto lat!' }, { w: /^guten appetit/, pl: 'Smacznego!', de: 'Guten Appetit!', t: 'Ja poproszę pierożki!' }, { w: /^gesundheit$/, pl: 'Na zdrowie!', de: 'Gesundheit!', t: 'Tak mówimy, gdy ktoś kichnie.' },
  { w: /^(wollen|konnen|lass uns|ich will|ich mochte|komm wir) (wir )?(was |etwas |zusammen |ein spiel )*spielen/, pl: 'Pobawmy się!', de: 'Lass uns spielen!', jako: 'pobawmy się' }, { w: /^was (machen|spielen) wir/, pl: 'Co robimy?', de: 'Was machen wir?', jako: 'co robimy' },
  { w: /(erzahl|lies|erzahlst|kannst du).{0,24}(geschichte|marchen)/, pl: 'Opowiedz mi bajkę!', de: 'Erzähl mir ein Märchen!', zabawa: 'bajka' }, { w: /(erzahl|kennst|erzahlst|kannst|sag|mach).{0,20}witz/, pl: 'Opowiedz mi żart!', de: 'Erzähl mir einen Witz!', zabawa: 'zart' },
  { w: /(ratsel|rate ?spiel)/, pl: 'Zadaj mi zagadkę!', de: 'Stell mir ein Rätsel!', zabawa: 'zagadka' },
  { w: /^(ich bin|bin) (so |sehr |total |ganz |heute |ein bisschen )*(traurig|unglucklich)/, pl: 'Smutno mi.', de: 'Ich bin traurig.', jako: 'smutno mi' }, { w: /^(ich bin|bin) (so |sehr |total |ganz |heute )*(wutend|sauer|bose)/, pl: 'Złoszczę się.', de: 'Ich bin wütend.', jako: 'złoszczę się' },
  { w: /^(ich hab(e)?|hab) (so |sehr |total |ein bisschen |grosse )*angst( im dunkeln| vor der dunkelheit| vorm dunkeln)?$/, pl: 'Boję się.', de: 'Ich habe Angst.', jako: 'boję się' },
  { w: /^ich (freue|freu) mich/, pl: 'Cieszę się!', de: 'Ich freue mich!', t: 'Ja też się cieszę! Aż brzuszek mi podskakuje.' }, { w: /^(ich bin|bin) (so |sehr |total |ganz |heute )*(glucklich|froh|frohlich)/, pl: 'Cieszę się!', de: 'Ich bin glücklich!', t: 'Super! Uśmiech jest zaraźliwy.' },
  { w: /^(das |es )?(schmeckt|ist) (mir )?(so |sehr |total |voll )*(gut|lecker)$|^lecker$/, pl: 'Pyszne!', de: 'Lecker!', t: 'To najmilsze słowo dla kucharza.' }, { w: /^(das |es )?schmeckt (mir )?(gar |uberhaupt )?nicht/, pl: 'Nie smakuje mi.', de: 'Es schmeckt mir nicht.', t: 'Możesz dodać: Ale dziękuję! Wtedy nikomu nie będzie przykro.' },
  { w: /^(ich mochte |ich will |kann ich )?(bitte )?(noch )?mehr( haben)?( bitte)?$|^noch (was|etwas|eins|einen|eine)( bitte)?$/, pl: 'Poproszę jeszcze!', de: 'Noch mehr, bitte!', t: 'Ja też zawsze proszę o dokładkę.' }, { w: /^(danke )?ich bin satt/, pl: 'Dziękuję, wystarczy!', de: 'Danke, ich bin satt!', t: 'Mój brzuszek też czasem mówi: dość!' },
  { w: /^(kannst|konntest) du mir( bitte| mal)* helfen$|^hilfst du mir( bitte| mal)*$/, pl: 'Pomożesz mi?', de: 'Hilfst du mir?', t: 'Jasne! Powiedz po polsku, z czym. A gdy to coś ważnego, zapytaj dorosłego.' },
  { w: /^(schau|guck|schau mal|guck mal|sieh mal)( hier| das| an)*$/, pl: 'Popatrz!', de: 'Schau mal!', t: 'Patrzę, patrzę, aż mi się słuchaweczki kręcą!' }, { w: /^(komm|komm mal|komm her)$/, pl: 'Chodź!', de: 'Komm!', t: 'Już drepczę!' }, { w: /^warte( mal| bitte| kurz)*$/, pl: 'Poczekaj!', de: 'Warte!', t: 'Czekam, siedzę na łapkach.' }, { w: /^los (geht s|gehts)|^los$/, pl: 'Zaczynamy!', de: 'Los geht’s!', t: 'Raz, dwa, trzy!' },
  { w: /(ich )?(kann|spreche|rede) (nur |leider |noch )*(kein|nicht so gut|nicht gut|nicht|nur ein bisschen|ein bisschen|wenig|nur wenig|etwas) polnisch|^ich (spreche|kann) nur deutsch/, pl: 'Mówię trochę po polsku.', de: 'Ich spreche ein bisschen Polnisch.', t: 'I to już jest super! Każdy zaczyna od jednego słówka.' },
  { w: /(ich )?(will|mag|mochte) (nicht|kein) (polnisch|auf polnisch)( sprechen| reden)?|^ich hore (erst mal |jetzt |lieber )*(nur )?zu$/, pl: 'Na razie tylko posłucham.', de: 'Ich höre erst mal nur zu.', t: 'Jasne, słuchanie też się liczy. A gdy przyjdzie ochota, spróbujemy jednego słówka.' },
  { w: /polnisch ist (so |sehr |echt |voll |zu |total )*(schwer|schwierig|doof|blod)/, pl: 'Polski jest trudny!', de: 'Polnisch ist schwer!', t: 'Oj, wiem! Na słowie szczęście nawet ja łamię sobie język. Idziemy po jednym słówku.' },
  { w: /(ich )?(schame|geniere) mich|mir ist (das |es )*peinlich/, pl: 'Trochę się wstydzę.', de: 'Ich schäme mich ein bisschen.', t: 'Rozumiem. Ze mną możesz ćwiczyć bez stresu, pandy nie oceniają. Zaczniemy od jednego słówka?' },
  { w: /^was ist das( hier)?$/, pl: 'Co to jest?', de: 'Was ist das?', t: 'Tak zapytasz o każdą rzecz na stole.' }, { w: /^was machst du( gerade| da| so)*$/, pl: 'Co robisz?', de: 'Was machst du?', t: 'Ja właśnie pilnuję pierożków!' },
  { w: /(weihnachtsmann|christkind|nikolaus)/, pl: 'Opowiedz mi o Mikołaju!', de: 'Erzähl mir vom Weihnachtsmann!', jako: 'opowiedz o Mikołaju' },
  { w: /^(ich will|ich mochte|ich mag) (nach hause|heim)$/, pl: 'Chcę do domu.', de: 'Ich möchte nach Hause.', t: 'Powiedz to dorosłemu, który jest z tobą. Na pewno cię wysłucha.' },
  // rodzina, dom i święta: całe krótkie zdania. Dłuższe zostają dla modelu albo dostają uczciwe „rozumiem tylko troszkę”.
  { w: /^(ich hab(e)?|wir haben) (auch |noch )*(einen (\w+en )?bruder und eine (\w+e )?schwester|eine (\w+e )?schwester und einen (\w+en )?bruder)$/, pl: 'Mam brata i siostrę!', de: 'Ich habe einen Bruder und eine Schwester!', t: 'To u was jest wesoło!' },
  { w: /^(ich hab(e)?|wir haben) (auch |noch )*zwei (\w+ )?schwestern$/, pl: 'Mam dwie siostry!', de: 'Ich habe zwei Schwestern!', t: 'To gotowa drużyna do zabawy!' }, { w: /^(ich hab(e)?|wir haben) (auch |noch )*zwei (\w+ )?bruder$/, pl: 'Mam dwóch braci!', de: 'Ich habe zwei Brüder!', t: 'To gotowa drużyna do zabawy!' },
  { w: /^(ich hab(e)?|wir haben) (auch |noch |nur )*einen (\w+en )?(bruder|zwillingsbruder)$/, pl: 'Mam brata!', de: 'Ich habe einen Bruder!', t: 'Super, jest z kim się pośmiać!' }, { w: /^(ich hab(e)?|wir haben) (auch |noch |nur )*eine (\w+e )?(schwester|zwillingsschwester)$/, pl: 'Mam siostrę!', de: 'Ich habe eine Schwester!', t: 'Super, jest z kim się pośmiać!' },
  { w: /^(ich hab(e)?) (keine geschwister|keinen bruder|keine schwester)$|^ich bin (ein )?einzelkind$/, pl: 'Nie mam rodzeństwa.', de: 'Ich habe keine Geschwister.', t: 'To tak jak ja, jedna panda w całym pokoiku!' },
  { w: /^(ich hab(e)?|wir haben) (eine )?(tolle|nette|grosse|kleine|lustige) familie$|^(ich hab(e)?|wir haben) (eine )?(mama|papa) (und )?(eine[n]? )?(mama|papa)( und)? (einen (\w+en )?bruder|eine (\w+e )?schwester)$|^(meine|unsere) familie ist (sehr |so |ziemlich )*(gross|klein|toll|lustig|super)$/, pl: 'Mam fajną rodzinę!', de: 'Ich habe eine tolle Familie!', t: 'Pomachaj wszystkim ode mnie łapką!' },
  { w: /^(die ganze |unsere ganze |meine ganze |die |unsere |meine )?familie ist (heute |jetzt |schon )*(da|hier|zusammen)$|^alle sind (da|hier)$/, pl: 'Jest cała rodzina!', de: 'Die ganze Familie ist da!', t: 'Ale super! Pomachaj wszystkim ode mnie łapką.' }, { w: /^wir haben (heute |viel )*(besuch|gaste)$/, pl: 'Mamy gości!', de: 'Wir haben Besuch!', t: 'Hurra, im więcej osób, tym weselej!' },
  { w: /^(mein |meine )?(mama|mami) (schlaft|macht ein nickerchen)( schon| gerade| noch| auf dem sofa| im sessel| im bett)*$/, pl: 'Mama śpi.', de: 'Mama schläft.', t: 'Ciii, to mówmy cichutko!' }, { w: /^(mein |meine )?(papa|papi) (schlaft|macht ein nickerchen)( schon| gerade| noch| auf dem sofa| im sessel| im bett)*$/, pl: 'Tata śpi.', de: 'Papa schläft.', t: 'Ciii, to mówmy cichutko!' }, { w: /^(mein |meine )?(oma) (schlaft|macht ein nickerchen)( schon| gerade| noch| auf dem sofa| im sessel| im bett)*$/, pl: 'Babcia śpi.', de: 'Oma schläft.', t: 'Ciii, to mówmy cichutko!' }, { w: /^(mein |meine )?(opa) (schlaft|macht ein nickerchen)( schon| gerade| noch| auf dem sofa| im sessel| im bett)*$/, pl: 'Dziadek śpi.', de: 'Opa schläft.', t: 'Ciii, to mówmy cichutko!' }, { w: /^(mein |meine )?(mama|mami) ist (gerade |jetzt |schon )*in der kuche$/, pl: 'Mama jest w kuchni.', de: 'Mama ist in der Küche.', t: 'Mniam, sprawdź, co tam pachnie!' }, { w: /^(mein |meine )?(papa|papi) ist (gerade |jetzt |schon )*in der kuche$/, pl: 'Tata jest w kuchni.', de: 'Papa ist in der Küche.', t: 'Mniam, sprawdź, co tam pachnie!' }, { w: /^(mein |meine )?(oma) ist (gerade |jetzt |schon )*in der kuche$/, pl: 'Babcia jest w kuchni.', de: 'Oma ist in der Küche.', t: 'Mniam, sprawdź, co tam pachnie!' }, { w: /^(mein |meine )?(opa) ist (gerade |jetzt |schon )*in der kuche$/, pl: 'Dziadek jest w kuchni.', de: 'Opa ist in der Küche.', t: 'Mniam, sprawdź, co tam pachnie!' },
  { w: /^wir sitzen (alle |gerade |schon )*am tisch$/, pl: 'Siedzimy przy stole!', de: 'Wir sitzen am Tisch!', t: 'To smacznego!' },
  { w: /^(ich schmucke|wir schmucken|ich hab(e)?|wir haben) (gerade |heute )*(den |einen )?(weihnachtsbaum|tannenbaum|baum)( geschmuckt)?$/, pl: 'Ubieramy choinkę!', de: 'Wir schmücken den Weihnachtsbaum!', t: 'Zostaw jedną bombkę dla mnie!' },
  { w: /^ich (gehe|geh) (schon |jetzt )*(in die |zur )(\w+ klasse|schule)$/, pl: 'Chodzę do szkoły.', de: 'Ich gehe in die Schule.', t: 'Tam codziennie czeka coś nowego!' }, { w: /^ich (gehe|geh) (noch |schon )*(in den kindergarten|in die kita)$/, pl: 'Chodzę do przedszkola.', de: 'Ich gehe in den Kindergarten.', t: 'Tam są najlepsze zabawy!' },
  { w: /^ich (spreche|rede|kann) (gut |schon |auch )*(deutsch und (ein bisschen )?polnisch|polnisch und deutsch)$/, pl: 'Mówię po niemiecku i po polsku.', de: 'Ich spreche Deutsch und Polnisch.', t: 'Ale super, dwa języki to dwa razy więcej kolegów!' }, { w: /^ich kann (schon |gut |auch )*schwimmen$/, pl: 'Umiem pływać!', de: 'Ich kann schwimmen!', t: 'Brawo! Moje łapki klaszczą.' }, { w: /^ich kann (schon |gut |auch )*(rad ?fahren|fahrrad fahren)$/, pl: 'Umiem jeździć na rowerze!', de: 'Ich kann Fahrrad fahren!', t: 'Brawo! Moje łapki klaszczą.' }, { w: /^ich kann (schon |gut |auch )*lesen$/, pl: 'Umiem czytać!', de: 'Ich kann lesen!', t: 'Brawo! Moje łapki klaszczą.' }, { w: /^(ich hab(e)?|mein zahn|bei mir) (einen )?(wackelzahn|wackelt|wackelt ein zahn)$/, pl: 'Rusza mi się ząb!', de: 'Ich habe einen Wackelzahn!', t: 'Hurra, rośnie nowy uśmiech!' },
  { w: /^ich hab(e)? (blaue|braune|grune|graue|schone) augen$/, pl: 'Mam ładne oczy!', de: 'Ich habe schöne Augen!', t: 'A ja mam czarne jak dwa guziki!' }, { w: /^ich hab(e)? (mein |ein )eigenes zimmer$/, pl: 'Mam swój pokój!', de: 'Ich habe mein eigenes Zimmer!', t: 'A w moim stoi bambus!' }, { w: /^(ich hab(e)?|wir haben) einen hund und eine katze$/, pl: 'Mam psa i kota!', de: 'Ich habe einen Hund und eine Katze!', t: 'Hau, hau i miau! Pogłaszcz oba zwierzaki ode mnie.' },
  { w: /^(ich hab(e)?|wir haben) (auch |noch )*einen (\w+en )?hund$/, pl: 'Mam psa!', de: 'Ich habe einen Hund!', t: 'Hau, hau! Pogłaszcz go ode mnie.' }, { w: /^(ich hab(e)?|wir haben) (auch |noch )*eine (\w+e )?katze$/, pl: 'Mam kota!', de: 'Ich habe eine Katze!', t: 'Miau! Pogłaszcz go ode mnie.' },
  { w: /^(ich bin|wir sind) (gerade |heute |jetzt |hier )*bei (meiner |unserer |der )?oma( und (meinem |dem )?opa)?$/, pl: 'Jestem u babci.', de: 'Ich bin bei Oma.', t: 'Tam na pewno pachnie czymś pysznym!' }, { w: /^(ich bin|wir sind) (gerade |heute |jetzt |hier )*bei (meinem |unserem |dem )?opa$/, pl: 'Jestem u dziadka.', de: 'Ich bin bei Opa.', t: 'Poproś go o śmieszną historię!' }, { w: /^(ich bin|wir sind) (gerade |heute |jetzt )*(zu hause|daheim)$/, pl: 'Jestem w domu.', de: 'Ich bin zu Hause.', t: 'W domku jest najprzytulniej!' },
  { w: /^(ich wohne|wir wohnen|ich lebe|wir leben) (jetzt |auch )*in deutschland$/, pl: 'Mieszkam w Niemczech.', de: 'Ich wohne in Deutschland.', t: 'A ja w bajkowym pokoiku z bambusem!' }, { w: /^(ich komme|wir kommen) aus deutschland$/, pl: 'Jestem z Niemiec.', de: 'Ich komme aus Deutschland.', t: 'Miło mi, a ja jestem z bajki!' },
  { w: /^(ich )?(lerne|lern|ube) (gerade |jetzt |auch |ein bisschen )*polnisch( (mit \w+|in der schule|zu hause))?$/, pl: 'Uczę się polskiego.', de: 'Ich lerne Polnisch.', t: 'I świetnie ci to idzie!' },
  { w: /^(meine )?(mama|mutter|mami) (spricht|redet|kann) (auch |nur |gut |immer |ein bisschen )*polnisch( mit mir)?$/, pl: 'Moja mama mówi po polsku.', de: 'Meine Mama spricht Polnisch.', t: 'To zaskocz ją dzisiaj nowym słówkiem!' }, { w: /^(mein )?(papa|vater|papi) (spricht|redet|kann) (auch |nur |gut |immer |ein bisschen )*polnisch( mit mir)?$/, pl: 'Mój tata mówi po polsku.', de: 'Mein Papa spricht Polnisch.', t: 'To zaskocz go dzisiaj nowym słówkiem!' }, { w: /^(meine )?oma (spricht|redet|kann) (auch |nur |gut |immer |ein bisschen )*polnisch( mit mir)?$/, pl: 'Moja babcia mówi po polsku.', de: 'Meine Oma spricht Polnisch.', t: 'To zaskocz ją dzisiaj nowym słówkiem!' },
  { w: /^das (ist|hier ist) (meine )?(mama|mutter)$/, pl: 'To jest moja mama.', de: 'Das ist meine Mama.', t: 'Dzień dobry! Macham łapką.' }, { w: /^das (ist|hier ist) (mein )?(papa|vater)$/, pl: 'To jest mój tata.', de: 'Das ist mein Papa.', t: 'Dzień dobry! Macham łapką.' }, { w: /^das (ist|hier ist) (meine )?oma$/, pl: 'To jest moja babcia.', de: 'Das ist meine Oma.', t: 'Dzień dobry! Macham łapką.' }, { w: /^das (ist|hier ist) (mein )?opa$/, pl: 'To jest mój dziadek.', de: 'Das ist mein Opa.', t: 'Dzień dobry! Macham łapką.' }, { w: /^das (ist|hier ist) mein (kleiner |grosser )?bruder$/, pl: 'To jest mój brat.', de: 'Das ist mein Bruder.', t: 'Cześć! Macham łapką.' }, { w: /^das (ist|hier ist) meine (kleine |grosse )?schwester$/, pl: 'To jest moja siostra.', de: 'Das ist meine Schwester.', t: 'Cześć! Macham łapką.' },
  { w: /^(ich liebe|ich hab(e)?) (meine )?(mama|mami)( (so |sehr |ganz doll )*lieb)?$/, pl: 'Kocham moją mamę!', de: 'Ich liebe meine Mama!', t: 'Powiedz jej to na głos, to najlepszy prezent!' }, { w: /^(ich liebe|ich hab(e)?) (meinen )?(papa|papi)( (so |sehr |ganz doll )*lieb)?$/, pl: 'Kocham mojego tatę!', de: 'Ich liebe meinen Papa!', t: 'Powiedz mu to na głos, to najlepszy prezent!' }, { w: /^(ich liebe|ich hab(e)?) (meine )?(oma|familie)( (so |sehr |ganz doll )*lieb)?$/, pl: 'Kocham moją rodzinę!', de: 'Ich liebe meine Familie!', t: 'Powiedz to dziś przy stole, wszyscy się uśmiechną!' },
  { w: /^(heute|morgen) ist (der |schon |endlich )*(heilig ?abend|weihnachten)$/, pl: 'Dzisiaj jest Wigilia!', de: 'Heute ist Heiligabend!', t: 'Wieczorem wypatruj pierwszej gwiazdki!' }, { w: /^wann (gibt es|gibts|kommen|bekommen wir|kriegen wir) (endlich |die |unsere )*geschenke$|^wann ist (die )?bescherung$/, pl: 'Kiedy będą prezenty?', de: 'Wann gibt es Geschenke?', t: 'Zapytaj o to po polsku kogoś z rodziny. Na pewno się uśmiechnie!' },
  { w: /^ich hab(e)? (heute |schon |auch )*(ein |viele |so viele |meine |zwei |drei )?(\w+ )?geschenke?( bekommen| gekriegt)?( von \w+( \w+)?)?$/, pl: 'Mam prezent!', de: 'Ich habe ein Geschenk!', t: 'Hurra, ale niespodzianka!' }, { w: /^(ich hab(e)?|heute hab(e)? ich) (heute )*geburtstag$/, pl: 'Mam urodziny!', de: 'Ich habe Geburtstag!', t: 'Hurra, wszystkiego najlepszego!' }, { w: /^(ich hab(e)? (morgen|bald)|(morgen|bald) hab(e)? ich) geburtstag$/, pl: 'Niedługo mam urodziny!', de: 'Ich habe bald Geburtstag!', t: 'Ojej, to już można odliczać dni!' },
  { w: /^was (gibt es|gibts|essen wir) (heute |denn )*(zu essen|zum essen)?$/, pl: 'Co jest do jedzenia?', de: 'Was gibt es zu essen?', t: 'Zapytaj o to w kuchni!' }, { w: /^(ich mag|ich liebe|ich esse gern) (piroggen|pierogi|pieroggen)$/, pl: 'Lubię pierogi!', de: 'Ich mag Piroggen!', t: 'Ja też! To moje ulubione danie.' }, { w: /^(meine )?(mama|oma) (kocht|backt)( gerade| heute| (was|etwas)( leckeres)?| kekse| platzchen| einen kuchen| kuchen| suppe| piroggen| pierogi)*$/, pl: 'Mama gotuje coś pysznego!', de: 'Mama kocht etwas Leckeres!', t: 'Mniam, aż tu pachnie!' },
  { w: /^(ich )?spiele?( gerade| jetzt| gern| draussen)*( mit (meinem |meiner |dem |der )?(bruder|schwester|papa|mama|oma|opa|freund|freundin|cousin|cousine|hund|puppe|lego))?( karten| memory| fussball| ball| lego)?$/, pl: 'Bawię się!', de: 'Ich spiele!', t: 'Hurra, zabawa to świetna sprawa!' }, { w: /^(darf|kann) ich (bitte |jetzt )*(spielen|spielen gehen|rausgehen|raus)$/, pl: 'Mogę iść się bawić?', de: 'Darf ich spielen gehen?', t: 'Z takim pytaniem idź do kogoś dorosłego z rodziny. Po polsku zabrzmi super!' },
  { w: /^(es schneit|draussen schneit es|es schneit draussen|draussen liegt schnee|schnee)$/, pl: 'Pada śnieg!', de: 'Es schneit!', t: 'Hurra, można ulepić bałwana!' }, { w: /^(du )?bist (so |sehr |echt |voll |mega )*(super|suss|lustig|cool|toll|nett|lieb)$/, pl: 'Jesteś super!', de: 'Du bist super!', t: 'Hihihi, dziękuję! Aż mi się uszka zaczerwieniły.' },
];
/** Jedno krótkie słówko w środku zabawy: znaczy to samo, co po polsku. */
export const KROTKIE = { ja: 'tak', jaa: 'tak', jo: 'tak', klar: 'tak', gerne: 'tak', gern: 'tak', 'ja bitte': 'tak', 'ja gerne': 'tak', nein: 'nie', ne: 'nie', nee: 'nie', 'nein danke': 'nie', weiter: 'dalej', stopp: 'stop', halt: 'stop', 'hor auf': 'stop', 'ich weiss nicht': 'nie wiem', 'ich weiss es nicht': 'nie wiem', 'weiss nicht': 'nie wiem', 'weiss ich nicht': 'nie wiem', 'keine ahnung': 'nie wiem', noch: 'jeszcze', nochmal: 'jeszcze raz', 'noch mal': 'jeszcze raz', 'noch einmal': 'jeszcze raz', moment: 'poczekaj', 'zu schwer': 'za trudne', 'das ist zu schwer': 'za trudne', 'etwas anderes': 'coś innego', 'was anderes': 'coś innego', warum: 'dlaczego', wieso: 'dlaczego', echt: 'naprawdę', wirklich: 'naprawdę', 'was jetzt': 'co teraz' };
