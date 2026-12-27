// Zwierzęta w liczbach (ile ważą, ile żyją, jak szybko biegają, jakie są duże) i do jakiej grupy należą.
// Obsługuje to wspolne/zwierzeta.js. Źródła zdań: tresci/zrodla.js pod kluczami „ile-…” i „to-…”.

/** id z DOMY: w = waga, l = lata życia, v = prędkość, d = wzrost albo długość. Każde: [zdanie, liczba do paska w kg, latach, km/h albo metrach, 1 = „około” zamiast „do”]. */
export const ILE = {
  tygrys: { w: ['Największe tygrysy ważą nawet trzysta kilogramów!', 300], l: ['Tygrysy na wolności żyją zwykle od dziesięciu do piętnastu lat.', 15], d: ['Największe tygrysy mierzą trzy metry. To dużo dłużej niż twoje łóżko!', 3] },
  lew: { w: ['Dorosły lew waży od stu pięćdziesięciu do dwustu pięćdziesięciu kilogramów.', 250], l: ['Na wolności lwice żyją nawet szesnaście lat, a samce zwykle najwyżej dwanaście.', 16], v: ['Lwica potrafi biec ponad pięćdziesiąt kilometrów na godzinę! Szybciej, niż wolno jeździć samochodom w mieście.', 53] },
  slon: { w: ['Samiec słonia afrykańskiego waży nawet ponad sześć ton. To tyle co kilka samochodów!', 6800], l: ['Słonie żyją zwykle około czterdziestu lat, a niektóre dłużej.', 40, 1], d: ['Samiec słonia afrykańskiego ma około trzech metrów wysokości. Nie zmieściłby się w pokoju!', 3.2] },
  zyrafa: { w: ['Największe żyrafy ważą ponad tysiąc trzysta kilogramów. Tyle co samochód!', 1360], l: ['Żyrafy żyją zwykle od piętnastu do dwudziestu lat.', 20], v: ['Rekord biegu żyrafy to pięćdziesiąt sześć kilometrów na godzinę. Szybciej niż samochody w mieście!', 56], d: ['Najwyższe żyrafy mają pięć i pół metra. Mogłyby zajrzeć przez okno na piętrze!', 5.5] },
  zebra: { w: ['Zebra waży od dwustu do czterystu pięćdziesięciu kilogramów.', 450], l: ['Zebry żyją zwykle od dwunastu do siedemnastu lat.', 17], v: ['Zebra potrafi biec ponad sześćdziesiąt kilometrów na godzinę!', 64] },
  gepard: { w: ['Gepard waży od trzydziestu czterech do sześćdziesięciu czterech kilogramów.', 64], l: ['Gepardy na wolności żyją zwykle od ośmiu do dziesięciu lat.', 10], v: ['Gepard to najszybsze zwierzę na lądzie! Biegnie około stu kilometrów na godzinę, ale tylko przez krótką chwilę.', 100, 1] },
  irbis: { w: ['Samiec pantery śnieżnej waży od czterdziestu pięciu do pięćdziesięciu pięciu kilogramów.', 55], l: ['Pantery śnieżne żyją prawdopodobnie od dziesięciu do trzynastu lat, a w zoo nawet dwadzieścia dwa.', 13] },
  lampart: { w: ['Samiec lamparta waży od trzydziestu sześciu do siedemdziesięciu pięciu kilogramów.', 75], l: ['Lamparty pod opieką ludzi żyją zwykle około osiemnastu lat.', 18, 1], v: ['Lampart przez krótką chwilę biegnie prawie sześćdziesiąt kilometrów na godzinę!', 58] },
  hipopotam: { w: ['Największe hipopotamy ważą nawet cztery i pół tony. Tyle co trzy samochody!', 4500], l: ['Hipopotamy żyją zwykle około trzydziestu sześciu lat.', 36, 1], v: ['Hipopotam wygląda na powolnego, a potrafi biec ponad dwadzieścia kilometrów na godzinę!', 22] },
  nosorozec: { w: ['Największe nosorożce ważą ponad dwie tony!', 2300], l: ['Nosorożce żyją zwykle od czterdziestu do czterdziestu pięciu lat.', 45], v: ['Nosorożec wygląda na powolnego, a potrafi pędzić ponad sześćdziesiąt kilometrów na godzinę!', 64] },
  krokodyl: { w: ['Największe krokodyle ważą około dziewięciuset kilogramów. To prawie tona!', 900], l: ['Krokodyle i aligatory żyją od trzydziestu do siedemdziesięciu pięciu lat, zależnie od gatunku.', 75], v: ['Krokodyl potrafi płynąć ponad trzydzieści kilometrów na godzinę!', 32], d: ['Największe krokodyle mają zwykle pięć albo sześć metrów, a czasem nawet siedem!', 7] },
  goryl: { w: ['Samiec goryla waży nawet sto osiemdziesiąt kilogramów.', 180], l: ['Goryle żyją zwykle trzydzieści kilka lat.', 36, 1] },
  szympans: { w: ['Szympans waży zwykle od trzydziestu dwóch do pięćdziesięciu pięciu kilogramów.', 55], l: ['Szympansy żyją zwykle od trzydziestu dwóch do czterdziestu lat.', 40] },
  orangutan: { w: ['Dziki samiec orangutana waży od siedemdziesięciu siedmiu do stu kilogramów, a samica mniej więcej połowę tego.', 100], l: ['Orangutany żyją zwykle od dwudziestu pięciu do trzydziestu dwóch lat.', 32] },
  lemur: { w: ['Najmniejszy lemur waży tylko trzydzieści gramów i zmieściłby się w filiżance! A największe lemury, indri, ważą do dziesięciu kilogramów.', 10], l: ['Lemury katta żyją pod opieką ludzi zwykle około siedemnastu lat.', 17, 1] },
  surykatka: { w: ['Surykatka jest leciutka. Waży mniej niż kilogram!', 0.97], l: ['Surykatki pod opieką ludzi żyją zwykle około dziesięciu lat.', 10, 1] },
  strus: { w: ['Struś waży od dziewięćdziesięciu do stu trzydziestu kilogramów.', 130], l: ['Strusie na wolności żyją trzydzieści, a nawet czterdzieści lat.', 40], v: ['Struś biega nawet siedemdziesiąt kilometrów na godzinę!', 70], d: ['Największe strusie mają dwa metry i siedemdziesiąt centymetrów. Sięgnęłyby głową do sufitu!', 2.7] },
  okapi: { w: ['Okapi waży od dwustu do trzystu pięćdziesięciu kilogramów.', 350], l: ['Okapi żyją zwykle około siedemnastu lat.', 17, 1], d: ['Okapi ma około półtora metra wysokości.', 1.5] },
  wielblad: { w: ['Wielbłąd waży od czterystu do sześciuset kilogramów.', 600], l: ['Wielbłądy mogą żyć nawet czterdzieści lat.', 40] },
  'panda-czerwona': { w: ['Panda czerwona jest nieduża. Waży od czterech do ośmiu kilogramów!', 8], l: ['Pandy czerwone żyją nawet dwadzieścia trzy lata.', 23] },
  panda: { w: ['Dzika panda wielka waży nawet ponad sto kilogramów. To dopiero brzuszek! Hihihi!', 113], l: ['Pandy wielkie żyją na wolności od piętnastu do dwudziestu lat, a pod opieką ludzi około trzydziestu.', 20] },
  waran: { w: ['Waran z Komodo waży zwykle około siedemdziesięciu kilogramów, czyli tyle co dorosły człowiek.', 70, 1], l: ['Warany z Komodo żyją na wolności około trzydziestu lat.', 30, 1], v: ['Waran z Komodo przez chwilę potrafi biec dwadzieścia kilometrów na godzinę.', 20], d: ['Największy zmierzony waran z Komodo miał ponad trzy metry długości!', 3.1] },
  kameleon: { l: ['Kameleony pod opieką ludzi żyją nawet ponad dziesięć lat.', 10, 1], d: ['Największe kameleony mają sześćdziesiąt centymetrów, a najmniejsze niecałe trzy!', 0.6] },
  kangur: { w: ['Największe kangury ważą nawet dziewięćdziesiąt kilogramów.', 90], l: ['Kangury żyją od siedmiu do osiemnastu lat, zależnie od gatunku.', 18], v: ['Duży kangur pędzi prawie pięćdziesiąt kilometrów na godzinę, a jednym skokiem pokonuje nawet siedem metrów!', 48] },
  koala: { w: ['Koala waży najwyżej około trzynastu kilogramów.', 13], l: ['Koale żyją zwykle od dziesięciu do piętnastu lat.', 15], d: ['Koala ma od sześćdziesięciu do osiemdziesięciu centymetrów.', 0.8] },
  dziobak: { w: ['Dziobak waży najwyżej trzy kilogramy.', 3], d: ['Największe dziobaki mają sześćdziesiąt trzy centymetry, razem z dziobem i ogonem.', 0.63] },
  leniwiec: { w: ['Leniwiec dwupalczasty waży od czterech do ośmiu kilogramów.', 8], l: ['Leniwce pod opieką ludzi żyją zwykle około szesnastu lat, ale jeden dożył w zoo prawie pięćdziesięciu!', 16, 1] },
  kapibara: { w: ['Kapibara waży od dwudziestu siedmiu do siedemdziesięciu dziewięciu kilogramów.', 79], l: ['Kapibary żyją na wolności do dziesięciu lat.', 10], d: ['Kapibara ma od metra do metra i trzydziestu centymetrów długości.', 1.3] },
  jaguar: { w: ['Jaguar waży od sześćdziesięciu ośmiu do stu trzydziestu sześciu kilogramów.', 136], l: ['Jaguary na wolności żyją zwykle jedenaście albo dwanaście lat.', 12] },
  papuga: { l: ['Papugi żyją od dziesięciu do sześćdziesięciu lat, zależnie od gatunku.', 60] },
  flaming: { w: ['Flaming waży tylko od dwóch do czterech kilogramów, chociaż jest wysoki na półtora metra!', 4], l: ['Flamingi żyją bardzo długo, nawet od czterdziestu do sześćdziesięciu lat!', 60], d: ['Flaming ma około półtora metra wysokości, a waży tylko od dwóch do czterech kilogramów.', 1.5] },
  mrowkojad: { w: ['Mrówkojad wielki waży od osiemnastu do trzydziestu dziewięciu kilogramów.', 39], l: ['Najstarsze mrówkojady pod opieką ludzi miały ponad dwadzieścia pięć lat.', 25] },
  aksolotl: { v: ['Aksolotl potrafi na chwilę przyspieszyć do piętnastu kilometrów na godzinę!', 15], d: ['Aksolotl ma zwykle od dwudziestu do trzydziestu centymetrów. Tyle co linijka!', 0.3] },
  bizon: { w: ['Samiec bizona waży około tony, czyli tysiąca kilogramów!', 1000, 1], l: ['Bizony żyją zwykle od piętnastu do dwudziestu lat.', 20], v: ['Bizon biega prawie pięćdziesiąt kilometrów na godzinę!', 48] },
  'swinka-morska': { w: ['Dorosła świnka morska waży około kilograma.', 1, 1], l: ['Świnki morskie żyją zwykle pięć albo sześć lat, a niektóre dłużej.', 6, 1] },
  'niedzwiedz-polarny': { w: ['Samiec niedźwiedzia polarnego waży od trzystu do ponad sześciuset kilogramów!', 600], l: ['Niedźwiedzie polarne żyją zwykle od piętnastu do dwudziestu pięciu lat.', 25], d: ['Niedźwiedź polarny ma zwykle od dwóch do prawie trzech metrów długości.', 2.7] },
  renifer: { w: ['Renifer waży od pięćdziesięciu pięciu do ponad trzystu kilogramów.', 300], l: ['Samice renifera żyją nawet ponad piętnaście lat, a samce zwykle mniej niż dziesięć.', 15], v: ['Renifer potrafi biec nawet osiemdziesiąt kilometrów na godzinę!', 80] },
  wieloryb: { w: ['Płetwal błękitny waży nawet sto pięćdziesiąt ton. Tyle co ponad dwadzieścia wielkich słoni!', 150000], l: ['Płetwale błękitne żyją zwykle od osiemdziesięciu do dziewięćdziesięciu lat.', 90], d: ['Płetwal błękitny dorasta nawet do trzydziestu trzech metrów. To prawie tyle co trzy autobusy jeden za drugim!', 33] },
  delfin: { w: ['Delfin butlonosy waży od stu trzydziestu do ponad sześciuset kilogramów.', 600], l: ['Delfiny butlonose żyją nawet od czterdziestu do sześćdziesięciu lat.', 60], d: ['Delfin butlonosy ma od dwóch do czterech metrów długości.', 4] },
  rekin: { w: ['Żarłacz biały waży nawet dwie tony!', 2000], l: ['Żarłacze białe żyją nawet siedemdziesiąt lat albo dłużej.', 70, 1], d: ['Żarłacz biały dorasta nawet do sześciu metrów.', 6] },
  foka: { w: ['Samiec foki szarej waży ponad trzysta kilogramów.', 300], l: ['Foki szare pod opieką ludzi żyją zwykle około osiemnastu lat, a najstarsza dzika foka miała czterdzieści sześć!', 46], v: ['Foka szara pływa nawet trzydzieści siedem kilometrów na godzinę!', 37], d: ['Samiec foki szarej ma ponad dwa metry długości.', 2.3] },
  zubr: { w: ['Żubr waży zwykle od ośmiuset do tysiąca kilogramów.', 1000], l: ['Pod opieką ludzi samce żubra dożywają dwudziestu lat, a samice nawet dwudziestu ośmiu.', 28], d: ['Żubr ma prawie dwa metry wysokości i prawie trzy metry długości!', 2.9] },
  niedzwiedz: { w: ['Samiec niedźwiedzia brunatnego waży od stu pięćdziesięciu do prawie siedmiuset kilogramów!', 680], l: ['Niedźwiedzie brunatne żyją na wolności około dwudziestu pięciu lat.', 25, 1], d: ['Niedźwiedź brunatny ma od prawie dwóch do trzech metrów długości.', 3] },
  wilk: { w: ['Samiec wilka waży od trzydziestu do osiemdziesięciu kilogramów.', 80], l: ['Wilki na wolności żyją zwykle siedem albo osiem lat.', 8], v: ['Wilk potrafi pędzić ponad sześćdziesiąt kilometrów na godzinę!', 61] },
  rys: { w: ['Ryś waży od osiemnastu do trzydziestu sześciu kilogramów.', 36], l: ['Rysie na wolności żyją nawet siedemnaście lat.', 17], d: ['Ryś ma od siedemdziesięciu centymetrów do metra i trzydziestu centymetrów długości.', 1.3] },
  los: { w: ['Samiec łosia waży zwykle od trzystu sześćdziesięciu do sześciuset kilogramów.', 600], v: ['Łoś potrafi biec pięćdziesiąt sześć kilometrów na godzinę!', 56], d: ['Samiec łosia ma od dwóch i pół do trzech metrów długości.', 3] },
  bocian: { l: ['Najstarszy znany dziki bocian miał czterdzieści trzy lata, a pod opieką ludzi bociany żyją nawet czterdzieści osiem!', 48], d: ['Bocian od dzioba do ogona ma trochę ponad metr, a skrzydła rozkłada na ponad półtora metra!', 1.1] },
  swistak: { w: ['Jesienią świstak waży ponad cztery kilogramy, a wiosną tylko trzy. Tyle chudnie przez zimę!', 4.5] },
  jelen: { w: ['Samce jeleni w polskich lasach ważą zwykle około stu czterdziestu kilogramów, a największe prawie trzysta!', 290], l: ['Jelenie mogą żyć ponad dwadzieścia lat.', 20, 1] },
  bobr: { w: ['Bóbr waży od trzynastu do trzydziestu pięciu kilogramów.', 35], l: ['Bobry na wolności żyją zwykle siedem albo osiem lat, a niektóre nawet siedemnaście.', 17], d: ['Bóbr ma od siedemdziesięciu trzech centymetrów do ponad metra długości.', 1.35] },
  lis: { w: ['Lis waży od trzech do czternastu kilogramów.', 14], l: ['Lisy na wolności żyją zwykle trzy lata, a pod opieką ludzi nawet dwanaście.', 12], v: ['Lis potrafi biec prawie pięćdziesiąt kilometrów na godzinę.', 48] },
  wiewiorka: { l: ['Wiewiórki mogą żyć na wolności sześć albo siedem lat, ale większość żyje krócej.', 7] },
  jez: { l: ['Jeże żyją zwykle tylko dwa, trzy lata, ale najstarszy znany jeż miał aż szesnaście!', 16] },
  kret: { w: ['Kret waży około stu gramów. Tyle co tabliczka czekolady!', 0.1, 1] },
  borsuk: { l: ['Borsuki na wolności rzadko żyją dłużej niż sześć lat, ale najstarszy znany miał czternaście.', 14] },
  zajac: { w: ['Zając waży od trzech do pięciu kilogramów.', 5], v: ['Zając biega prawie sześćdziesiąt kilometrów na godzinę!', 60] },
  krolik: { l: ['Króliki domowe mogą żyć nawet dziewięć lat.', 9] },
  mysz: { w: ['Mysz waży tylko około dwudziestu gramów. Mniej więcej tyle co cztery łyżeczki cukru!', 0.02, 1] },
  sowa: { l: ['Dzikie puszczyki żyją zwykle cztery lata, ale rekordzista miał ponad dwadzieścia jeden!', 21] },
  nietoperz: { w: ['Najmniejszy nietoperz świata waży tylko dwa albo trzy gramy, a największe nawet półtora kilograma!', 1.5] },
  dzik: { w: ['Dorosły dzik waży od sześćdziesięciu sześciu do ponad dwustu siedemdziesięciu kilogramów.', 272], l: ['Dziki żyją zwykle tylko rok albo dwa, ale niektóre dożywają dziesięciu lat.', 10] },
  labedz: { l: ['Najstarszy znany dziki łabędź miał czterdzieści lat! Większość łabędzi żyje dużo krócej.', 40] },
  zaba: { l: ['Żaby trawne mogą żyć nawet czternaście lat.', 14] },
  slimak: { l: ['Ślimaki winniczki żyją na wolności zwykle pięć lat, a pod opieką ludzi nawet ponad dziesięć!', 10] },
  waz: { w: ['Najcięższe węże, anakondy zielone, ważą nawet ponad dwieście kilogramów!', 227], l: ['Niektóre węże żyją nawet czterdzieści lat.', 40], d: ['Najdłuższy wąż, pyton siatkowy, ma nawet dziesięć metrów. Prawie tyle co autobus!', 10] },
  pszczola: { l: ['Królowa pszczół żyje zwykle dwa albo trzy lata, a robotnice tylko kilka tygodni.', 3] },
  mrowka: { l: ['Królowa mrówek może żyć nawet piętnaście lat, a robotnice od kilku miesięcy do kilku lat.', 15] },
  kon: { w: ['Konie ważą od dwustu do dziewięciuset kilogramów. Wszystko zależy od rasy!', 900], l: ['Konie żyją zwykle od dwudziestu pięciu do trzydziestu lat. A rekordzista miał aż sześćdziesiąt jeden!', 30], d: ['Najwyższy koń świata miał w grzbiecie aż dwa metry i dziewiętnaście centymetrów! A najmniejsze konie nie mają nawet metra.', 2.19], v: ['Najszybszy koń wyścigowy biegł ponad siedemdziesiąt kilometrów na godzinę!', 70, 2] },
  krowa: { w: ['Krowy ważą zwykle kilkaset kilogramów, a największe nawet ponad tonę!', 1300], l: ['Krowy mogą żyć nawet dwadzieścia lat.', 20] },
  kura: { l: ['Kury mogą żyć nawet dziesięć lat.', 10] },
  owca: { w: ['Owce ważą od dwudziestu do dwustu kilogramów, zależnie od rasy.', 200] },
  koza: { w: ['Kozy ważą od dziewięciu do ponad stu kilogramów, zależnie od rasy.', 113], l: ['Kozy żyją zwykle około piętnastu lat.', 15, 1] },
  pies: { w: ['Najmniejsze psy ważą mniej niż kilogram, a największe, mastify, nawet ponad sto!', 100], l: ['Psy, o które ktoś dobrze dba, żyją często dwanaście lat albo dłużej.', 12, 1], v: ['Najszybsze psy, czyli charty, biegną nawet siedemdziesiąt kilometrów na godzinę!', 70] },
  kot: { w: ['Kot domowy waży zwykle od czterech do pięciu kilogramów.', 5], l: ['Koty domowe żyją zwykle około czternastu lat.', 14, 1], v: ['Kot domowy biegnie prawie pięćdziesiąt kilometrów na godzinę, ale tylko przez krótką chwilę.', 48, 1] },
  zolw: { w: ['Największe żółwie słoniowe ważą nawet dwieście sześćdziesiąt kilogramów!', 260], l: ['Niektóre żółwie słoniowe mają już dużo ponad sto lat!', 100, 2], v: ['Żółw słoniowy chodzi bardzo powoli. W godzinę przejdzie tylko około ćwierć kilometra!', 0.26] },
};

