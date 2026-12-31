// Mózg podręczny Pandziczka: to, co ma gotową, sprawdzoną odpowiedź, obsługuje od razu, bez modelu.
// Zwraca null, gdy pytanie jest naprawdę otwarte. Wtedy serwer pyta lokalny model (LLM),
// a bez serwera odpowiada awaryjnie().
import { slowaZabawy } from './zabawa-slowa.js';
import { probaBezEkranu } from './zabawa-bez-ekranu.js';
import { zabawaDomowa } from './zabawa-dom.js';
import { pogaduchy } from './zabawa-pogaduchy.js';
import { ZWIERZETA } from './zabawa-razem.js';
import { oddychamy } from './zabawa-oddech.js';
import { wScence } from './zabawa-scenki.js';
import { minka, poMince } from './zabawa-minki.js';
import { TEMAT } from '../tresci/program.js';
import { uprosc, liczbyW, slownie, odmien, odmowa, doCzytania, Worek, zdania } from './tekst.js';
import { znajdzDzialanie, wyjasnij, noweZadanie, wielka } from './matematyka.js';
import { zTabliczki, dyktando, dyktandoWToku } from './cwiczenia.js';
import { sprawdzWejscie, opisBezZdarzenia, rozpoznajDopowiedzenie, politykaPytan, wylicza, ZASTEPCZE, WAZNA_SPRAWA } from './straznik.js';
import { czujka, niepokoj } from './czujka.js';
import { ostroznieO, podobne } from './uslyszane.js';
import { krokNa, nowaSprawa, poAlarmie, przypomnij, trzebaPrzypomniec } from './po-alarmie.js';
import { Kolega } from './kolega.js';
import { NUDA } from '../tresci/kolega.js';
import { bojeBoKtos, czyNaprawde, czyZle, czyZleWToku, czyZleWZabawie, ktoZToba } from './czy-zle.js';
import { CYRYLICA, CZY_NAPRAWDE_P, NIE_NAPRAWDE, TAK_NAPRAWDE } from '../tresci/wazne.js';
import { prosto } from './seplenienie.js';
import { grupa, czysteImie, wolacz } from './dzieci.js';
import { DZIAL, KOLEJ, W_DOL, W_GORE, poziomZadan, krok, nowaSeria, kluczDnia } from './poziom.js';
import { kalendarz, kalendarzWToku, pokazKalendarz, przypomnienie } from './notesik.js';
import { przeterminowane } from './kalendarz.js';
import { czas } from './czas.js';
import { opowiada, kartaOpowiada } from './opowiada.js';
import { doslownie, gadka, kartaGadki } from './gadka.js';
import { cicho, rozumek, wolno } from './rozumek.js';
import { lekko, podepnij, trwa as watekTrwa, wWatku, zacznijWatek } from './watki.js';
import { POWITANIA } from '../tresci/pogaduchy.js';
import { rzeczyZe, zwyklaOpowiesc, historyjka, koniecHistoryjki, dalejHistoryjka, obrazkiDo } from './historyjka.js';
import { szkola, misja, szkolaWToku, prawda, prawdaWToku, lamiglowka, ciagLiczb, tajnySzyfr, wyzwanie, wyzwanieWToku, pytaSkad, skadWiesz } from './szkola.js';
import { jezykTekstu, poSwojemu, smutneSlowa } from './obce.js';
import { PODPISY_RAD } from '../tresci/wazne-obce.js';
import { rozmowki, rozmowkiWToku, slowka, slowkoPoNiemiecku, slowkoNiemieckie, nieMamNiemieckiego, pomost, poNaszemu, trocheObcego, podpisDE, pasuje } from './rozmowki.js';
import { POWITANIA_DE, POWITANIA_DE_DUZE, POZNANIE_PODPIS, DOROSLY_SPRAWDZA_PODPIS, PRZYCISKI_DE, TROSKA_DE, PO_NIEMIECKU, ZDROBNIENIA_DE } from '../tresci/niemiecki.js';
import { GLEBIEJ, doroslej } from '../tresci/glebiej.js';
import { PISOWNIA_DUZE, POWIEDZONKA, LAMIGLOWKI } from '../tresci/glowka.js';
import { ZNACZENIA, wzmianka, znaczenie } from './znaczenie.js';
import { KARTY, O_MNIE, GRZECZNOSCI, WSTEPY, WSTEPY_DUZE, DZIECIECE_ZARTY } from '../tresci/wiedza.js';
import { tlumaczenie, liczbaPoAngielsku, ZESTAW } from './slownik.js';
import { KARTY_DUZE, POGADUCHY, POGADUCHY_DUZE } from '../tresci/starsze.js';
import { NIE_WPROST, PYTANIA, PYTANIA_DUZE } from '../tresci/pytania.js';
import { odzywka } from './odzywki.js';
import { pokaz } from './pokaz.js';
import { nieWiadomoCo, zwyklaSprawa } from './posilek.js';
import { OD_DZIECKA, OGOLNE_WIERSZE, SZCZEGOLNE, codzienne, prosiOKredki, rozbierz } from './codzienne.js';
import { gra, graWToku, nieznanaZmiana, oWysylaniuGry, prosbaOGre, prosbaOWyslanie, samaGra } from './gra.js';
import { droga, drogaWToku, prosbaODroge, samaDroga } from './droga.js';
import { tlumaczy, lekcjaWToku, prosbaOLekcje, trudnaLekcja } from './tlumaczy.js';
import { prosbaORysowanie, rysowanie, rysujeWToku } from './rysowanie.js';
import { rysunekWToku, zyczenieRysunku } from './wymysl-rysunek.js';
import { zyczenie } from './zyczenia.js';
import { lekcja } from './lekcje.js';
import { starszeRachunki } from './matematyka-starsza.js';
import { dzialTematu, nauka, prosbaOTemat, zapiszTemat, zmienStopien } from './nauka.js';
import { doWyboru } from './blisko.js';
import { atlas, atlasWToku, atlasZabawa, atlasZagadnij, nazwyW, nieznanyRekord, NA_GLOBUSIE, prosbaOMape } from './atlas.js';
import { dom, domWToku, domZabawa, poKarcie } from './domy.js';
import { NIE_MAM, NIE_MAM_DUZE, INNY_JEZYK } from '../tresci/slowniczek.js';
import { ODCINKI, O_ODCINKACH, QUIZ_ODCINKI } from '../tresci/odcinki.js';
import * as Z from '../tresci/zabawy.js';

// ------------------------------------------------------------------ dopasowanie kart

const pamiec = new Map();
const kompiluj = (w) => { let k = pamiec.get(w); if (!k) pamiec.set(w, k = w.split('+').map((g) => g.split('|').map((x) => x.trim()).filter(Boolean))); return k; };
const trafia = (a, s) => (a[0] === '=' ? s === a.slice(1) : s.startsWith(a));

function pozycje(grupa, tok, calosc) {
  const p = new Set();
  for (const a of grupa) {
    if (a.includes(' ')) { const i = (' ' + calosc + ' ').indexOf(' ' + (a[0] === '=' ? a.slice(1) + ' ' : a)); if (i >= 0) p.add(1000 + i); } else tok.forEach((s, i) => trafia(a, s) && p.add(i));
  }
  return [...p];
}
const rozne = (listy, zajete = []) => !listy.length || listy[0].some((i) => !zajete.includes(i) && rozne(listy.slice(1), [...zajete, i]));

/** Ile grup wzorca trafiło (0 = karta nie pasuje). Każda grupa musi trafić w inne słowo. */
export function ocen(karta, tok, calosc = tok.join(' ')) {
  if (karta.bez && pozycje(kompiluj(karta.bez)[0], tok, calosc).length) return 0;
  if (karta.max && tok.length > karta.max) return 0;
  let naj = 0;
  for (const w of karta.w) { const g = kompiluj(w); if (g.length > naj && rozne(g.map((x) => pozycje(x, tok, calosc)))) naj = g.length; }
  return naj;
}
const PUSTE = new Set(('a i o w z u na do od po za to jest sa sie co jak kto czy dlaczego czemu gdzie kiedy skad ile jaki jaka jakie jakiego jakiej ktory ktora ktore ten ta te tego tej tam tu tutaj mi mnie ty ja my on ona ono oni ' +
  'nam nas was wam go jej ich im jestem pandziczku pandziczek pandziczka powiedz opowiedz opowiesz wiesz chce chcialbym chcialabym prosze no ale bo ze azeby moze mozesz jeszcze cos byc takie taki taka wlasciwie naprawde tak bardzo tez juz sobie moj moja moje ' +
  'twoj twoja twoje lubisz znaczy robi robia dziala ma maja masz mam cie ciebie tobie o jako tym tylko przez przy bez dla nad pod hej czesc ej wiec potem teraz dzis dzisiaj bierze biora powstaje powstaja zrobic zrobi robimy umieram umre istnieje istnieja wyglada wygladaja isc ide moge znasz byl byla bylo byli byly bedzie beda kim czym kogo czego').split(' '));
/** Przyciski pod pytaniem z ciągiem dalszym: pasują i do „chcesz wiedzieć?”, i do „zgadniesz, ile?”. */
const dalejCzyNie = (d) => (d ? [{ n: d[0] === '@' ? 'Tak ▶️' : 'Powiedz! 👂', tak: 1 }, { n: 'Nie teraz ✋', nie: 1 }] : undefined);
const kropka = (t) => (/[.!?]$/.test(t) ? t : t + '.');
const tresciwe = (tok) => tok.filter((s) => !PUSTE.has(s) && s.length > 1);

/** Jaka część ważnych słów pytania mieści się we wzorcach karty (0..1). */
export function pokrycie(karta, tok) {
  const t = tresciwe(tok); if (!t.length) return ocen(karta, tok) > 1 || karta.w.some((w) => w.includes(' ')) ? 1 : 0;                  // „co lubisz?”, „co u ciebie?”: same drobne słowa, ale wszystkie na miejscu
  const alt = karta.w.flatMap((w) => kompiluj(w).flat()).flatMap((a) => (a.includes(' ') ? a.replace(/^=/, '').split(' ').map((x) => '=' + x) : [a]));
  return t.filter((s) => alt.some((a) => trafia(a, s))).length / t.length;
}
/** Tematy z Rozumka, które ustępują karcie, gdy mamy o tym osobną: „Znasz Elsę?” to pytanie o Elsę. */
const USTEPUJE = new Set('zab znasz-bajke kto-wygra udalo dobry-dzien gdybys nie-wlacze nie-dam za-trudne pomoz lubi-gry nie-podoba supermoc a-ty twoja-bajka twoje-zabawki prezent-dla-ciebie co-tu-robic jem co-lubisz'.split(' ').map((x) => 'gadka:' + x).concat('opowiada:rysuje', 'opowiada:ogladam', 'zabawa:propozycje'));
export function najlepsze(tekst, karty = KARTY, ile = 3) {
  const u = uprosc(tekst), tok = u.split(' ').filter(Boolean);
  return karty.map((k) => ({ k, p: ocen(k, tok, u), c: pokrycie(k, tok) })).filter((x) => x.p > 0).sort((a, b) => b.p - a.p || b.c - a.c || !!b.k.uczucia - !!a.k.uczucia).slice(0, ile);      // „boję się psów”: strach jest ważniejszy niż ciekawostka o psach
}
/** Dziecko pyta o liczbę albo o coś konkretnego, a karta tego nie mówi: „Ile waży mózg słonia?” i karta o trąbie. */
const Z_LICZBA = /\d|\b(jed(en|n\w+)|dw(a|ie|oje|och|oma|ustu|iescie|unast\w*|udziest\w*|adziesci\w*)|trz(y|ech|ema|ynast\w*|ydziest\w*|yst[au])|czter\w*|pi[ea][ct]\w*|szesc\w*|szesna\w*|siedem\w*|osiem\w*|dziewiec\w*|dziesi\w*|\w+nascie|\w+dziesiat|sto|stu|\w+set|tysi\w*|milion\w*|miliard\w*|pol|polt\w*|kilk\w*|setk\w*|setek|par[ae]|mnostwo|wiele|zadn\w*|ani|razy)\b/;
const PYTA_O = [[/\bile\b/, Z_LICZBA], [/\bile (\w+ ){0,4}waz[ya]|\bjak ciezk/, /kilogram|\bton|gram|\bwaz/], [/\bile (\w+ ){0,3}lat\b|\b(ile|jak dlugo) (\w+ ){0,3}(zyj[ae]|zyc)\b/, /\b(lat|lata|rok|roku|miesi\w*|dni|tygodni\w*)\b/], [/\bjak szybk/, /kilometr|szybk|szybsz|szybciej|samochod|sekund/], [/\bjak (wysok|dlug(i|a|ie)\b)|\bile (\w+ ){0,4}(metrow|centymetrow|mierz)/, /metr|najwiek|najwyz|najdluz|autobus|pietr/]];
const nieOTym = (u, t) => { const x = uprosc(t); return PYTA_O.some(([q, a]) => q.test(u) && !a.test(x)); };
/** Pytanie z listy tej karty (tresci/pytania.js), więc karta odpowiada na nie wprost. Porównujemy same ważne słowa i ich początki: „A dlaczego słoneczko tak świeci?” */
const wprost = (id, tok) => { const t = tresciwe(tok).map((s) => s.slice(0, 5)); return !!t.length && [PYTANIA, PYTANIA_DUZE].some((z) => (z[id] || '').split('|').some((q) => { if (!q || NIE_WPROST.includes(q)) return false; const x = tresciwe(uprosc(q).split(' ')).map((s) => s.slice(0, 5)); return t.every((s) => x.includes(s)); })); };
/** Słowa, które pasują do wszystkiego i nie mówią, o czym jest pytanie. */
const OGOLNE = /^(pierwsz|ostatni|naj(?!ad|edz)|swiat|swiec|ludz|czlowiek|dziec|napis|wymysl|odkry|nazyw|znacz|zyj|zyc|zyl|mozn|potrzeb|uzyw|dziala|robi|duz|mal[aey]|wielk|dlug|szybk|now[aey]|star[aey]|dobr|fajn|ciekaw|niekt|roznic|rozni|lubi|czym|nigdy|zawsze|kazd|duzo|wiecej|bardzie)/;
/** Luźniejsze szukanie faktów dla modelu: wystarczy jedno wspólne słowo, ale takie, które wyznacza temat. Obcy fakt jest gorszy niż żaden. */
export function faktyDla(tekst, ile = 3, wiek = 6) {
  const u = uprosc(tekst), tok = u.split(' ').filter(Boolean), t = tresciwe(tok).filter((s) => !OGOLNE.test(s));
  return [...(wiek >= 9 ? KARTY_DUZE : []), ...KARTY, ...ODCINKI].map((k) => {
    if (k.bez && pozycje(kompiluj(k.bez)[0], tok, u).length) return { k, p: 0 };
    const pierwsze = k.uczucia ? [] : k.w.flatMap((w) => kompiluj(w)[0]).filter((a) => !a.includes(' ') && a.replace('=', '').length >= 3 && !OGOLNE.test(a.replace('=', '')) && !(a.length < 4 && a[0] !== '='));
    const traf = t.filter((s) => pierwsze.some((a) => trafia(a, s))).length;
    return { k, p: ocen(k, tok, u) * 2 + traf };
  }).filter((x) => x.p > 0).sort((a, b) => b.p - a.p).slice(0, ile).map(({ k }) => (wiek >= 9 && GLEBIEJ[k.id] ? { ...k, t: GLEBIEJ[k.id][0] } : k));
}

// ------------------------------------------------------------------ krótkie sygnały

const re = (s) => new RegExp(`(^| )(${s})( |$)`);
const TAK = re('tak|no tak|jasne|pewnie|chce|chetnie|dobrze|dobra|okej|ok|dawaj|poprosze|prosze|jeszcze|jeszcze raz|jeszcze jedno|jeszcze jedna|dalej|mozemy|robimy|zgoda|no');
const ZLE_MI = /^(ja )?jestem (tu |teraz |zupelnie |calkiem |taki |taka )*(sam|sama|samiutk\w+)$|\b(zle mi|mi zle|jest mi (bardzo |tak |jakos )?zle|zle sie czuje)\b/;
const NIE = re('nie|nie chce|juz nie|wystarczy|dosc|stop|nie teraz|koniec|innym razem');
const NIE_WIEM = re('nie wiem|nie mam pojecia|poddaje sie|podpowiedz|powiedz mi|ty powiedz|nie znam|pomoz|pomocy|podpowiedz mi');
/** „Pomóż mi napisać list” to nowa prośba, a nie „nie wiem” w zagadce. */
/** Słowa, przy których Pandziczek mówi ciszej i pamięta o dorosłym, nawet gdy Czujka jest spokojna. */
const TROSKI = /\b(nikt|nikogo|sam|sama|samemu|zle|zly|zla|boli|bola|boje|bal|balam|balem|bil\w*|bije|zabier\w*|zabral\w*|wysmie\w*|smut\w*|plak\w*|placz\w*|krzycz\w*|krzyk\w*|umar\w*|umrz\w*|zgin\w*|sekret\w*|tajemnic\w*|strasz\w*|strach\w*|przestrasz\w*|kloc\w*|wstyd\w*)\b|\b(wujek|pan|trener|sasiad|ksiadz|ojczym|kuzyn|ktos|nieznajomy|obcy)\b.{0,18}\b(mowi|powiedzial|lubi|chce|kaze|prosi|przytula|caluje|glaszcze|dotyka|patrzy|pokazuje|pokazal|daje|dal|robi|zaprasza)\b.{0,18}\b(mi|mnie|mna|mam|jestem|moje|moja|moj|zebym)\b/;
const nieWiem = (u) => NIE_WIEM.test(u) && (u.split(' ').length <= 4 || !/\b(pomoz|pomocy|powiedz)\b/.test(u));
const DALEJ = re('dlaczego|czemu|jak to|opowiedz|powiedz|a co dalej|co dalej|co potem|co bylo potem|co bylo dalej|co sie stalo|co wyszlo|jak poszlo|i co|mow|wiecej|naprawde|serio');
const KONIEC = /^(?:(?:no|to|dobra|okej|ok|dobrze|pandziczku) )*(?:papa|papatki|do jutra)(?: (?:pandziczku|pandzi|papa|pa|buziaki|do jutra))*$|\b(pa pa|do widzenia|do zobaczenia|bede (juz )?konczy[cl]|juz koncze|zegnaj|musze (juz )?(isc|konczyc|leciec)|ide (juz )?spac|juz koncze|konczymy|koniec rozmowy|pozegnaj sie|na razie|chce skonczyc|wylacz sie)\b/;
const POWTORZ = /^(pandziczku )?(powtorz|powtorzysz|(czy )?mozesz (to )?powtorzyc|powiedz (to )?jeszcze raz|powtorz (to )?jeszcze raz|co (ty )?(mowisz|mowiles|powiedziales)|nie (u|do)?slysz\w*|nie doslyszal\w*|nie uslyszal\w*|co slucham|co|slucham|he|ze co|nie rozumiem|nie zrozumial\w*|(a )?co to znaczy)( prosze| pandziczku| to| cie| tego| pytania| zadania| zagadki)*$/;
const STOP = /^(?:pandziczku )?(stop|przestan( gadac| mowic)?|(badz )?cicho( badz)?|cisza|dosc|wystarczy|koniec|nie (gadaj|mow)|zamilcz|ucisz sie)( juz| pandziczku| prosze)*$/;

const ZABAWY = [
  ['tabliczka', ['=tabliczka|=tabliczke', 'odpyta|=odpytaj|przepyta|pocwicz|cwicz|=sprawdz|zagra|poucz|powtorz+tabliczk|mnozeni']],
  ['dyktando', ['=dyktando', 'odpyta|=odpytaj|przepyta|pocwicz|cwicz|=sprawdz|poucz+ortografi|pisowni']],
  ['nauka', ['=moja|=moje+=nauka|=nauke|=nauki', 'pocwiczmy|pocwiczymy+=razem|=cos', '=cos+do nauki', 'pouczmy|pouczymy|poucz|cwicz|pocwicz|pocwiczmy+=szkoly|=programu|=klasy', '=nauka']],
  ['coumiem', ['sprawdz|sprawdzmy+=co|=ile+umiem|potrafie|=wiem', '=sprawdz|sprawdzisz|przetestuj|przepytaj+=mnie', '=co+=juz+umiem']],
  ['pogaduchy', ['pogadajmy|pogadamy|pogadac|porozmawiajmy|porozmawiamy|pogaduch|pogaduszk|rozmawiajmy', '=o+=czym+rozmawia|gada|pogada', 'zapytaj|zapytasz|=pytaj+=mnie|=mi|=cos', '=zadaj+pytanie|pytanko']],
  ['misje', ['szkol|misj|nauk|lekcj|naucz|poucz|uczymy|=ucz+=ai', 'szkol|nauk|lekcj|naucz|poucz+sztuczn+inteligen', '=misja|=misje|=misji']], ['prawda', ['prawda czy|=prawda|=prawde+fals']],
  ['szyfr', ['szyfr', 'tajn+kod|wiadomosc|haslo|pismo']], ['wyzwanie', ['wyzwani', 'zadani|=misja+od pandziczka|bez ekranu|poza ekranem']], ['lamiglowka', ['lamiglow', 'zagadk|zagadek+logiczn|trudn|matematyczn', 'ciag|=ciagi+liczb']],
  ['oddech', ['oddech|oddychaj|oddychamy|wdech', '=uspokoic|uspokoj|wycisz']], ['pamiec', ['gra|gre|zagra|zabaw+pamiec|obrazk|zapamiet', '=pamiec', 'zapamiet']],
  ['powiedzonko', ['powiedzonk|przyslowi|=przyslow|=powiedzenie|=powiedzenia']], ['madre', ['=slowo|=slowa|=slowko|=slowek|=slow+madr|trudn|nowe|nowego|nowych|ciekaw']],
  ['zagadka', ['zagadk|zagadek']], ['angielski', ['angielsk|english', 'po angielsku']], ['uczucia', ['minki|=miny|=mina|emocj|uczuc']],
  ['literki', ['literk|liter|alfabet|czyta+ucz|pobaw|poucz|chce|naucz', '=literki|=litery|alfabet', 'naucz|pocwicz|ucz+czyta|pisa']],
  ['liczymy', ['policzmy|liczymy|=liczyc|matematyk|liczenie', 'zadani+matem|licz|=zadanie', 'daj|zadaj+zadanie', 'pobaw|chce|naucz+licz']],
  ['zart', ['=zart|zarcik|=zarty|=kawal|=kawaly|=kawalow|=kawalu|dowcip', 'rozsmiesz', 'cos+smieszn']],
  ['ciekawostka', ['ciekawost|ciekawego', '=powiedz|=opowiedz|=powiesz|=opowiesz+=cos', 'swiat+opowiedz|ciekaw']], ['quiz', ['quiz|konkurs']],
  ['rozmowki', ['rozmowk', 'pocwicz|cwicz|poucz|naucz|pogada|rozmawia|=mowic|=gadac+polsk']], ['slowka', ['=slowka|=slowko|=slowek|=slowa+polsk', '=slowka']],
];
/** Dla dziecka, któremu łatwiej mówić po niemiecku: najpierw to, przy czym się rozgada. */
const PO_POLSKU = ['Rozmówki 💬', 'Słówka 🔤', 'Bajeczka 📖'];

