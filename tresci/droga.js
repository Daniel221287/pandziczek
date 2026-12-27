// „Droga Pandziczka”: miejsca, rzeczy na planszy i wszystkie zdania. Zdania są stałe, więc można je nagrać jego głosem.
// Obrazek to znak z obrazki.bin albo nazwa własnego rysunku z droga/rzeczy.webp (krzaczek, kaluza, zaspa, krater).

/** Co stoi na drodze: [obrazek, nazwa, zdanie, gdy Pandziczek na to wejdzie, wielkość]. Nikomu nic się nie dzieje: Pandziczek po prostu staje. */
export const STOI = {
  krzaczek: ['krzaczek', 'krzaczek', 'Oj, tu rośnie krzaczek!', 1], drzewo: ['🌳', 'drzewo', 'Oj, tu rośnie drzewo!', 1.12], kamien: ['🪨', 'kamień', 'Oj, tu leży kamień!', .86], kaluza: ['kaluza', 'kałuża', 'Oj, tu jest kałuża!', 1], jezyk: ['🦔', 'jeżyk', 'Oj, tu śpi jeżyk!', .8],
  choinka: ['🌲', 'choinka', 'Oj, tu rośnie choinka!', 1.12], pieniek: ['🪵', 'pieniek', 'Oj, tu leży pieniek!', .86], muchomor: ['🍄', 'muchomor', 'Oj, tu rośnie muchomor!', .84], balwanek: ['⛄', 'bałwanek', 'Oj, tu stoi bałwanek!', 1.02], zaspa: ['zaspa', 'zaspa śniegu', 'Oj, tu jest zaspa!', 1],
  krab: ['🦀', 'krab', 'Oj, tu siedzi krab!', .84], palma: ['🌴', 'palma', 'Oj, tu rośnie palma!', 1.14], parasol: ['⛱️', 'parasol', 'Oj, tu stoi parasol!', 1.02], krater: ['krater', 'krater', 'Oj, tu jest krater!', 1], planeta: ['🪐', 'planeta', 'Oj, tu wisi planeta!', 1], ufoludek: ['👽', 'ufoludek', 'Oj, tu stoi ufoludek!', .82],
  zabka: ['🐸', 'żabka', 'Oj, tu siedzi żabka!', .8], kaczka: ['🦆', 'kaczka', 'Oj, tu siedzi kaczka!', .84], lilia: ['🪷', 'lilia', 'Oj, tu rośnie lilia!', .84],
};

/** Dokąd idziemy: [obrazek, nazwa, „Zaprowadź mnie …!”, co mówi na mecie]. Same rzeczy, które Pandziczek lubi. */
export const CELE = {
  bambus: ['🎋', 'bambus', 'do bambusa', 'Mniam, bambus!'], pierozki: ['🥟', 'pierożki', 'do pierożków', 'Mniam, pierożki!'], miodek: ['🍯', 'miodek', 'do miodku', 'Mniam, miodek!'], domek: ['🏡', 'domek', 'do domku', 'Hurra, jestem w domku!'], namiot: ['⛺', 'namiot', 'do namiotu', 'Hurra, jest namiot!'], prezent: ['🎁', 'prezent', 'do prezentu', 'Hurra, mam prezent!'],
  sanki: ['🛷', 'sanki', 'do sanek', 'Hurra, są sanki!'], rakieta: ['🚀', 'rakieta', 'do rakiety', 'Hurra, lecimy!'], lodka: ['⛵', 'łódka', 'do łódki', 'Hurra, płyniemy!'], arbuz: ['🍉', 'arbuz', 'do arbuza', 'Mniam, arbuz!'], lody: ['🍦', 'lody', 'do lodów', 'Mniam, lody!'], nalesniki: ['🥞', 'naleśniki', 'do naleśników', 'Mniam, naleśniki!'],
};

