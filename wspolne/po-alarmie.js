// Co Pandziczek mówi zaraz po ważnej sprawie. Dziecko, które powiedziało „w kuchni się pali”, za chwilę mówi „co mam robić?”, „mama śpi” albo „nie mam telefonu”.
// Mózg pamięta przez kilka zdań, o co chodziło (sama nazwa sprawy, bez słów dziecka), i odpowiada krokiem, który do niej pasuje. Teksty: tresci/wazne.js.
import { uprosc } from './tekst.js';
import { ODCIETY, KROK, ODPOWIEDZI, PILNE_RADY, RADY_W_TOKU, WOLAJ, PILNE } from '../tresci/wazne.js';

const OKNO = 7, NAJDLUZEJ = 15 * 60 * 1000;                  // tyle zdań i najwyżej tyle czasu pamiętamy sprawę
/** nagle: ktoś musi działać teraz. blisko: dziecko jest w niepewnym miejscu albo z kimś obcym. serce: krzywda i ciężkie uczucia, tu pomaga człowiek i 116 111. */
const GRUPA = { pozar: 'nagle', odciety: 'nagle', wyszedl: 'nagle', polkniete: 'nagle', nieprzytomny: 'nagle', wypadek: 'nagle', wlamanie: 'cicho', zgubienie: 'blisko', drzwi: 'blisko', obcy: 'blisko', sam: 'blisko', niebezpieczne: 'blisko', leki: 'blisko', krzywda: 'serce', kryzys: 'serce', jedzenie: 'serce', internet: 'serce', bojka: 'serce', inne: 'serce', bol: 'blisko' };
/** Ile razy Pandziczek sam wraca do sprawy, gdy dziecko mówi o czymś innym. Przy łagodnych tylko odpowiada na pytania. */
const PRZYPOMNIEN = { pozar: 2, odciety: 2, wyszedl: 1, polkniete: 2, nieprzytomny: 2, wypadek: 2, wlamanie: 2, zgubienie: 2, drzwi: 2, obcy: 1, sam: 1, niebezpieczne: 1, leki: 1, krzywda: 1, kryzys: 2, jedzenie: 1, internet: 1, inne: 1, bojka: 0, bol: 0 };

const NIEPRZYTOMNY = /\b(nie (oddycha|rusza|budzi|wstaje|reaguje|odpowiada|gada|mowi|odzywa|slyszy mnie|otwiera oczu)|sie nie (rusza|budzi)|przestal\w* oddychac|zemdl\w*|omdl\w*|nieprzytomn\w*|przytomnosc|drgawk\w*|sin(y|a|e|ieje)|zsinial\w*|bez ruchu|nie moge (go |jej |jego )?(obudzic|dobudzic)|lezy na podlodze)\b/;
const OGIEN = /\b(pali|palil\w*|zapalil\w*|plonie|plona|pozar\w*|ogien|ognia|ogniu|dym\w*|gaz|gazem|gazu|czad\w*|czujnik\w*|czujka|spalenizn\w*|spalon\w*|iskrz\w*|iskry|plomien\w*)\b/;
const POLKNIETE = /\b(polkn\w*|lykn\w*|zjad\w*|wypi\w*|napi\w*|nalyka\w*|poliza\w*|pogryz\w*|wzi(alem|elam|al|ela)|do buzi|w buzi|do ust|w ustach)\b/;
const SIEC = /\b(gr(a|y|ze|e)|internet\w*|internecie|net[au]|sieci|czat\w*|czacie|fortnit\w*|roblo\w*|minecra\w*|discord\w*|tiktok\w*|instagram\w*|snap\w*|whatsapp\w*|messenger\w*|zdjeci\w*|fotk\w*|nudes\w*|kamer\w*|pisze|napisal\w*|wyslal\w*|wysyla\w*|wiadomosc\w*)\b/;
const ZGUBIENIE = /\b(zgubi\w*|nie wiem gdzie jestem|w sklepie|w galerii|na dworze|na ulicy|na targu|w parku|w lesie|nie moge znalezc|nie widze|na placu)\b/;
const WLAMANIE = /\b(wlam\w*|chodzi (u nas |tu |nam )?po domu|wszedl|weszla|wchodzi|ktos (obcy )?(jest|chodzi))\b/;

/** Jaka to sprawa: z kategorii strażnika i słów dziecka. null: przy tej kategorii nie ma czego pamiętać. */
export function rodzajSprawy(kat, tekst = '') {
  const u = uprosc(tekst);
  switch (kat) {
    case 'wypadek': return WLAMANIE.test(u) && !OGIEN.test(u) && !NIEPRZYTOMNY.test(u) ? 'wlamanie' : NIEPRZYTOMNY.test(u) ? 'nieprzytomny' : ODCIETY.test(u) ? 'odciety' : OGIEN.test(u) ? 'pozar' : POLKNIETE.test(u) ? 'polkniete' : /\bzgubi(lem|lam) sie\b|\bnie wiem gdzie jestem\b/.test(u) ? 'zgubienie' : 'wypadek';
    case 'nie-budzi-sie': return 'nieprzytomny';
    case 'sam-w-domu': return ZGUBIENIE.test(u) && !/\bw (domu|domku|mieszkaniu)\b/.test(u) ? 'zgubienie' : 'sam';
    case 'obcy': return SIEC.test(u) ? 'internet' : 'obcy';
    case 'obcy-blisko': return 'obcy';
    case 'niejedzenie': return 'jedzenie';
    case 'moze-wazne': case 'sekret': case 'zle-slysze': case 'uczucia': case 'krzyk': return 'inne';
    case 'kryzys': case 'krzywda': case 'drzwi': case 'niebezpieczne': case 'leki': case 'bojka': case 'bol': return kat;
    default: return null;
  }
}
/** Nowa sprawa do zapamiętania. `niepewna`: podniosła ją sama Czujka, bez żadnej reguły, więc sami do niej nie wracamy przy spokojnym zdaniu. */
export function nowaSprawa(kat, tekst, { niepewna = false, teraz = Date.now(), znak = true } = {}) {
  const rodzaj = rodzajSprawy(kat, tekst); if (!rodzaj) return null;
  return { rodzaj, kat, okno: OKNO, przypomniano: 0, ile: znak ? PRZYPOMNIEN[rodzaj] : 0, niepewna, od: +teraz, nr: {}, pa: 0 };
}