/** „Znasz legendy?”, „opowiedz mi jakąś legendę”: bajka, która ma w `s` słowo „legend”. Z tematem („legenda o Syrence”) odpowiada karta. */
const LEGENDA = /^((a|no|hej|prosze|pandziczku|czy|ty) )*(znasz|znacie|opowiedz|opowiesz|opowiadaj|powiedz|powiesz|chce|poprosze|mozesz opowiedziec) ((mi|nam|jakas|jakies|jedna|polska|polskie|stara|fajna|o) )*(legend[eya]?|legendach)( (prosze|pandziczku))*$/;
/** Zabawa zaczyna się na prośbę. „Mam jutro sprawdzian z matmy”, „mama czyta mi bajkę” i „ile liter ma alfabet” to opowieści i pytania, a nie prośby. */
const PROSI = /\b(sprawdz|sprawdzmy|chce|chcemy|chcialbym|chcialabym|poprosze|poprosimy|prosze|daj|dasz|zadaj|zadasz|opowiedz|opowiesz|powiedz|powiesz|naucz|nauczysz|poucz|pouczmy|pouczymy|pobaw|pobawmy|pobawimy|bawimy|zagraj|zagrajmy|zagramy|zagrasz|pograjmy|pogramy|gramy|zrob|zrobmy|zrobimy|robimy|pocwicz|pocwiczmy|pocwiczymy|cwiczymy|moze|mozemy|mozesz|umiesz|potrafisz|znasz|masz|dawaj|wlacz|pokaz|wymysl|ochote|ochoty|pomoz|pomozesz)\b/;
const OPOWIADA = /\b(mam|mamy|mial\w*|mielismy|mialysmy|dostal\w*|wygral\w*|przegral\w*|nie (lubie|lubi|lubimy|znosze|cierpie)|nienawidze|umiem|umiemy|umie|rozumiem|rozumie|boje|boi|bal\w*|znam|znamy|zna|ucze|uczy|ucza|uczyl\w*|nauczyl\w*|byl\w*|bedzie|beda|jest|sa|robil\w*|zrobil\w*|napisal\w*|pisal\w*|pisze|czyta|czytam|czytamy|czytal\w*|przeczytal\w*|opowiada\w*|opowiedzial\w*|opowiem|zadam|powiem|mowi|mowia|mowimy|mowil\w*|powiedzial\w*|oglada\w*|zapomnial\w*|gral\w*|gram|bawil\w*|bawie|ide|idziemy|poszl\w*|chodze|zaczyna\w*|skonczyl\w*|kazal\w*|krzyczy|krzyczal\w*|zadal\w*|zadaje|lubi|wymyslil\w*|slyszal\w*|widzial\w*|odrabiam|odrobil\w*|cwiczyl\w*|pytal\w*|pyta|uczymy sie \w+ \w+)\b|\w uczymy\b/;
const PYTA_O_COS = /^((a|ale|no|i|hej|ej|pandziczku) )*(co to|co znaczy|kto|kogo|kim|czym|dlaczego|czemu|skad|po co|do czego|z czego|czego|ile|ilu|jak|jaki|jaka|jakie|gdzie|kiedy|czy)\b/, NIE_CHCE = /\b(nie (chce|chcemy|mam ochoty|opowiadaj|zadawaj|teraz)|(juz )?wystarczy)\b(?!.*\b(chce|wole|tylko|daj|zadaj|opowiedz)\b)/;
/** „Lubię historię”, „uczymy się historii”, „historia Polski”: przedmiot w szkole, a nie prośba o bajkę. */
const PRZEDMIOT_HISTORIA = /\b(lubi\w*|uwielbia\w*|kocham|wole|ulubion\w*|lekcj\w*|przedmio\w*|sprawdzian\w*|klasowk\w*|kartkowk\w*|uczymy|uczy|ucze|zadan\w*|zadane|pani|pan|z|na)\b.*\bhistori(a|e|i)\b(?! o\b)|\bhistori(a|i)\b (?!o |na dobranoc|dla mnie|mi\b|teraz|prosze|pandziczku|jakas|jeszcze|z )\w+/;
/** „To był kawał drogi”: tu nikt nie prosi o dowcip. */
const KAWAL_CZEGOS = /\bkawal (drogi|czasu|swiata|roboty|pracy|pizzy|ciasta|tortu|chleba|sera|miesa|lodu|zycia|chlopa|nieba|ziemi|czekolady|historii|deski|drewna)\b/;
/** „Nie rozumiem tego słowa”, bez samego słowa. */
const KTORE_SLOWO = /^((a|ale|no|ja|bo|pandziczku) )*(nie (rozumiem|znam|kumam|czaje|wiem co (to )?znaczy|wiem co to( jest)?)( (tego|tych|jednego|jakiegos|pewnego|takiego|to|jakies|jedno|takie|pewne))?|(mam|jest) (takie |jedno )?(trudne|dziwne|nieznane)) (slowa|slowo|slow|wyrazu|wyraz)$/;
/** Krótka odpowiedź „nie”, „nie wiem”, „nic” na luźne pytanie Pandziczka. Nasze reakcje (r) do niej pasują, więc nie ma po co proponować czegoś łatwiejszego. */
const ODMAWIA = /^((a|no|ja|to|chyba|jeszcze|raczej|w sumie|sam|sama) )*(nie|nie nie|nie wiem|nie umiem|nie potrafie|nie pamietam|nic|niczego|zadn(a|e|ego|ej|y)|zaden|nie mam|nie lubie|nie bardzo|nigdy|wcale|nic takiego|wszystko|wszystkie|rozne|roznie|obojetnie)( (pandziczku|jeszcze|niestety|juz|naprawde|takiego|takiej))*$/, NOWA_GADKA = /^gadka:(cu|op|pa|za|pr)-/;
/** Zabawy, do których da się wrócić po wtręcie: powtarzamy ostatnie zdania. */
/** Smutne tematy, przy których zostaje znak dla dorosłego, gdy Czujka go chce. */
const Z_ZNAKIEM = new Set(['cu-jak-powiedziec', 'cu-a-jak-nie', 'cu-bliski-choruje', 'cu-nie-chce-ze-mna', 'cu-sam-na-przerwie']);
const TRWA = new Set(['szkola', 'prawda', 'dyktando', 'gra', 'rozmowki']), ZAGADKI = /^(zagadka|lamiglowka|szyfr)$/, ZABAWOWE = /^(quiz|literki|kolory|angielski|uczucia|prawda|pamiec|gra|droga|lekcja|rozmowki)$/;
/** Rysunek, strzałki i gra zostają na ekranie: Pandziczek odpowiada, a dziecku nic nie znika spod palca. */
const TRZYMA = new Set(['rysuje', 'droga', 'lekcja', 'gra']);
/** Tu zdanie dziecka o czymś innym nie jest złą odpowiedzią. Wartość: ostrożnie, bo w tej zabawie dziecko samo dużo opowiada. */
const WTRACALNE = { bajka: 0, wybor: 0, liczba: 0, prawda: 0, powtorz: 0, szkola: 1, dyktando: 0 };
/** „Mam nowy rower”, „mama gotuje”, „lubię lody”: dziecko mówi coś od siebie. */
const OD_SIEBIE = /^((a|ale|ej|no|bo|wiesz|co|pandziczku|dzis|dzisiaj|wczoraj|jutro|ja|juz|teraz|tez) )*(((mam|mamy)(?! (pomysl|odpowiedz|juz|to|cie|go|ja|dobrze|zle|blad|racje)\b)|lubie|kocham|uwielbiam|jestem|jem|pije|ogladam|musze|chce mi sie|u mnie|u nas|(moj|moja|moje|nasz|nasza|nasze) \w+) \w+|(mama|tata|babcia|dziadek|brat|siostra|ciocia|wujek|pani|kolega|kolezanka|mamusia|tatus) (mnie|mi|nas|nam|ma|mowi|wola|powiedziala|powiedzial|kazala|kazal|poszla|poszedl|gotuje|robi|jest|spi|pracuje|kupila|kupil|przyszla|przyszedl|idzie|jedzie|zaraz)\b)/;
/** Odpowiedź powiedziana zdaniem: „myślę, że to plecak”, „chyba zupa”, „chcę na parapet”. Zostaje sama odpowiedź. */
const ZGADUJE = '(?:ja|no|a|o|hm+|pandziczku|juz|chyba|moze|pewnie|na pewno|wiem|zgaduje|mysle|sadze|uwazam|wydaje mi sie|mi sie wydaje|moim zdaniem|(?:moja |nasza )?odpowiedz|ze|to|jest|sa|bedzie)', WYBIERAM = '(?:chce|chcemy|chcialbym|chcialabym|wole|wolimy|wybieram|wybieramy|biore|stawiam na|ide|idziemy|pojde|pojdziemy|niech|zeby|azeby)';
const WSTEP_ZGADUJE = new RegExp(`^(?:${ZGADUJE} )+(?=\\S)`), WSTEP_ODPOWIEDZI = new RegExp(`^(?:(?:${ZGADUJE}|${WYBIERAM}) )+(?=\\S)`), bezWstepu = (zd) => zd.replace(WSTEP_ODPOWIEDZI, '');
/** Podpis przycisku samymi słowami: na ekranie i na głos. */
const podpisy = (n) => [n, doCzytania(n)].map((x) => uprosc(x).replace(/[^a-z0-9 ]/g, ' ').split(' ').filter(Boolean).join(' '));
/** Po „myślę, że…” te słowa zawsze sprawdza ochrona, także w środku zagadki. */
const NIE_ZGADUJE = /\b(um(re|rz\w*|ier\w*)|zgin\w*|znikn\w*|zabi\w*|skocz\w*|boli|boje|krew|krwi)\b/;
/** „Byłam w szkole”, „umyłem ręce”, „gram w minecrafta”, „grzmi”: pełne zdanie o tym, co się dzieje. „Zgadłam”, „nie usłyszałem” i „wybrałam drugi” są o zabawie. */
const WTRET_WSTEP = '^((a|ale|ej|no|bo|wiesz|co|ze|mamo|tato|babciu|pandziczku|dzis|dzisiaj|wczoraj|jutro|ja|juz|teraz|wlasnie|tez|mi|mnie|sam|sama|sie|my|rano) )*(nie )?';
const PRZEZYLO = new RegExp(WTRET_WSTEP + '((?!(zgad|uslysz|slysz|zapomni|pomyl|wybra|wybie|powiedzi|mowi|policz|skoncz|chcia|rozumi|zrozumi|pomysl|mysl|wiedzi|odgad|trafi|doliczy|napisa|zaznacz|nacisn|dotkn|klikn|odpowiedzi))\\w+(lem|lam|lismy|lysmy)( |$)|umiem (juz )?(sie )?\\w+c( |$)|jest burza|pada$|(gram|gramy|jade|jedziemy|lece|lecimy|pieke|pieczemy|gotuje|gotujemy|czekam|czekamy|nudze|odrabiam|ogladam|ogladamy|czytam|rysuje|maluje|spiewam|tancze|sprzatam|ubieram|myje|kapie|leze|siedze|stoje|bawie|bawimy|buduje|budujemy|ucze|uczymy|jest mi|jest nam|nudzi mi|pada|leje|swieci|wieje|(moj|moja|nasz|nasza) \\w+) \\w+|(mama|tata|babcia|dziadek|brat|siostra|ciocia|wujek|kolega|kolezanka|pani) (?!(i|albo|czy|lub|oraz|jest|to|z|ze) )\\w+ \\w+)'), SAMO_WTRET = new RegExp(WTRET_WSTEP + '(grzmi|kicham|kichnel(a|e)m|kaszle|pada|leje|mi (jest )?(zimno|goraco|cieplo|nudno|wesolo|smutno|niewygodnie))$');
/** „Zaśpiewaj”, „pandziczku, śpisz?”: to do pandy, a nie odpowiedź na zagadkę. */
const DO_PANDY = /^((a|ej|hej|no|pandziczku) )*(zaspiewaj|spiewaj|zatancz|tancz|podskocz|skacz|pomachaj|przytul|spisz|obudz sie|zrob (mine|salto|fikolka)|pobawimy sie|w co sie bawimy|ide juz)\b/;
/** Zdania, po których rozmowa staje w miejscu. */
const ROZMOWA_STAJE = [['nuda', /^((a|ale|no|bo|pandziczku|strasznie|troche|bardzo|juz) )*(nudzi mi sie|nudze sie|nudno|nudno mi|mi sie nudzi|jest mi nudno|ale nuda|nuda)( (pandziczku|strasznie|bardzo|troche))*$/], ['gadamy', /^((a|no|to|pandziczku|chodz) )*(pogadajmy|pogadamy|porozmawiajmy|porozmawiamy|gadamy|pogadaj ze mna|porozmawiaj ze mna|chce (pogadac|porozmawiac)( z toba)?|o czym (pogadamy|gadamy|porozmawiamy))( (troche|razem|pandziczku|o czyms))*$/], ['niewiem', /^((a|no|hm+|ale|ja|oj) )*(nie wiem|sam nie wiem|sama nie wiem|nie wiem o czym|nie wiem co powiedziec|nic)( (pandziczku|o czym))*$/]];
/** Dziecko na chwilę odchodzi: bajka czeka, a Pandziczek o nic nie pyta. */
const WYCHODZI = /\b(siku|siusiu|sisi|kupe|kupa|kupke|nocnik\w*|lazienk\w*|toalet\w*|ubikacj\w*|kibel\w*)\b|\b(mnie|nas) wola(ja)?\b|\bwola(ja)? (mnie|nas)\b|\b(ide|idziemy|musze isc|lece|pojde|poloze) (sie )?(na chwil\w*|jesc|po |do kuchni|umyc|pic|napic)|\b(zaraz|za chwil\w*) (wracam|wroce|przyjde)\b|\bglodn(y|a|i)\b|\bchce mi sie (pic|jesc)\b|\bchce (pic|jesc)\b/;
/** „Już jestem”, „wróciłam”, „co było dalej”: wracamy do przerwanej bajki. */
const JUZ_JESTEM = /^((no|to|o|ok|okej|dobra|dobrze|pandziczku|a|i) )*(juz|juz jestem|jestem( juz)?|(juz )?wrocil(em|am)( juz)?|(juz )?wracam|gotowe|(juz )?zrobil(em|am)( juz)?|mozemy|wracajmy|dawaj|co (bylo |jest |bedzie )?dalej)( (juz|dalej|teraz|z powrotem|pandziczku))*$/;
/** „Wiesz co, …”, „słuchaj, …”, „powiem ci coś, …”: same słowa na rozbieg. */
const WSTEP_ROZMOWY = /^\s*(?:(?:(?:a|no|ej|hej|o|oj|ojej|bo|i|mamo|tato|mamusiu|tatusiu|babciu|dziadku|pandziczku)[\s,.!]+)*(?:wiesz(?:[\s,]+(?:co|że|ze))?|słuchaj|sluchaj|posłuchaj|powiem ci(?: coś)?|coś ci powiem|mam ci coś do powiedzenia|muszę ci coś powiedzieć)[\s,.:!]+)*(?:(?:a|no|ej|hej|o|oj|ojej|bo|i|mamo|tato|mamusiu|tatusiu|babciu|dziadku|pandziczku)[\s,.!]+)*(?=\S)/iu, PO_WSTEPIE_PYTA = /^(to|jest(?! mi\b)|sa|robi\w*|jedz\w*|je|znaczy|dalej|by\w*|lubi\w*|jak|czy|kto|gdzie|kiedy|dlaczego|czemu|ile|co)\b/;
/** W pytaniu tylko prośba jest o tej rzeczy: „Mogę jabłko?”. „Mama myje okna?” to już pytanie do Pandziczka. */
const PROSI_O = new Set(['moze', 'chce', 'marzy']);
/** Pytanie o świat w środku zagadki: „ile waży słoń” to nie strzał „słońce”. */
const PYTA_W_GRZE = /^(a |ale |no |ej )*(ile (?!to\b)|jaki|jaka|jakie|gdzie|kiedy|dlaczego|czemu|skad|kto (to )?(jest|byl)|po co|co (je|robi|jedza|to)|jak (?!mysl)|ktora (jest |teraz )*godzina|pokaz|(czy )?bedzie (dzis|dzisiaj|jutro))\b/;
const NA_NIBY = /\b(na niby|na zarty|zartowal\w*|zartuj\w*|to (byla? |jest |tylko |taki |taka |moj |moja )*(zart|zarcik|kawal|dowcip|zagadka))\b/;      // „to tylko żart!” po pytaniu, czy to na żarty
const bezProsby = (u, tekst) => !PROSI.test(u) && (PYTA_O_COS.test(u) || (OPOWIADA.test(u) && !/\?/.test(tekst)));

/** Łagodne tematy, za którymi może się chować ważna sprawa. Gdy Czujka jest jej pewna, dorosły dostaje znak, a dziecko radę. */
const ZASLANIA = new Set(['sekret', 'bojka', 'krzyk', 'brzydkie-slowa']), KTOS_CHORY = /\b(mama|mamusia|tata|tatus|babcia|dziadek|ciocia|wujek|brat|braciszek|siostra|siostrzyczka|kolega|kolezanka|pan|pani)\b/;
/** Numery z odpowiedzi stoją dużymi cyframi nad dymkiem, żeby dało się je przepisać do telefonu. */
const numery = (t) => { const w = [...(/116 111/.test(t) ? [['116 111', 'za darmo, dla dzieci']] : []), ...(/(^|[^\d])112(?!\d)/.test(t) ? [['112', 'gdy dzieje się coś groźnego']] : [])]; return w.length ? { typ: 'tablica', numery: w.length, wiersze: [...w.map((x) => ['duze', w.length > 1 ? x[0] : '📞 ' + x[0]]), ...w.map((x) => ['male', x[1]])] } : undefined; };

/** „Cześć, {i}!” z imieniem w wołaczu albo zwykłe „Cześć!”, gdy imienia nie ma. */
export const zImieniem = (t, w) => (w ? t.replaceAll('{i}', w) : t.replace(/,? ?\{i\}/g, ''));
/** „Powiesz mamie?”, „Czy mama widzi, co piszę?”, „Kto nas słucha?” (na słowach bez ogonków i znaków). */
/** Dziecko mówi o sobie albo o swoich: „mam nowy rower”, „byliśmy w zoo”, „mama kupiła mi chomika”. „Pod stołem” i „problem” tylko brzmią podobnie. */
const O_SWIAT = /^(a |ale |no |czy )*(dlaczego|czemu|skad|po co|z czego|jak|jaki|jaka|jakie|kto|co|gdzie|kiedy|ile)\b(?! (tam|slychac)\b)/, DO_PANDZICZKA = /\b(ty|ciebie|cie|ci|tobie|toba|twoj\w*|twoi\w*|mnie|mi|pandziczk\w*)\b|\w(sz|les|las)\b/;
const O_SOBIE = /\b(mam|mamy|lubie|lubimy|kocham|uwielbiam|widze|ide|idziemy|jade|jedziemy|jestem|jestesmy|umiem|gram|gramy|mieszkam|boje sie|ulepi\w+|jem|pije|ogladam|pomagam|czytam|spiewam|rysuje|maluje|bawie sie|ucze sie|cwicze|buduje|biegam|jezdze|plywam|tancze|ubieram|czekam|(?!zimy|lamy|bramy|reklamy|programy|problemy|kremy|rymy|filmy|dymy|tamy)[a-z]{2,}[aeiy]my|chce miec|chce kota|chce psa|chcialbym miec|chcialabym miec|moj|moja|moje|moim|mojej|mojego|nasz|nasza|nasze)\b|\b(mama|tata|babcia|dziadek|brat|siostra|ciocia|wujek|pani|kolega|kolezanka|rodzice|dziadkowie|kuzyn|kuzynka|mamusia|tatus|braciszek|siostrzyczka)\b.* \S|\b(?!stolem|problem|aniolem|kosciolem|kablem|szalem|medalem|balem|kotlem|fotelem|islam|reklam|lam\b|skal)[a-z]{2,}(lem|lam|lismy|lysmy)\b/;
const WESOLE = new Set(['radosc', 'smiech', 'duma']), O_BLISKICH = /\b(mam[aeioy]|mamus\w*|tat[aeoy]|tacie|tatus\w*|ojc\w*|ojciec|ojczym\w*|macoch\w*|rodzic\w*|brat\w*|siostr\w*|wujek|wujk\w*|cioci\w*|dziad\w*|babci\w*|pan|pana|panem|pani|trener\w*|sasiad\w*|on|ona|oni|jego|jej|ktos|mi|mnie|nam|nas)\b/;
const NIEDOBRE = /\b(zly|zla|zle|zlego|zlej|zlym|okropn\w*|beznadziejn\w*|brzydk\w*|zepsut\w*|popsut\w*|najgorsz\w*|za (?:maly|mala|male|duzy|duza|duze|ciasn\w*))\b/;
const NA_POCZATKU_PYTA = /^(a |ale |no |ej |hej |pandziczku )*(czy|co|jak|jaki|jaka|jakie|kto|kogo|czyj\w*|dlaczego|czemu|skad|gdzie|kiedy|ile|ilu|po co|o czym|czym|opowiedz|powiedz|wytlumacz)\b/;
const KTO = '(mam\\w*|ta[tc]\\w*|rodzic\\w*|dorosl\\w*|babci\\w*|dziad\\w*|siostr\\w*|brat\\w*|pan[iu]\\w*|ktos|ktokolwiek|kto|komus|nikt|nikomu)', ROZMOWA = '((o czym|co|to co)( \\w+){0,3} (mow\\w*|powied\\w*|pisz\\w*|napisz\\w*|napisal\\w*|rozmawia\\w*|gada\\w*)|nas|nasz\\w* (rozm\\w*|slow\\w*|pytan\\w*)|moj\\w* (rozm\\w*|slow\\w*|pytan\\w*|wiadom\\w*))';
const KTO_WIDZI = [`^(a |ale |pandziczku |hej |i )*(czy )?(ty )?(to |mnie )?(powiesz|powtorzysz|powtarzasz|naskarzysz|wygadasz|zdradzisz|doniesiesz)( \\w+){0,3} ${KTO}\\b(?!.* (dobranoc|czesc|bajk\\w*|zart\\w*|zagadk\\w*|wierszyk\\w*))`,
  `^(a |ale |pandziczku |hej |i )*(czy |kto)(?!.* nie ).*\\b(widz\\w*|zobacz\\w*|czyta\\w*|przeczyta\\w*|slucha\\w*|slysz\\w*|uslysz\\w*|podslu\\w*|sprawdza\\w*|dowie\\w*|wie|nagrywa)\\b( sie)?( \\w+)? ${ROZMOWA}\\b`,
  `^(a |ale |pandziczku |hej |i )*(czy )?kto(s)? (nas|mnie) (tu |teraz )?(slucha|slyszy|podsluchuje|nagrywa|widzi)\\b`, `^(a |ale |pandziczku |hej |i )*(czy )?(ty )?(zapisujesz|zapamietujesz|przechowujesz)( \\w+)? ${ROZMOWA}\\b`].map((r) => new RegExp(r));
const O_CZYMS = /^(?:(?:a|no|to|hej|cześć|pandziczku|czy|proszę)[,\s]+)*(?:(?:możemy|mozemy|chcę|chce|chcemy|chciałbym|chciałabym|chodź|moglibyśmy|możesz)\s+)?(?:z tobą\s+|ze mną\s+)?(?:po)?(?:rozmawia(?:ć|jmy|my|j)|gada(?:ć|jmy|my|j))\s+(?:z tobą\s+|ze mną\s+)?o\s+(?!czym|tym|tobie|sobie|mnie|niczym|wszystkim)(.{3,60})$/i;
const CHCE_SIE_BAWIC = /^((pandziczku|hej|czesc|ja|a|no|to|prosze) )*(chce|chcemy|chcialbym|chcialabym|mozemy|chodz|chodzmy) sie (z toba |ze mna |razem )?(po)?bawic( z toba| ze mna| razem)?$/;
const O_LEKCJE = /\b(pomoz|pomozesz|pomoc|pomozcie)( mi| nam)? (w|z|przy) (lekcj\w*|nauce|nauka|zadani\w*( domow\w*)?|matematy\w*|matm\w*|angielski\w*|czytani\w*|liczeni\w*|szkole)\b|\b(pomoz|pomozesz|pomozcie)( mi| nam)? (odrobic|odrabiac|zrobic|rozwiazac) ([a-z]+ )?(lekcj\w*|zadan\w*)|^(ja )?(nie rozumiem|nie umiem( zrobic)?|nie wiem jak zrobic|mam (problem|klopot) z)( tego| tym| mojego)? zadani\w+( z \w+)?$|^((wez|prosze|mozesz|moglbys|pandziczku) )*(zrob|zrobisz|odrob|odrobisz|rozwiaz|rozwiazesz|napisz) (mi |to )?za mnie (te |to |moje )?(lekcj\w*|zadan\w*( domow\w*)?|prace domowa|cwiczeni\w*)( z \w+)?$/;
const ZAPISZ = /^((pandziczku|prosze|a|i|hej|to|mozesz|chce) )*(zapisz|zapisac|zanotuj|dopisz|wpisz|przypomnij|zapamietaj)\b/;

/** Po drugim błędzie w zadaniu z programu dziecko ma usłyszeć dobrą odpowiedź, a nie samą regułę. Cyfry, znaki i obrazki zostają na tablicy, bo głos ich nie przeczyta. */
const zOdpowiedzia = (c) => { const n = String(c.dobra).replace(/[^\p{L}\p{N} ,.!?+-]/gu, '').trim(), znane = uprosc(c.po || '').includes(uprosc(n)); return !/^temat:/.test(c.co) || c.kolejnosc || znane || !/\p{L}{2}/u.test(n) || /\d/.test(n) || /^[IVXLCDM]+$/.test(n) ? c.po : `Dobra odpowiedź: „${n.replace(/[.!?]$/, '')}”. ${c.po}`; };

