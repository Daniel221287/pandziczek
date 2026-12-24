// Rozmówki dla dzieci, które rozumieją po polsku, ale mało mówią. Pandziczek gra rolę i pyta, dziecko wybiera jedno z trzech zdań i mówi je na głos.
// Każde zdanie dziecka pasuje do chłopca i do dziewczynki. Pod spodem jest to samo po niemiecku.
// Krok: [co mówi Pandziczek, po niemiecku, trzy odpowiedzi]. Odpowiedź: [zdanie dziecka, po niemiecku, reakcja Pandziczka, po niemiecku].

export const ROZMOWKI = [
  { id: 'dzien-dobry', znak: '👋', tytul: 'Dzień dobry!', de: 'Begrüßen', kroki: [
    ['Bawimy się w gości! Ja mówię: Dzień dobry! A ty co odpowiesz?', 'Wir spielen Besuch! Ich sage: Guten Tag! Und was antwortest du?', [
      ['Dzień dobry!', 'Guten Tag!', 'Dzień dobry, dzień dobry! Ale mi miło!', 'Guten Tag, guten Tag! Wie schön!'],
      ['Cześć!', 'Hallo!', 'Cześć, cześć! Macham do ciebie łapką.', 'Hallo, hallo! Ich winke dir mit der Pfote.'],
      ['Miło cię widzieć!', 'Schön, dich zu sehen!', 'Mnie też jest bardzo miło!', 'Ich freue mich auch sehr!']]],
    ['Jak się masz?', 'Wie geht es dir?', [
      ['Dobrze, dziękuję!', 'Gut, danke!', 'To świetnie! U mnie też wszystko dobrze.', 'Das ist toll! Bei mir ist auch alles gut.'],
      ['Super! A ty?', 'Super! Und dir?', 'Ja? Brzuszek pełen pierożków, czyli wspaniale!', 'Mir? Der Bauch ist voller Piroggen, also wunderbar!'],
      ['Trochę chce mi się spać.', 'Ich bin ein bisschen müde.', 'Ojej! To usiądźmy sobie wygodnie.', 'Oje! Dann setzen wir uns gemütlich hin.']]],
    ['Chcesz coś do picia?', 'Möchtest du etwas trinken?', [
      ['Poproszę wodę.', 'Wasser, bitte.', 'Proszę bardzo! Woda jest najlepsza na pragnienie.', 'Bitte sehr! Wasser ist das Beste gegen Durst.'],
      ['Poproszę sok.', 'Saft, bitte.', 'Proszę bardzo! Sok jabłkowy, prosto z kartonu.', 'Bitte sehr! Apfelsaft, frisch aus der Packung.'],
      ['Nie, dziękuję.', 'Nein, danke.', 'Nie ma sprawy! Ładnie to było powiedziane.', 'Kein Problem! Das war schön gesagt.']]],
    ['Zabawa w gości się kończy. Co mówimy na do widzenia?', 'Unser Besuch ist zu Ende. Was sagen wir zum Abschied?', [
      ['Do widzenia!', 'Auf Wiedersehen!', 'Do widzenia! To było bardzo eleganckie.', 'Auf Wiedersehen! Das war sehr höflich.'],
      ['Pa, pa!', 'Tschüss!', 'Pa, pa! Tak mówimy do rodziny i przyjaciół.', 'Tschüss! So sagen wir es zu Familie und Freunden.'],
      ['Do zobaczenia!', 'Bis bald!', 'Do zobaczenia! Miłe pożegnanie.', 'Bis bald! Ein netter Abschied.']]]],
    dom: ['Dziś przywitaj kogoś w domu po polsku: Dzień dobry! Jak się masz?', 'Begrüße heute jemanden zu Hause auf Polnisch: Dzień dobry! Jak się masz?'] },

  { id: 'wigilia', znak: '🥟', swieta: true, tytul: 'Przy wigilijnym stole', de: 'Am Weihnachtstisch', kroki: [
    ['Siadamy do wigilijnego stołu! Podaję pierogi. Masz ochotę?', 'Wir setzen uns an den Weihnachtstisch! Ich reiche die Piroggen herum. Möchtest du welche?', [
      ['Tak, poproszę pierogi!', 'Ja, Piroggen bitte!', 'Proszę bardzo! Te z kapustą i grzybami są najlepsze.', 'Bitte sehr! Die mit Kraut und Pilzen sind die besten.'],
      ['Poproszę tylko dwa.', 'Nur zwei, bitte.', 'Proszę, dwa pierożki! Resztą zajmę się ja. Hihihi!', 'Bitte, zwei Stück! Um den Rest kümmere ich mich. Hihihi!'],
      ['Nie, dziękuję.', 'Nein, danke.', 'Nie ma sprawy! Na stole jest dużo innych pyszności.', 'Kein Problem! Auf dem Tisch gibt es noch viele leckere Sachen.']]],
    ['A jak ci smakuje barszcz?', 'Und wie schmeckt dir der Barszcz, die Rote-Bete-Suppe?', [
      ['Jest pyszny!', 'Er ist lecker!', 'Takie słowa kucharz lubi najbardziej!', 'Solche Worte hört jeder Koch am liebsten!'],
      ['Jest trochę za gorący.', 'Er ist ein bisschen zu heiß.', 'To dmuchamy: fuu, fuu! Już lepiej.', 'Dann pusten wir: fuu, fuu! Schon besser.'],
      ['Wolę coś innego.', 'Ich mag lieber etwas anderes.', 'Jasne! Każdemu smakuje co innego.', 'Klar! Jedem schmeckt etwas anderes.']]],
    ['Chcesz jeszcze trochę?', 'Möchtest du noch etwas?', [
      ['Poproszę jeszcze!', 'Noch mehr, bitte!', 'Dokładka już leci na talerz!', 'Der Nachschlag kommt schon auf den Teller!'],
      ['Dziękuję, wystarczy!', 'Danke, das reicht!', 'Mój brzuszek też mówi: wystarczy!', 'Mein Bauch sagt auch: Das reicht!'],
      ['Zaraz, chwileczkę!', 'Gleich, einen Moment!', 'Spokojnie, przy tym stole nikt się nie spieszy.', 'Ganz ruhig, an diesem Tisch hat es niemand eilig.']]],
    ['Co powiesz komuś, kto to wszystko ugotował?', 'Was sagst du der Person, die das alles gekocht hat?', [
      ['Dziękuję, było pyszne!', 'Danke, es war lecker!', 'Pięknie! Na te słowa kucharz czeka cały wieczór.', 'Wunderschön! Auf diese Worte wartet der Koch den ganzen Abend.'],
      ['Pomogę sprzątać!', 'Ich helfe beim Aufräumen!', 'Ojej, złote łapki! Wszyscy będą zachwyceni.', 'Oh, goldene Pfötchen! Alle werden begeistert sein.'],
      ['Wszystko mi smakowało!', 'Mir hat alles geschmeckt!', 'Mnie też, aż brzuszek mi podskakuje!', 'Mir auch, mein Bauch hüpft schon!']]]],
    dom: ['Przy świątecznym stole powiedz to naprawdę: Dziękuję, było pyszne!', 'Sag es am Weihnachtstisch wirklich: Dziękuję, było pyszne!'] },

  { id: 'zyczenia', znak: '✨', swieta: true, tytul: 'Życzenia i opłatek', de: 'Wünsche und Opłatek', kroki: [
    ['W Polsce przed wigilijną kolacją dzielimy się opłatkiem i składamy sobie życzenia. Podchodzę do ciebie z opłatkiem. Co powiesz?', 'In Polen teilen wir vor dem Weihnachtsessen eine dünne Oblate, den Opłatek, und wünschen uns etwas Gutes. Ich komme mit dem Opłatek zu dir. Was sagst du?', [
      ['Wesołych świąt!', 'Frohe Weihnachten!', 'Wesołych świąt! Aż mi się ciepło zrobiło w futerku.', 'Frohe Weihnachten! Mir wird ganz warm im Fell.'],
      ['Wszystkiego najlepszego!', 'Alles Gute!', 'Dziękuję! Te słowa pasują na święta i na urodziny.', 'Danke! Das passt zu Weihnachten und zum Geburtstag.'],
      ['Dużo zdrowia i radości!', 'Viel Gesundheit und Freude!', 'Dziękuję! To piękne życzenia.', 'Danke! Das sind schöne Wünsche.']]],
    ['A ja życzę ci dużo śmiechu! Co odpowiesz?', 'Und ich wünsche dir viel Lachen! Was antwortest du?', [
      ['Dziękuję, nawzajem!', 'Danke, gleichfalls!', 'Nawzajem to sprytne słowo. Jedno, a oddaje całe życzenia!', 'Nawzajem ist ein schlaues Wort. Ein einziges gibt alle Wünsche zurück!'],
      ['To bardzo miłe!', 'Das ist sehr nett!', 'Twoje słowa też są bardzo miłe!', 'Deine Worte sind auch sehr nett!'],
      ['Dziękuję, ty też się dużo śmiej!', 'Danke, lach du auch viel!', 'Hihihi! Już zaczynam!', 'Hihihi! Ich fange schon an!']]],
    ['Czego jeszcze możemy komuś życzyć?', 'Was können wir jemandem noch wünschen?', [
      ['Spełnienia marzeń!', 'Dass deine Träume wahr werden!', 'To chyba najpiękniejsze życzenia!', 'Das ist vielleicht der schönste Wunsch!'],
      ['Dużo śniegu i zabawy!', 'Viel Schnee und Spaß!', 'O tak! I ciepłych rękawiczek na łapki.', 'Oh ja! Und warme Handschuhe für die Pfoten.'],
      ['Szczęśliwego nowego roku!', 'Ein frohes neues Jahr!', 'I nowego roku pełnego pierożków!', 'Und ein neues Jahr voller Piroggen!']]]],
    dom: ['Gdy ktoś podejdzie do ciebie z opłatkiem, powiedz: Wszystkiego najlepszego!', 'Wenn jemand mit dem Opłatek zu dir kommt, sag: Wszystkiego najlepszego!'] },

  { id: 'prezenty', znak: '🎁', swieta: true, tytul: 'Prezenty', de: 'Geschenke', kroki: [
    ['Dzyń, dzyń! Pod choinką leży paczuszka z kokardą. Co powiesz?', 'Kling, kling! Unter dem Weihnachtsbaum liegt ein Päckchen mit Schleife. Was sagst du?', [
      ['To dla mnie?', 'Ist das für mich?', 'Zobaczmy karteczkę. Tak, to dla ciebie!', 'Schauen wir auf den Zettel. Ja, das ist für dich!'],
      ['Ciekawe, co to jest!', 'Was das wohl ist!', 'Też jestem ciekawy! Można leciutko potrząsnąć.', 'Ich bin auch neugierig! Ganz leicht schütteln ist erlaubt.'],
      ['Jaka ładna paczka!', 'So ein schönes Päckchen!', 'Prawda? Kokarda większa niż moje ucho!', 'Nicht wahr? Die Schleife ist größer als mein Ohr!']]],
    ['Rozpakowujemy. A tam ciepły szalik! Co mówisz?', 'Wir packen aus. Und da ist ein warmer Schal! Was sagst du?', [
      ['Dziękuję, jaki ładny!', 'Danke, wie schön!', 'Od razu widać, że to był dobry prezent.', 'Man sieht sofort, dass es ein gutes Geschenk war.'],
      ['Ale niespodzianka!', 'So eine Überraschung!', 'Niespodzianka! Bardzo polskie i bardzo długie słowo.', 'Niespodzianka! Ein sehr polnisches und sehr langes Wort.'],
      ['Bardzo mi się podoba!', 'Der gefällt mir sehr!', 'Mnie też! Pasowałby do moich słuchaweczek.', 'Mir auch! Er würde zu meinen Kopfhörern passen.']]],
    ['A teraz ty dajesz komuś prezent. Co powiesz?', 'Und jetzt schenkst du jemandem etwas. Was sagst du?', [
      ['Proszę, to dla ciebie!', 'Bitte, das ist für dich!', 'Idealnie! Z takim uśmiechem prezent cieszy podwójnie.', 'Perfekt! Mit so einem Lächeln freut man sich doppelt.'],
      ['Mam coś dla ciebie!', 'Ich habe etwas für dich!', 'Ooo, aż mi uszka stanęły z ciekawości!', 'Ooh, meine Ohren stehen schon vor Neugier!'],
      ['Zobacz, co mam!', 'Schau, was ich habe!', 'Pokaż, pokaż! Już wyciągam szyję.', 'Zeig, zeig! Ich recke schon den Hals.']]]],
    dom: ['Gdy będziesz dawać prezent, powiedz: Proszę, to dla ciebie!', 'Wenn du ein Geschenk gibst, sag: Proszę, to dla ciebie!'] },

  { id: 'babcia', znak: '👵', tytul: 'U babci i dziadka', de: 'Bei Oma und Opa', kroki: [
    ['Teraz gram babcię! Ojej, jak miło, że jesteś! Chce ci się jeść?', 'Jetzt spiele ich die Oma! Oh, wie schön, dass du da bist! Hast du Hunger?', [
      ['Tak, chce mi się jeść!', 'Ja, ich habe Hunger!', 'To hop do kuchni, rosół już pachnie!', 'Dann hopp in die Küche, die Suppe duftet schon!'],
      ['Troszeczkę, babciu.', 'Ein kleines bisschen, Oma.', 'Troszeczkę u babci znaczy: dwa talerze. Hihihi!', 'Ein bisschen heißt bei Oma: zwei Teller. Hihihi!'],
      ['Nie, dziękuję, babciu.', 'Nein, danke, Oma.', 'Dobrze! Ale kawałek ciasta zawsze czeka.', 'Gut! Aber ein Stück Kuchen wartet immer.']]],
    ['Babcia pyta: Co lubisz robić?', 'Die Oma fragt: Was machst du gern?', [
      ['Lubię rysować.', 'Ich zeichne gern.', 'To narysuj coś babci na lodówkę!', 'Dann mal der Oma etwas für den Kühlschrank!'],
      ['Lubię grać w piłkę.', 'Ich spiele gern Fußball.', 'Gol! Babcia już klaszcze.', 'Tor! Die Oma klatscht schon.'],
      ['Lubię słuchać muzyki.', 'Ich höre gern Musik.', 'Ja też! Po to mam te różowe słuchaweczki.', 'Ich auch! Dafür habe ich diese rosa Kopfhörer.']]],
    ['Babcia mówi: Nie słyszę cię dobrze!', 'Die Oma sagt: Ich höre dich nicht gut!', [
      ['Powiem głośniej!', 'Ich sage es lauter!', 'Teraz słychać aż w ogrodzie!', 'Jetzt hört man es bis in den Garten!'],
      ['Powtórzę jeszcze raz!', 'Ich wiederhole es!', 'Super! Powtarzanie to dobra sztuczka.', 'Super! Wiederholen ist ein guter Trick.'],
      ['Mówię trochę po polsku.', 'Ich spreche ein bisschen Polnisch.', 'I mówisz bardzo ładnie! Babcia jest w siódmym niebie.', 'Und du sprichst sehr schön! Die Oma ist im siebten Himmel.']]],
    ['Babcia pyta: Pomożesz mi?', 'Die Oma fragt: Hilfst du mir?', [
      ['Tak, pomogę!', 'Ja, ich helfe dir!', 'Babcia ma najlepszą pomoc na świecie!', 'Die Oma hat die beste Hilfe der Welt!'],
      ['Co mam zrobić?', 'Was soll ich machen?', 'Zanieś proszę łyżki na stół. Dziękuję!', 'Bring bitte die Löffel zum Tisch. Danke!'],
      ['Zaraz przyjdę!', 'Ich komme gleich!', 'Dobrze, babcia chwilkę poczeka.', 'Gut, die Oma wartet einen Moment.']]]],
    dom: ['Zapytaj dziś kogoś w domu: W czym ci pomóc?', 'Frag heute jemanden zu Hause: W czym ci pomóc? Das heißt: Wobei kann ich dir helfen?'] },

  { id: 'kuzyni', znak: '⚽', tytul: 'Zabawa z kuzynami', de: 'Mit Cousins und Cousinen spielen', kroki: [
    ['Jestem na niby twoim kuzynem i trochę się nudzę. Co powiesz?', 'Ich spiele deinen Cousin und mir ist ein bisschen langweilig. Was sagst du?', [
      ['Pobawmy się!', 'Lass uns spielen!', 'Hurra! Już biegnę!', 'Hurra! Ich renne schon!'],
      ['Zagramy w piłkę?', 'Spielen wir Fußball?', 'Pewnie! Tylko nie śmiej się z moich krótkich łapek.', 'Klar! Aber lach nicht über meine kurzen Beine.'],
      ['Pokażę ci coś fajnego!', 'Ich zeige dir etwas Tolles!', 'Ooo, pokazuj! Uwielbiam fajne rzeczy.', 'Ooh, zeig her! Ich liebe tolle Sachen.']]],
    ['Super! A kto zaczyna?', 'Super! Und wer fängt an?', [
      ['Ty zaczynasz!', 'Du fängst an!', 'Dziękuję! Raz, dwa, trzy, start!', 'Danke! Eins, zwei, drei, los!'],
      ['Teraz ja!', 'Jetzt ich!', 'Proszę bardzo! Ja jestem po tobie.', 'Bitte sehr! Ich bin nach dir dran.'],
      ['Kamień, papier, nożyce!', 'Schere, Stein, Papier!', 'Mam papier! Łapka sama się tak ułożyła. Hihihi!', 'Ich habe Papier! Meine Pfote macht das von allein. Hihihi!']]],
    ['Ups! Potknąłem się o własną łapkę. Co powiesz?', 'Ups! Ich bin über meine eigene Pfote gestolpert. Was sagst du?', [
      ['Nic ci nie jest?', 'Ist alles in Ordnung?', 'Nic a nic! Mam mięciutki brzuszek.', 'Alles gut! Ich habe einen weichen Bauch.'],
      ['Pomogę ci wstać!', 'Ich helfe dir auf!', 'Dziękuję! Z tobą to jest zabawa.', 'Danke! Mit dir macht das Spaß.'],
      ['Ojej, przepraszam!', 'Oje, Entschuldigung!', 'Nic się nie stało, grajmy dalej!', 'Nichts passiert, spielen wir weiter!']]],
    ['Koniec zabawy! Co mówisz?', 'Das Spiel ist aus! Was sagst du?', [
      ['Fajnie było!', 'Das war toll!', 'Mnie też się podobało!', 'Mir hat es auch gefallen!'],
      ['Zagramy jeszcze raz?', 'Spielen wir noch einmal?', 'Dobry pomysł, ale najpierw łyk wody.', 'Gute Idee, aber zuerst ein Schluck Wasser.'],
      ['Dziękuję za zabawę!', 'Danke fürs Spielen!', 'Dziękuję! Bardzo grzeczne pożegnanie.', 'Danke! Ein sehr netter Abschied.']]]],
    dom: ['Zaproś dziś kogoś do zabawy i powiedz: Pobawmy się!', 'Lade heute jemanden zum Spielen ein und sag: Pobawmy się!'] },

  { id: 'snieg', znak: '⛄', swieta: true, tytul: 'Na śniegu', de: 'Im Schnee', kroki: [
    ['Patrz, pada śnieg! Co robimy?', 'Schau, es schneit! Was machen wir?', [
      ['Ulepmy bałwana!', 'Bauen wir einen Schneemann!', 'Tak! Ja szukam marchewki na nos.', 'Ja! Ich suche eine Karotte für die Nase.'],
      ['Chodźmy na sanki!', 'Gehen wir Schlitten fahren!', 'Wziuuu! Trzymam czapkę obiema łapkami.', 'Huiii! Ich halte meine Mütze mit beiden Pfoten fest.'],
      ['Rzucajmy śnieżkami!', 'Machen wir eine Schneeballschlacht!', 'Hihihi! Celuj w brzuszek, jest największy.', 'Hihihi! Ziel auf den Bauch, der ist am größten.']]],
    ['Brrr! Nie zimno ci?', 'Brrr! Ist dir nicht kalt?', [
      ['Trochę mi zimno.', 'Mir ist ein bisschen kalt.', 'To skaczemy: hop, hop! Od razu cieplej.', 'Dann hüpfen wir: hopp, hopp! Gleich wird es wärmer.'],
      ['Nie, jest super!', 'Nein, es ist super!', 'Hurra! To bawimy się dalej.', 'Hurra! Dann spielen wir weiter.'],
      ['Gdzie są moje rękawiczki?', 'Wo sind meine Handschuhe?', 'Jedna wisi na bałwanie! Hihihi!', 'Einer hängt am Schneemann! Hihihi!']]],
    ['Wracamy do domu. Na co masz ochotę?', 'Wir gehen nach Hause. Worauf hast du Lust?', [
      ['Poproszę gorące kakao!', 'Heißen Kakao, bitte!', 'Już się robi! Tylko ostrożnie, gorące.', 'Kommt sofort! Aber vorsichtig, heiß.'],
      ['Poproszę herbatę z miodem.', 'Tee mit Honig, bitte.', 'Mniam! Miód to przysmak misiów.', 'Lecker! Honig mögen alle Bären.'],
      ['Chcę usiąść pod kocem.', 'Ich möchte unter die Decke.', 'Zrób mi miejsce, już się wtulam w koc!', 'Mach Platz, ich kuschle mich auch in die Decke!']]]],
    dom: ['Gdy spadnie śnieg, zawołaj: Ulepmy bałwana!', 'Wenn es schneit, ruf: Ulepmy bałwana!'] },

  { id: 'telefon', znak: '📱', tytul: 'Telefon do babci', de: 'Telefon mit Oma', kroki: [
    ['Dryń, dryń! Gram babcię, która dzwoni. Halo, słychać mnie?', 'Ring, ring! Ich spiele die Oma, die anruft. Hallo, hörst du mich?', [
      ['Cześć, babciu!', 'Hallo, Oma!', 'Cześć, słoneczko! Tak mówi każda babcia.', 'Hallo, mein Sonnenschein! So redet jede Oma.'],
      ['Tak, słyszę cię!', 'Ja, ich höre dich!', 'Świetnie! To rozmawiamy.', 'Prima! Dann reden wir.'],
      ['Słabo cię słychać.', 'Ich höre dich schlecht.', 'Halo, halo! A teraz lepiej?', 'Hallo, hallo! Und jetzt besser?']]],
    ['Co dziś robisz?', 'Was machst du heute?', [
      ['Bawię się.', 'Ich spiele.', 'To najważniejsze zajęcie na świecie!', 'Das ist die wichtigste Beschäftigung der Welt!'],
      ['Odpoczywam.', 'Ich ruhe mich aus.', 'Bardzo mądrze! Odpoczynek też jest ważny.', 'Sehr klug! Ausruhen ist auch wichtig.'],
      ['Uczę się polskiego!', 'Ich lerne Polnisch!', 'Brawo! Babcia zaraz pochwali się sąsiadce.', 'Bravo! Die Oma erzählt es gleich der Nachbarin.']]],
    ['A kiedy przyjedziesz?', 'Und wann kommst du?', [
      ['Niedługo!', 'Bald!', 'Cudownie! Babcia już piecze szarlotkę.', 'Wunderbar! Die Oma backt schon Apfelkuchen.'],
      ['Zapytam mamę.', 'Ich frage Mama.', 'Dobrze, mama wie najlepiej.', 'Gut, Mama weiß es am besten.'],
      ['Przyjedź ty do nas!', 'Komm du zu uns!', 'Dobry pomysł! Babcia pakuje walizkę.', 'Gute Idee! Die Oma packt den Koffer.']]],
    ['Czas kończyć rozmowę. Co powiesz babci?', 'Zeit, das Gespräch zu beenden. Was sagst du der Oma?', [
      ['Pa, pa, babciu!', 'Tschüss, Oma!', 'Pa, pa! Babcia macha do telefonu.', 'Tschüss! Die Oma winkt dem Telefon zu.'],
      ['Całuję cię mocno!', 'Dicker Kuss!', 'Cmok! Babcia aż się zarumieniła.', 'Schmatz! Die Oma ist ganz rot geworden.'],
      ['Kocham cię, babciu!', 'Ich hab dich lieb, Oma!', 'Ojej! Dla babci to najpiękniejsze słowa na świecie.', 'Oh! Für die Oma sind das die schönsten Worte der Welt.']]]],
    dom: ['Zadzwoń razem z kimś dorosłym do babci albo dziadka i zapytaj: Co dziś robisz?', 'Ruf zusammen mit einem Erwachsenen Oma oder Opa an und frag: Co dziś robisz?'] },

  { id: 'nie-rozumiem', znak: '🙋', tytul: 'Gdy czegoś nie rozumiem', de: 'Wenn ich etwas nicht verstehe', kroki: [
    ['Teraz specjalnie powiem coś trudnego: stół z powyłamywanymi nogami! Co odpowiesz?', 'Jetzt sage ich extra etwas Schweres: stół z powyłamywanymi nogami! Was antwortest du?', [
      ['Nie rozumiem.', 'Ich verstehe nicht.', 'I dobrze, że mówisz! Takie pytanie to żaden wstyd.', 'Gut, dass du das sagst! Das ist überhaupt nicht peinlich.'],
      ['Powiedz wolniej, proszę!', 'Sprich bitte langsamer!', 'Już mówię jak żółwik. Stół. Bez nóg. Hihihi!', 'Ich spreche schon wie eine Schildkröte. Ein Tisch. Ohne Beine. Hihihi!'],
      ['Jeszcze raz, proszę!', 'Noch einmal, bitte!', 'Chętnie! Sam ledwo to wymawiam.', 'Gern! Ich kann es selbst kaum aussprechen.']]],
    ['Widzisz na stole coś dziwnego. O co zapytasz?', 'Du siehst etwas Komisches auf dem Tisch. Was fragst du?', [
      ['Co to jest?', 'Was ist das?', 'To makowiec, ciasto z makiem. Pycha!', 'Das ist Makowiec, ein Mohnkuchen. Lecker!'],
      ['Jak to się nazywa?', 'Wie heißt das?', 'To kutia, słodka pszenica z miodem i makiem.', 'Das ist Kutia, süßer Weizen mit Honig und Mohn.'],
      ['Czy to jest słodkie?', 'Ist das süß?', 'Bardzo słodkie! Mój brzuszek to potwierdza.', 'Sehr süß! Mein Bauch bestätigt das.']]],
    ['A gdy brakuje ci słówka?', 'Und wenn dir ein Wort fehlt?', [
      ['Jak to powiedzieć po polsku?', 'Wie sagt man das auf Polnisch?', 'To zdanie to klucz do wszystkich słówek!', 'Dieser Satz ist der Schlüssel zu allen Wörtern!'],
      ['Pokażę ci!', 'Ich zeige es dir!', 'Ręce też umieją mówić. Świetny sposób!', 'Hände können auch sprechen. Ein toller Trick!'],
      ['Pomożesz mi?', 'Hilfst du mir?', 'Na takie pytanie każdy odpowie: jasne!', 'Auf diese Frage sagt jeder: na klar!']]]],
    dom: ['Dziś pokaż na coś palcem i zapytaj: Jak to powiedzieć po polsku?', 'Zeig heute auf etwas und frag: Jak to powiedzieć po polsku?'] },

  { id: 'pomoc', znak: '🛟', tytul: 'Gdy potrzebuję pomocy', de: 'Wenn ich Hilfe brauche', kroki: [
    ['Bawimy się na niby. W dużym sklepie nie widzisz mamy. Podchodzisz do pani przy kasie. Co mówisz?', 'Wir tun nur so. In einem großen Laden siehst du Mama nicht mehr. Du gehst zur Frau an der Kasse. Was sagst du?', [
      ['Nie widzę mojej mamy.', 'Ich sehe meine Mama nicht.', 'Bardzo dobrze! Pani przy kasie wie, co robić.', 'Sehr gut! Die Frau an der Kasse weiß, was zu tun ist.'],
      ['Proszę mi pomóc!', 'Bitte helfen Sie mir!', 'Świetnie! Te trzy słowa warto umieć na pamięć.', 'Prima! Diese Worte solltest du auswendig können.'],
      ['Mówię trochę po polsku.', 'Ich spreche ein bisschen Polnisch.', 'Dobry początek! Teraz pani będzie mówić wolniej.', 'Ein guter Anfang! Jetzt spricht die Frau langsamer.']]],
    ['A gdy źle się czujesz? Co powiesz cioci?', 'Und wenn es dir nicht gut geht? Was sagst du der Tante?', [
      ['Źle się czuję.', 'Mir geht es nicht gut.', 'Dobrze to powiedzieć od razu. Ciocia już się tobą zajmie.', 'Gut, das gleich zu sagen. Die Tante kümmert sich schon um dich.'],
      ['Muszę do toalety.', 'Ich muss auf die Toilette.', 'Ciocia zaraz pokaże, gdzie to jest.', 'Die Tante zeigt dir gleich, wo sie ist.'],
      ['Chcę do mamy.', 'Ich möchte zu Mama.', 'To zupełnie w porządku. Ciocia zawoła mamę.', 'Das ist völlig in Ordnung. Die Tante holt Mama.']]],
    ['A gdy ktoś robi coś, czego nie chcesz?', 'Und wenn jemand etwas macht, das du nicht willst?', [
      ['Przestań, nie chcę!', 'Hör auf, ich will das nicht!', 'Brawo! Głośno i wyraźnie. Masz do tego prawo.', 'Bravo! Laut und deutlich. Das ist dein gutes Recht.'],
      ['Nie podoba mi się to!', 'Das gefällt mir nicht!', 'Bardzo dobrze. Każdy może tak powiedzieć.', 'Sehr gut. Das darf jeder sagen.'],
      ['Powiem o tym mamie.', 'Das sage ich Mama.', 'I właśnie tak trzeba. Dorosły pomoże.', 'Genau so ist es richtig. Ein Erwachsener hilft.']]]],
    dom: ['Naucz się na pamięć i powiedz komuś w domu: Proszę mi pomóc!', 'Lern es auswendig und sag es jemandem zu Hause: Proszę mi pomóc!'] },

  { id: 'sklep', znak: '🥐', tytul: 'W piekarni', de: 'In der Bäckerei', kroki: [
    ['Gram piekarza! Dzień dobry! Co podać?', 'Ich spiele den Bäcker! Guten Tag! Was darf es sein?', [
      ['Poproszę dwie bułki.', 'Zwei Brötchen, bitte.', 'Proszę, jeszcze ciepłe i chrupiące!', 'Bitte, noch warm und knusprig!'],
      ['Poproszę pączka.', 'Einen Krapfen, bitte.', 'Proszę! Ten z różą jest najlepszy.', 'Bitte! Der mit Rosenmarmelade ist der beste.'],
      ['Czy jest chleb?', 'Gibt es Brot?', 'Jest, prosto z pieca. Ale pachnie!', 'Ja, frisch aus dem Ofen. Wie das duftet!']]],
    ['Czy coś jeszcze?', 'Noch etwas?', [
      ['To wszystko, dziękuję.', 'Das ist alles, danke.', 'Dziękuję również! Bardzo grzecznie.', 'Ich danke auch! Sehr höflich.'],
      ['Tak, jeszcze jedną bułkę.', 'Ja, noch ein Brötchen.', 'Już pakuję do torebki. Szur, szur!', 'Ich packe es schon ein. Raschel, raschel!'],
      ['Ile to razem?', 'Was macht das zusammen?', 'W zabawie płacimy uśmiechem!', 'Im Spiel bezahlen wir mit einem Lächeln!']]],
    ['Proszę, oto torebka. Co mówisz na koniec?', 'Bitte, hier ist die Tüte. Was sagst du zum Schluss?', [
      ['Dziękuję, do widzenia!', 'Danke, auf Wiedersehen!', 'Do widzenia! Tak się robi zakupy po polsku.', 'Auf Wiedersehen! So kauft man auf Polnisch ein.'],
      ['Miłego dnia!', 'Schönen Tag noch!', 'Dziękuję, nawzajem! Aż piekarz się uśmiechnął.', 'Danke, gleichfalls! Der Bäcker lächelt schon.'],
      ['Smacznie pachnie!', 'Das duftet lecker!', 'Prawda? Dlatego mój brzuszek mieszka blisko piekarni.', 'Nicht wahr? Deshalb wohnt mein Bauch gleich neben der Bäckerei.']]]],
    dom: ['Gdy będziesz z kimś dorosłym w piekarni, powiedz: Poproszę dwie bułki!', 'Wenn du mit einem Erwachsenen in der Bäckerei bist, sag: Poproszę dwie bułki!'] },

  { id: 'dwa-jezyki', znak: '💪', tytul: 'Dwa języki to supermoc', de: 'Zwei Sprachen sind eine Superkraft', kroki: [
    ['Ktoś pyta: Mówisz po polsku?', 'Jemand fragt: Sprichst du Polnisch?', [
      ['Tak, trochę!', 'Ja, ein bisschen!', 'Trochę to już bardzo dużo!', 'Ein bisschen ist schon sehr viel!'],
      ['Rozumiem, ale mało mówię.', 'Ich verstehe viel, aber ich spreche wenig.', 'Rozumienie to połowa drogi. Druga połowa to jedno słówko dziennie.', 'Verstehen ist der halbe Weg. Die andere Hälfte ist ein Wort am Tag.'],
      ['Jeszcze się uczę.', 'Ich lerne noch.', 'Ja też się ciągle uczę. Witaj w klubie!', 'Ich lerne auch immer noch. Willkommen im Klub!']]],
    ['Ktoś mówi: Ale ładnie mówisz!', 'Jemand sagt: Du sprichst aber schön!', [
      ['Dziękuję, to miłe!', 'Danke, das ist nett!', 'Proszę! Pochwały można śmiało przyjmować.', 'Bitte! Lob darf man ruhig annehmen.'],
      ['Dużo ćwiczę.', 'Ich übe viel.', 'I to słychać! Moje uszka się nie mylą.', 'Und das hört man! Meine Ohren irren sich nicht.'],
      ['Uczy mnie panda!', 'Ein Panda bringt es mir bei!', 'Hihihi! Najlepsza robota w tym futerku robisz ty.', 'Hihihi! Die meiste Arbeit machst du selbst.']]],
    ['Jakie jest twoje ulubione polskie słowo?', 'Was ist dein polnisches Lieblingswort?', [
      ['Pierogi!', 'Piroggen!', 'Mniam! To też moje ulubione.', 'Lecker! Das ist auch mein Lieblingswort.'],
      ['Szczęście!', 'Glück!', 'Szcz! Brzmi jak konfetti. Brawo za odwagę!', 'Szcz! Das klingt wie Konfetti. Bravo, wie mutig!'],
      ['Babcia!', 'Oma!', 'Babcia na pewno się ucieszy.', 'Die Oma freut sich bestimmt.']]]],
    dom: ['Zamieńcie się dziś słówkami: ty uczysz kogoś jednego słowa po niemiecku, a ta osoba uczy cię jednego po polsku.', 'Tauscht heute Wörter: Du bringst jemandem ein deutsches Wort bei und bekommst dafür ein polnisches.'] },
];