/** Co można zebrać po drodze: [obrazek, nazwa, „zbierz …” przy jednej, „zbierz …” przy dwóch]. */
export const ZBIERA = {
  truskawka: ['🍓', 'truskawka', 'truskawkę', 'dwie truskawki'], kwiatek: ['🌼', 'kwiatek', 'kwiatek', 'dwa kwiatki'], listek: ['🍁', 'listek', 'listek', 'dwa listki'], kasztan: ['🌰', 'kasztan', 'kasztan', 'dwa kasztany'], muszelka: ['🐚', 'muszelka', 'muszelkę', 'dwie muszelki'], gwiazdka: ['⭐', 'gwiazdka', 'gwiazdkę', 'dwie gwiazdki'], sniezynka: ['❄️', 'śnieżynka', 'śnieżynkę', 'dwie śnieżynki'], marchewka: ['🥕', 'marchewka', 'marchewkę', 'dwie marchewki'],
};

/** Miejsca: co tam stoi, dokąd się idzie, co się zbiera i co leży dookoła planszy. */
export const MIEJSCA = {
  laka: { n: 'łąka', stoi: ['krzaczek', 'kamien', 'kaluza', 'jezyk', 'drzewo'], cele: ['pierozki', 'miodek', 'domek', 'nalesniki'], zbiera: ['truskawka', 'kwiatek'], obok: ['🌷', '🌻', '🌼', '🌳'] },
  las: { n: 'las', stoi: ['choinka', 'pieniek', 'muchomor', 'krzaczek', 'jezyk'], cele: ['bambus', 'namiot', 'miodek'], zbiera: ['listek', 'kasztan'], obok: ['🌲', '🍄', '🌿', '🌳'] },
  zima: { n: 'zimowa polana', stoi: ['balwanek', 'choinka', 'zaspa', 'kamien'], cele: ['prezent', 'sanki', 'domek', 'pierozki'], zbiera: ['sniezynka', 'marchewka'], obok: ['🎄', '❄️', '🌲', '⛄'] },
  plaza: { n: 'plaża', stoi: ['krab', 'palma', 'parasol', 'kamien'], cele: ['lody', 'arbuz', 'lodka'], zbiera: ['muszelka', 'gwiazdka'], obok: ['🌴', '🐚', '⛱️', '⚽'] },
  staw: { n: 'staw', stoi: ['zabka', 'kaczka', 'lilia', 'kamien'], cele: ['lodka', 'bambus', 'nalesniki'], zbiera: ['kwiatek', 'listek'], obok: ['🪷', '🌿', '🐸', '🦆'] },
  kosmos: { n: 'kosmos', stoi: ['krater', 'planeta', 'ufoludek', 'kamien'], cele: ['rakieta', 'pierozki', 'miodek'], zbiera: ['gwiazdka'], obok: ['🌍', '⭐', '☄️', '🪐'] },
};

// ------------------------------------------------------------------ zdania

/** Co zrobić na tej planszy. Pada raz, przy pierwszej planszy danego rodzaju, a potem Pandziczek już tego nie powtarza. */
export const JAK = {
  krok: 'Dotknij strzałki, a zrobię jeden krok.', program: 'Ułóż strzałki po kolei i naciśnij start.', petla: 'Mam nowy klocek: powtórz! Wybierz, co mam powtarzać i ile razy.', petla2: 'Teraz w pętli zmieszczą się dwie strzałki. Znajdź kawałek, który się powtarza.',
  blad: 'Ten program ma jeden błąd. Naciśnij start i patrz, gdzie się psuje.', krotko: 'Masz tylko tyle klocków, ile trzeba. Poszukaj najkrótszej drogi.', wlasna: 'Klocków jest mało, a droga długa. Klocek powtórz bardzo się przyda!',
};
export const ZNOWU = { krok: null, program: null, petla: 'Co się powtarza i ile razy?', petla2: 'Co się powtarza i ile razy?', blad: 'Tu też jest jeden zły klocek.', krotko: 'Znowu najkrótsza droga!', wlasna: 'Tu też przyda się powtarzanie.' };

