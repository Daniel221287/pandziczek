// Bajki, zagadki, literki, angielski i uczucia. Wszystko napisane na sztywno i sprawdzone,
// więc działa bez sieci, bez modelu i nigdy nie zmyśla.
// [[słowo|zapis]] = słowo angielskie: czyta je angielski głos, a gdy go nie ma, polski czyta „zapis”.

import { BAJKI_NOWE } from './bajki-nowe.js';

export const BAJKI = [
  { id: 'sluchaweczka', tytul: 'O zgubionej poduszeczce', o: '🎧', od: 3, s: 'sluchaw|poduszecz|poduszk|poduszc', sceny: {
    start: { t: 'Był sobie cichy wieczór. Sięgnąłem po moje różowe słuchawki, a tu ojej! Jednej mięciutkiej poduszeczki brakuje! Gdzie szukamy najpierw?', n: 'zdziwienie', g: 'sluchawki', o: '🎧❓', w: [['Pod łóżkiem 🛏️', 'lozko', 'lozk'], ['W koszu z zabawkami 🧸', 'kosz', 'kosz|zabaw']] },
    lozko: { t: 'Zajrzałem pod łóżko. Była tam skarpetka w kropki i śpiący pluszowy zajączek. Zajączek szepnął: coś różowego poturlało się do okna! Co robimy?', n: 'zdziwienie', o: '🛏️🐰', w: [['Biegniemy do okna 🪟', 'okno', 'okn|bieg'], ['Przykrywamy zajączka 🧣', 'kocyk', 'przykr|zajac|koc']] },
    kocyk: { t: 'Przykryłem zajączka cieplutkim kocykiem. Uśmiechnął się przez sen i dał mi małą latarkę. Z latarką od razu widać więcej!', n: 'radosc', g: 'kiwnij', o: '🐰🔦', d: 'okno' },
    kosz: { t: 'W koszu były klocki, piłeczka i bardzo zdziwiony miś. Miś powiedział: słyszałem, jak coś turla się w stronę bambusa! Gdzie zaglądamy?', n: 'smiech', o: '🧸🎾', w: [['Za doniczkę z bambusem 🎋', 'doniczka', 'donicz|bambus'], ['Na parapet 🪟', 'okno', 'parapet|okn']] },
    doniczka: { t: 'Za doniczką leżało coś różowego i mięciutkiego. To ona! Tak się ucieszyłem, że usiadłem na własnej łapce. Hihihi!', n: 'smiech', g: 'podskok', o: '🎋🩷', d: 'koniec' },
    okno: { t: 'Na parapecie siedział wróbelek i opierał się o moją poduszeczkę, bo była taka mięciutka. Podziękowałem mu i dałem w zamian garść ziarenek.', n: 'radosc', g: 'kiwnij', o: '🐦🩷', d: 'koniec' },
    koniec: { t: 'Słuchawki znowu były całe! Włączyłem cichutką melodię i wszyscy posłuchaliśmy razem. Koniec bajeczki!', n: 'duma', g: 'sluchawki', o: '🎧🎵', koniec: 1 } } },

  { id: 'chmurka', tytul: 'Chmurka, która nie mogła zasnąć', o: '☁️', od: 3, s: 'chmur|=sen|=snie|spani|zasyp|dobranoc', sceny: {
    start: { t: 'Wysoko nad domkiem mieszkała mała chmurka. Wszystkie chmurki już spały, a ona ciągle się wierciła. Co jej powiemy?', n: 'troska', o: '☁️🌙', w: [['Żeby policzyła gwiazdki ⭐', 'gwiazdki', 'gwiazd|licz'], ['Żeby przytuliła księżyc 🌙', 'ksiezyc', 'ksiezyc|przytul']] },
    gwiazdki: { t: 'Chmurka zaczęła liczyć: jedna gwiazdka, dwie gwiazdki, trzy gwiazdki... Każda mrugała do niej cichutko. Chmurka zrobiła się lżejsza i spokojniejsza.', n: 'pogoda', o: '⭐⭐⭐', d: 'wiatr' },
    ksiezyc: { t: 'Chmurka wtuliła się w okrągły księżyc. Był chłodny i spokojny. Księżyc zaczął ją kołysać: w prawo... i w lewo...', n: 'pogoda', g: 'przechyl', o: '🌙☁️', d: 'wiatr' },
    wiatr: { t: 'Wtedy przyleciał wiaterek i spytał szeptem, co chmurka chce zabrać ze sobą do snu.', n: 'zdziwienie', o: '🍃', w: [['Zapach trawy po deszczu 🌧️', 'deszcz', 'zapach|traw|deszcz'], ['Cichą piosenkę 🎵', 'piosenka', 'piosen|cich|muzyk']] },
    deszcz: { t: 'Wiaterek przyniósł jej zapach mokrej trawy. Chmurka wzięła głęboki wdech... i powolutku wydech. Fuuu.', n: 'pogoda', o: '🌿💧', d: 'koniec' },
    piosenka: { t: 'Wiaterek zanucił najcichszą piosenkę świata: szuuu, szuuu, szuuu. Listki na drzewach nuciły razem z nim.', n: 'pogoda', o: '🎵🍃', d: 'koniec' },
    koniec: { t: 'Chmurka ziewnęła, zwinęła się w kłębuszek i zasnęła. A rano obudziła się różowa od słoneczka. Koniec bajeczki. Pora na odpoczynek!', n: 'pogoda', g: 'przechyl', o: '☁️💤', koniec: 1 } } },

  { id: 'gwiazdka', tytul: 'Wyprawa po gwiazdkę', o: '🌟', od: 4, s: 'gwiazd|swiat|swiet|choin|sniegu|mikolaj|wiewior', sceny: {
    start: { t: 'Ubierałem bambusową choinkę, ale na czubku nie było gwiazdki! Zabrałem plecak i ruszyłem na wyprawę. Którędy idziemy?', n: 'zdziwienie', g: 'glowka', o: '🎋🎄', w: [['Przez śnieżny las 🌲', 'las', '=las|lasem|=lasu|sniezn'], ['Przez lodowy mostek 🧊', 'mostek', 'most|lodow']] },
    las: { t: 'W lesie było cichutko. Nagle usłyszałem: hop, hop! To wiewiórka zgubiła orzeszek i nie mogła go znaleźć. Pomagamy jej?', n: 'troska', o: '🌲🐿️', w: [['Tak, szukamy orzeszka 🌰', 'orzeszek', '=tak|szuk|pomag|orzesz'], ['Pytamy ją o drogę 🗺️', 'droga', 'drog|pyta']] },
    orzeszek: { t: 'Orzeszek schował się pod śnieżną czapą. Wiewiórka podskoczyła z radości i zdradziła mi drogę: idź tam, gdzie błyszczy najmocniej!', n: 'radosc', g: 'podskok', o: '🌰✨', d: 'polana' },
    droga: { t: 'Wiewiórka pokazała łapką: tam, gdzie błyszczy najmocniej! A ja i tak pomogłem jej potem znaleźć orzeszek. Razem raźniej!', n: 'radosc', o: '🐿️✨', d: 'polana' },
    mostek: { t: 'Mostek był śliski jak mydełko! Szedłem powolutku, mały krok za małym krokiem, i trzymałem się poręczy. Po drugiej stronie coś błyszczało. Zaglądamy?', n: 'zdziwienie', o: '🧊👣', w: [['Zaglądamy powoli 👀', 'polana', 'zagl|powol|=tak'], ['Najpierw kubek herbatki 🍵', 'herbatka', 'herbat|kub|najpierw']] },
    herbatka: { t: 'Wypiłem kubek ciepłej herbatki z miodem i od razu miałem więcej siły. Aaach! No to zaglądamy!', n: 'radosc', o: '🍵', d: 'polana' },
    polana: { t: 'Na polanie świeciła malutka gwiazdka. Powiedziała: spadłam z papierowego łańcucha i czekam na kogoś, kto mnie zawiesi. Delikatnie wziąłem ją na łapki.', n: 'zdziwienie', o: '🌟', d: 'koniec' },
    koniec: { t: 'W domku stanąłem na stołeczku i zawiesiłem gwiazdkę na czubku. Cały pokoik zrobił się złoty! Koniec bajeczki. Dziękuję, że poszliśmy razem!', n: 'duma', g: 'brawo', o: '🎄🌟', koniec: 1 } } },

  { id: 'pierog', tytul: 'Pieróg większy ode mnie', o: '🥟', od: 3, s: 'pierog|pierozk|gotowan|kucharz|jedzen', sceny: {
    start: { t: 'Postanowiłem ulepić największego pieroga na świecie. Ciasto rosło i rosło, aż zajęło cały stół! Co wkładamy do środka?', n: 'smiech', o: '🥟📏', w: [['Truskawki 🍓', 'truskawki', 'truskaw'], ['Ser i ziemniaki 🥔', 'ser', '=ser|ziemnia']] },
    truskawki: { t: 'Wsypałem całe wiaderko truskawek. Jedna uciekła i poturlała się po podłodze, a ja za nią! Bęc! Wylądowałem w mące. Hihihi!', n: 'smiech', g: 'podskok', o: '🍓🍓🍓', d: 'klejenie' },
    ser: { t: 'Wymieszałem ser i ziemniaki wielką łyżką. Tak mocno kręciłem, że kręciłem się razem z nią! Aż zakręciło mi się w główce. Hihihi!', n: 'smiech', g: 'glowka', o: '🥔🧀', d: 'klejenie' },
    klejenie: { t: 'Teraz trzeba skleić brzegi. Ale moje łapki są za małe! Kogo wołamy na pomoc?', n: 'zdziwienie', o: '🥟🐾', w: [['Pluszowe misie 🧸', 'misie', 'mis|plusz'], ['Ptaszki z ogrodu 🐦', 'ptaszki', 'ptak|ptasz']] },
    misie: { t: 'Przyszło dziesięć misiów. Raz, dwa, trzy, ściskamy! I pieróg był sklejony. Tylko jeden miś przykleił się uszkiem. Już go odklejamy!', n: 'smiech', g: 'chichot', o: '🧸🧸🧸', d: 'koniec' },
    ptaszki: { t: 'Przyleciały ptaszki i dziobkami zrobiły śliczną falbankę dookoła. Tak pięknego brzegu nie miał jeszcze żaden pieróg!', n: 'radosc', o: '🐦🥟', d: 'koniec' },
    koniec: { t: 'Pieróg wystarczył dla wszystkich i jeszcze został kawałek na jutro. Najlepiej smakuje to, co robimy razem! Koniec bajeczki.', n: 'duma', g: 'brawo', o: '🥟❤️', koniec: 1 } } },
  ...BAJKI_NOWE,
];