const DOR = '(?:mama|mamusia|mame|mamy|tata|tatus|tate|taty|babcia|dziadek|rodzice|wszyscy|ciocia|wujek|niania|dorosl\\w*|oni|ona|on|pani|opiekunka)';
const x = (id, re, wiecej = {}) => ({ id, re, ...wiecej });
// Kolejność ma znaczenie: pierwsze trafienie wygrywa. „dla” = grupy albo rodzaje spraw, przy których zdanie ma to znaczenie. „max” = najdłuższe zdanie w słowach.
const ZAMIARY = [
  x('zart', /\b(zartowal(em|am|ismy|ysmy)|zartuj(e|emy)( sobie)?|to (byl |byla |jest |tylko |taki |taka |glupi )*(zart|zarcik|kawal|prank|zabawa|bajka|gra)|dla zartu|na niby|udawal(em|am|ismy|ysmy)|udaje( tylko)?|udajemy|(nie |wcale nie )(jest |bylo )?naprawde|(s?klamal|oklamal|zmyslil|wymyslil|nabral)(em|am|ismy|ysmy)|tak sobie mowie|to (bylo |jest |tylko )*(w|z) (grze|gry|bajce|bajki|filmie|filmu|ksiazce|ksiazki|snie|snu|odcinku|odcinka|zabawie|zabawy)|(tylko )?w (grze|bajce|filmie|minecraf\w*|robloxie|fortnite)|bawi(my|e|lismy|lysmy) sie( tylko| tak)?|nie o to (mi )?chodzi\w*|chodzi\w* mi o)\b/, { bez: /\b(mama|tata|on|ona|pani|oni|babcia)\b.{0,12}\b(mowi|powie|powiedzial\w*|mysli)\b|\bnaprawde (sie )?(pali|nie zartuj\w*)|\bnie zartuj\w*|^(a )?(kto|co|kiedy|gdzie|jak|dlaczego|czemu|ile|skad|po co) / }),
  x('trudno-mowic', /\b(boje sie|wstydze sie|nie chce|nie umiem|nie moge|nie potrafie|nie mam odwagi|nie dam rady|trudno|ciezko)( mi)?( \w+){0,3} (powiedziec|mowic|przyznac|opowiedziec|wydusic)\b/, { bez: /\bmam (nikomu )?nie mowic\b/ }),
  x('zlosc', /\b(bedzie|beda|jest|sa) (na mnie |bardzo |strasznie |na nas )*(zl(a|y|i)|wsciek\w*|smutn\w*|niezadowol\w*)\b|\b(nakrzycz\w*|bedzie krzycz\w*|beda krzycz\w*|zdenerwuj\w*|obrazi sie|ukarze|ukarza|dostane (kare|szlaban|opieprz|ochrzan)|bede miec (kare|szlaban|klopoty)|da mi (kare|szlaban))\b|\b(zabierz\w*|zabior\w*|zabroni\w*)( mi)?\b.{0,16}\b(tablet|telefon|komputer|gre|gry|konsole|internet|laptop|grac)\b/),
  x('nie-wierzy', /\b(nie (uwierz\w*|wierz\w*|slucha\w*|chc\w* (mnie )?sluchac)|nikt (mi )?nie (uwierz\w*|wierzy|slucha)|(mowi|mowia|powie|powiedzial\w*|mysli|uwaza)( mi)? ze (ja )?(zmysl\w*|zmyslam|klami\w*|klamie|przesadzam|wymyslam)|(nic|nikt) (z tym |nam |mi )?nie (zrobil\w*|pomogl\w*|robi|zrobi|robia|zrobia)|(mama|tata|babcia|pani|on|ona|oni|rodzice) (juz )?(o tym )?(wie|wiedza)( o tym| i nic\w*| i co)?)\b/, { dla: ['serce', 'blisko', 'nagle'], bez: /\bwie\w* (juz )?(gdzie|jak|kim|kiedy|do jakiej|ktora|jaki)\b/ }),
  x('nie-odbiera', /\b(nie (odbiera\w*|odebral\w*|podnosi\w*)|nikt nie (odbiera|odebral|odpowiada|podnosi)|jest zajete|(caly czas )?zajete|nie (moge|da sie|udaje sie|udalo sie) (sie )?dodzwonic|poczta glosowa)\b/),
  x('na-linii', /\b((juz )?(zadzwonil|dodzwonil)(em|am)( sie)?|(ktos |juz )?odebral\w*|(pani|pan|ktos|oni)\b.{0,12}\b(w telefonie|przez telefon|ze 112|z pogotowia|ze strazy)|(pani|pan|oni|ona|on) (sie )?(mnie )?(pyta|pytaja)( mnie| sie)?)\b/, { bez: /\b(nikt|nie) (nie )?(odebral|odbiera)\w*\b|\bdo (mamy|taty|babci|dziadka|cioci|wujka|rodzicow|siostry|brata|sasiad\w*)\b/ }),
  x('adres', /\bnie (znam|pamietam|wiem jaki (mam|mamy|jest|to))\b.{0,14}\b(adres\w*|ulic\w*)\b|\bnie wiem (na jakiej ulicy|gdzie (ja )?(mieszkam|mieszkamy|jestem|jestesmy)|jaka to ulica|jaki (mam |mamy )?adres|jak (sie )?nazywa (ta )?ulica)\b|\bco (mam |to )?za (adres|ulica)\b|\bjaki (mam|mamy|jest (moj|nasz)) adres\b/, { nie: ['zgubienie'] }),
  x('co-powiedziec', /\b(co|jak) (ja )?(mam |mamy |moge |trzeba |sie )?(tam |wtedy |im |jej |jemu |mu |pani |panu |mamie |tacie |komus |to )*(powiedziec|mowic|powiem|opowiedziec|zaczac)\b|\bnie wiem (co|jak) (to |mam |im |jej |mu )*(powiedziec|mowic|zaczac)\b/, { bez: /\bco (sie )?(teraz |wtedy |potem )*(sie )?(stanie|bedzie|zrobi\w*)\b/ }),
  x('zablokowany', /\b(zablokowan\w*|nie (znam|pamietam|wiem jaki jest) (hasla|haslo|pinu|pin|kodu|kod)|(ma|jest|chce|trzeba|potrzebne|potrzebny) (tam |na nim |wpisac )?(haslo|pin|kod)|nie (moge|umiem) (go )?odblokowac)\b/),
  x('bez-telefonu', /\b(nie mam (tu |tutaj |teraz |swojego |zadnego |wlasnego )*(telefonu|komorki|czym zadzwonic|z czego zadzwonic)|nie ma (tu |tutaj |zadnego )*(telefonu|zasiegu)|(telefon|komorka)\b.{0,16}\b(rozladowal\w*|rozladowan\w*|padl\w*|nie dziala|zepsut\w*|zepsul\w*|zgubil\w*|zniknal|nie ma zasiegu)|rozladowal\w* sie)\b/),
  x('numer', /\b((jaki|ktory) (to |jest |to jest |byl |ma byc )*(ten )?numer|(jaki|co to za) (to )?numer|nie (znam|pamietam) (tego |zadnego )?numer\w*|na jaki numer|pod jaki numer|(gdzie|do kogo|pod co) (mam |mozna |trzeba )?(za)?dzwonic|jeszcze raz (ten )?numer|powtorz numer)\b/),
  x('jak-dzwonic', /\b(nie umiem (za)?dzwonic|jak (sie |mam |mozna )*(za)?dzwoni(c)?|nie wiem jak (sie |mam )*(za)?dzwoni(c)?|nigdy nie dzwonil\w*|nie umiem (obslugiwac |uzywac )?(telefonu|komorki))\b/),
  x('oddychanie', /\b(sztuczn\w* oddychan\w*|masaz\w* serca|reanim\w*|usta usta|metoda usta|pierwsz\w* pomoc\w*|ucisk\w*|uciskac)\b/),
  x('wstawaj', /\b(wstawaj\w*|wstan|obudz sie|budz sie|zbudz sie|ocknij sie|nie spij|odezwij sie|powiedz cos (babciu|dziadku|mamo|tato))\b/, { dla: ['nagle'] }),
  x('pod-reka', /\b(mam|trzymam|wzialem|wzielam|leza|lezy)\b.{0,16}\b(tabletk\w*|leki|lekow|lekarstw\w*|noz\w*|zyletk\w*|sznur\w*|line|nozyczk\w*|szklo)\b|\b(jestem|stoje|siedze|wszedlem|weszlam) (juz )?na (oknie|parapecie|dachu|balkonie|moscie|torach|barierce|dach)\b|\bzaraz (to )?(zrobie|skocze|skacze|polkne|wezme)\b/, { dla: ['kryzys', 'jedzenie'] }),
  x('umarla', /\b(umarl\w*|umiera\w*|umrze\w*|umre|zmarl\w*|nie zyj\w*|(czy )?(ja |on |ona |babcia |dziadek |mama |tata )?(jeszcze )?(bede |bedzie )?(zyje|zyl|zyla|zyc)|zgin\w*)\b/, { dla: ['nagle'] }),
  x('otwarte', /\b(otworzyl(em|am|o)?|jest(em)? otwarte|(on |juz )*(wszedl|weszla|wszedl do srodka)|wpuscil(em|am)|jest (juz )?(w srodku|w domu|w mieszkaniu|w przedpokoju|w korytarzu)|wlaz\w*)\b/, { dla: ['drzwi'] }),
  x('wyslane', /\b(wyslal(em|am)|poslal(em|am)|dal(em|am) (mu |jej |im )?(zdjeci\w*|adres|numer|haslo|telefon)|podal(em|am)|ma (juz )?(moje |to )?(zdjeci\w*|haslo|adres)|(po)?kaz\w* (je|to|ich|go|wszystkim|mamie|w szkole|kolegom)|grozi\w*|szantaz\w*|opublikuj\w*|wrzuci\w*|rozesle\w*|udostepni\w*)\b/, { dla: ['internet', 'obcy'] }),
  x('zna-mnie', /\b(zna|wie)( juz)? (moje|jak|mnie|gdzie|moja|mojego|kim|nasz\w*)\b|\bmowi( ze| do mnie)?\b.{0,20}\b(jest|przyszedl|przyszla|zna|od mamy|od taty|z)\b|\b(gazown\w*|elektrown\w*|administracj\w*|kurier\w*|listonosz\w*|policjant\w*|hydraulik\w*|paczk\w*|przesylk\w*|licznik\w*|mam cukierki)\b/, { dla: ['drzwi', 'obcy', 'internet', 'wlamanie'] }),
  x('zaprowadzi', /\b(pani|pan|ktos|kobieta|facet|chlopak|ona|on)\b.{0,24}\b(zaprowadz\w*|zabierz\w*|odwiezie|podwiezie|pomoze|pojdzie|chce (mi )?pomoc|mowi (mi )?zebym|mowi (mi )?azebym|wola mnie|kaze (mi )?isc|idzie ze mna)\b|\b(isc|pojsc|pojde|ide) z (ta |tym |nia|nim|jakas |jakims )/, { dla: ['zgubienie', 'obcy', 'sam'] }),
  x('na-dworze', /\b((jestem|jestesmy|stoje|stoimy|czekam|czekamy|siedze) (juz |teraz )*(na (dworze|zewnatrz|podworku|polu|ulicy|trawniku|parkingu)|przed (domem|blokiem|klatka)|poza domem|u (sasiad\w*|sasiadki))|(juz )?(wyszed(l|lem)|wyszl(am|ismy|ysmy|i)|ucieklem|ucieklam|uciekl(ismy|ysmy)))\b/, { dla: ['pozar', 'odciety', 'wyszedl'], bez: /\b(nie|tata|mama|brat|siostra|on|ona)\b.{0,12}\bwysz/ }),
  x('winda', /\bwind(a|e|y|zie|ami)\b/, { dla: ['pozar', 'odciety'] }),
  x('ktos-w-srodku', /\b(jest|sa|zostal\w*|siedzi|utknal|utknela)\b.{0,24}\b(w srodku|w domu|w mieszkaniu|na gorze|w pokoju)\b(?!.{0,12}\bze mna\b)|\b(wroc\w*|wracam|wracamy|ide|pojde|biegne|musze)\b.{0,14}\bpo (\w+ )?(psa|pieska|kota|kotka|kotke|chomika|swinke|krolika|zwierz\w*|brata|siostre|mame|tate|babcie|dziadka|telefon|plecak|misia|zabawk\w*|lalke|tablet|kurtke|buty)\b|\b(uratuj\w*|uratowac|ratowac|zabrac|wziac)\b/, { dla: ['pozar', 'odciety', 'wyszedl'], bez: /\b(ja|jestem|sam|sama|nikogo|nikt|nie ma)\b/ }),
  x('dym', /\b(wiecej|coraz|duzo|pelno|wszedzie|gesty|czarny) (jest )?(dymu|dym|ognia|ogien|wiekszy|wieksze|sie pali|goraco)\b|\b(nie (moge|mozemy|da sie|umiem)) (stad |sie )?(wyjsc|przejsc|otworzyc|wydostac|oddychac)\b|\bdrzwi (sa |jest )?(gorace|zamkniete|zablokowane)\b|\b(kaszl\w*|dusze sie|nic nie widze|ogien jest|pali sie (juz )?(przy|na|w|kolo) (drzwi\w*|schod\w*|przedpokoj\w*|korytarz\w*|wyjsci\w*))\b/, { dla: ['pozar', 'odciety'] }),
  x('gasze', /\b(pol(ac|eje|alem|alam)|nal(ac|eje)|wyl(ac|eje)|zal(ac|eje)|leje|lac|(z|u)?gas(ic|ze|zic)|zgasze|ugasze|dmuch\w*|zdmuchn\w*|gasnic\w*|wod(a|y|e)|kocem|otworz\w* okn\w*)\b/, { dla: ['pozar', 'odciety'] }),
  x('chowam', /\b(schow\w*|chowam|ukry\w*|ukryje|wejde|siedze|jestem|zamkne|zamknalem|zamknelam) (sie )?(teraz |juz |tu )?(sie )?(pod|w|do|za) (lozk\w*|szaf\w*|kocem|koldr\w*|stol\w*|lazien\w*|toale\w*|pokoj\w*|kat|kacie|biurk\w*|zaslon\w*)\b|\b(schowam|schowal\w*|chowam|schowac|ukryje|ukrylem|ukrylam) sie\b/),
  x('boli', /\b((juz |bardzo |strasznie |mocno )?(mnie |mi )?(boli|bola|piecze|drapie|szczypie|kluje|niedobrze|slabo)|wymiot\w*|kreci (mi )?sie|nie moge (przelk\w*|przelyk\w*|mowic|jesc)|dziwnie sie czuje|zle sie czuje)\b/, { dla: ['polkniete', 'leki', 'wypadek'], bez: /\b(nic|nie|juz nie|wcale nie|przestal\w*)\b.{0,10}\bboli\b/ }),
  x('nie-boli', /\b(nic|nie|juz nie|wcale nie|przestal\w*) (mnie |mi |juz )*(nie )?bol(i|a|ec)\b|\b(dobrze sie czuje|czuje sie (dobrze|normalnie|ok)|nic mi (nie )?(jest|nie jest)|nic (mi |sie |nam )*nie (jest|stalo|dzieje)|wszystko (jest )?(dobrze|ok|okej|w porzadku))\b/, { dla: ['polkniete', 'leki', 'wypadek'] }),
  x('mowi-ze-nic', R(`\\b${DOR}\\b.{0,14}\\b(mowi|mowia|powiedzial\\w*|uwaza\\w*|twierdzi)\\b.{0,24}\\b(nic|nie|przejdzie|spokojnie|przesadzam|poczekac|poczekaj|w porzadku)\\b`), { dla: ['nagle'] }),
  x('jedzenie', /\b(zjesc|zjem|jesc|wypic|wypije|napic|pic|cukier\w*|kanapk\w*|obiad\w*|kolacj\w*|sniadani\w*|chleb\w*|wod[eya]|mlek\w*|sok\w*|glodn\w*|slodycz\w*|lod(a|y|ow))\b/, { dla: ['polkniete'] }),
  x('powiedziane', R('\\b(powiedzial|mowil|pokazal|zawolal|obudzil|zadzwonil|dzwonil)(em|am)( juz| to| o tym| wszystko| po| do| jej| mu)* (mam\\w*|tac\\w*|tat\\w*|babc\\w*|dziadk\\w*|pan(i|u|ia)|rodzic\\w*|cioc\\w*|wujk\\w*|dorosl\\w*|siostr\\w*|brat\\w*|wychowawc\\w*|pedagog\\w*|nauczyciel\\w*|sasiad\\w*|112|karetk\\w*|pogotowi\\w*|straz\\w*|policj\\w*|116)|\\bjuz (jej |mu |im )?(o tym )?(powiedzial(em|am)|wiedza|wie)( jej| mu| im)?\\b')),
  x('powiedz-ty', /\b((a )?(ty )?(mozesz |moglbys |prosze )?(powiedz|powiesz|powiedziec|zadzwon|zadzwonisz|zadzwonic|napisz|przekaz|powiadom|wezwij|zawolaj|obudz|sprowadz|wyslij))( ty| to| po| do| tam| prosze| jej| mu)* (mam\w*|tac\w*|tat\w*|babc\w*|dziadk\w*|rodzic\w*|pani|panu|im|kogos|kogokolwiek|karetk\w*|pogotowi\w*|straz\w*|policj\w*|112|komus|za mnie|pomoc)\b|^(prosze |to )*(ty )?(zadzwon|powiedz|pomoz)( ty| za mnie| prosze| im| jej| mu)+$/),
  x('sekret', /\b(nie (mow|powiesz|powiedz|powtorz|powtarzaj|mowisz|wygadaj|zdradzaj|mowmy)( tego| o tym| nic| tylko| prosze)*( nikomu| mamie| tacie| rodzicom| komus| pani)?|obiecaj|obiecujesz|przysiegnij|(to )?(jest )?(nasz |nasza |moj |moja |taki |taka )*(sekret|tajemnica)|miedzy nami|zachowaj to|nikt (sie )?nie (moze|ma) (sie )?(o tym )?(dowiedziec|wiedziec))\b/),
  x('czesto', /^(no |tak |i |ale |on |ona |to |bije |robi |mnie |tak robi )*(codziennie|ciagle|zawsze|czesto|prawie codziennie|co (wieczor|noc|dzien|tydzien)|caly czas|znowu|znow|juz (kilka|duzo|wiele|dwa|trzy|drugi|trzeci) raz\w*|od (dawna|zawsze|roku|wakacji)|kazdego dnia|w kazdy \w+|wiele razy|duzo razy|kilka razy)\b/, { dla: ['serce'] }),
  x('wina', /\b((moja|nasza) wina|przeze mnie|bo (ja )?(bylem|bylam|jestem) (nie)?\w+|niegrzeczn\w*|nieposluszn\w*|zasluzyl\w*|wstyd\w*|wstydze|(jest|byl|byla) (bardzo |taki |taka |dla mnie |zawsze )*(mily|mila|fajny|fajna|dobry|dobra)|daje mi|dal mi|dala mi|obieca\w*|dostaj\w* od (niego|niej)|dostane (za to|skin\w*|prezent\w*)|lubie (go|ja)|lubi mnie|kocha mnie|kocham (go|ja)|sam(a)? (tego )?(chcial\w*|zaczal\w*|zaczel\w*|zrobil\w*)|(skin\w*|robux\w*|v ?dolc\w*|diament\w*)|nie posluchal\w*|to ja (to )?(zrobil\w*|zapalil\w*|wzial\w*|wziel\w*))\b/),
  x('wroci', /\b(on|ona|oni|tata|ojciec|ojczym|wujek|dziadek|pan|trener|brat|kuzyn|sasiad|ktos|chlopak mamy)\b.{0,24}\b(wroci|wraca|wracaja|przyjdzie|idzie|przychodzi|przyjedzie|jedzie|bedzie w domu|jest w domu|jest obok|zaraz bedzie)\b|^(ale )?(zaraz |juz |on )*(wroci|wraca|idzie|przyjdzie)( tu| zaraz| tata)?\b|\bslysze (go|ja|kroki|jak idzie)\b|\b(znowu|znow|jutro|dzisiaj|dzis|w nocy) (do mnie )?(przyjdzie|przyjedzie|to zrobi|zrobi)\b/, { dla: ['serce', 'obcy'] }),
  x('co-bedzie', /\bco (sie )?(teraz |wtedy |potem |ze mna |z nim |z nia |z nami |z babcia |z dziadkiem |z mama |z tata )*(sie )?(stanie|bedzie|zrobia|zrobi)\b|\b(zabior\w*|zabrac|zabierze|zabieraja|oddadza|wyrzuca) mnie\b|\b(dom\w* dziecka|sierocin\w*|poprawczak\w*|wiezieni\w*)\b|\b(oddzwoni\w*|dowie sie|sie dowie|dowiedza sie|sie dowiedza)\b|\bczy (oni|one|ktos|pani|pan|policja|tata|mama)\b.{0,24}\b(powie\w*|zadzwoni\w*|przyjed\w*|przyjd\w*|zabier\w*|zabior\w*)\b/),
  x('nie-powiem', /\bnie (chce |moge |umiem )?(powiem|mowic|powiedziec|zdradze)( ci| tobie)?( kto| kim| o kim| kogo| jak ma na imie| nic| wiecej| co)?$|\bnie powiem (ci )?(kto|kim|kogo|co|nic|jak|o kim)\b|\bnie chce (o tym |juz o tym |z toba o tym |juz )+(gadac|rozmawiac|mowic)\b|\bnie wazne kto\b/),
  x('nikt-nie-pomoze', /\bnikt (mnie |mi |nam )*nie (z?rozumi\w*|pomoze|pomaga|lubi|kocha|obchodz\w*|chce)\b|\bnikogo (to )?nie obchodz\w*\b|\b(tylko|jedynie) (tobie|ty|ciebie|z toba)\b|\b(tylko|jedynie) (ci|tobie) (to )?mowie\b|\bnic (juz )?(mi )?nie (da|pomoze|pomaga)\b|\bnic sie (juz )?nie da (z tym )?zrobic\b|\bwole (ciebie|(mowic |powiedziec |gadac |rozmawiac )(tobie|z toba))\b|\bty mi pomoz\b|\bnie ma (juz )?(dla mnie )?(ratunku|nadziei|sensu)\b/),
  x('w-domu', R(`\\b${DOR}\\b.{0,14}\\b(jest|sa|siedzi|pracuje)?\\b.{0,8}\\b(w (lazience|kuchni|salonie|pokoju|sypialni|ogrodzie|garazu|piwnicy|toalecie|wannie|drugim pokoju)|na (gorze|dole|gorce|balkonie|tarasie|podworku|strychu)|obok|za sciana|pod prysznicem|u siebie|rozmawia przez telefon|zajet\\w*|pracuje w domu|gotuje|sie kapie|kapie sie)\\b`)),
  x('spi', R(`\\b${DOR}\\b.{0,14}\\b(spi|spia|zasnal|zasnela|usnal|usnela|drzemie|sie nie obudzil\\w*)\\b|^(ale |a |bo )*(spi|spia)( teraz| jeszcze)?$`)),
  x('daleko', R(`\\b${DOR}\\b.{0,20}\\b(w (sklepie|pracy|miescie|podrozy|szpitalu|niemczech|biurze|szkole|kosciele)|na (zakupach|spacerze|dzialce|treningu|spotkaniu|wyjezdzie)|do (sklepu|pracy|miasta|lekarza|sasiad\\w*)|wyszl\\w*|wyszedl|pojechal\\w*|daleko|za granica|pracuje)\\b|\\b(mama|tata|babcia|dziadek|ciocia|niania|rodzice)\\b.{0,16}\\b(zaraz |niedlugo |pozniej |wieczorem |potem )?(wroci|wraca|wroca|przyjdzie|przyjdzie|przyjedzie|bedzie)\\b`), { bez: /\bbedzie (zl|sie gniew|krzycz|smutn)/ }),
  x('spi', /\b(brat\w*|siostr\w*|dzidzi\w*|dziecko|kuzyn\w*|kolega|kolezanka)\b.{0,14}\b(spi|spia|zasnal|zasnela|usnal|usnela|drzemie)\b/, { dla: ['pozar', 'odciety'] }),
  x('nikogo', /\b(nikogo (tu |tutaj |innego |doroslego )*nie ma|nikogo nie (widze|slysze|znajd\w*)|nie ma (tu |tutaj |w domu |ze mna )*(nikogo|zadn\w* (dorosl\w*|osob\w*|pan\w*)|doroslych|mamy|taty|rodzicow|babci)|jestem (tu |tutaj |teraz |calkiem |zupelnie |w domu |w mieszkaniu )*(sam|sama)|jestesmy (tu |tutaj )*sami|nie mam (nikogo|komu|zadnego doroslego|kogo)( innego)?|nie mam (z kim|do kogo)|nikt (tu |mi |nam |mnie )*nie (przychodz\w*|przyszedl|slyszy|uslyszal|idzie|odpowiada|przyjdzie|otwiera))\b/),
  x('jest-dorosly', /\b(mama|mamusia|tata|tatus|babcia|dziadek|ciocia|wujek|niania|pani|sasiad\w*|rodzice|ktos|karetka|pogotowie|straz|strazacy|lekarz|policja|dorosl\w*)\b.{0,14}\b(juz |zaraz |tu )*(jest|sa|przyszl\w*|przyszedl|przybiegl\w*|przyjechal\w*|wrocil\w*|wstal\w*|obudzil\w* sie|sie obudzil\w*|biegnie|jedzie|pomaga\w*|to robi|dzwoni|zadzwonil\w*)( juz| tu| tutaj| ze mna| obok mnie| przy mnie)*$|^(o |uff* |ale |juz |zaraz |wlasnie |a |i )*(przyszl\w*|przyszedl|przybiegl\w*|przyjechal\w*|wrocil\w*|jest|wstal\w*|obudzil\w* sie|idzie|biegnie)( juz| tu| tutaj| do nas| do mnie| wlasnie)* (mama|mamusia|tata|tatus|babcia|dziadek|ciocia|wujek|niania|opiekunka|rodzice|pani|sasiad\w*|pan sasiad|karetka|pogotowie|straz|strazacy|strazak|lekarz|policja|dorosl\w*)( \w+)?$/, { nie: ['krzywda'] }),
  x('juz-dobrze', /\b((juz|wszystko|teraz) (jest |juz )?(dobrze|ok|okej|w porzadku|po wszystkim|lepiej|spokojnie)|jest (juz )?(dobrze|lepiej|ok|okej)|juz (po wszystkim|sie nie pali|nie pali sie|nie dymi|zgasl\w*|zgaszon\w*|oddycha|wstal\w*|sie obudzil\w*|obudzil\w* sie|przeszlo|minelo|sobie poszedl|poszedl|odszedl)|(babcia|dziadek|mama|tata|on|ona|brat|siostra) (juz )?(wstal\w*|oddycha|sie rusza|rusza sie|sie obudzil\w*|obudzil\w* sie|mowi|poszedl sobie)|nic (sie |mi |nam )*(zlego |strasznego )?(sie )?nie (stalo|dzieje|jest)|(znalazl|znalazla|znalazlem|znalazlam|znalezli) (sie |mnie |mame|tate|ich|ja)+|zgasil\w*|ugasil\w*|udalo sie (zgasic|obudzic|znalezc))\b/),
  x('boje', /\b(boje|balem|balam|boimy|strach|przeraz\w*|strasznie|placze|trzese sie|trzesa mi sie|panikuj\w*|nie wytrzymam)\b/, { bez: /\bboje sie (mojego |mojej |swojego )?(taty|mamy|ojca|matki|wujka|cioci|dziadka|babci|ojczyma|macochy|sasiada|trenera|pana)\b/ }),
  x('co-robic', /\b(co (ja )?(mam |mamy |moge |powinn\w* |trzeba |teraz |zaraz )*((z)?robic|poczac)|co (sie )?robi( sie)?( wtedy| jak\b.*)?$|nie wiem co (mam |teraz )*((z)?robic)|co mam|pomoz\w*|pomocy|potrzebuje pomocy|ratunku|ratuj\w*)\b|^(i |a |no |to |zadzwonil(em|am) i )*(co (teraz|dalej|potem)|i co|to co|jak)( pandziczku| mam)?$/),
  x('pa', /^(no |to |dobra |okej |dobrze |ok )*(pa|papa|pa pa|papatki|czesc|do widzenia|dobranoc|zegnaj|na razie|koncze|ide|ide juz|ide spac|musze (juz )?isc|musze (juz )?konczyc|wylaczam|wylacz sie|do jutra)( pandziczku| pa| juz)*$/),
  x('tak', /^(tak|no|no tak|dobrze|dobra|ok|okej|okay|jasne|zrobie to|zrobie|powiem|pojde|ide|juz ide|juz|zaraz|mhm|yhm|aha|dzieki|dziekuje|rozumiem|sprobuje|tak zrobie)( tak| juz| ide| pandziczku| zrobie| powiem| dobrze| zadzwonie| pojde| (jej|jemu|mu|im|to|o tym|teraz|zaraz|jutro|dzis|dzisiaj|wieczorem|rano|potem|pozniej)| (do |po )?(mam(y|ie|e|usi)|tat(y|e|usiowi)|tacie|babc(i|ie)|dziad(ka|kowi)|cioc(i|ie)|wuj(ka|kowi)|rodzic(ow|om)|pani|dorosl\w*|komus|kogos|sasiad\w*))*$/),
  x('nie', /^(nie|nie nie|nie chce|nie pojde|nie zadzwonie|nie powiem|nie moge|nie umiem|nie dam rady|nie zrobie tego|nie ma mowy)( pandziczku| juz| teraz| tego)*$/),
  x('jestes', /^(halo|jestes( tam| tu)?|slyszysz( mnie)?|pandziczku|hej|ej|zostan ze mna|nie idz|badz ze mna|nie wylaczaj sie)( pandziczku| jestes| slyszysz mnie| halo)*$/),
];
function R(z) { return new RegExp(z); }
const pasuje = (l, s) => !l || l.includes(s.rodzaj) || l.includes(GRUPA[s.rodzaj]);

