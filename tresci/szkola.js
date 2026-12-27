// Szkoła AI: krótkie misje, w których dziecko uczy się rozumieć AI i mądrze jej używać.
// Rama tematów: AI4K12 „5 Big Ideas” i ramy kompetencji UNESCO (źródła w zrodla.js pod „szkola”).
// gr: 's' = 6–8 lat (po dwa kroki), 'd' = 9–12 lat (po trzy). Każda opcja ma własną odpowiedź, bo błąd też czegoś uczy.
// krok: { t: pytanie, tab?: [[styl, tekst]], w: [[przycisk, czy dobrze, reakcja]] } albo { probuj: 'prosba', t, przyklad }
export const MISJE = [
  // ------------------------------------------------------------------ 9–12 lat
  { id: 'czym-jest', gr: 'd', tytul: 'Co to jest AI?', znak: '🤖', kroki: [
    { t: 'AI to program, który uczy się z przykładów. Która z tych rzeczy to AI?', w: [
      ['Aplikacja, która rozpoznaje kwiaty 🌸', true, 'Tak! Ktoś pokazał jej tysiące zdjęć kwiatów, a ona znalazła w nich wzory.'],
      ['Latarka 🔦', false, 'Latarka tylko świeci, kiedy naciskasz guzik. Niczego się nie uczy. AI to ta aplikacja od kwiatów.'],
      ['Kalkulator 🧮', false, 'Sprytna pułapka! Kalkulator liczy według stałych reguł i nigdy się nie uczy. AI to ta aplikacja od kwiatów.']] },
    { t: 'A teraz ja. Gadam, żartuję i marzę o pierożkach. Czy naprawdę bywam głodny?', w: [
      ['Nie, to udawanie 🎭', true, 'Zgadza się! Nie czuję głodu ani smutku. Jestem programem w przebraniu pandy.'],
      ['Tak, burczy ci w brzuchu 🥟', false, 'Hihihi, świetnie udaję! Ale nie mam prawdziwego brzucha. To tylko część mojej bajkowej postaci.']] },
    { t: 'Ostatnie pytanie. Kto decyduje, czego AI się uczy i do czego służy?', w: [
      ['Ludzie 🧑‍💻', true, 'Właśnie! To oni wybierają przykłady i odpowiadają za to, jak AI działa.'],
      ['AI sama 🤖', false, 'Na filmach tak bywa. Naprawdę decydują ludzie: wybierają przykłady i odpowiadają za to, jak AI działa.']] }],
    dom: 'Poszukaj w domu trzech rzeczy, w których może siedzieć AI, i sprawdź swoje pomysły z kimś dorosłym.' },
  { id: 'jak-sie-uczy', gr: 'd', tytul: 'Jak AI się uczy', znak: '🐈', kroki: [
    { t: 'Uczymy AI rozpoznawać koty. Pokazujemy jej tysiąc zdjęć, ale na wszystkich są białe koty. Przychodzi czarny kot. Co się stanie?', w: [
      ['Może go nie rozpoznać 🐈‍⬛', true, 'Tak! Dla tej AI kot to coś białego. Zna tylko to, co było w przykładach.'],
      ['Na pewno go rozpozna ✅', false, 'Niekoniecznie! Dla tej AI kot to coś białego, bo innych nie widziała.']] },
    { t: 'Jak ją naprawić?', w: [
      ['Dodać zdjęcia różnych kotów 🐾', true, 'Dokładnie! Im bardziej różne przykłady, tym lepiej AI sobie radzi.'],
      ['Pokazać te same zdjęcia jeszcze raz 🔁', false, 'Od powtarzania tych samych zdjęć nie pozna nowych kotów. Trzeba dodać czarne, rude i w paski.']] },
    { t: 'AI do oceniania wypracowań widziała tylko prace z jednej szkoły. Czy będzie sprawiedliwa dla wszystkich?', w: [
      ['Może się pomylić i skrzywdzić ⚖️', true, 'Brawo za czujność! Jednostronne przykłady dają niesprawiedliwe wyniki. Dlatego ważne decyzje powinni sprawdzać ludzie.'],
      ['Tak, komputer jest sprawiedliwy 🖥️', false, 'Tak się wydaje! Ale komputer powtarza to, co było w przykładach. Jeśli były jednostronne, wynik też taki będzie. Dlatego ważne decyzje powinni sprawdzać ludzie.']] }],
    dom: 'Wymyśl dziwny znaczek i naucz kogoś w domu go rozpoznawać, pokazując same przykłady. Policz, ile przykładów było trzeba.' },
  { id: 'zgaduje', gr: 'd', tytul: 'AI zgaduje słowa', znak: '🧩', kroki: [
    { t: 'AI do pisania układa zdanie po kawałku i za każdym razem zgaduje, co najlepiej pasuje dalej. Teraz ty jesteś AI. Co wpisujesz?', tab: [['duze', 'Na śniadanie zjem kanapkę z…']], w: [
      ['serem 🧀', true, 'Tak samo wybrałaby AI! Te słowa często stoją obok siebie.'],
      ['krzesłem 🪑', false, 'Hihihi! Zęby by mnie rozbolały. AI wybrałaby ser, bo te słowa często stoją obok siebie.']] },
    { t: 'Teraz trudniej. Co zrobi AI, która nie zna Kuby?', tab: [['duze', 'Mój kolega Kuba mieszka w…']], w: [
      ['Wpisze coś, co pasuje 🏙️', true, 'Właśnie! Może napisać: w Warszawie, bo to brzmi dobrze. Ale pasuje to nie to samo co prawda.'],
      ['Zadzwoni do Kuby 📞', false, 'Miło by było! Ale ona po prostu wpisze coś, co brzmi dobrze, na przykład: w Warszawie. A pasuje to nie to samo co prawda.']] },
    { t: 'Co warto z tego zapamiętać?', w: [
      ['Ładne zdanie może być nieprawdą 🔍', true, 'Złota zasada! AI pisze gładko także wtedy, kiedy się myli.'],
      ['Jak brzmi mądrze, to prawda 🎩', false, 'Na to nabierają się nawet dorośli! AI pisze gładko także wtedy, kiedy się myli.']] }],
    dom: 'Zagrajcie przy stole: jedna osoba zaczyna zdanie, a druga dopowiada najbardziej przewidywalne słowo. W drugiej rundzie najbardziej zwariowane.' },
  { id: 'dobra-prosba', gr: 'd', tytul: 'Dobra prośba', znak: '✍️', kroki: [
    { t: 'Prośba do AI nazywa się prompt. Im dokładniej powiesz, czego chcesz, tym lepsza odpowiedź. Która prośba jest lepsza?', w: [
      ['Trzy śmieszne ciekawostki o psach dla drugiej klasy 🐕', true, 'Tak! Wiadomo, co ma powstać, o czym, dla kogo i jakie ma być.'],
      ['Coś o psach 🤷', false, 'AI nie wie, czy ma być wiersz, żart czy wypracowanie. Ta druga prośba mówi, co, o czym, dla kogo i jakie.']] },
    { t: 'Dobra prośba ma cztery klocki: co, o czym, dla kogo i jakie. Którego klocka tutaj brakuje?', tab: [['duze', 'Napisz krótkie, śmieszne zaproszenie na urodziny.'], ['klucz', 'co? · o czym? · dla kogo? · jakie?']], w: [
      ['Dla kogo 👥', true, 'Dokładnie! Inaczej zaprasza się kolegę z klasy, a inaczej babcię.'],
      ['O czym 🎂', false, 'To akurat jest: o urodzinach. Brakuje, dla kogo. Inaczej zaprasza się kolegę z klasy, a inaczej babcię.'],
      ['Jakie 🎨', false, 'To akurat jest: krótkie i śmieszne. Brakuje, dla kogo. Inaczej zaprasza się kolegę z klasy, a inaczej babcię.']] },
    { probuj: 'prosba', t: 'Twoja kolej! Ułóż własną prośbę do AI. Powiedz, co ma powstać, o czym, dla kogo i jakie.', przyklad: 'Napisz wesoły wierszyk o żółwiu dla mojej babci' }],
    dom: 'Poproś kogoś w domu, żeby coś narysował, ale powiedz tylko jedno słowo. Potem poproś jeszcze raz, z czterema klockami. Porównajcie rysunki!' },
  { id: 'popros-inaczej', gr: 'd', tytul: 'Poproś inaczej', znak: '🔁', kroki: [
    { t: 'AI odpowiedziała tak, że nic nie rozumiesz. Co robisz?', tab: [['slabo', 'Fotosynteza to proces przekształcania energii promieniowania elektromagnetycznego.']], w: [
      ['Proszę: prościej i z przykładem 🌱', true, 'Świetny ruch! Możesz dopytywać tyle razy, ile chcesz.'],
      ['Przepisuję do zeszytu 📝', false, 'Wtedy w zeszycie masz coś, czego nie rozumiesz. Lepiej poprosić: wyjaśnij prościej i daj przykład.'],
      ['Rezygnuję 🙈', false, 'Szkoda by było! Wystarczy poprosić: wyjaśnij prościej i daj przykład.']] },
    { t: 'Prosisz o opowiadanie o smoku, a wychodzi długie i ponure. Co dopisujesz?', w: [
      ['Krócej, wesoło, dla mojej siostry 🐉', true, 'Idealnie! Trzy konkretne poprawki i AI wie, co zmienić.'],
      ['Źle! 😤', false, 'AI nie zgadnie, co było źle. Powiedz konkretnie: krócej, wesoło, dla mojej siostry.']] },
    { t: 'Do czego najbardziej podobna jest praca z AI?', w: [
      ['Do lepienia z plasteliny 🎨', true, 'Tak! Pierwsza wersja to dopiero kulka. Potem poprawiasz, aż wyjdzie to, o co ci chodziło.'],
      ['Do automatu z napojami 🥤', false, 'W automacie wrzucasz monetę i koniec. A tutaj poprawiasz jak plastelinę, aż wyjdzie to, o co ci chodziło.']] }],
    dom: 'Narysuj coś według opisu kogoś z domu. Potem poproś o trzy poprawki i zobacz, jak zmienia się rysunek.' },
  { id: 'ai-sie-myli', gr: 'd', tytul: 'Złap AI na błędzie', znak: '🕵️', kroki: [
    { t: 'AI napisała trzy zdania o wielorybach i jedno zmyśliła. Które?', w: [
      ['Oddychają powietrzem 💨', false, 'To prawda, dlatego wypływają na powierzchnię. Zmyślone jest to, że są rybami. Wieloryb to ssak.'],
      ['Są rybami 🐟', true, 'Mam cię, AI! Wieloryb to ssak. Oddycha powietrzem i karmi młode mlekiem.'],
      ['Płetwal błękitny to największe zwierzę 🐋', false, 'To prawda! Zmyślone jest to, że wieloryby są rybami. Wieloryb to ssak.']] },
    { t: 'AI poleca ci książkę Tajemnica zielonego kompasu. Szukasz w bibliotece, w księgarni i w internecie, a tam nic. Co się stało?', w: [
      ['AI ją zmyśliła 📚', true, 'Tak bywa! Mówi się wtedy, że AI ma halucynacje. Słowa pasują, a książki nie ma.'],
      ['Wszyscy ją wypożyczyli 🏃', false, 'Miło by było! Ale takiej książki po prostu nie ma. Mówi się wtedy, że AI ma halucynacje. Słowa pasują, a rzecz nie istnieje.']] },
    { t: 'A Pandziczek może się pomylić?', w: [
      ['Jasne, że może 🐼', true, 'Zgadza się! Dlatego możesz mnie zawsze zapytać: skąd to wiesz? Powiem, czy mam na to źródło.'],
      ['Nigdy! 👑', false, 'Miło mi, ale ja też się mylę! Zapytaj mnie czasem: skąd to wiesz? Powiem, czy mam na to źródło.']] }],
    dom: 'Wybierz jedną moją ciekawostkę i sprawdź ją w encyklopedii. Jeśli złapiesz mnie na błędzie, powiedz o tym dorosłym!' },
  { id: 'sprawdz', gr: 'd', tytul: 'Sprawdź to!', znak: '🔍', kroki: [
    { t: 'Ktoś mówi, że na Marsie rosną drzewa. Gdzie najlepiej to sprawdzić?', w: [
      ['Na stronie agencji kosmicznej 🚀', true, 'Dobry wybór! Oni naprawdę badają Marsa. A drzew tam nie ma.'],
      ['W komentarzach pod filmem 💬', false, 'W komentarzu każdy może napisać, co chce. Lepsza jest strona agencji kosmicznej, bo tam naprawdę badają Marsa.'],
      ['Zapytam tę samą AI jeszcze raz 🤖', false, 'Ona może powtórzyć ten sam błąd! Sprawdzaj w innym miejscu, na przykład na stronie agencji kosmicznej.']] },
    { t: 'Dwa dobre źródła mówią to samo, a jeden film coś zupełnie innego. Komu ufasz bardziej?', w: [
      ['Dwóm dobrym źródłom ⚖️', true, 'Rozsądnie! Im więcej niezależnych źródeł się zgadza, tym pewniejsza informacja.'],
      ['Filmowi, bo jest piękny 🎬', false, 'Piękny film też może się mylić. Liczy się, ile niezależnych, dobrych źródeł mówi to samo.']] },
    { t: 'Na co jeszcze warto spojrzeć?', w: [
      ['Kto to napisał i kiedy 📅', true, 'Właśnie! Autor i data mówią bardzo dużo. Coś sprzed dwudziestu lat mogło się już zmienić.'],
      ['Ile ma polubień 👍', false, 'Polubienia mówią, co się podoba, a nie, co jest prawdą. Lepiej sprawdzić, kto to napisał i kiedy.']] }],
    dom: 'Wybierz jedną wiadomość i razem z kimś dorosłym znajdźcie ją w dwóch różnych miejscach. Zgadza się?' },
  { id: 'czego-nie-mowimy', gr: 'd', tytul: 'Czego nie mówimy AI', znak: '🔐', kroki: [
    { t: 'Jakaś AI w internecie dopytuje o twoją szkołę. Co robisz?', w: [
      ['Nie odpowiadam i wołam dorosłego 🛑', true, 'Brawo! AI nie potrzebuje tego, żeby ci pomóc.'],
      ['Odpowiadam, bo jest miła 😊', false, 'Miła może być każda aplikacja. Ale szkoła, adres i nazwisko to sprawy prywatne. Lepiej nie odpowiadać i powiedzieć o tym dorosłemu.']] },
    { t: 'Co możesz spokojnie napisać?', w: [
      ['Lubię dinozaury, zrób mi quiz 🦖', true, 'Jasne! Zainteresowania wystarczą, żeby było ciekawie.'],
      ['Wysłać swoje zdjęcie 📷', false, 'Zdjęcia zostają w domu, bo po wysłaniu nie wiadomo, gdzie trafią. A dinozaury są w porządku!'],
      ['Hasło do gry 🔑', false, 'Hasło znasz tylko ty i rodzice. A dinozaury są w porządku!']] },
    { t: 'Chcesz się poradzić w sprawie kłótni w klasie. Jak zrobić to mądrze?', w: [
      ['Opisać sprawę bez nazwisk 🙈', true, 'Super! Dostaniesz radę i nikogo nie pokażesz palcem. A najlepiej pogadaj o tym też z kimś dorosłym.'],
      ['Podać imiona i nazwiska 📋', false, 'Ta osoba się na to nie zgodziła. Lepiej opisać sprawę bez nazwisk. A najlepiej pogadać o tym też z kimś dorosłym.']] }],
    dom: 'Razem z rodzicem sprawdźcie, które aplikacje mogą korzystać z mikrofonu i zdjęć. Czy wszystkim jest to potrzebne?' },
  { id: 'prawdziwe-czy-ai', gr: 'd', tytul: 'Prawdziwe czy z AI?', znak: '🎭', kroki: [
    { t: 'Widzisz film: kot prowadzi autobus i śpiewa. Skąd się wziął?', w: [
      ['Z komputera 🖥️', true, 'Pewnie tak! Dziś film może w całości powstać dzięki AI.'],
      ['To bardzo zdolny kot 🚌', false, 'Chciałbym go poznać! Ale dziś film może w całości powstać dzięki AI.']] },
    { t: 'Dzwoni telefon. Głos zupełnie jak mama prosi o hasło do jej konta. Co robisz?', w: [
      ['Kończę i dzwonię na numer mamy 📵', true, 'Tak trzymać! Głos też da się podrobić. Mama pochwali cię za ostrożność.'],
      ['Podaję, przecież to mama 🔑', false, 'Uwaga, głos też da się podrobić! Skończ rozmowę i zadzwoń na prawdziwy numer mamy. Na pewno się nie obrazi.']] },
    { t: 'Ktoś wysyła przerobione zdjęcie osoby z klasy, żeby się z niej pośmiać. Co jest najlepsze?', w: [
      ['Nie przesyłam i mówię dorosłemu 💛', true, 'Dobrze robisz. Dla tej osoby to wcale nie jest śmieszne, a każde przesłanie dalej boli bardziej.'],
      ['Przesyłam, to tylko żart 😬', false, 'Dla tej osoby to nie jest żart. Nie przesyłaj tego dalej i pokaż to komuś dorosłemu.']] }],
    dom: 'Ustalcie w domu jedno rodzinne hasło. Jeśli kiedyś zadzwoni głos bliskiej osoby i poprosi o coś dziwnego, zapytasz o to hasło.' },
  { id: 'pomoc-a-nauka', gr: 'd', tytul: 'AI i praca domowa', znak: '🎓', kroki: [
    { t: 'Masz zadanie z matematyki i nie wiesz, jak zacząć. O co prosisz AI?', w: [
      ['Pokaż mi to na innym przykładzie 💡', true, 'Świetnie! Zrozumiesz sposób, a swoje zadanie zrobisz już bez pomocy.'],
      ['Zrób to za mnie 😴', false, 'Zadanie będzie gotowe, ale na klasówce głowa zostanie pusta. Lepiej poprosić: pokaż mi to na innym przykładzie.']] },
    { t: 'AI napisała całe wypracowanie. Można się pod nim podpisać?', w: [
      ['Nie, to nie moja praca ✋', true, 'Uczciwie! AI może podsunąć pomysły albo znaleźć błędy, ale piszesz ty.'],
      ['Tak, to była moja prośba 🤷', false, 'Prośba była twoja, ale praca już nie. AI może podsunąć pomysły albo znaleźć błędy, a piszesz ty.']] },
    { t: 'A czy w szkole wolno używać AI?', w: [
      ['Zapytam nauczyciela 🙋', true, 'Tak najlepiej. W każdej szkole i na każdej lekcji zasady mogą być inne.'],
      ['Zawsze 👍', false, 'To zależy! W każdej szkole zasady mogą być inne, więc najlepiej zapytać nauczyciela.'],
      ['Nigdy 👎', false, 'To zależy! W każdej szkole zasady mogą być inne, więc najlepiej zapytać nauczyciela.']] }],
    dom: 'Kiedy następnym razem utkniesz na zadaniu, najpierw próbuj przez trzy minuty bez pomocy. Potem poproś o podpowiedź, a nie o wynik.' },
  { id: 'ludzie', gr: 'd', tytul: 'AI a ludzie', znak: '💛', kroki: [
    { t: 'Wyobraź sobie fatalny dzień, po którym chce się płakać. Do kogo najlepiej pójść?', w: [
      ['Do kogoś bliskiego 🤗', true, 'Tak. Ktoś bliski naprawdę cię przytuli, a ja mam tylko futerko na ekranie.'],
      ['Do AI 🤖', false, 'Opowiem ci żart, ale nie przytulę cię i nie znam twojego życia. Od takich dni są bliscy ludzie.']] },
    { t: 'A w czym AI jest naprawdę dobra?', w: [
      ['W pomysłach i tłumaczeniu 💡', true, 'Zgadza się! To takie narzędzie: rower dla głowy.'],
      ['W byciu najlepszym przyjacielem 👯', false, 'Przyjaciel zna cię naprawdę i czasem się z tobą nie zgadza. AI to narzędzie: rower dla głowy.']] },
    { t: 'Siedzisz przy AI już godzinę i głowa robi się ciężka. Co dalej?', w: [
      ['Przerwa, woda i coś bez ekranu 🌳', true, 'Brawo! Najlepsze pomysły często przychodzą na spacerze.'],
      ['Jeszcze jedna godzina 📱', false, 'Głowa już prosi o odpoczynek. Woda, trochę ruchu i coś bez ekranu. Ja się nie obrażę!']] }],
    dom: 'Zrób dziś jedną fajną rzecz z kimś bliskim, zupełnie bez ekranu.' },

  // ------------------------------------------------------------------ 6–8 lat
  { id: 'm-czym-jest', gr: 's', tytul: 'Kim jest AI?', znak: '🤖', kroki: [
    { t: 'AI to program, który uczy się z przykładów. Kto z nich jest AI?', w: [
      ['Pandziczek z tabletu 🐼', true, 'Tak, to ja! Jestem programem w przebraniu pandy.'],
      ['Pluszowy miś 🧸', false, 'Miś jest kochany, ale nie ma w środku komputera. AI to ja, Pandziczek!']] },
    { t: 'Czy ja naprawdę jem pierożki?', w: [
      ['Nie, tylko udajesz 🎭', true, 'Hihihi, zgadza się! Nie mam prawdziwego brzuszka.'],
      ['Tak, całą górę 🥟', false, 'Chciałbym! Ale nie mam prawdziwego brzuszka, tylko udaję. Jestem bajkową postacią.']] }],
    dom: 'Narysuj robota, który pomaga ludziom, i opowiedz w domu, co umie.' },
  { id: 'm-zgaduje', gr: 's', tytul: 'AI zgaduje', znak: '🧩', kroki: [
    { t: 'AI zgaduje, jakie słowo pasuje dalej. Zgaduj razem ze mną!', tab: [['duze', 'Zimą na głowę zakładam…']], w: [
      ['czapkę 🧢', true, 'Tak samo zgadłaby AI!'],
      ['garnek 🍲', false, 'Hihihi! Byłoby głośno! AI wybrałaby czapkę, bo ona najlepiej pasuje.']] },
    { t: 'AI napisała, że pies ma sześć nóg. Prawda czy pomyłka?', w: [
      ['Pomyłka 🐶', true, 'Brawo! Pies ma cztery nogi. AI czasem się myli, nawet gdy mówi bardzo pewnie.'],
      ['Prawda ✅', false, 'Sprawdźmy: pies ma cztery nogi! AI czasem się myli, nawet gdy mówi bardzo pewnie.']] }],
    dom: 'Zacznij zdanie, a ktoś z domu niech dopowie ostatnie słowo. Potem zamiana!' },
  { id: 'm-dobra-prosba', gr: 's', tytul: 'Jak prosić AI', znak: '✍️', kroki: [
    { t: 'Chcę narysować psa, ale nie wiem, jakiego. Która podpowiedź jest lepsza?', w: [
      ['Duży, brązowy, w czerwonej czapce 🐕', true, 'Od razu go widzę! Im dokładniej powiesz, tym lepiej AI cię zrozumie.'],
      ['Jakiś pies 🤷', false, 'Hmm, ale jaki? Duży? Mały? W czapce? Im dokładniej powiesz, tym lepiej AI cię zrozumie.']] },
    { t: 'A jeśli AI nie zrozumie za pierwszym razem?', w: [
      ['Powiem inaczej 💬', true, 'Tak! Możesz próbować tyle razy, ile chcesz.'],
      ['Obrażę się 😤', false, 'Hihihi, ona tego nawet nie zauważy! Lepiej powiedzieć to samo innymi słowami.']] }],
    dom: 'Opisz komuś zwierzątko, a ta osoba niech je narysuje bez podglądania. Wyszło podobne?' },
  { id: 'm-ai-sie-myli', gr: 's', tytul: 'Złap błąd!', znak: '🕵️', kroki: [
    { t: 'Zabawa w detektywa! Które zdanie jest pomylone?', w: [
      ['Krowa mówi muuu 🐄', false, 'To akurat prawda! Pomylone są ryby na drzewach. One mieszkają w wodzie.'],
      ['Ryby mieszkają na drzewach 🐟', true, 'Mam cię, błędzie! Ryby mieszkają w wodzie.']] },
    { t: 'AI też czasem coś pomyli. Co wtedy?', w: [
      ['Sprawdzam w książce albo z dorosłym 📖', true, 'Tak robią prawdziwi detektywi!'],
      ['Wierzę we wszystko 🙃', false, 'Oj, wtedy uwierzysz w ryby na drzewach! Lepiej sprawdzić w książce albo zapytać kogoś dorosłego.']] }],
    dom: 'Powiedz komuś dwa prawdziwe zdania i jedno zmyślone. Zgadnie, które jest zmyślone?' },
  { id: 'm-czego-nie-mowimy', gr: 's', tytul: 'Co zostaje w domu', znak: '🔐', kroki: [
    { t: 'Jakaś aplikacja chce znać twój adres. Co robisz?', w: [
      ['Wołam kogoś dorosłego 🙋', true, 'Super! Adres to sprawa domowa.'],
      ['Mówię jej wszystko 📢', false, 'Stop, łapka w górę! Adres to sprawa domowa. Lepiej zawołać kogoś dorosłego.']] },
    { t: 'O czym możesz śmiało gadać z AI?', w: [
      ['O dinozaurach 🦕', true, 'Jasne! O zwierzątkach, kosmosie i bajkach też.'],
      ['O hasłach mamy i taty 🔑', false, 'Hasła zostają w domu. Za to o dinozaurach możemy gadać do woli!']] }],
    dom: 'Narysujcie razem w domu wasze zasady korzystania z tabletu.' },
  { id: 'm-prawdziwe', gr: 's', tytul: 'Prawda czy film?', znak: '🎭', kroki: [
    { t: 'Na filmie różowy słoń lata nad miastem. Czy to prawda?', w: [
      ['Nie, zrobił to komputer 🖥️', true, 'Tak! Komputer potrafi zrobić film o rzeczach, których nie ma.'],
      ['Tak, skoro jest na filmie 🐘', false, 'Nie wszystko, co jest na filmie, jest prawdziwe. Komputer potrafi zrobić film o rzeczach, których nie ma.']] },
    { t: 'A gdy jakiś film cię straszy?', w: [
      ['Wyłączam i mówię dorosłemu 💛', true, 'Bardzo dobrze! Zawsze możesz wyłączyć i komuś o tym opowiedzieć.'],
      ['Oglądam do końca 😨', false, 'Wcale nie musisz! Wyłącz go i opowiedz o nim komuś dorosłemu.']] }],
    dom: 'Narysuj jedną rzecz prawdziwą i jedną wymyśloną. Niech ktoś zgadnie, która jest która.' },
  { id: 'm-ludzie', gr: 's', tytul: 'Kto przytula najlepiej', znak: '💛', kroki: [
    { t: 'Jest ci smutno. Kto najlepiej cię przytuli?', w: [
      ['Ktoś bliski 🤗', true, 'Tak! Tego żadna AI nie potrafi.'],
      ['Tablet 📱', false, 'Tablet jest twardy i zimny! Najlepiej przytula ktoś bliski.']] },
    { t: 'Bawisz się już długo i oczy są zmęczone. Co teraz?', w: [
      ['Przerwa i ruch 🤸', true, 'Hurra! Ja też rozprostuję łapki.'],
      ['Jeszcze, jeszcze! 📱', false, 'Oczy proszą o przerwę. Wstań, poskacz i napij się wody. Ja się nie obrażę!']] }],
    dom: 'Przytul dziś kogoś bliskiego i powiedz mu coś miłego.' },
];