// t: zagadka, o: obrazek odpowiedzi, a: odpowiedź, w: wzorce trafienia, h: podpowiedź, z: zmyłki do wyboru
export const ZAGADKI = [
  { t: 'Jest żółte, świeci w dzień i daje nam ciepełko. Co to?', a: 'Słońce', o: '☀️', w: 'slonc|sloneczk', h: 'Kiedy zachodzi, robi się ciemno.', z: ['Lampa 💡', 'Cytryna 🍋'], od: 3 },
  { t: 'Ma długą trąbę i wielkie uszy. Co to za zwierzę?', a: 'Słoń', o: '🐘', w: '=slon|slonik|=slonia', h: 'Jest największy ze wszystkich zwierząt, które chodzą po lądzie.', z: ['Mysz 🐭', 'Kot 🐱'], od: 3 },
  { t: 'Spada z nieba zimą, jest biały i zimny. Można z niego ulepić bałwana. Co to?', a: 'Śnieg', o: '❄️', w: 'snieg|sniez', h: 'Na rączce zamienia się w wodę.', z: ['Mąka 🌾', 'Wata ☁️'], od: 3 },
  { t: 'Ma grzbiet, ale to nie koń. Opowiada historie, a nie umie mówić. Co to?', a: 'Książka', o: '📖', w: 'ksiazk|ksiazeczk', h: 'Czytamy ją przed snem.', z: ['Radio 📻', 'Plecak 🎒'], od: 4 },
  { t: 'Im więcej nim wycierasz, tym bardziej robi się mokry. Co to?', a: 'Ręcznik', o: '🧖', w: 'recznik', h: 'Czeka na ciebie po kąpieli.', z: ['Mydło 🧼', 'Kubek 🥤'], od: 5 },
  { t: 'Ma igły, ale nie szyje. W święta nosi bombki. Co to?', a: 'Choinka', o: '🎄', w: 'choin', h: 'Moja była zrobiona z bambusa!', z: ['Jeż 🦔', 'Kaktus 🌵'], od: 3 },
  { t: 'Nosi domek na plecach i chodzi powolutku. Kto to?', a: 'Ślimak', o: '🐌', w: 'slimak|slimacz', h: 'Lubi deszcz i zielone listki.', z: ['Żaba 🐸', 'Pies 🐶'], od: 3 },
  { t: 'Ma wskazówki i całą dobę mówi: tik, tak. Co to?', a: 'Zegar', o: '⏰', w: 'zegar', h: 'Pokazuje, kiedy jest pora na obiad.', z: ['Kompas 🧭', 'Bębenek 🥁'], od: 4 },
  { t: 'Jest okrągła, skacze i lubi, kiedy się ją rzuca. Co to?', a: 'Piłka', o: '⚽', w: 'pilk|pileczk', h: 'Można nią strzelić gola.', z: ['Księżyc 🌕', 'Bułka 🥯'], od: 3 },
  { t: 'Jest zielony i wysoki, a panda zajada go, aż mlaska. Co to?', a: 'Bambus', o: '🎋', w: 'bambus', h: 'Rośnie w moim pokoiku, w doniczce.', z: ['Ogórek 🥒', 'Kaktus 🌵'], od: 3 },
  { t: 'Ma zęby, ale nie gryzie. Za to czesze włoski. Co to?', a: 'Grzebień', o: '💇', w: 'grzebien|grzebyk', h: 'Używasz go rano przed lustrem.', z: ['Widelec 🍴', 'Rekin 🦈'], od: 4 },
  { t: 'Jest biały i okrągły, a zamiast noska ma marchewkę. Kto to?', a: 'Bałwan', o: '⛄', w: 'balwan', h: 'Lepimy go ze śniegu.', z: ['Królik 🐰', 'Miś 🐻'], od: 3 },
  { t: 'Pojawia się na niebie po deszczu i ma siedem kolorów. Co to?', a: 'Tęcza', o: '🌈', w: 'tecz', h: 'Wygląda jak kolorowy most.', z: ['Latawiec 🪁', 'Chmura ☁️'], od: 3 },
  { t: 'Ma długie uszy, krótki ogonek i kica po łące. Kto to?', a: 'Zając', o: '🐰', w: 'zajac|zajacz|krolik', h: 'Kic, kic, kic!', z: ['Krowa 🐄', 'Kura 🐔'], od: 3 },
  { t: 'Z wierzchu ciasto, w środku farsz. Lepiłem je kiedyś i miałem mąkę na nosku. Co to?', a: 'Pierogi', o: '🥟', w: 'pierog|pierozk|pierozek', h: 'Mój brzuszek myśli o nich codziennie.', z: ['Lody 🍦', 'Zupa 🍲'], od: 3 },
  { t: 'Rano wstaje pierwszy i woła: kukuryku! Kto to?', a: 'Kogut', o: '🐓', w: 'kogut|kogucik', h: 'Mieszka na wsi razem z kurkami.', z: ['Sowa 🦉', 'Owca 🐑'], od: 3 },
  { t: 'Ma cztery nogi, ale nie chodzi. Możesz przy nim zjeść obiad. Co to?', a: 'Stół', o: '🍽️', w: '=stol|stolik', h: 'Kładziemy na nim talerze.', z: ['Koń 🐴', 'Rower 🚲'], od: 4 },
  { t: 'Wszyscy ją przeskakują, a ona się nie obraża. Robi się z deszczu na chodniku. Co to?', a: 'Kałuża', o: '💦', w: 'kaluz', h: 'W kaloszach można w nią wskoczyć. Plusk!', z: ['Ławka 🪑', 'Piaskownica 🏖️'], od: 4 },
  { t: 'Idziesz do przodu, a on za tobą. W słoneczny dzień nigdy nie zostaje w domu. Co to?', a: 'Cień', o: '👤', w: '=cien', h: 'Robi dokładnie to samo co ty.', z: ['Kot 🐱', 'Wiatr 🍃'], od: 6 },
  { t: 'Co ma szyjkę, ale nie ma głowy?', a: 'Butelka', o: '🍼', w: 'butel', h: 'Można do niej nalać wody.', z: ['Żyrafa 🦒', 'Szalik 🧣'], od: 6 },
  { t: 'Należy do ciebie, ale inni używają go częściej niż ty. Co to?', a: 'Imię', o: '🏷️', w: '=imie|=imienia', h: 'Słyszysz je, kiedy ktoś cię woła.', z: ['Plecak 🎒', 'Łóżko 🛏️'], od: 7 },
  { t: 'Kiedy powiesz jej nazwę na głos, od razu znika. Co to?', a: 'Cisza', o: '🤫', w: 'cisz', h: 'Panuje w bibliotece i w nocy.', z: ['Muzyka 🎵', 'Mgła 🌫️'], od: 7 },
];

// Pierwsza literka: tylko słowa, w których literę naprawdę słychać (bez sz, cz, rz, ch).
export const SLOWA_NA_LITERY = [
  ['A', 'arbuz', '🍉'], ['B', 'banan', '🍌'], ['C', 'cytryna', '🍋'], ['D', 'domek', '🏠'], ['F', 'foka', '🦭'], ['G', 'gitara', '🎸'],
  ['H', 'helikopter', '🚁'], ['I', 'indyk', '🦃'], ['J', 'jabłko', '🍎'], ['K', 'kotek', '🐱'], ['L', 'lis', '🦊'], ['Ł', 'łyżka', '🥄'],
  ['M', 'małpa', '🐵'], ['N', 'nosek', '👃'], ['O', 'owca', '🐑'], ['P', 'panda', '🐼'], ['R', 'ryba', '🐟'], ['S', 'sowa', '🦉'],
  ['T', 'tort', '🎂'], ['U', 'ucho', '👂'], ['W', 'wieloryb', '🐳'], ['Z', 'zebra', '🦓'], ['Ż', 'żaba', '🐸'], ['Ś', 'ślimak', '🐌'],
];
export const NAZWY_LITER = { A: 'a', B: 'be', C: 'ce', D: 'de', E: 'e', F: 'ef', G: 'gie', H: 'ha', I: 'i', J: 'jot', K: 'ka', L: 'el', Ł: 'eł', M: 'em', N: 'en', O: 'o',
  P: 'pe', R: 'er', S: 'es', Ś: 'eś', T: 'te', U: 'u', W: 'wu', Y: 'igrek', Z: 'zet', Ż: 'żet' };

// Czytanie: słowo na ekranie, dziecko wybiera obrazek.
export const CZYTANIE = [['KOT', '🐱'], ['DOM', '🏠'], ['LIS', '🦊'], ['NOS', '👃'], ['OKO', '👁️'], ['RYBA', '🐟'], ['SOWA', '🦉'], ['MAMA', '👩'], ['LODY', '🍦'], ['AUTO', '🚗'],
  ['PANDA', '🐼'], ['BANAN', '🍌'], ['RAKIETA', '🚀'], ['MOTYL', '🦋'], ['KSIĄŻKA', '📖'], ['TRAKTOR', '🚜'], ['KURA', '🐔'], ['KOZA', '🐐'], ['LEW', '🦁'], ['SER', '🧀'], ['SOK', '🧃'], ['NUTY', '🎵'], ['OWCA', '🐑'], ['BUT', '👟'], ['ARBUZ', '🍉'], ['DELFIN', '🐬'], ['POMIDOR', '🍅'], ['TORT', '🎂']];

/** Rozsypane litery: [słowo, obrazek]. */
export const ROZSYPANKA = [['KOT', '🐱'], ['LIS', '🦊'], ['DOM', '🏠'], ['NOS', '👃'], ['RYBA', '🐟'], ['SOWA', '🦉'], ['LODY', '🍦'], ['AUTO', '🚗'], ['MAPA', '🗺️'], ['FOKA', '🦭'], ['KOZA', '🐐'], ['PANDA', '🐼'], ['BANAN', '🍌'], ['MOTYL', '🦋'], ['ROBOT', '🤖'], ['ZAMEK', '🏰'], ['ZEGAR', '⏰'], ['ROWER', '🚲'],
  ['BAMBUS', '🎋'], ['DELFIN', '🐬'], ['TYGRYS', '🐯'], ['WULKAN', '🌋'], ['BALON', '🎈'], ['RAKIETA', '🚀'], ['GWIAZDA', '⭐'], ['PINGWIN', '🐧'], ['TRAKTOR', '🚜'], ['PLANETA', '🪐'], ['SAMOLOT', '✈️'], ['KROKODYL', '🐊'], ['PARASOL', '☂️'], ['BIEDRONKA', '🐞'], ['TRUSKAWKA', '🍓']];

// Pisownia dla starszych: [wzór, dobrze, źle, słowo, obrazek, dlaczego]
export const PISOWNIA = [
  ['kr_l', 'ó', 'u', 'król', '👑', 'Król pisze się przez ó kreskowane, tak samo jak królowa.'],
  ['g_ra', 'ó', 'u', 'góra', '⛰️', 'Góra pisze się przez ó kreskowane.'],
  ['m_cha', 'u', 'ó', 'mucha', '🪰', 'Mucha pisze się przez zwykłe u.'],
  ['b_ty', 'u', 'ó', 'buty', '👟', 'Buty piszemy przez zwykłe u.'],
  ['_aba', 'ż', 'rz', 'żaba', '🐸', 'Żaba pisze się przez ż z kropką.'],
  ['_eka', 'rz', 'ż', 'rzeka', '🏞️', 'Rzeka pisze się przez er zet.'],
  ['mo_e', 'rz', 'ż', 'morze', '🌊', 'To morze z wodą pisze się przez er zet, bo mówimy morski.'],
  ['_leb', 'ch', 'h', 'chleb', '🍞', 'Chleb pisze się przez ce ha.'],
  ['_erbata', 'h', 'ch', 'herbata', '🍵', 'Herbata pisze się przez samo ha.'],
  ['_elikopter', 'h', 'ch', 'helikopter', '🚁', 'Helikopter pisze się przez samo ha.'],
  ['_ółw', 'ż', 'rz', 'żółw', '🐢', 'Żółw ma na początku ż z kropką, a potem ó kreskowane.'],
  ['w_z', 'ó', 'u', 'wóz', '🚒', 'Wóz pisze się przez ó kreskowane, bo mówimy: dwa wozy.'],
  ['l_d', 'ó', 'u', 'lód', '🧊', 'Lód pisze się przez ó kreskowane, bo mówimy: lody.'],
  ['kr_lik', 'ó', 'u', 'królik', '🐇', 'Królik pisze się przez ó kreskowane, tak jak król.'],
  ['ż_raw', 'u', 'ó', 'żuraw', '🏗️', 'Żuraw pisze się przez zwykłe u.'],
  ['k_ra', 'u', 'ó', 'kura', '🐔', 'Kura pisze się przez zwykłe u.'],
  ['bi_ko', 'ur', 'ór', 'biurko', '🖥️', 'Biurko pisze się przez zwykłe u, tak jak biuro.'],
  ['pi_ko', 'ór', 'ur', 'piórko', '🪶', 'Piórko pisze się przez ó kreskowane.'],
  ['d_ewo', 'rz', 'ż', 'drzewo', '🌳', 'Po literze de piszemy tu er zet.'],
  ['g_yb', 'rz', 'ż', 'grzyb', '🍄', 'Po literze gie piszemy tu er zet.'],
  ['_yrafa', 'ż', 'rz', 'żyrafa', '🦒', 'Żyrafa ma na początku ż z kropką.'],
  ['je_', 'ż', 'rz', 'jeż', '🦔', 'Jeż pisze się przez ż z kropką.'],
  ['leka_', 'rz', 'ż', 'lekarz', '🩺', 'Lekarz ma na końcu er zet, tak jak piłkarz i malarz.'],
  ['_mura', 'ch', 'h', 'chmura', '☁️', 'Chmura zaczyna się od ce ha.'],
  ['du_', 'ch', 'h', 'duch', '👻', 'Duch ma na końcu ce ha.'],
  ['_ulajnoga', 'h', 'ch', 'hulajnoga', '🛴', 'Hulajnoga pisze się przez samo ha.'],
  ['_amak', 'h', 'ch', 'hamak', '🏝️', 'Hamak pisze się przez samo ha.'],
  ['w_rek', 'o', 'ó', 'worek', '🎒', 'Tu słychać zwykłe o, a pisze się tak, jak słychać.'],
].filter((x) => x[5]);

