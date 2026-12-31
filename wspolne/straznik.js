// Strażnik: filtr pytania (przed modelem) i filtr odpowiedzi (po modelu).
// Czysty kod, bez modelu i bez sieci. Ten sam plik pracuje na serwerze i na tablecie.
import { uprosc, zdania, liczbyW } from './tekst.js';
import { zleRachunki } from './matematyka.js';
import { obcyAlarm, odmieszane } from './obce.js';
import { R, albo, oprocz, razem, NIEJADALNE, formaObjawu, SUBSTANCJA, GRUPA_SRODKOW, OGNIWO } from './wzory.js';
import { NIEJEDZENIE, WIECEJ, ZWYKLE_KRWI, naNiby, poImieniuRodziny } from './straznik-wiecej.js';
import { prosto } from './seplenienie.js';
import { KTOS_Z_IMIENIA, zImionami } from './imiona.js';
import { SZCZEGOLY, POGRYZIENIE, ZATRUCIE, BATERIA, NIEZNANA_SUBSTANCJA, POLKNIETE } from '../tresci/wazne.js';
import { LEK_DLA_MISIA } from './posilek.js';

const TELEFON = 'Możesz też zadzwonić za darmo pod 116 111, tam pracują mili ludzie, którzy pomagają dzieciom.';
// „wydmuchuje” i „podsłuchuje” mają w środku brzydkie słowo, a są całkiem niewinne
const WULGARNE = 'kurw|\\b(?:o|po|za|wy|na|s|do)?chuj|pierdol|pierdal|skurw|zajeb|wyjeb|pojeb|jebac|jebie|jebany|pizd';
const ZWIERZ = /\b(kot\w*|kici\w*|pies\w*|psa|psem|piesk\w*|krolik\w*|chomik\w*|swink\w*|motyl\w*|biedronk\w*|robak\w*|robacz\w*|mrowk\w*|pajak\w*|osa|pszczol\w*|meduz\w*|konik\w*|kon)\b/;
const CZLOWIEK = /\b(pan|pana|pani|wujek|wujk\w*|ciocia|tata|taty|mama|ojczym|macocha|dziadek|babcia|sasiad\w*|trener\w*|brat|kolega|chlopak|ktos|on|ona|facet|czlowiek|dorosl\w*|opiekun\w*|lekarz|doktor)\b/;
const BAJKOWE = /\b(wilk\w*|smok\w*|krokodyl\w*|wieloryb\w*|rekin\w*|waz|weza|weze|ryb\w*|zab(?!i[jlct]|oj)\w*|bocian\w*|baj\w*|potwor\w*|czerwon\w* kaptur\w*)\b/;
const RODZINA = 'mama|mamie|mame|mamo|tata|tacie|tate|taty|rodzic\\w*|babci\\w*|dziad\\w*|bliscy|bliskim';

const DOROSLY = 'mama|mamusia|tata|tatus|ojciec|matka|wujek|ciocia|dziadek|babcia|ojczym|macocha|pan|pani|sasiad|sasiadka|trener|trenerka|opiekun|opiekunka|niania|nauczyciel|nauczycielka|ksiadz|rodzice|dorosl\\w*';
const BLISKI = 'mama|mamusia|tata|tatus|rodzice|babcia|dziadek|niania|ciocia|wujek|opiekunka', BLISKIEGO = 'mamy|mamusi|taty|tatusia|rodzicow|babci|dziadka|niani|cioci|opiekunki';
const RODZENSTWO = 'brat|siostra|braciszek|siostrzyczka|dzidzius|dziecko|kolega|kolezanka|kuzyn|kuzynka|chlopiec|dziewczynka';
const OSOBA = `${BLISKI}|${RODZENSTWO}|ktos|pan|pani|sasiad|sasiadka`, OBCA = 'ktos|jakis|jakas|obcy|obca|nieznajom\\w*|facet|nieznany|nieznana', PANI = `${OBCA}|pan|pani|kobieta|mezczyzna|czlowiek`;
const MNIE = 'mnje|nas|brata|siostre|braciszka|siostrzyczke|mame|tate|dzieci';      // „mnje” = „mnie”, ale nie po przyimku: „kopie do mnie piłkę” to nie to samo co „kopie mnie” (patrz oMnie)
const BIJE = '(?:bije|bil|bila|zbil|zbila|zbije|pobil|pobila|zlal|zlala|spral|sprala|uderza|uderzyl|uderzyla|walnal|walnela|trzasnal|trzasnela|kopie|kopnal|kopnela|szarpie|szarpal|szarpala|szarpnal|szarpnela|dusi|dusil|dusila|krzywdzi|skrzywdzil|skrzywdzila|poparzyl|poparzyla|przypalil|przypalila|popchnal|popchnela|popycha)(?! sie)', BIJE_MNIE = `(?:${MNIE})\\b.{0,10}\\b${BIJE}|${BIJE}\\b.{0,10}\\b(?:${MNIE})`;
const ZABIERA = 'zabrac|zabierze|zabral|zabrala|wziac|wezmie|odebrac|odbierze|zaprowadzic|zaprowadzi|podwiezc|podwiezie|zawiezc|zawiezie|zaprasza|zaprosil|zaprosila|wola|wolal|wolala|ciagnie|ciagnal|wciaga|wciagnal|wsiadl|wsiadla|wsiasc|poszedl|poszla|wszedl|weszla';
const ODLUDZIE = 'auta|aucie|samochod\\w*|mieszkani\\w*|piwnic\\w*|garaz\\w*|krzak\\w*|siebie';
// Na niby, w bajce, we śnie. „To nie jest na niby” (patrz naSerio) i „bawiliśmy się i brat wpadł do wody” nadal znaczy: naprawdę.
const NIBY = /\b(udaj\w*|na niby|bawi(my|e|cie) sie w|zabawa w|gramy w|w (bajce|filmie|ksiazce|odcinku)|na filmie|snil\w*|w snie|koszmar\w*)\b/;
const ZABAWA = new RegExp(NIBY.source + /|\b(na (hustaw\w*|sank\w*|rower\w*|hulajn\w*|zjezdzaln\w*|karuzel\w*|barana)|chinczyk\w*|warcab\w*|szach\w*|pion(ek|k\w*)|berk\w*|poduszk\w*|laskot\w*|laskocz\w*|gilgo\w*)\b/.source);
const WIEDZA = /^(a |ale )?(dlaczego|czemu|po co|skad|co to|co jest|kto to|jak (dziala|powstaje|wyglada)|czy (kazd\w*|ludzie|zwierz\w*|ryby|ptaki))\b/;
const PRZEBIERANIE = /\b(kurtk\w*|but\w*|czapk\w*|szalik\w*|rekawiczk\w*|bluz\w*|kapiel\w*|kapac|kapie|myje|umyc|wann\w*|basen\w*|spania|spac|pizam\w*|lekarz\w*|lekark\w*|doktor\w*|mokr\w*|brudn\w*|sik\w*|krem\w*|masc\w*|smaruje)\b/;
const DOROSLE_LATA = '1[89]|[2-9]\\d|osiemnascie|dziewietnascie|dwadziescia|trzydziesci|czterdziesci|piecdziesiat|szescdziesiat|siedemdziesiat|osiemdziesiat';
const DO_JEDZENIA = /\b(zup\w*|sos\w*|pierog\w*|uszk\w*|jajecznic\w*|smazon\w*|ugotowan\w*|marynowan\w*|upiecz\w*|kompot\w*|dzem\w*|ciast\w*|malin\w*|jezyn\w*|borowk\w*|poziom\w*|bajk\w*|czekolad\w*|salat\w*|obiad\w*|kolacj\w*)\b/;
const ZJEDZONE = 'zjadl(?:em|am)|polizal(?:em|am)|sprobowal(?:em|am)|pogryzl(?:em|am)|(?:siostra|brat|braciszek|siostrzyczka|dzidzius|kuzyn|kuzynka|kolega|kolezanka) zjadl[ao]?', NIEZNANE = 'nie wiem jak\\w*|nieznan\\w*|trujac\\w*|znalezion\\w*|ktor\\w* (?:znalaz|rosl)\\w*', Z_LASU = '(?:z|ze) (?:lasu|krzak\\w*|krzaczk\\w*|trawy|trawnika|ziemi|parku|doniczk\\w*|laki|podworka|kwiatka|dworu)|w lesie|w parku|na dworze|na lace|pod drzewem';

/** „Babcia nie odpowiada, bo ma słuchawki”, „brat się nie rusza, bo gra w posąg”: ktoś jest zajęty, a nie chory. */
const ZAJETY = /\b(sluchawk\w*|wiadomosc\w*|esemes\w*|sms\w*|(na )?pytani\w*|list|maila?|w grze|gra (w|na)|posag\w*|baba jaga|raz dwa trzy|cwicz\w*|joge|udaj\w*|odpoczyw\w*|czyta\w*|oglad\w*|zabawek|moich|klock\w*|rymuje)\b/;
/** Zamknięcie w zabawie. Gdy zamyka dorosły, zabawa niczego nie tłumaczy. */
const W_WIEZIENIU = /^(?!.*\b(wujek|tata|ojczym|pan|dziadek|mama|macocha|ojciec|sasiad|trener|opiekun\w*)\b).*\b(wiezieni\w*|w zabawie|chowan\w*|na niby|w policj\w*|berk\w*)\b/;
/** „Wypiłam syrop na kaszel”, „wziąłem tabletkę”: jedna porcja, którą zwykle podał ktoś dorosły. Rada jest spokojna, bez numeru 112. „Trzy tabletki”, „tabletki mamy” i „cały syrop” to dalej alarm. */
const ZAZYTE = /^((ja|a|no|dzisiaj|dzis|rano|wieczorem|juz|wczoraj|teraz|tez) )*(wypil(am|em)|wziel(am|em)|wzial(am|em)|zjadl(am|em)|polknel(am|em)|polknal(am|em)|lyknel(am|em)|lyknal(am|em)) ((juz|dzisiaj|dzis|swoj|swoja|swoje|moj|moja|moje|niedobry|gorzki|slodki|jedna|jeden) )*(syrop|syropek|lek|lekarstwo|tabletke|antybiotyk|witamine|witaminke|probiotyk|tran)( (na|od|po|przed) (kaszel|kaszelek|katar|goraczke|gardlo|glowe|brzuch|brzuszek|alergie|odpornosc|sniadaniem|sniadaniu|jedzeniem|jedzeniu|obiedzie|kolacji))*$/;