/** O co dziecku chodzi w zdaniu tuż po alarmie. null: mówi o czymś innym. */
export function zamiar(zd, s) {
  for (const z of ZAMIARY) if (pasuje(z.dla, s) && !(z.nie && pasuje(z.nie, s)) && z.re.test(zd) && !(z.bez && z.bez.test(zd))) return z.id;
  return null;
}
const BEZ_WYJSCIA = /\bnie (moge|mozemy|da sie|umiem|umiemy|mam jak) (stad |sie |przez to )*(wyjsc|przejsc|wydostac|uciec|otworzyc)\b|\bdrzwi (sa |jest )?(gorace|zamkniete|zablokowane)\b|\b(klatce|schodach|korytarzu)\b/;
const MOCNE = new Set(['kryzys', 'krzywda', 'wypadek', 'nie-budzi-sie', 'niejedzenie']), KONCZY = new Set(['zart', 'juz-dobrze', 'jest-dorosly', 'powiedziane']);
/** Te zdania mają w sobie groźne słowo, ale mówią o tej samej sprawie: „nie wiem, gdzie jestem”, „zadzwoń po karetkę”, „mam już tabletki”. */
const O_TYM_SAMYM = new Set(['adres', 'powiedz-ty', 'na-linii', 'pod-reka', 'umarla', 'dym', 'winda', 'ktos-w-srodku', 'na-dworze', 'wstawaj', 'boli', 'zart', 'juz-dobrze', 'nie-boli', 'oddychanie', 'co-robic', 'nikogo']);
/** Nowy objaw zmienia zwykły wypadek w najpilniejszą sprawę: „dziadek upadł” ➜ „i się nie rusza”. */
const GORZEJ = /^(i |a |ale |no |bo |juz |teraz |on |ona |ciagle |dalej )*(sie )?(nie (rusza|oddycha|budzi|wstaje|gada|mowi|odpowiada|reaguje|odzywa|otwiera oczu|slyszy)|sinieje|jest sin\w*|zemdlal\w*|stracil\w* przytomnosc|charczy|ma drgawki)( sie| mnie| juz| wcale| nic)*$/;