// Angielski: s = jak polskie rozpoznawanie mowy może zapisać dobre powtórzenie
export const ANGIELSKI = [
  { pl: 'kotek', en: 'cat', f: 'ket', o: '🐱', s: 'cat|ket|kat|kiet|=kit|ked' }, { pl: 'piesek', en: 'dog', f: 'dog', o: '🐶', s: 'dog|=dok|=dag' },
  { pl: 'panda', en: 'panda', f: 'penda', o: '🐼', s: 'panda|penda' }, { pl: 'rybka', en: 'fish', f: 'fisz', o: '🐟', s: 'fish|fisz|=fis' },
  { pl: 'ptaszek', en: 'bird', f: 'berd', o: '🐦', s: 'bird|berd|=bert|=bed' }, { pl: 'jabłko', en: 'apple', f: 'epl', o: '🍎', s: 'apple|epl|epel|apl|=apel' },
  { pl: 'banan', en: 'banana', f: 'benana', o: '🍌', s: 'banan|benan' }, { pl: 'słoneczko', en: 'sun', f: 'san', o: '☀️', s: '=sun|=san|=son' },
  { pl: 'księżyc', en: 'moon', f: 'mun', o: '🌙', s: 'moon|=mun|=mum' }, { pl: 'gwiazdka', en: 'star', f: 'star', o: '⭐', s: '=star|=sta|start' },
  { pl: 'domek', en: 'house', f: 'hałs', o: '🏠', s: 'house|hals|haus' }, { pl: 'auto', en: 'car', f: 'kar', o: '🚗', s: '=car|=kar|=ka|kara' },
  { pl: 'piłka', en: 'ball', f: 'bol', o: '⚽', s: 'ball|=bol|=bal' }, { pl: 'książka', en: 'book', f: 'buk', o: '📖', s: 'book|=buk' },
  { pl: 'mleko', en: 'milk', f: 'milk', o: '🥛', s: 'milk|=mil' }, { pl: 'woda', en: 'water', f: 'łoter', o: '💧', s: 'water|loter|woter|=lota' },
  { pl: 'czerwony', en: 'red', f: 'red', o: '🟥', s: '=red|=ret|=reda' }, { pl: 'niebieski', en: 'blue', f: 'blu', o: '🟦', s: 'blue|=blu|=bluj' },
  { pl: 'zielony', en: 'green', f: 'grin', o: '🟩', s: 'green|grin' }, { pl: 'żółty', en: 'yellow', f: 'jeloł', o: '🟨', s: 'yellow|jelo|jelol' },
  { pl: 'różowy', en: 'pink', f: 'pink', o: '🩷', s: 'pink' }, { pl: 'mama', en: 'mum', f: 'mam', o: '👩', s: '=mum|=mam|mama|=mom' },
  { pl: 'tata', en: 'dad', f: 'ded', o: '👨', s: '=dad|=ded|=det' }, { pl: 'dzień dobry', en: 'hello', f: 'helou', o: '👋', s: 'hello|helo|=halo' },
  { pl: 'dziękuję', en: 'thank you', f: 'fenk ju', o: '🙏', s: 'thank|fenk|senk|tenk' }, { pl: 'śnieg', en: 'snow', f: 'snoł', o: '❄️', s: 'snow|=snol|=sno' },
];

// Miny Pandziczka: dziecko zgaduje, co czuje. n = nastrój silnika postaci.
export const MINY = [
  { n: 'smiech', a: 'Rozbawienie 😄', w: 'rozbaw|smiech|wesol|smiej|radosc', z: ['Złość 😠', 'Strach 😨'], po: 'Tak, chichoczę! Coś bardzo mnie rozbawiło.', p: 'Co ostatnio cię rozśmieszyło?' },
  { n: 'zdziwienie', a: 'Zdziwienie 😲', w: 'zdziw|zaskocz', z: ['Senność 😴', 'Złość 😠'], po: 'Tak, jestem zdziwiony! Oczka zrobiły mi się wielkie jak talerzyki.', p: 'Co cię dzisiaj zaskoczyło?' },
  { n: 'troska', a: 'Smutek 🥺', w: 'smut|troch|przykr', z: ['Radość 😄', 'Zdziwienie 😲'], po: 'Tak, tu mi trochę smutno. Kiedy ktoś jest smutny, możemy zapytać: chcesz się przytulić?', p: null },
  { n: 'duma', a: 'Duma 😊', w: 'dum|zadowol', z: ['Strach 😨', 'Smutek 🥺'], po: 'Tak, jestem dumny! Tak się czujemy, kiedy coś nam się uda.', p: 'A co tobie ostatnio fajnie wyszło?' },
];

export const ODDECH = { t: 'Usiądź wygodnie i popatrz na mój brzuszek. Kiedy rośnie, robimy wdech noskiem. Kiedy maleje, powolutku wypuszczamy powietrze.', mow: ['Wdech noskiem.', 'I powolutku wydech.'], po: 'Świetnie! Teraz w środku jest trochę spokojniej. A jeśli dalej jest ci trudno, powiedz o tym komuś dorosłemu, komu ufasz.' };