/** Grupy zwierząt. Kto nie jest na żadnej liście, jest ssakiem. */
export const GROMADA = {
  ptak: ['ptak', 'strus', 'kiwi', 'papuga', 'flaming', 'bocian', 'sowa', 'labedz', 'kaczka', 'kura', 'pingwin'], gad: ['krokodyl', 'waran', 'kameleon', 'waz', 'zolw', 'dinozaur'], plaz: ['aksolotl', 'zaba'], ryba: ['ryba', 'rekin'],
  owad: ['pszczola', 'mrowka', 'motyl', 'mucha', 'komar', 'osa', 'biedronka'], pajeczak: ['pajak'], mieczak: ['slimak', 'osmiornica'],
};
/** Mniejsze rodziny. Lista jest pełna dla zwierząt, które Pandziczek zna, więc może też powiedzieć „nie”. */
export const RODZINA = { gryzon: ['chomik', 'kapibara', 'swinka-morska', 'bobr', 'wiewiorka', 'mysz', 'swistak'], malpa: ['goryl', 'szympans', 'orangutan'], kot: ['kot', 'tygrys', 'lew', 'gepard', 'irbis', 'lampart', 'jaguar', 'rys'], pies: ['pies', 'wilk', 'lis'], niedzwiedz: ['niedzwiedz', 'niedzwiedz-polarny', 'panda'], torbacz: ['kangur', 'koala'] };
/** [jeden, wiele, jak dziecko o to pyta, co je łączy] */
export const GRUPY = {
  ssak: ['ssak', 'ssaki', '^ssak', 'Ssaki karmią swoje małe mlekiem.'], ptak: ['ptak', 'ptaki', '^pta(k|sz)', 'Ptaki mają pióra.'], gad: ['gad', 'gady', '^gad(y|em|a|ami|ow)?$', 'Gady mają na skórze łuski.'], plaz: ['płaz', 'płazy', '^plaz', 'Do płazów należą żaby i salamandry.'],
  ryba: ['ryba', 'ryby', '^ryb(a|y|e|ie|ami|ka|ki)?$', 'Ryby oddychają skrzelami.'], owad: ['owad', 'owady', '^(owad|robak|insekt)', 'Owady mają sześć nóg.'], pajeczak: ['pajęczak', 'pajęczaki', '^pajeczak', 'Pająki mają osiem nóg, a owady sześć.'], mieczak: ['mięczak', 'mięczaki', '^mieczak', 'Do mięczaków należą ślimaki, małże i ośmiornice.'],
  gryzon: ['gryzoń', 'gryzonie', '^gryzon', 'Gryzoniom przednie zęby rosną przez całe życie!'], malpa: ['małpa', 'małpy', '^malp', 'Goryle, szympansy i orangutany to małpy bez ogona.'], kot: ['kot', 'koty', '^kot(y|em|ami|ow|a|owat\\w*)?$', 'Lwy, tygrysy i koty domowe należą do jednej, kociej rodziny.'],
  pies: ['pies', 'psy', '^(pies|psy|psem|psami|psow|psa|psowat\\w*)$', 'Psy, wilki i lisy należą do jednej rodziny.'], niedzwiedz: ['niedźwiedź', 'niedźwiedzie', '^(mis(ie|iem|iami|ia)?|niedzwied\\w*)$', 'Pandy wielkie też są niedźwiedziami.'], torbacz: ['torbacz', 'torbacze', '^torbacz', 'Torbacze noszą maluchy w torbie na brzuchu.'],
};
/** „Czy koala to miś?” Tu samo „tak” albo „nie” to za mało. Klucz: zwierzę:grupa. */
export const WLASNE_TO = {
  'delfin:ryba': 'Nie! Delfin wygląda jak ryba, ale to ssak. Musi wypływać, żeby zaczerpnąć powietrza.', 'wieloryb:ryba': 'Nie! Wieloryb mieszka w morzu, ale to ssak. Musi wypływać, żeby zaczerpnąć powietrza.', 'foka:ryba': 'Nie! Foka świetnie pływa, ale to ssak i karmi swoje małe mlekiem.',
  'koala:niedzwiedz': 'Nie, koala tylko wygląda jak miś! To torbacz, tak jak kangur. Mama koala nosi malucha w torbie na brzuchu.', 'panda:niedzwiedz': 'Tak! Panda wielka to niedźwiedź, tylko taki czarno-biały. Hihihi!', 'panda-czerwona:niedzwiedz': 'Nie! Panda czerwona nie jest misiem ani bliską krewną pandy wielkiej. Jest jedyna w swojej rodzinie!',
  'nietoperz:ptak': 'Nie! Nietoperz to ssak. Nietoperze to jedyne ssaki, które naprawdę potrafią latać!', 'nietoperz:gryzon': 'Nie! Nietoperz wygląda trochę jak mysz ze skrzydłami, ale nietoperze mają swoją własną grupę ssaków.', 'krolik:gryzon': 'Nie, choć tak wygląda! Króliki i zające mają swoją własną grupę: zajęczaki.', 'zajac:gryzon': 'Nie, choć tak wygląda! Zające i króliki mają swoją własną grupę: zajęczaki.',
  'lemur:malpa': 'Nie do końca! Lemury są z małpami spokrewnione, ale żyły na świecie jeszcze przed nimi.', 'wilk:pies': 'Nie, ale to bliska rodzina! Psy pochodzą od dzikich wilków.', 'lis:pies': 'Nie, ale to rodzina! Lisy, wilki i psy są ze sobą spokrewnione.', 'pies:wilk': 'Nie, ale to bliska rodzina! Psy pochodzą od dzikich wilków.',
  'pingwin:ptak': 'Tak! Pingwin to ptak, który nie lata, ale pływa jak torpeda.', 'pingwin:ryba': 'Nie! Pingwin świetnie pływa, ale to ptak.', 'dziobak:ptak': 'Nie! Dziobak ma dziób i składa jajka, ale to ssak. Ale numer, prawda?', 'strus:ptak': 'Tak! Struś to największy ptak świata. Nie lata, za to świetnie biega.', 'kura:ptak': 'Tak! Kura to ptak. Ma pióra, skrzydła i dziób.',
  'czlowiek:ssak': 'Tak! Człowiek to ssak, tak jak pies, słoń i wieloryb. Ssaki karmią swoje małe mlekiem.', 'czlowiek:malpa': 'Nie, ale to rodzina! Naukowcy zaliczają ludzi do tej samej rodziny co szympansy i goryle.', 'czlowiek:zwierze': 'Naukowcy zaliczają ludzi do ssaków, tak jak psy i wieloryby. A na co dzień mówimy po prostu: ludzie.',
  'waz:robak': 'Nie! Wąż to gad, tak jak jaszczurki i żółwie.',
};
/** Zwierzęta, o których nie wiemy, gdzie mieszkają, ale wiemy, czym są: [jeden, wiele, wzorzec]. */
export const TEZ_ZWIERZETA = { pingwin: ['pingwin', 'pingwiny', '^pingwin'], dinozaur: ['dinozaur', 'dinozaury', '^(dinozaur|tyranozaur|triceratops)'], motyl: ['motyl', 'motyle', '^motyl'], mucha: ['mucha', 'muchy', '^much(a|y|e|ami)$'], komar: ['komar', 'komary', '^komar'], osa: ['osa', 'osy', '^(osa|osy|ose|osami)$'], czlowiek: ['człowiek', 'ludzie', '^(czlowiek|czlowiekiem|ludzie|ludzmi)$'], biedronka: ['biedronka', 'biedronki', '^biedronk'] };

