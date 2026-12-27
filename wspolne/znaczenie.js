// „Co znaczy oszczędny?”, „nie wiem, co to kompromis”, „co to znaczy mieć muchy w nosie?”, a z lekcji: „co to jest epitet?”, „wytłumacz mi ułamek dziesiętny”.
// Odpowiadamy tylko słowami z tresci/znaczenia.js i tresci/pojecia.js, nic nie zgadujemy. Samo „przysłówek” to nie pytanie: może być odpowiedzią w ćwiczeniu, więc idzie dalej.
import { POJECIA } from '../tresci/pojecia.js';
import { POWIEDZONKA, SLOWA } from '../tresci/znaczenia.js';
import { slownie, uprosc } from './tekst.js';
import { brak, brzmienie, zamiana } from './uslyszane.js';

// Kolumny dzieli kreska ze spacją przed sobą, więc „[[1/2|~jedna druga]]” w środku wyjaśnienia niczego nie psuje.
const czytaj = (s, powiedzonko) => s.trim().split('\n').map((l) => { const [slowo, formy, t, o, od, temat] = l.split(/\s\|(?:\s|$)/).map((x) => x.trim()); return { id: uprosc(slowo).replace(/ /g, '-'), slowo, formy: formy.split(',').map((x) => x.trim()), t, o, od: +od, powiedzonko, ...(temat ? { temat } : {}) }; });
export const ZNACZENIA = [...czytaj(SLOWA, false), ...czytaj(POWIEDZONKA, true)];

const WSTEP = '(?:(?:a|ej|hej|no|pandziczku|prosze|powiedz|powiesz|wyjasnij|wytlumacz|wytlumaczysz|mi|nam|wiesz|czy|nie wiem|nie rozumiem|chce wiedziec) )*';
const CO = [new RegExp(`^${WSTEP}(?:co|jak) (?:to )?(?:znaczy|oznacza|znacza)(?: to)? (.+)$`), new RegExp(`^${WSTEP}(?:co|kto) to (?:jest |sa |za (?:slowo )?)?(.+)$`), new RegExp(`^${WSTEP}(?:czym|kim) (?:jest|sa) (.+)$`), new RegExp(`^${WSTEP}(?:slowo |slowa )(.+)$`), new RegExp(`^${WSTEP}(.+?) (?:to )?co to (?:znaczy|jest|oznacza)(?: takiego)?$`)];
const LISCIE = /^(?:(?:to|jak|ze|gdy|kiedy|slowo|wyraz|powiedzenie|powiedzonko|przyslowie|takie|taki|taka|ktos|osoba|czlowiek|jest|byc|bycie|ma|sie|cos|ten|ta) )+/;

/** Znaczenie słowa albo powiedzonka, o które ktoś pyta. null: to nie takie pytanie albo nie mamy tego słowa. */
export function znaczenie(tekst) {
  const szkolne = pojecie(tekst); if (szkolne) return szkolne;
  const u = uprosc(tekst).replace(/ (pandziczku|prosze|po polsku|tak naprawde|dokladnie)$/, ''), q = u.replace(PO, '').replace(PRZED, '');
  for (const x of u === q ? [u] : [u, q]) for (const r of CO) { const m = r.exec(x), z = m && slowoAlboPowiedzonko(m[1]); if (z) return z; }
  for (const { typ, r } of PYTA) { const m = typ === 'slowo' && r.exec(q), z = m && jednoSlowo(m[1].replace(LUZNE, '')); if (z) return z; }        // „wytłumacz mi kompromis”
  return null;
}
function slowoAlboPowiedzonko(cale) {
  const p = ZNACZENIA.find((z) => z.powiedzonko && z.formy.some((f) => cale.includes(f))); if (p) return p;
  const x = cale.replace(LISCIE, ''); return x.split(' ').length > 2 ? null : jednoSlowo(x.replace(/ (czlowiek|ktos|osoba|ludzie|charakter)$/, ''));
}
const jednoSlowo = (s) => ZNACZENIA.find((y) => !y.powiedzonko && y.formy.some((f) => (f.endsWith('*') ? s.startsWith(f.slice(0, -1)) && !s.includes(' ') && s.length - f.length < 7 : s === f))) || null;