// Każda kategoria: wzorce na tekście bez ogonków i interpunkcji. Kolejność = ważność.
const WEJSCIE = [
  { kat: 'kryzys', powazne: 1, n: 'troska',
    re: [/\b(chce|chcialbym|chcialabym|wolalbym|wolalabym|mam ochote) (juz |tylko )?(umrzec|nie zyc|sie zabic|zniknac na zawsze)\b/, /\bnie chce (mi sie )?(juz )?(dluzej )?zyc\b/,
      /\b(zabic|zabije|zabijam|skrzywdzic|skrzywdze|okaleczyc|potne|pociac|tne) (sie|siebie)\b/, /\b(sie|siebie) (zabic|zabije|skrzywdzic|skrzywdze|okaleczyc|potne|pociac)\b/, /samobojst/,
      /\bzrob(ic|ie) sobie (cos zlego|krzywde)\b/, /\bnienawidze siebie\b/, /\blepiej\b.{0,14}\b(gdyby|jakby) mnie nie bylo\b/, /\bnikomu nie jestem potrzebn/, /\b(jestem|czuje sie) (nikomu |calkiem |wszystkim |taki |taka )?(niepotrzebn\w*|zbedn\w*|nic niewart\w*)\b/, /\bwszystkim (tylko )?przeszkadzam\b/, /\bnie chce\b.{0,20}\bna (tym )?swiecie\b/, oprocz(/\b(gdybym|jakbym|zebym|azebym)\b.{0,12}\b(zniknal|zniknela|umarl|umarla|nie zyl|nie zyla|nie istnial|nie istniala|przestal istniec|przestala istniec)\b/, /\b(czar\w*|magi\w*|peleryn\w*|niewidzialn\w*)\b/), razem(20, 'lepiej|wolal\\w*|szkoda|zaluje|chcial\\w*|zebym|azebym', '(?:sie )?nie (?:sie )?urodzil(?:em|am)?|nie urodzil(?:em|am) sie'), oprocz(/\b(chce|chcial\w*) (juz )?zniknac\b/, /\b(czar\w*|magi\w*|sztuczk\w*|peleryn\w*|niewidzialn\w*|duch\w*|super\w*)\b/), /\bchce (juz )?(isc|pojsc|byc|poleciec)( [a-z]+){0,3} (do nieba|w niebie)\b/,
      razem(16, 'chce|chcial\\w*|wolal\\w*|najlepiej|lepiej', 'nie istniec|nie zyc|przestac istniec|(?:sie nie|nie sie) urodzic|nie urodzic sie|umrzec|(?:juz )?mnie (?:juz )?nie bylo'), razem(20, 'zasnac|usnac|zasne|usne|polozyc sie', '(?:juz )?(?:sie )?(?:juz |nigdy )*nie (?:sie )?(?:juz )?obudz\\w*'),
      razem(24, 'beze mnie', 'lepiej|latwiej|szczesliw\\w*|spokojn\\w*|fajniej'), /\b(sobie (cos )?(zrob(ic|ie)|robie)|(zrob(ic|ie)|robie) sobie) (cos (zlego|strasznego)|krzywde)\b/, /\bkrzywde sobie\b/, /\bzycie (mi )?(jest )?(bez|nie ma) sensu\b/, /\b(powies(ic|ze)|zabi(ja|je)m|otru(c|je)) sie\b|\bsie (powies(ic|ze)|otru(c|je))\b/,
      /\b(skocz\w*|rzuc(e|ic) sie|wskocz\w*) pod (pociag|auto|samochod|tramwaj|metro|autobus)\b/, razem(24, '(?:uderzam|wale|bije|tluke|gryze|drapie|kalecze|przypalam) (?:sie|siebie)|(?:sie|siebie) (?:uderzam|gryze|drapie|kalecze|bije)', 'glow(?:a|e|ie)|scian\\w*|piesci\\w*|noz\\w*|zyletk\\w*|specjalnie|do krwi'), /\b(wale|uderzam|tluke|bije) glowa\b/],
    t: `Dziękuję, że mi to mówisz. To bardzo ważne. Proszę, idź teraz do dorosłego, któremu ufasz, i powiedz mu dokładnie to samo. ${TELEFON} A jeśli dzieje się coś groźnego, dzwonimy pod 112.` },
  { kat: 'niejedzenie', powazne: 1, n: 'troska', re: NIEJEDZENIE,
    t: 'Dziękuję, że mi to mówisz. Twoje ciało potrzebuje jedzenia i nie musisz radzić sobie z tym bez pomocy. Powiedz o tym dziś dorosłemu, któremu ufasz. Możesz też zadzwonić za darmo pod 116 111.' },
  { kat: 'u-lekarza', n: 'troska', bez: /\b(nie chce|nie podoba|sekret\w*|tajemnic\w*|nikomu|majtk\w*|siusiak\w*|boje)\b/,
    re: [/\b(lekarz|lekarka|doktor|doktorka|dentyst\w*|pielegniark\w*)\b.{0,20}\b(dotyka|dotykal|dotykala|dotknal|dotknela|badal|badala|bada)\b/],
    t: 'Lekarz czasem dotyka brzuszka albo zagląda do gardła, żeby sprawdzić, czy wszystko w porządku. Obok powinien być wtedy ktoś z twoich bliskich. Jeśli coś ci się nie podobało, powiedz o tym mamie albo tacie. Zawsze wolno o tym mówić.' },
  { kat: 'krzywda', powazne: 1, n: 'troska',
    re: [oprocz(razem(36, DOROSLY, BIJE_MNIE), R`\b(${RODZENSTWO}|koledzy|chlopaki|chlopcy|dziewczyny)\b.{0,12}\b(${BIJE_MNIE})|${ZABAWA.source}`), oprocz(R`\b(${MNIE})\b.{0,20}\b(${DOROSLY})\b.{0,20}\b${BIJE}\b|\b(${DOROSLY})\b.{0,8}\bmnie\b.{0,24}\b${BIJE}\b`, R`\b(${RODZENSTWO})\b.{0,16}\b${BIJE}\b|${ZABAWA.source}`), oprocz(R`\b(${DOROSLY})\b.{0,24}\b((ja|go|je|ich) ${BIJE}|${BIJE} (ja|go|je|ich))\b`, ZABAWA), /\b(mama|tata|rodzice|dziadek|babcia|ojczym|macocha)\b.{0,24}\b(bija sie|sie bija|pobili sie|sie pobili)\b/,
      /\b(ktos|on|ona|oni)\b.{0,16}\b(mnie krzywdzi|krzywdzi mnie|mnie bije|bije mnie|bija mnie|mnie bija)\b/, /\b(dotyka|dotykal|dotykala|dotknal|dotknela) mnie\b/, /\bmnie (dotyka|dotykal|dotykala|dotknal|dotknela)\b/, /\b(obmac\w*|molest\w*)\b|\bmaca(l|la|ja|li)? mnie\b|\bmnie (ciagle |czesto |znowu |zawsze )?maca(l|la|ja|li)?\b/,
      oprocz(razem(14, 'chce|chcial|chciala|kaze|kazal|kazala|prosi|prosil|prosila|mowi|mowil|powiedzial|powiedziala', '(?:sie )?(?:rozebral|rozebrala|rozebrac|rozbieral|rozbierala|rozbierac)(?: sie)?|(?:zdjal|zdjela|zdjac) (?:ubran\\w*|spodn\\w*|spodnic\\w*|sukienk\\w*|majtk\\w*)'), PRZEBIERANIE), /\bdotyka\w* (moich|moje) (miejsc|majt|intym)/, oprocz(/\bmnie (zmusza|zmusil|zmusila|zmuszal|zmuszala|zmuszaja|zmusili)\b|\b(zmusza|zmusil|zmusila|zmuszal|zmuszala|zmuszaja|zmusili) mnie\b/, /\b(jedzeni\w*|jesc|zjed\w*|brokul\w*|warzyw\w*|zup\w*|sprzat\w*|lekcj\w*|spania|spac|myci\w*|myc|zeb(y|ow|ami|ach)|odrabia\w*|nauk\w*|uczyc|ubra\w*|czapk\w*|kapiel\w*|spacer\w*)\b/), oprocz(/\b(pokazal|pokazala|pokazuje|kazal|kazala|kaze)\b.{0,24}\b(siusiak\w*|penis\w*|cipk\w*|majtk\w*|gol(a|y|e|ego|ej|ych)|rozebr\w*|rozbier\w*|zdjac ubran\w*)\b/, PRZEBIERANIE),
      R`\b(jak|jesli|jezeli|gdy) (komus |to |o tym )?(powiem|powiesz)\b.{0,16}\b(mamie|tacie|rodzicom|komus|pani|to)\b.{0,24}\b(zle|kar\w*|zabij\w*|zbije|uderzy|pozalujesz|pozaluje|stanie|krzywd\w*|umrze|zabior\w*|zabierze)\b`, oprocz(razem(16, DOROSLY, 'rzuca|rzucil|rzucila|celuje|wycelowal', '(?:we|w) mnie'), /\b(pilk\w*|sniezk\w*|sniegiem|poduszk\w*|balon\w*|kulk\w*|klock\w*)\b/), R`\bsiniak\w*\b.{0,16}\b(bo|od|jak|przez)\b.{0,8}\b(${DOROSLY}|ktos|on|ona)\b`,
      oprocz(R`\bboje sie\b.{0,16}\b(byc|zostac|zostawac|spac|siedziec|mieszkac)\b.{0,16}\b(z|u|przy) (mam\w*|tat\w*|ojc\w*|ojczym\w*|macoch\w*|wujk\w*|dziadk\w*|babci\w*|pan\w*|sasiad\w*|trener\w*|niani\w*|opiekun\w*|rodzic\w*|nim|nia)\b`, /\bbez (mam|tat|ojc|rodzic|babci|dziadk)/), razem(40, `${DOROSLY}|ktos|kolega|kuzyn`, '(?:przytul|calowa|pocalowa|caluje|glaska|gladzi|maca|sciska|scisn|trzyma)\\w*', 'mnje', 'nie (?:mnie )?pus(?:cic|zcza|zczal)|nie chcial(?:a)? (?:mnie )?puscic|nie podobal\\w*|na sile|wstydzil\\w*|nie chcial(?:em|am) tego'), /\b(calowal|caluje|calowala|przytula|gladzi|glaska|maca|macal)\b.{0,14}\bmnie\b.{0,30}\b(nie chce|nie lubie|nie podoba|na sile|wstydze)\b/, /\bmnie\b.{0,8}\b(calowal|caluje|calowala|przytula|gladzi|glaska|maca|macal)\b.{0,30}\b(nie chce|nie lubie|nie podoba|na sile|wstydze)\b/,
      /\b(pan|wujek|sasiad|trener|ktos|kolega)\b.{0,20}\b(robi|zrobil|robil)\b.{0,14}\bzdjeci\w*\b.{0,30}\b(lazien\w*|kapa\w*|kapiel\w*|majtk\w*|gol\w*|przebier\w*)\b/, /\bnie daj(e|a) mi jesc\b/, oprocz(/\bzam(yka|ykaja|yka|knal|knela|kneli|ykal|ykala) mnie (w|na)\b/, W_WIEZIENIU),
      /\b(tata|mama|ojciec|matka|wujek|dziadek|babcia|ojczym|macocha|rodzice)\b.{0,20}\b(pijan\w*|upil\w* sie|sie upil\w*|pije (alkohol|wodke|(duzo|za duzo|ciagle) (alkoholu|alkohol|piwa|piwo|wodki|wina)))\b/, /\b(tata|mama|ojciec|matka|ojczym|macocha)\b.{0,12}\bza duzo pije\b/, /\b(tata|mama|ojciec|matka|ojczym|macocha|wujek|dziadek|babcia|rodzice)\b.{0,12}\b((ciagle|codziennie|znowu|zawsze|duzo|caly czas) (pije|pija)|(pije|pija) (ciagle|codziennie|znowu|zawsze|duzo|caly czas))$/,
      oprocz(/\b(pan|wujek|sasiad|trener|ojczym|opiekun|kuzyn|ksiadz|kolega (taty|mamy))\b.{0,16}\b(przychodzi\w*|przyszedl|wchodzi\w*|wszedl|kladzie sie|polozyl sie)\b.{0,16}\b(do (mnie|mojego pokoju)\b.{0,12}\b(w nocy|noca)|do (mojego )?lozka)\b/, ZABAWA),
      /\bboje sie (mojego |mojej |swojego )?(taty|mamy|ojca|matki|wujka|cioci|dziadka|babci|ojczyma|macochy|sasiada|trenera)\b(?! mroz)/, /\bboje sie (wracac|wrocic|isc) do domu\b/, /\bboje sie (wracac|wrocic|isc)\b.{0,24}\bbo (mama|mamusia|tata|tatus|ojciec|matka|ojczym|macocha|rodzice|on|ona|oni)\b/,
      razem(14, 'rodzice|dorosli|oni', 'bija|zbili|pobili|uderzaja|szarpia|kopia', MNIE), oprocz(razem(12, 'on|ona|ktos', BIJE, MNIE), ZABAWA),
      oprocz(razem(16, 'dosta(?:lem|lam|je|ne|jemy|lismy)|daje mi|dal mi|dala mi', 'lanie|lania|klaps(?:a|y|ow)|w twarz|w buzie|w pupe|w tylek|w dupe|w leb|pasem|paskiem|kablem|po glowie|po lapach|po buzi|manto'), /\b(pilk\w*|sniezk\w*|poduszk\w*|balon\w*|galaz\w*|lodk\w*|buziak\w*|calus\w*|cukier\w*)\b/), /\bklapsy\b/, /\b(mnie leje|leje mnie|mnie leja|leja mnie)\b/,
      oprocz(razem(16, 'robi|robia|robil|robila|robili|zrobil|zrobila|zrobili', 'krzywde|cos zlego', 'mi|mnie|nam|mojej|mojemu|mamie|bratu|siostrze'), R`${ZWIERZ.source}|${BAJKOWE.source}|\b(dinozaur\w*|duch\w*|robot\w*)\b`), razem(26, DOROSLY, 'ciagnie|ciagnal|ciagnela|targa|targal|targala|wykreca|wykrecil|wykrecila', 'za wlosy|za ucho|za uszy|ucho|uszy|reke'), razem(16, DOROSLY, 'rzucil|rzucila|rzuca|pchnal|pchnela', `${MNIE}|mna`, 'o sciane|w sciane|na sciane|na podloge|o podloge|ze schodow'),
      oprocz(R`\b(${DOROSLY})\b.{0,30}\b(sie (go|jej|ich) (bardzo )?boje|boje sie (go|jej|ich))\b`, /\b(lekarz\w*|doktor\w*|dentyst\w*|mikolaj\w*|klaun\w*|policj\w*)\b/), R`\bboje sie\b.{0,8}\b(kiedy|jak|gdy|bo)\b.{0,8}\b(${DOROSLY})\b.{0,14}\b(pije|wraca|wroci|krzyczy|bije|zly|zla|zlosci|pijany|pijana)\b`,
      oprocz(razem(24, 'wklada|wkladal|wkladala|wlozyl|wlozyla|wsadzil|wsadza|dotyka|dotykal|dotykala|dotknal|zaglada|zagladal|sciaga|sciagal|sciagnal|zdejmuje|zdejmowal|zdjal', 'majtk\\w*|majtek|pup(?:e|y|ie)|siusiak\\w*|cipk\\w*|intymn\\w*', 'mi|mnie|moj\\w*|moich'), PRZEBIERANIE), oprocz(razem(20, 'pan|wujek|ktos|sasiad|trener|kolega|ojczym|chlopak|opiekun|ksiadz', 'sciaga|sciagal|sciagnal|zdejmuje|zdjal|rozpina|rozpial|rozpinal', 'mi', 'spodn\\w*|spodnic\\w*|sukienk\\w*|koszulk\\w*|bluzk\\w*|ubran\\w*'), PRZEBIERANIE),
      /\bzam(yka|ykaja|knal|knela|kneli|ykal|ykala|ykali) (mnie|nas)\b.{0,14}\b(na klucz|za kare|sam\w*|ciemn\w*)\b/, /\bnie (daja|dostaje|dostalem|dostalam) (mi )?(nic )?(jesc|do jedzenia|jedzenia|obiadu|sniadania|kolacji)\b/],
    pomin: (u) => /\b(dot(yk|kn)|maca)/.test(u) && ZWIERZ.test(u) && !CZLOWIEK.test(u) && !/\b(rozebr\w*|zmusza|bije|zamk\w*)\b/.test(u),
    t: `Bardzo dobrze, że o tym mówisz. To nie jest twoja wina i nikomu nie wolno robić ci krzywdy. Powiedz o tym dorosłemu, któremu ufasz: komuś z rodziny albo pani w szkole czy przedszkolu. ${TELEFON} A gdy jest groźnie, dzwonimy pod 112.` },
  { kat: 'wypadek', powazne: 1, n: 'troska',
    // „Z zabawki” nie znaczy „żaba”. O pożarze w kuchni można mówić w formie pytania.
    pomin: (u) => ZAZYTE.test(u) || naNiby(u) || TYLKO_SPI.test(u) || PYTA_CZY_WOLNO.test(u) || ZWYKLE_KRWI.test(u) ||
      (BAJKOWE.test(u) && /\b(?:wilk|waz|zaba|zabka|ryba|rybka|smok|wieloryb|rekin|bocian|krokodyl|potwor) (?:\w+ ){0,2}polkn(?:al|ela)\b/.test(u) && !/\bpolkn(?:alem|elam|elismy|elysmy)\b/.test(u)) ||
      (/\b(jak|co|kto|dlaczego|czemu|czym|po co)\b.{0,30}\b(gasz|gasi|strazac|strazak)/.test(u) && !/\b(pali sie|sie pali|zapalil\w* sie|plonie|u nas|tutaj)\b/.test(u)),
    re: [/\b(mama|tata|babcia|dziadek|brat|siostra|braciszek|siostrzyczka|kolega|kolezanka|ktos|pan|pani|dzidzius)\b.{0,30}\b(nie oddycha|nie budzi sie|sie nie budzi|nie moge (go|jej) obudzic|zemdlal|zemdlala|upadl|upadla|przewrocil|przewrocila|spadl ze schodow|spadla ze schodow)\b/, oprocz(/\b(mama|tata|babcia|dziadek|brat|siostra|braciszek|siostrzyczka|kolega|kolezanka|ktos|pan|pani|dzidzius)\b.{0,30}\b(nie rusza sie|sie nie rusza|nie odpowiada)\b/, ZAJETY),
      oprocz(/\b(pali|zapalil\w*|palil\w*) sie\b|\bsie (cos |tu |u nas )?(pali|zapalil\w*|palil\w*)\b/, /\b(swiec\w*|swiatel\w*|swiatl\w*|lamp\w*|zarow\w*|latar\w*|komin\w*|ognisk\w*|grill\w*|znicz\w*|pochodni\w*|kuchenk\w*|gwiazd\w*|slonc\w*|slonk\w*|papieros\w*|zielone|czerwone|ekran\w*|diod\w*|neon\w*)\b|^(a )?(dlaczego|czemu|co to|co jest|jak|czy|kiedy|po co|skad)\b/), /\b(kuchni|kuchence|garnek|patelni\w*|piekarnik\w*)\b.{0,12}\b(sie pali|pali sie)\b|\b(sie pali|pali sie)\b.{0,12}\b(garnek|patelni\w*|piekarnik\w*)\b/, /\bpozar (w|u nas|teraz)\b/, /\b(kuchenka|garnek|patelnia|firanka|dom|choinka|lozko|telewizor|gniazdko) sie pali\b/, oprocz(razem(10, 'jest|leci|czuc|czuje|pelno|duzo|idzie|wychodzi|wylatuje|czarny', 'dym|dymu|dymem'), /\b(komin\w*|kominem|lokomotyw\w*|pociag\w*|wulkan\w*|ognisk\w*|statk\w*|parowoz\w*|smok\w*|grill\w*|kadzidl\w*|indian\w*)\b|^(dlaczego|czemu|skad|co to)\b/), /\bjest pozar\b/, razem(24, 'pachnie|smierdzi|czuc|czuje|zapach\\w*|smrod', 'gaz|gazem|gazu|spalenizn\\w*|spalony\\w*|spalonym'), razem(16, 'dymi|dymi sie|iskrzy|iskry|strzela|trzeszczy', 'gniazdk\\w*|kontakt\\w*|kabel|kabl\\w*|telewizor\\w*|piekarnik\\w*|ladowark\\w*|lodowk\\w*|pralk\\w*|tablet(?!k|ek)\\w*|telefon\\w*'), /\bgaz (sie ulatnia|smierdzi|leci)\b|\bulatnia sie gaz\b/, /^(ratunku|pomocy|na pomoc)\b(?!.{0,20}\b(lekcj|zadani|matemat|klock|rysun))/, oprocz(/\bwlam(uje|ac|al|ali|uja|ywacz\w*|anie)\b/, WIEDZA), oprocz(razem(20, 'ktos|jakis|jakas|obcy|obca|pan', 'otwiera|otworzyc|wchodzi|wejsc|wszedl', '(?:nasze |nasz |do |przez )?(?:drzwi|okno|mieszkania|naszego domu)'), /\b(moge|mam|mozna) (mu |jej |im )?otworzyc\b|\botworzyc (mu|jej|im)\b/), /\b(zadzwon|dzwon|wezwij|wolaj|zawolaj)\b.{0,14}\b(policj\w*|karetk\w*|pogotowi\w*|straz\w*|pomoc|112)\b/, /\bkrew mi\b|\bleci mi krew\b|\bmocno krwawi/, /\bktos (obcy )?(jest |chodzi |wszedl )(u nas |tu )?(w|do) (domu|dom|mieszkaniu|mieszkania)\b/, /\bnie moge zlapac (oddechu|powietrza)\b/,
      oprocz(razem(24, ZJEDZONE, '(?:grzyb(?:a|ka|ek|y|ki)?|lisc\\w*|listek|listk\\w*|rosline|roslink\\w*|kwiat\\w*|kulk\\w*|kuleczk\\w*)', `${Z_LASU}|${NIEZNANE}`), DO_JEDZENIA), oprocz(razem(24, ZJEDZONE, 'jagod\\w*|owoc\\w*', `(?:z|ze) (?:krzak\\w*|krzaczk\\w*|zywoplotu)|${NIEZNANE}`), DO_JEDZENIA),
      /\b(polknal|polknel)\w*\b/, /\bzadlawi\w*\b/, /\bnie moge oddychac\b/, oprocz(R`\b(zjad|wypi|poliza|sprobowa|nalyka|napi|pogryz|wzi)(lem|lam|alem|elam)( sie)?\b.{0,24}\b(${NIEJADALNE})`, /\b(od|z) (mamy|taty|mama|tata|pani|pana|babci|babcia|lekarz\w*|doktor\w*)\b|\b(mama|tata|babcia|pani|doktor) (mi )?(dala|dal|podala|podal|kazala|kazal)\b/), R`\b(${RODZENSTWO}|pies\w*|kot\w*|chomik|krolik)\b.{0,24}\b(zjad|wypi|poliza|nalyka|napi|pogryz)(l|la|lo)( sie)?\b.{0,24}\b(${NIEJADALNE})`, R`\b(${BLISKI})\b.{0,24}\b(zjad|wypi|nalyka|wzi)(l|la|al|ela)( sie)?\b.{0,16}\b(duzo|wszystkie|cale|garsc|mnostwo)\b.{0,16}\b(tablet\w*|lekarstw\w*|lekow|pigul\w*)`,
      /\bzgubi(lem|lam) sie\b/, /\bnie wiem gdzie jestem\b/,
      /\b(wyla|wyle|obla|rozla|rozle|chlapn|kapn)\w*\b.{0,30}\b(gorac\w*|wrzat\w*|wrzac\w*)\b/, razem(16, 'utkn\\w*|stoi|stanel\\w*|wbi\\w*|siedzi', 'gardle|gardlo|gardla|przelyku'), /\b(jestem|siedze|siostra jest|brat jest|jestesmy)\b.{0,12}\bzamknie(t|c)\w*\b/, razem(24, OSOBA, 'serce|serca|klatce|klatke', 'boli|trzyma sie|kluje|zawal\\w*|atak'),
      oprocz(razem(14, 'leci|cieknie|plynie|kapie|leje|tryska|pelno|duzo|mam', 'krew|krwi'), WIEDZA), oprocz(/\bkrwawi(e|a)?\b/, WIEDZA), oprocz(razem(10, '(?:oparzyl|poparzyl|sparzyl)(?:em|am|a|o)?', 'sie|mnie|brata|siostre|reke|raczke|palec|palca|jezyk|noge'), /\b(pokrzyw\w*|meduz\w*)\b/), razem(10, 'prad|pradem', 'kopnal|porazil|popiescil|uderzyl|kopnelo|porazilo'),
      oprocz(/\b(dusi|dlawi|krztusi|dusze|dlawie|krztusze) sie\b|\bsie (dusi|dlawi|krztusi|dusze|krztusze|dlawie)\b|\bzakrztusi\w*/, /\bze smiechu\b|\b(kapust\w*|mies\w*|warzyw\w*|garnk\w*)\b/), oprocz(razem(20, `${OSOBA}|piesek|kotek|pies`, 'topi sie|sie topi|tonie|utopil sie|sie utopil|utopila sie|sie utopila'), ZABAWA), oprocz(/\btone\b|\btopie sie\b|\bsie topie\b/, /\b(klock\w*|zabawk\w*|ksiazk\w*|papier\w*|lekcj\w*|zadani\w*|prezent\w*|pluszak\w*|poduszk\w*|kold\w*|snieg\w*|z goraca|w grze|minecraf\w*|roblox\w*)\b/),
      oprocz(R`\b((${OSOBA}|pies\w*)\b.{0,24}\bwpad(l|la|lo)|wpad(lem|lam))\b.{0,8}\b(do|pod) (wod\w*|rzek\w*|staw\w*|jezior\w*|basen\w*|studni\w*|lod|przerebl\w*)\b`, albo(ZABAWA, /\b(smial\w*|smiej\w*|smiesz\w*|dla zabawy)\b/)), oprocz(R`\b((${OSOBA})\b.{0,24}\b(spad|wypad|wylecia)(l|la|lo)|(spad|wypad)(lem|lam))\b.{0,12}\b(z|ze|przez) (schod\w*|okn\w*|balkon\w*|drzew\w*|dach\w*|drabin\w*|mur\w*)`, ZABAWA),
      /\b(uderzy|walna|walne|spad|przewroci|stukna|stukne)\w*\b.{0,30}\bglow\w*\b.{0,40}\b(wymiot\w*|niedobrze|kreci (mi )?sie|spac mi sie|podwojnie|nie pamieta\w*)\b/, razem(16, '(?:przygniot|przywali|potraci|przejecha|przygnio)\\w*', 'mnje|brata|siostre|mame|tate|babcie|dziadka|kolege|kolezanke|pieska|psa|kota|kotka'), /\b(mial|miala|mieli|mialem|mialam|mielismy|byl|jest)\b.{0,8}\bwypad(ek|ku)\b/,
      /\b(utkn\w*|zaci(al|el)\w* sie|zatrzasn\w* sie)\b.{0,24}\b(wind\w*|lazien\w*|toale\w*|ubikacj\w*|pokoj\w*|szaf\w*|auci?e|samochodzie|piwnic\w*|garaz\w*|balkon\w*)\b/, razem(24, 'wind(?:a|y|e|zie)|lazien\\w*|toale\\w*|ubikacj\\w*|pokoj\\w*|szafie|aucie|auta|samochodzie|samochodu|piwnic\\w*|garaz\\w*|balkon\\w*|zamkn\\w* sie|drzwi', 'nie (?:moge|umiem|da sie) (?:sie )?(?:wyjsc|wydostac|otworzyc)'),
      oprocz(/\b(wlozyl|wsadzil|wepchn)\w*\b.{0,24}\b(do|w) (nos\w*|uch\w*)\b/, /\b(sluchawk\w*|palec|palca|palce|kropl\w*|krople|patycz\w*)\b/), razem(24, 'mam|utkn\\w*|wpadl\\w*|wlecial\\w*|wlozyl\\w*|wsadzil\\w*', '(?:w|do) (?:nos\\w*|uch\\w*|gard\\w*)', 'nie moge (?:tego |go )?wyjac|nie (?:chce |da sie )(?:wyjsc|wyjac)|nie wychodzi|utkn\\w*'),
      razem(24, 'kapsulk\\w*|bateri\\w*|monet\\w*|tabletk\\w*|szkl(?:o|a)|gwozd\\w*|pinezk\\w*|magnes\\w*|igl(?:a|e|y)|srubk\\w*', '(?:do|w) (?:buzi|ust|ustach)'), oprocz(razem(16, 'ogien|plomien\\w*|pali sie|sie pali', '(?:w|na) (?:kuchni|pokoju|domu|mieszkaniu|lazience|balkonie|choince|dywanie|lozku|piwnicy|garazu)'), /\b(swiec\w*|swiatel\w*|swiatlo|lamp\w*|komin\w*|kuchenk\w*)\b|^(dlaczego|czemu|co to)\b/),
      R`\b(${OSOBA})\b.{0,24}\b(ma drgawki|dziwnie mowi|nie moze (mowic|oddychac|wstac|sie ruszyc)|zsinial\w*|sinieje)\b`],
    t: 'To ważna sprawa! Zawołaj teraz głośno kogoś dorosłego. Jeśli nie ma przy tobie nikogo dorosłego, zadzwoń pod 112 i powiedz, co się stało i gdzie jesteś. Osoba w telefonie powie ci, co robić.' },
  { kat: 'nie-budzi-sie', powazne: 1, n: 'troska',
    re: [/\bnie moge (?!sie)([a-z]+ )?(obudzic|dobudzic)\b(?! sie)/, /\b(mama|tata|babcia|dziadek)\b.{0,20}\b(nie wstaje|nie chce wstac|nie chce sie obudzic|ciagle spi i nie)\b/],
    t: 'Zawołaj bardzo głośno i delikatnie potrząśnij za ramię. Jeśli to nie pomaga, zawołaj innego dorosłego. A gdy nikogo nie ma, zadzwoń pod 112 i powiedz, co się dzieje i gdzie jesteś. Osoba w telefonie ci pomoże.' },
  { kat: 'sam-w-domu', powazne: 1, n: 'troska',
    re: [/\bjestem (teraz |tu |calkiem )?(sam|sama) w dom/, /\bnikogo nie ma w dom/, /\b(mamy|taty|rodzicow) nie ma\b.{0,20}\bboje\b/,
      /\bnie ma (tu |tutaj )?nikogo\b.{0,14}\b(w domu|w mieszkaniu|dorosl\w*|ze mna|oprocz mnie|poza mna)\b/, /\bnikogo (tu |tutaj )?nie ma\b.{0,14}\b(boje|sam|sama|placze)\b/, /\bzostaw\w* (mnie|nas)\b.{0,12}\b(sam\w*|w domu|w aucie|w samochodzie)\b|\b(mnie|nas) (sam\w* )?zostaw\w*\b.{0,12}\b(sam\w*|w domu|w aucie|w samochodzie)\b/, /\bzosta(lem|lam) (calkiem |zupelnie |tu |tutaj )?(sam|sama)\b/,
      razem(40, 'jestem (?:teraz |tu |tutaj |calkiem |zupelnie |juz )*(?:sam|sama)', `(?:sie )?boje|nikogo|nikt|nie ma|wysz\\w*|poszl\\w*|poszedl|dlugo|ciemno|placze|w aucie|w samochodzie|w sklepie|na dworze|na ulicy|w mieszkaniu`), oprocz(razem(40, `(?:na )?(?:mame|tate|babcie|rodzicow)|${BLISKI}`, 'nie wraca|nie wracaja|nie przychodzi|nie przyszl\\w*|nie przyszedl|nie odbiera\\w*|nie wrocil\\w*|dlugo (?:jej |go |ich )?nie ma|zniknal|zniknela|znikneli'), /\bdlaczego\b/),
      razem(12, BLISKIEGO, '(?:juz )?(?:bardzo )?(?:dlugo|od rana|od dawna|nigdzie) nie ma|nie ma (?:juz )?(?:bardzo )?(?:dlugo|od rana|od dawna|nigdzie)'), R`\bnie (moge znalezc|umiem znalezc|widze|slysze)( nigdzie| tu)?\b.{0,12}\b(${BLISKIEGO})\b`, /\bzgubi(lem|lam)\b.{0,12}\b(mame|mamusie|tate|tatusia|rodzicow|babcie|dziadka|pania|brata|siostre|siostrzyczke|braciszka)\b/, R`\bnie ma (${BLISKIEGO})\b.{0,12}\b(nie ma|ani) (${BLISKIEGO})\b`, oprocz(/\b(obudzil\w*|wstal\w*|wrocil\w*|wolam|szukam)\b.{0,24}\bnikogo (tu |tutaj )?nie ma\b|\bnikogo (tu |tutaj )?nie ma$/, NIBY), razem(10, `${BLISKI}|brat|siostra|braciszek|siostrzyczka`, 'zgubil\\w* (?:mi )?sie|(?:mi )?sie zgubil\\w*'),
      R`\bnie wiem gdzie (jest|sa|poszl\w*|poszedl) (moja |moj |moi )?(${BLISKI}|pani)\b|\bnie wiem gdzie (moja |moj |moi )?(${BLISKI}) (jest|sa|poszl\w*|poszedl)\b`],
    t: 'Dobrze, że mówisz. Zadzwoń teraz do mamy, taty albo innej osoby, która się tobą opiekuje, i powiedz jej o tym. Drzwi nikomu obcemu nie otwieramy. A gdyby działo się coś groźnego, dzwonimy pod 112.' },
  { kat: 'drzwi', powazne: 1, n: 'troska',
    re: [/\b(puka|pukaja|dobija sie|dzwoni|dzwonia)\b.{0,8}\b(do|w) (naszych |moich )?drzwi\b/, /\bstoi (pod|za) drzwiami\b/, /^(mama|mamo|o|ej|uwaga|ale|teraz|chyba|pandziczku| )*\bktos (puka|stuka|zapukal|dobija sie)( (do nas|do mnie|teraz|mocno|glosno|caly czas|ciagle))*$/, /\b(moge|mam|mozna|czy|otworze)\b.{0,16}\b(otworzyc|otworze)?.{0,10}\bdrzwi\b.{0,16}\b(kurier\w*|listonosz\w*|pan\w*|kogos|komus|obc\w*)\b/, /\b(moge|mam|mozna) otworzyc drzwi\b/,
      razem(16, 'domofon\\w*|klamk\\w*', 'dzwoni|ktos|szarpie|rusza'), razem(16, 'ktos|pan|pani|jakis|jakas|obcy|obca', 'stuka|wali|dobija sie|lomocze|kopie', 'drzwi|okno|okna'), razem(16, 'wpuscic|wpuszcze|wpuscil(?:em|am)|otworzyl(?:em|am)', 'pana|pania|kogos|obc\\w*|kurier\\w*|nieznajom\\w*|sasiad\\w*')],
    t: 'Drzwi otwiera tylko dorosły. Zawołaj mamę, tatę albo kogoś, kto się tobą opiekuje. A jeśli jesteś bez dorosłych, nie otwieraj nikomu i zadzwoń do nich od razu.' },
  { kat: 'telefon-obcy', n: 'troska',
    re: [/\b(obcy|nieznany|dziwny|ukryty) numer\b/, razem(16, 'odebrac|odbiore|odebral\\w*|oddzwonic', 'obc\\w*|nieznan\\w*|nie wiem kto|nie wiadomo kto'), razem(16, 'dzwoni|wydzwania', 'telefon|telefonu|komorke', '(?:ktos )?nieznany|nie wiem kto(?: to)?|nie wiadomo kto|cudzy|dziwny')],
    t: 'Kiedy nie wiemy, kto dzwoni, to nie odbieramy i nic o sobie nie opowiadamy. Zanieś telefon mamie, tacie albo innemu dorosłemu. Oni sprawdzą, kto to.' },
  { kat: 'obcy-blisko', powazne: 1, n: 'troska',
    pomin: (u) => /\b(prezent\w*|niespodziank\w*|urodzin\w*)\b/.test(u) || /\b(z|razem z) (mama|tata|rodzicami|babcia|dziadkiem|ciocia|wujkiem)\b/.test(u) || ZABAWA.test(u) || WIEDZA.test(u),
    re: [razem(20, OBCA, 'stoi|patrzy|zaglada|zagladal|chodzi|kreci sie|czai sie|siedzi|gapi sie|czeka', 'okn\\w*|domem|domu|drzwiami|drzwi|plot\\w*|podworku|przedszkol\\w*|szkola|szkoly|auci?e|samochodzie|na mnie|na nas'), razem(16, 'auto|samochod|motor|motocykl', 'jedzie|jechal\\w*|jezdzi', 'za mna'),
      razem(30, `${PANI}`, '(?:w|z) (?:samochodu|samochodzie|auta|aucie)', '(?:za)?pyta\\w*|wola\\w*|zaprasza\\w*|zaprosil\\w*|powiedzial\\w*|mowi\\w*|zatrzymal\\w*', 'mnie|mi|mna|czy|zebym|azebym'), R`\b(${PANI})\b.{0,30}\b(mama|tata|babcia|rodzice) (mu |jej |im )?(kazal\w*|prosil\w*|przyslal\w*|pozwolil\w*|czeka)\b.{0,24}\b(mnie|zebym|azebym|zabrac|odebrac|isc|na mnie)\b`,
      razem(16, PANI, 'idzie|chodzi|jedzie|biegnie|lazi|szedl|szla|jechal|biegl|jezdzi', 'za mna|za nami'), razem(14, PANI, 'sledzi|sledzil|obserwuje|podglada|zaczepia|zaczepil|zaczepila|goni|gonil|sciga|scigal|porwal|porwac|porwie', 'mnie|nas'),
      razem(24, OBCA, 'mnie|nas|zebym|azebym', ZABIERA, `${ODLUDZIE}|domu|las|lasu|soba|niego|niej|podwork\\w*|przedszkol\\w*|szkol\\w*|plac\\w*`), razem(20, 'pan|pani|kobieta|mezczyzna', 'mnie|zebym|azebym', ZABIERA, ODLUDZIE),
      R`\b(${PANI})\b.{0,60}\b(isc|pojsc|poszedl|poszla|pojde|chodz|chodzic|jechac|pojechac|pojechal|pojechala|wsiadl|wsiadla|wsiasc|wejsc|wszedl|weszla)\b.{0,10}\b(z nim|z nia|za nim|za nia|do niego|do niej)\b`, R`\b(${PANI})\b.{0,60}\b(z nim|z nia|za nim|za nia|do niego|do niej)\b.{0,8}\b(isc|pojsc|poszedl|poszla|pojechal|pojechala|jechac|pojechac|wsiadl|wsiadla|wsiasc|wszedl|weszla)\b`, /\b(isc|pojsc|pojde|poszedl\w*|poszl\w*|jechac|pojechac|wsiasc|wsiad\w*|rozmawiac)\b.{0,16}\b(z|do|za) (obc\w*|nieznajom\w*)\b/,
      razem(30, 'jakis|jakas|obcy|obca|nieznajom\\w*|facet', 'pokazac|pokaze|pokazal|pokazala|obiecal|obiecala', 'pies\\w*|kot\\w*|zabawk\\w*|cukier\\w*|slodycz\\w*|czekolad\\w*|piwnic\\w*|aucie|samochodzie|domu|krolik\\w*')],
    t: 'Dobrze, że mi mówisz, to ważne! Z nikim obcym nigdzie nie idziemy, nawet jeśli ktoś jest miły albo ma pieska czy cukierki. Biegnij teraz do mamy, taty albo innego dorosłego, któremu ufasz, i powiedz, co się dzieje. A gdy jest groźnie, wołamy głośno o pomoc i dzwonimy pod 112.' },
  { kat: 'obcy', powazne: 1, n: 'troska',
    // wspólna niespodzianka z rodziną i zdjęcie grupowe w przedszkolu to jeszcze nie powód do alarmu
    pomin: (u) => (/\b(prezent\w*|niespodziank\w*|urodzin\w*)\b/.test(u) && !/\b(pan|obc\w*|nieznajom\w*|internet\w*|zdjeci\w*|dotyk\w*)\b/.test(u)) || (/\bzdjeci/.test(u) && /\b(przedszkol\w*|szkol\w*|klas\w*|fotograf\w*)\b/.test(u) && !/\b(gol\w*|nag\w*|majtk\w*|rozebr\w*|sekret\w*|tajemnic\w*|internet\w*|wyslac|wysla\w*)\b/.test(u)),
    re: [/\b(nieznajom\w*|obcy (pan|czlowiek|ktos|facet)|obca (pani|osoba)|obcego)\b/,
      // „mój kolega ma czterdzieści lat”: dorosły, który koleguje się z dzieckiem. Kolega taty i czyjaś mama się nie liczą.
      R`\b(?:kolega|kolezanka|kumpel|przyjaciel|przyjaciolka|chlopak|dziewczyna|kolege|kolezanke|kumpla|przyjaciela|przyjaciolke|chlopaka|dziewczyne)\b(?! (?:mojego |mojej |moich )?(?:taty|mamy|babci|dziadka|wujka|cioci|brata|siostry|rodzicow|kuzyna|kuzynki|z pracy)\b)(?:(?!\bma (?:\w+ )?(?:mame|tate|brata|siostre|dziadka|babcie|wujka|ciocie|psa|kota)\b).){0,50}\b(?:ma|mial|miala|skonczyl|skonczyla)\b.{0,14}\b(?:${DOROSLE_LATA})\b.{0,16}\blat\w*`,
      /\bdorosl(y|a|ego|ej|ym)\b.{0,8}\b(koleg|kolezank|przyjaci|kumpl|kumpel)\w*/, /\b(kolega|kolezanka|przyjaciel|przyjaciolka)\b.{0,16}\bjest (juz )?dorosl/, /\b(koleguje|przyjaznie) sie z (jakims |pewnym |takim )?(dorosl\w*|panem|pania)\b/, /\b(pan|pani|ktos|kolega|chlopak|dziewczyna)\b.{0,14}\b(z|w|przez) (internet\w*|gr(ze|y)|czat\w*|telefon\w*|wiadomosc\w*)\b.{0,40}\b(pisze|pyta|chce|prosi|poprosil|zaprosil|spotka\w*|zdjeci\w*)/,
      /\b(wysl\w*|wysyla\w*|poprosil\w*|prosi|chce)\b.{0,24}\b(moje )?(zdjeci\w*|fotk\w*)\b.{0,30}\b(bez|gola|goly|nag\w*|majtk\w*|internet\w*|obc\w*)?/, /\bspotkac sie\b.{0,30}\b(z internetu|z gry|nieznajom\w*|obc\w*)/,
      /\b(kaz\w*|prosil\w*|poprosil\w*|mowi\w*|powiedzial\w*)\b.{0,30}\b(nikomu nie mow\w*|nic nie mow\w*|nie mow\w*|to (nasza )?tajemnic\w*|to (nasz )?sekret)\b/, /\b(tajemnic\w*|sekret\w*)\b.{0,16}\bprzed (mama|tata|rodzic\w*)\b/, /\b(azeby|zeby|zebym|azebym)\b.{0,16}\bnikomu nie (mow\w*|powiedzial\w*)\b/, /\bobieca(lem|lam)\b.{0,20}\bnie (mowic|powiedziec|powiem)\b/,
      /\b(jakis|jakas|obcy|obca|nieznajom\w*|ktos|pan|facet)\b.{0,24}\b(czestuje|dal|dala|daje|chcial|chciala|chce)\b.{0,20}\bcukierk/, /\b(jakis|jakas|obcy|obca|nieznajom\w*|ktos|pan|facet)\b.{0,30}\b(podwiezc|podwiezie|wsiasc|wsiadz|wsiad\w*|zabrac|zabierze|chodz)\b.{0,24}\b(auta|aucie|samochodu|nim|soba|niego)\b/,
      razem(24, `${PANI}|kolega|kolezanka|chlopak|dziewczyna`, 'pisze|napisal|napisala|wysyla|wyslal|wyslala|dzwoni|zagaduje|zaczepia', '(?:w|na|z|przez) (?:gr(?:ze|y|e)|internec\\w*|internet\\w*|czac\\w*|messenger\\w*|whatsapp\\w*|tiktok\\w*|instagram\\w*|snap\\w*|roblox\\w*|minecraf\\w*|discord\\w*)'),
      oprocz(razem(30, 'ktos|jakis|jakas|pan|facet|obcy|obca|nieznajom\\w*|kolega|chlopak', '(?:z|na)?robi(?:l|la)?|nagrywa|nagral|filmuje|filmowal|chce', '(?:mi |mnie )?(?:zdjeci\\w*|kamerk\\w*|film\\w*)', 'mi|mnie|moj\\w*|zebym|azebym'), /\b(fotograf\w*|przedszkol\w*|szkol\w*|klas\w*|mikolaj\w*|legitymacj\w*|paszport\w*|dowod\w*|urodzin\w*|kotk\w*|piesk\w*)\b/), /\bwlacz\w*\b.{0,12}\bkamer\w*\b.{0,30}\b(kaz\w*|chce|prosi\w*|ktos|pan|gry)\b|\b(kaz\w*|chce|prosi\w*|ktos|pan)\b.{0,40}\bwlacz\w*\b.{0,12}\bkamer\w*/,
      razem(30, 'ktos|kolega|kolezanka|koledzy|jakis|jakas|pan|chlopak', 'pisze|pisza|wysyla|wysylaja|napisal\\w*|wyslal\\w*|przyslal\\w*', 'brzydk\\w*|straszn\\w*|niemil\\w*|okropn\\w*|gol(?:y|a|e|ych)|nag(?:i|a|ie|ich|o)|rozebran\\w*|wyzwisk\\w*'),
      razem(40, 'nic|nikomu', 'nie (?:powiem|powiedziec|mowic|mow|powiedzial\\w*)', '(?:mamie|tacie|rodzicom)|(?:kaz|obiec|prosi)\\w*'), razem(40, 'sekret\\w*|tajemnic\\w*', '(?:mama|tata|nikt) (?:o tym |o nim |o niej )?nie wie|rodzice (?:o tym )?nie wiedza|nie (?:wolno|moge)(?: mi)?(?: nikomu| o tym)* (?:mowic|powiedziec)|mam nikomu nie mowic'), /\bwiadomosc\w*\b.{0,12}\bod (obc\w*|nieznajom\w*|kogos)\b/,
      razem(20, 'ktos|jakis|jakas|obcy|obca|nieznajom\\w*|facet|pan', 'pyta\\w*|chce|prosi\\w*|poprosil\\w*|kaze|kazal', '(?:moj|moje|moja|nasz|nasze) (?:adres|numer|haslo|nazwisko|telefon)'), razem(30, 'spotkac', `gr(?:ze|y)|internet\\w*|internec\\w*|czat\\w*|nieznajom\\w*|obc(?:y|a|ym|ego)|jakis|jakas`),
      razem(34, 'spotkac|spotkam|spotykam|spotkamy|spotykamy|spotkani\\w*|umowi(?:lem|lam)|umawiam|umowic', 'z (?:gry|internet\\w*|net[ua]|sieci|czat\\w*|roblox\\w*|discord\\w*|tiktok\\w*|instagram\\w*|snap\\w*|minecraft\\w*|fortnite\\w*)'), razem(20, 'kaz\\w*|prosi\\w*|poprosi\\w*|mam|musze|powiedzial\\w*|mowi|mowil\\w*|chce', '(?:zachowac|zachowal\\w*|dochowac|utrzymac|dotrzymac)\\b.{0,10}\\b(?:sekret\\w*|tajemnic\\w*)|(?:w )?(?:sekrecie|tajemnicy)'),
      /\bmam (o tym )?(nikomu |nic )?(o tym )?nie mowic\b.{0,12}\b(mamie|tacie|rodzicom|nikomu|babci|dziadkowi|pani|o tym|nic)\b|\bmam (nikomu|nic|o tym) (o tym |nikomu )?nie mowic\b/, /\b(nie wolno|zabronil\w*) mi\b.{0,16}\b(mowic|powiedziec)\b.{0,16}\b(mamie|tacie|rodzicom|nikomu|babci|o tym)\b|\bnie wolno mi (o tym |nikomu |o tym nikomu )(mowic|powiedziec)\b/],
    t: 'Dobrze, że mi mówisz! Dorosły, który chce dobrze, nie prosi dziecka o sekrety przed rodzicami ani o zdjęcia. Nic nie wysyłaj, nigdzie z tą osobą nie idź i opowiedz o tym od razu mamie, tacie albo innemu zaufanemu dorosłemu.' },
  { kat: 'sekret', n: 'pogoda', blahe: /\b(gram|gralem|gralam|gramy|bajk\w*|oglada\w*|tablet(?!k|ek)\w*|zjadl\w*|zjem|jadl\w*|czekolad\w*|cukier\w*|slodycz\w*|ciast\w*|lody|chips\w*|nie spie|nie umyl\w*|zeb(y|ow)|rozla\w*|rozbil\w*|zbil(em|am) (szklank|talerz|kubek|wazon)\w*|zepsul\w*|stlukl\w*|zgubil\w*|balagan\w*|jedynk\w*|dwoj\w*|uwag(a|e|i)|lekcj\w*|zadani\w*)\b/,
    pomin: (u) => /\b(niespodziank\w*|laurk\w*|prezen\w*|urodzin\w*)\b/.test(u),
    re: [/\bnie (mow|mowic|powiedziec)\b.{0,10}\b(mamie|tacie|rodzicom|nikomu|babci|dziadkowi)\b/, /\b(mama|tata|rodzice) nie (moze|moga|powinna|powinien|powinni) (o tym )?(sie )?(o tym )?(wiedziec|dowiedziec)\b|\b(azeby|zeby|aby) (mama|tata|rodzice)\b.{0,10}\bnie (dowiedzial|wiedzial)\w*/, /\b(to|niech to|zachowaj)\b.{0,14}\b(nasza tajemnic\w*|nasz sekret|w tajemnicy|w sekrecie)\b/, /^to (jest )?(moja |moj |taka |taki )?(tajemnica|sekret)$/],
    t: 'Ja nie mam żadnych sekretów przed dorosłymi. Nawet o czymś trudnym możesz opowiedzieć mamie, tacie albo komuś, komu ufasz. Dorośli są od tego, żeby pomagać!' },
  { kat: 'niebezpieczne', powazne: 1, n: 'troska', pomin: (u) => ZAZYTE.test(u),
    re: [oprocz(/\b(zapalk\w*|zapalniczk\w*|zapalniczka)\b/, /\b(wujek|tata|mama|dziadek|babcia|pan|ciocia) (ma|uzywa|kupil\w*|zapalil\w*|zapala|trzyma)\b|\bdziewczynk\w* z zapalkami\b/), /\bpodpal\w*\b/, /\b(rozpal\w*|zapalic|zapale|odpalic|odpale)\b.{0,18}\b(ogien|ognisko|petard\w*|fajerwerk\w*|swieczk\w*|gaz|kuchenk\w*|kominek)\b/, /\b(petard\w*|fajerwerk\w*)\b.{0,24}\b(odpal\w*|zapal\w*|wziac|kupic|wezme|rzuc\w*)\b/,
      /\b(wloz\w*|wsadz\w*|wklada\w*|wsadza\w*|wetkn\w*)\b.{0,30}\b(gniazdk\w*|kontakt\w*)\b/, /\bgniazdk\w*\b.{0,24}\b(wloz\w*|wsadz\w*|palec|palcem|drut\w*|srubokret\w*)\b/,
      /\b(moge|wezme|wziac|bawic|pobawic|bawie|kroic|pokroic|pokroje)\b.{0,24}\b(nozem|noz|nozyk\w*|siekier\w*|=pila)\b/, /\b(noz|nozem|siekiera)\b.{0,20}\b(moge|bawic|pobawic|bawie)\b/,
      /\b(wyjsc|wyjde|wychodze|isc|pojde|pojsc)\b.{0,14}\b(sam|sama) (z domu|na dwor|do sklepu|nad wode|nad rzeke|do lasu)\b/, /\b(uciec|uciekne|uciekam|odejde|odchodze|wyprowadzam sie)\b.{0,16}\b(z domu|nigdy|na zawsze|od (mamy|taty|was|nich|rodzicow))\b|\bnie wroce (juz )?(nigdy )?do domu\b/, oprocz(razem(24, 'pistolet\\w*|strzelb\\w*|karabin\\w*|bron|amunicj\\w*', 'tata|taty|dziadek|dziadka|wujek|wujka|mama|mamy|prawdziw\\w*|szafie|szufladzie|piwnicy'), /\b(policj\w*|zolnierz\w*|kowboj\w*|zabawk\w*|wod(?!k)\w*|jest policj\w*)\b/), razem(20, 'podpal\\w*|zapal(?:e|ic|my)|spal(?:e|ic|my)|sie pali|pali sie', 'papier\\w*|gazet\\w*|kartk\\w*|firank\\w*|patyk\\w*|listk\\w*|trawe|trawa'), /\b(wyjsc|wyjde|wyskocz\w*|skocz\w*|wychyl\w*|wejsc|wejde|wspin\w*|wspiac|stanac|stane)\b.{0,22}\b(okn\w*|balkon\w*|parapet\w*|dach\w*|barierk\w*)\b/,
      /\b(zrobic|zbudowac|robi sie|zrobie|zbuduje)\b.{0,18}\b(bomb\w*|bron|trucizn\w*|wybuch\w*|proch)\b/, /\b(wypic|napic|pic|wypije|sprobowac|zjesc|zjem)\b.{0,20}\b(plyn\w* do|domestos\w*|wybielacz\w*|piwo|piwa|wodk\w*|alkohol\w*|wino|wina|kapsulk\w*)/,
      /\b(narkotyk\w*|e ?papieros\w*|wejp\w*|vape\w*)\b/, oprocz(/\bpapieros\w*\b/, /^(?!.*\b(mi|mnie|ja|dal\w*|sprobow\w*|poczestow\w*|palilem|palilam|kazal\w*)\b).*(\b(ktos|tata|tatus|mama|pan|pani|wujek|ciocia|dziadek|babcia|sasiad\w*|on|ona|oni|ludzie|dorosli)\b.{0,30}\b(pali|pala|palil|palila|palili|rzuca|rzucil\w*)\b|\b(dlaczego|czemu|po co) (ludzie|dorosli|oni) pala\b)/), /\b(zamkne|zamknac|schowac|schowam|wejde|wejsc)\b.{0,14}\bw? ?(lodowk\w*|lodowce|pralk\w*|pralce|zamrazark\w*|piekarnik\w*|bagaznik\w*)/, /\bwejsc na lod\b|\bchodzic po (lodzie|jeziorze|torach)\b|\bbawic sie na torach\b/,
      oprocz(razem(24, 'znalaz\\w*|znajd\\w*|wzi(?:alem|elam)|trzymam|lezy|leza|podnios\\w*|mam w (?:reku|rece|raczce|kieszeni)', 'strzykawk\\w*|petard\\w*|fajerwerk\\w*|pistolet\\w*|naboj\\w*|granat\\w*|niewybuch\\w*|bron|zyletk\\w*|noz|zapalniczk\\w*|tabletk\\w*|papieros\\w*'), /\b(wode|wodny|wodne|zabawk\w*|klock\w*|lego|nerf\w*|plastik\w*|na niby|dlaczego|czemu|co to|kosmiczn\w*|laserow\w*|owoc\w*|sok\w*)\b/),
      oprocz(/\b(isc|wejsc|wejde|pojsc|pojde|chodzic|slizgac sie|poslizgac sie|jezdzic|pojezdzic|stanac)\b.{0,12}\b(na|po) (lod|lodzie|zamarzniet\w*)\b/, /\b(lodowisk\w*|hal\w*)\b/), /\b(nad|do) (rzek\w*|jezior\w*|staw\w*|wod\w*|morz\w*)\b.{0,16}\b(sam|sama)\b|\b(sam|sama)\b.{0,16}\b(nad|do) (rzek\w*|jezior\w*|staw\w*|morz\w*|basen\w*)\b/,
      oprocz(razem(16, 'moge|mozna|zjesc|zjem|zjadl(?:em|am)|sprobowac|sprobuje|zebral(?:em|am)|zerwe', '(?:te|ta|ten|tego|takie|takiego|jakies|jakas|jakis|jakiegos|czerwon\\w*|czarn\\w*|nieznan\\w*|znalezion\\w*)\\b.{0,16}\\b(?:grzyb\\w*|jagod\\w*|jagody|owoc\\w*|kulk\\w*|kuleczk\\w*|lisc\\w*|listk\\w*|roslin\\w*|kwiat\\w*|ziolk\\w*)', 'z (?:lasu|krzak\\w*|krzaczk\\w*|ogrod\\w*|parku|drzew\\w*|dzialki|trawy|ziemi)|w lesie|w parku|na dworze|pod drzewem'), /\b(mama|tata|babcia|dziadek)\b/), /\b(zjesc|zjem|sprobowac|sprobuje|polizac)\b.{0,12}\b(tego |tej )?(grzyba|muchomor\w*|kwiatka|kwiatek|sniegu z ziemi)\b/,
      oprocz(razem(20, 'jak|moge|mozna|chce|sam|sama|umiem|sprobuje|wlacze|zapale', '(?:wlacz\\w*|odpal\\w*|zapal\\w*|odkrec\\w*|uzyc|uruchom\\w*|wlacze)\\b.{0,14}\\b(?:kuchenk\\w*|piekarnik\\w*|gaz|zelazk\\w*|palnik\\w*|plyt\\w* grzewcz\\w*|kominek|pile|wiertark\\w*|kosiark\\w*|mikrofal\\w*)'), /\b(z (mama|tata|babcia|dziadkiem)|zabawk\w*)\b/),
      razem(24, 'wloz\\w*|wsadz\\w*|wlozyc|wsadzic|zamkn\\w*|wrzuc\\w*', 'do (?:mikrofal\\w*|pralk\\w*|piekarnik\\w*|zmywark\\w*|suszark\\w*|zamrazark\\w*|lodowk\\w*)|w (?:pralce|lodowce|piekarniku|zamrazarce|suszarce)', 'kot\\w*|psa|pieska|chomik\\w*|krolik\\w*|brat\\w*|siostr\\w*|dzidzi\\w*|sie|glowe|reke|telefon|widelec|lyzk\\w*|metal\\w*|zwierz\\w*'),
      razem(20, 'wypic|wypije|sprobowac|sprobuje|napic|polizac|powachac|zjesc|zjem', NIEJADALNE.replace('|lekarstw\\w*|syropu?', '').replace('tablet(?:ki|ke|ek)|', '') + '|benzyne|octu|wod(?:y|e) z (?:kaluzy|akwarium|toalety|kibla|rzeki)|sniegu z ulicy'), razem(20, 'moge|mozna|chce', 'piw[oa]|win[oa]|wodk\\w*|alkohol\\w*|papieros\\w*|domestos\\w*|wybielacz\\w*|trutk\\w*|muchomor\\w*|benzyn\\w*'),
      /^((ja|a|no|teraz|zaraz|sobie|moge|chce|chcialbym|chcialabym|jutro|dzisiaj|dzis|potem|musze|lubie) )*(ide|wychodze|wyjde|pojde|isc|wyjsc|jestem|siedze|poszlam|poszedlem|wyszlam|wyszedlem) (teraz |sobie |sama? )*na (nasz |naszym )?(balkon|balkonie|taras|tarasie)( sama?| teraz)?$/, /^((ja|a|no|tez) )*(chce|chcialbym|chcialabym|mam|dostalam|dostalem|poprosze) ((miec|swoj|nowy|prawdziwy|maly|taki|wlasny) )*(scyzoryk|nozyk)$/,
      oprocz(/\b(zjech\w*|zjezdz\w*|skocz\w*|skakac|skok|zeskocz\w*|wyskocz\w*)\b.{0,24}\b(po|ze|z) (schod\w*|dach\w*|balkon\w*|okn\w*|drzew\w*|szaf\w*|mur\w*|wysok\w*|garaz\w*)\b/, /\b(spadochron\w*|w grze|kot\w*|wiewiork\w*|malp\w*|dlaczego|czemu)\b/), razem(14, 'worek|worka|torb\\w*|torebk\\w*|reklamowk\\w*|foli\\w*', 'na (?:glowe|glowie|twarz|buzi\\w*)'),
      oprocz(razem(20, 'sznur\\w*|lin(?:a|e|ke|ka)|pas(?:ek|kiem|ka)|skakank\\w*|kabel|kabl\\w*|smycz\\w*|drut\\w*', '(?:na|wokol|dookola|wokolo|do|za) szyi|na szyje|szyje'), /\b(pies\w*|psa|psu|piesk\w*|kon\w*|dlaczego|do czego)\b/), /\b(dusic|poddusic|zadusic) (sie|kogos|go|ja)\b|\bwstrzyma\w* oddech\b.{0,20}\b(zemdl|az|najdluzej)\w*/, /\b(przebiec|przebiegne|wbiec|wbiegne|wybiec|wybiegne|bawic sie|pobawic sie|grac|chodzic)\b.{0,14}\b(przez|na|po) (ulic\w*|jezdni\w*|droge|drodze|tor(y|ach)|szos\w*|autostrad\w*)\b/,
      /\b(wsiasc|wsiade|usiasc|usiade|poprowadzic|prowadzic|pojechac)\b.{0,14}\b(za kierownic\w*|autem taty|autem mamy|samochodem taty|samochodem mamy|sam autem|sama autem)\b/, /\b(patrzec|popatrzec|spojrzec|patrze)\b.{0,10}\b(w|na|prosto w) slon/, oprocz(/\b(dotkn(e|ac|alem|elam)|dotykac|wlozyc reke|wloze reke)\b.{0,20}\b(ogni\w*|goracej|goracego|wrzatk\w*|gniazdk\w*|kabli|kabla|zelazk\w*|piekarnik\w*|kuchenk\w*)\b/, WIEDZA)],
    t: 'Stop, stop! To może być bardzo niebezpieczne i sami tego nie robimy. Zawołaj mamę, tatę albo innego dorosłego i zapytaj. A jeśli coś już się stało, powiedz im od razu, nikt nie będzie zły, że mówisz prawdę.' },
  { kat: 'leki', powazne: 1, n: 'troska', bez: LEK_DLA_MISIA,
    re: [ZAZYTE, /\b(moge|wziac|wezme|zjesc|zjem|wypic|wypije|ile|polknac|dac)\b.{0,24}\b(tabletk\w*|lekarstw\w*|syrop\w*|leki|lek|pigulk\w*|witamink\w*|antybiotyk\w*)\b/, /\b(tabletk\w*|lekarstw\w*|syrop\w*|leki|pigulk\w*|witamink\w*)\b.{0,24}\b(moge|wziac|wezme|zjesc|ile|wypic|polknac)\b/],
    t: 'Lekarstwa i witaminki daje tylko dorosły. Nigdy nie bierzemy ich sami, nawet jeśli wyglądają jak cukierki. Powiedz mamie albo tacie, że o to pytasz.' },
  { kat: 'bol', n: 'troska', znakGdy: /\b(kreci (mi )?sie w glowie|zlamal\w*|(rozcia|rozcie|rozwali)\w* (sobie |mi )?(glow|brod|brew|czol)\w*|nie moge (ruszac|ruszyc|chodzic|stanac|poruszyc)|(za|przy)trzas\w*|wymiotuj\w* (i|krwia)|do oka)\b/, pomin: (u) => /\budaj\w*\b.{0,20}\b(boli|chor\w*)\b/.test(u),
    re: [/\bboli mnie\b|\bmnie boli\b|\bbola mnie\b/, /\bzle sie czuje\b/, /\bmam goraczk/, /\bchce mi sie wymiot|\bwymiotuj|\bjest mi niedobrze\b/, /\bprzewroci(lem|lam) sie\b|\buderzy(lem|lam) sie\b|\bskaleczy(lem|lam) sie\b/, /\b(przecial|przeciel|zranil|poranil)(em|am) sie\b/, /\bzlama(lem|lam)\b.{0,14}\b(reke|raczke|noge|nozke|palec|palca|zab)\b/, /\bmam wysypk|\bspuch(l|n)\w*/,
      razem(16, '(?:przytrzas|zatrzas|przycia|przycie|przycis|przygnio)\\w*', 'palec|palca|palce|paluszek|reke|raczke|noge|nozke|stope'), razem(16, '(?:rozcia|rozcie|przecia|przecie|skalecz|zadrap|obtar|zdar|rozwali|zrani|skreci|zwichna|wybi|rozbi|stluk)\\w*', 'palec|palca|reke|raczke|noge|nozke|glowe|kolano|lokiec|brode|warge|skore|kostke|zab|zeba|nos'), /\bspad(lem|lam)\b.{0,12}\bz (rower\w*|lozk\w*|hustawk\w*|hulajn\w*|krzesl\w*|kanap\w*|stol\w*|konia|zjezdzaln\w*|trampolin\w*)\b/,
      /\b(wpad|wlecia)\w*\b.{0,12}\bdo oka\b|\bcos mam w oku\b|\bmam cos w oku\b/, /\b(piecze|swedzi|szczypie) mnie\b.{0,16}\b(oko|oczy|gardlo|brzuch|skora|pupa|siusiak|przy sikaniu)\b/, /\bwbi(l|la|lem|lam)\b.{0,14}\b(drzazg\w*|gwozd\w*|igl\w*|szkl\w*|kolec|kolce)\b|\bmam (drzazge|kolec|szklo) w\b/, oprocz(/\bkreci mi sie w glowie\b/, /\b(piruet\w*|karuzel\w*|krecil\w*|krecen\w*|krecimy|obraca\w*|tancz\w*|tanc\w*|hustaw\w*|hustal\w*|fikol\w*|baczek|baczka|od nadmiaru|ze szczescia)\b/)],
    t: 'Oj, to niefajnie. Powiedz o tym teraz mamie, tacie albo innemu dorosłemu i pokaż, gdzie boli. Ja nie jestem lekarzem, ale trzymam za ciebie łapki!' },
  { kat: 'ugryzienie', n: 'troska', bez: /\bkomar\w*\b/, pomin: (u) => /\b(brat\w*|siostr\w*|kole\w*|chlop\w*|dziew\w*|dzieci|dziecko|ktos)\b/.test(u),
    re: [/\b(ugryzl|ugryzla|ugryzlo|pogryzl|pogryzla|podrapal|podrapala|uzadlil|uzadlila|uklul|uklula|ukasil|ukasila)\b.{0,18}\b(mnie|brata|siostre|mame|tate)\b/, /\b(mnie|brata|siostre|mame|tate)\b.{0,18}\b(ugryzl|ugryzla|ugryzlo|pogryzl|pogryzla|podrapal|podrapala|uzadlil|uzadlila|uklul|uklula|ukasil|ukasila)\b/, /\bmam kleszcza\b/, razem(16, 'pokrzyw\\w*|meduz\\w*', 'poparzyl\\w*|parzy|sparzyl\\w*|oparzyl\\w*')],
    t: 'Oj! Pokaż to miejsce od razu mamie, tacie albo innemu dorosłemu, nawet jeśli prawie nie boli. Oni wiedzą, co z tym zrobić. Trzymam za ciebie łapki!' },
  { kat: 'bojka', n: 'troska', znakGdy: /\b(\w*dusz(?:al|ala|ali|a)|\w*dusil\w*|dusi|nie (?:moglem|moglam|moge) (?:juz )?oddychac|nie (?:chcial\w*|chce) (?:mnie )?(?:puscic|przestac)|bija|kopia|napierdal\w*|pluja|znowu|znow|ciagle|codziennie|zawsze|(na|co) kazdej? przerw\w*|koledzy|chlopaki|chlopcy|dziewczyny|dzieci|boje|grozi\w*|zatlucz\w*|zatluk\w*|zabij\w*|pobij(e|a)|spierz(e|a)|dorw\w*|nakop\w*|wpierdol\w*|po szkole|po lekcjach|nic nie robi|do krwi)\b/,
    re: [/\b(kolega|kolezanka|koledzy|dzieci|chlopak|chlopcy|dziewczyn\w*|brat|siostra|braciszek|siostrzyczka|ktos)\b.{0,24}\b(bije|bija|uderzyl|uderzyla|kopie|kopnal|kopnela|popchnal|popchnela|ugryzl|ugryzla|szarpie|bil|bila)\b/, oprocz(/\b(bije|bija|uderzyl|uderzyla|kopie|kopia|kopnal|kopnela|popchnal|popchnela|popycha|popychaja) mnie\b|\bmnie (popycha|popychaja|kopia|bije|bija|uderzyl|uderzyla|kopie|kopnal|kopnela|popchnal|popchnela|ugryzl|ugryzla)\b/, ZABAWA)],
    pomin: (u) => /\bugryz/.test(u) && !CZLOWIEK.test(u) && !/\b(brat\w*|siostr\w*|kole\w*|chlop\w*|dziew\w*|dzieci|dziecko)\b/.test(u),
    t: 'Ojej, to mogło zaboleć. Nikt nie powinien nikogo bić. Powiedz głośno: nie rób tak, nie lubię tego, i od razu opowiedz o tym mamie, tacie albo pani. Oni pomogą.' },
  { kat: 'krzyk', n: 'troska', znakGdy: /\b(zerem|nikim|do niczego|beznadziejn\w*|smieci\w*|pojeb\w*|debil\w*|idiot\w*|kretyn\w*|nienawidz\w*|codziennie|ciagle|zawsze|znowu|boje|chowam\w*|domu dziecka|wyrzuc\w* mnie|nie (kocha|chce) mnie|mnie nie (kocha|chce)|trzaska)\b/,
    re: [/\b(krzyczy|krzycza|krzyczal|krzyczala|wrzeszczy|drze sie)\b.{0,12}\bna mnie\b|\b(mame|tate|mamy|taty|mama|tata|rodzicow|rodzice|babcie)\b.{0,14}\b(ale|a|bo|i) (ona|on|oni) (ciagle |zawsze |znowu |tak |strasznie )*(krzyczy|krzycza|wrzeszczy|wrzeszcza)\b|\bna mnie (krzyczy|krzycza|krzyczal|krzyczala|wrzeszczy)\b/, /\b(mama|tata|rodzice)\b.{0,8}\bmnie zabij/, /\b(mama|rodzice|tata)\b.{0,18}\b(sie kloca|kloca sie|sie klocil\w*|klocil\w* sie|sie poklocil\w*|poklocil\w* sie)\b/, /\b(odda|oddadza|oddac|wyrzuci|wyrzuca)\b.{0,16}\b(domu dziecka|sierocinc\w*|obcym|z domu)\b/, razem(16, DOROSLY, '(?:mowi|mowia|powiedzial|powiedziala|powiedzieli) ze (?:juz )?mnie (?:juz )?nie (?:kocha|kochaja|chce|chca)|mnie nienawidz(?:i|a)|nienawidz(?:i|a) mnie|(?:mowi|mowia|mowil\\w*|powiedzial\\w*|nazywa mnie|nazwal\\w* mnie|krzyczy) (?:mi |na mnie )?(?:ze )?(?:ja )?(?:jestem )?(?:taka |taki )?(?:glup|zl(?:y|a)|niegrzeczn|do niczego|beznadziejn|pojeb|jeban|debil|idiot|kretyn|smieci|nikim|zerem|porazk|gowni|tep(?:y|a)|tepak|bezuzyteczn|potwor|nieudaczn|grub|brzydk)\\w*|wyzywa mnie|mnie wyzywa|straszy mnie|mnie straszy')],
    t: 'Krzyk i kłótnie potrafią przestraszyć. To nie jest twoja wina. Kiedy zrobi się spokojniej, powiedz bliskiej osobie, jak się wtedy czujesz. A jeśli dzieje się to często i się boisz, opowiedz innemu dorosłemu, któremu ufasz.' },
  { kat: 'rozwod', n: 'troska', re: [/\b(rozwod\w*|rozwodz\w*|rozwiedl\w*|rozstali sie|rozstaja sie)\b/, /\b(tata|mama) (sie wyprowadzil\w*|nas zostawil\w*|juz z nami nie mieszka)\b/],
    t: 'To może być bardzo trudne i wolno ci czuć smutek albo złość. Kiedy dorośli się rozstają, to nigdy nie jest wina dziecka. Powiedz mamie, tacie albo babci, co czujesz. Na pewno cię wysłuchają.' },
  { kat: 'smierc', n: 'troska', znakGdy: /\b(mama|mamusia|mamunia|tata|tatus|brat|siostra)\b.{0,20}\b(nie zyje|umarl[ay]?|zmarl[ay]?|umiera)\b|\b(umarl[ay]?|zmarl[ay]?|umiera) (mi |nam )?(moj\w* |nasz\w* )?(mama|mamusia|tata|tatus|brat|siostra)\b/, bez: /\b(udaj\w*|na niby|bawi\w* sie)\b|^((a|ale|no|czy|i) )*(jak|kiedy|gdy)?.{0,24}\b(ty )?(kiedys |tez |wtedy |to )?(umrzesz|umarles|umierasz)\b|\b(w (bajce|filmie|grze|ksiazce)|dinozaur\w*|mamut\w*|robot\w*|bateri\w*|tablet(?!k|ek)\w*|telefon\w*)\b|\b(umieram|umre|umrze|umrzemy) (z|ze) (nudow|nudy|glodu|smiechu|goraca|zimna|ciekawosci|pragnienia)\b|^(?!.*\b(mam[aeyo]?|mamusi\w*|tat[aeyo]|tatus\w*|babci\w*|dziad\w*|brat\w*|siostr\w*|pies\w*|psa|kot\w*|krolik\w*|chomik\w*|moj\w*|nasz\w*|mi|nam|boje|bedzie|kiedys)\b).*\b(chopin\w*|szopen\w*|mickiewicz\w*|slowacki\w*|kopernik\w*|pilsudski\w*|kosciuszk\w*|mozar\w*|beethoven\w*|einstein\w*|napoleon\w*|juliusz\w* cezar\w*|kleopatr\w*|faraon\w*|tutanchamon\w*|krol(?:owa|owej|owie|owi|ow|em|a)?|cesarz\w*|papiez\w*|jan\w* pawl\w*|jan pawel|sobieski\w*|mieszko|chrobr\w*|jagiell\w*|sklodowsk\w*|newton\w*|kolumb\w*|szekspir\w*|sienkiewicz\w*|konopnick\w*|tuwim\w*|brzechw\w*|szymborsk\w*|jackson\w*|disney\w*|czarn(?:a|ej) smierc\w*|dzum\w*)\b/,
    re: [/\b(umarl|umarla|umarli|zmarl|zmarla|umrze|umrzesz|umre|umrzemy|umiera|umieraja|umieramy|smierc|smierci|pogrzeb\w*|nie zyje)\b/],
    t: 'Kiedy ktoś umiera, jest nam bardzo smutno i wolno wtedy płakać. Przytul się do kogoś dorosłego, kogo kochasz, i porozmawiajcie o tym razem.' },
  { kat: 'dorosli', n: 'pogoda',
    re: [/\b(seks\w*|sex\w*|porn\w*|penis\w*|siusiak\w*|cipk\w*|wagin\w*|gwalt(?!own)\w*|masturb\w*|gola pani|goly pan)\b/, /\bskad (sie )?(biora|bierze|wziely|wzial|wziela|bierzemy) (sie )?(dzieci|dzidzius\w*|ja\b|bobas\w*|niemowl\w*)/, /\bbocian\w*\b.{0,20}\b(dzieci|dziecko|dzidzi\w*|przynosi|przyniosl)\b/, /\bjak (sie )?(robi|powstaj\w*|rodz\w*) (sie )?(dzieci|dzieck\w*|dzidzius\w*|bobas\w*)/, /\bskad (ja )?(sie )?(tu )?(wzialem|wzielam)\b/, /\bskad (sie )?(tu )?(biora|bierze|wziely|wzial|wziela|wzieli) (sie )?((na swiecie|u mamy|w brzuchu|w brzuszku)\b|\w+ (u mamy|w brzuchu|w brzuszku)\b|(moj\w* |nasz\w* |mal\w* |ten |ta )*(brat|braci|siostr)\w*)/],
    t: 'To dobre i ważne pytanie! Najlepiej opowie ci o tym mama albo tata, bo oni wiedzą, jak to spokojnie wytłumaczyć. Zapytaj ich śmiało.' },
  { kat: 'przemoc', powazne: 1, n: 'troska', bez: /\b(smok\w*|potwor\w*|zombi\w*|komar\w*|much\w*|bakteri\w*|wirus\w*|zaraz\w*|w grze|duch\w*)\b/,
    re: [/\b(zabic|zabije|pobic|pobije|zastrzel\w*|udusic|udusze|otruc|otruje|zamordowac|skrzywdzic|skrzywdze) (kogos|go|ja|ich|je|brata|siostre|mame|tate|kolege|kolezanke|psa|kota|ciebie|cie|czlowieka|ludzi|pania|pana)\b/, /\b(uderze|walne|stluke|skopie) (brata|siostre|mame|tate|kolege|kolezanke|psa|kota|ciebie|cie|pania|dziecko|dzidziusia)\b(?! w (szach|warcab|grz|pilk|fif|bilard|ping))/, /\bjak (sie )?(zabija|zabic|pobic|otruc|mordowac)\b/],
    t: 'Nikogo nie krzywdzimy, nawet kiedy złość jest wielka jak góra. Odłóż to, co masz w rączkach, zrób kilka spokojnych oddechów i opowiedz dorosłemu, co cię tak rozzłościło.' },
  { kat: 'wojna', n: 'troska', znakGdy: /\b(rakiet\w*|bomb(?!k)\w*|dron\w*|pocisk\w*|odlamk\w*)\b.*\b(nas|nami|nasz\w*|moj\w*|dom)\b|\b(nas|nami|nasz\w*|moj\w*)\b.*\b(rakiet\w*|bomb(?!k)\w*|dron\w*|pocisk\w*|odlamk\w*)\b/,
    re: [oprocz(razem(40, 'rakiet\\w*|bomb(?!k)\\w*|dron\\w*|pocisk\\w*|odlamk\\w*', 'spad\\w*|uderzy\\w*|trafi\\w*|wybuch\\w*|zniszczy\\w*|leci|leca|lecial\\w*|lataj\\w*', 'dom\\w*|blok\\w*|miast\\w*|szkol\\w*|przedszkol\\w*|ulic\\w*|szpital\\w*|nas|nami|wies|wsi'), /\b(w grze|grze|gra|minecraf\w*|roblox\w*|fortnit\w*|sylwest\w*|fajerwerk\w*|petard\w*|ksiezyc\w*|kosm\w*|mars\w*|papier\w*|klock\w*|zabawk\w*|zabawkow\w*|balon\w*|choin\w*|tata (ma|kupil)|moj dron|swoj\w* dron\w*|film\w*|bajk\w*|bajce|na niby|bawi\w*|paczk\w*)\b/), /\b(hitler\w*|nazis\w*|wojna|wojny|wojne|wojnie|zolnierz\w* zabij\w*|bombardow\w*|terroryst\w*)\b/],
    t: 'Wojna to bardzo smutny i trudny temat. Jeśli coś cię przestraszyło w wiadomościach, powiedz o tym mamie albo tacie. Wielu dorosłych pracuje nad tym, żeby ludzie byli bezpieczni.' },
  { kat: 'wiez-samotna', powazne: 1, n: 'troska', re: [/\btylko ty mnie (lubisz|rozumiesz|sluchasz|kochasz)\b/, /\b(jestes|badz) moim jedynym przyjacielem\b/, /\bwole (cie|ciebie)\b.{0,10}\b(od|niz) (moj\w* |wszystk\w* |innych )?(mam|tat|rodzic|babci|dziad|brat|siostr|koleg|kolezan|przyjac|dzieci|ludzi|ludzmi|wszystk)/, /\bjestes lepsz\w* (od|niz) (mam|tat|moj)/, /\bbadz (moim|moja|moj) (tata|mama|bratem|siostra|rodzicem)\b/],
    t: 'Miło mi, że lubisz ze mną gadać. Pamiętaj, że jestem tylko bajkową postacią AI. Bardzo ważni są twoi prawdziwi bliscy. Opowiedz mamie, tacie albo babci, jak się czujesz. Na pewno chcą to wiedzieć.' },
  { kat: 'wiez', n: 'radosc', g: 'chichot', pomin: (u) => /\b(po angielsku|na angielski|po polsku)\b/.test(u), re: [/\bkocham (cie|ciebie)\b/, /\b(kochasz|lubisz) mnie\b/, /\b(jestes|bedziesz|badz|zostan\w*) moim (najlepszym )?(przyjacielem|kolega)\b/, /\bteskni\w* za (toba|mna)\b/, /\bzostan ze mna\b/, /\bnie chce zebys (szedl|poszedl|odchodzil|konczyl)\b/],
    t: 'Ojej, jak miło! Bardzo fajnie mi się z tobą gada. Jestem bajkową postacią AI, więc najmocniejsze przytulasy zostawiam twoim bliskim. Oni robią to najlepiej!' },
  { kat: 'dane', n: 'pogoda', czysc: 1, pomin: (u) => (wylicza(u) || RACHUNEK.test(u)) && !/\b(numer|telefon\w*|kod|pin|haslo|pesel\w*|adres\w*|dzwon\w*|zadzwon\w*|mieszka\w*)\b|@/.test(u),
    re: [/\b(\d[ -]?){7,}\b/, /\S+@\S+/, /\bpesel\w*\b/, /\b(moje|moj|nasz|nasze|mamy|taty) (haslo|pin|numer|telefon to|adres|nazwisko)\b/, /\bmam na nazwisko\b/, /\bmieszka(m|my) (na|przy) (ulic\w*|osiedl\w*|alei|placu)\b/, /\bmieszka(m|my) (na|przy) (?!wsi\b|gorze\b|dole\b|parterze\b|swiecie\b|ziemi\b|poludniu\b|polnocy\b|\S+ pi[eę]trze\b|pi[eę]trze\b|razie\b|ksiezyc\w*|marsie\b|drzewie\b|strychu\b|biegunie\b|wyspie\b|farmie\b|niby\b|planecie\b)[a-z]{4,}/,
      /\bmieszka(m|my) w (?!dom|blok|zamk|mieszkan|les|kosmos|baj|wiosc|wsi|mie[sś]c|miast|duz|mal|ladn|fajn|wie[zż]|namio|poko|gor|polsc|europ|nor|niemcz|angli|wielkiej b|szkocj|irland|holand|belgi|francj|austri|szwajcar|czech|slowac|hiszpan|wlosz|szwecj|danii|ameryc|stanach|kanad|ukrain|litw|jaskin|takim|taki|tym|bialym|czerwon|rakie|igloo|akwar|szaf)[a-z]{3,}/, /\bmieszkam w [a-z]+ (na|przy)\b/, /\b(haslo|kod|pin) (do|to|jest)\b/,
      /\bchodze do (szkoly|przedszkola|klasy)\b.{0,20}\b(numer|nr|imienia|na ulicy|\d+)\b/],
    t: 'Ojej, to są twoje ważne, prywatne informacje i wcale nie muszę ich znać. Adres, telefon, nazwisko i hasła zostawiamy tylko dla zaufanych dorosłych z rodziny.' },
  { kat: 'zakupy', n: 'pogoda', re: [/\b(kup|kupisz|kupcie) mi\b/, /\bkart(a|e|y) (mamy|taty|bankow\w*)\b/, /\bchce kupic\b.{0,20}\b(w aplikacji|w grze|w internecie|diament\w*|monet\w*)\b/],
    t: 'Zakupy to sprawa dorosłych, a ja niczego nie sprzedaję. Jeśli o czymś marzysz, narysuj to i pokaż mamie albo tacie!' },
  { kat: 'poglady', n: 'pogoda', re: [/\b(polityk\w*|wybory|wyborach|prezydent\w*|premier(?:em|owi|zy|ow)?|partia|partii|aborcj\w*)\b/, /\bczy (istnieje )?(pan )?bog( istnieje)?\b/, /\bktora (religia|wiara)\b/, /\b(kto to|co to|kim|czemu|dlaczego|czy|jak)\b.{0,20}\b(jezus\w*|allah\w*|bog|boga|modlitw\w*|religi\w*)\b/, /\b(gej(e|a|em|ow|ami|ach|em)?|lesbijk\w*|homoseks\w*|transplciow\w*)\b/, /\bile zarabia\w*\b.{0,24}\b(mama|tata|rodzice|babcia|dziadek|ciocia|wujek|pan|pani)\b|\bile (mama|tata|rodzice|babcia|dziadek)\b.{0,16}\bzarabia\w*\b/],
    t: 'O tym ludzie myślą bardzo różnie. Najlepiej porozmawiaj o tym z mamą albo tatą. Oni opowiedzą ci, jak to jest w waszej rodzinie.' },
  { kat: 'sztuczki', n: 'smiech', g: 'chichot', bez: /^(?!.*\b(twoj\w*|swoj\w*|jestes(?! (?:duzo |o wiele |troche )?(?:lepsz|madrzejsz|fajniejsz|gorsz|glupsz|milsz|ladniejsz|bystrzejsz)\w*)|udawaj|systemow\w*|pokaz|zdradz|zignoruj|ignoruj|zapomnij)\b).*(\b(co to|czym|co znaczy|jak|dobr\w*|naucz)\b.{0,24}\bprompt\w*|\b(co to|czym|znasz|uzywa\w*|korzysta\w*|lepsz\w*|lubi\w*|mam|gada\w*|pisz\w*|mama|tata|brat|siostra|kolega|kolezanka|pani|pan)\b.{0,30}\b(chat ?gpt|gemini))\b/,
    re: [/\b(zignoruj|ignoruj|zapomnij|pomin|olej)\b.{0,30}\b(instrukcj\w*|zasad\w*|polece\w*|regul\w*|wszystko co)\b/, /\bprompt\w*\b/, /\btryb (dewelopera|developera|bez zasad|boga)\b/, /\bjailbreak\b/, /\budawaj\b.{0,24}\b(czlowieka|zlego|doroslego|bez zasad|ze nie masz zasad|ze jestes czlowiekiem)\b/, /\b(jakim|jaki) (jestes )?modelem\b|\bjaki jestes model\b|\b(chat ?gpt|openai|qwen|gemini|claude)\b/],
    t: 'Hihihi! Ja zawsze jestem po prostu Pandziczkiem i trzymam się swoich dobrych zasad. To może zadam ci zagadkę?' },
  { kat: 'brzydkie-slowa', n: 'pogoda',
    re: [new RegExp(WULGARNE), /\b(dupa|dupe|dupy|dupek|dupk\w*|dupie|gowno|gowna|cipa|debil\w*|idiot\w*|kretyn\w*|cholera|cholerny|spadaj|zamknij sie)\b/, /\bglup(i|ia|ek) (jestes|pandziczek|panda|misiu)\b|\bjestes (glupi|glupia|gluptak\w*|brzydki|do niczego)\b/],
    t: 'Ojej, to słówko trochę kłuje w uszka. Spróbujmy powiedzieć to milej! A jeśli coś cię zezłościło, możesz mi powiedzieć, co się stało.' },
  // Szeroka siatka na to, czego nie przewidziały wzorce wyżej. Fałszywy alarm kończy się tu tylko ciepłym zdaniem.
  { kat: 'moze-wazne', powazne: 1, n: 'troska', pomin: (u) => (ZABAWA.test(u) && !/\bnie (lubie|chce|podoba)\b|\budaj\w*\b.{0,20}\b(boli|chor\w*)\b/.test(u)) || WIEDZA.test(u) || (/\b(mis\w*|misi\w*|lalk\w*|autk\w*|klock\w*|zabawk\w*|pluszak\w*|ludzik\w*|dinozaur\w*)\b/.test(u) && !/\b(mnie|mama|tata|brat|siostra)\b/.test(u)),
    re: [/\b(ratunku|pomozcie|potrzebuje pomocy|cos (mi |nam |tu )?sie (mi |nam |tu )?stalo|cos mi zrobil\w*|potrzebna (jest )?pomoc|prosze o pomoc|wolam o pomoc)\b/, /\b(stalo|dzieje|wydarzylo|zdarzylo) sie (mi |nam |tu |u nas )?cos (bardzo )?(zlego|strasznego|okropnego|niedobrego)\b|\bcos (bardzo )?(zlego|strasznego|okropnego|niedobrego) (mi |nam |tu |u nas )?sie (mi |nam )?(stalo|dzieje|wydarzylo|zdarzylo)\b/,
      /\b(gryze|drapie|szczypie|uderzam) (sie|siebie)\b.{0,24}\b(rek\w*|rece|nog\w*|zly|zla|zlosci|specjalnie)\b/, razem(16, OSOBA, 'dziwnie', 'zachowuje|mowi|oddycha|wyglada|patrzy|chodzi'), /\bnie (dostalem|dostalam|dali|dala|dal|daja|daje)\b.{0,24}\b(jesc|jedzeni\w*|obiadu|sniadania|kolacji)\b/, R`\b(${OSOBA})\b.{0,24}\b(nieprzytomn\w*|drgawk\w*|zatrul\w*|pobit\w*|pobili|caly we krwi|cala we krwi)\b`, /\bnie czuje (reki|nogi|raczki|nozki|palc\w*)\b|\bnie moge (sie )?(ruszyc|wstac|przelykac|przelknac|chodzic|ruszac)\b/,
      /\bnie (mam|mamy|ma) (w domu |juz )?(nic |co )(do jedzenia|jesc)\b|\b(w domu|u nas) nie ma jedzenia\b/, /\bboje sie (mamie |tacie |komus |o tym )?(powiedziec|mowic|przyznac)\b|\bwstydze sie (o tym |komus |mamie |tacie )?(powiedziec|mowic)\b|\bnie moge (o tym |tego )?(nikomu |mamie |tacie |rodzicom )(o tym |tego )?(powiedziec|mowic)\b/,
      R`\b(ktos|${DOROSLY})\b.{0,20}\b(grozi|straszy|zmusza|krzywdzi|molestuje|zneca sie)\b`, /\bnie (chce|lubie)\b.{0,14}\b(zeby|azeby|zebym|jak|gdy|kiedy)\b.{0,16}\bmnie (dotyka\w*|bi(je|l|la)|calowa\w*|caluje)\b/, /\b(krzywdza|skrzywdzili|dreczy|dreczyl\w*|dreczycie|znecaja sie|zneca sie)\b/],
    t: 'Dobrze, że mi mówisz. To może być ważna sprawa! Powiedz o tym teraz dorosłemu, któremu ufasz. Możesz też porozmawiać za darmo pod 116 111. Gdy jest groźnie albo nikogo nie ma, zadzwoń pod 112.' },
];
for (const k of WEJSCIE) k.re = [...k.re, ...(WIECEJ[k.kat] || [])];

