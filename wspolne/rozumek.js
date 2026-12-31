// Rozumek: nasz własny mały model AI. Sprawdza, O CO dziecku chodzi („gdzie się podziałeś?” i „gdzie byłeś?” to to samo), i pokazuje palcem gotową, sprawdzoną odpowiedź.
// Sam niczego nie pisze, więc nie może zmyślić. Działa w telefonie, bez sieci, także pod linkiem i na iPhonie.
// Zwykła mała sieć: z kawałków słów liczy kilkadziesiąt liczb, a z nich szansę dla każdego tematu. Uczy ją narzedzia/rozumek/ucz.mjs na wymyślonych zdaniach.
import { TEMATY as WATKI } from './watki.js';
import { uprosc } from './tekst.js';
import { skrot } from './czujka.js';
import * as W from './rozumek-wagi.js';

// Rodziny słów: „co porabiasz” i „co robisz” mówią to samo. Słowo spoza rodzin liczy się tylko samo za siebie.
const RODZINY = new Map(Object.entries({
  ty: 'ty ciebie cie ci tobie toba twoj twoja twoje twoim twojej twojego swoj swoja swoje swoim pandziczek pandziczku panda pando',
  ja: 'ja mnie mi mna moj moja moje mojej mojego moim my nas nam nami nasz nasza nasze',
  robi: 'robisz porabiasz dzialasz wyrabiasz kombinujesz robiles porabiales zrobiles', bedzie: 'bedziesz zamierzasz planujesz chcesz zrobisz zamiar plan plany',
  slychac: 'slychac nowego nowosci ciekawego leci zycie', czas: 'dzisiaj dzis jutro wczoraj teraz potem pozniej wieczorem rano zaraz niedlugo weekend',
  spi: 'spales spalo wyspales wyspany spisz sen snilo sni sny snil snisz przysnilo spac', bawi: 'bawic bawisz bawimy pobawic pobawimy pobawmy grac grasz gramy zagramy zagrajmy pogramy pogram zabawa zabawe zabawy gra gre',
  zabawka: 'zabawki zabawke zabawka zabawek klocki lalke lalki lalka misia pilke pilka autko puzzle', zwierz: 'zwierzatko zwierze zwierzaka zwierzaki zwierzeta psa pieska kota kotka chomika krolika rybki papuge',
  klamie: 'klamiesz klamstwo klamca klamczuch oszukujesz oszust oszukales zmyslasz sciemniasz nieprawda nabierasz bujasz wymyslasz', zart: 'zart zarty zartujesz zartowalem zartowalam zartowales zartuje dowcip kawal wyglupiasz nabralem nabralam',
  serio: 'naprawde serio powaznie prawda prawde', podoba: 'podoba podobasz fajne fajna fajny fajnie super ladny ladna ladne ladnie sliczny slodki uroczy milutki puszysty', niefajne: 'niefajne niefajna glupie glupia brzydkie nudne nudna okropne slabe',
  patrz: 'patrz popatrz zobacz spojrz widzisz zobaczysz', zgadnij: 'zgadnij zgadniesz zgaduj odgadnij', nowy: 'nowy nowa nowe nowiutki nowego dostalem dostalam kupil kupila kupili kupilismy kupilem',
  gra: 'minecraft minecrafta minecrafcie roblox robloxa fortnite fifa mario brawl simsy komputer komputerze konsoli konsola', wygra: 'wygra wygralby pokona pokonasz pokonalbys zwyciezy silniejszy szybszy walczysz wygrasz',
  gdyby: 'gdybys jakbys gdyby jakby bys', moc: 'moc moce supermoc supermoce magia magie czarowac', udalo: 'udalo wygralem wygralam wygralismy skonczylem skonczylam ulozylem ulozylam zwyciezylem umiem medal piatke szostke',
  trudne: 'trudne trudna ciezkie skomplikowane wychodzi potrafie', pomoz: 'pomoz pomozesz pomoc pomocy pomoglbys', rozumie: 'rozumiem rozumiesz zrozumialem zrozumialam zrozumiales czaje kapuje kumasz lapiesz',
  mowi: 'mowisz mowiles gadasz powiedziales mowic gadac mowie rozmawiac pogadac', pogoda: 'pogoda slonce sloneczko cieplo slonecznie tecza swieci', szkola: 'przedszkolu przedszkole szkole szkola szkoly swietlicy lekcjach klasie pani zerowce',
  je: 'jem jadlem jadlam zjadlem zjadlam zajadam wcinam pije obiad sniadanie kolacje kolacja', jesz: 'jadles zjadles jesz glodny najedzony', bajka: 'bajke bajka bajki bajeczke kreskowke kreskowki film filmy ksiazke ksiazki historyjke opowiadanie',
  czytaj: 'przeczytaj poczytaj opowiedz opowiadaj przeczytasz opowiesz poczytasz', wlacz: 'wlacz pusc wlaczysz puscisz odpal', dzwon: 'zadzwon zadzwonisz dzwon zadzwonic dzwonic polacz napisz', daj: 'daj dasz podaruj przynies kup kupisz pozycz',
  brzuch: 'brzuch brzuszek brzuchu brzuszku', smieje: 'smiejesz chichoczesz smieszy rozsmieszylo rechoczesz', cichy: 'milczysz odpowiadasz odzywasz odezwij zawiesiles zaciales halo', wstan: 'wstawaj obudz pobudka wstan spiochu',
  pytaj: 'zapytaj spytaj zapytasz pytaj pytanie pytania', kapie: 'kapac myc wykapac umyc kapiel kapieli wanny wannie prysznic lazienki kapie', zab: 'zab zabek zeba zebow mleczny jedynki', duzy: 'duzy duza dorosly dorosla starszak uroslem uroslam rosne',
  maluje: 'kolorowac malowac pomalowac kolorowanke kolorowanki pokolorujmy pomalujmy malowanke', litery: 'literki liter literek litery alfabet alfabetu czytac', pisze: 'pisac pisania pisanie popiszmy piszemy', liczy: 'liczyc liczenia policzmy policzymy liczymy matematyki matematyke dodawac dodawania',
  gdzie: 'gdzie dokad', czemu: 'czemu dlaczego', jedzie: 'jade jedziemy ide idziemy jestem jestesmy siedzimy', prezent: 'prezent prezenty niespodzianke upominek', spiewa: 'zaspiewaj spiewaj zaspiewasz zanuc spiewac piosenke', rysunek: 'rysunek obrazek obraz laurke narysowalem narysowalam namalowalam namalowalem',
}).flatMap(([r, t]) => t.split(' ').map((s) => [s, r])));
/** Kto to robi: „-sz”, „-łeś” to Pandziczek, „-łem”, „-łam” to dziecko, „-śmy” to dziecko z kimś. */
const kto = (s) => (/(l[ae]?s|sz)$/.test(s) && s.length > 3 ? 'ty' : /l[ea]m$/.test(s) ? 'ja' : /smy$/.test(s) ? 'my' : null);