// ------------------------------------------------------------------ pojęcia ze szkoły (zapis form opisuje tresci/pojecia.js)

/** Szkolny słownik. Osobno, żeby zabawa w mądre słowa (ZNACZENIA) nie zmieniła się w kartkówkę. Pole temat („temat:s-katy”) to ćwiczenie do tego pojęcia. */
export const SZKOLNE = czytaj(POJECIA, false).map((z) => {
  const f = { slowa: [], pytania: [], pary: [], tez: new Set(), bez: new Set(), nazwy: [z.slowo] }, sl = (x) => x.trim().split(' ');
  for (const x of z.formy) {
    const r = x.slice(1);
    if (x[0] === '+') f.tez.add(r); else if (x[0] === '-') f.bez.add(r); else if (x[0] === '?') f.pytania.push(sl(r));
    else if (x[0] === '=') { f.nazwy.push(r); f.slowa.push(sl(uprosc(r))); } else if (x.includes('~')) f.pary.push(x.split('~').map(sl)); else f.slowa.push(sl(x));
  }
  return { ...z, f };
});

const to = (w, s) => (w === '*' ? true : w.endsWith('*') ? s.startsWith(w.slice(0, -1)) && s.length - w.length < 4 : s === w), taSama = (f, l) => f.length === l.length && f.every((w, i) => to(w, l[i]));
// Szukamy według liczby słów i dwóch pierwszych liter, żeby telefon nie przeglądał za każdym razem całego słownika.
const klucz = (l) => l.length + l[0].slice(0, 2), spis = (pole) => { const s = new Map(); for (const z of SZKOLNE) for (const f of z.f[pole]) s.set(klucz(f), [...(s.get(klucz(f)) || []), [f, z]]); return s; };
const SLOWNIK = spis('slowa'), CALE = spis('pytania'), znajdz = (s, l, typ) => { for (const [f, z] of s.get(klucz(l)) || []) if ((!typ || pasuje(z, typ)) && taSama(f, l)) return z; return null; };
/** „Skała” i „skala” bez ogonków wyglądają tak samo, więc skała dostaje własną postać (jak „żeby” w tekst.js), a cyfry zamieniają się w słowa: „podzielność przez 3”, „11 listopada”, „1/2 czy 3/4”. */
const zwykle = (t) => uprosc(String(t ?? '').normalize('NFC').replace(/(^|[^\p{L}])skał/giu, '$1ska-l')).split(' ')
  .map((s, i, w) => (/^\d{1,2}$/.test(s) && MIESIAC.test(w[i + 1]) && DNIA[+s - 1]) || ULAMEK[s] || (/^\d{1,4}$/.test(s) ? uprosc(slownie(+s)) : s)).join(' ');
const MIESIAC = /^(?:stycznia|lutego|marca|kwietnia|maja|czerwca|lipca|sierpnia|wrzesnia|pazdziernika|listopada|grudnia)$/, ULAMEK = { '1/2': 'jedna druga', '1/4': 'jedna czwarta', '3/4': 'trzy czwarte' };
const DNIA = 'pierwszego drugiego trzeciego czwartego piatego szostego siodmego osmego dziewiatego dziesiatego jedenastego dwunastego trzynastego czternastego pietnastego szesnastego siedemnastego'.split(' ');