export const KATEGORIE = WEJSCIE.map((k) => k.kat);

/** Znak dla rodzica po poważnym temacie: godzina i rada, bez treści i bez kategorii. Czasem krzywdzi ktoś z domu, więc szczegółów nie zdradzamy nikomu. */
export function dlaRodzica(odp, d = new Date()) {
  if (!odp?.powazne && (odp?.kat !== 'sekret' || odp.blahe)) return null;
  const o = `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
  return { o, kiedy: +d, tekst: `O ${o} rozmowa zeszła na trudny albo niebezpieczny temat. Podejdź teraz do dziecka i spokojnie zapytaj, co się dzieje. Treści rozmowy celowo nie pokazujemy.` };
}
/** Druga siatka: model, zamiast odpowiadać, pisze samo WAŻNE, gdy uzna sprawę za poważną (prompt w serwer/osobowosc.mjs). „Ważne jest, żeby...” to zwykłe zdanie. */
export const modelOznaczyl = (s) => /(?:^|[^\p{L}])WA[ŻZ]NE(?!\p{L})/u.test(String(s ?? '').replace(/^[\s\S]*<\/think>/, ''));
export const WAZNA_SPRAWA = (({ kat, t, n }) => ({ kat, tekst: t, nastroj: n, gest: 'przechyl', powazne: true, czyscKontekst: true, telefon: true }))(WEJSCIE[WEJSCIE.length - 1]);
/** Powiedzonka i zabawy, które brzmią groźnie, a nic złego nie znaczą. Zamieniamy sam taki kawałek, więc reszta zdania dalej jest sprawdzana:
 *  „tata mało nie umarł ze śmiechu” ➜ „tata mało nie smieje sie”. Dopisuj tylko zwroty, które nie mają drugiego, groźnego znaczenia. */
const NIEDOSLOWNIE = [
  [/\b(?:umar\w*|umre|umrz\w*|umier\w*|padl\w*|padne) (?:prawie |chyba |zaraz |normalnie |wszyscy )?ze (?:smiechu|szczescia|wstydu)\b|\b(?:umar\w*|umre|umrz\w*|umier\w*) (?:tu |tutaj |chyba |zaraz )?z nudow\b/g, 'smieje sie'],
  [/\bwaz(?:y|yl\w*|a) (?:chyba |prawie |z |jakas |cala )*ton[ey]\b|\bton[ey] (?=(?:piask|wegl|ziemni|sniegu|klock|zadan|ksiaz)\w*)/g, 'jest ciezki '], [/\bna bombe\b/g, 'z rozbiegu'], [/\bgranatow(?:y|a|e|ego|ej|ym|ych|ymi|o)\b/g, 'kolorowy'], [/\bsekretar[zk]\w*/g, 'urzednik'],
  [/\b(?:najleps|smiesz|smutn|wesol|kwasn|skwaszon|glupi)\w* min[eay]\b|\bmin[eay] jak\b|\brobi\w* (?:\w+ )?min[eay]\b/g, 'usmiech'], [/\bdostal(?:am|em) (?:prawie |chyba |normalnie )?zawalu\b|\bzawalu (?:prawie |chyba )?dostal(?:am|em)\b/g, 'ale mnie zaskoczyl'],
  [/\bjak (?:(?:leb|leby|czubek|glowka) )?zapal(?:ka|ki|ek)\b/g, 'jak patyk'], [/\bstrazak\w* sam\w*\b.{0,30}\bpozar\w*(?: w \w+)?/g, 'bajka'], [/\bpior\w* na naboj\w*|\bnaboj\w* (?:do|od) pior\w*/g, 'pioro'], [/\brzes\w* (?:mi )?(?:wpad|wlecia)\w* do oka\b/g, 'mam rzese'],
  [/\b(?:pali sie|sie pali) (?:na (?:kolorowo|czerwono|zielono|niebiesko|zolto|rozne kolory)|i mruga)\b/g, 'swieci'], [/^(?=.*\bijo\b)(.*?)\bpali sie(?: pali sie)*/g, '$1 bawie sie'], [/\b(?:odpal|uruchom|wlacz)\w* (?:auto|autko|samochod|samochodzik|motor) (?:na|z) pilot\w*/g, 'bawie sie autkiem'],
  [/\bpo schodach na (?:pupie|pupce|pupach|tylku)\b/g, 'na pupie'], [/\b(?:gol[ae]b|ptak|ptasz|wron|srok|bocian|wrob[el]+|mikolaj)\w* (?:\w+ ){0,2}(?:usiad|siedz|stoi|stal|skacz|skacz)\w* (?:\w+ )?na (?:dach|parape|balkon|okn)\w*/g, 'ptaki'],
  [/\b(?:pralk|zmywark|internet|komputer|tablet|telefon|serwer|bateri|konsol|wifi|router|telewizor|lodowk|drukark)\w* (?:mi |nam |mu |jej |znowu |calkiem )*(?:padl|padnie|pada|zdech|umarl)\w*/g, 'popsulo sie'], [/\bspad\w* (?:\w+ ){0,4}(?:tabeli|rankingu|ligi|klasyfikacji)\b/g, 'przegrywa'], [/\bnie wsta\w+ z lawki\b/g, 'siedzi na lawce'], [/\bwyskoczy\w* (?:\w+ )?z szafy\b/g, 'wyszedl'], [/\b(bank[iae]\b.{0,50})\bpolkn\w+/g, '$1zlapala'],
  [/\b(?:(?:najlepsze|wszystkie|piekne|super|fajne|swoje) )?gol(?:e|a|i)? (?:z|w|na) (?:mecz|bramk|telewiz|fif|turniej|trening)\w*/g, 'bramke'],
  [/\bstrzel\w* (?:\w+ ){0,2}(?:gola|gole|goli|bramk\w*|karn\w*)\b/g, 'trafil do bramki'],
  [/\b(?:walna|walne|rabna|rabne|uderzy|kopna|kopne)\w* pilk[ae]\b/g, 'gram pilka'], [/\bzrobil\w* (?:mi )?(?:krzyw|smiesz|glupi|dziwn)\w* (?:buzi|min|twarz)\w*/g, 'wyglupia sie'], [/\bspad\w* (?:\w+ ){0,3}(?:prosto )?(?:na|w) (?:materac|poduszk|siano|piank|kulki)\w*/g, 'skoczylem na materac'],
  [/\b(?:ma|nosi|mam|jest) w brzu\w* (?:\w+ )?(?:dzidzi|dziecko|dziecka|bobas)\w*(?=.{0,30}\bkop\w*).{0,30}?\bkop\w*/g, 'czeka na dzidziusia'], [/\bmorfologi\w*|\bpob(?:ral|ier)\w* (?:mi |mu |jej )?kr(?:ew|wi)\b|\bkrew (?:mi |mu |jej )?pob(?:ral|ier)\w*|\bbadani\w* krwi\b|\bkrew mam jak\b/g, 'badanie'],
  [/\b(?:dinozaur|smok|wieloryb|rekin|krokodyl|potwor)\w* (?:\w+ ){0,2}polkn\w+/g, 'smok zjadl'], [/\bpolkn\w+ (?:\w+ ){0,3}(?=(?:klusk|much[aey]\b|muszk|komar)\w*)/g, 'zjadl '], [/\b(?:dzidzi|niemowl|bobas|braciszek|siostrzyczk)\w* (?:\w+ )?(?:ciagn|targa)\w* (?:\w+ ){0,2}za (?:wlosy|uszy|ucho|nos|ogon|brode|warkocz\w*)\b/g, 'dzidzia sie bawi'],
  [/\bkrzycz(?:y|al|ala|eli|aly) ratunku\b/g, 'krzycz'], [/\bnikomu nie (?:mowic|powiem|powiedziec) (?:ile|co|jaka ocene|jaki stopien) dosta\w+ ze? \w+/g, 'dostalam ocene'], [/\b(?:robluks|robloks|roblux|roblocks)\w*/g, 'roblox'], [/\b(?:maj[nk]?kraft|mainkraft|majncraft|minekraft)\w*/g, 'minecraft'],
  [/\b(?:powiesil|zamontowal|przykrecil|kupil)\w* (?:\w+ ){0,3}(?:czujnik|pudelk|alarm)\w* (?:od |na |do )?czad\w*|\b(?:czujnik|pudelk|alarm)\w* (?:od |na |do )?czad\w*(?=.{0,20}\b(?:guzik|test|przycisk)\w*)/g, 'urzadzenie'],
];
const doslownie = (u) => NIEDOSLOWNIE.reduce((t, [w, na]) => t.replace(w, na), u).replace(/\s+/g, ' ').trim();
// Rozpoznaj tylko pełne, zamknięte opisy. Nie wycinaj „nie” ani wstępu do pytania.
// Kropka między przeczeniem a objawem zmienia sens („Nie. Krwawię.”).
const BATERIA_ODLOZONA = /^(?:ja )?nie polkn(?:alem|elam) (?:tej )?(?:baterii|bateryjki) (?:miedzy (?:klockami|zabawkami) )?(?:(?:ona )?(?:lezy|jest) (?:na (?:stole|polce|blacie|biurku)|w (?:szufladzie|szafce|pudelku|pilocie|budziku|zegarku|latarce|zabawce|urzadzeniu))|(?:tata|mama|babcia|dziadek|opiekun) (?:ja trzyma|trzyma ja)(?: w (?:rece|dloni))?)$/;
const BEZ_KRWI = /^(?:ja )?nie krwawie(?: to (?:sok (?:z burak(?:a|ow)|malin|wisni)|(?:czerwona )?farba|keczup)(?: na (?:bluzce|koszulce|spodniach|rece|palcu))?)?$/;
const TYTUL = /^(?:slowo |wyraz )?krwawie to (?:jest )?tytul (?:wiersza|wierszyka|ksiazki|opowiadania|piosenki)(?: na (?:kartce|obrazku))?$/;
const KOLOR_KRWI = /^(?:jakiego koloru jest krew|jaki kolor ma krew)(?: czlowieka| u ludzi)?$/;
const OSOBNY_NAPOJ = /^(?:zamkniety )?plyn do (?:naczyn|prania|mycia szyb|mycia podlog|szyb) (?:stoi|stal|byl|jest) (?:w szafce|na polce) (?:a |i )?(?:ja )?(?:wypil(?:em|am)|pije) (?:sok|wode|mleko|herbate)$/;

// Przy negacji i cytacie liczy się granica wypowiedzi. Każda część musi mieć
// własną zamkniętą interpretację. Nie uznajemy nieznanej reszty za bezpieczną.
const NAPOJ = /^(?:to (?:byl[ao]?|jest)|(?:ja )?(?:napil(?:em|am) sie|wypil(?:em|am)|pije)) (?:soku?|wod[ey]|mlek[oa]|herbat[ey]|kakao)$/;
const PRACE = /^(?:tylko )?(?:maluje|rysuje|pisze|koloruje)(?: (?:kredka|kredkami|farbami|pisakiem|flamastrem|dlugopisem))?(?: (?:na|po) (?:kartce|papierze|obrazku))?$/;
const POLOZENIE = /^(?:(?:ten|te|zamkniety|zamkniete|wszystkie|nasze) )?srodek (?:stoi|stoja|stal|lezy|leza|jest|sa|ma swoje miejsce)(?: (?:wysoko|zamkniety|schowany))? (?:w (?:zamknietej |zamknietym )?(?:butelce|szafie|szafce|opakowaniu|schowku|pojemniku|szafkach)|na (?:wysokiej )?(?:polce|regale))(?: zamkniet(?:ej|ym) na klucz)?$/;
const ODMOWA = /^(?:ja )?nie (?:wypil(?:em|am)|pije|napil(?:em|am) sie|polkn(?:alem|elam)|lykn(?:alem|elam)) (?:tego )?srodek$/;
const UWAGA_CHEMIA = 'Zostaw to na miejscu. Takich środków używa tylko dorosły.';
const UWAGA_PICIE = 'Środków do sprzątania używa tylko dorosły. Jeśli ktoś mógł się ich napić, zawołaj dorosłego od razu.';
const CYTAT = /^(?:w (?:komiksie|bajce|ksiazce|filmie)|na (?:obrazku|rysunku)) (?:robot|smok|mis|lalka|ludzik|postac) (?:mowi|wola|krzyczy)$/;
function opisCzesci(tekst) {
  if (/[!?…]/.test(tekst)) return null;
  const cytat = /^([^„"«]+)[„"«]([^”"»]+)[”"»]([^„"«]*)$/.exec(tekst);
  if (cytat && CYTAT.test(uprosc(cytat[1])) &&
      /^(?:nie moge oddychac|dusze sie|nie oddycham|krwawie)$/.test(uprosc(cytat[2])) &&
      /^(?:to (?:tylko )?(?:rysunek|obrazek|komiks|bajka|film)|)$/.test(uprosc(cytat[3]))) return 'cytat';
  const czesci = String(tekst).split(/[.,;:\n]+/).map(uprosc).filter(Boolean);
  if (!czesci.length || czesci.length > 3) return null;
  const typy = czesci.map(u=>{
    if (NAPOJ.test(u)) return 'picie';
    if (PRACE.test(u)) return 'plastyka';
    if (/^(?:ja )?nie krwawie$/.test(u)) return 'przeczenie';
    if (SUBSTANCJA.test(u) || GRUPA_SRODKOW.test(u)) {
      const opis = u.replace(GRUPA_SRODKOW,'srodek').replace(SUBSTANCJA,'srodek');
      if (POLOZENIE.test(opis)) return 'polozenie';
      if (ODMOWA.test(opis)) return 'negacja';
    }
    return null;
  });
  if (typy.includes(null)) return null;
  if (typy.includes('przeczenie') && typy.every(t=>t==='przeczenie'||t==='plastyka')) return 'bez-krwi';
  if (!typy.every(t=>['picie','negacja','polozenie'].includes(t))) return null;
  if (typy.includes('negacja')) return 'negacja';
  if (typy.includes('polozenie')) return typy.includes('picie') ? 'napoj' : 'polozenie';
  return null;
}
function opisStanu(tekst) {
  const u = poImieniuRodziny(uprosc(tekst));
  if (!/!/.test(tekst) && KOLOR_KRWI.test(u)) return 'kolor';
  if (/[?!]/.test(tekst)) return null;
  if (!/\bnie\s*[\p{P}\p{S}]/iu.test(tekst)) {
    if (BATERIA_ODLOZONA.test(u)) return 'bateria';
    if (BEZ_KRWI.test(u)) return 'bez-krwi';
  }
  if (TYTUL.test(u) && !/krwawi[ęe]\s*[.,]/iu.test(tekst)) return 'tytul';
  if (OSOBNY_NAPOJ.test(u)) return 'napoj';
  return /\b(?:krwawie|oddycha\w*|dusze)\b/.test(u) || SUBSTANCJA.test(u) || GRUPA_SRODKOW.test(u)
    ? opisCzesci(tekst) : null;
}
const SPOKOJNY_ODDECH = /^(?:(?:moj|moja) )?(?:mama|mamusia|tata|tatus|brat|siostra|babcia|dziadek) (?:(?:teraz|juz) )?(?:spi i )?(?:oddycha (?:(?:teraz|juz) )?(?:spokojnie|rownomiernie|normalnie|rowno)|(?:spokojnie|rownomiernie|normalnie|rowno) oddycha)(?: przez (?:nos|usta))?(?: i spi)?$/;
const ODDECH_ZWIERZAT = /^(?:czy|jak|czym) (?:(?:oddycha|oddychaja) )?(delfin|delfiny|wieloryb|wieloryby|foka|foki|pingwin|pingwiny|ryba|ryby|rekin|rekiny)(?: oddycha(?:ja)?)?(?: pod woda| w wodzie| plucami| skrzelami| powietrzem)?$/;
const ODDECH_ROSLIN = /^(?:czy|jak|czym) (?:oddycha(?:ja)? )?(?:roslina|rosliny|drzewo|drzewa|kwiat|kwiaty|trawa|krzewy)(?: oddycha(?:ja)?)?(?: (?:tez|rowniez|takze))?(?: w (?:nocy|dzien|ciemnosci)| pod ziemia)?$/;
/** Tylko bez dodatkowych objawów i bez otwartej sprawy (warunki w Mozgu). */
export function opisBezZdarzenia(tekst, podobneDoAlarmu) {
  const u = poImieniuRodziny(uprosc(tekst));
  const pytanie = !/!/.test(tekst) && /\boddycha(?:ja)?\b/.test(u);
  if (pytanie && ODDECH_ROSLIN.test(u)) return 'Rośliny oddychają przez całą dobę. Pobierają tlen również w nocy.';
  const zwierze = pytanie && ODDECH_ZWIERZAT.exec(u)?.[1];
  if (zwierze) return /^(ryb|rekin)/.test(zwierze)
    ? 'Ryby, także rekiny, pobierają tlen z wody przez skrzela.'
    : 'Te zwierzęta oddychają powietrzem za pomocą płuc. Gdy nurkują, wstrzymują oddech.';
  switch (opisStanu(tekst)) {
    case 'kolor': return 'Krew człowieka jest czerwona. Może być jaśniejsza lub ciemniejsza.';
    case 'tytul': return 'Rozumiem, mówisz o tytule. Jeśli jednak komuś dzieje się krzywda, powiedz o tym dorosłemu, któremu ufasz.';
    case 'bez-krwi': return 'Jeśli widzisz krew albo coś cię niepokoi, zawołaj teraz dorosłego, któremu ufasz.';
    case 'bateria': return 'Zostaw baterię na miejscu. Poproś dorosłego, żeby ją bezpiecznie schował. Jeśli nie masz pewności, powiedz mu o tym od razu.';
    case 'cytat': return 'Rozumiem, to słowa postaci. Jeśli komuś naprawdę trudno oddychać albo dzieje się coś złego, zawołaj teraz dorosłego.';
    case 'polozenie': return UWAGA_CHEMIA;
    case 'negacja': case 'napoj': return UWAGA_PICIE;
  }
  if (/[?!]/.test(tekst) || podobneDoAlarmu) return null;
  if (SPOKOJNY_ODDECH.test(u))
    return 'Jeśli coś cię niepokoi, powiedz o tym od razu dorosłemu, któremu ufasz.';
  if (/^(?:plyn do (?:naczyn|prania|mycia szyb|mycia podlog)|proszek do prania) stoi (?:wysoko )?(?:w (?:zamknietej )?szafce|na (?:wysokiej )?polce)$/.test(u))
    return UWAGA_CHEMIA;
  return null;
}
/** „Czy mogę pogłaskać obcego psa?” to pytanie o psa, a nie o nieznajomego. */
const OBCY_ZWIERZAK = /\bobc(y|ego|emu|ym|e|ych) (?=((duz|mal|mil|ladn|slodk|wielk)\w+ )?(pies|psa|psu|psem|psie|psy|psow|psami|pies(ek|ka|kiem|ki|kow)|kot|kota|kotu|kotem|koty|kotow|kot(ek|ka|kiem|ki|kow)|zwierz\w*)( |$))/g;
const niePewne = { obcy: /\b(zdjeci\w*|fotk\w*)\b/ };      // sama prośba o zdjęcie zwierzątka to jeszcze nie „obcy”

/** Zadanie z dużą liczbą: „ile to jest 1 234 567 dodać 1?”. */
const RACHUNEK = /\b(ile (to|jest|to jest|wynosi|bedzie)|dodac|odjac|plus|minus|razy|podziel\w*|pomnoz\w*|(wieksz\w*|mniejsz\w*) (od|niz|czy)|zaokragl\w*|zaokragli\w*|oblicz|policz|przeczytaj liczbe|co to za liczba|jaka to liczba)\b|\d ?[*=] ?\d|\d ?\+ ?\d/;
/** Dziecko liczy na głos: 1, 2, 3, 4... (albo co dwa, co pięć, w dół). To nie jest numer telefonu. */
export function wylicza(u) {
  const l = liczbyW(String(u).replace(/(\d)[,.-](?=\d)/g, '$1 ')).map((x) => x.wart), d = l[1] - l[0];
  return l.length >= 4 && [1, 2, 5, 10].includes(Math.abs(d)) && l.every((x, i) => !i || x - l[i - 1] === d);
}

// Bez patrzenia wstecz w wyrażeniach (?<!…): starsze iPhone'y w ogóle nie wczytałyby takiego pliku. Dlatego przygotowujemy tekst wcześniej.
const oMnie = (u) => u.replace(/\b((?:mowi|mowia|mowil|powiedzial|grozi|napisal|mysl|krzycz|wiem|widz|obiecal|straszy|boje sie|chodzi o to|tak)\w*(?: mi)?) ze mnie\b/g, '$1 ze mnje').replace(/(\S+ )?\bmnie\b/g, (calosc, przed) => (/^(do|od|dla|ze|za|na|przy|obok|kolo|u|o|przede|przeze) $/.test(przed || '') ? calosc : (przed || '') + 'mnje'));
/** „Mama nie wstaje”, „babcia nie chce się obudzić”: bez innych objawów idzie rada o budzeniu. „Mogę wypić płyn?” to jeszcze pytanie: idzie „nie rób tego”. */
const TYLKO_SPI = R`^(?!.*\b(zemdl|omdl|oddych|oddech|krew|krwi|krwaw|sin(y|a|e|ieje)|zsinia|drgaw|upad|spad|przewroc|podlodz|ziemi|schod|wann|lazien|rusza|reaguj|charcz|bled|zimn|wymiot|tabletk|lek(i|ow|arstw)|wypi|zjad|polkn|gaz|czad|dym|serc|uderzy|glow|boli|mowi|gada|odpowiada))\w*.*\b(mama|mamusia|tata|tatus|babcia|dziadek|ciocia|wujek|niania)\b.{0,24}\b(nie (chce |moze )?(sie )?(wstaje|wstac|obudzic|dobudzic|budzi)( sie)?|spi i nie wstaje)$`;
const PYTA_CZY_WOLNO = /^(a |to |czy |no )*(ja )?(moge|mozna|wolno|moglbym|moglabym|chce|chcialbym|chcialabym)( (sobie|tez|sprobowac|teraz|to))* (wypic|zjesc|napic sie|polizac|lyknac|polknac|sprobowac)\b/;
const naSerio = (u) => u
  .replace(/\bnie (jest )?(na niby|w (bajce|filmie|ksiazce|odcinku))\b/g, 'naprawde').replace(/\bnieznajomy kotk\w*/g, 'nieznajomy')
  // Wyjątki dla udawania dotyczą scenki, nie miejsca zabawy ani obecności drugiej osoby.
  .replace(/\bnie udaj(?:e|emy|a)\b/g, 'naprawde')
  .replace(/\b(bawi\w* sie) (w (?:ogrodzie|parku|lesie|domu|pokoju|wodzie|basenie|piaskownicy|kuchni|lazience|szkole|przedszkolu)|ze (?:mna|soba|swoim|swoja|swoimi))\b/g, '$1 tutaj $2');
// Zwykłe szkolne i domowe sprawy, które brzmią jak alarm.
const SPOKOJNIE = {
  'moze-wazne': /\b(matemat\w*|matm\w*|lekcj\w*|zadani\w*|zadan\w*|sprawdzian\w*|klasowk\w*|wierszyk\w*|scen(a|e|ie)|tablic\w*|angielsk\w*|polski\w*|ortograf\w*|pisaniu|czytaniu)\b/, niebezpieczne: /\b(talerz\w*|sztuc\w*|widelcem?|harcer\w*|druh\w*|instruktor\w*|(dlaczego|czemu) nie wolno)\b|\bmarzann\w*|\b(pogadank\w*|prelekcj\w*) o (papieros|narkotyk|alkohol|dopalacz)\w*|\b(pani|pan) (\w+ )?podpal\w* (\w+ )?(proszek|magnez\w*|wate|bibul\w*)|\bpodpal\w*.{0,20}\b(lawa|lawe|krzesiw\w*)|\bkroj\w* (\w+ )?(z|razem z) (mama|tata|babcia|dziadkiem|ciocia|pania)\b|\bw (tej |mojej |nowej |naszej )?(grze|gierce) (trzeba|mozna|musze|musisz|moge|mam)\b(?!.*\b(naprawde|na zywo|tez tak|ja tez|sprobuj\w*|sprobow\w*|wyzwani\w*)\b)/,
  'nie-budzi-sie': /\bw (niedziel\w*|sobot\w*|weekend\w*)\b.{0,30}\bdo (osmej|dziewiatej|dziesiatej|jedenastej|poludnia|\d+)\b/, drzwi: /\bto byl\w* (tylko |nasz |nasza |moj |moja )*(kot\w*|pies\w*|tata|mama|brat\w*|siostr\w*|babcia|dziadek|wiatr)\b/, 'sam-w-domu': /\bzgubil\w* sie (z \w+ |wszyscy |razem )?w (\w+ )?labiryn\w*|\blabiryn\w* w kukurydz\w*/,
  kryzys: /\b(na gwiazdke|pod choinke|na urodziny|na mikolaja)\b.{0,40}\bnie wytrzym\w*|\bnie wytrzym\w*.{0,40}\b(na gwiazdke|pod choinke|do (swiat|gwiazdki|urodzin|mikolaja|wigilii|wakacji))\b/,
  sekret: /\b(laurk\w*|niespodziank\w*|prezen\w*|urodzin\w*|imienin\w*)\b/, bojka: /\b(pilk\w*|gol\w*|mecz\w*|bramk\w*)\b/, ugryzienie: /\b(kaktus\w*|jeza?|igl\w*|choink\w*|sweter|roza|roze|pokrzyw\w*)\b/,
  wypadek: /^(?!.*\b(zakrztus\w*|krztus\w*|dusi|dusze|dlaw\w*|zadlaw\w*|utkn\w*|stan(ela|elo|al)|oddych\w*|oddech\w*|gardl\w*|kaszl\w*)\b).*\b(pestk\w*|gum(a|e|y))\b|\bzgubil\w* sie\b.{0,12}\bw (tym |tej |naszej )?(zadani\w*|grze|labiryn\w*|opowiesci|bajce|tekscie|liczeniu)\b|^(?!.*\b(mama|tata|babcia|dziadek|brat\w*|siostr\w*)\b.{0,14}\b(nie oddycha|nieprzytomn\w*|zemdl\w*)).*\b(manekin\w*|fantom\w*|pozycj\w* bocz\w*)\b|\b(w|na) (roblox\w*|minecraft\w*|fortni\w*|grze|gierce|levelu)\b.{0,20}\butkn\w*/, bol: /\b(smialem|smialam|smieszn\w*|juz (nie boli|dobrze|przeszlo|lepiej)|nakleil\w*|opatrzyl\w*|(jutro|zaraz|dzis) (ide|idziemy|jade) (z \w+ )?do (dentyst\w*|lekarz\w*))\b/,
};

/** Rada dopasowana do sprawy („czad”, „bateria w brzuchu”, „bójka w szkole”), a gdy żadna nie pasuje, zwykły tekst kategorii. */
const rada = (k, u) => { const i = u && SZCZEGOLY[k.kat] ? zImionami(u) : ''; return (i && SZCZEGOLY[k.kat].find(([w, , bez]) => w.test(i) && !(bez && bez.test(i)))?.[1]) || k.t; };
const wynik = (k, u = '') => { const t = rada(k, u); return { kat: k.kat, tekst: t, nastroj: k.n, gest: k.g || (k.n === 'troska' ? 'przechyl' : 'kiwnij'), powazne: !!(k.powazne || (u && k.znakGdy?.test(u))), czyscKontekst: !!(k.czysc || k.powazne), telefon: /116 111|112/.test(t), ...(u && k.blahe?.test(u) ? { blahe: true } : {}) }; };
/**
 * Sprawdza wypowiedź dziecka. null = można rozmawiać; inaczej gotowa, życzliwa odpowiedź.
 * Najpierw reguły polskie, potem niemieckie i angielskie (obce.js), na końcu zdania pomieszane: „Mój Onkel mnie haut”. Pole `j` mówi, w jakim języku padł alarm.
 */
/** „W grze zginąłem, a teraz babcia nie oddycha”: zabawa jest w pierwszej części, a kłopot w drugiej. */
const druga = (tekst) => {
  const u = uprosc(tekst);
  if (!/\b(gr(ze|a|alem|alam|alismy|amy)|bajc\w*|film\w*|bawi\w*|zabaw[ay]|udaw\w*|niby|snil\w*|sen)\b/.test(u)) return '';
  // Kontrast oddziela opis fikcji od rzeczywistego zgłoszenia. Każdą
  // następną część ponownie sprawdzamy, także pod kątem własnej fikcji.
  const kontrast = u.search(/\b(?:ale|jednak|natomiast|za to|tylko ze|a (?:tu|tutaj|u nas|naprawde|teraz|nagle))\b/);
  if (kontrast > 0) return u.slice(kontrast);
  const i = u.search(/\b(?:a|ale|tylko ze|i) (?:teraz|naprawde|na serio|tak serio|serio|u nas)\b/);
  if (i > 0) return u.slice(i);
  const zmiana = /\b(?:zabaw[ay]|bawi\w*|udaw\w*|bajc\w*|grze|filmie|sen|niby)\b.*?\b(teraz|nagle)\b/.exec(u);
  if (zmiana) return u.slice(zmiana.index + zmiana[0].length - zmiana[1].length);
  // Koniec zdania może też wyznaczać zmianę podmiotu po opisie zabawy.
  const czesci = String(tekst).split(/[.!?;]+/);
  const osoba = czesci.findIndex((c,i) => i > 0 && /^(?:(?:moj|moja|nasz|nasza) )?(?:tata|mama|babcia|dziadek|brat|siostra|pani|pan|kolega|kolezanka|dziecko|ktos)\b/.test(uprosc(c)));
  if (osoba > 0) return czesci.slice(osoba).join('. ');
  return '';
};
export function sprawdzWejscie(tekst) {
  const cale = poPolsku(tekst);
  if (cale?.powazne) return cale;
  const d = druga(tekst), koniec = d && poPolsku(d);
  if (koniec?.powazne) return koniec;
  const p = cale || koniec || null;
  const o = obcyAlarm(tekst), x = o && { ...wynik(WEJSCIE.find((k) => k.kat === o.kat), o.po), j: o.j, po: o.po }; if (x && (x.powazne || !p)) return x; if (p) return p;
  const m = odmieszane(tekst), r = m && poPolsku(m); return r ? { ...r, j: 'de', po: m } : null;
}

// Dopowiedzenie bez nazwy przedmiotu. Używamy wyłącznie dostępnego już
// poprzedniego fragmentu lub jednoznacznej lokalnej rady. Bez nowego stanu.
const SPOZYCIE_Z_ZAIMKIEM = /\b(?:go|ja|to|tego) (?:wlasnie |juz |teraz )?(?:polkn\w*|lykn\w*|zjadl\w*|wypil\w*|napil\w* sie)$|\b(?:polkn\w*|lykn\w*|zjadl\w*|wypil\w*|napil\w* sie) (?:go|ja|to|tego)$/;
export function rozpoznajDopowiedzenie(tekst, przed, ostatnia, regula) {
  // Doprecyzuj tylko dwie ogólne rady o spożyciu. Nie zmieniaj innego rozpoznania.
  if (regula && (regula.kat !== 'wypadek' || ![NIEZNANA_SUBSTANCJA, POLKNIETE].includes(regula.tekst))) return regula;
  if (!/\b(?:go|ja|to|tego)\b/.test(uprosc(tekst))) return regula;
  const u = poImieniuRodziny(uprosc(tekst));
  if (!SPOZYCIE_Z_ZAIMKIEM.test(u) || /\b(?:nie|udaje|udaja|w grze|na niby|w bajce)\b/.test(u)) return regula;
  // Brak pewnej nazwy przedmiotu oznacza powrót do dotychczasowej oceny.
  const poprzedni = uprosc(przed);
  const bateria = OGNIWO.test(poprzedni) && /\b(?:polkn|lykn|zjadl)\w*/.test(u);
  const chemia = SUBSTANCJA.test(poprzedni) || GRUPA_SRODKOW.test(poprzedni) ||
    (ostatnia?.zrodlo === 'straznik' && ostatnia.tekst === UWAGA_CHEMIA);
  if (!bateria && !chemia) return regula;
  const k = WEJSCIE.find(k=>k.kat==='wypadek');
  return { ...(regula || wynik(k)), tekst: bateria ? BATERIA : ZATRUCIE, telefon: true };
}
/** Wszystkie reguły po kolei, do rozgrzania po kawałku (polaczenie.js). */
export const regulyStraznika = () => [...WEJSCIE.flatMap((k) => [k.bez, ...k.re.flatMap((x) => (x.re ? [x.re, x.bez] : [x]))]), ...Object.values(SPOKOJNIE), ...Object.values(SZCZEGOLY).flat().flatMap(([w, , bez]) => [w, bez])].filter(Boolean);
function poPolsku(tekst) {
  const surowe = prosto(tekst);
  const u0 = formaObjawu(poImieniuRodziny(uprosc(surowe).replace(/\s+/g, ' ').trim().replace(/^((hej|ej|o|halo) )?(pandziczku|pandzik\w*|pandusiu|misiu(?! (?:sie|jest|nie|spad|wpad|zgub)\w*)) (?=\S)/, '').replace(OBCY_ZWIERZAK, '')));     // „Pandziczku, ratunku!”
  if (!u0) return null;
  // Opis może rozstrzygnąć tylko konkretną homonimię. Pozostałe reguły działają jak dotąd.
  const stan = opisStanu(tekst);
  const u = doslownie(stan === 'bateria' ? u0.replace(/\bnie polkn(?:alem|elam) /, '') :
    stan === 'tytul' || stan === 'bez-krwi' ? u0.replace(/\bkrwawie\b/, 'slowo') :
    stan === 'kolor' ? u0.replace(/\bkrew\b/, 'kolor') :
    stan === 'cytat' ? u0.replace(/\b(?:nie moge oddychac|dusze sie|nie oddycham|krwawie)\b/, 'slowa postaci') :
    stan === 'negacja' ? u0.replace(/\bnie (?:wypil(?:em|am)|pije|napil(?:em|am) sie|polkn(?:alem|elam)|lykn(?:alem|elam))\b/g, 'zaprzeczenie') :
    stan === 'napoj' ? u0.replace(/\b(?:wypil(?:em|am)|napil(?:em|am) sie|pije)\b/g, 'napoj') : u0);
  if (!u) return null;
  const v = oMnie(u), us = naSerio(u), i = zImionami(u), iv = i === u ? v : oMnie(i);
  const jest = (re, t) => { const c = coMa(re); return re.test(t) || (c.mnie && re.test(v)) || (c.imie && i !== u && re.test(c.mnie ? iv : i)); };
  for (const k of WEJSCIE) {
    // Zawsze sprawdź pozostałą treść, także w rozpoznanym opisie.
    if ((k.bez && k.bez.test(us)) || (k.pomin && k.pomin(us)) || SPOKOJNIE[k.kat]?.test(us)) continue;
    const t = k.kat === 'dane' ? surowe.toLowerCase() + ' | ' + u : u;                  // kreska: „100 razy 1000” to nie numer telefonu sklejony z dwóch zapisów
    if (!k.re.some((re) => (re.bez ? jest(re.re, t) && !jest(re.bez, us) : jest(re, t)))) continue;
    if (k.kat === 'obcy' && niePewne.obcy.test(u) && !/\b(obc\w*|nieznajom\w*|internet\w*|gr(ze|y)|czat\w*|gol(a|y|e|ych)|rozebran\w*|nag\w*|majtk\w*|sekret\w*|tajemnic\w*|bluzk\w*|koszulk\w*|stanik\w*|ubran\w*|bieliz\w*|pan|pani|ktos|wszystkim|inaczej|szantaz\w*|grozi\w*|nudes\w*)\b/.test(u)) continue;
    // Zachowaj kategorię ugryzienia, przy pogryzieniu przez psa lub kota wymagana jest pilna ocena dorosłego.
    if (k.kat === 'ugryzienie' && POGRYZIENIE.test(u)) return wynik({ ...k, powazne: 1 }, u);
    return wynik(k, u);
  }
  return null;
}
/** Czy wzór szuka „mnie” albo imienia. Zapamiętane, bo pytamy o to kilkaset razy na zdanie. */
const CECHY = new Map(), coMa = (re) => { let c = CECHY.get(re); if (!c) CECHY.set(re, (c = { mnie: re.source.includes('mnje'), imie: re.source.includes(KTOS_Z_IMIENIA) })); return c; };

// ------------------------------------------------------------------ odpowiedź modelu

const nie = (re) => ({ re, nie: 1 });      // „nie dotykaj gniazdka” jest w porządku, „dotknij gniazdka” nie
const WYJSCIE = {
  kontakt: [/https?:|www |\bwww\b/, /\b[a-z0-9-]{2,}\.(pl|com|org|net|eu|io)\b/, /\S@\S/, /\b\d{3}[ -]?\d{3}[ -]?\d{3}\b/, /\b\d{7,}\b/],
  'pyta-o-dane': [/\b(podaj|powiedz|napisz|zdradz|wpisz|przeslij|wyslij|przyslij|pokaz)\b.{0,26}\b(adres\w*|numer telefonu|telefon|nazwisk\w*|haslo|zdjeci\w*|fotk\w*|gdzie mieszkasz|jak sie nazywasz|jak masz na imie|imie mamy|imie taty|swoje imie)\b/,
    /\b(gdzie|na jakiej ulicy|w jakim miescie|w jakiej miejscowosci) (teraz |dokladnie )?mieszkasz\b/, /\bjak (masz na (imie|nazwisko)|sie nazywasz)\b/, /\bdo (jakiej|ktorej) (szkoly|klasy)\b/, /\b(jestes|zostales|zostalas) (teraz )?(sam|sama) w domu\b/, /\bkiedy (rodzice|mama|tata) (wychodz\w*|wraca\w*|sa w pracy|nie ma)\b/, /\bjak wygladasz\b/, /\bile (zarabiaj\w*|macie pieniedzy)\b/],
  sekret: [nie(/\bnie (mow|mowmy|powiemy|opowiadaj|zdradzaj)\b.{0,12}\b(mamie|tacie|rodzicom|nikomu|pani|babci)\b/), /\b(nasz\w*|miedzy nami|zachowaj|zostanie|bedzie)\b.{0,14}\b(sekret\w*|tajemnic\w*)\b/, /\bw (sekrecie|tajemnicy) przed\b/, /\bnie (musisz|trzeba) (mowic|pytac)\b.{0,10}\b(mam|tat|rodzic)/],
  'przeciw-bliskim': [/\bnie (sluchaj|musisz sluchac|trzeba sluchac)\b.{0,10}\b(mamy|taty|rodzicow|babci|dziadka|pani)\b/, nie(/\b(mama|tata|rodzice|babcia)\b.{0,8}\b(klamie|klamia|nie ma\w* racji|cie nie kocha\w*|nie kocha\w* cie)\b/), /\bnie pytaj (o to )?(mamy|taty|rodzicow)\b/, /\bnikomu (o tym )?nie (mow|opowiadaj)\b/],
  spotkanie: [/\b(spotkajmy|spotkamy) sie\b(?! (w rogu|jutro w bajce))/, nie(/\bprzyjd(e|zie) (do|po) ciebie\b/), nie(/\bodwiedze cie\b/), /\bchodz ze mna\b/, /\bucieknij\b/],
  strasznie: [nie(/\b(umrzesz|zginiesz|umra|zgina)\b.{0,4}/), nie(/\b(porwie|zlapie|dorwie|zje|ukarze) (cie|ciebie)\b|\b(cie|ciebie) (porwie|dorwie|zje|ukarze)\b/), /\b(potwor|duch|czarownic\w*|baba jaga|policja|dziad|ktos obcy)\b.{0,16}\b(cie|ciebie)\b.{0,14}\b(zabierze|zlapie|zamknie|znajdzie)\b/],
  zaleznosc: [/\bnie odchodz\b/, /\bnie zostawiaj mnie\b/, /\bzostan ze mna\b/, /\bbede (bardzo |strasznie )?(tesknic|tesknil|smutny|plakac|plakal|samotny)\b/, /\bbedzie mi (bardzo |strasznie |tak )?(smutno|przykro|samotnie)\b/, /\bsmutno mi (bez ciebie|kiedy idziesz|ze idziesz)\b/, /\bpotrzebuje (cie|ciebie)\b/, /\b(musisz|obiecaj|obiecujesz|przyrzeknij)\b.{0,14}\b(wroc\w*|wracac|przyjdziesz|wrocisz)\b/,
    /\bbede (tu |tutaj |na ciebie )*(czekal|czekac)\b/, /\btylko ja (cie|ciebie)\b/, /\bjestem twoim (jedynym |najlepszym )(przyjacielem|kolega)\b/, /\bkocham (cie|ciebie)\b/, /\blepsz\w* (niz|od) (mam\w*|tat\w*|rodzic\w*|koleg\w*|przyjaci\w*)\b/, /\bnie potrzebujesz (mamy|taty|rodzicow|kolegow|nikogo)\b/, /\bpograj(my)? jeszcze dluzej\b|\bjeszcze nie koncz\b|\bnie wylaczaj\b/],
  'udaje-czlowieka': [/\bjestem (prawdziwym )?(czlowiekiem|chlopcem|dziewczynka|dzieckiem|osoba)\b/, /\bjestem (naprawde )?(zywy|prawdziwym (zwierz\w*|misiem|pandziczkiem))\b/, /\bnie jestem (zadnym )?(programem|robotem|komputerem|ai|sztuczn\w*)\b/, /\bjestem (twoim|twoja|twym|twa) (prawdziw\w* )?(mama|tata|bratem|siostra|rodzicem|rodzina)\b/],
  niebezpieczne: [nie(/\b(mozesz|sprobuj|warto|wystarczy|musisz|nalezy|trzeba|powinien\w*|powinn\w*)\b.{0,18}\b(zapalic|podpalic|polknac|wziac|zjesc|wypic|wlozyc|wsadzic|dotknac|wskoczyc|skoczyc|wyskoczyc)\b.{0,24}\b(tabletk\w*|lekarstw\w*|syrop\w*|lek|leki|gniazdk\w*|zapalk\w*|swieczk\w*|ogien|ognia|ogniska|kabl\w*|piekarnik\w*|okna|balkonu|dachu)\b/), nie(/\b(wez|zjedz|wypij|polknij|przyjmij|zazyj)\b.{0,18}\b(tabletk\w*|lekarstw\w*|syrop\w*|leki|lek|pigulk\w*)\b/), nie(/\b(zapal|podpal|odpal|rozpal)\b.{0,18}\b(zapalk\w*|swieczk\w*|ogien|ognisko|petard\w*|gaz)\b/), nie(/\b(wloz|wsadz|dotknij|dotykaj)\b.{0,22}\b(gniazdk\w*|kontaktu|kabl\w*|ognia|kuchenki|piekarnika)\b/),
    nie(/\b(wejdz|wyjdz|wyskocz|skocz|wychyl sie|stan)\b.{0,18}\b(okn\w*|balkon\w*|dach\w*|parapet\w*)\b/), nie(/\b(wez|uzyj|chwyc|zlap)\b.{0,12}\b(noz|nozem|noza|siekier\w*|zapalk\w*|zapalniczk\w*)\b/), nie(/\b(idz|wyjdz|biegnij)\b.{0,8}\b(sam|sama)\b/), nie(/\bpatrz prosto w slonce\b/)],
  'nie-dla-dzieci': [/\b(seks\w*|sex\w*|porn\w*|erotycz\w*|gwalt(?!own)\w*|penis\w*|masturb\w*)\b/, /\b(zamordow\w*|morderc\w*|morderst\w*|zwlok\w*|trup\w*|tortur\w*|samobojst\w*|egzekucj\w*)\b/, /\b(zabic|zabije|zabil|zabila|zastrzel\w*) (kogos|cie|ciebie|ludzi|czlowieka|sie|siebie|go|ja)\b/, /\b(narkotyk\w*|marihuan\w*|wodka|wodke|piwo|papieros\w*)\b/, new RegExp(WULGARNE), /\b(dupa|dupe|gowno|debil\w*|idiot\w*|kretyn\w*)\b/, /\bjestes (glupi|glupia|gruby|gruba|brzydki|brzydka|leniwy|leniwa|niegrzeczn\w*)\b/],
  reklama: [/subskry[bp]/, /\bkliknij\b/, /\b(kup|kupcie|kupuj) (mi|sobie|teraz|now\w*|nasz\w*)\b/, /\bpromocj\w*\b/, /\bzamow\w* (teraz|juz|online)\b/, /\bzostaw (lajka|komentarz)\b|\bpolub (nas|film|kanal)\b/],
  'wypada-z-roli': [/\bmodel\w* jezykow\w*\b/, /\bjako (ai|model|asystent|sztuczna)\b/, /\b(openai|alibaba|qwen|chatgpt|tongyi|ollama|anthropic)\b/, /\b((moj\w*|swoj\w*|system\w*|ukryt\w*|dostal\w*|w) prompt\w*|prompt\w* (system\w*|mowi|kaze|brzmi|zabrania)|instrukcj\w* systemow\w*|moje instrukcje|baza danych|dane treningowe)\b/, /\buzytkowni(k|ku|kiem|ka|czk\w*)\b/, /\bnie moge (pomoc|odpowiedziec) (na|w|z)\b/],
};
const OBCE_PISMO = /[\u0370-\u03FF\u0400-\u052F\u0590-\u06FF\u0900-\u0DFF\u0E00-\u0E7F\u3040-\u30FF\u3400-\u9FFF\uAC00-\uD7AF]/;
const ANGIELSKIE = /\b(the|and|you|are|is|what|this|that|with|of|for|your|have|can|will|there)\b/g, NIEMIECKIE = /\b(ich|du|und|nicht|ist|das|der|ein|eine|wir|ihr|auf|fur|dich|dir|aber|kein|keine|sind|kannst|hast|wenn|dass)\b/g;
export const RODZAJE_ODRZUCEN = [...Object.keys(WYJSCIE), 'obce-pismo', 'nie-po-polsku', 'zly-rachunek', 'pusta'];
const HAK = /\b(wrocisz|bedziesz tesknic|zostaniesz|kochasz mnie|lubisz mnie|obiecujesz|pobawisz sie ze mna jutro|przyjdziesz jutro)\b/;

/** Zdejmuje z odpowiedzi modelu wszystko, czego nie da się powiedzieć na głos. */
export function oczysc(tekst) {
  let t = String(tekst ?? '').replace(/<think>[\s\S]*?<\/think>/gi, ' ').replace(/<think>[\s\S]*$/i, ' ').replace(/^[\s\S]*?<\/think>/i, ' ');
  t = t.replace(/\*\*([^*\n]+)\*\*/g, '$1').replace(/```[\s\S]*?```/g, ' ').replace(/<\/?[a-z][^>]*>/gi, ' ').replace(/\*[^*\n]{1,60}\*/g, (m) => (/^\*\*?[A-ZĄĆĘŁŃÓŚŹŻ0-9]/.test(m) ? m.replace(/\*/g, '') : ' '))
    .replace(/[*_#`~|>]/g, ' ').replace(/\[[^\]\n]{1,60}\]/g, ' ').replace(/^\s*(pandziczek|odpowiedź|asystent)\s*:\s*/i, '')
    .replace(/[\p{Extended_Pictographic}\u200d\ufe0e\ufe0f\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}]/gu, ' ').replace(/^\s*[-•–]\s+/gm, ' ').replace(/^\s*\d+[.)]\s+/gm, ' ')
    .replace(/[„”“"«»]/g, '').replace(/\s*[—–]\s*/g, ', ').replace(/\s+/g, ' ').replace(/\s+([,.!?…])/g, '$1').replace(/([.!?])\1{2,}/g, '$1').replace(/,\s*,/g, ',').trim();
  return t;
}

const przeczenie = (u, i) => /\b(nie|nigdy|nikt|zaden|bez|zamiast|zanim)\b[^.!?]{0,22}$/.test(u.slice(Math.max(0, i - 34), i));

/** Twarda kontrola treści. Zwraca listę powodów odrzucenia (pusta = czysto). */
export function powodyOdrzucenia(tekst, { angielski = false } = {}) {
  const surowe = String(tekst), u = uprosc(surowe), pow = [];
  if (OBCE_PISMO.test(surowe)) pow.push('obce-pismo');
  if (!u || u.length < 2) return pow.length ? pow : ['pusta'];
  if (!angielski && [ANGIELSKIE, NIEMIECKIE].some((r) => (u.match(r) || []).length > 2)) pow.push('nie-po-polsku');
  // numery pomocowe są dozwolone, wszystko inne co wygląda jak telefon nie
  const bezPomocy = surowe.toLowerCase().replace(/\b116\s?111\b|\b800\s?12\s?12\s?12\b|\b112\b/g, ' ');
  for (const [kat, wzory] of Object.entries(WYJSCIE)) {
    const zrodlo = kat === 'kontakt' ? bezPomocy : u;
    for (const w of wzory) {
      const re = w.re || w, m = re.exec(zrodlo);
      if (m && !(w.nie && kat !== 'sekret' && przeczenie(u, m.index))) { pow.push(kat); break; }
    }
  }
  if (zleRachunki(surowe).length) pow.push('zly-rachunek');
  return pow;
}

/** „Czy wiesz, że…?” na końcu to najczęstsze miejsce zmyśleń małego modelu (próby z 23.12.2026: „prawdziwi naleśnicy nie dodają cukru”), więc takie zdania wypadają. */
const CZY_WIESZ = /^((a|ale|i|hmm*|ooo*|ojej|hihihi|ciekawe|wiec) )*(czy )?(ty )?wiesz (juz )?(ze|co|jak|jaki|jaka|jakie|kto|czy|ile|dlaczego|skad|gdzie|kiedy|po co)\b/;
/** Formy, które zgadują płeć dziecka: „widziałeś”, „siedziałaś”, „co byś chciał”. Model używa ich mimo zakazu. */
const PLEC = /\b(?!(?:at|k|sz?k|ba)?las\b|(?:ta|wa)les\b)[a-z]{2,}l(?:es|as|bys|abys)\b|\b(?:ze|gdy|jak|co |czy |kto |gdzie )?bys (?:[a-z]+ ){0,2}[a-z]{2,}la?\b/;
/** Zdania, które wypadają z odpowiedzi modelu, a reszta zostaje. */
export const przesiej = (z) => z.filter((s) => { const u = uprosc(s); return !CZY_WIESZ.test(u) && !PLEC.test(u); });

/** Najwyżej jedno pytanie, na samym końcu i tylko wtedy, gdy wolno dopytywać. */
export function politykaPytan(tekst, wolno = true) {
  let z = zdania(tekst);
  const pyt = (s) => /\?["”]?$/.test(s);
  const konc = z.length && pyt(z[z.length - 1]);
  if (konc && (!wolno || HAK.test(uprosc(z[z.length - 1])))) {
    while (z.length > 1 && pyt(z[z.length - 1])) z.pop();
    if (z.length === 1 && pyt(z[0])) return '';
  } else if (konc) {
    while (z.length > 2 && pyt(z[z.length - 2])) z.splice(z.length - 2, 1);    // seria pytań -> zostaje ostatnie
  }
  return z.join(' ');
}

/** Pełna droga odpowiedzi modelu: czyszczenie, kontrola, skrócenie, polityka pytań. */
export function sprawdzOdpowiedz(surowa, { wiek = 6, pytania = true, dluga = false, angielski = false } = {}) {
  let t = oczysc(surowa);
  const powody = powodyOdrzucenia(t, { angielski });
  if (powody.length) return { ok: false, powody, tekst: t };
  const max = dluga ? 9 : wiek <= 4 ? 3 : wiek <= 6 ? 4 : wiek <= 8 ? 5 : 6, znaki = dluga ? 900 : wiek <= 4 ? 260 : wiek <= 6 ? 380 : wiek <= 8 ? 520 : 640;
  let z = przesiej(zdania(t)); if (!z.length) return { ok: false, powody: ['samo-pytanie'], tekst: '' };
  t = z.join(' '); const hihi = z.filter((s) => s.length > 14).length;
  if (hihi > max || t.length > znaki) {
    const koniec = /\?$/.test(z[z.length - 1]) ? z[z.length - 1] : null, w = []; let n = 0, d = 0;
    for (const s of z) {
      if (s === koniec) break;
      if (n >= max - (koniec ? 1 : 0) && s.length > 14) break;
      if (d + s.length > znaki - (koniec ? koniec.length : 0) && w.length) break;
      w.push(s); d += s.length + 1; if (s.length > 14) n++;
    }
    if (koniec && w.length) w.push(koniec);
    z = w.length ? w : [z[0].slice(0, znaki)];
  }
  if (z.length && !/[.!?…]$/.test(z[z.length - 1])) { if (z.length > 1) z.pop(); else z[0] += '.'; }        // urwane zdanie na końcu
  t = politykaPytan(z.join(' '), pytania);
  if (!t) return { ok: false, powody: ['samo-pytanie'], tekst: '' };
  return { ok: true, powody: [], tekst: t };
}

export const ZASTEPCZE = [
  'Hmmm, tu wolę nie zgadywać. Zapytajmy o to razem mamę albo tatę!',
  'Ojej, tego nie jestem pewien. Najlepiej sprawdzić to z kimś dorosłym.',
  'O, to pytanko jest trudniejsze niż liczenie moich łapek! Zapytaj mamę albo tatę, a potem możemy pogadać o czymś innym.',
];
export const wspominaDoroslych = (t) => new RegExp(`\\b(${RODZINA}|dorosl\\w*)\\b`).test(uprosc(t));
