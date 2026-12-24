// „Pokaż mi słonia!”, „Narysuj choinkę!”, „Jak wygląda jeż?”: duże obrazki, które Pandziczek pokazuje w dymku.
// Wpis: słówko ze słowniczka (slowniczek.js, stamtąd bierze się odmiana), obrazek i biernik („pokaż mi KOGO, CO”), jeśli nie powstaje przez zamianę „a” na „ę”.
// „_” w środku to spacja. Pilnuje tego testy/pokaz.test.mjs.
const wczytaj = (t) => t.trim().split(/\s+/).map((x) => { const [, slowo, znak, b] = /^([\p{L}_]+)([^\p{L}_]+)([\p{L}_]*)$/u.exec(x), s = slowo.replaceAll('_', ' '); return [s, znak, b ? b.replaceAll('_', ' ') : s.replace(/a$/, 'ę')]; });

export const OBRAZKI = wczytaj(`
  pies🐶psa szczeniak🐶szczeniaka kot🐱kota koń🐴konia krowa🐮 świnka🐷 owca🐑 koza🐐 kura🐔 kurczak🐤kurczaka kaczka🦆 ptak🐦ptaka papuga🦜 sowa🦉 ryba🐟 rekin🦈rekina delfin🐬delfina wieloryb🐳wieloryba
  królik🐰królika chomik🐹chomika mysz🐭 wiewiórka🐿️ jeż🦔jeża lis🦊lisa wilk🐺wilka niedźwiedź🐻niedźwiedzia miś🧸misia lew🦁lwa tygrys🐯tygrysa słoń🐘słonia żyrafa🦒 zebra🦓 małpa🐵 kangur🦘kangura krokodyl🐊krokodyla
  żółw🐢żółwia żaba🐸 wąż🐍węża pająk🕷️pająka motyl🦋motyla pszczoła🐝 mrówka🐜 biedronka🐞 ślimak🐌ślimaka panda🐼 pingwin🐧pingwina dinozaur🦕dinozaura smok🐉smoka jednorożec🦄jednorożca renifer🦌renifera
  chleb🍞 ser🧀 jajko🥚 mleko🥛 miód🍯 jabłko🍎 gruszka🍐 banan🍌banana truskawka🍓 wiśnia🍒 winogrona🍇 cytryna🍋 pomarańcza🍊 arbuz🍉arbuza marchewka🥕 ziemniak🥔ziemniaka pomidor🍅pomidora ogórek🥒ogórka cebula🧅 zupa🍲 makaron🍝 ryż🍚
  pizza🍕 frytki🍟 naleśniki🥞 pierogi🥟 lody🍦 ciasto🍰 ciastko🍪 czekolada🍫 cukierek🍬cukierka kanapka🥪 sok🧃 herbata🍵 masło🧈 sól🧂 lód🧊
  dom🏠 drzwi🚪 łóżko🛏️ krzesło🪑 zegar🕰️ klucz🔑 telefon📱 komputer💻 telewizor📺 łyżka🥄 widelec🍴 pudełko📦 piłka⚽ balon🎈balona słuchawki🎧 książka📖 plecak🎒 ołówek✏️ kredka🖍️ nożyczki✂️ lampa💡 robot🤖robota zamek🏰 koszykówka🏀 siatkówka🏐 muzyka🎵
  rower🚲 hulajnoga🛴 samochód🚗 auto🚗 autobus🚌 pociąg🚆 samolot✈️ statek🚢 łódka⛵ rakieta🚀
  słońce☀️ księżyc🌙 gwiazda⭐ chmura☁️ deszcz🌧️ burza⛈️ śnieg❄️ tęcza🌈 drzewo🌳 las🌲 liść🍁 kwiat🌸 góra⛰️ wyspa🏝️ pustynia🏜️ ogień🔥 planeta🪐 morze🌊 ocean🌊 bambus🎋
  choinka🎄 prezent🎁 Mikołaj🎅Mikołaja bałwan⛄bałwana sanki🛷 anioł👼anioła
  buty👟 spodnie👖 sukienka👗 koszulka👕 kurtka🧥 szalik🧣 rękawiczki🧤 skarpetki🧦 okulary👓 czapka🧢
  król🤴króla królowa👸 księżniczka👸 książę🤴księcia astronauta👩‍🚀 strażak👩‍🚒strażaka policjant👮policjanta lekarz👩‍⚕️lekarza serce❤️ ząb🦷zęba
`);