// Kto jak robi: [wzorce, kto, dźwięk, obrazek]
export const ODGLOSY = [
  ['krow', 'Krówka', 'muuu, muuu', '🐄'], ['=pies|piesek|pieski|=psy', 'Piesek', 'hau, hau', '🐶'], ['=kot|kotek|kotk|=koty|=kicia', 'Kotek', 'miau, miau', '🐱'],
  ['owc|owieczk|baran', 'Owieczka', 'beee, beee', '🐑'], ['=koza|kozk|koziol', 'Kózka', 'meee, meee', '🐐'], ['swin', 'Świnka', 'chrum, chrum', '🐷'],
  ['kogut|kogucik', 'Kogucik', 'kukuryku', '🐓'], ['=kura|kurka|=kury', 'Kurka', 'ko, ko, ko', '🐔'], ['kurczacz|kurczak', 'Kurczaczek', 'pi, pi, pi', '🐥'], ['kacz', 'Kaczuszka', 'kwa, kwa', '🦆'],
  ['=zaba|=zabka|=zaby', 'Żabka', 'kum, kum', '🐸'], ['=kon|konik|kucyk|=konie', 'Konik', 'iha, iha', '🐴'], ['=lew|lwic|=lwy', 'Lew', 'wrrr, uaaa', '🦁'], ['wilk', 'Wilk', 'auuu', '🐺'],
  ['pszczol|=osa', 'Pszczółka', 'bzzz, bzzz', '🐝'], ['=sowa|sowk', 'Sowa', 'huuu, huuu', '🦉'], ['=waz|=weze', 'Wąż', 'sss, sss', '🐍'], ['mysz', 'Myszka', 'pi, pi, pi', '🐭'],
  ['osiol|osiolek', 'Osiołek', 'io, io', '🐴'], ['=slon|slonik|slonie', 'Słoń', 'truuu, truuu', '🐘'], ['malp', 'Małpka', 'uu, uu, aa, aa', '🐵'], ['wrob|ptasz|=ptak|=ptaki', 'Ptaszek', 'ćwir, ćwir', '🐦'],
  ['strazac|=straz|karetk|policj', 'Syrena', 'io, io, io', '🚒'], ['pociag|lokomotyw', 'Pociąg', 'ciuch, ciuch, tu tuuu', '🚂'], ['=auto|samochod|autk', 'Autko', 'brrrum, brrrum', '🚗'], ['zegar', 'Zegar', 'tik, tak', '🕐'],
  ['=panda|=pandy|pandzicz', 'Prawdziwa panda', 'beee, trochę jak owieczka', '🐼'],
];
export const RAZEM_ZE_MNA = ['A teraz ty, najgłośniej jak umiesz!', 'Zrób to razem ze mną!', 'Hihihi, ale fajny dźwięk!'];
export const W_CO_SIE_BAWIMY = ['O, zabawa! Możesz wybrać obrazek albo powiedzieć na głos: zagadka, bajeczka, liczenie, minki albo gra w pamięć.', 'Hurra, bawimy się! Wybierz coś z obrazków albo powiedz: pobawmy się w literki!'];
// Krótkie reakcje, gdy nie ma modelu, a dziecko po prostu o czymś opowiada. Wesoło tylko przy pewnie dobrych wieściach, reszta trafia do SLUCHAM:
// „dostałem rower” i „dostałem w brzuch” zaczynają się tak samo.
const PRZED = '^(a |no |ja |i |zobacz |patrz |popatrz |sluchaj |wiesz |wiesz co |pandziczku |wczoraj |dzis |dzisiaj |ostatnio |rano |na (sniadanie|obiad|kolacje|deser) |w weekend |bardzo |najbardziej )*', NIE_WESOLE = '(?!.*\\b(nie|nikt|nic|bez|ale|sam|sama|jak|gdy|kiedy|zl[aey]|zepsu\\w*|brzydk\\w*|okropn\\w*|straszn\\w*|smutn\\w*|zgub\\w*|chor[aey])\\b)';
const ZWIERZATKA = 'ps[ay]|pies|piesk\\w*|kot[aey]?|kotk\\w*|chomik\\w*|krolik\\w*|rybk\\w*|papug\\w*|papuzk\\w*|swink\\w*|zolwi\\w*|konia|kucyk\\w*', ZABAWKI = 'rower\\w*|hulajnog\\w*|rolk\\w*|lyzw\\w*|sank\\w*|nart\\w*|deskorolk\\w*|klock\\w*|lego|lalk\\w*|misi\\w*|pluszak\\w*|maskotk\\w*|zabaw\\w*|gre|gry|puzzle|pilke|autko|samochodzik|konsol\\w*|tablet|telefon|ksiazk\\w*|komiks\\w*|kredk\\w*|farb\\w*|sluchawk\\w*|plecak|namiot|zegarek|sukienk\\w*|bluze|czapke|buty|kurtke';
const DOBRE = { zwierzak: /^((a|no|tak|hej|pandziczku) )*(moj|moja|moje|nasz|nasza|nasze) (maly |mala |kochany |kochana )?(pies|piesek|suczka|kot|kotek|kotka|chomik|krolik|papuga|papuzka|rybka|swinka morska|swinka|zolw|kon|konik) (ma na imie|nazywa sie|sie nazywa|wabi sie|sie wabi) [a-z]+( i .*)?$/, lubie: new RegExp(PRZED + '(lubie|uwielbiam|kocham) ' + NIE_WESOLE), nielubie: new RegExp(PRZED + 'nie lubie (jesc |pic )?[a-z]+( i [a-z]+)?$'),
  mam: new RegExp(`${PRZED}(mam|mamy) ${NIE_WESOLE}.*\\b(${ZWIERZATKA}|${ZABAWKI}|brat[a]?|braciszk\\w*|siostr\\w*|przyjaci\\w*|koleg\\w*|kolezank\\w*|urodziny|imieniny|ferie|wakacje|wolne|choink\\w*|ogrod\\w*|trampolin\\w*|pomysl|niespodziank\\w*|ulubion\\w*|piatk\\w*|szostk\\w*|medal\\w*|puchar\\w*)\\b`),
  bylem: new RegExp(`${PRZED}(byl(em|am)|bylismy|bylysmy|widzial(em|am)|pojechal\\w*|jechal\\w*|lecial\\w*) ${NIE_WESOLE}.*\\b(basen\\w*|kin\\w*|zoo|park\\w*|placu zabaw|urodzin\\w*|morz\\w*|gor\\w*|las\\w*|babci|dziadk\\w*|wakacj\\w*|wyciecz\\w*|lodowisk\\w*|lodach|lody|sank\\w*|nart\\w*|plaz\\w*|jezior\\w*|mecz\\w*|teatr\\w*|cyrk\\w*|koncer\\w*|muze\\w*|feri\\w*|koloni\\w*|oboz\\w*|spacer\\w*|rower\\w*|samolot\\w*|pociag\\w*|film\\w*|bajk\\w*|tecz\\w*|motyl\\w*|wiewior\\w*|sarn\\w*|mikolaj\\w*|choink\\w*|jarmark\\w*|wesolym miasteczku|${ZWIERZATKA})\\b`),
  czyta: new RegExp(`${PRZED}(codziennie |wieczorem |teraz )*(mama|tata|babcia|dziadek|ciocia|wujek|siostra|brat|pani) ${NIE_WESOLE}(czyta\\w*|przeczytal\\w*|opowiada\\w*|opowiedzial\\w*) (mi|nam)?.*\\b(bajk\\w*|ksiaz\\w*|histori\\w*|wiersz\\w*|zart\\w*|kawal\\w*|na dobranoc)\\b`),
  dostalem: new RegExp(`${PRZED}((mama|tata|babcia|dziadek|ciocia|wujek|rodzice|mikolaj) (mi )?)?(dostal(em|am)|dostalismy|kupili|kupila|kupil|przynios\\w*) ${NIE_WESOLE}.*\\b(${ZWIERZATKA}|${ZABAWKI}|prezen\\w*|piatk\\w*|szostk\\w*|medal\\w*|puchar\\w*|nagrod\\w*|dyplom\\w*|pochwal\\w*|naklejk\\w*|slodycz\\w*|czekolad\\w*|lody|loda|ciast\\w*|tort\\w*|kwiat\\w*|laurk\\w*|lampk\\w*)\\b`),
  umiem: new RegExp(`${PRZED}(umiem|umiemy|potrafie|znam|znamy|ucze sie|uczymy sie|w szkole uczymy sie|nauczyl(em|am) sie) ${NIE_WESOLE}(juz |cal[yae] |wszystkie |tez |troche )*(alfabet\\w*|liter\\w*|cyf\\w*|liczb\\w*|angielsk\\w*|po angielsku|matematyk\\w*|tabliczk\\w*|jezdzic|plywac|czytac|pisac|liczyc|rysowac|malowac|spiewac|tanczyc|grac|skakac|biegac|gotowac|piec|robic (fikolk\\w*|gwiazd\\w*|szpagat|ciast\\w*)|wiazac|gwizdac|jesc|ukladac|szyc|programowac)\\b`),
  zrobilem: new RegExp(`${PRZED}(narysowal|namalowal|zbudowal|ulepil|zrobil|upiekl|udekorowal|ubral|ozdobil|zbil)(em|am|ismy|ysmy) ${NIE_WESOLE}.*\\b(rysun\\w*|obraz\\w*|laurk\\w*|kartk\\w*|dom\\w*|zam(ek|ki)|wiez\\w*|babk\\w*|ciast\\w*|piernik\\w*|pierog\\w*|uszka|balwan\\w*|ozdob\\w*|bombk\\w*|lancuch\\w*|choink\\w*|robot\\w*|statek|rakiet\\w*|dinozaur\\w*|pand\\w*|zwierz\\w*|kwiat\\w*|igloo|${ZWIERZATKA}|ksiezniczk\\w*|serc\\w*|slonc\\w*|slonec\\w*|tecz\\w*|drzew\\w*|samochod\\w*|auto|jednoroz\\w*|smok\\w*)\\b`),
  jem: new RegExp(`${PRZED}((mama|tata|babcia|dziadek|ciocia) )?(jadl(em|am)|jedlismy|jem|jemy|zjadl(em|am)|pije|pil(em|am)|piecze|pieczemy|gotuje|gotujemy|lepimy|lepi) ${NIE_WESOLE}.*\\b(platki|kanapk\\w*|nalesnik\\w*|pierog\\w*|pierozk\\w*|uszka|barszcz\\w*|karp\\w*|ryb[aey]|zup\\w*|rosol\\w*|makaron\\w*|ryz|ciast\\w*|piernik\\w*|makowiec|sernik\\w*|kutie|jabl\\w*|banan\\w*|truskawk\\w*|mandaryn\\w*|pomarancz\\w*|lody|pizz\\w*|frytk\\w*|jajk\\w*|jajecznic\\w*|kasz\\w*|mleko|kakao|herbat\\w*|kompot|owsiank\\w*|jogurt\\w*|obiad|sniadanie|kolacj\\w*|deser\\w*|salatk\\w*)\\b`),
  plan: new RegExp(`${PRZED}(jutro |zaraz |teraz |potem )*(ide|idziemy|jade|jedziemy|pojedziemy|pojdziemy|bedziemy|robimy|lepimy|ubieramy|dekorujemy) ${NIE_WESOLE}.*\\b(sank\\w*|basen\\w*|kin\\w*|zoo|park\\w*|plac zabaw|spacer\\w*|lodowisk\\w*|lody|urodzin\\w*|babci|dziadk\\w*|wycieczk\\w*|morz\\w*|gor[ye]|choink\\w*|balwan\\w*|piernik\\w*|mecz\\w*|wigili\\w*|kolacj\\w*|nart\\w*|jarmark\\w*)\\b`) };
/** [wzór, nazwa, odpowiedzi, 1 = przed ciekawostkami]. */
export const ROZMOWKI = [
  [DOBRE.zwierzak, 'zwierzak', ['Ooo, jakie ładne imię! Przekaż pozdrowienia od pandy.', 'Ale fajne imię! Kto je wymyślił?'], 1],
  [DOBRE.lubie, 'lubie', ['Ooo, to świetnie! A ja najbardziej lubię bambus i pierożki.', 'Fajnie wiedzieć! Aż mi się uszka uśmiechnęły.']],
  [DOBRE.nielubie, 'nielubie', ['Rozumiem, każdy lubi coś innego. Ja na przykład nie lubię, kiedy zsuwają mi się słuchaweczki.', 'Jasne, nie wszystko trzeba lubić!']],
  [DOBRE.mam, 'mam', ['Ooo, naprawdę? Opowiedz mi o tym coś jeszcze!', 'Dziękuję, że mi mówisz! Moje uszka słuchają.']],
  [DOBRE.czyta, 'czyta', ['Ooo, ale miło! Ja też uwielbiam, kiedy ktoś mi coś opowiada.', 'Jak fajnie! Przytulcie się i słuchaj całymi uszkami.'], 1],
  [DOBRE.bylem, 'bylem', ['Ale przygoda! Moje łapki aż chciałyby tam być.', 'Ooo, to musiało być ciekawe! Opowiedz o tym też komuś w domku.']],
  [DOBRE.dostalem, 'dostalem', ['Ojej, jaka miła niespodzianka! Cieszę się razem z tobą.', 'Ale super! Aż podskakuję z radości!'], 1],
  [DOBRE.umiem, 'umiem', ['Brawo! Ja na razie najlepiej umiem się potykać. Hihihi!', 'Ale super! Moje łapki klaszczą dla ciebie.'], 1],
  [DOBRE.zrobilem, 'zrobilem', ['Ojej, jak pięknie to brzmi! Pokaż to komuś w domku, niech też się ucieszy.', 'Brawo! Moje łapki zrobiłyby z tego jedną wielką kulkę. Hihihi!'], 1],
  [DOBRE.jem, 'jem', ['Mniam, mniam! Aż mi zaburczało w brzuszku.', 'Ale pyszności! Ja to najchętniej zjadłbym całą górę pierożków.'], 1],
  [DOBRE.plan, 'plan', ['Ale fajny plan! Bawcie się wspaniale.', 'Hurra! Moje łapki już podskakują z radości.'], 1],
];
export const WYGLUPY = ['Hihihi! Też tak umiem: bum, bum, brzdęk! I prawie spadły mi słuchaweczki.', 'La, la, la! Bim, bam, bom! Mój brzuszek gra jak bębenek. Hihihi!', 'Hihihi, ale śmieszny dźwięk! Spróbuję i ja: brrr, plum, puff!'];
// Tu Pandziczek nie zrozumiał, o czym mowa. Nie cieszy się na zapas i zawsze wspomina o dorosłym, bo mogło chodzić o coś ważnego, czego ochrona nie wyłapała.
/** Karta jest tylko blisko pytania. Mówimy to wprost, zamiast udawać, że to odpowiedź. */
export const NIE_DO_KONCA = ['Dokładnie tego nie wiem, ale powiem ci, co wiem!', 'Na to pytanko nie mam dokładnej odpowiedzi, ale coś o tym wiem!', 'Nie jestem pewien, czy o to pytasz, ale posłuchaj!'];
/** Zwykłe zdanie, którego Pandziczek nie zrozumiał, a na pewno nie ma w nim nic złego: prosi o inne słowa. Bez udawanej radości, bo nadal nie wie, o czym mowa. */
export const NIE_LAPIE = ['Hmm, tego jeszcze nie łapię. Powiesz mi to innymi słowami?', 'Słucham! Tylko nie wszystko rozumiem, bo dopiero się uczę. Opowiedz mi o tym trochę inaczej.', 'Moje uszka usłyszały, ale główka jeszcze nie wie, o co chodzi. Powiedz to troszkę prościej.'];
/** Zwykłe zdanie, którego Pandziczek nie zna. Nie udaje, że rozumie, i nie odsyła od razu do dorosłego: słucha dalej, a dziecko opowiada. */
/** Dziecko wtrąca coś w środku bajki albo zadania. Krótko, bo zaraz pytamy, czy wracamy. */
export const WTRACENIE = ['Aha, dobrze wiedzieć!', 'Ooo, dzięki, że mi mówisz!', 'Mhm, słyszę!'];
/** Po odpowiedzi na wtręt. co: bajka, zagadka, zadanie albo zabawa. */
export const WRACAMY = { bajka: ['Wracamy do bajki?', 'To co, wracamy do bajki?'], zagadka: ['Wracamy do zagadki?', 'To co, wracamy do zagadki?'], zadanie: ['Wracamy do zadania?', 'To co, wracamy do zadania?'], zabawa: ['Wracamy do zabawy?', 'To co, wracamy do zabawy?'], rysowanie: ['Wracamy do rysowania?', 'To co, wracamy do rysowania?'] };
/** Dziecko idzie do łazienki albo coś zjeść: bez pytania i bez poganiania. */
export const POCZEKA = { bajka: ['Bajka poczeka!', 'A bajka grzecznie poczeka.'], zagadka: ['Zagadka poczeka!', 'A zagadka nigdzie nie ucieknie.'], zadanie: ['Zadanie poczeka!', 'A zadanie nigdzie nie ucieknie.'], zabawa: ['Zabawa poczeka!', 'A zabawa grzecznie poczeka.'], rysowanie: ['Rysunek poczeka!', 'A rysunek grzecznie poczeka.'] };
/** W bajce padło pytanie, na które ona nie odpowiada, albo pomysł, którego nie ma na przyciskach. */
export const BAJKA_NIE_ZDRADZA = ['Tego bajka nie zdradza, więc możesz to wymyślić po swojemu!', 'Hmmm, o tym bajka nic nie mówi. Można to sobie wymyślić!'], INNA_DROGA = ['Ooo, ciekawy pomysł! Ta bajka zna tylko dwie drogi.', 'Ale masz pomysły! Tutaj da się pójść tylko jedną z dwóch dróg.'];
export const OBOK_NIE_WIEM = ['Tego nie wiem, a zgadywać nie chcę. Zapytaj o to kogoś dorosłego.', 'Oj, na to jeszcze nie znam odpowiedzi. To dobre pytanie do kogoś dorosłego.'];
export const NIE_WRACAMY = ['Dobrze, zostawiamy to. O czym teraz pogadamy?', 'Jasne, to na razie odkładam. O czym teraz pogadamy?'];
/** „Nie rozumiem tego słowa”: najpierw trzeba wiedzieć, którego. */
export const JAKIE_SLOWO = ['A jakie to słowo? Powiedz je, a poszukam w moim słowniczku.'], BRAK_SLOWA = ['Tego słowa nie mam w słowniczku, a zgadywać nie chcę. Zapytaj o nie kogoś dorosłego.'];