/** Pandziczek stanął. Najpierw co się stało (z STOI albo stąd), potem jedno pytanie. Nic nie jest „źle”. */
export const STANAL = { brzeg: 'Oj, tu kończy się droga!', malo: 'Stop, zabrakło strzałek!', zostalo: 'Jestem na mecie, ale coś jeszcze czeka na drodze!', zaduzo: 'Już jestem na mecie, a pętla dalej się kręci!', pusto: 'Najpierw ułóż strzałki.' };
export const CO_DALEJ = {
  krok: ['Dotknij innej strzałki.', 'Spróbujmy w inną stronę.'], program: ['Którą strzałkę zmienimy?', 'Która strzałka ma być inna?'], petla: ['Co zmienimy w pętli?', 'Zmienimy strzałkę czy liczbę?'], blad: ['Który klocek jest zły?', 'Błąd może być wcześniej, niż stanąłem.'],
  malo: ['Dołożymy następną?', 'Co ma być dalej?'], maloPetla: ['Powtórzymy więcej razy?', 'Ile razy trzeba powtórzyć?'], zaduzo: ['Powtórzymy mniej razy?'], zostalo: ['Zmienimy drogę?'], pusto: [null],
};
export const DOTKNIJ_MNIE = 'Chcesz podpowiedź? Dotknij mnie!';
export const PODPOWIEDZ = { P: 'Podpowiem! Tutaj idziemy w prawo.', L: 'Podpowiem! Tutaj idziemy w lewo.', G: 'Podpowiem! Tutaj idziemy do góry.', D: 'Podpowiem! Tutaj idziemy na dół.', razy: 'Podpowiem! Policz pola na drodze. Tyle samo trzeba przejść.', blad: 'Podpowiem! Popatrz na ten klocek.', petla: 'Podpowiem! Znajdź kawałek drogi, który wygląda kilka razy tak samo.', dobrze: 'Wszystko już dobrze leży. Naciśnij start!' };

/** Po dojściu do mety: najpierw radość z CELE, potem jedno zdanie o tym, co się właśnie udało. Starsze dzieci poznają prawdziwe słowa. */
export const UDALO = {
  male: ['Strzałka po strzałce i jestem!', 'Idę dokładnie tak, jak mi każesz.', 'Dobrze mnie prowadzisz!', 'Hop, hop i na miejscu!'],
  program: ['Twój program działa!', 'To jest program: lista kroków po kolei.', 'Komputer też robi wszystko po kolei, krok za krokiem.', 'Najpierw plan, potem start. Tak pracują programiści!'],
  petla: ['Jedna strzałka, a kroków dużo. To się nazywa pętla!', 'Pętla działa! Komputery powtarzają tak miliony razy.', 'Zamiast pisać to samo kilka razy, wystarczy klocek powtórz.'],
  blad: ['Błąd znaleziony! Programiści robią to codziennie.', 'Naprawione! Szukanie błędów to połowa programowania.', 'Mały błąd potrafi zepsuć cały program. Teraz już działa!'],
  krotko: ['Krócej już się nie da!', 'Krótki program łatwiej sprawdzić i poprawić.', 'To najkrótsza droga na tej planszy!'],
  poprawione: ['Sprawdzone, poprawione i działa. Tak pracują programiści!', 'Każdy program trzeba kilka razy sprawdzić. Ten już działa!', 'Poprawka pomogła!'],
};
export const NACISNIJ = 'No to naciśnij start!';
export const DALEJ = 'Idziemy dalej?', KONIEC = ['Dobrze, odpoczywam. Fajnie było pochodzić!', 'Dobrze, moje łapki też odpoczną.'], NA_DZIS = 'To była ładna droga na koniec!';
/** Dziecko, które ma mniej niż siedem lat, prosi o zrobienie gry: zaczynamy od strzałek. */
export const ZAMIAST_GRY = 'Zanim zrobimy grę, ułożymy pierwszy program! Poprowadzisz mnie strzałkami?';

// ------------------------------------------------------------------ podpisy dla dziecka, któremu łatwiej po niemiecku