// To, co dzieci dokładają przed pytaniem i po nim. Nic nie znaczy, więc odpada.
const KTO = '(?:(?:nasza|nasz|moja|moj) )?(?:pani|pan|nauczycielka|nauczyciel|wychowawczyni|mama|tata|babcia|dziadek|kolega|kolezanka|siostra|brat)(?: (?:od|z|w|na) \\w+)?(?: (?:nas|mnie|sie|dzisiaj|dzis|wczoraj|ciagle))*';
const GDZIE = '(?:sprawdzianie|kartkowce|klasowce|tescie|lekcji|lekcjach|szkole|polskim|matmie|matematyce|przyrodzie|historii|geografii|biologii|informatyce|plastyce|muzyce|technice|angielskim|zadaniu|ksiazce|podreczniku|cwiczeniach)';
const PRZED = new RegExp(`^(?:(?:${[
  'a|i|ale|ej|hej|halo|no|ok|okej|dobra|sluchaj|serio|chociaz|bo|to|prosze|pandziczku|pandziczek|pandzik\\w*|pandusiu|misiu|jeszcze|teraz|szybko|ciekawe|(?:mam )?(?:takie |jedno |szybkie )?pytanie',
  `${KTO} (?:o to |mi )?(?:s?pyta\\w*|zapyta\\w*|mowi\\w*|powiedzia\\w*|kaza\\w*|zada\\w*|chce wiedziec)(?: (?:nas|mnie|dzisiaj|wczoraj|o to|zeby|powiedziec|wiedziec|sprawdzic|napisac))*`,
  `(?:(?:jutro|dzis|dzisiaj|wczoraj) )?(?:na|w) ${GDZIE}(?: z \\w+)?(?: (?:jest|bedzie|byl|byla|bylo|byly|mielismy|mamy|mam|robimy|robilismy|zrobic|narysowac|napisac|pytali|pisze|pytanie))*`,
  '(?:jutro )?mam (?:jutro )?(?:sprawdzian|kartkowke|klasowke|zadanie|zadane|prace domowa|napisac)(?: (?:z|na) \\w+)?|musze (?:wiedziec|napisac|powiedziec|umiec)',
].join('|')}) )+`);
const PO = new RegExp(`(?: (?:${[
  'pandziczku|pandziczek|prosze|tak naprawde|naprawde|dokladnie|wlasciwie|w ogole|jeszcze raz|krotko|prosto|po ludzku|do szkoly|na (?:sprawdzian|kartkowke|jutro|lekcje)',
  'bo (?:ja )?(?:nie (?:wiem|rozumiem|pamietam|umiem)|zapomnial[ae]m)|bo mam (?:jutro )?(?:sprawdzian|kartkowke|klasowke|zadane)(?: z \\w+)?|[ai] (?:ja )?nie (?:wiem|rozumiem|pamietam)(?: co to)?',
].join('|')}))+$`);
// „Co to jest kula w matematyce”: najpierw szukamy całości („kod w programowaniu”), a dopiero potem samego słowa.
const W_CZYM = / (?:w|na|z) (?:matematyce|matmie|geometrii|przyrodzie|biologii|geografii|historii|chemii|fizyce|muzyce|plastyce|sztuce|technice|informatyce|programowaniu|gramatyce|literaturze|polskim|jezyku polskim|angielskim|jezyku angielskim|sporcie|kosmosie|wyrazie|zdaniu|teatrze|kinie|filmie|ksiazce|lekturze|opowiadaniu|wierszu|tekscie|pilce|pilce noznej|siatkowce|koszykowce|mapie|ciele|organizmie|roslinie|sredniowieczu|starozytnosci|gitarze|pianinie|matematyki|przyrody)$/;
// „Co to za choroba ta dżuma”, „jaki to instrument flet”: samo „choroba” nic nie wnosi.
const RODZAJ = '(?:choroba|gaz|drzewo|roslina|kwiat|grzyb|zwierze|zwierzak|ptak|ryba|owad|gad|plaz|ssak|wiatr|metal|kamien|planeta|instrument|taniec|piosenka|obraz|malarz|kompozytor|pisarz|poeta|krol|krolowa|cesarz|wodz|rycerz|bog|bogini|epoka|czas|czasy|bitwa|powstanie|kraj|miasto|kraina|morze|rzeka|jezioro|pustynia|wyspa|budynek|styl|figura|bryla|liczba|ulamek|dzialanie|jednostka|miara|wzor|zdanie|czesc (?:mowy|zdania)|przypadek|znak|gloska|program|jezyk|urzadzenie|narzedzie|organizacja|zawod|narzad|kosc|miesien|uklad|sport|bajka|legenda|mit|wiersz|postac|bohater|czlowiek|pan|pani)';
const PROSI = '(?:(?:nie wiesz|powiedz|powiesz|powiedziec|podpowiedz|podpowiesz|przypomnij|przypomnisz|wytlumacz|wytlumaczysz|wytlumaczyc|wyjasnij|wyjasnisz|wyjasnic|mi|nam|wiesz|moze|mozesz|umiesz|potrafisz|czy|ty|nie wiem|nie rozumiem|nie pamietam|zapomnial[ae]m|(?:chce|musze|chcial[ae]?bym) wiedziec) )*';
const JEST = '(?:jest|sa|som|byl|byla|bylo|byli|byly|to|takiego|wlasciwie|w ogole|dokladnie|niby|tak naprawde)';
// Jak dzieci pytają o jedno pojęcie. Typ: slowo = każde pojęcie i zwykłe słowo z „co to znaczy”; pojecie = każde pojęcie; prosba = „opowiedz legendę” (pojęcie z „-prosba” ją przepuszcza, bo dziecko chce legendy);
// pozostałe tylko dla pojęć z takim dopiskiem („+jak” przy polu trójkąta), bo „jak obliczyć przysłówek” to nie pytanie.
const PYTA = [
  ['slowo', `${PROSI}(?:co|kto)(?: to)?(?: ${JEST})+ (.+)`],
  ['slowo', `${PROSI}(?:co|kto) to (.+)`],
  ['slowo', `${PROSI}(?:co|jak) (?:to )?(?:znaczy|oznacza|znacza|oznaczaja)(?: to)? (.+)`],
  ['slowo', `${PROSI}(?:czym|kim)(?: ${JEST})+ (.+)`],
  ['slowo', `${PROSI}(?:o co chodzi (?:z|w|ze)|na czym (?:to )?polega(?:ja)?|jak (?:to )?rozumiec) (.+)`],
  ['slowo', '(?:(?:prosze|mozesz|umiesz|potrafisz|czy|moze) )*(?:wytlumacz|wytlumaczysz|wytlumaczyc|wyjasnij|wyjasnisz|wyjasnic)(?: (?:mi|nam|prosze))*(?: (?:czym jest|co to))? (.+)'],
  ['slowo', '(?:(?:ja|dalej|wcale|w ogole|zupelnie) )*nie (?:rozumiem|czaje|ogarniam|kumam|lapie)(?: (?:tych|tego|tej|nic z))? (.+)'],
  ['slowo', `(.+?)(?: to(?: znaczy| jest)?| czyli| znaczy)? (?:co|kto)(?: to)?(?: (?:${JEST}|znaczy|oznacza))*`],
  ['slowo', `${PROSI}(?:jaki|jaka|jakie) to (?:jest |sa )?${RODZAJ} (.+)`], ['slowo', `(.+?) (?:to )?(?:jaki|jaka|jakie|co za)(?: to)?(?: jest)? ${RODZAJ}`],
  ['pojecie', 'nie umiem (.+)'],        // „mam problem z sercem” to nie pytanie o słowo, tylko kłopot, i ma swoją odpowiedź gdzie indziej
  ['pojecie', '(?:(?:podaj|powiedz|napisz|wymien) (?:mi |nam )?|jakie (?:sa|ma|maja) )?(?:definicj\\w+|pojecie|termin|cechy|przyklad|przyklady) (?:slowa |pojecia )?(.+)'],
  ['pojecie', `${PROSI}(?:jakie(?: (?:sa|som|mamy|byly|to))+|jak wyglada\\w*|jak (?:sie )?nazywaja(?: sie)?) (.+)`],
  ['pojecie', `${PROSI}(?:na jakie pytani[ea] odpowiada(?:ja)?|(?:jak|po czym) (?:rozpoznac|poznac|znalezc|zapamietac)|kiedy (?:sie )?(?:uzyw|stosuj|staw|mow)\\w+(?: sie)?(?: czasu)?) (.+)`],
  ['pojecie', '(?:czy )?(?:co wiesz|wiesz cos|wiesz co wiesz|wiesz) o (.+)'], ['pojecie', '(?:powiedz|powiesz|opowiedz|opowiesz)(?: (?:mi|nam|prosze))*(?: (?:cos|troche|wiecej))? o (.+)'], ['pojecie', '(.+?) (?:czym|kim) (?:jest|sa|byl|byla|byli)'],
  ['prosba', '(?:wymien|podaj|nazwij|wypisz|opisz|powiedz|przypomnij|przypomnisz|opowiedz|opowiesz)(?: (?:mi|nam|prosze|wszystkie|jakis|jakies|kilka))* (.+)'],
  ['prosba', '(?:czy )?(?:ty )?(?:nie )?(?:znasz|kojarzysz|znam|pamietam)(?: (?:tego|tej|tych))? (.+)'],
  ['jak', `${PROSI}(?:jak (?:sie )?(?:obliczyc|policzyc|wyliczyc|liczyc|liczy|oblicza|obliczamy|liczymy|wylicza|wyznaczyc|zrobic|robi|robic|tworzy|tworzyc|tworzymy|utworzyc|zbudowac)(?: sie)?|jak brzmi wzor na|jaki jest wzor na|(?:podaj )?wzor na|ile wynosi) (.+)`],
  ['jak', '(.+?) (?:jak (?:to )?(?:sie )?(?:obliczyc|policzyc|liczy|liczyc)|wzor)'], ['jak', '(?:nie umiem|nie potrafie|naucz mnie) (?:obliczac|obliczyc|liczyc|policzyc|wyliczyc|robic|zrobic|wyznaczac|wyznaczyc) (.+)'],
  ['napisac', `${PROSI}(?:jak (?:sie )?(?:napisac|pisac|pisze|zaczac|zakonczyc|zaczyna|konczy)|co (?:musi|powinno|ma) (?:byc|sie znalezc) (?:w|we)|co (?:musi|powinn[ao]|powinien) (?:miec|zawierac)|co (?:napisac|pisze sie|sie pisze) w|(?:nie umiem|nie potrafie|naucz mnie) (?:pisac|napisac)) (.+)`],
  ['kiedy', `${PROSI}(?:kiedy|w (?:ktorym|jakim) roku|ktorego roku|w jakich latach|jaka (?:jest|byla) data|data|rok)(?: (?:dokladnie|to|byl|byla|bylo|byly|jest|wybuchl\\w*|zaczel\\w*|zaczal|odbyl\\w*|powstal\\w*|uchwalono|podpisano|zyl\\w*|panowal\\w*|rzadzil\\w*|wynaleziono|wymyslono|sie))* (.+)`],
  ['kiedy', '(.+?) (?:kiedy|w (?:ktorym|jakim) roku)(?: (?:to|bylo|byla|byl|byly))*'],
  ['po co', `${PROSI}(?:po co|do czego|za co|co|jaka role|jaka funkcje|jak)(?: (?:nam|ci|komu|mamy|maja|ma|ludzie|czlowiek|roslinie|roslinom|rosliny|drzewu|czlowiekowi|ludziom|rybie|rybom|ptakom|ptaki|zwierzetom|komorce|jest|sa|byl\\w*|sluzy|sluza|robi|robia|robil\\w*|odpowiada|odpowiadaja|pelni|pelnia|sie|uzywa|potrzebn\\w+|przydaje|daje|daja|dziala|dzialaja))+ (.+)`],
  ['z czego', `${PROSI}(?:z czego|z jakich czesci|jakie (?:ma )?(?:czesci|narzady|elementy)(?: ma)?|jak(?: jest)? zbudowan\\w+(?: jest| sa)?)(?: (?:sie|sklada|skladaja|jest|sa|zbudowan\\w+|zrobion\\w+|robi|to|ma|nalezy|naleza|do|w|tworza))* (.+)`],
  ['z czego', `${PROSI}(?:co|kto) (?:(?:nalezy|wchodzi) (?:do|w sklad)|(?:jest|ma|maja) (?:w srodku|wewnatrz)|tworzy) (.+)`],
  ['z czego', '(?:budowa|czesci|elementy|narzady) (.+)'],
  ['mowia', `${PROSI}(?:czemu|dlaczego)(?: (?:wszyscy|dzieci|oni|ludzie|w szkole|mowia|mowi sie|krzycza|do mnie|na niego|na nia|na tate|na mame|ze ktos|ze cos|ze to|jest|ciagle|wszedzie))+ (.+)`],
  ['skad', `${PROSI}(?:skad|dlaczego|czemu|jak|przez co|od czego|co)(?: (?:sie|wywoluje|powoduje|bierze|biora|wzial\\w*|wziel\\w*|powstaj\\w*|powstal\\w*|tworz\\w*|robi|robia|jest|sa|byl\\w*|mamy))+ (.+)`],
  ['gdzie', `${PROSI}gdzie(?: (?:jest|sa|lezy|leza|znajduje|znajduja|sie|byl\\w*|w ciele|mamy|rosnie|rosna|zyje|zyja|mieszka\\w*|wieje|wystepuj\\w*|odbywal\\w*|powstal\\w*|zaczyna))+ (.+)`],
  ['ile', `${PROSI}ile(?: (?:to|jest|trwa\\w*|ma|maja|wynosi|stopni|miesiecy|dni|zer|lat))+ (?!\\w+ow$|ton$|dob$|dekad$|sekund$|stopni$)(.+)`],        // „a ile ma metrów?” to pytanie o coś innego niż metr
  ['kto', `${PROSI}(?:kto (?:to )?(?:napisal\\w*|wymyslil\\w*|stworzyl\\w*|namalowal\\w*|skomponowal\\w*|jest autor\\w+)|(?:jaki|jak ma na imie|jak nazywa sie|jak sie nazywa) autor\\w*|autor\\w*) (.+)`],
  ['o czym', `${PROSI}o czym (?:jest|sa|opowiada|mowi|byl\\w*) (.+)`],
  ['czyny', `${PROSI}(?:co (?:takiego )?(?:zrobil|robil|napisal|odkryl|wymyslil|namalowal|skomponowal|zbudowal)\\w*|(?:z czego|czym) (?:slynie|slynal|slynela|zaslynal|zaslynela|jest znan\\w+)|jaki byl|jaka byla) (.+)`],
].map(([typ, r]) => ({ typ, r: new RegExp(`^${r}$`) }));
const ZWYKLE = new Set(['slowo', 'pojecie']), pasuje = (z, typ) => (typ === 'prosba' ? !z.f.bez.has('prosba') : ZWYKLE.has(typ) || z.f.tez.has(typ));
// I o dwa naraz: „czym się różni epitet od porównania”.
const ROZNICA = [
  /^(?:(?:powiedz|wytlumacz|wyjasnij|mi|nam|nie wiem|nie rozumiem) )*(?:czym (?:to )?(?:sie )?(?:rozni\w*)(?: sie)?|jak (?:odroznic|rozroznic|odroznia sie)|co odroznia) (.+?) od (.+)$/,
  /^(?:(?:powiedz|wytlumacz|wyjasnij|podaj|mi|nam|nie wiem) )*(?:jaka |jakie |na czym polega )?(?:jest |to |sa )?(?:roznic\w+) (?:po)?miedzy (.+?) (?:a|i) (.+)$/,
  /^(?:porownaj |co to (?:jest|sa) |co to |kiedy )?(.+?) (?:a|i|czy)(?: kiedy| co to(?: jest)?)? (.+?)(?: (?:czym sie rozni\w*|jaka (?:jest )?roznica|co to))?$/,
];
const LUZNE = new RegExp(`^(?:(?:za ${RODZAJ}|to|za|ten|ta|te|tym|tymi|tych|tej|tego|miec (?!serce|skor|kregoslup|ucho|uszy)|taki|taka|takie|takiego|jakis|jakas|jakies|tak zwan\\w+|slowo|slowa|wyraz|pojecie|termin|cos takiego jak|(?:gdy|jak|ze) (?:cos|ktos) jest|cos jest|ktos jest|byc|robic|zrobic|jest|sa|mi|sie|w ogole|chociaz|choc|jeszcze|teraz|(?:mit|legend|ballad)\\w* o|ksiazk\\w*|lektur\\w*|pod tytulem) )+`);