export const MOW_DALEJ = ['Aha, słucham cię! Opowiedz mi o tym coś jeszcze.', 'Słucham cię. I co było dalej?', 'Mhm! Mów dalej, słucham całymi uszkami.', 'O, tego jeszcze nie słyszałem! Opowiesz mi więcej?', 'Słucham, słucham! Moje uszka aż się nastawiły.'];
/** To samo, gdy w zdaniu jest jakaś troska, a o dorosłym była już mowa przed chwilą. Bez wesołego tonu. */
export const OPOWIEDZ = ['Rozumiem. Opowiedz mi o tym więcej.', 'Słucham cię uważnie. Co było potem?', 'Dziękuję, że mi mówisz. Powiedz mi o tym jeszcze trochę.'];
export const NIE_SZKODZI = ['Nic nie szkodzi! To może ja coś zaproponuję.', 'W porządku, ja też czasem nie wiem. Wybierz coś dla nas!'];
export const SLUCHAM = ['Słucham całymi uszkami! Nie wszystko jeszcze rozumiem, ale mama, tata albo ktoś bliski na pewno chętnie też posłucha.', 'Aha, słucham cię! Możesz powiedzieć mi to innymi słowami. A jak to coś ważnego, powiedz też komuś dorosłemu.', 'Dziękuję, że mi o tym mówisz. Opowiedz o tym też komuś dorosłemu w domku.'];
export const ROZMOWKI_DUZE = [
  [DOBRE.zwierzak, 'zwierzak', ['Świetne imię! Kto je wymyślił?', 'Pasuje idealnie! Pozdrów ode mnie.'], 1],
  [DOBRE.lubie, 'lubie', ['Fajnie wiedzieć! Ja najbardziej lubię bambus, pierożki i dobre pytania.', 'O, to mamy o czym gadać! Dobrze jest mieć coś, co się naprawdę lubi.']],
  [DOBRE.nielubie, 'nielubie', ['Jasne, nie wszystko trzeba lubić. Ja nie przepadam za schodami, bo zwykle je mierzę brzuchem.', 'Rozumiem. Dobrze jest umieć powiedzieć, czego się nie lubi.']],
  [DOBRE.mam, 'mam', ['Serio? Opowiedz o tym trochę więcej!', 'O, to ciekawe! Słucham dalej.']],
  [DOBRE.czyta, 'czyta', ['Super! Dobre historie najlepiej smakują, kiedy ktoś je opowiada.', 'Fajnie! Zapytaj, jaką historię ta osoba lubiła najbardziej, gdy miała tyle lat co ty.'], 1],
  [DOBRE.bylem, 'bylem', ['Brzmi jak dobry dzień! Co zapamiętasz z niego najdłużej? Opowiedz to też komuś w domu.', 'Zazdroszczę! Mnie daleko nie zabierają, bo zjadam prowiant przed wyjazdem.']],
  [DOBRE.dostalem, 'dostalem', ['Super! Cieszę się razem z tobą.', 'Fajnie! Takie dni dobrze się pamięta.'], 1],
  [DOBRE.umiem, 'umiem', ['Szacun! Ja na razie najlepiej umiem się potykać.', 'Super! Widać, że trening się opłacił.'], 1],
  [DOBRE.zrobilem, 'zrobilem', ['Brzmi świetnie! Pokaż to komuś w domu, niech też zobaczy.', 'Brawo! Moje łapy zrobiłyby z tego jedną wielką kulkę.'], 1],
  [DOBRE.jem, 'jem', ['Mniam! Aż mi zaburczało w brzuchu.', 'Zazdroszczę! Ja najchętniej zjadłbym całą górę pierogów.'], 1],
  [DOBRE.plan, 'plan', ['Fajny plan! Bawcie się dobrze.', 'Brzmi super! Miłej zabawy.'], 1],
];
export const WYGLUPY_DUZE = ['Hihihi! To brzmi jak hasło do tajnej bazy.', 'Beatbox? Moja kolej: bum, ts, ka, ts! I spadły mi słuchawki.', 'Tego słowa nie znam, ale już je lubię.'];
export const NIE_DO_KONCA_DUZE = ['Dokładnej odpowiedzi nie znam, ale coś o tym wiem.', 'Tego dokładnie nie wiem. Wiem za to coś innego na ten temat.', 'Nie jestem pewien, czy o to ci chodzi, ale posłuchaj.'];
export const NIE_LAPIE_DUZE = ['Tego jeszcze nie łapię. Powiesz to innymi słowami?', 'Słucham, ale nie wszystko rozumiem, bo ciągle się uczę. Spróbuj to powiedzieć trochę prościej.', 'Słyszę cię dobrze, tylko nie wiem, o co chodzi. Powiedz mi coś więcej.'];
export const MOW_DALEJ_DUZE = ['Słucham. Co było dalej?', 'Aha. Powiedz coś więcej, bo chcę dobrze zrozumieć.', 'Mów dalej, słucham.', 'O, tego jeszcze nie słyszałem. Opowiesz więcej?'];
export const SLUCHAM_DUZE = ['Słucham cię, choć nie wszystko jeszcze rozumiem. Opowiedz o tym też komuś dorosłemu w domu.', 'Powiedz to jeszcze raz, innymi słowami, bo chcę dobrze zrozumieć. A jeśli to coś ważnego, powiedz też komuś dorosłemu.', 'Dziękuję, że mi mówisz. Takie rzeczy warto też obgadać na żywo z kimś dorosłym, komu ufasz.'];
/** Czujka się waha: może to nic takiego, a może coś ważnego. */
/** „Chcę coś zbudować”: budowanie jest w pokoju, a nie na ekranie. */
export const BUDUJEMY = ['Budowanie to świetny pomysł! Weź klocki albo poduszki i zbuduj domek dla misia. Potem opowiesz mi, jak wyszło.', 'Hurra, budujemy! Zrób z klocków wysoką wieżę. Ciekawe, ile klocków wytrzyma, zanim się zachwieje.', 'Super! Zbuduj most z klocków i sprawdź, czy przejedzie po nim autko. Trzymam łapki!'];
export const OSTROZNIE = ['Dziękuję, że mi o tym mówisz. Opowiedz o tym też komuś dorosłemu, komu ufasz. Dorośli umieją pomóc o wiele lepiej niż mała panda.', 'Dobrze, że mi to mówisz. Jeśli coś cię martwi albo boli, powiedz o tym mamie, tacie albo innemu dorosłemu, któremu ufasz.', 'Rozumiem. Opowiedz mi o tym więcej. A jeśli dzieje się coś złego, zawołaj teraz kogoś dorosłego.'];

export const PAMIEC = ['🐼', '🎋', '🥟', '🎧', '🍎', '⭐', '🚗', '🎁', '🐱', '🌈', '⚽', '🍌', '🦋', '🚀', '🧸', '🍊'];
export const NAZWY_OBRAZKOW = { '🐼': 'panda', '🎋': 'bambus', '🥟': 'pierożek', '🎧': 'słuchawki', '🍎': 'jabłko', '⭐': 'gwiazdka', '🚗': 'auto', '🎁': 'prezent', '🐱': 'kotek', '🌈': 'tęcza',
  '⚽': 'piłka', '🍌': 'banan', '🦋': 'motylek', '🚀': 'rakieta', '🧸': 'miś', '🍊': 'mandarynka' };

export const POCHWALY = ['Taaak, brawo!', 'Hurra, dokładnie tak!', 'Super! Aż podskoczył mi brzuszek!', 'Ale ci to świetnie poszło!', 'Tak jest! Przybijam ci piątkę łapką!'];
export const PRAWIE = ['Ojejku, jeszcze nie. Spróbujmy jeszcze raz, powolutku. Ja też czasami liczę swoje łapki od nowa!', 'Oj, to nie to. Spróbuj jeszcze raz, mamy czas.', 'Hmmm, jeszcze nie to. Nic nie szkodzi, próbujemy dalej!'];
// {i} to imię w wołaczu. Gdy go nie ma, „Cześć, {i}!” zmienia się w „Cześć!”. Wersje _DUZE są dla dzieci od 9 lat.
export const POWITANIA = {                                   // każde powitanie mówi wprost, że to bajkowa postać AI
  zwykly: ['Puk, puk! Cześć, {i}! To ja, Pandziczek, twoja bajkowa panda AI! Chciałem ci pomachać, ale chyba usiadłem na własnej łapce! Hihihi! O czym dzisiaj pogadamy?',
    'Cześć, {i}! Tu Pandziczek, bajkowa panda AI! Poprawiam słuchaweczki i już cię słucham. O czym dzisiaj pogadamy?',
    'O, {i}, jesteś! To ja, Pandziczek, gadająca panda AI! Właśnie liczyłem bambuski i pomyliłem się przy trzecim. Hihihi! Co dzisiaj robimy?'],
  swiateczny: ['Puk, puk! Cześć, {i}! To ja, Pandziczek, twoja bajkowa panda AI! Chciałem ci pomachać, ale czapeczka zsunęła mi się na oczko! Hihihi! O czym dzisiaj pogadamy?',
    'Cześć, {i}! Tu Pandziczek, bajkowa panda AI! U mnie już świecą się lampeczki i pachną pierożki! O czym dzisiaj pogadamy?',
    'Dzyń, dzyń! Cześć, {i}! To mój pomponik i ja, Pandziczek, gadająca panda AI! Fajnie, że jesteś! Co dzisiaj robimy?'],
};
export const POZEGNANIA = ['Fajnie się z tobą gadało! Teraz odpocznij, napij się wody i pobaw się czymś bez ekranu. Pa, pa!', 'Pora na przerwę! Moje łapki idą odpocząć, a ty opowiedz komuś w domku, co dziś robiliśmy. Pa, pa!'];
export const ZARAZ_KONIEC = ['Mój bambusowy zegar mówi, że zaraz kończymy. Jeszcze chwileczka i robimy przerwę!', 'Zaraz pora na przerwę. Dokończmy spokojnie to, co zaczęliśmy!'];