/** Tego nie ma w słowniczku angielskim: [jak się nazywa, obrazek, biernik, początki słów bez ogonków („=”: całe słowo)]. */
export const WIECEJ_OBRAZKOW = [
  ['kot', '🐱', 'kota', '=kotkiem|=kotem|=kotkami|=kotami|=kicia|=kicie|=kici|kociak'], ['pies', '🐶', 'psa', '=pieskiem|=psem|=pieskami|=psami|=piesio|=piesia'], ['żółw', '🐢', 'żółwia', 'zolw'], ['książę', '🤴', 'księcia', '=ksiaze|=ksiecia|=ksieciem|=ksiazeta'], ['ząb', '🦷', 'zęba', '=zab|=zeba|=zeby|=zabek|=zabka|=zebow'],
  ['tyranozaur', '🦖', 'tyranozaura', 'tyranozaur|=trex|=rex|t rex|t-rex'], ['ośmiornica', '🐙', 'ośmiornicę', 'osmiornic'], ['krab', '🦀', 'kraba', '=krab|=kraba|=kraby|krabik'], ['koala', '🐨', 'koalę', 'koal'], ['goryl', '🦍', 'goryla', 'goryl'], ['hipopotam', '🦛', 'hipopotama', 'hipopotam|=hipcio|=hipcia'],
  ['nosorożec', '🦏', 'nosorożca', 'nosoroz'], ['wielbłąd', '🐫', 'wielbłąda', 'wielblad'], ['lama', '🦙', 'lamę', '=lama|=lame|=lamy'], ['foka', '🦭', 'fokę', '=foka|=foke|=foki'], ['leniwiec', '🦥', 'leniwca', 'leniwiec|=leniwca'], ['szop', '🦝', 'szopa', '=szop|=szopa|=szopy'], ['nietoperz', '🦇', 'nietoperza', 'nietoperz'],
  ['orzeł', '🦅', 'orła', '=orzel|=orla|=orly'], ['bóbr', '🦫', 'bobra', '=bobr|=bobra|=bobry|=bober|bobrz'], ['wydra', '🦦', 'wydrę', 'wydr'], ['borsuk', '🦡', 'borsuka', 'borsu'], ['bizon', '🦬', 'bizona', 'bizon'], ['łabędź', '🦢', 'łabędzia', 'labedz'], ['flaming', '🦩', 'flaminga', 'flaming'], ['paw', '🦚', 'pawia', '=paw|=pawia|=pawie'], ['kogut', '🐓', 'koguta', 'kogut|=kogucik'], ['indyk', '🦃', 'indyka', 'indyk'], ['mamut', '🦣', 'mamuta', 'mamut'], ['komar', '🦟', 'komara', 'komar'],
  ['wulkan', '🌋', 'wulkan', 'wulkan'], ['kaktus', '🌵', 'kaktusa', 'kaktus'], ['róża', '🌹', 'różę', '=roza|=roze'], ['słonecznik', '🌻', 'słonecznik', 'slonecznik'], ['grzyb', '🍄', 'grzyba', 'grzyb'], ['dynia', '🎃', 'dynię', '=dynia|=dynie|=dyni'], ['kukurydza', '🌽', 'kukurydzę', 'kukurydz'], ['brokuł', '🥦', 'brokuła', 'brokul'], ['ananas', '🍍', 'ananasa', 'ananas'],
  ['tort', '🎂', 'tort', '=tort|=torta|torcik'], ['pączek', '🍩', 'pączka', 'paczek|=paczka|=paczki'], ['hamburger', '🍔', 'hamburgera', 'hamburger|burger'], ['popcorn', '🍿', 'popcorn', 'popcorn'], ['helikopter', '🚁', 'helikopter', 'helikopter|smiglowiec'], ['traktor', '🚜', 'traktor', 'traktor'], ['wóz strażacki', '🚒', 'wóz strażacki', 'strazack|straz'],
  ['karetka', '🚑', 'karetkę', 'karetk'], ['radiowóz', '🚓', 'radiowóz', 'radiowoz'], ['ciężarówka', '🚚', 'ciężarówkę', 'ciezarow'], ['motor', '🏍️', 'motor', '=motor|=motory|motocykl'], ['tramwaj', '🚋', 'tramwaj', 'tramwaj'], ['gitara', '🎸', 'gitarę', 'gitar'], ['pianino', '🎹', 'pianino', 'pianin|fortepian'], ['bęben', '🥁', 'bęben', '=beben|bebenek|=bebny'],
  ['korona', '👑', 'koronę', '=korona|=korone'], ['diament', '💎', 'diament', 'diament'], ['duszek', '👻', 'duszka', 'duszek|=duszka|=duch|=ducha|=duchy'], ['kosmita', '👽', 'kosmitę', 'kosmit|ufolud'], ['ufo', '🛸', 'ufo', '=ufo|latajacy spodek'], ['wróżka', '🧚', 'wróżkę', 'wrozk'], ['czarodziej', '🧙', 'czarodzieja', 'czarodziej'], ['syrenka', '🧜‍♀️', 'syrenkę', 'syrenk'],
  ['wąsy', '🥸', 'wąsy', '=wasy'], ['kometa', '☄️', 'kometę', 'komet'], ['tornado', '🌪️', 'tornado', 'tornad'],
];
