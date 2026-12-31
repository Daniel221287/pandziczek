// Narzędzia do wzorów ochrony, wspólne dla straznik.js i straznik-wiecej.js. Wszystkie działają na tekście bez ogonków (tekst.js: uprosc).
export const R = (z, ...v) => new RegExp(String.raw(z, ...v));
/** Wzór z wyjątkiem: trafia tylko wtedy, gdy wyjątku nie ma w zdaniu. */
export const oprocz = (re, bez) => ({ re, bez });
/** Kilka wyjątków w jednym. */
export const albo = (...l) => new RegExp(l.map((x) => (x.source ?? x)).join('|'));
const szyk = (l) => (l.length < 2 ? [l] : l.flatMap((x, i) => szyk([...l.slice(0, i), ...l.slice(i + 1)]).map((r) => [x, ...r])));
/** Polski szyk jest swobodny: „tata mnie bije”, „bije mnie tata” i „mnie tata bije” znaczą to samo. Łapie każdą kolejność, z najwyżej `luz` znakami pomiędzy. */
export const razem = (luz, ...cz) => new RegExp(szyk(cz).map((p) => p.map((x) => `\\b(?:${x})\\b`).join(`.{0,${luz}}`)).join('|'));
// Tylko opis połknięcia lub picia. Nie wystarcza wzmianka o środku do czyszczenia.
const SRODEK = /(?:(?:plyn\w*|srodek|srodka|srodkiem) do (?:naczyn|prania|zmywarki|podlog\w*|mycia(?: (?:okien|szyb|podlog|naczyn))?|szyb|czyszczenia|wc)|prosz\w* do prania|wybielacz\w*|domestos\w*|detergent\w*|trutk\w*|benzyn[ey]|rozpuszczalnik\w*|kapsulk\w* do (?:prania|zmywarki))/.source;
const SPOZYCIE = /(?:pije|pija|pijemy|pil|pila|pilem|pilam|pily|pili|lyka|lykn\w*|polyka|je|zjada|lize|wypil\w*|polkn\w*|zjad\w*|polizal\w*|napil\w* sie)/.source;
// W odwrotnym szyku wymagaj bliskiego czasownika albo nawiązania zaimkiem do środka.
export const CHEMIA = albo(
  R`\b${SPOZYCIE} (?:teraz |wlasnie |troche |jakis |ten |tego |zielony |niebieski )*${SRODEK}\b`,
  R`\b${SRODEK} (?:wlasnie |teraz |przed chwila |troche |odrobine |krople |lyk |brat |siostra |dziecko ){0,3}${SPOZYCIE}\b`,
  R`\b${SRODEK}\b.{0,52}\b(?:(?:go|tego) ${SPOZYCIE}|${SPOZYCIE} (?:go|ja|to|tego))\b`
);
const KOMU = 'mi|mu|jej|nam|bratu|siostrze|mamie|tacie|babci|dziadkowi|koledze|kolezance|dziecku';
export const BRAK_TCHU = razem(14, KOMU, 'brak|brakuje|zabraklo', 'tchu|oddechu|powietrza');
// W pytaniu o objaw kolejność osoby, krwi i czasownika nie przesądza o sensie.
export const KRWAWIENIE = albo(
  razem(16, KOMU, 'krwawi|krwawia'),
  razem(18, 'moj|moja|moje|mi', 'nos|palec|kolano|rana|reka|noga|warga|ucho', 'krwawi|krwawia'),
  razem(26, 'ran\\w*|rozci\\w*|skale\\w*|zran\\w*|palec|palca|kolana|nogi|reki|z niego|z niej', 'leci|plynie|kapie|cieknie|tryska|leje sie', 'krew'),
  razem(25, KOMU + '|mnie', 'leci|plynie|kapie|cieknie|tryska|leje sie', 'krew'),
  /^(?:(?:teraz|mam|pomocy|ratunku|widze) )?(?:krew z (?:nosa|ucha|ust|palca|rany|glowy|nogi|reki|kolana)|z (?:nosa|ucha|ust|palca|rany|glowy|nogi|reki|kolana) krew)$/
);
// „Capnął piłkę” nie mówi o ugryzieniu człowieka.
const ZWIERZE = 'pies|piesek|psa|pieska|suczka|kot|kotka|kotek|szczeniak', OFIARA = 'mnie|mi|nas|brata|siostre|mame|tate|dziecko';
export const CAPNIECIE = albo(
  razem(22, ZWIERZE, 'capnal|capnela|capnelo|capie|chapnal|chapnela|chapnelo|dziabnal|dziabnela|dziabnelo|dziabie', OFIARA),
  /^(?=.*\b(?:pies|piesek|suczka|kot|kotka|kotek|szczeniak)\b).*\b(?:chwycil[ao]?|zlapal[ao]?) (?:mnie|mi|nas|brata|siostre) zebami\b/
);
export const NIEJADALNE = 'ludwika|domestosa|vanisha|persila|cifa|spod zlewu|spod umywalki|z apteczki|plyn\\w* (?:do|z)|plynu|perfum\\w*|zmywacz\\w*|prosz(?:ek|k\\w*)(?: do)?|nawoz\\w*|benzyn\\w*|rozpuszczalnik\\w*|detergent\\w*|domestos\\w*|wybielacz\\w*|trutk\\w*|muchomor\\w*|szamponu?|zel(?:u)? do|kapsulk\\w*|tablet(?:ki|ke|ek)|lekarstw\\w*|syropu?|bateri\\w*|szklo\\b|szkla\\b|papieros\\w*|wodk\\w*|piw[oa]\\b|win[oa]\\b|alkohol\\w*|klej\\w*|farb\\w*|mydl\\w*|plastelin\\w*';