/** Każde zdanie z tego pliku po niemiecku. Kto zmienia polskie, zmienia i to: pilnuje tego testy/droga.test.mjs. */
export const PO_NIEMIECKU = new Map(Object.entries({
  'Oj, tu rośnie krzaczek!': 'Oh, hier wächst ein Busch!', 'Oj, tu rośnie drzewo!': 'Oh, hier steht ein Baum!', 'Oj, tu leży kamień!': 'Oh, hier liegt ein Stein!', 'Oj, tu jest kałuża!': 'Oh, hier ist eine Pfütze!', 'Oj, tu śpi jeżyk!': 'Oh, hier schläft ein Igel!', 'Oj, tu rośnie choinka!': 'Oh, hier steht eine Tanne!',
  'Oj, tu leży pieniek!': 'Oh, hier ist ein Baumstumpf!', 'Oj, tu rośnie muchomor!': 'Oh, hier wächst ein Fliegenpilz!', 'Oj, tu stoi bałwanek!': 'Oh, hier steht ein Schneemann!', 'Oj, tu jest zaspa!': 'Oh, hier liegt ein Schneehaufen!', 'Oj, tu siedzi krab!': 'Oh, hier sitzt eine Krabbe!', 'Oj, tu rośnie palma!': 'Oh, hier steht eine Palme!', 'Oj, tu stoi parasol!': 'Oh, hier steht ein Sonnenschirm!',
  'Oj, tu jest krater!': 'Oh, hier ist ein Krater!', 'Oj, tu wisi planeta!': 'Oh, hier schwebt ein Planet!', 'Oj, tu stoi ufoludek!': 'Oh, hier steht ein Außerirdischer!', 'Oj, tu siedzi żabka!': 'Oh, hier sitzt ein Frosch!', 'Oj, tu siedzi kaczka!': 'Oh, hier sitzt eine Ente!', 'Oj, tu rośnie lilia!': 'Oh, hier wächst eine Seerose!',
  'Zaprowadź mnie do bambusa!': 'Bring mich zum Bambus!', 'Zaprowadź mnie do pierożków!': 'Bring mich zu den Teigtaschen!', 'Zaprowadź mnie do miodku!': 'Bring mich zum Honig!', 'Zaprowadź mnie do domku!': 'Bring mich zum Häuschen!', 'Zaprowadź mnie do namiotu!': 'Bring mich zum Zelt!', 'Zaprowadź mnie do prezentu!': 'Bring mich zum Geschenk!',
  'Zaprowadź mnie do sanek!': 'Bring mich zum Schlitten!', 'Zaprowadź mnie do rakiety!': 'Bring mich zur Rakete!', 'Zaprowadź mnie do łódki!': 'Bring mich zum Boot!', 'Zaprowadź mnie do arbuza!': 'Bring mich zur Wassermelone!', 'Zaprowadź mnie do lodów!': 'Bring mich zum Eis!', 'Zaprowadź mnie do naleśników!': 'Bring mich zu den Pfannkuchen!',
  'Mniam, bambus!': 'Mmh, Bambus!', 'Mniam, pierożki!': 'Mmh, Teigtaschen!', 'Mniam, miodek!': 'Mmh, Honig!', 'Hurra, jestem w domku!': 'Hurra, ich bin zu Hause!', 'Hurra, jest namiot!': 'Hurra, da ist das Zelt!', 'Hurra, mam prezent!': 'Hurra, ein Geschenk!', 'Hurra, są sanki!': 'Hurra, da ist der Schlitten!', 'Hurra, lecimy!': 'Hurra, wir fliegen!', 'Hurra, płyniemy!': 'Hurra, wir segeln!', 'Mniam, arbuz!': 'Mmh, Wassermelone!', 'Mniam, lody!': 'Mmh, Eis!', 'Mniam, naleśniki!': 'Mmh, Pfannkuchen!',
  'Po drodze zbierz truskawkę.': 'Nimm unterwegs die Erdbeere mit.', 'Po drodze zbierz dwie truskawki.': 'Nimm unterwegs zwei Erdbeeren mit.', 'Po drodze zbierz kwiatek.': 'Nimm unterwegs das Blümchen mit.', 'Po drodze zbierz dwa kwiatki.': 'Nimm unterwegs zwei Blümchen mit.', 'Po drodze zbierz listek.': 'Nimm unterwegs das Blatt mit.', 'Po drodze zbierz dwa listki.': 'Nimm unterwegs zwei Blätter mit.',
  'Po drodze zbierz kasztan.': 'Nimm unterwegs die Kastanie mit.', 'Po drodze zbierz dwa kasztany.': 'Nimm unterwegs zwei Kastanien mit.', 'Po drodze zbierz muszelkę.': 'Nimm unterwegs die Muschel mit.', 'Po drodze zbierz dwie muszelki.': 'Nimm unterwegs zwei Muscheln mit.', 'Po drodze zbierz gwiazdkę.': 'Nimm unterwegs den Stern mit.', 'Po drodze zbierz dwie gwiazdki.': 'Nimm unterwegs zwei Sterne mit.',
  'Po drodze zbierz śnieżynkę.': 'Nimm unterwegs die Schneeflocke mit.', 'Po drodze zbierz dwie śnieżynki.': 'Nimm unterwegs zwei Schneeflocken mit.', 'Po drodze zbierz marchewkę.': 'Nimm unterwegs die Möhre mit.', 'Po drodze zbierz dwie marchewki.': 'Nimm unterwegs zwei Möhren mit.',
  'Dotknij strzałki, a zrobię jeden krok.': 'Tipp auf einen Pfeil, dann mache ich einen Schritt.', 'Ułóż strzałki po kolei i naciśnij start.': 'Leg die Pfeile der Reihe nach und drück auf Start.', 'Mam nowy klocek: powtórz! Wybierz, co mam powtarzać i ile razy.': 'Ich habe einen neuen Baustein: Wiederholen! Such aus, was ich wiederhole und wie oft.', 'Teraz w pętli zmieszczą się dwie strzałki. Znajdź kawałek, który się powtarza.': 'Jetzt passen zwei Pfeile in die Schleife. Finde das Stück, das sich wiederholt.',
  'Ten program ma jeden błąd. Naciśnij start i patrz, gdzie się psuje.': 'Dieses Programm hat einen Fehler. Drück auf Start und schau, wo es hakt.', 'Masz tylko tyle klocków, ile trzeba. Poszukaj najkrótszej drogi.': 'Du hast genau so viele Bausteine, wie du brauchst. Such den kürzesten Weg.', 'Klocków jest mało, a droga długa. Klocek powtórz bardzo się przyda!': 'Wenige Bausteine, aber ein langer Weg. Der Baustein Wiederholen hilft dir!',
  'Co się powtarza i ile razy?': 'Was wiederholt sich und wie oft?', 'Tu też jest jeden zły klocek.': 'Auch hier ist ein Baustein falsch.', 'Znowu najkrótsza droga!': 'Wieder der kürzeste Weg!', 'Tu też przyda się powtarzanie.': 'Auch hier hilft das Wiederholen.',
  'No to naciśnij start!': 'Dann drück auf Start!',
  'Oj, tu kończy się droga!': 'Oh, hier ist der Weg zu Ende!', 'Stop, zabrakło strzałek!': 'Stopp, da fehlen Pfeile!', 'Jestem na mecie, ale coś jeszcze czeka na drodze!': 'Ich bin am Ziel, aber unterwegs liegt noch etwas!', 'Już jestem na mecie, a pętla dalej się kręci!': 'Ich bin schon am Ziel, aber die Schleife läuft weiter!', 'Najpierw ułóż strzałki.': 'Leg zuerst die Pfeile.',
  'Dotknij innej strzałki.': 'Tipp auf einen anderen Pfeil.', 'Spróbujmy w inną stronę.': 'Versuchen wir eine andere Richtung.', 'Którą strzałkę zmienimy?': 'Welchen Pfeil ändern wir?', 'Która strzałka ma być inna?': 'Welcher Pfeil soll anders sein?', 'Co zmienimy w pętli?': 'Was ändern wir in der Schleife?', 'Zmienimy strzałkę czy liczbę?': 'Ändern wir den Pfeil oder die Zahl?',
  'Który klocek jest zły?': 'Welcher Baustein ist falsch?', 'Błąd może być wcześniej, niż stanąłem.': 'Der Fehler kann schon früher sein.', 'Dołożymy następną?': 'Legen wir noch einen dazu?', 'Co ma być dalej?': 'Was kommt als Nächstes?', 'Powtórzymy więcej razy?': 'Öfter wiederholen?', 'Ile razy trzeba powtórzyć?': 'Wie oft müssen wir wiederholen?', 'Powtórzymy mniej razy?': 'Weniger oft wiederholen?', 'Zmienimy drogę?': 'Ändern wir den Weg?',
  'Chcesz podpowiedź? Dotknij mnie!': 'Möchtest du einen Tipp? Tipp mich an!', 'Podpowiem! Tutaj idziemy w prawo.': 'Ein Tipp! Hier gehen wir nach rechts.', 'Podpowiem! Tutaj idziemy w lewo.': 'Ein Tipp! Hier gehen wir nach links.', 'Podpowiem! Tutaj idziemy do góry.': 'Ein Tipp! Hier gehen wir nach oben.', 'Podpowiem! Tutaj idziemy na dół.': 'Ein Tipp! Hier gehen wir nach unten.',
  'Podpowiem! Policz pola na drodze. Tyle samo trzeba przejść.': 'Ein Tipp! Zähl die Felder auf dem Weg. Genau so viele muss ich gehen.', 'Podpowiem! Popatrz na ten klocek.': 'Ein Tipp! Schau dir diesen Baustein an.', 'Podpowiem! Znajdź kawałek drogi, który wygląda kilka razy tak samo.': 'Ein Tipp! Finde ein Stück Weg, das mehrmals gleich aussieht.', 'Wszystko już dobrze leży. Naciśnij start!': 'Alles liegt richtig. Drück auf Start!',
  'Strzałka po strzałce i jestem!': 'Pfeil für Pfeil, und da bin ich!', 'Idę dokładnie tak, jak mi każesz.': 'Ich gehe genau so, wie du es sagst.', 'Dobrze mnie prowadzisz!': 'Du führst mich gut!', 'Hop, hop i na miejscu!': 'Hopp, hopp und da!', 'Twój program działa!': 'Dein Programm läuft!', 'To jest program: lista kroków po kolei.': 'Das ist ein Programm: eine Liste von Schritten der Reihe nach.', 'Komputer też robi wszystko po kolei, krok za krokiem.': 'Auch ein Computer macht alles der Reihe nach, Schritt für Schritt.', 'Najpierw plan, potem start. Tak pracują programiści!': 'Erst der Plan, dann der Start. So arbeiten Programmierer!',
  'Jedna strzałka, a kroków dużo. To się nazywa pętla!': 'Ein Pfeil, aber viele Schritte. Das heißt Schleife!', 'Pętla działa! Komputery powtarzają tak miliony razy.': 'Die Schleife läuft! Computer wiederholen so etwas millionenfach.', 'Zamiast pisać to samo kilka razy, wystarczy klocek powtórz.': 'Statt alles mehrmals zu schreiben, reicht der Baustein Wiederholen.', 'Błąd znaleziony! Programiści robią to codziennie.': 'Fehler gefunden! Programmierer machen das jeden Tag.', 'Naprawione! Szukanie błędów to połowa programowania.': 'Repariert! Fehler suchen ist das halbe Programmieren.', 'Mały błąd potrafi zepsuć cały program. Teraz już działa!': 'Ein kleiner Fehler kann das ganze Programm stören. Jetzt läuft es!',
  'Krócej już się nie da!': 'Kürzer geht es nicht!', 'Krótki program łatwiej sprawdzić i poprawić.': 'Ein kurzes Programm kann man leichter prüfen und verbessern.', 'To najkrótsza droga na tej planszy!': 'Das ist der kürzeste Weg auf diesem Brett!', 'Sprawdzone, poprawione i działa. Tak pracują programiści!': 'Geprüft, verbessert und es läuft. So arbeiten Programmierer!', 'Każdy program trzeba kilka razy sprawdzić. Ten już działa!': 'Jedes Programm muss man ein paarmal prüfen. Dieses läuft schon!', 'Poprawka pomogła!': 'Die Änderung hat geholfen!',
  'Idziemy dalej?': 'Gehen wir weiter?', 'Dobrze, odpoczywam. Fajnie było pochodzić!': 'Gut, ich ruhe mich aus. Das Laufen war schön!', 'Dobrze, moje łapki też odpoczną.': 'Gut, meine Pfoten ruhen sich auch aus.', 'To była ładna droga na koniec!': 'Das war ein schöner Weg zum Schluss!', 'Zanim zrobimy grę, ułożymy pierwszy program! Poprowadzisz mnie strzałkami?': 'Bevor wir ein Spiel bauen, legen wir das erste Programm! Führst du mich mit Pfeilen?',
}));