/** „Czy pies gryzie?”, „Czy wąż jest jadowity?”: spokojnie i konkretnie, bez straszenia. */
export const OSTROZNIE = {
  domowe: 'Każdy zwierzak może ugryźć albo podrapać, gdy się boi albo coś go boli. Dlatego głaszczemy delikatnie, za zgodą dorosłego, i nigdy, gdy zwierzak je albo śpi.', male: 'Dzikie zwierzęta mogą ugryźć, gdy podejdziemy za blisko. Dlatego tylko na nie patrzymy i ich nie dotykamy.',
  glaskanie: 'Najpierw zapytaj dorosłego i opiekuna zwierzaka. Gdy się zgodzą, podejdź powoli i głaszcz delikatnie. A gdy zwierzak je albo śpi, zostaw go w spokoju.',
  'glaskanie-pies': 'Najpierw zapytaj dorosłego i opiekuna psa. Gdy się zgodzą, stań spokojnie i poczekaj, aż pies sam do ciebie podejdzie. A psa, który biega sam, w ogóle nie dotykamy.',
  spotkanie: 'Nie podchodź do dzikiego zwierzęcia, nie dotykaj go i nie karm. Spokojnie się odsuń i od razu powiedz o tym dorosłemu.',
  waz: 'W Polsce jadowita jest tylko jedna: żmija zygzakowata. Gdy zobaczysz węża, nie dotykaj go, tylko spokojnie się odsuń i zawołaj dorosłego.', pszczola: 'Pszczoły i osy żądlą zwykle wtedy, gdy się bronią. Nie dotykaj ich i spokojnie odejdź. A gdy któraś cię użądli, od razu powiedz dorosłemu!',
};