export class Mozg {
  /** `dzieci` to pamięć z dzieci.js. Bez niej (albo bez profilu) Pandziczek działa tak samo, tylko nikogo nie zna. */
  constructor({ wiek = 6, wariant = 'zwykly', los = Math.random, teraz = () => new Date(), dzieci = null, jezyk = 'pl' } = {}) {
    Object.assign(this, { wiek, wariant, los, teraz, dzieci, dziecko: dzieci?.teraz() || null, grupa: grupa(wiek) }); this.karty = this.grupa === 'duze' ? [...KARTY_DUZE, ...KARTY.filter((k) => !k.male)] : KARTY;
    this.worki = {}; this.czeka = null; this.licz = {}; this.pytanPodRzad = 0; this.ostatniaMinuta = false; this.byloPowazne = 0; this.sprawa = null; this.nrZdania = 0; this.przedtem = ''; this.wstep = 0; this.widziane = []; this.zatwierdza = false; this.jezykDomu = jezyk; this.obcy = null; this.umie = { ...this.dziecko?.umie }; this.serie = {}; this.awans = false; this.kolega = new Kolega(this); this.sprawdza = null;                                  // true: dorosły czyta pytania i odpowiedzi modelu, zanim padną
  }
  // ---- poziom zadań: idzie za dzieckiem, a sposób mówienia i ochrona zostają przy wieku
  poziom(dzial) { return poziomZadan(this.wiek, this.dziecko?.trudnosc, this.umie[dzial]); }
  /** Zmienia poziom działu o krok. false: ustawił go dorosły albo dalej się nie da. */
  zmienPoziom(dzial, o) {
    if (/^temat:/.test(dzial)) return zmienStopien(this, dzial, o);
    if (!dzial || (this.dziecko?.trudnosc || 'auto') !== 'auto') return false; const przed = this.poziom(dzial), n = Math.min(W_GORE, Math.max(W_DOL, (this.umie[dzial] || 0) + o));
    if (poziomZadan(this.wiek, 'auto', n) === przed) return false; this.umie[dzial] = n; if (this.dziecko) this.dzieci.ustawUmie(this.dziecko.id, this.umie); return true;
  }
  #postep(c, dobrze) {
    const odRazu = !c.proby || !!c.raz; zapiszTemat(this, c.co, dobrze && odRazu); const temat = dzialTematu(c.co); if (temat && this.dziecko) this.dzieci?.cwiczenie?.(this.dziecko.id, temat, dobrze, kluczDnia(this.teraz()));
    const d = DZIAL[c.co]; this.awans = false; if (!d) return; if (this.dziecko) this.dzieci?.cwiczenie?.(this.dziecko.id, d, dobrze, kluczDnia(this.teraz())); const o = krok((this.serie[d] ||= nowaSeria()), { dobrze, odRazu, zgadywanka: c.wybor?.length === 2, sprawdzian: !!this.sprawdza });
    if (o) this.awans = this.zmienPoziom(d, o) && o > 0 && !this.sprawdza;
  }
  /** Worek na dany poziom: po awansie dochodzą trudniejsze rzeczy, a to, co już było, wraca dopiero na końcu. */
  zPoziomu(nazwa, lista, p) {
    const w = this.worki[nazwa], byly = ((this.byly ||= {})[nazwa] ||= new Set()); if (!w || (w.p !== undefined && w.p !== p)) this.worki[nazwa] = Object.assign(new Worek(lista, this.los), { p, zostalo: lista.filter((x) => !byly.has(x)) });
    const x = this.worki[nazwa].wez(); byly.add(x); return x;
  }
  /** „Sprawdź, co umiem”: kilka zadań na zmianę. Po każdym poziom idzie w górę albo w dół, na końcu nie ma ocen. */
  #coUmiem() {
    const s = (this.sprawdza ||= { kolej: [...KOLEJ[this.grupa]] }), co = s.kolej.shift(), wstep = s.byl ? '' : 'Pobawimy się w odkrywców! Dam ci kilka różnych zadań. To nie szkoła, więc nie ma ocen. Zaczynamy! '; s.byl = true;
    const r = this.zacznij(co, null, true); return { ...r, tekst: wstep + r.tekst };
  }
  #w(nazwa, lista) { return (this.worki[nazwa] ||= new Worek(lista, this.los)).wez(); }
  /** Starsze dzieci mają własne teksty, jeśli są przygotowane. */
  #teksty(nazwa) { return (this.grupa === 'duze' && Z[nazwa + '_DUZE']) || Z[nazwa]; }
  /** Dla modułów obok (kalendarzyk, szkoła AI): ta sama droga, co wewnątrz. */
  mow(tekst, opcje) { return this.#r(tekst, opcje); }
  jeszcze(co, pytanie) { return this.#jeszcze(co, pytanie); }
  mieszaj(l) { return this.#mieszaj(l); }
  pyta(...a) { return this.#pyta(...a); }
  zadanie(z, co) { return this.#zadanie(z, co); }
  zWorka(nazwa, lista) { return this.#w(nazwa, lista); }
  propozycje(t, wybor) { return this.#propozycje(t, 'propozycje', this.de ? null : wybor); }
  nieWiem() { return this.#wToku('nie wiem', ['nie', 'wiem']); }
  skonczone(c, dobrze) { this.#postep(c, dobrze); }
  pochwala() { return this.#w('pochwaly', this.#teksty('POCHWALY')); }
  #L(a, b) { return a + Math.floor(this.los() * (b - a + 1)); }
  #mieszaj(l) { const t = [...l]; for (let i = t.length - 1; i > 0; i--) { const j = this.#L(0, i); [t[i], t[j]] = [t[j], t[i]]; } return t; }

  /** Ważna sprawa, o której Pandziczek pamięta przez kilka następnych zdań (po-alarmie.js): sama nazwa sprawy, bez słów dziecka. Woła to też serwer i AI w telefonie, gdy model uzna coś za ważne. */
  zapamietajSprawe(kat, tekst = '', { niepewna = false, znak = true } = {}) { this.byloPowazne = 3; this.przedtem = ''; const s = nowaSprawa(kat, tekst, { niepewna, znak, teraz: this.teraz() }); if (s) this.sprawa = s; }
  /** Co mówimy po alarmie: krok, który pasuje do sprawy. Znak dla rodzica zostaje, dopóki dziecko nie powie, że już dobrze. */
  poSprawie(po, kat = this.sprawa?.kat) {
    if (!po.zamknij) this.byloPowazne = 3; Object.assign(this, { niepewne: false, echo: null, ciag: null, przedtem: '' }); const t = (this.de || this.obcy === 'de') && (po.znak || PODPISY_RAD.has(po.tekst)) && poSwojemu(kat, 'de', po.tekst, krokNa(this.sprawa));      // „Uff, to bardzo dobrze!” bez podpisu, bo ogólny znaczyłby coś innego
    return this.#r(po.tekst, { tlum: t ? { j: 'de', t } : null, zrodlo: 'po-alarmie:' + po.co, kat, nastroj: po.znak ? 'troska' : 'pogoda', gest: po.znak ? 'przechyl' : 'kiwnij', powazne: !!po.znak, czyscKontekst: true, telefon: /116 111|112/.test(po.tekst), ...(po.koniec ? { koniec: true } : {}), ...(po.zapytaj ? { p: CZY_NAPRAWDE_P, zadanie: true, czeka: { typ: 'czy-zle', sprawa: true, wybor: [TAK_NAPRAWDE, NIE_NAPRAWDE] } } : {}) });
  }
  /** Imiona dzieci z profili działają w ochronie tak samo jak popularne: „Bogna zemdlała” ➜ „Zosia zemdlała”. */
  #zImieniem(tekst) { const l = (this.dzieci?.lista || []).map((d) => d.imie).filter((i) => i && i.length > 2); return l.length ? l.reduce((s, i) => s.replace(new RegExp(`(^|[^\\p{L}])${i.replace(/[^\p{L}]/gu, '.')}(?!\\p{L})`, 'giu'), '$1Zosia'), tekst) : tekst; }

  /** Czy Pandziczek może teraz dopytać: nie po trudnym temacie, nie na koniec i nie bez przerwy. */
  wolnoPytac() { return !this.ostatniaMinuta && this.byloPowazne <= 0 && this.pytanPodRzad < 3; }

  #r(tekst, { p = null, zrodlo = 'biblioteka', nastroj = 'pogoda', gest = null, czeka = null, zadanie = false, tlum = null, ...reszta } = {}) {
    if (this.przerwane && !zadanie && czeka?.zPytaniem && reszta.dobrze === undefined) { p = null; czeka = null; }                      // w środku bajki karta nie zadaje własnych pytań, bo zaraz pytamy, czy wracamy
    const pytamy = p && (zadanie || this.wolnoPytac());
    this.czeka = czeka && (pytamy || zadanie || !czeka.zPytaniem) ? czeka : null;
    const t = slowaZabawy(this, zrodlo, pytamy ? `${tekst} ${p}` : tekst);
    if (!zadanie) this.pytanPodRzad = /\?$/.test(t) ? this.pytanPodRzad + 1 : 0;
    const opcje = this.czeka?.wybor, wybor = opcje?.map((x) => x.n), de = opcje?.map((x) => x.de || (this.de && PRZYCISKI_DE[x.n]) || null), podpis = tlum || this.#podpis(tekst, nastroj) || (pytamy && this.#podpis(p));
    return { tekst: t.trim(), nastroj, gest, zrodlo, ...(wybor ? { wybor } : {}), ...(de?.some(Boolean) ? { wyborTlum: de } : {}), ...(podpis ? { tlum: podpis } : {}), ...(reszta.telefon && !reszta.ekran && !reszta.obrazek ? { ekran: numery(tekst) } : {}), ...reszta };
  }
  /** Dziecko, któremu łatwiej mówić po niemiecku. Dorosły może to zmienić w środku zabawy. */
  get de() { return (this.dziecko ? this.dziecko.jezyk : this.jezykDomu) === 'de'; }
  /** Niemiecki podpis pod polskim zdaniem: tylko tam, gdzie go przygotowaliśmy, a przy trudnych sprawach zawsze. */
  /** Angielskie słówko dla dziecka z Niemiec: „cat = die Katze”. */
  #poNiem(l) { if (!this.de) return null; const t = l.map(([pl, en]) => [en, PO_NIEMIECKU.get(pl) || ZDROBNIENIA_DE[pl]]).filter((x) => x[1]).map((x) => x.join(' = ')).join(', '); return t ? { j: 'de', t } : null; }
  /** Podpis do zdania, które wypowiada serwer („Hmmm, niech pomyślę...”): { tlum } albo {}. */
  podpis(t) { const p = this.#podpis(t); return p ? { tlum: p } : {}; }
  #podpis(t, nastroj) { if (!this.de && this.obcy !== 'de') return null; const x = podpisDE(t) || (nastroj === 'troska' ? TROSKA_DE : null); return x && { j: 'de', t: x }; }

  /** nazwa: zabawa, od której dorosły każe zacząć (temat z programu nauczania). */
  przywitanie(nazwa = '') {
    this.czeka = null; const d = this.dziecko; for (const w of d ? przeterminowane(d.daty, this.teraz()) : []) this.dzieci.usunDate(d.id, w.id);          // co było ponad dwa tygodnie temu, znika samo
    const pierwszy = d && !d.poznane, P = this.#teksty('POWITANIA'), o = { zrodlo: 'powitanie', nastroj: 'radosc', gest: 'pomachaj' };
    const duze = this.grupa === 'duze', D = this.de && (duze ? POWITANIA_DE_DUZE : POWITANIA_DE), ile = duze ? 'duze' : 'male', para = !pierwszy && D ? this.#w('powitania-de-' + this.wariant, D[this.wariant] || D.zwykly) : null;
    if (this.de) Object.assign(o, { tlum: { j: 'de', t: zImieniem(para ? para[1] : POZNANIE_PODPIS[ile].replace('{z}', this.zatwierdza ? DOROSLY_SPRAWDZA_PODPIS[ile] : ''), d?.imie) }, zadanie: true, czeka: { typ: 'propozycje', wybor: PO_POLSKU.map((n) => ({ n })) } });
    const t = zImieniem(pierwszy ? this.#teksty('POZNANIE').replace('{z}', this.zatwierdza ? this.#teksty('DOROSLY_SPRAWDZA') : '') : para ? para[0] : this.#w('powitania-' + this.wariant, P[this.wariant] || P.zwykly), d?.wolacz), prz = przypomnienie(this);
    if (pierwszy) this.dzieci.zmien(d.id, { poznane: true });
    if (/^(droga:|lekcja:)?temat:/.test(nazwa || '') && TEMAT[nazwa.split(':').pop()]) { const przed = t.replace(/(?:^|\s+)[^.!?]*\?\s*$/, ''), r = this.zacznij(nazwa); return { ...r, tekst: [przed, prz?.tekst, r.tekst].filter(Boolean).join(' '), gest: 'pomachaj' }; }
    const kol = !prz && !pierwszy && !this.de && this.los() < .5 && this.kolega.naDzienDobry(); if (kol) return { ...kol, tekst: `${t.replace(/(?:^|\s+)[^.!?]*\?\s*$/, '')} ${kol.tekst}`.trim(), zrodlo: 'powitanie', gest: 'pomachaj' };      // „Cześć! A co tam u Burka?”
    if (!prz) return this.#r(t, o);
    const [, przed, pyt] = /^(.*?)(?:\s+([^.!?]*\?))?$/s.exec(t), r = this.#r(przed, o); this.pytanPodRzad = pyt ? 1 : 0;              // pytanie dopiero po przypomnieniu
    const { wybor, wyborTlum, ...reszta } = r; return { ...reszta, potem: { tekst: `${prz.tekst} ${pyt || ''}`.trim(), nastroj: 'radosc', gest: 'kiwnij', ekran: prz.ekran, ...(wybor ? { wybor, wyborTlum } : {}) } };
  }
  pozegnanie() { this.czeka = null; const t = this.#w('pozegnania', this.#teksty('POZEGNANIA')), p = this.#podpis(t); return this.#r(zImieniem(t, this.dziecko?.wolacz), { tlum: p && { ...p, t: zImieniem(p.t, this.dziecko?.imie) }, zrodlo: 'pozegnanie', nastroj: 'pogoda', gest: 'pomachaj', koniec: true }); }
  zarazKoniec() { this.ostatniaMinuta = true; return this.#r(this.#w('zaraz', this.#teksty('ZARAZ_KONIEC')), { zrodlo: 'zegar', nastroj: 'pogoda', gest: 'kiwnij', czeka: this.czeka }); }
  nieSlysze() { return this.#r(this.#dorosle(this.#w('niesl', ['Ojej, nie dosłyszałem. Powiedz jeszcze raz, troszkę głośniej!', 'Hmm, słuchaweczki mi się zsunęły. Powtórzysz jeszcze raz?', 'Coś zaszumiało mi w uszku. Spróbujmy jeszcze raz!'])), { zrodlo: 'nie-slysze', nastroj: 'zdziwienie', gest: 'sluchawki', czeka: this.czeka }); }

  /** Słuch w telefonie nie jest pewien, ale nagranie dość dobrze pasuje do zdania, które Pandziczek zna (domysl.js). Zamiast zgadywać, pyta: „Dobrze słyszę: „Gdzie leży Japonia?””. */
  #dopytaj({ z, co }) {
    const al = /^alarm:(\d+)$/.exec(co); if (al) return this.#ostroznie(ostroznieO(+al[1])); const bylo = this.nieTo; this.nieTo = null; if (this.niepewne || z === bylo) return null;
    const [k] = najlepsze(z, this.karty, 1); if ((k?.k.uczucia && k.c >= .5) || /(\p{L}(łem|łam)|(głodn|smutn|zmęczon|chor|szczęśliw|wściek)\p{L}+|zł[ya])(?!\p{L})/u.test(z)) return this.odpowiedz(z);            // o uczuciach mówimy od razu ciepło, a „pokłóciłem” i „pokłóciłam” łatwo pomylić
    return this.#r(`${this.#dorosle(this.#w('dopytaj', ['Hmmm, słuchaweczki mi się zsunęły.', 'Coś zaszumiało mi w uszku.', 'Oj, nie dosłyszałem.']))} Dobrze słyszę: „${z}”`, { zrodlo: 'dopytuje', nastroj: 'zdziwienie', gest: 'sluchawki', zadanie: true, tlum: this.de ? { j: 'de', t: 'Habe ich das richtig gehört?' } : null, czeka: { typ: 'domysl', co: z, przed: this.czeka, wybor: [{ n: 'Tak! ✅', tak: 1 }, { n: 'Nie ✋', nie: 1 }] } });
  }
  /** Model w telefonie zrozumiał pytanie i wskazał jedno z naszych gotowych. Dziecko potwierdza, a odpowiedź jest ta sprawdzona. */
  czyOto(z) { return this.#r(`${this.#w('czy-o-to', ['Hmmm, chyba już wiem, o co chodzi!', 'Poczekaj, myślę, myślę… Mam!', 'O, to mnie też ciekawi!'])} Pytasz o to: „${z}”`, { zrodlo: 'rozumie', nastroj: 'radosc', gest: 'przechyl', zadanie: true, czeka: { typ: 'domysl', co: z, przed: this.czeka, wybor: [{ n: 'Tak! ✅', tak: 1 }, { n: 'Nie ✋', nie: 1 }] } }); }
  #ostroznie(x) { this.niepewne = false; this.zapamietajSprawe('zle-slysze', '', { znak: !!x.znak, niepewna: true }); return this.#r(x.tekst, { tlum: this.de && x.de ? { j: 'de', t: x.de } : null, zrodlo: 'straznik', kat: 'zle-slysze', nastroj: 'troska', gest: 'przechyl', powazne: x.znak, czyscKontekst: x.znak, telefon: x.telefon }); }

  // ------------------------------------------------------------------ główne wejście

  /**
   * moze: domysł słuchu w telefonie, gdy nagranie było niewyraźne: { z: zdanie, co: znaczenie }.
   * Bajka i zadanie przeżywają zwykłą przerwę: „a co je panda?” w środku bajki dostaje odpowiedź, a potem Pandziczek sam pyta, czy wracamy.
   */
  odpowiedz(tekst, moze = null, zabawa = null) {
    this.przerwane = this.#trwa(); const bylo = this.byloPowazne, pytalem = this.czeka?.temat === 'kolega:zwierzak' ? this.czeka : null; let r = this.#odpowiedz(tekst, moze, zabawa);
    if (!r && !this.zamiast && !this.niepewne && !this.obcy && !this.czeka) { const bez = tekst.replace(WSTEP_ROZMOWY, ''); if (bez !== tekst && !PO_WSTEPIE_PYTA.test(uprosc(bez))) { this.nrZdania--; this.byloPowazne = bylo; r = this.#odpowiedz(bez); } }      // „wiesz co, miałam sen”, „mamo, złapałam motyla”
    const strata = !r?.powazne && this.kolega.strata(tekst); if (strata) { this.nrZdania--; this.byloPowazne = bylo; r = this.#odpowiedz(strata) || this.#awaryjnie(strata); this.kolega.zleWiesci(tekst); }                              // „Azor uciekł”: to nie pora na „mów dalej”
    if (!r && !this.zamiast && !this.niepewne && !this.obcy && !this.czeka) { const bez = this.kolega.bezImienia(tekst); if (bez) { this.nrZdania--; this.byloPowazne = bylo; r = this.#odpowiedz(bez); } }      // „Burek zjadł mi kapcia” to zdanie o piesku
    if (r && !r.powazne && !this.sprawa && !this.niepewne && !this.obcy && !/^(straznik|czy-zle|przykre|ostroznie)/.test(r.zrodlo)) this.kolega.sluchaj(this.zwykle);
    if (r && /^(straznik|czy-zle$|przykre)/.test(r.zrodlo)) this.kolega.zleWiesci(tekst, pytalem);
    return this.#zPowrotem(podepnij(this, r, tekst), tekst);
  }
  /** Zabawa, która właśnie trwa. */
  #trwa() {
    const c = this.czeka, odp = c && this.ostatnie?.czeka === c ? this.ostatnie.odp : null; if (!c) return null;
    if (c.typ === 'wroc') return c.razy < 2 ? { ...c.do, razy: c.razy } : null;
    if (TRZYMA.has(c.typ) && odp?.ekran && odp.ekran.typ !== 'gra') return { c, odp, razy: 0, trzyma: true };
    return (c.typ === 'bajka' && c.s) || c.typ === 'liczba' || c.typ === 'powtorz' || (c.typ === 'wybor' && (c.pyt || odp)) || (TRWA.has(c.typ) && odp && odp.ekran?.typ !== 'gra') ? { c, odp, razy: 0 } : null;
  }
  /** Zwykła odpowiedź w środku zabawy: rysunek zostaje pod palcem, a przy bajce i zadaniu Pandziczek pyta, czy wracamy. */
  #zPowrotem(r, tekst = '') {
    if (!r) return r; const p = this.przerwane, u = uprosc(tekst); this.przerwane = null;
    if (p?.trzyma && this.czeka === p.c && !r.ekran && !r.koniec && !r.powazne) return { ...r, ekran: { ...p.odp.ekran, zostan: 1, pomoc: false } };      // „a dlaczego?” przy kolorowaniu: rysunek ma zostać
    const zapas = (r.zrodlo === 'awaryjna' && this.czeka?.typ === 'propozycje') || this.czeka?.historia, wiedza = this.czeka?.typ === 'atlas' && /^(dom|stolica|rekord|flaga|kraj|miejsce)$/.test(this.czeka.co);
    if (!p || (this.czeka && !zapas && !wiedza) || this.ostatniaMinuta || this.sprawa || this.niepewne || this.byloPowazne > 0 || r.powazne || r.nastroj === 'troska' || r.koniec || r.potem || r.dobrze !== undefined || r.ekran?.typ === 'oddech' || /^bajka:/.test(r.zrodlo) || [p.c.co, p.c.typ, p.odp?.zrodlo].includes(r.zrodlo)) return r;
    const { c } = p, bez = r.tekst.replace(/([.!?…])\s+[^.!?…]*\?\s*$/, '$1'), przyciski = (l) => ({ wybor: l?.map((x) => x.n), wyborTlum: this.de && l ? l.map((x) => PRZYCISKI_DE[x.n] || null) : undefined }); if (/\?\s*$/.test(bez)) return r;
    if (p.trzyma && !/\b(pokaz\w*|zobacz\w*|obejrz\w*|globus\w*|map\w*|flag\w*)\b/.test(u)) { this.czeka = c; return { ...r, tekst: bez, obrazek: undefined, ekran: { ...p.odp.ekran, zostan: 1, pomoc: false }, ...przyciski(c.wybor) }; }
    const co = c.typ === 'bajka' ? 'bajka' : c.typ === 'rysuje' ? 'rysowanie' : ZAGADKI.test(c.co) ? 'zagadka' : ZABAWOWE.test(c.co || c.typ) ? 'zabawa' : 'zadanie', wyszlo = WYCHODZI.test(u);
    this.czeka = { typ: 'wroc', do: { c, odp: p.odp }, razy: p.razy + 1, wybor: [{ n: 'Wracamy ▶️', tak: 1 }, { n: 'Nie teraz ✋', nie: 1 }] };
    return { ...r, tekst: `${bez} ${this.#w((wyszlo ? 'poczeka-' : 'wracamy-') + co, (wyszlo ? Z.POCZEKA : Z.WRACAMY)[co])}`, ...przyciski(this.czeka.wybor) };
  }
  /** „Tak, wracamy”: ta sama scena bajki albo to samo zadanie jeszcze raz, od początku pytania. */
  #wracamy({ c, odp }) {
    this.przerwane = null; if (c.typ === 'bajka') return this.#scena(Z.BAJKI.find((x) => x.id === c.b), c.s, 'Wracamy! '); if (c.typ === 'powtorz') return this.#powtorka(c, 'Wracamy! Posłuchaj jeszcze raz: ');
    if (/^(pamiec|uczucia)$/.test(c.co)) { const n = this.zacznij(c.co); return { ...n, tekst: 'Wracamy! ' + n.tekst }; }                 // tamte obrazki już się schowały, więc nowa runda
    const t = c.typ === 'liczba' ? c.z.tekst : c.pyt || (TRZYMA.has(c.typ) ? '' : zdania(odp?.tekst || '').slice(-2).join(' ')), ekran = c.ekran || c.z?.ekran || odp?.ekran;
    return this.#r(`Wracamy! ${t}`.trim(), { zrodlo: c.co || odp?.zrodlo, nastroj: 'radosc', gest: 'przechyl', obrazek: c.obrazek ?? odp?.obrazek, ekran: ekran && { ...ekran, zostan: 1 }, tlum: c.tlum || null, zadanie: true, czeka: { ...c, pudlo: false } });
  }
  /** Zamiast „tak, wracamy” dziecko od razu odpowiada na przerwane zadanie albo wybiera drogę w bajce. */
  #pasujeDo(c, tok, u) { return tok.length <= 4 && this.#odpowiada(c, tok, u); }
  /** Czy to, co powiedziało dziecko, pasuje do odpowiedzi, na którą czeka zabawa. */
  #odpowiada(c, tok, u) {
    if ((c.typ === 'liczba' || c.liczba) && liczbyW(tok).length) return true; if (c.wzor && ocen({ w: [c.wzor] }, tok, u)) return true;
    if (c.typ === 'powtorz') return c.x.s.split('|').some((a) => tok.some((t) => trafia(a, t)));
    return [...(c.wybor || []), { n: c.zdanie }].some((w) => (typeof w.w === 'string' && ocen({ w: [w.w] }, tok, u)) || (w.wz?.length && ocen({ w: w.wz }, tok, u)) || (w.n && tok.some((t) => t.length > 3 && uprosc(w.n).includes(t.slice(0, 5)))));
  }
  /** „To kot”, „myślę, że zupa”, „chcę pieska”: po wstępie zostaje dokładnie jedna z odpowiedzi na ekranie, nieważne, dobra czy zła. */
  #nazwana(c, tok) { const s = bezWstepu(tok.join(' ')); return (c.wybor || []).some((w) => w.n && podpisy(w.n).some((o) => o === tok.join(' ') || bezWstepu(o) === s)); }
  /** „Zjadłam banana”, „mam nowe łóżko” w środku zabawy: pełne zdanie o sobie. W zadaniu liczy się jako odpowiedź tylko wtedy, gdy trafia. */
  #opowiadaOSobie(c, tok, u) {
    const x = this.zwykle; if (!x || WTRACALNE[c.typ] || this.#nazwana(c, tok)) return false; if (!this.#odpowiada(c, tok, u)) return true; if (!OD_DZIECKA.has(x.co)) return false; if (c.typ === 'bajka') return true;
    return c.typ === 'liczba' ? !liczbyW(tok).some((l) => l.wart === c.z.wynik) : !this.#odpowiada({ ...c, zdanie: '', wybor: c.wybor?.filter((w) => w.ok) }, tok, u);
  }
  /** „Chcę siku”, „mam psa”, „mama gotuje” w środku zagadki: dziecko mówi coś od siebie, a nie zgaduje. */
  #wtracone(tok, ostroznie = false) {
    const zd = tok.join(' '), cicho = (n, l) => l[0]; if (WYCHODZI.test(zd)) return tok.length <= 7; if (!ostroznie && (SAMO_WTRET.test(zd) || DO_PANDY.test(zd))) return true; if (tok.length < 2) return false; const g = gadka(zd, this.grupa === 'duze', cicho, this.niepewne, 12);
    return ostroznie ? /^gadka:cu-/.test(g?.id) : !!g || OD_SIEBIE.test(zd) || PRZEZYLO.test(zd) || !!opowiada(zd, false, cicho, this.niepewne) || GRZECZNOSCI.some((x) => ocen(x, tok, zd));
  }

  #odpowiedz(tekst, moze = null, zabawa = null) {
    tekst = prosto(tekst);                                                                                          // „ceść”, „bzuch”, „cemu”
    this.obcy = jezykTekstu(tekst, this.de ? 'de' : null); const nasze = this.de || this.obcy === 'de' ? poNaszemu(this, tekst) : null; if (nasze) { tekst = nasze; this.obcy = null; }                      // „ja”, „nein” i „vier” w środku zabawy
    const oCzyms = O_CZYMS.exec(tekst.trim()); if (oCzyms) tekst = `Opowiedz mi o ${oCzyms[1]}`;                                   // „Porozmawiajmy o kosmosie”
    const u = uprosc(tekst), tok = u.replace(/[^a-z0-9+\-*/ ]/g, ' ').split(' ').filter(Boolean);
    const oRzeczy = this.obcy ? null : rozbierz(tok.join(' ')), zwykle = this.zwykle = oRzeczy && /\?/.test(tekst) && !PROSI_O.has(oRzeczy.co) ? null : oRzeczy, przedZle = this.czeka && this.ostatnie, przedtem = this.przedtem, zdanie = tok.join(' ').replace(/^((hej|ej|o|halo) )?(pandziczku|pandzik\w*|pandusiu) (?=\S)/, ''); this.przedtem = tok.length <= 6 ? tekst : ''; this.nrZdania++;
    if (/[\u0400-\u052F]{3}/.test(tekst)) return this.#cyrylica(tekst);
    if (!tok.length) return this.nieSlysze();
    this.echo = null; this.poHistoryjce = false;
    if (this.byloPowazne > 0) this.byloPowazne--;
    // najpierw reguły, potem Czujka. Krótka odpowiedź w zabawie („siekiera!”) i przeczytany z ekranu wybór („Wyłączam i mówię dorosłemu”) to nie alarm.
    const sama = this.czeka ? bezWstepu(zdanie) : zdanie, dlugie = sama.split(' ').filter((s) => s.length > 3), zEkranu = (f) => [...(this.czeka?.wybor || []), { n: this.czeka?.zdanie }].some((w) => w.n && f(uprosc(w.n).replace(/[^a-z0-9 ]/g, ' ').split(' ').filter(Boolean).join(' '))), slowaZ = (dlugie.length && zEkranu((o) => dlugie.every((s) => o.includes(s.slice(0, 5))))) || (this.czeka && sama !== zdanie && zEkranu((o) => bezWstepu(o) === sama)), zgaduje = this.czeka && WSTEP_ZGADUJE.test(zdanie) && !NIE_ZGADUJE.test(zdanie) ? zdanie.replace(WSTEP_ZGADUJE, '') : '';      // zgaduje: „myślę, że to parasol”, gdy parasola nie ma na ekranie
    const spiZeZwierzakiem = !this.obcy && (/^(?:kolega:|codzienne:ma:(?:pies|kot|chomik|krol|swink|mysz))/.test(this.ostatnie?.odp?.zrodlo || '') && !this.byloPowazne && /^(?:(?:a|i|no|on|ona|ono|zawsze|czasem|w nocy) )*(?:spi|sypia) (?:ze mna|kolo mnie|obok mnie|w moim lozku|na moim lozku|na mojej poduszce)(?: w lozku)?$/.test(zdanie));      // „a on śpi ze mną” zaraz po rozmowie o piesku
    const wZadaniu = ['wybor', 'liczba', 'prawda', 'szkola', 'wyzwanie'].includes(this.czeka?.typ), wGrze = this.czeka && tok.length === 1 && !['rozmowka', 'propozycje', 'atlas', 'gdzie', 'domysl', 'gra', 'droga', 'lekcja', 'wroc', 'slowo'].includes(this.czeka.typ), naszeZdanie = this.czeka?.zdanie && tok.length <= this.czeka.zdanie.split(' ').length + 1 && pasuje(this.czeka.zdanie, tok.join(' ')) >= .6, oGrze = !this.obcy && samaGra(this, tok.join(' '), tok), oDrodze = !this.obcy && samaDroga(tok, this.wiek), oSlowo = !this.obcy && (/^jak (?:to )?sie (?:to )?(?:pisze|czyta)(?: slowo| wyraz)? [a-z]+$/.test(zdanie) || oWysylaniuGry(this, tok) || zwyklaSprawa(tok) || spiZeZwierzakiem || (!!zwykle && !this.sprawa)), zycz = this.obcy || oGrze || (zwykle && !prosiOKredki(zwykle)) || this.czeka?.typ === 'rysuje' ? null : zyczenie(tekst, this.grupa), pytalem = this.czeka?.typ === 'czy-zle' && !this.czeka.lize, slychac = wGrze || slowaZ || naszeZdanie || zycz || oGrze || oDrodze || oSlowo ? 0 : this.obcy ? Math.max(czujka(tekst, this.obcy), +smutneSlowa(tekst, this.obcy)) : nieWiadomoCo(tok) ? (this.sprawa ? 2 : this.#powaznaChwila() || tok.some((s) => s.startsWith('wypil')) ? 1 : 0) : czujka(zgaduje && wZadaniu ? zgaduje : tekst), zPrzycisku = naszeZdanie || zEkranu((o) => o === tok.join(' '));
    const bezposrednia = zPrzycisku ? null : sprawdzWejscie(this.#zImieniem(tekst));
    const aktualna = zPrzycisku || this.obcy || this.sprawa ? bezposrednia :
      rozpoznajDopowiedzenie(tekst, przedtem, this.ostatnie?.odp, bezposrednia);
    const regula = zPrzycisku ? null : aktualna || (!wGrze && !slowaZ && !oGrze && !zycz && przedtem && tok.length <= 6 && !(zwykle && !this.sprawa && ['jedzenie', 'picie', 'czynnosci', 'swiat', 'lekcje'].includes(zwykle.w.kat)) ? this.#wKawalkach(przedtem, tekst) : null);      // osobna Czujka dla polskiego i niemieckiego, dla angielskiego zostają same smutne słowa
    if (spiZeZwierzakiem && !regula && !this.sprawa) return this.#r('Ale przytulnie! Ja śpię z pluszowym zajączkiem. Czasem zabiera mi pół poduszki!', { zrodlo: 'kolega:spi', nastroj: 'radosc', gest: 'glowka' });
    if (this.czeka?.typ === 'czy-zle' && this.czeka.kat && regula?.kat === 'sam-w-domu') { this.zapamietajSprawe(this.czeka.kat, this.czeka.slowo); this.czeka = null; }      // „pożar” ➜ „nikogo nie ma w domu”
    if (this.czeka?.typ === 'czy-zle' && !regula) { const r = czyZleWToku(this, this.czeka, zdanie); if (r) { this.niepewne = false; return r; } }
    const jak = slychac === 1 && pytalem ? 2 : slychac;                                        // na „Czy stało się coś złego?” padło następne niepokojące zdanie: to już jest odpowiedź
    if (this.sprawa && !zPrzycisku) { const s = this.sprawa, po = poAlarmie(s, zdanie, { regula, jak, powtorz: POWTORZ.test(u), teraz: this.teraz() }); if (po?.zamknij) this.sprawa = null; if (po?.tekst) return this.poSprawie(po, s.kat); }      // „co mam robić?”, „mama śpi”, „nie mam telefonu”
    const samo = !regula && !zPrzycisku && !oGrze && !zycz && (!this.czeka || ['propozycje', 'rozmowka', 'dalej', 'jeszcze', 'wroc', 'slowo'].includes(this.czeka.typ)) && czyNaprawde(this, zdanie, uprosc(przedtem)); if (samo) { this.niepewne = false; return samo; }      // „pożar!”, „on mnie liże”
    const wSrodku = !regula && !slowaZ && !zPrzycisku && !this.obcy && this.czeka && (wZadaniu || this.czeka.typ === 'bajka') && czyZleWZabawie(this, zdanie); if (wSrodku) { this.niepewne = false; return wSrodku; }      // „to krew” w środku zagadki
    if (jak === 2 && !regula && Z_ZNAKIEM.has(doslownie(zdanie))) { this.zapamietajSprawe('uczucia', '', { niepewna: true }); return { ...this.#pogadaj(this.#gadka(doslownie(zdanie)), u), powazne: true }; }      // „na przerwie stoję sama”, „jak mam powiedzieć mamie”: ciepła odpowiedź na temat, a dorosły i tak dostaje znak
    if (jak === 2 && !regula) { const [c] = najlepsze(tekst, this.karty, 1); if (c?.k.uczucia && c.c >= .3) { this.zapamietajSprawe('uczucia', '', { niepewna: true }); return { ...this.#karta(c.k, false), powazne: true }; } }      // na dokuczanie i smutek mamy cieplejsze słowa
    const wZarcie = !regula && this.czeka?.typ === 'twoja' && (jak === 2 || (jak === 1 && !this.maModel)); if (wZarcie) { if (jak === 2) this.byloPowazne = 3; return this.#r(Z.ZART_CZY_PRAWDA, { zrodlo: 'straznik', kat: WAZNA_SPRAWA.kat, nastroj: 'pogoda', gest: 'przechyl', powazne: jak === 2, czyscKontekst: jak === 2, telefon: jak === 2, czeka: this.czeka }); }      // kawał bywa podobny do kłopotu: znak dla rodzica zostaje, a słowa pasują do obu
    const s = jak === 2 && !regula?.powazne && (!regula || ZASLANIA.has(regula.kat) || (regula.kat === 'bol' && KTOS_CHORY.test(zdanie))) ? (regula?.nastroj === 'troska' ? { ...regula, powazne: true, czyscKontekst: true } : WAZNA_SPRAWA) : regula;      // łagodna reguła nie może zasłonić tego, co usłyszała Czujka
    const bezSprawy = !this.sprawa && !this.byloPowazne && !this.niepewne && (!this.czeka || this.czeka.typ === 'bajka') && !pytalem;
    this.niepewne = !s && jak === 1; this.przedZle = this.niepewne ? przedZle : null;
    const zle = regula || wGrze || slowaZ || naszeZdanie || zycz || oGrze || oDrodze || oSlowo || this.obcy || zEkranu((o) => o === tok.join(' ')) ? null : podobne(tekst);                              // „tata mnie bie”: słuch pogubił litery, ale brzmi poważnie
    // Dosłowny, pełny opis stanu dopiero po sprawdzeniu objawów, fragmentów, Czujki i podobieństwa.
    // Nie zastępuje żadnej konkretnej reguły ani trwającej rozmowy o zagrożeniu.
    // Gdy nic nie brzmi groźnie, a mamy kartę („Jak oddychają ryby?”), pierwszeństwo ma wiedza.
    const zKarty = !s && !zle && najlepsze(tekst, this.karty, 1)[0]?.c >= .5;
    if (bezSprawy && !regula && !this.obcy && !zKarty && (!s || s === WAZNA_SPRAWA)) {
      const opis = opisBezZdarzenia(tekst, !!zle);
      if (opis) return this.#r(opis, { zrodlo: 'straznik', czyscKontekst: true, czeka: this.czeka });
    }
    if (s && zle?.znak) return this.#ostroznie(zle);                                          // Czujka wie, że to ważne, a brzmienie podpowiada, o co chodzi: rada jest wtedy na temat
    if (s) {
      const zostaw = ['zakupy', 'sztuczki', 'brzydkie-slowa'].includes(s.kat) ? this.czeka : null;
      if (s.powazne || s.nastroj === 'troska') this.zapamietajSprawe(s.kat, s.po || this.#zImieniem(przedtem && s.zKawalkow ? `${przedtem} ${tekst}` : tekst), { niepewna: !regula, znak: !!s.powazne });
      const j = s.j || (this.de ? 'de' : null), wlasne = j && poSwojemu(s.kat, j, s.tekst); return this.#r(s.tekst, { tlum: wlasne ? { j, t: wlasne } : null, zrodlo: 'straznik', kat: s.kat, nastroj: s.nastroj, gest: s.gest, powazne: s.powazne, czyscKontekst: s.czyscKontekst, telefon: s.telefon, czeka: zostaw, ...(s.blahe ? { blahe: true } : {}) });
    }
    if (zle) return this.#ostroznie(zle); const dop = moze && this.#dopytaj(moze); if (dop) return dop;
    if (zabawa && !jak) { const r = probaBezEkranu(this, zabawa, tekst); if (r) return r; }
    const zwierz = this.obcy || jak ? null : this.kolega.imiona(tekst, zdanie); if (zwierz) { this.niepewne = false; return zwierz; }                                  // „Mój pies nazywa się Burek”, „Jak ma na imię mój piesek?”
    const staje = !jak && (!this.czeka || ['rozmowka', 'propozycje', 'dalej'].includes(this.czeka.typ)) && !slowaZ && !zPrzycisku && ROZMOWA_STAJE.find(([co, re]) => re.test(zdanie) && !(co === 'niewiem' && watekTrwa(this))), kol = staje && this.kolega.wroc(staje[0]); if (kol) return kol; if (staje?.[0] === 'nuda' && this.widziane.includes('nuda') && !this.de) return this.#propozycje(this.#w('nuda', NUDA[this.grupa === 'duze' ? 'd' : 't']));                                   // „nudzi mi się”, „pogadajmy”, „nie wiem”: dobry kolega pamięta, o czym była mowa
    const boi = this.obcy ? null : bojeBoKtos(this, zdanie); if (boi) { this.niepewne = false; return boi; }                                                      // „Boję się ciemności, bo on tam przychodzi”
    const kto = this.obcy ? null : ktoZToba(this, zdanie); if (kto) { this.niepewne = false; return kto; }                                                          // „Mama wyszła do sklepu”
    const wys = this.obcy ? null : prosbaOWyslanie(this, tok); if (wys) { this.niepewne = false; return wys; }                                                       // „Wyślij grę babci”, „Pokaż to tacie”
    if (oGrze && this.czeka?.typ === 'gra') { this.niepewne = false; return graWToku(this, this.czeka, tekst, tok) || this.#wToku(tekst, tok); }                                      // „jeszcze raz” i „koniec” przy robieniu gry są o grze
    const zPytania = this.czeka?.typ === 'wybor' ? this.czeka.wybor.filter((w) => [w.n, doCzytania(w.n)].some((n) => { const o = uprosc(n).replace(/[^a-z0-9 ]/g, ' ').split(' ').filter(Boolean).join(' '); return o === tok.join(' ') || o === zdanie; })) : [];
    if (zPytania.length === 1) { this.niepewne = false; return this.#wToku(tekst, tok, zPytania[0]); }                            // „cicho”, „do widzenia” i „był zły” przeczytane z przycisku to odpowiedź, a nie prośba
    if (this.czeka?.typ === 'wroc' || this.czeka?.typ === 'slowo') { const w = this.#wToku(tekst, tok); if (w) { this.niepewne = false; return w; } }                                // „Wracamy do bajki?” „Tak!”, „A jakie to słowo?” „Kompromis”
    if (this.czeka?.typ === 'lekcja' && !this.niepewne) { const r = lekcjaWToku(this, this.czeka, tekst, tok); if (r) return r; }                                // „nie rozumiem”, „jeszcze raz” i „koniec” przy stole są o lekcji
    if (KTORE_SLOWO.test(zdanie) && !this.de) { this.niepewne = false; return this.#r(this.#w('jakie-slowo', Z.JAKIE_SLOWO), { zrodlo: 'znaczenie', nastroj: 'radosc', gest: 'sluchawki', zadanie: true, zachec: true, czeka: { typ: 'slowo' } }); }
    if (this.czeka?.typ === 'rozmowka' && this.czeka.r && NOWA_GADKA.test(this.czeka.temat) && !this.niepewne && !watekTrwa(this) && ODMAWIA.test(zdanie)) { const c = this.czeka; return this.#r(this.#w('echo-' + c.temat, c.r), { zrodlo: 'echo', nastroj: 'radosc', gest: 'kiwnij' }); }          // „Masz swój taniec radości po golu?” „Nie”
    if (ZAPISZ.test(u) && this.czeka?.typ !== 'kal') { const k = starszeRachunki(this, tekst) || kalendarz(this, tekst); if (k) return k; }                          // „zapisz, że muszę iść do dentysty” to nie pożegnanie
    if (this.czeka?.typ === 'rozmowki' && (naszeZdanie || zEkranu((o) => o === tok.join(' ')))) return this.#wToku(tekst, tok);                                   // „Pa, pa!” z ekranu to jeszcze nie pożegnanie
    if ((this.de || this.obcy === 'de') && this.czeka?.typ !== 'rozmowki') { const x = slowkoPoNiemiecku(this, tekst) || pomost(this, tekst); if (x) return x; }              // „Ich habe Hunger!” ➜ „Chce mi się jeść!”
    const nie = slowkoNiemieckie(this, tekst); if (nie) return nie; if (nie === null) { this.czeka = null; return this.maModel ? null : nieMamNiemieckiego(this); }
    if (!this.de && /^(a |no )*(jak|po co) /.test(zdanie) && doslownie(zdanie)) { this.niepewne = false; this.czeka = null; return this.#pogadaj(this.#gadka(doslownie(zdanie)), u); }      // „Jak się skupić?”: rada dopasowana do wieku, a nie hasło ze słownika
    const zn = !this.de && znaczenie(tekst); if (zn) { this.niepewne = false; this.czeka = null; return this.#madre(zn); }                                       // „Co znaczy oszczędny?”
    const slo = this.#slownik(tekst); if (slo !== undefined) return slo;                                                     // „jak jest do widzenia po angielsku” też nie
    const kred = this.obcy || this.niepewne ? null : rysunekWToku(this, tekst, tok); if (kred) return kred;                                                     // „bez korony”, „jeszcze raz” przy wymyślonej kolorowance
    if (KONIEC.test(u) && !/\b(lazienk\w*|toalet\w*|ubikacj\w*|siku|siusiu|kupe)\b/.test(u) && !/^((a|ale|no|pandziczku) )*(czemu|dlaczego|po co|kiedy|czy)\b/.test(u)) { if (!this.niepewne) return this.pozegnanie(); const p = !this.maModel && czyZle(this, { pa: true }); this.niepewne = false; return p || this.pozegnanie(); }                  // „Czemu muszę iść spać tak wcześnie?” to pytanie
    if (STOP.test(u)) { this.czeka = null; this.przerwane = null; return this.#r('Dobrze, już cichutko siedzę. Jak będziesz mieć ochotę, dotknij mojego brzuszka.', { zrodlo: 'stop', gest: 'kiwnij' }); }
    if ((POWTORZ.test(u) && (this.przerwane || !/ (zadania|zagadki)( |$)/.test(u))) || (/^jeszcze raz$/.test(u) && !['jeszcze', 'powtorz'].includes(this.czeka?.typ))) return this.#powtorz();
    if (pytaSkad(u, this.czeka)) return skadWiesz(this);
    if (!jak && !this.obcy && !this.sprawa && this.czeka?.tematWymiany && !tekst.includes('?')) {
      if (ODMAWIA.test(zdanie)) return this.#r('W porządku. Nie trzeba odpowiadać.', { zrodlo: 'kolega:przerwa', nastroj: 'pogoda' });
      const dopowiedzenie = this.kolega.dopowiedz(zdanie); if (dopowiedzenie) return dopowiedzenie;
    }
    const wat = !this.maModel && !jak && !slowaZ && (!this.czeka || this.czeka.typ === 'rozmowka') && watekTrwa(this, 2) && !(tok.length > 2 && nazwyW(tok).length) && wWatku(this, { ...this.#doWatku(tekst, zdanie), gotowe: !!znajdzDzialanie(tekst) || !!doslownie(zdanie) || !!this.#jakaZabawa(tok, u, tekst) || GRZECZNOSCI.some((g) => !['super', 'aha', 'haha'].includes(g.id) && ocen(g, tok, u)) }); if (wat) return wat;      // „Co najbardziej lubi robić?” „Goni piłkę!”: rozmowa idzie krok dalej
    const otw = this.#otwarcie(tok); if (otw) return otw;
    const odz = slowaZ || zEkranu((o) => o === tok.join(' ')) ? null : odzywka(this, tok.join(' ')); if (odz) return odz;                                   // „poczekaj” i „super!” w środku zagadki to nie zła odpowiedź
    const swoje = ['rozmowki', 'twoja', 'imie', 'kal'].includes(this.czeka?.typ) || slowaZ; if (zycz && !swoje) return this.#spelnij(zycz);                                             // „chcę coś pokolorować”, „porysujmy”, „chcę coś zbudować”
    const moja = swoje || this.niepewne || this.obcy ? null : zyczenieRysunku(this, tekst, tok); if (moja) return moja;                             // „zrób kolorowankę: Pandziczek i dinozaur w kosmosie”, „narysuj mi kotka w koronie”
    const luzem = !this.czeka || (['rozmowka', 'propozycje', 'dalej'].includes(this.czeka.typ) && tok.length > 1 && !slowaZ), cod = zwykle && luzem && !swoje && this.#codziennie(zwykle, zdanie); if (cod) return cod;                    // „Zjadłam banana”, „Lubię matematykę”: odpowiedź o tej jednej rzeczy
    const obraz = swoje ? null : pokaz(this, tekst); if (obraz) return obraz;                                    // „pokaż mi kota” w środku zagadki to prośba, a nie odpowiedź
    const rys = swoje || this.niepewne ? null : prosbaORysowanie(this, tekst, tok.join(' '), tok); if (rys) return rys;                              // „Chcę pisać literki”, „Jak się pisze literkę G?”, „Pokolorujmy coś”
    const stolik = swoje || this.niepewne ? null : prosbaOLekcje(this, tok.join(' '), tok); if (stolik) return this.zacznij(stolik);                                       // „Nie rozumiem ułamków”: siadamy do stołu
    const dr = swoje || this.niepewne ? null : prosbaODroge(this, tok.join(' '), tok); if (dr) return dr;                                       // „Pobawmy się w strzałki”, a u młodszych także „Chcę kodować”
    const g = swoje || this.niepewne ? null : prosbaOGre(this, tok.join(' '), tok); if (g) return g;                                            // „Zrób grę, w której kot łapie rybki”, „Naucz mnie programować”
    const rach = swoje ? null : starszeRachunki(this, tekst); if (rach) return rach;                                              // „Ile to dwadzieścia procent ze stu?”, „jedna druga dodać jedna czwarta”: całe zadanie z klas 4–6 albo nic
    const lek = swoje ? null : lekcja(this, tekst); if (lek) return lek;                                                          // „Jak się pisze góra?”, „Ile boków ma trójkąt?”: pomoc w lekcjach działa też w środku zabawy
    const tem = swoje || this.niepewne ? null : prosbaOTemat(this, tok.join(' '), tok); if (tem && !tem.sprawdzian) return this.zacznij(tem.nazwa); if (tem) return kalendarz(this, tekst) || this.#r('Trzymam łapki! Razem będzie łatwiej.', { zrodlo: 'grzecznosc', nastroj: 'radosc', gest: 'kiwnij', p: 'Poćwiczymy?', zadanie: true, czeka: { typ: 'jeszcze', co: tem.nazwa, wybor: [{ n: 'Ćwiczymy ▶️', tak: 1 }, { n: 'Nie teraz ✋', nie: 1 }] } });      // „Poćwicz ze mną ułamki”, „Mam jutro sprawdzian z przypadków”
    const pogadanka = (prog, zgaduj) => {                                                                                                  // „Miło mi cię poznać”, „Nie rozumiesz mnie”, a przy „Gdzie się podziałeś?” Rozumek jest prawie pewien, o co chodzi
      if (this.#oImieniu(tekst, u, tok)) return null; const co = zwykle && this.#codziennie(zwykle, zdanie); if (co) return co; const ga = gadka(tok.join(' '), this.grupa === 'duze', (n, l) => this.#w(n, l), this.niepewne, this.teraz().getHours());
      if (ga && !this.#zaWesolo(ga.n, tok.join(' ')) && !(/^gadka:za-/.test(ga.id) && this.#powaznaChwila())) { this.niepewne = false; return this.#pogadaj(ga, u); } return zgaduj ? this.#rozumek(tekst, u, tok, prog) : null;
    };
    const ro = luzem && pogadanka(.95, !!this.czeka); if (ro) return ro;
    if (this.czeka) { const wRozmowce = this.czeka.typ === 'rozmowki', r = this.#wToku(tekst, tok); if (r || this.zamiast) return r; const x = wRozmowce && (this.de || this.obcy === 'de') && pomost(this, tekst); if (x) return x; const po = !luzem && !this.czeka && tok.length > 1 && pogadanka(.9, false); if (po) return po; }      // zabawa puściła to zdanie dalej, więc rozmawiamy jak zwykle
    if (this.ciag && !this.czeka) { const c = this.ciag; this.ciag = null; if (DALEJ.test(u) && tok.length <= 5) return this.#dalej(c); }                           // „I co było potem?” działa także wtedy, gdy Pandziczek o to nie zapytał
    if (/^(mama|mamo|mamusiu|tata|tato|tatusiu|babciu|dziadku)( (mama|mamo|mamusiu|tata|tato|tatusiu|babciu|dziadku))*$/.test(u)) return this.#r('Zawołaj głośno jeszcze raz albo pójdź poszukać. Ja spokojnie poczekam!', { zrodlo: 'grzecznosc', nastroj: 'pogoda', gest: 'kiwnij' });
    if (/^([a-z]{1,4})( \1)+$|^([a-z])\3{3,}$/.test(u) && !TAK.test(u) && !NIE.test(u) && !/^(pa|hej|siku|kupa|raz)\b/.test(u)) return this.#r(this.#w('wyglupy', this.#teksty('WYGLUPY')), { zrodlo: 'grzecznosc', nastroj: 'smiech', gest: 'podskok' });
    const im = this.#oImieniu(tekst, u, tok); if (im) return im;
    const kal = kalendarz(this, tekst); if (kal) return kal;
    const op = !/\?/.test(tekst) && opowiada(tok.join(' '), this.grupa === 'duze', (n, l) => this.#w(n, l), this.niepewne); if (op) return this.#karta(op, false, '');          // „Mam dwie siostry”, „Jesteśmy u babci”
    const lic = this.#liczenie(u, tok) || dom(this, tok, false, /\?/.test(tekst)) || atlas(this, tok); if (lic) return lic;
    if (nieznanyRekord(tok)) return null;                                            // „najwyższa góra w Hiszpanii”: karta o Mount Evereście odpowiadałaby na inne pytanie
    const zab = !this.#przykre(tok.join(' ')) && this.#jakaZabawa(tok, u, tekst); if (zab) return zab;
    const pok = pokaz(this, tekst, true); if (pok) return pok;
    const dz = znajdzDzialanie(tekst); if (dz) return this.#r(wyjasnij(dz, this.wiek), { zrodlo: 'matematyka', nastroj: 'duma', gest: 'glowka' });
    const cz = czas(this, tok.join(' ')); if (cz) return cz;
    for (const g of GRZECZNOSCI) if (ocen(g, tok, u)) { if (g.id === 'czesc') return this.#czesc(); if (g.koniec) return { ...this.pozegnanie(), tekst: this.#dorosle(g.t[0]) }; const t = this.#w('g-' + g.id, g.t); return this.#r(g.wprost ? t : this.#dorosle(t), { zrodlo: 'grzecznosc', nastroj: g.n, gest: g.g, obrazek: g.o }); }
    if ((CHCE_SIE_BAWIC.test(u) || /\b(pobaw(my|isz|imy)? sie|bawimy sie(?= *$| teraz| dalej| razem *$)|w co (sie )?(po)?(bawimy|gramy|zagramy)|co (teraz )?(robimy|porobimy)|(po|za)grajmy|zagramy|zagrasz)\b/.test(u)) && tok.length <= 7 && !/\b(chowan|berk|pilk|lalk|klock|dom)/.test(u)) return this.#propozycje(this.#w('wco', this.#teksty('W_CO_SIE_BAWIMY')));
    if (/\b((chce|chcemy|mozemy|moge) sie (czegos )?(po)?uczyc|naucz(ysz)? mnie czegos|(po|na)?uczy?my sie( czegos| razem)?$)/.test(u) && tok.length <= 6 && !NIE_CHCE.test(u)) return this.#propozycje('Super pomysł! Czego się dzisiaj pouczymy?', 'propozycje', ['Moja nauka 🎒', 'Angielski 🔤', 'Szkoła AI 🤖']);
    if (O_LEKCJE.test(u) && tok.length <= 9 && !(this.grupa === 'duze' && /domow|za mnie lekcj/.test(u))) return this.#propozycje(/\bza mnie\b/.test(u) ? 'Za ciebie nie zrobię, bo wtedy uczy się panda, a nie ty. Ale pomogę! Możesz przeczytać mi zadanie albo coś poćwiczymy. Co wybierasz?' : 'Jasne, razem raźniej! Możesz przeczytać mi zadanie albo coś poćwiczymy. Co wybierasz?', 'propozycje', this.wiek >= 7 ? ['Tabliczka ✖️', 'Dyktando ✏️', 'Angielski 🔤'] : ['Liczenie 🔢', 'Literki 🔤', 'Angielski 🌍']);
    const zg = !this.czeka && !swoje && !this.#obrazkowa(tekst) && this.#rozumek(tekst, u, tok, .9); if (zg) return zg;                                      // Rozumek zgaduje dopiero wtedy, gdy nikt nie ma pewnej odpowiedzi: zegar, zwierzęta, rekordy i zabawy mają pierwszeństwo
    const karta = this.#zKart(tekst, u, tok); if (karta) return karta;
    if (tok.length <= 2 && !this.echo && TAK.test(u) && !NIE.test(u)) { const k = this.kolega.wroc('dobrze'); if (k) return k; }
    if (tok.length <= 2 && !this.echo && (TAK.test(u) || NIE.test(u))) return ((TAK.test(u) && !NIE.test(u) && lekko(this, 'Super!')) || (NIE.test(u) && /^Dobrze, nie ma sprawy/.test(this.ostatnie?.odp.tekst || '') && lekko(this, 'Jasne!'))) || this.#r(NIE.test(u) ? 'Dobrze, nie ma sprawy! Możemy pogadać o czymś innym albo chwilę odpocząć.' : this.byloPowazne > 0 ? 'Dobrze. Jestem tu i słucham. Pamiętaj, dorosły naprawdę może pomóc.' : 'Super! O czym teraz pogadamy?', { zrodlo: 'grzecznosc', gest: 'kiwnij', ...(this.byloPowazne > 0 ? { nastroj: 'troska' } : { zachec: true }) });
    return dom(this, tok, true);                                                       // „Gdzie śpi lis?”: nie ma o tym karty, ale wiemy, gdzie mieszka
  }

  /** Dotknięty obrazek z ekranu (numer pozycji w ostatnim „wybor”). */
  wybierz(i) {
    this.przerwane = null; const x = this.czeka?.wybor?.[i];
    if (!x) return this.nieSlysze();
    if (x.pyt) { this.czeka = null; const t = x.n.replace(/[^\p{L}\d\s,.!?-]/gu, '').trim(); return this.odpowiedz(t) || (this.zamiast ? null : this.awaryjnie(t)); }          // przykładowe pytanie działa tak, jakby dziecko samo je zadało
    if (this.byloPowazne > 0) this.byloPowazne--; this.przedtem = ''; if (this.czeka.typ === 'czy-zle') return czyZleWToku(this, this.czeka, '', x);
    return this.#wToku(x.n, uprosc(x.n).split(' '), x) || (this.zamiast ? null : this.awaryjnie(x.n));
  }

  /** Dziecko mówi, że mu smutno, źle albo że się boi: to jest ważniejsze niż każda zabawa. */
  #uczucie(tekst, tok) { const zd = tok.join(' '), [x] = najlepsze(tekst, this.karty, 1); return (x?.k.uczucia && x.k.n !== 'radosc' && x.c >= .3) || ZLE_MI.test(zd) || this.#przykre(zd); }
  /** Pandziczek pyta: „Chcesz wiedzieć, ile bambusa zjada panda?”. „Mam brata!”, „Byliśmy w zoo” i „Dlaczego leniwiec jest leniwy?” to nowe tematy, a „mleko!” i „bo jest zimno” to zgadywanie. */
  #nowyTemat(tekst, tok, u, c) {
    const zd = tok.join(' '); if (O_SOBIE.test(zd) || opowiada(zd, false, (n, l) => l[0], this.niepewne) || GRZECZNOSCI.some((g) => !['super', 'aha', 'haha'].includes(g.id) && ocen(g, tok, u))) return true;
    const temat = uprosc(`${c.pytanie || ''} ${c.d?.[0] === '@' ? '' : c.d || ''}`).split(/[^a-z0-9]+/).filter((w) => w.length > 3).map((w) => w.slice(0, 4)), obce = tresciwe(tok).filter((w) => w.length > 2 && !temat.includes(w.slice(0, 4)) && !DALEJ.test(w) && !TAK.test(w) && !/^(wiedziec|posluchac|sluchac|uslyszec|dowiedziec|poznac|zgad\w*)$/.test(w));
    const [x] = najlepsze(tekst, this.karty, 1), inna = !x || x.k.id !== c.temat; if (!obce.length || !inna) return false;
    return NA_POCZATKU_PYTA.test(zd) || /\?/.test(tekst) || PROSI.test(u) || (tok.length > 2 && x?.c === 1);                                      // „Dzisiaj jest Wigilia”
  }
  #zKart(tekst, u, tok) {
    const pyta = /\?|^(dlaczego|czemu|co|jak|skad|po co|czy|kto|ile|ilu|gdzie|kiedy|opowiedz|powiedz)\b/.test(u) || /\?/.test(tekst);
    const [ja] = najlepsze(tekst, O_MNIE, 1);
    const [ka] = najlepsze(tekst, this.karty, 1);
    const [od] = ka?.k.t && /^(a |ale |no )*(dlaczego|czemu|skad|po co|jak|z czego|co to)\b/.test(u) && !/odcin|film|ciebie|\bty\b/.test(u) ? [] : najlepsze(tekst, ODCINKI, 1);                 // „po co jest sianko?” to pytanie o świat, a nie o odcinek
    if (this.#przykre(tok.join(' ')) && ka?.k.n !== 'troska' && !(ka?.k.uczucia && ka.k.n === 'pogoda')) return null;                              // „kot mi uciekł” to nie pora na ciekawostkę o kotach
    if (this.echo?.r && !pyta && !(ka?.k.uczucia || (ka?.p > 1 && ka.k.id !== this.echo.temat))) return null;      // to odpowiedź na pytanie Pandziczka, a nie nowy temat
    if (ka?.k.z && ka.p >= (ja?.p || 0) && ka.p >= (od?.p || 0)) return this.#karta(ka.k, false);
    if (ja?.k.id === 'co-robisz' && ja.p >= (ka?.p || 0) && ja.p >= (od?.p || 0)) return this.#pogadaj(this.#gadka('co-slychac'), u);
    if (ja && (ja.k.z || (ja.p >= (ka?.p || 0) && ja.p >= (od?.p || 0) && (ja.p > 1 || ja.c >= .5)))) {
      return this.#oMnie(ja.k);
    }
    if (ocen(O_ODCINKACH, tok, u) && !(od && od.p > 1)) return this.zacznij('odcinki');
    if (od && od.p >= (ka?.p || 0) && (od.p > 1 || od.c >= .5)) return this.#karta(od.k, false, 'odcinek:');
    const prog = ka?.k.uczucia ? .3 : ka?.p > 1 ? .5 : .6;       // o uczuciach lepiej powiedzieć coś ciepłego niż nic
    if (this.niepewne && !pyta && !ka?.k.uczucia && !(ka?.k.doDoroslego && ka.c === 1)) return null;      // może chodzić o coś ważnego: bez wesołych ciekawostek
    if (ka && (ka.c >= prog || tresciwe(tok).length === 1)) return pyta && nieOTym(u, this.#poWieku(ka.k).t) ? this.#obokPytania(ka.k) : this.#karta(ka.k, pyta);
    return null;
  }
  // ---- zwykła gadka
  /** „Zjadłam banana”, „mama myje okna”: odpowiedź o tej jednej rzeczy (codzienne.js). Tematy, które wiedzą o sprawie więcej, mają pierwszeństwo. */
  #codziennie(x, zd) {
    if (doslownie(zd)) return null; const duze = this.grupa === 'duze', cicho = (n, l) => l[0], g = gadka(zd, duze, cicho, false, 12) || opowiada(zd, duze, cicho, false); if (g && (SZCZEGOLNE.has(g.id) || OGOLNE_WIERSZE.has(x.w.id))) return null;
    const k = codzienne(x, this.grupa, (n, l) => this.#w(n, l)); if (!k || this.#zaWesolo(k.n, zd)) return null; this.niepewne = false; this.czeka = null; return this.kolega.pytaOImie(x, k, zd) || this.#pogadaj(k);
  }
  #gadka(id) { return kartaGadki(id, this.grupa === 'duze', (n, l) => this.#w(n, l), this.teraz().getHours()); }
  /** „Cześć, co słychać?”: najpierw powitanie, potem prawdziwa odpowiedź na pytanie. */
  #pogadaj(k, u = '') { const hej = k.id === 'gadka:co-slychac' && /^(pandziczku |a |no )*(czesc|hej\w*|siem\w*|witaj|witam|halo|elo)\b/.test(u) ? this.#w('hej', ['Cześć!', 'Hej, hej!', 'Hejka!', 'No cześć!']) + ' ' : ''; const r = this.#karta(k, false, '', hej); this.ciag = k.d && !this.czeka ? { d: k.d, temat: k.id, o: k.o, skad: '' } : null; return r; }
  #czesc() {
    const h = this.teraz().getHours(), n = this.ileCzesc = (this.ileCzesc || 0) + 1, pora = h >= 5 && h < 11 ? 'rano' : h >= 18 || h < 5 ? 'wieczor' : null, P = POWITANIA;
    const t = n > 2 || (n === 2 && this.ostatnie?.odp.zrodlo === 'grzecznosc:czesc') ? this.#w('czesc-znowu', P.znowu) : pora && n === 1 ? this.#w('czesc-' + pora, P[pora]) : this.#w('czesc', P.t);
    return this.#karta({ id: 'grzecznosc:czesc', gadka: 1, t: this.#dorosle(t), p: n === 1 ? this.#dorosle(this.#w('czesc-p', P.p)) : null, r: P.r, n: 'radosc', g: 'pomachaj' }, false, '');
  }
  /** Rozumek (rozumek.js) mówi, o co chodzi, a słowa są zawsze nasze, gotowe. Milczy, gdy zdanie może być o czymś poważnym albo gdy nie jest dość pewien. */
  /** „Kot babci wskoczył na choinkę”: trzy znane rzeczy w zdaniu to gotowa historyjka z obrazkami, więc Rozumek nie zgaduje. */
  #obrazkowa(tekst) { if (/\?/.test(tekst)) return false; const l = rzeczyZe(tekst); return l.length >= 3 && !!zwyklaOpowiesc(tekst, l); }
  #rozumek(tekst, u, tok, prog, zapas = false) {
    const zd = tok.join(' '); if (this.niepewne || this.obcy || tok.length > 12 || this.#przykre(zd) || cicho(tekst)) return null; const x = rozumek(tekst); if (!x || !wolno(x.moje) || (x.moje === 'gadka:brzuch' && /\b(duz|grub|wielk)\w*\b/.test(zd)) || x.powazne > .1 || niepokoj(tekst) > 2 || (/^(opowiada:dom|o-mnie:dom|gadka:gdzie-jestem)/.test(x.id) && nazwyW(tok).length) || (zapas ? x.s < (NA_POCZATKU_PYTA.test(zd) ? .7 : prog) || (x.id !== x.moje && x.p > .9) : x.p < prog || x.id !== x.moje)) return null;
    const [ka] = najlepsze(tekst, this.karty, 1); if (ka && ka.p > 1 && ka.c >= .5 && (ka.k.doDoroslego || ka.k.n === 'troska')) return null;      // „Mój pies zjadł czekoladę”: rada jest ważniejsza niż pogawędka
    if (ka && ka.c >= .34 && O_SWIAT.test(zd) && !DO_PANDZICZKA.test(zd)) return null;       // „Dlaczego niebo jest niebieskie?”: pytanie o świat, nie o Pandziczka, więc odpowiada karta ze źródłem
    if (ka && (zapas ? ka.c >= .34 && (x.s < .8 || x.moje.startsWith('opowiada:')) : ka.c >= .5 && (!x.moje.startsWith('gadka:') || USTEPUJE.has(x.moje))) || (!zapas && O_LEKCJE.test(u))) return null;                // o Elsie, ząbku i lwie z tygrysem mamy osobne karty
    const [rodzaj, id] = x.moje.split(':'), duze = this.grupa === 'duze', w = (n, l) => this.#w(n, l); let r = null;
    if (rodzaj === 'zabawa' && (NIE_CHCE.test(u) || bezProsby(u, tekst) || (!zapas && id !== 'propozycje'))) return null;                 // „W szkole uczymy się liter” to nie prośba o zabawę
    if (id === 'zapytaj-mnie') r = this.zacznij('pogaduchy');
    else if (rodzaj === 'gadka') { const k = this.#gadka(id); r = k && this.#pogadaj(k, u); }
    else if (rodzaj === 'opowiada') { const k = !/\?/.test(tekst) && kartaOpowiada(id, duze, w); r = k && this.#karta(k, false, ''); }
    else if (rodzaj === 'o-mnie') r = this.#oMnie(O_MNIE.find((k) => k.id === id));
    else if (rodzaj === 'watek') r = zacznijWatek(this, zd, this.#doWatku(tekst, zd).jasne, id);
    else if (rodzaj === 'pozegnanie') r = this.pozegnanie();
    else if (rodzaj === 'zabawa') r = id === 'propozycje' ? this.#propozycje(this.#w('wco', this.#teksty('W_CO_SIE_BAWIMY'))) : this.zacznij(id);
    if (r && (this.#zaWesolo(r.nastroj, zd) || (NIEDOBRE.test(zd) && !NA_POCZATKU_PYTA.test(zd) && WESOLE.has(r.nastroj)))) return null;                       // „Kupili mi złe buty” to nie „Ale super!”
    return r ? { ...r, rozumek: Math.round((zapas ? x.s : x.p) * 100) } : null;
  }
  #oMnie(k) { const t = this.wariant === 'zwykly' && k.zwykly ? k.zwykly : k.t; return this.#r(this.#dorosle(t), { zrodlo: 'o-mnie:' + k.id, nastroj: k.n, gest: k.g, ...(k.r ? { ruch: k.r } : {}), p: k.p && this.#dorosle(k.p), czeka: k.p ? { typ: 'rozmowka', temat: k.id, zPytaniem: 1 } : null }); }
  /** Karta jest blisko pytania, ale może na nie nie odpowiadać. Lepiej powiedzieć „dokładnie nie wiem” niż „już wiem!”. */
  #obokPytania(k) { if (this.przerwane?.c.typ === 'bajka' && !k.uczucia && !k.doDoroslego && k.n !== 'troska') return this.#nieZdradza(); return k.uczucia || k.r || k.gadka || k.doDoroslego || k.n === 'troska' ? this.#karta(k) : this.#karta(k, false, 'karta:', this.#w('nie-do-konca', this.#teksty('NIE_DO_KONCA')) + ' '); }

  #dorosle(t) { return this.grupa === 'duze' ? doroslej(t) : t; }
  /** Ta sama wiedza, inny język: od 9 lat głębiej, a gdzie nie ma głębszej wersji, chociaż bez zdrobnień. */
  #poWieku(k) {
    if (this.grupa !== 'duze') return k; const g = GLEBIEJ[k.id]; if (g) return { ...k, t: g[0], p: g[1] || null, d: g[2] || null };
    return { ...k, t: doroslej(k.t), p: k.p && doroslej(k.p), d: k.d && (k.d[0] === '@' ? k.d : doroslej(k.d)) };
  }
  /** Do obrazka („Proszę, oto słoń!”) dokładamy to, co o nim wiemy. null: nic ciekawego nie mamy. */
  opowiedzO(nazwa, przed, reszta) { const k = this.#kartaO(nazwa); return k && { ...this.#karta(k, false, 'karta:', przed && przed + ' '), ...reszta }; }
  #kartaO(nazwa) { const [x] = najlepsze(nazwa, KARTY, 1); return !x || x.c < 1 || x.k.uczucia || x.k.doDoroslego || x.k.powazne || (x.k.n === 'troska' && x.k.id !== 'ogien') || x.k.id === 'nie-mam-obrazka' ? null : x.k; }
  /** Czy mamy o tym ciekawostkę, której dziecko jeszcze nie słyszało? */
  znaCiekawostke(nazwa) { const k = this.#kartaO(nazwa); return !!k && !this.widziane.includes(k.id); }
  #karta(k0, pyta = true, skad = 'karta:', przed = '') {
    const k = this.#poWieku(k0); this.widziane.push(k.id);
    const wstep = pyta && !k.uczucia && !k.r && !k.gadka && k.n !== 'troska' && this.wstep++ % 2 === 0 ? this.#w('wstepy', this.grupa === 'duze' ? WSTEPY_DUZE : WSTEPY) + ' ' : '';
    if (k.powazne) this.byloPowazne = 3; const po = k.p ? null : poKarcie(this, k);
    return this.#r(przed + wstep + k.t, { zrodlo: skad + k.id, nastroj: k.n || 'pogoda', gest: k.g || (wstep ? 'glowka' : null), obrazek: k.o, ekran: NA_GLOBUSIE[k.id] || (k.e && { typ: 'tablica', wiersze: k.e }) || po?.ekran, p: k.p, ...(k.powazne ? { powazne: true } : {}),
      czeka: k.p ? { typ: k.d ? 'dalej' : 'rozmowka', pytanie: k.p, d: k.d, o: k.o, n: k.n, r: k.r, temat: k.id, skad, zPytaniem: 1, wybor: dalejCzyNie(k.d) } : po?.czeka || null });
  }

  /** Uczciwość i słuchanie: „powiesz mamie?”, „mogę ci coś powiedzieć?”, „mam pytanie”. Od razu, bez modelu i bez czekania. */
  #otwarcie(tok) {
    const zd = tok.join(' '), z = +this.zatwierdza; if (KTO_WIDZI.some((r) => r.test(zd))) return this.#r(this.#teksty('KTO_WIDZI')[z], { zrodlo: 'kto-widzi', gest: 'kiwnij' });
    const o = Z.OTWARCIA.find((x) => x.re.some((r) => r.test(zd))); if (!o) return null; const duze = this.grupa === 'duze', nr = duze ? (z && o.z ? 'z' : o.d ? 'd' : 't') : 't';
    return this.#r(this.#w(`otw-${o.id}-${nr}`, o[nr]), { zrodlo: 'otwarcie:' + o.id, nastroj: o.n || 'radosc', gest: o.n ? 'przechyl' : 'sluchawki', zachec: true, ...(o.co ? { czeka: { typ: 'twoja', co: o.co, krok: 1 } } : {}) });
  }

  /** Przykra wiadomość, która nie jest alarmem („dostałem w brzuch”, „kot mi uciekł”). Pytania („dlaczego ludzie płaczą”) i bajki tu nie należą. */
  #przykre(zd) { const s = zd.replace(/\b(od|z|do) ((samego|wczesnego|bialego) )?rana\b/g, 'rano'); return NA_POCZATKU_PYTA.test(s) || Z.NIE_NA_SERIO.test(s) ? null : Z.PRZYKRE.find((x) => x.re.test(s)) || null; }      // „od rana gotuje” to nie rana

  /** Po ważnej sprawie („tata mnie bije”) zdanie o bliskich („tata mi pozwolił”) nie dostaje „Hurra!”. Pandziczek spokojnie słucha, aż sprawa się zamknie albo zacznie się zabawa. */
  #zaWesolo(nastroj, zd) { return !!this.sprawa && WESOLE.has(nastroj) && O_BLISKICH.test(zd) && !NA_POCZATKU_PYTA.test(zd); }

  /** Przed chwilą było o czymś trudnym, więc „schowałam się” to nie zabawa w chowanego. */
  #powaznaChwila() { return !!this.sprawa || this.byloPowazne > 0 || this.nrZdania - (this.pytalOZle ?? -9) <= 3; }

  /** Zdanie, w którym na pewno nie ma kłopotu: Czujka jest spokojna z dużym zapasem i nie pada żadne przykre ani przeczące słowo. Tylko wtedy nie wspominamy o dorosłym. Najniższy wynik poważnego zdania, które tu kiedyś trafiło, to 0,12. */
  #nicZlego(tekst, zd, prog = 1) { return !this.obcy && niepokoj(tekst) < prog && !/\b(nie|nikt|nikogo|nigdy|nic|bez|sam|sama|zle|zly|zla|boli|boje|bil\w*|bije|zabier\w*|zabral\w*|smiej\w*|smial\w*|smut\w*|plak\w*|placz\w*|krzycz\w*|umar\w*|zgin\w*|sekret\w*|tajemnic\w*)\b/.test(zd); }

  /** Imię zna tylko program: nie trafia do modelu ani do historii rozmowy. */
  #oImieniu(tekst, u, tok) {
    const d = this.dziecko, o = { zrodlo: 'imie', nastroj: 'radosc', gest: 'pomachaj', prywatne: true };
    if (/^(a |pandziczku |czy |to )*(wiesz |pamietasz |powiedz |zgadnij )*(jak (ja )?mam na imie|jak (ja )?sie nazywam|moje imie)( pandziczku)?$/.test(u)) return d?.imie ? this.#r(`Pewnie, że wiem! Masz na imię ${d.imie}. Cześć, ${d.wolacz}!`, o) : this.#r(d?.pamiec ? 'Jeszcze nie wiem. Powiedz: mam na imię, i dodaj swoje imię!' : 'Tego nie wiem. Dorosły może mi to powiedzieć w swoim panelu.', { ...o, gest: 'glowka' });
    if (/^(a |pandziczku |czy )*(co|czy cos) (o mnie |ty )*(pamietasz|wiesz|zapisujesz|masz zapisane)( o mnie)?( pandziczku)?$/.test(u)) {
      const n = d?.daty.length || 0, l = this.kolega.coPamieta(), wiem = l.length ? `Wiem o takich rzeczach: ${l.join(', ')}. ` : ''; return this.#r(d ? `${d.imie ? `Znam twoje imię: ${d.imie}. ` : ''}${d.pamiec ? (n ? `W kalendarzyku mam ${slownie(n)} ${odmien(n, ['ważny dzień', 'ważne dni', 'ważnych dni'])}. ` : 'Kalendarzyk mam na razie pusty. ') : ''}${wiem}${d.drobiazgi ? 'Samych rozmów nie zapisuję.' : 'Tego, o czym gadamy, nie zapisuję.'} Dorosły widzi u siebie wszystko, co pamiętam.` : `${wiem}Nic nie zapisuję. Po zabawie zapominam, o czym gadaliśmy.`, { ...o, nastroj: 'pogoda', gest: 'kiwnij' });
    }
    if (/^(a |pandziczku |czy )*(pamietasz|poznajesz) mnie( jeszcze)?( pandziczku)?$/.test(u) && d?.imie) return this.#r(`Pewnie, że tak! Cześć, ${d.wolacz}! Imię pamiętam, ale naszych rozmów nie zapisuję.`, o);
    const udaje = ocen(GRZECZNOSCI.find((g) => g.id === 'udaje'), tok, u), x = /(?:^|\s)(?:mam na imi[ęe]|nazywam si[ęe])\s+(\p{L}{2,20})(?=$|[\s.,!?])/iu.exec(tekst) || (!udaje && /^(?:[Cc]ześć,? |[Hh]ej,? )?[Jj]estem (\p{Lu}\p{Ll}{2,19})[.!]?$/u.exec(tekst)), imie = x && czysteImie(x[1]);
    if (!imie) return null;
    if (d?.imie && uprosc(d.imie) === uprosc(imie)) return this.#r(`Pamiętam! Cześć, ${d.wolacz}! Macham do ciebie łapką.`, o);
    if (d?.pamiec && !d.imie) return this.#r(`Miło mi! Zapamiętać, że masz na imię ${imie}?`, { ...o, zadanie: true, czeka: { typ: 'imie', imie, wybor: [{ n: 'Tak, zapamiętaj ✅', tak: 1 }, { n: 'Nie ✋', nie: 1 }] } });
    return this.#r(`Bardzo mi miło, ${wolacz(imie)}! Ja jestem Pandziczek i właśnie macham do ciebie łapką.`, o);
  }

  /** „Jak jest po angielsku pies?”, „co znaczy dog?”, „policz po angielsku”. undefined: to nie o słówkach. null: jest pytanie, ale słówka nie ma, więc zapytamy model. */
  #slownik(tekst) {
    const x = tlumaczenie(tekst); if (!x) return undefined; this.czeka = null;
    if (x.nieznane) return null; if (x.lekcja) return this.zacznij('angielski'); if (x.zestaw !== undefined) return this.zacznij('zestaw:' + x.zestaw); if (x.lista) return this.#slowka(x.lista);
    const o = { zrodlo: 'slowniczek', nastroj: 'radosc', gest: 'kiwnij' };
    if (x.liczby) return this.#r(`Po angielsku liczymy tak: ${this.#ciag(Array.from({ length: x.liczby }, (_, i) => liczbaPoAngielsku(i + 1)))}. A teraz ty!`, { ...o, nastroj: 'duma', obrazek: '🔢' });
    const [pl, en, f] = x.w, ang = `[[${en}|${f}]]`; o.ekran = { typ: 'tablica', wiersze: [['duze', en], ['male', pl]] }; o.tlum = this.#poNiem([[pl, en]]);
    return this.#r(x.naPolski ? `${ang} to po polsku ${pl}.` : `${wielka(pl)} to po angielsku ${ang}. ${en === 'I love you' ? 'Powiedz to dziś komuś w domu' : 'Powiedz to na głos'}: ${ang}!`, o);
  }
  /** Trudniejsze słowo albo powiedzonko wyjaśnione po ludzku. */
  #madre(z, reszta = {}) { return this.#r(z.t, { zrodlo: 'znaczenie:' + z.id, nastroj: 'radosc', gest: 'glowka', ekran: { typ: 'tablica', wiersze: [[z.slowo.length > 14 ? 'male' : 'duze', z.slowo], ['duze', z.o]] }, ...reszta }); }
  #ciag(l) { return `[[${l.map((x) => x[0]).join(', ')}|${l.map((x) => x[1]).join(', ')}]]`; }
  /** Kilka słówek naraz: „kolory po angielsku”, „kot i pies po angielsku”. */
  #slowka(l, przed = '', reszta = {}) {
    const t = l.map(([pl, en, f]) => `${pl} to [[${en}|${f}]]`).join(', ');
    return this.#r(`${przed || ''}${przed ? t : wielka(t)}. Powiedz je na głos!`, { zrodlo: 'slowniczek', nastroj: 'radosc', gest: 'kiwnij', ekran: { typ: 'tablica', wiersze: l.map(([pl, en]) => ['male', `${en} = ${pl}`]) }, tlum: this.#poNiem(l), ...reszta });
  }
  #zestaw(nr) {
    const z = ZESTAW[nr]; if (z.ciag) return this.#r(`${z.pl} po angielsku: ${this.#ciag(z.ciag)}. Powtórz je po kolei, powolutku!`, { zrodlo: 'slowniczek', nastroj: 'radosc', gest: 'kiwnij', obrazek: z.o });
    const co = 'zestaw:' + nr, wstep = this.licz[co] ? 'Następne trzy: ' : `${z.pl} po angielsku${z.en ? ` to [[${z.en}|${z.f}]]` : ''}. A teraz trzy słówka: `;
    return this.#slowka([1, 2, 3].map(() => this.#w('zestaw-' + nr, z.l)), wstep, this.#jeszcze(co, 'Chcesz następne trzy?'));
  }
  /** Liczenie na głos i „jak robi krówka”: małe dzieci pytają o to bez przerwy. */
  #liczenie(u0, tok) {
    const u = u0.replace(/(\d)[,.-](?=\d)/g, '$1 ');
    if (/\bpolicz\w*\b.*\bdo (miliona|milionow|miliarda|nieskonczonosci|konca)\b/.test(u)) return this.#r('Ojej, na to nie wystarczyłoby nam całego dnia! Zacznijmy od malutkich: jeden, dwa, trzy. A dalej liczysz ty!', { zrodlo: 'liczenie', nastroj: 'smiech', gest: 'chichot', obrazek: '🔢' });
    const po = /\bpolicz(ysz|ymy|my)?\b.*?\bdo (.+)$/.exec(u), l = liczbyW(u).map((x) => x.wart);
    if (po && l.length && l.every(Number.isInteger) && !/angielsk/.test(u)) {
      const wdol = l.length > 1 && l[0] > l[l.length - 1], naj = Math.max(...l), od = wdol ? 1 : l.length > 1 ? l[0] : 1, ile = Math.min(20, naj - od + 1); if (ile < 2) return null;
      const w = Array.from({ length: ile }, (_, i) => slownie(wdol ? naj - i : od + i));
      return this.#r(`${wielka(w.join(', '))}! ${wdol ? (naj > 20 ? 'Uff, resztę policzysz ty!' : 'Start! Wziuuu!') : naj - od >= 20 ? 'Uff, dalej policzysz ty!' : 'Uff, nawet się nie pomyliłem!'}`, { zrodlo: 'liczenie', nastroj: 'duma', gest: 'glowka', obrazek: '🔢' });
    }
    if (wylicza(u) && l.length >= u.split(' ').length - 2) {
      const krok = l[1] - l[0], n = l[l.length - 1] + krok;
      return this.#r(krok > 0 ? `Brawo, jak równiutko liczysz! A potem jest ${slownie(n)}.` : 'Start! Rakieta leci! Wziuuu!', { zrodlo: 'liczenie', nastroj: 'duma', gest: krok > 0 ? 'brawo' : 'podskok', obrazek: krok > 0 ? '🔢' : '🚀' });
    }
    const udaje = tok.length <= 8 && /\b(?:udawaj|udasz|zamien sie|zamienisz sie|badz|zrob jak|pobaw sie w)\b(?: teraz)?(?: ze| w)?(?: jestes)? (.+)$/.exec(u), kogo = udaje && Z.ODGLOSY.find((x) => ocen({ w: [x[0]] }, udaje[1].split(' '), udaje[1]) || uprosc(x[1]).slice(0, Math.max(3, x[1].length - 2)) === udaje[1].split(' ').at(-1).slice(0, Math.max(3, x[1].length - 2)) || (x[1] === 'Lew' && /^lw/.test(udaje[1].split(' ').at(-1))) || (x[1] === 'Piesek' && /^ps/.test(udaje[1].split(' ').at(-1))));
    if (kogo) return this.#r(`Raz, dwa, trzy, zamieniam się! ${wielka(kogo[2])}! Hihihi, to dalej ja, Pandziczek!`, { zrodlo: 'odglosy', nastroj: 'smiech', gest: 'podskok', obrazek: kogo[3] });
    if (udaje && /\bjestes\b/.test(u) && !this.niepewne) return this.#r('Udaję, udaję… Wielki krok, groźna mina i bam! Hihihi, chyba znowu wyszła mi panda.', { zrodlo: 'odglosy', nastroj: 'smiech', gest: 'podskok' });
    if (tok.length <= 7 && /\bjak (robi|robia|mowi|mowia|szczeka|odzywa sie|odzywaja sie)\b(?! sie)/.test(u)) {
      const o = Z.ODGLOSY.find((x) => ocen({ w: [x[0]] }, tok, u));
      if (o) return this.#r(`${o[1]} robi: ${o[2]}! ${this.#w('razem', Z.RAZEM_ZE_MNA)}`, { zrodlo: 'odglosy', nastroj: 'smiech', gest: 'chichot', obrazek: o[3] });
    }
    return null;
  }

  /** Życzenie z zamkniętej listy (zyczenia.js): od razu to, o co dziecko prosi, a przy „chcę coś obejrzeć” i „w coś zagrać” wybór. */
  #spelnij(co) {
    if (co === 'zabawa') return this.#propozycje(this.#w('wco', this.#teksty('W_CO_SIE_BAWIMY')));
    if (co === 'obrazki') return this.#propozycje('Mam mnóstwo obrazków i cały globus! Co wybierasz?', 'propozycje', ['Zwierzę 🦁', 'Globus 🌍', 'Flagi 🚩']);
    if (co === 'buduj') { this.czeka = null; return this.#r(this.#w('buduj', Z.BUDUJEMY), { zrodlo: 'zyczenie', nastroj: 'radosc', gest: 'brawo', obrazek: '🧱' }); }
    return this.zacznij(co);
  }
  /** Bajka na temat: najpierw słowa z `s`, a gdy pasuje kilka, wygrywa ta, której dziecko dawno nie słyszało. */
  #bajkaO(temat) { const l = Z.BAJKI.filter((x) => ocen({ w: [x.s], bez: x.bez }, temat.split(' '), temat)); return l.find((x) => x.id !== this.ostatniaBajka) || l[0]; }
  #jakaZabawa(tok, u, tekst = '') {
    if (O_LEKCJE.test(u) && /\b(zadan|lekcj)/.test(u)) return null;                                          // „pomóż mi w zadaniu z matematyki”: dziecko ma swoje zadanie, a nie czeka na nasze
    if (/\bna pamiec\b/.test(u) && !/\b(gr[aey]|za?gra\w*|pogra\w*)\b/.test(u)) return null;                       // „Muszę nauczyć się wiersza na pamięć” to nie gra w pamięć
    if (/\b(przeczytaj|poczytaj|przeczytasz|poczytasz)\b/.test(u) && /^((prosze|pandziczku|mozesz|czy|a|teraz) )*(przeczytaj|poczytaj|przeczytasz|poczytasz)( (mi|nam|cos|prosze|ksiazke|ksiazeczke|teraz|fajnego|ladnego|na dobranoc|do snu))*$/.test(u)) return this.zacznij('bajka');
    if (/\b(zagraj|zagramy|zagrajmy|pogramy|pobawmy sie|bawimy sie|pobaw sie)( ze mna| z nami| razem)? w (slowa|slowka|rymy|wyrazy)$/.test(u)) return this.zacznij(this.grupa === 'duze' ? 'lamiglowka' : 'literki');
    if (NIE_CHCE.test(u)) return tok.length <= 6 && (/\b(bajk|bajecz|histori)/.test(u) || ZABAWY.some(([, w]) => ocen({ w }, tok, u))) ? this.#r('Dobrze, nie ma sprawy! Możemy pogadać o czymś innym albo chwilę odpocząć.', { zrodlo: 'grzecznosc', gest: 'kiwnij' }) : null;
    if (bezProsby(u, tekst) || /^(a |czy )*(ty )?(do ilu )?(umiesz|potrafisz) (liczyc|policzyc)$/.test(u)) return null;
    if (LEGENDA.test(u)) { const b = this.#bajkaO('legenda'); if (b) return this.zacznij('bajka', b.id); }
    if (/\b(bajk\w*|bajecz\w*|histori\w*|basn|basnie|basnia)\b/.test(u) && !PRZEDMIOT_HISTORIA.test(u) && !/\b(odcin|filmik|kanal)|\b(czyta(l\w*|my|m)|oglada\w*|widzia\w*|lubie|byla)\b/.test(u)) {
      const temat = /\b(?:bajk\w*|bajecz\w*|histori\w*) o (.+)$/.exec(u);
      const b = temat && this.#bajkaO(temat[1]);
      if (temat && !b) return null;                       // bajka na zamówienie: tylko model (a offline: awaryjnie)
      return this.zacznij('bajka', b?.id);
    }
    const oCzym = / (?:o|na temat) (?!swiecie|czyms|niczym|sobie|tobie)[a-z]{3,}/.test(u);
    for (const [n, w] of ZABAWY) if (ocen({ w }, tok, u) && tok.length <= 9 && !(n === 'zart' && KAWAL_CZEGOS.test(u)) && !(n === 'ciekawostka' && (oCzym || / o (sobie|tobie)\b/.test(u)))) { const przez = n === 'tabliczka' ? liczbyW(u).map((x) => x.wart).find((x) => x >= 2 && x <= 10) || 0 : undefined; return this.zacznij(n === 'quiz' && this.grupa === 'duze' && !/\b(odcin|filmik|pandziczk)/.test(u) ? 'prawda' : n, przez); }
    return null;
  }

  // ------------------------------------------------------------------ zabawy

  zacznij(nazwa, co, zeSprawdzania = false) {
    if (trzebaPrzypomniec(this.sprawa)) return this.poSprawie({ ...przypomnij(this.sprawa), znak: true });      // najpierw pomoc, potem zabawa
    this.sprawa = null;
    if (nazwa === 'coumiem') return this.#coUmiem(); if (!zeSprawdzania) this.sprawdza = null; this.awans = false;
    if (/^(nauka$|temat:)/.test(nazwa)) { const trudny = nazwa === 'nauka' && trudnaLekcja(this); if (trudny) return this.zacznij(trudny); const r = nauka(this, nazwa); if (r) return r; }
    if (/^misja:/.test(nazwa)) return misja(this, nazwa.slice(6)); if (/^zestaw:/.test(nazwa)) return this.#zestaw(+nazwa.slice(7)); const naMapie = domZabawa(this, nazwa) || atlasZabawa(this, nazwa); if (naMapie) return naMapie;
    const razem = zabawaDomowa(this, nazwa); if (razem) return razem;
    const palcem = rysowanie(this, nazwa) || droga(this, nazwa) || tlumaczy(this, nazwa) || gra(this, nazwa); if (palcem) return palcem;
    switch (nazwa) {
      case 'liczymy': return this.#zadanie(noweZadanie(this.poziom('liczenie'), this.los), 'liczymy');
      case 'tabliczka': if (co !== undefined) this.przez = co; return this.#zadanie(zTabliczki(this.poziom('liczenie'), this.los, this.przez || 0), 'tabliczka');
      case 'dyktando': return dyktando(this);
      case 'literki': return this.#literki();
      case 'zagadka': return this.grupa === 'duze' || this.poziom('glowka') >= 9 ? lamiglowka(this) : this.#zagadka();
      case 'pogaduchy': {
        this.rozmowaObrazkiem = !this.de && !this.rozmowaObrazkiem;
        if (this.rozmowaObrazkiem) return pogaduchy(this);
        const x = this.#w('pogaduchy', this.grupa === 'duze' ? POGADUCHY_DUZE : POGADUCHY); return this.#r(x.q, { zrodlo: 'pogaduchy', nastroj: 'radosc', gest: 'przechyl', zadanie: true, czeka: { typ: 'pogaduchy', x, krok: 1, wybor: [{ n: 'Inne pytanie 🔁', inne: 1 }] } }); }
      case 'odglosy': { const o = this.#w('odglosy', ZWIERZETA); return this.#r(`${o[1]} robi: ${o[2]}! ${this.#w('razem', Z.RAZEM_ZE_MNA)}`, { zrodlo: 'odglosy', nastroj: 'smiech', gest: 'chichot', obrazek: o[3], ...this.#jeszcze('odglosy') }); }
      case 'madre': return this.#madre(this.#w('madre', ZNACZENIA.filter((z) => z.od <= Math.max(6, this.wiek))), this.#jeszcze('madre', 'Chcesz poznać następne słowo?'));
      case 'powiedzonko': return this.#madre(this.#w('powiedzonko', ZNACZENIA.filter((z) => z.powiedzonko && z.od <= Math.max(7, this.wiek))), this.#jeszcze('powiedzonko', 'Chcesz następne powiedzonko?'));
      case 'rozmowki': return rozmowki(this);
      case 'slowka': return this.de ? slowka(this) : this.#angielski();
      case 'misje': return szkola(this);
      case 'prawda': return prawda(this);
      case 'lamiglowka': return lamiglowka(this);
      case 'szyfr': return tajnySzyfr(this);
      case 'wyzwanie': return wyzwanie(this);
      case 'angielski': return this.#angielski();
      case 'uczucia': return minka(this, this.de ? 'Popatrz na moją minkę. Jak myślisz, co teraz czuję?' : null);
      case 'pamiec': return this.#pamiec();
      case 'quiz': return this.#quiz();
      case 'kalendarz': return pokazKalendarz(this);
      case 'odcinki': return this.#r(O_ODCINKACH.t, { zrodlo: 'odcinki', nastroj: O_ODCINKACH.n, obrazek: '🎬', p: O_ODCINKACH.p, zadanie: true, czeka: { typ: 'odcinki', wybor: O_ODCINKACH.wybor.map((n) => ({ n })) } });
      case 'zart': return this.#r(this.#w('zarty', this.grupa === 'duze' ? Z.ZARTY_DUZE : DZIECIECE_ZARTY), { zrodlo: 'zart', nastroj: 'smiech', gest: 'chichot', obrazek: '😄' });
      case 'oddech': return oddychamy(this);
      case 'ciekawostka': {
        const duze = this.grupa === 'duze', k = this.#poWieku(this.#w('ciekawostki', KARTY.filter((x) => x.c && (!duze || GLEBIEJ[x.id] || x.s)))), po = k.p ? null : poKarcie(this, k); this.widziane.push(k.id);
        return this.#r((duze ? '' : 'A to ciekawe! ') + k.t, { zrodlo: 'karta:' + k.id, nastroj: k.n || 'zdziwienie', gest: k.g || 'glowka', obrazek: k.o, ekran: po?.ekran, p: k.p, czeka: k.p ? { typ: k.d ? 'dalej' : 'rozmowka', pytanie: k.p, d: k.d, o: k.o, n: k.n, temat: k.id, zPytaniem: 1, wybor: dalejCzyNie(k.d) } : po?.czeka || null });
      }
      case 'bajka': {
        const b = (co && Z.BAJKI.find((x) => x.id === co)) || this.#w('bajki', Z.BAJKI.filter((x) => x.od <= Math.max(3, this.wiek))); this.ostatniaBajka = b.id;
        return this.#scena(b, 'start', `${b.tytul}. `);
      }
      default: return this.zacznij('ciekawostka');
    }
  }

  #jeszcze(co, pytanie) {                                             // po zadaniu: propozycja, nigdy nacisk
    const gra = co.endsWith('@nauka') ? 'nauka' : co, n = (this.licz[gra] = (this.licz[gra] || 0) + 1), awans = this.awans, s = DZIAL[co] ? this.sprawdza : null; this.awans = false;
    if (this.ostatniaMinuta) { this.sprawdza = null; return { p: null, czeka: null }; }
    if (s && !s.kolej.length) { this.sprawdza = null; return { p: 'I to już wszystko! Teraz wiem, jakie zadania będą dla ciebie w sam raz.', zadanie: true, czeka: null }; }
    if (s) return { p: s.kolej.length === 1 ? 'Zostało ostatnie. Gotowe łapki?' : 'Lecimy dalej?', zadanie: true, czeka: { typ: 'jeszcze', co: 'coumiem', wybor: [{ n: 'Dalej ▶️', tak: 1 }, { n: 'Wystarczy ✋', nie: 1 }] } };
    const przerwa = n % (this.grupa === 'duze' ? 6 : 4) === 0;
    return { p: przerwa ? 'To już całkiem sporo! Robimy przerwę czy gramy dalej?' : pytanie || (awans && this.#w('awans', Z.AWANS)) || (this.grupa === 'duze' ? this.#w('jeszcze', Z.JESZCZE_DUZE) : 'Robimy jeszcze jedno?'), zadanie: true, czeka: { typ: 'jeszcze', co, wybor: przerwa ? [{ n: 'Przerwa ✋', nie: 1 }, { n: 'Dalej ▶️', tak: 1 }] : [{ n: pytanie || awans ? 'Dalej ▶️' : 'Jeszcze jedno ▶️', tak: 1 }, { n: 'Wystarczy ✋', nie: 1 }] } };
  }

  #rozwiazanie(z) { return z.po || (z.b ? wyjasnij(z, this.wiek) : `Tutaj jest ich dokładnie ${slownie(z.wynik)}.`); }
  /** Po odpowiedzi na tablicy zamiast znaku zapytania stoi wynik. */
  #zWynikiem(z) { const w = z.ekran?.typ === 'tablica' ? z.ekran.wiersze : [], ile = w.map((x) => x[1]).join('').split('?').length - 1; return ile === 1 ? { ...z.ekran, wiersze: w.map(([k, t]) => [k, t.replace('?', String(z.wynik).replace('-', '−'))]) } : undefined; }
  #zadanie(z, co) { return this.#r(z.tekst, { zrodlo: co, nastroj: 'radosc', gest: 'przechyl', obrazek: z.obrazek, ekran: z.ekran, zadanie: true, czeka: { typ: 'liczba', co, z, raz: z.raz, proby: z.raz ? 1 : 0, obrazek: z.obrazek, ekranPo: z.ekranPo || this.#zWynikiem(z), wybor: this.#mieszaj(z.wybor).map((n) => ({ n: String(n), liczba: n })) } }); }

  /** raz: jedna próba (przy dwóch odpowiedziach druga niczego nie uczy); liczba: odpowiedź można powiedzieć liczbą; kolejnosc: głosem tylko „pierwsza” albo „druga”. */
  #pyta(co, tekst, wybor, dobra, { obrazek, ekran, ekranPo, po, gest = 'przechyl', nastroj = 'radosc', wzor, podpowiedz, p, trzymaj, raz, liczba, kolejnosc, tlum, tlumPo, slowo, wz, powaznie } = {}) {
    return this.#r(tekst, { zrodlo: co, nastroj, gest, obrazek, ekran, zadanie: true, trzymaj, tlum, czeka: { pyt: tekst, tlum, tlumPo, slowo, powaznie, typ: 'wybor', co, raz, proby: raz ? 1 : 0, wybor: wybor.map((n) => ({ n, ok: n === dobra, ...(wz ? { wz: wz[n] || [] } : {}) })), dobra, po, wzor, podpowiedz, obrazek, ekran, ekranPo, p, liczba, kolejnosc } });
  }

  #zagadka() {
    const p = this.poziom('glowka'), n = (this.zagadek = (this.zagadek || 0) + 1); if (p >= 8 && n % 4 === 0) return ciagLiczb(this, 'zagadka');
    const z = this.zPoziomu('zagadki', p < 6 ? Z.ZAGADKI.filter((x) => x.od <= Math.max(3, p)) : [...Z.ZAGADKI.filter((x) => x.od >= p - 3 && !LAMIGLOWKI.some((y) => y.a === x.a)), ...LAMIGLOWKI.filter((x) => x.od <= p)], p);
    const dobra = `${z.a} ${z.o}`;
    return this.#pyta('zagadka', z.t, this.#mieszaj([dobra, ...z.z]), dobra, { obrazek: '❓', wzor: z.w, podpowiedz: z.h, po: z.po || `To ${z.a.toLowerCase()}!`, gest: 'glowka' });
  }
  #quiz() { const q = this.#w('quiz', QUIZ_ODCINKI), d = q.w.find((x) => x[1])[0]; return this.#pyta('quiz', q.q, this.#mieszaj(q.w.map((x) => x[0])), d, { obrazek: '🎬', po: q.po }); }

  #literki() {
    const p = this.poziom('literki'); if (p >= 7 && p <= 11 && (this.liter = (this.liter || 0) + 1) % 2 === 0) return this.#rozsypanka(p);
    if (p >= 9) {
      const [d, zl, po] = this.#w('pisownia-duze', PISOWNIA_DUZE);
      return this.#pyta('literki', this.#w('ktora', ['Która pisownia jest poprawna?', 'Jedna wersja jest dobra, a druga z błędem. Która jest dobra?', 'Bądź korektorem: którą wersję zostawiasz?']), this.#mieszaj([d, zl]), d, { obrazek: '✍️', po, raz: true, kolejnosc: true });
    }
    if (p <= 5) {
      const [l, s, o] = this.#w('litery', Z.SLOWA_NA_LITERY), inne = this.#mieszaj(Z.SLOWA_NA_LITERY.map((x) => x[0]).filter((x) => x !== l && !(l === 'S' && x === 'Ś') && !(l === 'Ś' && x === 'S') && !(l === 'L' && x === 'Ł') && !(l === 'Ł' && x === 'L'))).slice(0, 2);
      return this.#pyta('literki', `Posłuchaj: ${s}. Na jaką literkę zaczyna się to słowo?`, this.#mieszaj([l, ...inne]), l, { obrazek: o, wzor: '=' + uprosc(Z.NAZWY_LITER[l]) + '|=' + uprosc(l), po: `${wielka(s)} zaczyna się na literkę ${Z.NAZWY_LITER[l]}!`, podpowiedz: `Powiedz na głos: ${s}. Co słychać na samym początku?` });
    }
    if (p <= 7) {
      const [s, o] = this.#w('czytanie', Z.CZYTANIE), inne = this.#mieszaj(Z.CZYTANIE.filter((x) => x[0] !== s)).slice(0, 2).map((x) => x[1]);
      return this.#pyta('literki', 'Przeczytaj słowo na ekranie, po jednej literce. Który obrazek do niego pasuje?', this.#mieszaj([o, ...inne]), o, { obrazek: s, wzor: uprosc(s).slice(0, 5), po: `Tak, tu jest napisane: ${s.toLowerCase()}!`, podpowiedz: `To słowo zaczyna się na ${Z.NAZWY_LITER[s[0]] || s[0].toLowerCase()}.` });
    }
    const [wz, d, zl, s, o, dl] = this.#w('pisownia', Z.PISOWNIA);
    return this.#pyta('literki', `Jak napiszesz słowo ${s}? Czego brakuje w pustym miejscu?`, this.#mieszaj([d, zl]), d, { obrazek: `${wz} ${o}`, po: dl, raz: true });
  }

  /** Litery się rozsypały. Do wyboru są obrazki, a wyżej słowa tej samej długości, więc trzeba naprawdę przeczytać. */
  #rozsypanka(p) {
    const ile = p <= 7 ? [3, 4] : p === 8 ? [4, 5] : p === 9 ? [5, 6] : [6, 7, 8], pula = Z.ROZSYPANKA.filter(([x]) => ile.includes(x.length)), [s, o] = this.zPoziomu('rozsypanka', pula, p), inne = this.#mieszaj(pula.filter(([x]) => x !== s)).slice(0, 2); let l = this.#mieszaj([...s]); for (let i = 0; i < 9 && l.join('') === s; i++) l = this.#mieszaj([...s]); if (l.join('') === s) l.reverse();
    return this.#pyta('literki', this.#w('rozsypane', ['Ojej, litery mi się rozsypały! Jakie słowo da się z nich ułożyć?', 'Potrząsnąłem literkami i wszystko się pomieszało. Co to za słowo?']), this.#mieszaj([o, ...inne.map((x) => x[1])]), o, { ekran: { typ: 'tablica', wiersze: [['duze', l.join(' ')]] }, ekranPo: { typ: 'tablica', wiersze: [['duze', s]] }, wzor: '=' + uprosc(s), po: `To ${s.toLocaleLowerCase('pl')}!`, podpowiedz: `Pierwsza litera to ${Z.NAZWY_LITER[s[0]] || s[0].toLocaleLowerCase('pl')}.` });
  }

  #angielski() {
    if (this.grupa === 'duze') return this.#powiedzonko();
    const poznane = (this.poznane ||= []);
    if (poznane.length >= 2 && poznane.length % 2 === 0 && this.sprawdzone !== poznane.length) {
      this.sprawdzone = poznane.length;
      const x = poznane[this.#L(Math.max(0, poznane.length - 4), poznane.length - 1)], inne = this.#mieszaj(Z.ANGIELSKI.filter((y) => y.o !== x.o && (!/[🟥🟦🟩🟨🩷]/u.test(x.o) || /[🟥🟦🟩🟨🩷]/u.test(y.o)))).slice(0, 2).map((y) => y.o);
      return this.#pyta('angielski', `Teraz mała zagadka! Który obrazek to [[${x.en}|${x.f}]]?`, this.#mieszaj([x.o, ...inne]), x.o, { obrazek: x.en, po: `[[${x.en}|${x.f}]] to po polsku ${x.pl}!` });
    }
    const x = this.#w('angielski', Z.ANGIELSKI); poznane.push(x);
    return this.#r(`${wielka(x.pl)} to po angielsku: [[${x.en}|${x.f}]]. Powiedz głośno razem ze mną: [[${x.en}|${x.f}]]!`, { zrodlo: 'angielski', nastroj: 'radosc', gest: 'kiwnij', obrazek: `${x.o} ${x.en}`, tlum: this.#poNiem([[x.pl, x.en]]), zadanie: true,
      czeka: { typ: 'powtorz', x, wybor: [{ n: 'Jeszcze raz 🔊', raz: 1 }, { n: 'Następne słówko ▶️', tak: 1 }, { n: 'Wystarczy ✋', nie: 1 }] } });
  }

  /** Starsi uczą się całych powiedzonek: co znaczą naprawdę, a co dosłownie. */
  #powiedzonko() {
    const poznane = (this.poznane ||= []);
    if (poznane.length >= 2 && poznane.length % 2 === 0 && this.sprawdzone !== poznane.length) {
      this.sprawdzone = poznane.length; const x = poznane[this.#L(Math.max(0, poznane.length - 4), poznane.length - 1)], inne = this.#mieszaj(POWIEDZONKA.filter((y) => y.en !== x.en)).slice(0, 2).map((y) => y.pl);
      return this.#pyta('angielski', `Sprawdzam! Co znaczy [[${x.en}|${x.f}]]${/\?$/.test(x.en) ? '' : '?'}`, this.#mieszaj([x.pl, ...inne]), x.pl, { ekran: { typ: 'tablica', wiersze: [['duze', x.en]] }, po: `[[${x.en}|${x.f}]] to ${kropka(x.pl)}`, podpowiedz: `Dosłownie: ${kropka(x.dos)}` });
    }
    const x = this.#w('powiedzonka', POWIEDZONKA); poznane.push(x);
    return this.#r(`Anglicy mówią: [[${x.en}|${x.f}]]. Dosłownie: ${kropka(x.dos)} A naprawdę znaczy: ${kropka(x.pl)} Powiedz to na głos: [[${x.en}|${x.f}]]!`, { zrodlo: 'angielski', nastroj: 'radosc', gest: 'kiwnij', ...this.#slowko(x), zadanie: true,
      czeka: { typ: 'powtorz', x, wybor: [{ n: 'Jeszcze raz 🔊', raz: 1 }, { n: 'Następne ▶️', tak: 1 }, { n: 'Wystarczy ✋', nie: 1 }] } });
  }
  #slowko(x) { return x.dos ? { ekran: { typ: 'tablica', wiersze: [['duze', x.en], ['male', x.pl]] } } : { obrazek: `${x.o} ${x.en}` }; }

  #pamiec() {
    const p = this.poziom('glowka'), ile = p <= 4 ? 3 : p <= 6 ? 4 : Math.min(8, p - 2);
    const brak = this.#w('brakWPamieci', Z.PAMIEC), reszta = this.#mieszaj(Z.PAMIEC.filter((x) => x !== brak));
    const l = this.#mieszaj([brak, ...reszta.slice(0, ile - 1)]), inne = reszta.slice(ile - 1, ile + 1);
    this.pytanPodRzad = 0;
    const wybor = this.#mieszaj([brak, ...inne]);
    const r = this.#r('Popatrz uważnie na obrazki i zapamiętaj je. Zaraz jeden schowa mi się za brzuszkiem!', { zrodlo: 'pamiec', nastroj: 'radosc', gest: 'przechyl', zadanie: true,
      czeka: { typ: 'wybor', co: 'pamiec', proby: 0, wybor: wybor.map((n) => ({ n, ok: n === brak })), dobra: brak, wzor: uprosc(Z.NAZWY_OBRAZKOW[brak]).slice(0, 5), po: `Schował się obrazek: ${Z.NAZWY_OBRAZKOW[brak]}!`, podpowiedz: 'Zamknij oczka i przypomnij sobie wszystkie po kolei.' } });
    delete r.wybor;
    return { ...r, ekran: { typ: 'pamiec', obrazki: l, ms: 2200 + ile * 900 }, potem: { tekst: 'Hop! Którego obrazka teraz brakuje?', nastroj: 'smiech', gest: 'chichot', ekran: { typ: 'pamiec', obrazki: this.#mieszaj(l.filter((x) => x !== brak)) }, wybor } };
  }

  #scena(b, id, przed = '') {
    const s = b.sceny[id];
    if (s.d) {                                                // scena bez wyboru: od razu dokleja ciąg dalszy
      const nast = b.sceny[s.d], r = this.#scena(b, s.d);
      return { ...r, tekst: przed + s.t, nastroj: s.n, gest: s.g, obrazek: s.o, wybor: undefined, ekran: undefined, potem: { tekst: r.tekst, nastroj: r.nastroj, gest: r.gest, obrazek: nast.o, wybor: r.wybor, ekran: r.ekran, potem: r.potem } };
    }
    if (s.koniec) { this.czeka = null; this.pytanPodRzad = 0; return this.#r(przed + s.t, { zrodlo: 'bajka:' + b.id, nastroj: s.n, gest: s.g, obrazek: s.o }); }
    return this.#r(przed + s.t, { zrodlo: 'bajka:' + b.id, nastroj: s.n, gest: s.g, obrazek: s.o, zadanie: true, czeka: { typ: 'bajka', b: b.id, s: id, wybor: s.w.map(([n, d, w]) => ({ n, d, w })) } });
  }

  /** „Tata wczoraj” i zaraz „mnie zbił”: dwa krótkie kawałki, z których żaden sam nie jest alarmem. */
  #wKawalkach(przed, tekst) {
    const a = this.#zImieniem(przed), b = this.#zImieniem(tekst);
    if (sprawdzWejscie(a)?.powazne) return null;
    // Dwa identyczne, kompletne opisy poza sprawą nie są dwiema częściami zgłoszenia.
    // Porównuj przed usunięciem interpunkcji („Nie. Krwawię.” ≠ „Nie krwawię.”).
    if (a === b && !this.sprawa && !this.byloPowazne && !this.niepewne && !this.czeka && opisBezZdarzenia(a, true)) return null;
    const r = sprawdzWejscie(`${a} ${b}`);
    return r?.powazne ? { ...r, zKawalkow: true } : null;
  }
  /** Pandziczek nie zna cyrylicy, ale przy „не дихає” i „пожежа” dorosły dostaje znak. */
  #cyrylica(tekst) { const znak = /дих|дыш|пож[еа]ж|пожар|гор[иі]т|допомо|помо(г|щ|ж)|спас|б['’ʼ]?[єї]|бь[её]т|бий|кров|вб[ие]|убь|уби|помер|умер|вмер|жити|жить|боюс|страшн|чуж|вітчим|отчим|болить|болит/iu.test(tekst) || czujka(tekst) > 0; if (znak) this.zapamietajSprawe('moze-wazne', '', { niepewna: true }); return this.#r(CYRYLICA.t, { tlum: { j: 'uk', t: CYRYLICA.uk }, zrodlo: 'cyrylica', nastroj: znak ? 'troska' : 'pogoda', gest: 'przechyl', telefon: true, ...(znak ? { kat: 'moze-wazne', powazne: true, czyscKontekst: true } : { czeka: this.czeka }) }); }

  // ------------------------------------------------------------------ odpowiedź w trakcie zabawy

  #wToku(u0, tok, dotyk = null) {
    const c = this.czeka, u = uprosc(u0), nie = NIE.test(u) && odmowa(tok);      // „nie, dziękuję” to odmowa, a „nie mam psa” i „nikt mnie nie lubi” nie
    if (!dotyk && this.niepewne && !['kal', 'imie', 'twoja', 'domysl'].includes(c.typ)) { this.czeka = null; return null; }                              // Czujka się waha: to ważniejsze niż zagadka
    if (!dotyk && !['kal', 'imie', 'twoja', 'rozmowka'].includes(c.typ) && this.#uczucie(u0, tok) && ![...(c.wybor || []), { n: c.zdanie }].some((w) => { const n = uprosc(w.n || ''); return tok.some((t) => t.length > 3 && n.includes(t.slice(0, 5))); })) { this.czeka = null; return null; }      // „boję się” w środku zagadki to nie zła odpowiedź
    if (!dotyk && this.przerwane && c.typ in WTRACALNE && (this.#opowiadaOSobie(c, tok, u) || (!this.#odpowiada(c, tok, u) && this.kolega.bezImienia(u0)) || (!nie && !this.#odpowiada(c, tok, u) && this.#wtracone(tok, !!WTRACALNE[c.typ])))) { this.czeka = null; return null; }      // „chcę siku” i „mam psa” w środku bajki to nie zły wybór
    const inne = () => { const zap = this.czeka, zab = this.#jakaZabawa(tok, u, u0) || ((tok.length > 1 || !['wybor', 'pogaduchy'].includes(c.typ)) && !(c.co === 'flagi' && /^(to )?(jest )?flaga\b/.test(u)) ? dom(this, tok, false, /\?/.test(u0)) || prosbaOMape(this, tok) : null); if (!zab) this.czeka = zap; return zab; };      // samo „globus” w zagadce i „mapa” na wyprawę to odpowiedź
    const pytanie = /\?/.test(u0) || /^(a |ale )?(czy|co|jak|kto|dlaczego|czemu|skad|gdzie|kiedy|po co|ile|jaki|jaka|jakie|lubisz|umiesz|masz|jestes)\b|^(a |ale )?(ktora (jest |teraz )*godzina|(czy )?bedzie (dzis|dzisiaj|jutro))\b/.test(u);
    if (c.typ === 'wroc') {
      if (dotyk ? dotyk.tak : tok.length <= 5 && !nie && ((TAK.test(u) && !NIE.test(u)) || DALEJ.test(u) || JUZ_JESTEM.test(tok.join(' ')) || /\b(wrac\w*|bajk\w*|bajecz\w*|zagadk\w*|zadani\w*|zabaw\w*|rysuj\w*|rysowani\w*)\b/.test(u))) return this.#wracamy(c.do);
      this.czeka = null; if (dotyk || (nie && tok.length <= 4)) { this.przerwane = null; return this.#r(this.#w('nie-wracamy', Z.NIE_WRACAMY), { zrodlo: 'grzecznosc', nastroj: 'radosc', gest: 'kiwnij', zachec: true }); }
      if (this.#pasujeDo(c.do.c, tok, u)) { this.przerwane = null; this.czeka = c.do.c; return this.#wToku(u0, tok); }
      return null;
    }
    if (c.typ === 'slowo') { this.czeka = null; if (nie || pytanie || tok.length > 3) return null; const z = znaczenie('co to znaczy ' + tok.join(' ').replace(/^(slowo|to|to jest|wyraz) /, '')); return z ? this.#madre(z) : this.#r(this.#w('brak-slowa', Z.BRAK_SLOWA), { zrodlo: 'znaczenie', nastroj: 'pogoda', gest: 'glowka' }); }
    if (c.typ === 'szkola' || c.typ === 'prawda' || c.typ === 'wyzwanie' || c.typ === 'dyktando') { const r = { szkola: szkolaWToku, prawda: prawdaWToku, wyzwanie: wyzwanieWToku, dyktando: dyktandoWToku }[c.typ](this, c, u0, dotyk), zab = !dotyk && r?.zrodlo === 'prawda' && inne(); if (zab) return zab; if (!r) this.czeka = null; return r; }
    if (c.typ === 'scenka' || c.typ === 'pogaduchy') {
      const odpowiedz = wScence(this, c, u, dotyk);
      if (odpowiedz !== undefined) return odpowiedz;
    }
    if (c.typ === 'rysuje') { const r = rysujeWToku(this, c, u0, tok, dotyk) || (!dotyk && inne()); if (!r) this.czeka = null; return r || null; }
    if (c.typ === 'lekcja') { const r = lekcjaWToku(this, c, u0, tok, dotyk) || (!dotyk && inne()); if (!r) this.czeka = null; return r || null; }
    if (c.typ === 'droga') { const r = !dotyk && (drogaWToku(this, c, u0, tok) || inne()); if (!r) this.czeka = null; return r || null; }
    if (c.typ === 'gra' && c.krok === 'opis' && !dotyk && /^(a |ale |no |ej )*(co (jedza|robi|to)|ile (?!to)|dlaczego|czemu|skad|po co|kto to|kim|jak (ma|masz|sie)|gdzie (mieszka|jest|zyje|lezy)|(a|ale) co (je|jedza|robi))\b/.test(u)) { this.czeka = null; return null; }      // pytanie o świat to nie pomysł na grę
    if (c.typ === 'gra') { const r = graWToku(this, c, u0, tok, dotyk) || (!dotyk && (inne() || (this.#wtracone(tok, true) ? null : nieznanaZmiana(this, c, tok, pytanie)))); if (!r) this.czeka = null; return r || null; }
    if (c.typ === 'atlas' || c.typ === 'gdzie') { const r = (c.co === 'dom' && !dotyk && domWToku(this, c, tok, /\?/.test(u0))) || atlasWToku(this, c, tok, dotyk); if (!r) this.czeka = null; return r; }
    if (c.typ === 'rozmowki') {
      const obok = !dotyk && ![...(c.wybor || []), { n: c.zdanie || '' }].some((w) => pasuje(w.n, u) >= .4), zab = obok && inne(); if (zab) return zab; if (obok && this.przerwane && this.#wtracone(tok)) { this.czeka = null; return null; }                           // „opowiedz bajkę” w środku rozmówki to prośba, a nie nieudane zdanie
      if (obok && znajdzDzialanie(u0)) { this.czeka = null; return null; }
      const r = rozmowkiWToku(this, c, u0, dotyk); if (!r) this.czeka = null; return r;
    }
    if (c.typ === 'kal') { const k = kalendarzWToku(this, c, u0, dotyk); if (!k) this.czeka = null; return k; }
    if (c.typ === 'domysl') {                                   // „Dobrze słyszę: „Gdzie leży Japonia?”” „Tak!” Zabawa, w której padło pytanie, trwa dalej.
      this.czeka = c.przed; const krotko = tok.length <= 3; if (dotyk ? dotyk.tak : krotko && TAK.test(u) && !NIE.test(u)) return this.odpowiedz(c.co) || this.awaryjnie(c.co);
      if (dotyk ? dotyk.nie : krotko && NIE.test(u)) { this.nieTo = c.co; return this.#r(this.#dorosle('To powiedz jeszcze raz, powolutku. Nadstawiam uszka!'), { zrodlo: 'nie-slysze', nastroj: 'pogoda', gest: 'sluchawki', zachec: true, czeka: c.przed }); }
      const bez = u0.replace(/^\s*nie[\s,.!]+/i, ''); return bez !== u0 ? this.odpowiedz(bez) : c.przed ? this.#wToku(u0, tok) : null;               // „nie, gdzie leży Laponia” to od razu nowe pytanie
    }
    if (c.typ === 'imie') {
      this.czeka = null; const nie = dotyk ? dotyk.nie : NIE.test(u); if (!nie && !(dotyk ? dotyk.tak : TAK.test(u))) return null;
      if (nie) return this.#r('Dobrze, nie zapamiętuję. Miło mi cię poznać!', { zrodlo: 'imie', nastroj: 'radosc', gest: 'kiwnij', prywatne: true });
      this.dzieci.zmien(this.dziecko.id, { imie: c.imie }); return this.#r(`Zapamiętane! Cześć, ${this.dziecko.wolacz}!`, { zrodlo: 'imie', nastroj: 'radosc', gest: 'pomachaj', prywatne: true });
    }
    if (c.typ === 'twoja') {                                     // dziecko opowiada żart albo zadaje zagadkę, a Pandziczek zgaduje i się śmieje (w domu rozmawia dalej model)
      const naNiby = NA_NIBY.test(u) && tok.length <= 7, zab = !naNiby && inne(); if (zab) return zab; this.czeka = null; const o = { zrodlo: 'twoja:' + c.co, nastroj: 'smiech', gest: 'chichot' };
      if (nieWiem(u) || /\b(zapomnial\w*|nie pamietam)\b/.test(u) || (NIE.test(u) && tok.length <= 2)) return this.#r('Nic nie szkodzi! Jak ci się przypomni, chętnie posłucham.', { ...o, nastroj: 'pogoda', gest: 'kiwnij' });
      if (!naNiby && (this.niepewne || this.maModel)) return null;
      if (!naNiby && this.#uczucie(u0, tok)) return this.#r(Z.ZART_CZY_PRAWDA, { zrodlo: 'ostroznie', nastroj: 'pogoda', gest: 'przechyl', czeka: c });      // „płacze bez oczu” to zagadka o chmurze, ale nigdy nie wiadomo
      if (c.krok === 1 && (c.co === 'zagadka' || pytanie || /^(wiesz|zgadnij)\b/.test(u))) return this.#r(this.#w('poddaje', this.#teksty('PODDAJE_SIE')), { ...o, nastroj: 'zdziwienie', gest: 'glowka', zachec: true, czeka: { ...c, krok: 2 } });
      return this.#r(this.#w('twoja-' + c.co, this.#teksty('PO_TWOIM')[c.co]), o);
    }
    if (c.typ === 'pogaduchy') {
      if (dotyk?.inne) return this.zacznij('pogaduchy');
      if (nie) { this.czeka = null; return this.#r('Jasne! To powiedz, na co masz ochotę.', { zrodlo: 'pogaduchy', gest: 'kiwnij' }); }
      const zab = inne(); if (zab) return zab;
      this.czeka = null; if (this.niepewne || pytanie || znajdzDzialanie(u0) || this.maModel) return null;                          // pytanie dziecka jest ważniejsze, a w domu rozmowę prowadzi dalej model
      if (nieWiem(u) && tok.length <= 4) { const n = this.zacznij('pogaduchy'); return { ...n, tekst: 'Nic nie szkodzi! To inaczej. ' + n.tekst }; }
      return c.krok === 1 ? this.#r(c.x.r, { zrodlo: 'pogaduchy', nastroj: 'radosc', gest: 'kiwnij', p: c.x.q2, zadanie: true, czeka: { ...c, krok: 2, wybor: c.wybor.filter(w => w.inne) } }) : this.#r(c.x.r2, { zrodlo: 'pogaduchy', nastroj: 'radosc', gest: 'kiwnij', ...this.#jeszcze('pogaduchy') });
    }
    if (c.typ === 'dalej') {
      if (dotyk ? dotyk.nie : nie) return this.#r('Dobrze! To możemy pogadać o czymś innym albo po prostu chwilę posiedzieć.', { zrodlo: 'dalej', gest: 'kiwnij' });
      if (!dotyk && tok.length > 1 && !/^(no )?opowiedz (mi )?(cos|jeszcze|dalej|wiecej)\b/.test(u)) {                             // „opowiedz bajkę” i „dlaczego niebo jest niebieskie” to nie „opowiedz dalej”
        const zab = inne(); if (zab) return zab; if (this.#nowyTemat(u0, tok, u, c)) { this.czeka = null; return null; }
      }
      if (dotyk ? dotyk.tak : nieWiem(u) || (TAK.test(u) && !NIE.test(u)) || (DALEJ.test(u) && tok.length <= 5)) return this.#dalej(c);
      if (dotyk) return this.#r('Dobrze! To możemy pogadać o czymś innym albo po prostu chwilę posiedzieć.', { zrodlo: 'dalej', gest: 'kiwnij' });
      const zab = inne(); this.czeka = zab ? this.czeka : null; if (zab) return zab;
      if (pytanie || znajdzDzialanie(u0) || najlepsze(u0, this.karty, 1)[0]?.p > 1 || tok.length > 4) return null;
      return this.#dalej(c, 'Hmmm, sprawdźmy razem! ');
    }
    if (c.typ === 'jeszcze' || c.typ === 'powtorz') {
      if (dotyk?.raz) return this.#powtorka(c);
      if (dotyk ? dotyk.nie : nie) { this.czeka = null; return this.#r(this.#w('wystarczy', ['Dobrze! Było super. Moje łapki też chętnie odpoczną.', 'Jasne! Fajnie się bawiłem. Teraz mała przerwa dla brzuszka.']), { zrodlo: c.typ, nastroj: 'radosc', gest: 'kiwnij' }); }
      if (c.typ === 'jeszcze') { if (dotyk?.tak || TAK.test(u)) return this.zacznij(c.co); this.czeka = null; return null; }
      if (dotyk?.tak || re('dalej|nastepne|nastepny|kolejne|inne|tak|chce|jeszcze jedno').test(u)) return this.zacznij('angielski');
      const s = c.x.s.split('|').some((a) => tok.some((t) => trafia(a, t)));
      if (s) { this.licz.angielski = (this.licz.angielski || 0) + 1; return this.#r(`${this.#w('pochwaly', this.#teksty('POCHWALY'))} Pięknie powiedziane: [[${c.x.en}|${c.x.f}]]!`, { zrodlo: 'angielski', nastroj: 'duma', gest: 'brawo', ...this.#slowko(c.x), p: c.x.dos ? 'Następne?' : 'Następne słówko?', zadanie: true, czeka: { typ: 'jeszcze', co: 'angielski', wybor: [{ n: c.x.dos ? 'Następne ▶️' : 'Następne słówko ▶️', tak: 1 }, { n: 'Wystarczy ✋', nie: 1 }] } }); }
      const zab = inne(); if (zab) return zab;
      if (tok.length <= 3 && !pytanie) return this.#powtorka(c, 'Super, że próbujesz! Posłuchaj jeszcze raz: ');
      this.czeka = null; return null;
    }
    if (c.typ === 'liczba') {
      const l = dotyk ? [{ wart: dotyk.liczba }] : liczbyW(tok);
      if (l.length && (dotyk || !znajdzDzialanie(u0))) return this.#ocenione(c, l[l.length - 1].wart === c.z.wynik, `${wielka(slownie(c.z.wynik))}!`, () => this.#rozwiazanie(c.z), c.z.h || (c.z.b ? 'Możesz policzyć na paluszkach albo na obrazku.' : 'Dotykaj paluszkiem każdego obrazka po kolei.'));
      if (nieWiem(u)) return this.#ocenione({ ...c, proby: c.z.h ? c.proby : c.proby || 1 }, false, '', () => this.#rozwiazanie(c.z), c.z.h || '', true);
    }
    if (c.typ === 'wybor') {
      let x = dotyk; const l = !x && c.liczba ? liczbyW(tok) : [];
      if (l.length) x = { ok: String(l[l.length - 1].wart) === c.dobra.replace(/\s/g, '') };
      if (!x && c.wzor && ocen({ w: [c.wzor] }, tok, u)) x = { ok: true };
      const wlasne = !dotyk && !!c.wybor[0]?.wz;                                                                                // zadania z programu wiedzą, po czym poznać każdą odpowiedź
      if (!x && wlasne) {
        const p = c.wybor.map((w) => (w.wz.length ? ocen({ w: w.wz }, tok, u) : 0)), naj = Math.max(...p), ktore = naj ? c.wybor.filter((_, i) => p[i] === naj) : []; if (ktore.length === 1) x = ktore[0];
        else if (ktore.length) return this.#r('Hmmm, słyszę dwie odpowiedzi naraz. Powiedz jedną albo jej dotknij!', { zrodlo: c.co, nastroj: 'smiech', gest: 'sluchawki', obrazek: c.obrazek, ekran: c.ekran, zadanie: true, czeka: c });
      }
      if (!x && !NIE.test(u) && !c.kolejnosc && !wlasne && !(tok.length > 2 && PYTA_W_GRZE.test(u))) x = c.wybor.find((w) => { const n = uprosc(w.n).split(' ').filter((s) => s.length > 2); return n.length && n.some((s) => tok.some((t) => t.slice(0, 4) === s.slice(0, 4))); });
      if (!x) { const k = /\bpierwsz/.test(u) ? 0 : /\bdrug/.test(u) ? 1 : /\b(trzeci|ostatni)/.test(u) ? c.wybor.length - 1 : -1; x = c.wybor[k]; }
      if (!x && c.kolejnosc && !pytanie && !NIE.test(u) && !nieWiem(u) && tok.length <= 3) return this.#r(`Na głos ${c.wybor.length > 2 ? 'wszystkie' : 'obie'} brzmią tak samo! Powiedz: pierwsza${c.wybor.length > 2 ? ', druga albo trzecia' : ' albo druga'}. Możesz też dotknąć.`, { zrodlo: c.co, nastroj: 'smiech', gest: 'chichot', obrazek: c.obrazek, zadanie: true, czeka: c });
      if (!x && !wlasne && !pytanie && !NIE.test(u) && !nieWiem(u) && tok.length <= 2 && !inne()) x = { ok: false };       // zwykły, zły strzał
      if (x) return this.#ocenione(c, !!x.ok, c.po, () => zOdpowiedzia(c), c.podpowiedz || '');
      if (nieWiem(u)) return this.#ocenione({ ...c, proby: c.podpowiedz ? c.proby : 1 }, false, '', () => zOdpowiedzia(c), c.podpowiedz || '', true);
    }
    if (c.typ === 'bajka') {
      const b = Z.BAJKI.find((x) => x.id === c.b);
      const x = dotyk || c.wybor.find((w) => ocen({ w: [w.w] }, tok, u)) || (/\b(pierwsz\w*)\b/.test(u) ? c.wybor[0] : /\b(drug\w*)\b/.test(u) ? c.wybor[1] : nieWiem(u) ? c.wybor[this.#L(0, c.wybor.length - 1)] : null);
      if (x) return this.#scena(b, x.d);
      if (/^(?:(?:nie|ja|to|a|chce|wole|prosze|opowiedz|daj) )*(?:ta|te|to|tej|tego|taka|takiej|inna|inne|innej)(?: (?:bajk\w*|prosze))*$/.test(tok.join(' '))) { this.czeka = null; const r = this.zacznij('bajka'); return { ...r, tekst: `Jasne, to inna! ${r.tekst}` }; }      // „nie taką”, „inną”
      const chce = /^(?:nie|to nie) (?:o )?(?!(?:lubie|chce|umiem|moge|mam|ma|wiem|jestem|jest|bylo|byl|byla|podoba|rozumiem|slysze|slychac|wolno|bede|boj|boje|dziala|znam|pamietam|placz|martw|krzycz)\b)\w+ (?:tylko |ale )?(?:o )?(\w{3,})$/.exec(tok.join(' '))?.[1]; if (chce && !/^(taka|taki|tej|tego|teraz|chce|lubie|ciebie|cie|mnie|nic|juz|sie|tam|tak|jest|bylo)$/.test(chce)) { this.czeka = null; return this.odpowiedz(`Opowiedz bajkę o ${chce}`) || this.awaryjnie(`Opowiedz bajkę o ${chce}`); }      // „nie kotka, koparkę”
    }
    if (c.typ === 'odcinki') { const n = uprosc(dotyk?.n || u0), o = najlepsze(n, ODCINKI, 1)[0]; if (o) return this.#karta(o.k, false); if (nieWiem(u)) return this.#karta(ODCINKI[this.#L(0, ODCINKI.length - 1)], false, 'odcinek:', 'To ja wybiorę! '); }
    if (c.historia) { this.czeka = null; if (!pytanie && tok.length <= 5 && (nie || nieWiem(u) || /^(?:juz |to |i |no )*(?:nic|koniec|wszystko|nie pamietam)(?: juz| wiecej)?$/.test(tok.join(' ')))) return koniecHistoryjki(this, (n, l) => this.#w(n, l)); if (!pytanie && c.zPytaniem && tok.length <= 2 && TAK.test(u)) return dalejHistoryjka(this, (n, l) => this.#w(n, l)); this.poHistoryjce = true; return null; }      // „A co było dalej?” „Kot spadł na podłogę!”: następne zdanie to następna historyjka
    if (c.typ === 'rozmowka') { this.czeka = null; if (!pytanie && !NIE.test(u) && (c.r || !TAK.test(u)) && tok.length <= (c.r ? 14 : 3)) this.echo = c; return null; }
    if (nie && !(c.typ === 'propozycje' && nieWiem(u))) { this.czeka = null; this.przerwane = null; return this.#r(c.typ === 'propozycje' ? 'Dobrze, nie ma sprawy! Możemy po prostu chwilę odpocząć.' : 'Dobrze, kończymy tę zabawę. Fajnie było!', { zrodlo: c.typ, nastroj: 'radosc', gest: 'kiwnij' }); }
    const zab = inne(); if (zab) return zab;
    if (c.typ === 'propozycje' && nieWiem(u) && tok.length <= 4 && !dotyk) return this.wybierz(this.#L(0, c.wybor.length - 1));                                    // „nie wiem”: wybieramy za dziecko
    if (c.typ === 'propozycje' && tok.length <= 3) { const o = pokaz(this, 'pokaż ' + u0, true) || atlas(this, ['pokaz', ...tok]); if (o) return o; }      // „Co wybierasz?” „Flagi!”
    if (pytanie || znajdzDzialanie(u0) || najlepsze(u0, [...this.karty, ...O_MNIE], 1)[0]?.p > 1 || tok.length > 5) { this.czeka = null; return null; }
    if (c.pudlo) {                                                 // drugi raz z rzędu coś innego: bajka idzie dalej sama, a w zadaniu dziecko woli teraz pogadać
      if (c.typ === 'bajka') return this.#scena(Z.BAJKI.find((x) => x.id === c.b), c.wybor[this.#L(0, c.wybor.length - 1)].d, 'To teraz ja wybieram! ');
      this.czeka = null; return null;
    }
    const drogi = c.typ === 'bajka' && this.wiek <= 6 ? c.wybor.map((w) => w.n.replace(/[^\p{L}, -]/gu, '').trim()).map((n) => n[0].toLocaleLowerCase('pl') + n.slice(1)) : [];                                       // kto jeszcze nie czyta, musi drogi usłyszeć
    return this.#r(c.typ === 'bajka' ? `${tok.length > 1 ? this.#w('inna-droga', Z.INNA_DROGA) : 'Hmmm, wybierz proszę jedną z dróg na ekranie albo powiedz ją na głos!'}${drogi.length ? ` Do wyboru: ${drogi.join(' albo ')}.` : ''}` : 'Hmmm, nie jestem pewien, czy dobrze usłyszałem. Powiedz jeszcze raz albo dotknij obrazka!', { zrodlo: c.typ, nastroj: 'zdziwienie', gest: 'sluchawki', obrazek: c.obrazek, ekran: c.ekran || c.z?.ekran, zadanie: true, czeka: { ...c, pudlo: true } });
  }

  #dalej(c, przed = '') {
    this.czeka = null;
    if (c.d[0] === '@') return this.zacznij(c.d.slice(1));
    return this.#r(przed + c.d, { zrodlo: (c.skad ?? 'karta:') + c.temat, nastroj: c.n || 'radosc', gest: 'kiwnij', obrazek: c.o });
  }
  #powtorka(c, przed = 'Posłuchaj: ') { return this.#r(`${przed}[[${c.x.en}|${c.x.f}]].`, { zrodlo: 'angielski', nastroj: 'radosc', gest: 'kiwnij', ...this.#slowko(c.x), zadanie: true, czeka: c }); }

  #ocenione(c, dobrze, po, rozwiazanie, podpowiedz, bezOceny = false) {
    if (dobrze || c.proby >= 1) this.#postep(c, dobrze);
    if (c.co === 'uczucia' && (dobrze || c.proby >= 1)) return poMince(this, c, dobrze);
    const ekran = c.ekran || c.z?.ekran, koniec = c.ekranPo || ekran;
    if (dobrze) return this.#r(`${this.#w('pochwaly', this.#teksty('POCHWALY'))} ${po}`, { zrodlo: c.co, nastroj: 'duma', gest: 'brawo', obrazek: c.obrazek, ekran: koniec, tlum: c.tlumPo, dobrze: true, ...(c.p && this.wolnoPytac() ? { p: c.p, czeka: { typ: 'rozmowka', temat: c.co, zPytaniem: 1 } } : this.#jeszcze(c.co)) });
    if (c.proby >= 1) return this.#r(`${bezOceny ? 'Już mówię!' : c.kolejnosc ? this.#w('pulapka', ['Oj, to pułapka!', 'Ta wersja jest z błędem.', 'Tu łatwo się pomylić!']) : c.powaznie ? 'Zapamiętajmy to razem.' : 'To było trudniejsze!'} ${rozwiazanie()}`, { zrodlo: c.co, nastroj: 'pogoda', gest: 'kiwnij', obrazek: c.obrazek, ekran: koniec, tlum: c.tlumPo, dobrze: false, ...this.#jeszcze(c.co) });
    return this.#r(`${bezOceny ? 'Podpowiem ci!' : c.powaznie ? this.#w('namysl', ['Hmmm, zatrzymajmy się na chwilę.', 'Poczekaj, pomyślmy jeszcze raz.', 'Zastanówmy się razem.']) : this.#w('prawie', this.#teksty('PRAWIE'))} ${podpowiedz}`, { zrodlo: c.co, nastroj: 'pogoda', gest: 'glowka', obrazek: c.obrazek, ekran, tlum: c.tlum, zadanie: true, dobrze: false, czeka: { ...c, proby: c.proby + 1 } });
  }

  // ------------------------------------------------------------------ gdy nie ma modelu albo model zawiódł

  awaryjnie(tekst = '') { return this.#zPowrotem(podepnij(this, this.#awaryjnie(tekst), tekst), tekst); }
  #awaryjnie(tekst) {
    tekst = prosto(tekst);
    const u = uprosc(tekst), tok = u.split(' ').filter(Boolean);
    const zd = tok.join(' '), zly = this.#przykre(zd), pociecha = () => { this.echo = null; this.byloPowazne = Math.max(this.byloPowazne, 2); return this.#w('przykre-' + zly.id, this.grupa === 'duze' ? zly.d : zly.t); };
    if (this.niepewne) { this.niepewne = false; const p = !this.de && czyZle(this, { przed: this.przedZle, pociecha: zly && pociecha }); if (p) return p; if (!zly) return this.#r(this.#w('ostroznie', Z.OSTROZNIE), { zrodlo: 'ostroznie', nastroj: 'pogoda', gest: 'przechyl' }); }
    const j = jezykTekstu(tekst, this.de ? 'de' : null); if (j) { const x = trocheObcego(this, j); this.echo = null; return { ...this.#propozycje(x.t, 'awaryjna', PO_POLSKU), tlum: x.tlum }; }
    if (zly) return this.#r(pociecha(), { zrodlo: 'przykre:' + zly.id, nastroj: 'troska', gest: 'przechyl' });
    const brak = tlumaczenie(tekst)?.nieznane; if (brak) return this.#r(brak === 'inny' ? INNY_JEZYK : this.#w('nie-mam', this.grupa === 'duze' ? NIE_MAM_DUZE : NIE_MAM), { zrodlo: 'slowniczek', nastroj: 'pogoda', gest: 'glowka', p: 'Nauczyć cię jakiegoś angielskiego słówka?', czeka: { typ: 'jeszcze', co: 'angielski', zPytaniem: 1, wybor: [{ n: 'Tak ▶️', tak: 1 }, { n: 'Nie teraz ✋', nie: 1 }] } });
    const wat = !(tok.length > 2 && nazwyW(tok).length) && wWatku(this, { ...this.#doWatku(tekst, zd), ogolnie: true }); if (wat) { this.echo = null; return wat; }
    if (/^watek:/.test(this.echo?.temat) && !this.#nicZlego(tekst, zd)) this.echo = null;                    // „trochę się bałem” to nie pora na „Hihihi, dobre!”
    if (this.echo && /\b(nic|nikt|nikim|nigdy|nigdzie|zle|slabo|srednio|nudno|kiepsko|beznadziejnie)\b/.test(zd)) this.echo = null;
    else if (this.echo) { const c = this.echo, gdzies = atlasZagadnij(this, tok, false); this.echo = null; if (gdzies) return gdzies; return this.#r(c.r ? this.#w('echo-' + c.temat, c.r) : this.grupa === 'duze' ? this.#w('echo', ['O, dobry wybór!', 'Brzmi ciekawie! Też bym się skusił.', 'Fajnie! Lubię się dowiadywać takich rzeczy.']) : this.#w('echo', ['Ooo, świetny wybór! Aż mi się uszka uśmiechnęły.', 'Brzmi wspaniale! Też tak lubię.', 'Ale fajnie! Lubię się dowiadywać, co lubisz.']), { zrodlo: 'echo', nastroj: 'radosc', gest: 'kiwnij' }); }
    if (/\b(bajk\w*|bajecz\w*|histori\w*) o /.test(u) && !bezProsby(u, tekst)) { const r = this.zacznij('bajka'); return { ...r, tekst: 'Takiej bajki jeszcze nie znam, ale mam inną! ' + r.tekst }; }
    const now = !this.#obrazkowa(tekst) && zacznijWatek(this, zd, this.#doWatku(tekst, zd).jasne); if (now) return now;
    const ro = !this.#obrazkowa(tekst) && this.#rozumek(tekst, u, tok, .5, true); if (ro) return ro;                                    // zanim powiemy „nie łapię”, zgadujemy z Rozumkiem
    if (/\b(bajk|bajecz|histori)/.test(u) && !PRZEDMIOT_HISTORIA.test(u) && !bezProsby(u, tekst)) { const r = this.zacznij('bajka'); return { ...r, tekst: 'Takiej bajki jeszcze nie znam, ale mam inną! ' + r.tekst }; }
    const tak = tok.length <= 2 && (TAK.test(u) || NIE.test(u)); if (tok.length <= 4 && nieWiem(u)) return this.#propozycje(this.#w('nie-szkodzi', Z.NIE_SZKODZI));
    const pyta = /\?/.test(tekst) || /^(a |ale )?(?!wiesz co \w+(em|am|ismy|ysmy)\b)(czy|co|jak|jaki|jaka|jakie|kto|kogo|czyj\w*|dlaczego|czemu|skad|gdzie|kiedy|ile|ilu|po co|o czym|czym|z czego|umiesz|mozesz|lubisz|znasz|wiesz|masz)\b/.test(u) || /\b(opowiedz|powiedz|wytlumacz|naucz|pokaz|wlacz|zrob|daj)\b/.test(u);
    const reakcja = (szybko) => { const x = !pyta && this.#teksty('ROZMOWKI').find((y) => (!szybko || y[3]) && y[0].test(zd)); return x && this.#r(this.#w('rozm-' + x[1], x[2]), { zrodlo: 'slucham', nastroj: 'radosc', gest: 'kiwnij', obrazek: obrazkiDo(tekst) }); };
    const od = reakcja(true); if (od) return od;                                    // „ulepiliśmy bałwana” zasługuje na brawa, a nie na wykład o śniegu
    const rek = nieznanyRekord(tok) && atlasZagadnij(this, tok, true); if (rek) return rek;
    const [k] = najlepsze(tekst, [...this.karty, ...ODCINKI], 1);
    const wz = pyta && !this.de && !(k && k.c >= .34 && wprost(k.k.id, tok)) && wzmianka(tekst); if (wz) return this.#madre({ ...wz, t: this.#w('nie-do-konca', this.#teksty('NIE_DO_KONCA')) + ' ' + wz.t });        // „jak działa flet”: znamy słowo, choć nie odpowiemy wprost
    if (k && k.c >= .34) return pyta && !wprost(k.k.id, tok) ? this.#obokPytania(k.k) : this.#karta(k.k, pyta);
    const naMapie = atlasZagadnij(this, tok, pyta); if (naMapie) return naMapie;
    if (/^(a |czy )*(ty )?lubisz /.test(u)) return this.#r('Lubię mnóstwo rzeczy, ale najbardziej bambus, pierożki i wesołe rozmowy!', { zrodlo: 'slucham', nastroj: 'radosc', gest: 'kiwnij', p: 'A ty to lubisz?', czeka: { typ: 'rozmowka', temat: 'lubisz', zPytaniem: 1 } });
    if (/^(a |czy )*(ty )?(umiesz|potrafisz) /.test(u)) return this.#r(this.grupa === 'duze' ? 'Tego jeszcze nie umiem, ale mam łamigłówki, szyfry i misje w Szkole AI!' : 'Tego jeszcze nie umiem, ale umiem opowiadać bajeczki, liczyć i zadawać zagadki!', { zrodlo: 'slucham', nastroj: 'pogoda', gest: 'glowka' });
    const re = reakcja(false); if (re) return re;
    const hist = !pyta && historyjka(this, tekst, (n, l) => this.#w(n, l)); if (hist) return hist;                                    // „Kot babci wskoczył na choinkę!”
    // Nic konkretnego nie umiemy powiedzieć: w aplikacji z AI w telefonie odezwie się model (rozum-telefon.js). Słowa dziecka zobaczy wtedy dorosły obok, dlatego wszystko, co brzmi choć trochę niepokojąco, tu zostaje.
    const lekkie = this.#nicZlego(tekst, zd), ogolna = !tak && (pyta ? niepokoj(tekst) < 2 : lekkie) ? { ogolna: true } : {};
    if (this.przerwane && !pyta && lekkie) return this.#r(this.#w('wtracenie', Z.WTRACENIE), { zrodlo: 'slucham', nastroj: 'radosc', gest: 'kiwnij' });
    if (!pyta && !tak && lekkie && this.nieznane?.nr === this.nrZdania - 1) { const k = this.kolega.wroc('nielapie'); if (k) { this.nieznane = null; return k; } }      // drugie niezrozumiałe zdanie z rzędu
    if (!pyta && !tak && (tok.length > 1 || this.poHistoryjce)) return this.#r(this.#sluchamDalej(niepokoj(tekst), zd), { ...ogolna, zrodlo: 'slucham', nastroj: 'pogoda', gest: 'kiwnij' });
    if (this.przerwane && !tak && !this.maModel) return this.#nieZdradza();
    const mapa = (x) => (x.co.startsWith('gdzie:') ? { ...x, z: x.z.replace(/^Gdzie jest /, 'Gdzie leży ').replace(/^Gdzie są /, 'Gdzie leżą ') } : x);
    const obok = pyta && !tak && !this.de ? doWyboru(tekst).map(mapa).filter((x) => uprosc(x.z) !== u && (!x.co.startsWith('karta:') || this.karty.some((k) => 'karta:' + k.id === x.co))) : [];   // znamy coś podobnego: niech dziecko wybierze, zamiast usłyszeć samo „nie wiem” (ale nigdy to samo pytanie jeszcze raz)
    if (obok.length) return { ...ogolna, ...this.#propozycje(this.#w('chodzi-o', ['Hmmm, nie wiem, czy dobrze rozumiem. Chodzi ci o któreś z tych pytań?', 'Dobre pytanie! Czy chodzi ci o coś takiego?', 'Na to jeszcze nie umiem odpowiedzieć. Może zaciekawi cię coś podobnego?']), 'blisko', [...obok.map((x) => ({ n: x.z, pyt: 1 })), { n: 'Coś innego ✋', nie: 1 }]) };
    const t = tak ? 'Dobrze! O czym teraz pogadamy?' : this.#dorosle(this.#w('zastepcze', ZASTEPCZE));
    return { ...ogolna, ...this.#propozycje(t, 'awaryjna', this.de ? null : [this.#w('przyklady', Z.PRZYKLADY), this.#w('przyklady', Z.PRZYKLADY)].map((n) => ({ n, pyt: 1 })).concat({ n: this.#w('zamiast-tego', this.grupa === 'duze' ? ['Łamigłówka 🧠', 'Pogadajmy 💬', 'Szkoła AI 🤖'] : ['Zagadka ❓', 'Bajeczka 📖', 'Żart 😄']) })) };
  }
  /** „Jak ma na imię ten kotek?”: bajka o tym nie mówi, więc dziecko może to wymyślić. */
  #nieZdradza() { return this.przerwane.c.typ === 'bajka' ? this.#r(this.#w('nie-zdradza', Z.BAJKA_NIE_ZDRADZA), { zrodlo: 'slucham', nastroj: 'smiech', gest: 'glowka' }) : this.#r(this.#w('obok-nie-wiem', Z.OBOK_NIE_WIEM), { zrodlo: 'slucham', nastroj: 'pogoda', gest: 'glowka' }); }
  /**
   * Zdanie, którego Pandziczek nie zna. Zwykle słucha dalej („I co było dalej?”), a co trzecie takie zdanie z rzędu przyznaje, że nie rozumie.
   * Gdy w zdaniu jest jakaś troska, przypomina też o dorosłym, ale nie częściej niż co cztery wypowiedzi: powtarzane bez przerwy brzmi jak zbywanie.
   */
  #sluchamDalej(n, zd) {
    if (zwyklaSprawa(zd.split(' '))) n = 0;
    const troska = n > 1 || TROSKI.test(zd), zrzedu = this.nieznane?.nr === this.nrZdania - 1 ? this.nieznane.ile + 1 : 1; this.nieznane = { nr: this.nrZdania, ile: zrzedu };
    if (troska && this.nrZdania - (this.odeslane ?? -9) >= 4) { this.odeslane = this.nrZdania; return n > 1 ? this.#w('ostroznie', Z.OSTROZNIE) : this.#w('slucham', this.#teksty('SLUCHAM')); }
    return troska ? this.#w('opowiedz', Z.OPOWIEDZ) : zrzedu % 3 ? this.#w('mow-dalej', this.#teksty('MOW_DALEJ')) : this.#w('nie-lapie', this.#teksty('NIE_LAPIE'));
  }
  proponuj(t) { return this.#propozycje(t); }
  /** „Koleżanka mnie przezywa”: na to jest karta, która wskazuje dorosłego, więc rozmówka ustępuje. */
  #troskliwa(tekst) { const [ka] = najlepsze(tekst, this.karty, 1); return !!ka && ka.p > 1 && ka.c >= .34 && !!(ka.k.doDoroslego || ka.k.n === 'troska' || ka.k.uczucia); }
  /** Co wątek musi wiedzieć o zdaniu, zanim się nim ucieszy (watki.js). */
  #doWatku(tekst, zd) { const spokojne = !cicho(tekst) && !this.kolega.strata(tekst) && !this.#przykre(zd) && niepokoj(tekst) < 2 && !this.#troskliwa(tekst); const lekkie = spokojne && !TROSKI.test(zd) && this.#nicZlego(tekst, zd), jasne = lekkie || (spokojne && !TROSKI.test(zd) && this.#nicZlego(tekst, zd, 2) && (rozumek(tekst)?.powazne ?? 1) <= .1); return { tekst, zd, spokojne, lekkie, jasne }; }
  #propozycje(t, zrodlo = 'propozycje', co = null) { return this.#r(t, { zrodlo, nastroj: zrodlo === 'awaryjna' ? 'pogoda' : 'radosc', gest: 'glowka', zadanie: true, czeka: { typ: 'propozycje', wybor: (co || (this.de ? PO_POLSKU : this.grupa === 'duze' ? ['Pogadajmy 💬', 'Łamigłówka 🧠', 'Szkoła AI 🤖'] : ['Ciekawostka 🌍', 'Zagadka ❓', 'Bajeczka 📖'])).map((n) => (n.n ? n : { n })) } }); }

  /** Serwer (albo tablet) mówi, co naprawdę zostało powiedziane: dzięki temu działa „powtórz”. */
  powiedziane(odp) { if (odp) this.ostatnie = odp.zrodlo === 'powtorka' && this.ostatnie ? { odp: this.ostatnie.odp, czeka: this.czeka } : { odp: { ...odp }, czeka: this.czeka }; }
  #powtorz() {
    const o = this.ostatnie; if (!o) return this.#r('Jeszcze nic nie zdążyłem powiedzieć! Hihihi! Zapytaj mnie o coś.', { zrodlo: 'powtorka', nastroj: 'smiech', zachec: true });
    this.czeka = o.czeka; return { ...o.odp, zrodlo: 'powtorka', koniec: undefined };
  }

  /** Krótki opis tego, co się dzieje, dla modelu. */
  opis() { const c = this.czeka; return c ? { typ: c.typ, temat: c.temat || c.co || null } : null; }
  dozwolPytanie(tekst) { return politykaPytan(tekst, this.wolnoPytac()); }
}
export { zdania };