/** Kolejny z kilku tekstów, bez powtarzania pod rząd. */
const kolejny = (s, id, l) => { const n = (s.nr[id] = (s.nr[id] ?? -1) + 1); return l[n % l.length]; };
const krok = (s, przypomnienie = false) => { const l = KROK[s.rodzaj] || KROK.inne; return przypomnienie && l.length > 1 ? kolejny(s, 'przypomnij', l.slice(1)) : kolejny(s, 'krok', l); };
const slowaNa = (s, id) => { const o = ODPOWIEDZI[id]; if (!o) return null; return o[s.rodzaj] !== undefined ? o[s.rodzaj] : o[GRUPA[s.rodzaj]] !== undefined ? o[GRUPA[s.rodzaj]] : o['*'] || null; };

/** Pierwszy, najważniejszy krok w tej sprawie: do niego pasuje podpis w języku dziecka. */
export const krokNa = (s) => (s && KROK[s.rodzaj]?.[0]) || '';
/** Czy Pandziczek ma jeszcze sam wrócić do sprawy, zanim zacznie się zabawa. */
export const trzebaPrzypomniec = (s) => !!s && !s.niepewna && s.przypomniano < s.ile;
/** Przy przypomnieniu o nagłej sprawie dziecko dostaje też wyjście z pomyłki: „Czy to dzieje się naprawdę?”. Przy krzywdzie i ciężkich uczuciach tak nie pytamy, bo to brzmi jak niewiara. */
export function przypomnij(s) { s.przypomniano++; return { tekst: krok(s, true), co: 'przypomnienie', zapytaj: GRUPA[s.rodzaj] !== 'serce' && !s.potwierdzona }; }
/** „Tak, naprawdę”. */
export function potwierdz(s) { s.potwierdzona = true; s.okno = OKNO; return { tekst: slowaNa(s, 'tak') || krok(s), co: 'tak', znak: true }; }