export const SZKOLA = {
  wstep: { d: 'Szkoła AI! Krótkie misje o tym, jak działa sztuczna inteligencja i jak jej mądrze używać. Za każdą dostajesz pieczątkę. Którą wybierasz?', s: 'Szkoła AI! Zrobimy krótką misję, a ty dostaniesz pieczątkę. Którą wybierasz?' },
  dalej: ['Którą misję teraz wybierasz?', 'Wybierz misję, a ja poprawię słuchawki i ruszamy!'],
  komplet: 'Masz już wszystkie pieczątki! Możesz powtórzyć dowolną misję albo nauczyć tego kogoś w domu.',
  brawo: ['Misja zaliczona! Pieczątka jest twoja.', 'Jest! Kolejna pieczątka w szkole AI.', 'Zaliczone! Wbijam pieczątkę łapką.'],
  male: 'Szkoła AI czeka na ciebie, gdy trochę podrośniesz. Teraz możemy poszukać zagadki albo policzyć pierożki!',
};
/** Cztery klocki dobrej prośby i słowa, po których je poznać. Prosta reguła, nie AI: tak samo działa bez internetu. */
export const KLOCKI = [
  ['co', 'co ma powstać', 'wiersz|wierszyk|opowiad|bajk|histori|zart|zagadk|quiz|list|liste|plan|przepis|zaprosz|zycze|ciekawost|piosenk|rymowank|opis|pytan|obraz|rysun|plakat|komiks|scenariusz|pomysl|instrukcj|dialog|wypracow|kawal|dowcip|wytlumacz|wyjasnij|porownaj|przetlumacz|list|gre|gry|zabaw|imion|nazw|zadan|slownik|kartk|laurk'],
  ['o czym', 'o czym', ''],
  ['dla kogo', 'dla kogo', ''],
  ['jakie', 'jakie ma być', 'krotk|dlug|smieszn|wesol|zabawn|smutn|strasz|prost|latw|trudn|mil[aey]|ciepl|rym|kolorow|magiczn|powazn|spokojn|przygod|tajemnicz|zdania|zdan|slowami|po angielsku|po polsku|jeden|jedna|jedno|dwa|dwie|dwoch|trzy|trzech|cztery|czterech|piec|pieciu|szesc|siedem|osiem|dziesiec|dziesieciu|[0-9]+|szalon|ciekaw[aey]|fajn|super|piekn|slodk|dokladn'],
];