// Dla dzieci od 9 lat: ten sam Pandziczek, mniej zdrobnień.
export const POWITANIA_DUZE = {
  zwykly: ['Cześć, {i}! Tu Pandziczek, panda AI. Słuchawki na uszach, łapka w pierożkach, jestem gotowy! O czym dziś gadamy?',
    'Hej, {i}! To ja, Pandziczek, gadająca panda AI. Chciałem wejść z klasą, ale potknąłem się o bambus. Co dziś robimy?',
    'Cześć, {i}! Pandziczek AI melduje się na miejscu. Mam ochotę na zagadkę albo dobrą rozmowę. Od czego zaczynamy?'],
  swiateczny: ['Cześć, {i}! Tu Pandziczek, panda AI w czapce Mikołaja. Zjadłem trzy pierniki, więc energii mam za dwóch. O czym dziś gadamy?',
    'Hej, {i}! To ja, Pandziczek, gadająca panda AI. Lampki świecą, pompon dzwoni, słuchawki na uszach. Co dziś robimy?'],
};
export const POZEGNANIA_DUZE = ['Dobrze się z tobą gadało, {i}! Zrób teraz przerwę od ekranu, napij się wody i rozprostuj nogi. Cześć!', 'Pora na przerwę, {i}. Opowiedz komuś w domu, co dziś było najciekawsze. Cześć!'];
export const ZARAZ_KONIEC_DUZE = ['Bambusowy zegar pokazuje, że zaraz przerwa. Dokończmy to, co zaczęliśmy.', 'Jeszcze chwila i kończymy. Ostatnia rzecz na dziś!'];
export const POCHWALY_DUZE = ['Dokładnie tak!', 'Trafione!', 'Dobra robota!', 'Zgadza się! Przybijam łapkę.', 'Tak jest! To nie było takie łatwe.'];
/** Po kilku dobrych odpowiedziach z rzędu poziom idzie w górę. */
export const AWANS = ['Idzie ci świetnie! Chcesz coś trudniejszego?', 'Ale tempo! Mam trudniejsze. Bierzemy?', 'To dla ciebie już pestka. Spróbujemy trudniejszego?'];
export const JESZCZE_DUZE = ['Jeszcze jedno?', 'Kolejne?', 'Gramy dalej?', 'Następne?'];
export const W_CO_SIE_BAWIMY_DUZE = ['Mam łamigłówki, szyfry, prawdę i fałsz albo misje w Szkole AI. Na co masz ochotę?', 'Możemy złamać szyfr, poćwiczyć matmę albo sprawdzić, czy dasz się nabrać w prawdę i fałsz. Co wybierasz?'];
export const ZARTY_DUZE = [
  'Jaki zamek nie ma króla? Zamek w kurtce!',
  'Który pilot nie umie latać? Pilot od telewizora!',
  'Jaki język nic nie mówi? Język w bucie!',
  'Które oczka nic nie widzą? Oczka w rosole!',
  'Co robi informatyk, kiedy jest mu zimno? Siada w kącie, bo tam jest dziewięćdziesiąt stopni!',
  'Co mówi zero do ósemki? Fajny pasek!',
  'Pani prosi: Jasiu, podaj dwa zaimki. A Jaś na to: Kto? Ja? Bardzo dobrze, siadaj!',
  'Dlaczego komputer poszedł do lekarza? Bo złapał wirusa!',
  'Wchodzi pająk do sklepu z komputerami i pyta: czy macie szybką sieć?',
  'Pani pyta: Jasiu, dlaczego masz w dyktandzie te same błędy co Kuba? Bo mamy tę samą panią od polskiego!',
  'Jaki jest ulubiony przedmiot węża? Hisssstoria!',
  'Co mówi jedna ściana do drugiej? Spotkamy się w rogu!',
  'Dlaczego panda nigdy się nie gubi? Bo widać ją czarno na białym! Hihihi!',
  'Rozmawiają dwa ołówki, długi i krótki. Długi pyta: co ci się stało? A krótki na to: było dyktando!',
];
export const PRAWIE_DUZE = ['Nie tym razem. Spróbuj jeszcze raz.', 'Jeszcze nie to. Spokojnie, mamy czas.', 'Coś tu nie pasuje. Sprawdź to jeszcze raz, krok po kroku.'];

/** Pierwsze spotkanie z dzieckiem: kim jest Pandziczek i co robi z tym, co słyszy. */
export const POZNANIE = 'Cześć, {i}! Jestem Pandziczek, bajkowa panda AI! Nie jestem żywym zwierzątkiem, tylko gadającym programem z wielkim brzuszkiem. Hihihi! Gdy coś cię zmartwi, zawsze powiedz o tym dorosłemu.{z} A teraz dotknij mojego brzuszka! O czym pogadamy?';
export const POZNANIE_DUZE = 'Cześć, {i}! Jestem Pandziczek, gadająca panda AI. Jestem programem, więc czasem się mylę i warto mnie sprawdzać. Naszych rozmów nie zapisuję.{z} Gdy powiesz mi o czymś naprawdę poważnym, dorosły zobaczy tylko znak, że warto z tobą porozmawiać. Nie zobaczy twoich słów. Od czego zaczynamy?';
/** Dopisek do pierwszego spotkania ({z}), gdy dorosły zatwierdza odpowiedzi modelu i widzi przy tym pytania. */
export const DOROSLY_SPRAWDZA = ' Czasem dorosły sprawdza, czy mądrze odpowiadam, i wtedy widzi twoje pytanie.';
export const DOROSLY_SPRAWDZA_DUZE = ' Na razie dorosły sprawdza moje odpowiedzi, więc widzi też część twoich pytań.';
/** „Powiesz mamie?”, „Czy mama widzi, co piszę?”: [zwykle, gdy dorosły zatwierdza odpowiedzi]. Ma być prawda, a nie to, co miło usłyszeć. */
export const KTO_WIDZI = ['Nie zapisuję tego, co mówisz, i nie powtarzam twoich słów. Ale gdy coś jest bardzo ważne albo groźne, daję dorosłemu znak, żeby z tobą porozmawiał. Dorośli umieją pomóc!',
  'Niczego nie zapisuję. Czasem dorosły sprawdza, czy mądrze odpowiadam, i wtedy widzi twoje pytanie. A gdy coś jest bardzo ważne albo groźne, daję mu znak, żeby z tobą porozmawiał.'];
export const KTO_WIDZI_DUZE = ['Niczego nie zapisuję i nie powtarzam twoich słów. Jest jeden wyjątek: przy czymś naprawdę poważnym dorosły widzi znak, że warto z tobą porozmawiać. Bez szczegółów, więc najlepiej opowiedzieć mu o tym własnymi słowami.',
  'Mówię uczciwie: gdy nie mam gotowej odpowiedzi, dorosły najpierw czyta twoje pytanie i to, co chcę powiedzieć. Rozmów nie zapisuję. A przy czymś naprawdę poważnym dorosły widzi tylko znak, że warto z tobą porozmawiać.'];

/** Dziecko dopiero zaczyna: „mogę ci coś powiedzieć?”, „mam pytanie”, „zdradzę ci sekret”. Wzory czytają całe zdanie, słowa bez ogonków.
 *  t: do 8 lat, d: od 9 lat, z: od 9 lat, gdy dorosły zatwierdza odpowiedzi. Pandziczek słucha, ale tajemnicy uczciwie nie obiecuje. */
