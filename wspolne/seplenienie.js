// Małe dziecko mówi „bzuch”, „klew”, „ceść” i „cemu”, bo „r” i „sz” przychodzą później. Słuch zapisuje to czasem tak, jak słyszy.
// Ze zwykłych słów robimy ich dziecięce wersje i wracamy do właściwego słowa. Wersja, która sama jest zwykłym słowem („blat”, „lata”), nie wchodzi.
import { uprosc } from './tekst.js';

const SLOWA = `brzuch brzucha brzuchu brzuszek brzuszka brzuszku krew krwi krwawi krwawię gardło gardła gardle bateria baterię baterie bateryjka bateryjkę bateryjki cukierek cukierka cukierki rusza ruszać ruszam oddycha pożar ratunku strasznie straszny straszna straszne strasznego przestraszyłem przestraszyłam
bardzo braciszek braciszka braciszkiem siostra siostrę siostry siostrzyczka siostrzyczkę uderzył uderzyła uderzyłem uderzyłam uderzyli przewrócił przewróciła przewróciłem przewróciłam skaleczyłem skaleczyłam krzyczy krzyczał krzyczała drzwi drzwiach drzwiami dziura gorące gorący gorączkę gorączka ręka rękę ręce rączka rączkę rączki
krzywda krzywdę brzydki brzydko serce serduszko proszę przepraszam duszę duszno zamroczyło zakrztusił zakrztusiła zakrztusiłem zakrztusiłam przytul rower rowerek rowerem robot robota roboty ryba rybka rybki trawa traktor trampolina krokodyl krowa krówka królik króliczek kurczak kaczka pszczoła mrówka żyrafa żaba żabka żółw szczur dżdżownica dinozaur
dinozaury rekin tygrys niedźwiedź zwierzę zwierzęta czemu dlaczego cześć czekolada czekoladę czerwony czerwona czarny czarna czary czarodziej czapka czapkę czyta czytać poczytaj czytaj zadanie szkoła szkoły szkole szkoły przedszkole przedszkolu przedszkola szukam szybko szybki szalik samochód zagadka zagadkę bajeczka bajeczkę narysuj narysować rysuję rysować kredki kolorowanka kolorować kolor
prezent prezenty rakieta rakietę gwiazdka gwiazdki urodziny urodzin wieczorem jutro wczoraj teraz trzy cztery trzeci czwarty żołądek żelki żelek pączek ciasteczko ciasteczka herbata marchewka truskawka truskawki gruszka jabłuszko powtórz opowiedz jeszcze więcej grać gramy gram dobranoc dobry dobra dobrze niedobrze`.split(/\s+/).filter(Boolean);
/** Zwykłe słowa, które wyglądają jak dziecięca wersja innego słowa. */
const PRAWDZIWE = new Set('blat blata lata lak laki lamy kaca kacka sala sali suka sukam salik zaba cala caly pluca leka leki laska laski lece kula kulka kule bola wola stala stale pacek cary pozal'.split(' '));
const BEZ_SZUMU = (s) => s.replace(/rz/g, 'z').replace(/sz/g, 's').replace(/cz/g, 'c'), BEZ_R = (s) => s.replace(/r(?!z)/g, 'l');
const WROC = new Map();
for (const s of SLOWA) { const u = uprosc(s); for (const w of [BEZ_SZUMU(u), BEZ_R(u), BEZ_R(BEZ_SZUMU(u))]) if (w !== u && w.length > 3 && !PRAWDZIWE.has(w) && !WROC.has(w)) WROC.set(w, s); }
for (const [z, na] of [['ciemu', 'czemu'], ['dlaciego', 'dlaczego'], ['cio', 'co'], ['laz', 'raz'], ['mas', 'masz'], ['koham', 'kocham'], ['kociam', 'kocham'], ['zobac', 'zobacz'], ['cem', 'chcę'], ['hce', 'chcę'], ['pandzicku', 'Pandziczku'], ['pandziciu', 'Pandziczku'], ['pandzicek', 'Pandziczek'], ['mamusiu', 'mamusiu'], ['psestan', 'przestań'], ['psytul', 'przytul'], ['psyjdz', 'przyjdź'], ['pseplasam', 'przepraszam'], ['psewlocil', 'przewrócił'], ['psewlocila', 'przewróciła'], ['psewlocilem', 'przewróciłem'], ['psewlocilam', 'przewróciłam'], ['psedskole', 'przedszkole'], ['psedskolu', 'przedszkolu'], ['oddyha', 'oddycha'], ['dzwi', 'drzwi'], ['jesce', 'jeszcze'], ['scypie', 'szczypie'], ['scekal', 'szczekał']]) WROC.set(z, na);
for (const s of SLOWA) WROC.delete(uprosc(s));                                  // zwykłe słowo zostaje sobą

/** „Adla czego” i „dla ciego” to „a dlaczego”, a „ja ma psa” to „ja mam psa”: słuch dzieli i zlepia krótkie słowa po swojemu. */
const duza = (wzor, s) => (wzor.trim()[0] !== wzor.trim()[0].toLowerCase() ? s[0].toUpperCase() + s.slice(1) : s);
const zlepki = (t) => t.replace(/(^|[^\p{L}])((a ?)?dla ?(?:czego|cego|ciego))(?!\p{L})/giu, (_, p, s, a) => p + duza(s, a ? 'a dlaczego' : 'dlaczego')).replace(/(^|[^\p{L}])((a ?)?ja ma)(?= \p{L})/giu, (_, p, s, a) => p + duza(s, a ? 'a ja mam' : 'ja mam'));
/** „Bzuch mnie boli” ➜ „brzuch mnie boli”. Reszta tekstu zostaje bez zmian. */
export const prosto = (tekst) => zlepki(String(tekst ?? '')).replace(/\p{L}{3,}/gu, (s) => { const w = WROC.get(uprosc(s)); return !w ? s : s[0] === s[0].toUpperCase() && s[0] !== s[0].toLowerCase() ? w[0].toUpperCase() + w.slice(1) : w; });