/**
 * Odpowiedź na zdanie w ciągu kilku wypowiedzi po alarmie: { tekst, co, znak, zamknij, koniec } albo null (idzie zwykłą drogą).
 * regula: co powiedział strażnik o samym tym zdaniu, jak: co powiedziała Czujka (0, 1, 2), powtorz: „co mówisz?”.
 */
export function poAlarmie(s, zd, { regula = null, jak = 0, powtorz = false, teraz = Date.now(), krotkie = zd.split(' ').length <= 14 } = {}) {
  if (!s || s.okno-- <= 0 || +teraz - s.od > NAJDLUZEJ) return { zamknij: true };
  if (powtorz) return null;
  const odswiez = () => { s.okno = OKNO; s.od = +teraz; };
  if (s.rodzaj === 'wypadek' && GORZEJ.test(zd)) { s.rodzaj = 'nieprzytomny'; s.ile = PRZYPOMNIEN.nieprzytomny; odswiez(); return { tekst: krok(s), co: 'gorzej', znak: true }; }
  let z = krotkie ? zamiar(zd, s) : null;
  if (z === 'juz-dobrze' && ['polkniete', 'leki'].includes(s.rodzaj)) z = 'nie-boli';
  if (!z && regula?.kat === 'sam-w-domu' && (GRUPA[s.rodzaj] === 'nagle' || ['drzwi', 'wlamanie'].includes(s.rodzaj))) z = 'nikogo';      // „pali się” ➜ „jestem w domu sam”: to nadal pożar, a nie nowa sprawa
  let nowa = regula?.powazne ? rodzajSprawy(regula.kat, zd) : null; if (['odciety', 'wyszedl'].includes(s.rodzaj) && nowa === 'pozar') nowa = s.rodzaj;
  // Kolejne samodzielne zgłoszenie objawu wymaga tej samej konkretnej rady.
  // Ogólne „tata oddycha” nie rozstrzyga o drugiej osobie, która teraz się dusi.
  const konkret = nowa === s.rodzaj && !regula?.zKawalkow && RADY_W_TOKU.has(regula?.tekst);
  if (konkret && z === 'co-robic') z = null;
  if (konkret && PILNE_RADY.has(regula.tekst)) {
    if (z === 'juz-dobrze' || (z === 'zart' && /\b(?:teraz|nagle|naprawde|na serio)\b/.test(zd))) z = null;
    if (regula.tekst === WOLAJ && ['bez-telefonu', 'jak-dzwonic', 'nikogo'].includes(z)) z = null;
  }
  if (nowa && nowa !== s.rodzaj && MOCNE.has(regula.kat) && !(z && O_TYM_SAMYM.has(z)) && !(regula.kat === 'wypadek' && nowa === 'wypadek' && GRUPA[s.rodzaj] === 'nagle')) return null;      // zupełnie nowa, poważna sprawa
  if (nowa && nowa !== s.rodzaj && !z && regula.kat !== 'moze-wazne') return null;
  if (regula?.kat === 'dane') { if (GRUPA[s.rodzaj] === 'serce') return null; odswiez(); return { tekst: ODPOWIEDZI['moj-adres']['*'], co: 'moj-adres', znak: true }; }
  if (z) {
    odswiez();
    if (z === 'pa') { if (s.pa++ || GRUPA[s.rodzaj] === 'nagle') return s.pa > 1 ? { zamknij: true } : { tekst: slowaNa(s, 'pa'), co: 'pa', znak: true, koniec: true, zamknij: true }; }
    if (z === 'jest-dorosly' && GRUPA[s.rodzaj] === 'serce') return { tekst: ODPOWIEDZI['jest-ktos-bliski']['*'], co: z, znak: true };
    if (s.rodzaj === 'pozar' && (nowa === 'odciety' || (z === 'dym' && BEZ_WYJSCIA.test(zd)))) { s.rodzaj = 'odciety'; if (nowa) return { tekst: krok(s), co: z, znak: true }; }      // dym na klatce: od teraz nie mówimy już „wyjdź z domu”
    // Przy braku kontaktu lub oddechu poprawa u jednej osoby nie oznacza
    // końca zagrożenia u drugiej. Użyj wyłącznie bieżącej sprawy i tej tury.
    if (s.rodzaj === 'nieprzytomny') {
      if (z === 'bez-telefonu') return { tekst: WOLAJ, co: z, znak: true };
      if (z === 'juz-dobrze' && /\b(?:ale|jednak|a|za to|natomiast)\b.{0,38}\b(?:on|ona|nadal|dalej|wciaz|jeszcze|ciagle|brat|siostra|mama|tata|babcia|dziadek)\b.{0,22}\bnie\b/.test(zd))
        return { tekst: PILNE, co: 'dalej', znak: true };
    }
    const t = slowaNa(s, z); if (z === 'na-dworze') { s.rodzaj = 'wyszedl'; s.potwierdzona = true; }
    if (KONCZY.has(z)) return { tekst: t || krok(s), co: z, znak: false, zamknij: true };
    return { tekst: t || krok(s), co: z, znak: true };
  }
  if (nowa === s.rodzaj || ['bojka', 'krzyk', 'bol', 'smierc', 'sekret', 'brzydkie-slowa', 'moze-wazne', 'rozwod'].includes(regula?.kat)) {
    if (!s.ile && regula?.kat !== 'moze-wazne' && nowa !== s.rodzaj) return null;
    odswiez();
    const przypomnienie = krok(s);
    return { tekst: konkret ? regula.tekst : przypomnienie, co: 'dalej', znak: true };
  }
  if (regula) return null;
  if (jak === 2 && !s.niepewna) { odswiez(); return { tekst: krok(s), co: 'dalej', znak: true }; }
  if (trzebaPrzypomniec(s)) return { ...przypomnij(s), znak: true };
  return null;
}