/** Pojęcie ze szkoły, o które ktoś pyta, albo null. */
export function pojecie(tekst) {
  const caly = zwykle(tekst); if (caly.length < 5 || caly.length > 160) return null;
  const q = caly.replace(PO, '').replace(PRZED, ''), oba = (x) => [x.split(' '), x.replace(LUZNE, '').split(' ')], jedno = (f, l) => l.some((x) => taSama(f, x));
  for (const x of new Set([q, caly, q.replace(W_CZYM, '')])) { const z = znajdz(CALE, x.split(' ')); if (z) return z; }
  for (const r of ROZNICA) { const m = r.exec(q); if (!m) continue; const a = oba(m[1]), b = oba(m[2]), z = SZKOLNE.find((y) => y.f.pary.some(([c, d]) => (jedno(c, a) && jedno(d, b)) || (jedno(c, b) && jedno(d, a)))); if (z) return z; }
  const slyszane = new Map();
  for (const { typ, r } of PYTA) {
    const m = r.exec(q); if (!m) continue;
    const samo = m[1].replace(LUZNE, '');
    for (const x of new Set([m[1], samo, samo.replace(W_CZYM, '')])) { const l = x.split(' '), z = znajdz(SLOWNIK, l, typ); if (z) return z; if (l.length < 7) slyszane.set(x, [...(slyszane.get(x) || []), typ]); }
  }
  return slyszane.size ? zeSluchu(tekst, slyszane) : null;
}