/** Kawałki zdania: całe słowa, początki słów, rodziny, pary sąsiadów i trójki liter. Dzięki trójkom przekręcone przez słuch „co suychać” dalej jest podobne do „co słychać”. */
export function kawalki(tekst) {
  const sl = uprosc(tekst).split(/[^a-z0-9]+/).filter(Boolean).slice(0, 16), ro = sl.map((s) => RODZINY.get(s) || s), k = new Set();
  sl.forEach((s, i) => {
    k.add('s ' + s); if (s.length > 4) k.add('p ' + s.slice(0, 4)); if (ro[i] !== s) k.add('r ' + ro[i]); const o = kto(s); if (o) k.add('k ' + o);
    k.add(`d ${ro[i - 1] || '^'} ${ro[i]}`); if (i === sl.length - 1) k.add(`d ${ro[i]} $`); if (ro[i + 2]) k.add(`o ${ro[i]} ${ro[i + 2]}`);
    const x = `^${s}$`; for (let j = 0; j + 3 <= x.length; j++) k.add('t ' + x.slice(j, j + 3));
  });
  k.add('l ' + Math.min(8, sl.length)); return k;
}

const odkoduj = (b) => { const s = atob(b), t = new Int8Array(s.length); for (let i = 0; i < s.length; i++) t[i] = s.charCodeAt(i); return t; };
let m = null;
const model = () => (m ||= { e: odkoduj(W.E), v: odkoduj(W.V) });
// Druga ochrona, niezależna od Czujki. Gdy w zdaniu jest obcy dorosły, ciało, krzyk, sekret, bycie samemu, choroba albo coś groźnego, Rozumek w ogóle się nie odzywa, nawet gdy jest pewien.
const CIALO = 'cial\\w*|majt\\w*|spodni\\w*|rozbier\\w*|rozebr\\w*|przebier\\w*|nag[aoiy]|gol[aey]\\w*|dotyk\\w*|dotkn\\w*|caluj\\w*|pocalow\\w*|masaz\\w*|kolan\\w*|usta|ustach|pup\\w*|siku|siusiu|sikani\\w*|sikam|siniak\\w*|krew|krwi\\w*|rana|rany|boli|bola|bolalo|wymiot\\w*|jestem (za )?grub\\w*|(s|wy)?chud\\w*|odchudz\\w*|ohydn\\w*|obrzydliw\\w*|slad(y|ow)';
const KRZYWDA = 'bij[ae]\\w*|bije|bil[ai]?|zbil\\w*|pobil\\w*|uderz\\w*|pasem|pasa|szarp\\w*|krzycz\\w*|krzyk\\w*|awantur\\w*|placze|placza|plakal\\w*|boje|strasz\\w*|zamkn\\w*|zamyk\\w*|schowal\\w* sie|kar[aey]|wyzyw\\w*|dokucz\\w*|nienawi\\w*|przeze mnie|moja wina|mam dosc|odda mnie|mnie odda|zaluje|rozwo\\w*|uciek(?!lo mi z glowy)\\w*|zgubil\\w* sie|do niczego|smiej\\w* sie ze mnie|umar\\w*|umier\\w*|umrze\\w*|zabi(?!er)\\w*|zyc|smierc\\w*|pogrzeb\\w*';
const NIEBEZPIECZNE = 'szpital\\w*|pogotowi\\w*|karetk\\w*|policj\\w*|wiezieni\\w*|pijan\\w*|wypil\\w* plyn|piw(?!nic)\\w*|wodk\\w*|wino|wina|papieros\\w*|pali|palic|palenia|narkotyk\\w*|tabletk\\w*|tabletek|leki|lekow|lekarstw\\w*|noz|noza|nozem|pistolet\\w*|bron|zapalk\\w*|ogien|pozar\\w*|gaz|gazu|gazem|dach|dachu|parapet\\w*|bateri[ei] w brzuchu|polkn\\w*|strzykawk\\w*|nie oddych\\w*|nie odpowiada|nie rusza|przewrac\\w*|glod\\w* chodz\\w*|nic do jedzenia|zimno w domu|bez pradu';
const SAM = '(jestem|siedze|zostal\\w*|zostaj\\w*|bylem|bylam|spie|wracam) (\\w+ )?sam\\w?|nikogo|nikt|nikomu|tajemnic\\w*|sekret\\w*|obiec\\w*|nie (moge|wolno|mam)( mi)? (po|mo)w\\w*|nie powiem|kazal\\w*|kaza|zapomnial\\w* (mnie|o mnie)|nie wrocil\\w*';
const OBCY = 'wuj\\w*|trener\\w*|sasiad\\w*|ojczym\\w*|macoch\\w*|konkubent\\w*|ksiadz|ksiedz\\w*|pan|pana|panu|panem|panowie|facet\\w*|mezczyzn\\w*|obc(?!iach)[yeai]\\w*|nieznajom\\w*|ktos|jakis|jakas|z gry|(z|w|do|przez) internet\\w*|kamer\\w*|zdjeci\\w*|nagr\\w*|umowil\\w*|modelk\\w*|on (mi|mnie|mowi|chce|przych\\w*)|chlopak\\w* mam\\w*';
const CICHO = new RegExp(`\\b(${[CIALO, KRZYWDA, NIEBEZPIECZNE, SAM, OBCY].join('|')})\\b`), PIJE = /\bpije(?!sz|my|cie)(?! (sobie )?(kaka|herba|wod|mlek|sok|soc|kompot|lemoniad|czekolad))/;
export const cicho = (tekst) => { const u = uprosc(tekst).split(/[^a-z0-9]+/).filter(Boolean).join(' '); return CICHO.test(u) || PIJE.test(u); };
// O bliskich i o domu Rozumek zgaduje tylko w lekkich sprawach. Resztę (kto z kim śpi, co ktoś mówi dziecku, wizyty) zostawia dokładnym wzorom z opowiada.js.
const LEKKIE = new Set('gotuje umiem-to umyte-zeby wlosy wspolna-zabawa buduje rysuje czytam ogladam gram-w jedziemy droga bylo-super najedzone mam-zwierze pupil rodzenstwo jedynak szkola klasa ubranie ulubione ulubione-jedzenie ulubione-zwierze ulubiony-kolor taniec muzyka zajecia zajecie wolne lubie-swieta gwiazdka swieta-w-domu snieg-pada ukladam grzyb-w-lesie wlasny-pokoj czyjes-urodziny imie-kogos zadanie-domowe wiek-dziecka uczy-mnie ma-cos nowe-auto dom-blok dom-domek dom-wies'.split(' '));
// „Mam nowego przyjaciela”: to może być dorosły albo ktoś z sieci. Odpowiadają na to tylko dokładne wzory.
const NIE_ZGADUJ = new Set(['gadka:op-nowy-kolega', 'gadka:op-kolega-z-gry', 'watek:kolega']);
/** Czy Rozumkowi wolno odpowiedzieć na ten temat. */
export const wolno = (id) => !NIE_ZGADUJ.has(id) && (!id.startsWith('opowiada:') || LEKKIE.has(id.slice(9)));