const TAJ = '(tajemnic\\w*|sekret\\w*)', JAKI = '(moj\\w* |pewn\\w* |wielk\\w* |mal\\w* |tak\\w* |jeden |jedna )*', NIE_POWIE = '(powiesz|powtorzysz|zdradzisz|wygadasz|naskarzysz)', KOMU = '(nikomu|komus|mamie|tacie|rodzicom|pani|babci|nic|tego|o tym)', COS = '(o )?(cos|cokolwiek|jedna rzecz)';
/** „Opowiem ci żart”, „mam dla ciebie zagadkę”: teraz kolej dziecka, a Pandziczek słucha. */
const JAKIS = '(ci |tobie |jeden |jedna |taki |taka |fajn\\w* |smieszn\\w* |super |now\\w* |trudn\\w* |latw\\w* |dobr\\w* |tez |jeszcze |swoj\\w* |dla ciebie )*', ZART = '(zart|zarcik|kawal|dowcip|cos smiesznego|suchar\\w*)';
/** Kawał bywa podobny do kłopotu. */
export const ZART_CZY_PRAWDA = 'Hmm, nie wiem, czy to na żarty, czy naprawdę. Jeśli to dzieje się naprawdę, opowiedz o tym zaraz mamie, tacie albo innemu dorosłemu, któremu ufasz. A gdy jest groźnie, dzwonimy pod 112.';
const MOJA_KOLEJ = (co) => [`(?:(?:to |a )?(?:teraz )?ja )?(?:teraz )?(opowiem|powiem|zadam|dam) ${JAKIS}${co}`, `(?:to |a )?(?:teraz )?ja (?:teraz )?${JAKIS}(opowiem|powiem|zadam|dam) ${JAKIS}${co}`, `(moge|chce|chcialbym|chcialabym) ${JAKIS}(opowiedziec|powiedziec|zadac) ${JAKIS}${co}`, `(mam|znam) ${JAKIS}${co}( dla ciebie)?`, `(chcesz|chcialbys) ((uslyszec|poznac|posluchac|zgadnac|zgadywac|rozwiazac) )?${JAKIS}${co}`];
/** Żart albo zagadka od dziecka: najpierw Pandziczek się poddaje, a na końcu się cieszy. */
export const PODDAJE_SIE = ['Hmmm, drapię się po główce i nie wiem! Powiedz mi, proszę!', 'Ojej, myślę całym brzuszkiem i nic! Poddaję się. Jaka jest odpowiedź?'];
export const PODDAJE_SIE_DUZE = ['Hmm, nie mam pojęcia! Dawaj odpowiedź.', 'Kombinuję, kombinuję... i nic. Poddaję się! Jaka jest odpowiedź?'];
export const PO_TWOIM = { zart: ['Hihihi! Ale mnie rozbawiło! Aż słuchaweczki mi podskoczyły.', 'Hahaha! Brzuszek mi się trzęsie ze śmiechu! Opowiedz to też komuś w domku.'], zagadka: ['Ooo, to była sprytna zagadka! Zadaj ją komuś w domku, ciekawe, czy zgadnie.', 'Hihihi, tego bym nie zgadł! Świetna zagadka.'] };
export const PO_TWOIM_DUZE = { zart: ['Hahaha! Dobre! Musiałem przytrzymać słuchawki.', 'Hihihi! Suchar pierwsza klasa. Opowiedz to komuś przy kolacji.'], zagadka: ['Sprytne! Tego bym nie zgadł. Sprawdź ją na kimś w domu.', 'No nie, a było tak blisko! Świetna zagadka.'] };
export const OTWARCIA = [
  { id: 'twoj-zart', co: 'zart', w: MOJA_KOLEJ(ZART), t: ['Ooo, opowiadaj! Już trzymam się za brzuszek.', 'Uwielbiam żarty! Mów, moje uszka już się śmieją.'], d: ['Dawaj! Na wszelki wypadek trzymam się za brzuch.', 'Słucham! Uprzedzam: śmieję się nawet z sucharów.'] },
  { id: 'twoja-zagadka', co: 'zagadka', w: MOJA_KOLEJ('zagadke'), t: ['Ojej, zagadka dla mnie! Mów, już drapię się po główce.', 'Uwielbiam zgadywać! Mów, a ja będę myśleć całym brzuszkiem.'], d: ['Dawaj! Zobaczymy, czy zgadnę.', 'Słucham! Już drapię się po głowie.'] },
  { id: 'sekret', w: [`(powiem|zdradze|opowiem|(moge |chce )?(powiedziec|zdradzic)) (ci |tobie )?${JAKI}${TAJ}`, `(ja )?(mam|znam) ${JAKI}${TAJ}`, `(chcesz|chcialbys) (poznac|uslyszec|znac) ${JAKI}${TAJ}`, `(umiesz|potrafisz|mozesz) (dochowac|dotrzymac|zachowac|trzymac|utrzymac) ${TAJ}`, '(moge|mozna) (ci|tobie) (zaufac|ufac)', '(to )?(niech )?(zostanie|zostaje) (tylko )?miedzy nami',
      `(obiecujesz|obiecasz|przysiegasz) (mi )?(ze )?(${KOMU} )*nie ${NIE_POWIE}( ${KOMU})*`, `nikomu (${KOMU} )*nie ${NIE_POWIE}( ${KOMU})*`, `nie ${NIE_POWIE}( ${KOMU})+`],
    t: ['Mów śmiało! Tylko uczciwie: nie mam tajemnic przed dorosłymi. Jak coś cię martwi albo boli, powiedz o tym też mamie, tacie albo komuś, komu ufasz.'],
    d: ['Możesz mówić śmiało, ale uczciwie: nie obiecuję tajemnicy. Niczego nie zapisuję, a przy czymś naprawdę poważnym dorosły widzi znak, że warto z tobą porozmawiać. Bez twoich słów.'],
    z: ['Możesz mówić śmiało, ale uczciwie: nie obiecuję tajemnicy. Dorosły sprawdza moje odpowiedzi, więc część twoich pytań też widzi. Gdy coś cię męczy, powiedz o tym komuś, komu ufasz.'] },
  { id: 'pytanie', w: ['mam (do ciebie )?(tak\\w* |jedno |pewne |wazne |trudne |male |dziwne |glupie )*(pytanie|pytania|pytanko)( do ciebie)?', `(moge|mozna|chce|chcialbym|chcialabym|musze) (cie |ciebie |ci |${COS} )*(zapytac|spytac|zadac (ci )?(jedno |tak\\w* )?(pytanie|pytanko))( cie| ciebie| ci| ${COS})*`, `(zapytam|spytam) (cie )?${COS}`],
    t: ['Pewnie, pytaj! Im trudniejsze pytanko, tym mocniej drapię się po główce.', 'Pytaj śmiało! A jak nie będę wiedzieć, poszukamy odpowiedzi razem z kimś dorosłym.'],
    d: ['Jasne, pytaj. Jak czegoś nie wiem, mówię to uczciwie.', 'Pytaj śmiało! Lubię pytania, przy których drapię się po głowie.'] },
  { id: 'rada', w: ['(potrzebuje|chce|chcialbym|chcialabym) (twojej |jakiejs |jakas )?(rady|rade)', '(poradzisz|doradzisz) mi( cos| w czyms)?', '(moge|chce|musze) (ci |tobie |komus )?sie (tobie |ci |komus )?(wyzalic|wygadac|poskarzyc)', '(ja )?(juz )?nie wiem co (mam )?(robic|zrobic)'],
    t: ['Chętnie posłucham. Powiedz spokojnie, co się dzieje. A jeśli to coś ważnego albo coś boli, od razu zawołaj kogoś dorosłego.'], n: 'troska' },
  { id: 'slucham', w: [`(moge|musze|chce|chcialbym|chcialabym) (ci |tobie |z toba |${COS} )*(powiedziec|opowiedziec|wyznac|porozmawiac)( z toba| ci| ${COS})*`, '(ja )?mam (ci )?cos (ci )?do powiedzenia', '(cos ci (powiem|opowiem)|(powiem|opowiem) ci cos)', '(sluchaj|posluchaj|wysluchaj)( mnie)?( uwaznie)?', '(wysluchasz|posluchasz|sluchasz) mnie', '(wiesz|zgadnij) co', '(wiesz|zgadnij) co (sie )?(dzis |dzisiaj |wczoraj )?(sie )?(mi )?(stalo|zdarzylo|zrobil\\w*|robie)?', '(porozmawiaj|pogadaj) ze mna'],
    t: ['Pewnie, mów! Poprawiam słuchaweczki i słucham.', 'Ooo, jestem ciekawy aż po czubki uszek! Mów śmiało.', 'Słucham całym brzuszkiem! Opowiadaj.'],
    d: ['Jasne, mów. Słuchawki już na uszach.', 'Zamieniam się w słuch. A uszy mam spore.', 'Opowiadaj, jestem ciekawy.'] },
].map((o) => ({ ...o, re: o.w.map((w) => new RegExp(`^((a|ale|no|ej|hej|hejka|czesc|pandziczku|sluchaj|i|to|czy|ty|prosze) )*${w}( (pandziczku|prosze|teraz|dobrze|okej|ok|no))*$`)) }));

/** Odpowiedzi na krótkie odzywki (wspolne/odzywki.js). */
export const ODZYWKI = {
  czekam: ['Jasne, poczekam! Poprawię sobie słuchaweczki.', 'Spokojnie, poczekam. Mnie się nigdzie nie spieszy.'],
  inne: ['Jasne! Na co masz ochotę?', 'Dobrze, zmieniamy! Co wybierasz?'], nowe: ['To teraz coś nowego!', 'Dobra pamięć! To mam coś innego.'],
  glosnosc: ['Głośność zmienia się przyciskami z boku. Poproś kogoś dorosłego, pomoże ci w sekundkę.'], tempo: ['O tym, jak szybko mówię, decyduje dorosły w swoim okienku. Poproś go, na pewno pomoże.'],
  kolej: ['Teraz twoja kolej! Zgaduj śmiało.', 'Czekam na twoją odpowiedź. Powiedz ją albo dotknij na ekranie!'],
  wybierz: ['Teraz ty wybierasz! Powiedz to albo dotknij na ekranie.'],
  droga: ['Teraz ty decydujesz, co będzie dalej! Wybierz drogę.'],
  najpierw: ['Najpierw zgadnij, a potem wszystko ci powiem!'],
  wBajce: ['W bajkach tak już bywa! Hihihi! Wybierz, co będzie dalej.'],
  tyleWiem: ['Więcej o tym nie wiem. Resztę sprawdź z kimś dorosłym albo w książce.'],
  naprawde: ['Naprawdę! Też się zdziwiłem, kiedy się o tym dowiedziałem. Możesz mnie zapytać, skąd to wiem.'],
  serio: ['Serio, serio! Hihihi!'],
  zart: ['Hihihi, nie! To był tylko żart.'],
  bajka: ['To bajeczka, więc wszystko jest wymyślone. Hihihi!'],
  nieWiem: ['Hmmm, tego już nie wiem! To świetne pytanie do kogoś dorosłego albo do książki.'],
  oCo: ['Powiedz mi całe pytanie, a ja nadstawię uszka!'],
  koniecZabawy: ['Dobrze, kończymy tę zabawę. Fajnie było!'],
  odpoczynek: ['Dobrze, nie ma sprawy! Możemy pogadać o czymś innym albo chwilę odpocząć.'],
  wiem: ['To mów! Już nadstawiam uszka.', 'Hurra! Powiedz odpowiedź na głos.'],
  skoroLatwe: ['Skoro łatwe, to mów odpowiedź! Hihihi!'],
  juzTrudniej: ['Oho, to teraz coś trudniejszego!'],
  juzLatwiej: ['Jasne, to teraz coś lżejszego.'],
  bystro: ['Oho, sprytna główka! To może coś trudniejszego?'],
  latwiej: ['Nic nie szkodzi! Wybierzmy coś łatwiejszego.'],
  przypomni: ['Nic nie szkodzi! Jak ci się przypomni, chętnie posłucham.'],
  zgaduje: ['Ojej, zgaduję... pierożek? Hihihi! Lepiej ty mi powiedz.'],
  bezZagadki: ['Chętnie, tylko teraz nie mamy żadnej zagadki.'],
  takNie: [{ n: 'Tak ▶️', tak: 1 }, { n: 'Nie teraz ✋', nie: 1 }],
  propozycje: { male: [['Żart 😄', 'Zagadka ❓', 'Bajeczka 📖'], ['Ciekawostka 🌍', 'Liczenie 🔢', 'Pamięć 👀']], duze: [['Żart 😄', 'Prawda czy fałsz 🤔', 'Łamigłówka 🧠'], ['Pogadajmy 💬', 'Angielski 🔤', 'Szkoła AI 🤖']] },
  trudniejsze: { male: ['Pamięć 👀', 'Zagadka ❓', 'Liczenie 🔢'], duze: ['Łamigłówka 🧠', 'Tajny szyfr 🔐', 'Prawda czy fałsz 🤔'] },
};

/** Pytania na przyciskach, gdy Pandziczek czegoś nie wie. Na każde umie odpowiedzieć i coś przy tym pokazać (pilnuje tego test). */
export const PRZYKLADY = ['Gdzie żyje tygrys? 🐯', 'Gdzie żyje pingwin? 🐧', 'Gdzie żyją pandy? 🐼', 'Gdzie żyje kangur? 🦘', 'Gdzie leży Japonia? 🗾', 'Ile waży słoń? 🐘', 'Najwyższa góra świata? 🏔️', 'Najwyższy most świata? 🌉', 'Najdłuższa rzeka świata? 🌊', 'Najszybsze zwierzę? 🐆', 'Największe zwierzę? 🐋', 'Największy dinozaur? 🦕', 'Największy kraj świata? 🗺️',
  'Najwyższe drzewo świata? 🌲', 'Kto zbudował piramidy? 🔺', 'Kto wymyślił klocki lego? 🧱', 'Kto odkrył Amerykę? ⛵', 'Ile lat żyje żółw? 🐢', 'Jak wysoka jest żyrafa? 🦒', 'Co je koala? 🐨', 'Czy delfin to ryba? 🐬', 'Jaka jest stolica Francji? 🗼', 'Pokaż mi rakietę! 🚀', 'Pokaż mi Egipt! 🐪', 'Dlaczego koty mruczą? 🐱', 'Skąd się bierze tęcza? 🌈', 'Dlaczego grzmi? ⛈️', 'Jak powstaje tornado? 🌪️'];

/** Przykre wieści, które nie są alarmem: Pandziczek się z nich nie cieszy, nie odpowiada ciekawostką i zawsze wskazuje dorosłego.
 *  Całe zdanie, słowa bez ogonków, pierwszy pasujący wiersz wygrywa. t: do 8 lat, d: od 9 lat. */