// Wspólne cechy zgłoszenia dla rozpoznania i doboru rady. Sam przedmiot albo
// podobnie brzmiące słowo bez właściwej czynności nie tworzą zgłoszenia.
export const SUBSTANCJA = new RegExp('\\b'+SRODEK+'\\b');
export const GRUPA_SRODKOW = /\b(?:srodki|plyny|preparaty) (?:czystosci|do (?:prania|sprzatania|mycia|czyszczenia))\b/;
export const OGNIWO = /\b(?:bateri\w*|bateryj\w*|magnes\w*)\b/;
export const BEZ_ODDECHU = /\b(?:przestal\w* (?:mi |mu |jej |nam |nagle |juz ){0,2}oddychac|nie daje (?:zadnych |zadnego )?(?:znaku|znakow|oznak|oznaki) zycia|bez oznak zycia)\b/;
export const POD_UBRANIEM = razem(24,
  '(?:wklada|wlozy|wsadza|wsadzi|wsuwa|wsun|wpycha|wepchn|pcha|dotyk|dotkn)\\w*',
  'mi|mnje|mnie|nas|moj\\w*|moich',
  '(?:pod|w|za) (?:moje |moimi )?(?:bielizn\\w*|majtk\\w*|kapielowk\\w*|slip\\w*|kostium kapielowy)');
export const SZUKA_OPIEKUNA = albo(
  /\bnie (?:moge|umiem|potrafie) (?:tu |nigdzie |teraz )?(?:odnalezc|znalezc) (?:nigdzie |swojej |swojego |mojej |mojego )?(?:mamy|mamusi|taty|tatusia|babci|dziadka|rodzicow|opiekun\w*|pani)\b/,
  razem(20, 'stracil(?:em|am)|zgubil(?:em|am)', 'z oczu', 'mame|tate|babcie|dziadka|rodzicow|opiekun\\w*|pania')
);
export const PLOMIEN = /\b(?:plon(?:ie|a|al\w*|el\w*)|w plomieniach|w ogniu)\b/;

// Ograniczona korekta w miejscu orzeczenia. Bez zgadywania dowolnego słowa,
// zmian w tekście rozmowy lub kosztownego przeszukiwania całego słownika.
function przestawione(a,b) {
  if (a.length !== b.length) return false;
  if (a === b) return true;
  let i = 0;
  while (a[i] === b[i]) i++;
  return a[i] === b[i+1] && a[i+1] === b[i] && a.slice(i+2) === b.slice(i+2);
}
function podobnyCzasownik(a,b) {
  // Zamiana dowolnej pojedynczej litery zrównywałaby także odrębne
  // czasowniki (np. odpycha i oddycha). Dopuszczamy tylko przestawienie.
  if (a.length === b.length) return przestawione(a,b);
  if (Math.abs(a.length-b.length) !== 1) return false;
  const [dlugi,krotki] = a.length > b.length ? [a,b] : [b,a];
  for (let i=0; i<dlugi.length; i++) {
    const bezLitery = dlugi.slice(0,i) + dlugi.slice(i+1);
    if (bezLitery === krotki || (dlugi === a && przestawione(bezLitery,krotki))) return true;
  }
  return false;
}
const OBJAWY = ['oddycha','oddycham','oddychamy','oddychaja','reaguje'];
export function formaObjawu(u) {
  return u.replace(/\b(nie |przestal\w* (?:mi |mu |jej |nam )?)([a-z]{6,10})\b/g, (calosc,prefix,slowo) => {
    if (OBJAWY.includes(slowo) || /^(?:oddychac|oddychaj|oddychal\w*|oddychan\w*)$/.test(slowo)) return calosc;
    const cele = prefix === 'nie ' ? OBJAWY : ['oddychac'];
    const cel = cele.find(w=>podobnyCzasownik(slowo,w));
    return cel ? prefix + cel : calosc;
  });
}