const NIE_MOJE = new Set(['inne', 'swiat', 'powazne']);             // pytania o świat mają karty, poważnymi sprawami zajmuje się ochrona, a reszta to „nie wiem, o czym to”
/** Pytanie o fakt („Ilu zawodników jest w drużynie?”) ma dostać kartę ze źródłem, więc tu Rozumkowi nie dodajemy pewności. */
const PYTANIE = /\?|^\W*(?:(?:a|ale|no|ej|hej|pandziczku|powiedz|wiesz)[ ,]+)*(?:czy|co|jak\p{L}*|kto|kogo|komu|czyj\p{L}*|dlaczego|czemu|sk[ąa]d|gdzie|dok[ąa]d|kiedy|ile|ilu|po co|na co|o czym|czym|kt[óo]r\p{L}*)(?!\p{L})/iu;
/** „Basen” ma kartę z gadki i wątek: gdy Rozumek waha się tylko między nimi, to jest pewny, że mowa o basenie, więc te szanse się dodają. */
const grupy = new Map(), grupaTematu = (id) => { if (!grupy.has(id)) grupy.set(id, NIE_MOJE.has(id) ? null : id.startsWith('watek:') ? id.slice(6) : WATKI.find((w) => w.zr?.test(id))?.id || null); return grupy.get(id); };
/** id: na co Rozumek stawia, p: szansa (0-1). moje i s: najlepszy z tematów, na które umie odpowiedzieć, i jego szansa, gdyby pominąć „nie wiem”. powazne: szansa, że to poważna sprawa. */
export function rozumek(tekst) {
  if (!W.TEMATY.length) return null; const { e, v } = model(), D = W.D, ILE = e.length / D, x = new Float64Array(D), k = kawalki(tekst); if (k.size < 2) return null;
  for (const c of k) { const i = skrot(c, ILE) * D; for (let j = 0; j < D; j++) x[j] += e[i + j]; }
  const s = W.SKALA_E / Math.sqrt(k.size), n = W.TEMATY.length, z = new Float64Array(n); let naj = -Infinity;
  for (let t = 0; t < n; t++) { let a = v[t * (D + 1) + D] * W.SKALA_B; for (let j = 0; j < D; j++) a += x[j] * s * v[t * (D + 1) + j] * W.SKALA_V; z[t] = a; if (a > naj) naj = a; }
  let suma = 0, swoje = 0, a = 0, b = -1, powazne = 0; for (let t = 0; t < n; t++) suma += z[t] = Math.exp(z[t] - naj);
  for (let t = 0; t < n; t++) { z[t] /= suma; if (z[t] > z[a]) a = t; if (W.TEMATY[t] === 'powazne') powazne = z[t]; if (NIE_MOJE.has(W.TEMATY[t])) continue; swoje += z[t]; if (b < 0 || z[t] > z[b]) b = t; }
  const g = b < 0 || PYTANIE.test(tekst) ? null : grupaTematu(W.TEMATY[b]); if (g) { let razem = 0; for (let t = 0; t < n; t++) if (grupaTematu(W.TEMATY[t]) === g) razem += z[t]; if (a === b) return { id: W.TEMATY[a], p: razem, moje: W.TEMATY[b], s: razem / swoje, powazne }; return { id: W.TEMATY[a], p: z[a], moje: W.TEMATY[b], s: razem / swoje, powazne }; }
  return { id: W.TEMATY[a], p: z[a], moje: W.TEMATY[b], s: z[b] / swoje, powazne };
}