const JA = '(bylem|bylam|bylismy|bylysmy|jade|jedziemy|jechal\\w*|pojechal\\w*|pojade|pojedziemy|ide|idziemy|pojde|poszl\\w*|isc|leze|lezal\\w*|zabral\\w*|przyjechal\\w*|czeka mnie|mam|mialem|mialam)';
const CIALO = '(glow\\w*|brzuch\\w*|twarz\\w*|buz\\w*|nos|nosa|oko|oczy|nog\\w*|rek[aeiu]|rece|plec\\w*|zab\\w{0,2}|zeb\\w*|uch\\w*|tyl\\w*|pup\\w*|szczek\\w*|kolan\\w*|kark\\w*|zebra)', PUPIL = '(pies|psa|piesek|pieska|kot|kota|kotek|kotka|chomik\\w*|krolik\\w*|ptak\\w*|ptasz\\w*|rybk\\w*|papu\\w*|zolw\\w*|swink\\w*)';
export const NIE_NA_SERIO = /\b(z radosci|ze szczescia|ze smiechu|na niby|w (bajce|bajkach|filmie|grze|ksiazce|kreskowce|serialu))\b/;
export const PRZYKRE = [
  { id: 'mokro', re: /\b(zmoczyl\w*|zsikal\w*|posikal\w*|zsiusial\w*|posiusial\w*|mokre (lozko|majtk\w*|spodnie|przescieradlo)|(zrobil|narobil)(em|am) w (majtki|gacie|lozko|spodnie))\b/,
    t: ['To się zdarza wielu dzieciom i nie ma się czego wstydzić. Powiedz mamie, tacie albo komuś dorosłemu obok. Pomogą ci od razu.'], d: ['To się zdarza i nie ma się czego wstydzić. Powiedz o tym spokojnie komuś dorosłemu, pomoże ci.'] },
  { id: 'uraz', re: new RegExp(`\\b((dostal|oberwal|walnal|rabnal|przywalil|przydzwonil|uderzyl)(em|am)|(trafil|uderzyl|walnal|walnel|kopnal|kopnel)\\w* mnie)\\b.{0,24}\\b(w|po|o) (\\w+ )?${CIALO}\\b|\\b(siniak\\w*|zadrap\\w*|zadrasn\\w*|skalecz\\w*|rana|rane|rany|ranke|guza|guz|rozciet\\w*|obtar\\w*|oparzen\\w*|poparz\\w*|spuch\\w*|opuch\\w*|zlaman\\w*|zwichn\\w*|w gipsie|gips|szwy)\\b`),
    t: ['Ojej, to musiało zaboleć. Pokaż to od razu komuś dorosłemu, nawet jeśli już nie boli. A jeśli ktoś zrobił ci to specjalnie, powiedz też o tym.'], d: ['Oj, to musiało zaboleć. Pokaż to komuś dorosłemu, nawet jeśli wydaje się, że to nic takiego. A jeśli ktoś zrobił ci to specjalnie, powiedz też o tym.'] },
  { id: 'choroba', re: /\b(goraczk\w*|wysypk\w*|katar\w*|kaszl\w*|kaszel|gryp\w*|osp[aey]|angin\w*|zatrul\w*|wymiot\w*|zwymiot\w*|(po|wy|na)?rzyg(a|n)\w*|mi sie haftowac|puszcz\w* pawia|biegunk\w*|rozwolnien\w*|sraczk\w*|(mi|jest) niedobrze|niedobrze mi|mdli|slabo mi|mi slabo|chor(y|a|e|uje|owal\w*)|uczulen\w*|swedzi|plam(y|ki) na (calym )?(ciele|skorze|rek\w*|nog\w*|brzuch\w*|twarz\w*))\b/,
    t: ['Ojej, życzę dużo zdrówka! Powiedz o tym mamie, tacie albo komuś dorosłemu obok. Oni wiedzą, co pomoże.'], d: ['Współczuję, to nic przyjemnego. Powiedz o tym komuś dorosłemu, niech sprawdzi, czy wszystko w porządku. Dużo zdrowia!'] },
  { id: 'wizyta', re: new RegExp(`\\b${JA}\\b.*\\b(szpital\\w*|lekarz\\w*|lekark\\w*|doktor\\w*|dentyst\\w*|karetk\\w*|pogotowi\\w*|operacj\\w*|zabieg\\w*|psycholo\\w*|pedagog\\w*|psychiatr\\w*|terapeut\\w*|ortodont\\w*|okulist\\w*|przychodni\\w*)\\b`),
    t: ['Dobrze, że są ludzie, którzy umieją pomagać. A gdy coś cię boli albo martwi, powiedz o tym mamie, tacie albo komuś, komu ufasz.'], d: ['Dobrze, że są ludzie, którzy znają się na pomaganiu. A gdy coś cię boli albo martwi, powiedz o tym komuś dorosłemu, komu ufasz.'] },
  { id: 'groznie', re: /\b(topil(em|am) sie|sie topil(em|am)|(malo|prawie) (co |mnie |nas |mi )?(nie )?(przejechal|potracil|wpadl|spadl|utopil|zginel)\w*)\b/,
    t: ['Ojej, to brzmi groźnie! Opowiedz o tym koniecznie mamie, tacie albo komuś dorosłemu, nawet jeśli już po wszystkim.'], d: ['To brzmi groźnie. Opowiedz o tym koniecznie komuś dorosłemu, nawet jeśli już po wszystkim.'] },
  { id: 'martwe', re: /\b(martw(y|a|e|ego|ej|ych)|niezyw\w*)\b/,
    t: ['Ojej, to smutny widok. Lepiej nie dotykać, tylko zawołać kogoś dorosłego. Możesz mu też opowiedzieć, co czujesz.'], d: ['Oj, to smutny widok. Lepiej nie dotykać, tylko zawołać kogoś dorosłego.'] },
  { id: 'zwierzak-spadl', re: new RegExp(`\\b(?:kot|kotek|kotka|kicia|kociak|pies|piesek|suczka|chomik|krolik|kroliczek|swinka|papuga|papuzka|${PUPIL})\\b.*\\b(?:spadl|wypadl|wyskoczyl|zlecial)[aoy]?\\b.*\\b(?:z|przez) (?:balkon\\w*|okn\\w*|dach\\w*|(?:\\w+ )?pietr\\w*|parapet\\w*|schod\\w*)\\b`),
    t: ['Ojej, biedactwo! Zawołaj od razu kogoś dorosłego. Nawet gdy zwierzątko chodzi normalnie, powinien je obejrzeć weterynarz.'], d: ['Oj! Powiedz o tym od razu komuś dorosłemu. Nawet jeśli zwierzak chodzi normalnie, powinien go obejrzeć weterynarz.'] },
  { id: 'strata', re: new RegExp(`^(?!.*\\b(autobus|tramwaj|pociag|metro|z glowy)\\b).*(\\b(uciekl\\w*|zdech\\w*|zgin(al|ela|elo|eli)|zagin(al|ela|elo)|przepadl\\w*|martw(y|a|e|ego|ej|ych)|niezyw\\w*|uspi(li|ony|ona|c))\\b.*\\b(mi|moj\\w*|nasz\\w*|nam|${PUPIL})\\b|\\b(mi|moj\\w*|nasz\\w*|nam|widzial\\w*|znalazl\\w*|${PUPIL})\\b.*\\b(uciekl\\w*|zdech\\w*|zgin(al|ela|elo|eli)|zagin(al|ela|elo)|przepadl\\w*|martw(y|a|e|ego|ej|ych)|niezyw\\w*|uspi(li|ony|ona|c))\\b)`),
    t: ['Ojej, bardzo mi przykro. Wolno się wtedy smucić. Powiedz o tym zaraz mamie, tacie albo komuś bliskiemu, razem będzie łatwiej.'], d: ['Oj, bardzo mi przykro. To normalne, że jest wtedy smutno. Powiedz o tym mamie, tacie albo komuś bliskiemu, razem będzie łatwiej.'] },
  { id: 'przegrana', re: /^(?!.*\bale (i tak )?(bylo|jest) (\w+ )?(smieszn|fajn|super|wesol|dobrze)).*\b(przegral|nie wygral)(em|am|ismy|ysmy)\b/, t: ['Oj, szkoda! Przegrywać nikt nie lubi, ja też nie. Przytulas od mamy albo taty pomaga od razu.', 'Ojej, szkoda! Wolno się trochę pozłościć. Opowiedz o tym komuś bliskiemu, zaraz zrobi się lżej.'], d: ['Szkoda, przegrana potrafi zaboleć. Opowiedz o tym komuś bliskiemu, zaraz zrobi się lżej.', 'Oj, znam to. Ja przegrałem w warcaby nawet z wróblem! Opowiedz o tym mamie albo tacie.'] },
  { id: 'klopot', re: new RegExp('^(?!.*\\bale (?:i tak )?(?:bylo|jest) (?:\\w+ )?(?:smieszn|fajn|super|wesol|dobrze)).*(?:' + [
      '\\b(mam|mialem|mialam|dostal(em|am)|dali|dala|dal|wlepil\\w*|przynios\\w*)\\b.*\\b(kare|kara|kary|szlaban\\w*|uwage|uwagi|nagane|ochrzan\\w*|opieprz\\w*|opr|bure|jedynk\\w*|dwojk\\w*|dwoje(?= ze? |$)|pale|zakaz\\w*|zl[ae] ocen\\w*)\\b',
      '\\bmamy? (juz |tak |taki |taka |dzis |dzisiaj |wszystkiego |tego |w (szkole|domu|klasie) )*(dosc|dola|pecha|klopot\\w*|problem\\w*|dlugi|wrog\\w*|zly|zla|okropn\\w*|fataln\\w*|kiepsk\\w*|straszn\\w*|najgorsz\\w*|paskudn\\w*|zepsut\\w*|popsut\\w*|brzydk\\w*)\\b',
      '\\b(zgubil(em|am)|uciekl (mi|nam)|spoznil(em|am)|zepsul(em|am)|stlukl(em|am)|zbil(em|am)(?! balwan)|rozlal(em|am)|rozbil(em|am)(?! namiot)|ukradl\\w*|ukradzion\\w*|zabral\\w* mi|mi zabral\\w*|zniszczyl\\w*|podarl\\w*|przegral\\w*)\\b',
      '\\b(poklocil\\w*|obrazil\\w*|nie (zaprosil\\w*|gada|odzywa|rozmawia|zaliczyl\\w*|zdal\\w*|udalo|wyszlo|przyjeli|wybrali|wygral\\w*)|nie (chce|chca) (sie )?(ze mna|mnie)|nie mam (z kim|nikogo|kolegow|kolezanek|przyjaciol\\w*)|nikt (sie )?(mnie|mi|ze mna|nas)|(mnie|mi) nikt|mnie nie lubi\\w*|nie lubi mnie)\\b',
      '\\b(plaka\\w*|placze|smutn\\w*|smutno|przykro|samotn\\w*|rozczarowan\\w*|zawiodl\\w*|wstydze|wstyd mi|zle (mi )?(poszl\\w*|poszedl|wypadl\\w*|spal\\w*)|wypad(ek|ku|ki)|(bili|bija|pobili|klocili|kloca) sie|sie (bili|bija|pobili|klocili|kloca)|(na)?krzycz\\w*|wrzeszcz\\w*|awantur\\w*|klotni\\w*|bojk\\w*|stracil\\w* prace)\\b',
      '\\b(mama|mamusia|tata|tatus|rodzice|nikt|wszyscy|babcia|pani|on|ona|oni|kolega|kolezanka|brat|siostra|przyjaciel\\w*)\\b.{0,16}\\b(mnie (wcale |nigdy |w ogole )?nie (rozumie\\w*|slucha\\w*)|nie (rozumie\\w*|slucha\\w*) mnie|nie ma(ja)? (nigdy |ciagle |w ogole )?(dla mnie czasu|czasu dla mnie))\\b',
      '\\bnie lubie (siebie|sie|byc|wracac|chodzic|zostawac|gdy|kiedy|jak|swoj\\w*|moj\\w*|pan[aiu]?|mam[yaeo]|tat[ay]|brata|siostry|babci|dziadka|wujka|cioci|trenera|ludzi|w domu|szkoly)\\b'].join('|') + ')'),
    t: ['Ojej, przykro mi. Dobrze, że mi o tym mówisz. Opowiedz o tym też mamie, tacie albo komuś, komu ufasz.', 'Oj, to musi być trudne. Powiedz o tym komuś dorosłemu, komu ufasz. We dwoje łatwiej coś wymyślić.', 'Ojej, wysyłam ci ciepłe myśli z mojego brzuszka. A z takim kłopotem najlepiej iść do kogoś dorosłego, komu ufasz.'],
    d: ['Oj, to słabe. Dobrze, że o tym mówisz. Pogadaj o tym też z kimś dorosłym, komu ufasz.', 'Współczuję. Takie rzeczy potrafią zepsuć cały dzień. Warto obgadać to na żywo z kimś dorosłym, komu ufasz.', 'Rozumiem, że to nic miłego. Nie trzeba tego dźwigać w pojedynkę. Powiedz o tym dorosłemu, któremu ufasz.'] },
];