/** Wspólne zdania rozmówek: [po polsku, po niemiecku]. */
export const R = {
  menu: [['Poćwiczymy mówienie po polsku? Wybierz, w co się bawimy. Ja zapytam, a ty odpowiesz!', 'Üben wir Polnisch sprechen? Such dir aus, was wir spielen. Ich frage und du antwortest!'], ['To którą rozmówkę teraz robimy?', 'Welches Gespräch machen wir jetzt?']],
  teraz: [['A teraz ty, na głos!', 'Und jetzt du, laut!'], ['Teraz twoja kolej!', 'Jetzt bist du dran!'], ['Powiedz to na głos razem ze mną!', 'Sag es laut zusammen mit mir!']],
  brawo: [['Brawo!', 'Bravo!'], ['Pięknie powiedziane!', 'Schön gesagt!'], ['Super!', 'Super!'], ['Świetnie!', 'Toll!']],
  posluchaj: [['Super, że próbujesz! Posłuchaj jeszcze raz:', 'Super, dass du es versuchst! Hör noch einmal zu:'], ['Już prawie! Posłuchaj:', 'Fast! Hör zu:']],
  inaczej: [['Można też tak powiedzieć, świetnie!', 'So kann man es auch sagen, super!'], ['O, twoje własne zdanie! Brawo!', 'Oh, dein eigener Satz! Bravo!']],
  poPolsku: ['Po polsku powiesz to tak:', 'Auf Polnisch sagst du es so:'],
  wybierz: ['Wybierz jedno zdanie z ekranu albo spróbuj po polsku. Wystarczy jedno słówko!', 'Wähl einen Satz vom Bildschirm oder versuch es auf Polnisch. Ein einziges Wort reicht!'],
  koniec: [['Cała rozmówka po polsku! Mój brzuszek pęka z dumy.', 'Ein ganzes Gespräch auf Polnisch! Mein Bauch platzt vor Stolz.'], ['Udało się! Tyle polskich zdań za jednym razem.', 'Geschafft! So viele polnische Sätze auf einmal.']],
  dosc: ['Dobrze, robimy przerwę. Każde słówko dziś się liczy!', 'Gut, wir machen Pause. Jedes Wort heute zählt!'],
};