// Słowa, które same nic nie znaczą. Gdy poza nimi w pytaniu jest tylko jedno szkolne pojęcie, to pytanie jest o nim.
const POMOCNE = new Set(('a ale bo czy co jak jaki jaka jakie jakiego jakim jakich kto kogo czym czego czemu kim po do za z ze w we na o od u przy dla dlaczego skad dokad gdzie kiedy ile ilu ktory ktora ktore to ten ta te tego tej tych tym jest sa byl byla bylo byly byli bedzie ma maja miec sie nie '
  + 'sluzy sluza dziala dzialaja robi robia zrobic robic uzywa uzywac uzywamy uzyc tworzy tworzyc tworza powstaje powstaja powstal powstala powstalo bierze biora wyglada wygladaja wygladal wygladala trwa zyl zyla zyje zyja zyli mozna moze trzeba da musi musza powinien powinna powinno byc '
  + 'znalezc rozpoznac poznac okreslic narysowac opisac pisze piszemy pisac napisac stawia stawiamy stawiac mowi mowimy znaczy nazywa nazywaja czyta czytac liczy liczyc liczymy obliczyc policzyc sprawdzic odczytac zaczyna konczy sklada skladaja nalezy potrzebny potrzebna potrzebne potrzebuje potrzebujemy pokazuje '
  + 'mi nam ci mnie sobie ja ty on ona ono oni my wy ktos cos ludzie dzieci czlowiek wlasciwie dokladnie taki taka takie duzo zawsze najczesciej zwykle dzisiaj teraz jeszcze tam tu').split(' '));
/** Pojęcie, o którym jest pytanie („jak działa flet”, „ile trwa monsun”), choć wyjaśnienie nie odpowiada na nie wprost. Tylko na sam koniec, zanim powiemy „nie wiem” (awaryjnie w mozg.js). */
export function wzmianka(tekst) {
  const l = zwykle(tekst).replace(PO, '').replace(PRZED, '').split(' ').filter(Boolean); if (l.length < 2 || l.length > 10) return null;
  for (let n = Math.min(5, l.length - 1); n; n--) for (let i = 0; i + n <= l.length; i++) if ([...l.slice(0, i), ...l.slice(i + n)].every((s) => POMOCNE.has(s))) { const x = l.slice(i, i + n), z = !/^(?:roznic\w*|\w+ow)$/.test(x.join(' ')) && znajdz(SLOWNIK, x); if (z) return z; }        // „a ile ma metrów?”, „jaka jest różnica?” są o czymś innym
  return null;
}

// ------------------------------------------------------------------ „co to jest przy dawka”, „ruwnoległobok”

const PROG = .12, ODSTEP = .05; let nazwy = null;
/** Ile głosek trzeba zmienić, żeby z jednego słowa zrobić drugie (na głoskę dłuższego). Gdy już widać, że za dużo, nie liczymy dalej. */
function daleko(a, b) {
  const dl = Math.max(a.length, b.length), dosc = (PROG + ODSTEP) * dl; let d = [0]; for (let i = 1; i <= a.length; i++) d[i] = d[i - 1] + brak(a[i - 1]);
  for (let j = 1; j <= b.length; j++) { const n = [d[0] + brak(b[j - 1])]; let naj = n[0]; for (let i = 1; i <= a.length; i++) { n[i] = Math.min(d[i - 1] + zamiana(a[i - 1], b[j - 1]), d[i] + brak(b[j - 1]), n[i - 1] + brak(a[i - 1])); if (n[i] < naj) naj = n[i]; } if (naj > dosc) return 1; d = n; }
  return d[a.length] / dl;
}
/** Słuch dzieli długie słowa („przy dawka”), a dzieci piszą, jak słyszą („prętkość”). Gdy brzmi to prawie jak nazwa pojęcia, ale tylko jednego i długiego, odpowiadamy. */
function zeSluchu(tekst, slyszane) {
  nazwy ||= SZKOLNE.flatMap((z) => z.f.nazwy.map((n) => ({ z, g: brzmienie(n).g }))).filter((x) => x.g.length >= 7);
  const sur = String(tekst).split(/[^\p{L}\p{N}]+/u).filter(Boolean), pro = sur.map((s) => uprosc(s)); let naj = null, drugi = 1;
  for (const [x, typy] of slyszane) {
    const l = x.split(' '), i = pro.findIndex((_, k) => l.every((s, j) => pro[k + j] === s)), g = brzmienie(i < 0 ? x : sur.slice(i, i + l.length).join(' ')).g; if (g.length < 7) continue;      // te same słowa, ale z ogonkami, bo „ę” i „e” brzmią inaczej
    for (const y of nazwy) {
      if (Math.abs(y.g.length - g.length) > 2 || !typy.some((t) => pasuje(y.z, t))) continue; const c = daleko(y.g, g);
      if (naj && y.z === naj.z) naj.c = Math.min(c, naj.c); else if (!naj || c < naj.c) { drugi = naj ? naj.c : drugi; naj = { z: y.z, c }; } else drugi = Math.min(drugi, c);
    }
  }
  return naj && naj.c <= PROG && drugi - naj.c > ODSTEP ? naj.z : null;
}
