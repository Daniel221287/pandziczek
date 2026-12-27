// Najzwyklejsze zdania dziecka: „zjadłam banana”, „byłem w parku z tatą”, „mama myje okna”. Pandziczek odpowiada o TEJ rzeczy, bo dobry kolega słucha. Treść: tresci/codzienne.js.
// Zna każde słowo zdania albo milczy. Listy są zamknięte: „zjadłam banana, bo pan mi kazał” idzie dalej, do ochrony i do reszty rozmowy. Reguły ochrony (straznik.js) i tak czytają zdanie pierwsze.
import { JEDZENIE, PICIE, RZECZY, ZWIERZAKI, MIEJSCA, CZYNNOSCI, BLISCY_ROBIA, SWIAT, LEKCJE, DOPOWIADA, DOPYTUJE, BLISKO_DOROSLEGO } from '../tresci/codzienne.js';
import { doroslej } from '../tresci/glebiej.js';
import { ILE, JAKIE } from './posilek.js';

// ---- tabele: dokładne odmiany w mapie, a te z gwiazdką jako wzorce z liczbą słów
const spacje = (t) => t.replace(/_/g, ' '), bezOgonkow = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l').replace(/ /g, '-');
function tabela(kat, tekst) {
  const scisle = new Map(), luzne = [];
  const wiersze = tekst.trim().split('\n').map((linia) => {
    const [nazwa, odmiany, o, m, d] = linia.split('|'), goly = nazwa.replace(/^-/, ''), w = { kat, id: bezOgonkow(goly), n: nazwa[0] === '-' ? '' : goly, o, m, d: d || doroslej(m), tak: !d };
    for (const x of odmiany.split(' ')) {
      const [f, inna] = x.split('='), n = inna ? spacje(inna) : w.n, s = spacje(f);
      if (f.includes('*')) luzne.push([s.split(' ').length, new RegExp(`^${s.replace(/\*/g, '\\w*')}$`), w, n]); else if (!scisle.has(s)) scisle.set(s, [w, n]);
    }
    return w;
  });
  return { wiersze, scisle, luzne };
}
const TAB = Object.fromEntries(Object.entries({ jedzenie: JEDZENIE, picie: PICIE, rzeczy: RZECZY, zwierzaki: ZWIERZAKI, miejsca: MIEJSCA, czynnosci: CZYNNOSCI, bliscy: BLISCY_ROBIA, swiat: SWIAT, lekcje: LEKCJE }).map(([kat, t]) => [kat, tabela(kat, t)]));
/** Wszystkie wiersze, dla testów. */
export const WIERSZE = Object.values(TAB).flatMap((t) => t.wiersze);
/** Najdłuższa rzecz, od której zaczynają się słowa: { w: wiersz, n: nazwa na głos, ile: ile słów zajęła }. */
function znajdz(kategorie, slowa) {
  for (let ile = Math.min(5, slowa.length); ile; ile--) {
    const k = slowa.slice(0, ile).join(' ');
    for (const kat of kategorie) { const t = TAB[kat], x = t.scisle.get(k) || t.luzne.find((y) => y[0] === ile && y[1].test(k))?.slice(2); if (x) return { w: x[0], n: x[1], ile }; }
  }
  return null;
}

// ---- słowa, które mogą stać obok rzeczy
const MOJ = '(?:moja|moj|nasza|nasz|mlodsza|mlodszy|starsza|starszy)', KTO = `(?:${MOJ} )*(?:mama|mamusia|tata|tatus|babcia|dziadek|dziadzius|ciocia|wujek|brat|braciszek|siostra|siostrzyczka|kuzyn|kuzynka)`;
const KTO_DAL = `(?:${KTO}|(?:${MOJ} )?(?:kolega|kolezanka|przyjaciel|przyjaciolka))`;
const CZYIM = '(?:(?:moja|moim|swoja|swoim|cala|nasza|naszym|mlodsza|mlodszym|starsza|starszym) )*', KIM = '(?:mama|mamusia|tata|tatusiem|babcia|dziadkiem|dziadkami|ciocia|wujkiem|bratem|braciszkiem|siostra|siostrzyczka|rodzicami|rodzina|kuzynem|kuzynka|kolega|kolezanka|kolegami|kolezankami|przyjaciolka|przyjacielem|klasa|grupa|psem|pieskiem)';
const Z_KIM = `(?:razem )?(?:z|ze) ${CZYIM}${KIM}(?: i (?:z |ze )?${CZYIM}${KIM})?`;
const KIEDY = '(?:dzisiaj|dzis|wczoraj|przedwczoraj|teraz|wlasnie|juz|rano|wieczorem|jutro|pojutrze|zaraz|potem|najpierw|niedlugo|po (?:poludniu|szkole|przedszkolu|obiedzie|sniadaniu|kolacji)|w (?:poniedzialek|wtorek|srode|czwartek|piatek|sobote|niedziele|weekend|ferie|wakacje|swieta|wigilie)|na (?:weekend|wakacje|wakacjach|ferie|feriach|urodziny|swieta|gwiazdke|mikolajki)|latem|codziennie|czasem|caly dzien|od rana|znowu|jeszcze|zawsze)';
const NA_MIEJSCU = [...TAB.miejsca.scisle.keys()].filter((x) => /^(?:w|na|nad|u|przy|po) /.test(x)).sort((a, b) => b.length - a.length).join('|');
const GDZIE = `(?:${NA_MIEJSCU}|w (?:domu|domku|szkole|przedszkolu|zlobku|(?:moim |swoim )?pokoju|kuchni|salonie|klasie)|na (?:stolowce|dworze|podworku|przerwie|swietlicy|dywanie))`;
const POSILEK = 'na (?:obiad|obiadek|sniadanie|sniadanko|kolacje|deser|podwieczorek|drugie sniadanie)';
const OCENA = '(?:(?:i|a) )?(?:(?:bylo|byly|byl|byla|jest|sa) )?(?:(?:bardzo|mega|super|naprawde) )?(?:pyszn[eya]|przepyszn[eya]|smaczn[eya]|super|fajnie|fajn[eya]|dobr[eya]|ekstra|swietn[eya]|swietnie|wesolo|mniam)';
const OD_KOGO = 'od (?:mamy|taty|babci|dziadka|dziadkow|cioci|wujka|rodzicow|mikolaja|chrzestnej|kolegi|kolezanki|przyjaciolki|siostry|brata)';
const Z_LEKCJI = 'z (?:matematyki|matmy|polskiego|jezyka polskiego|angielskiego|przyrody|historii|informatyki|geografii|biologii|tabliczki|tabliczki mnozenia|ulamkow|ortografii|slowek|niemieckiego)';
/** To, co może stać przed właściwym zdaniem, i to, co może stać po rzeczy. */
const WSTEP = new RegExp(`^(?:a|no|i|o|oj|ej|hej|ojej|bo|ja|my|to|tez|mamo|tato|pandziczku|sluchaj|wiesz(?: (?:co|ze))?|${KIEDY}|${POSILEK}|${GDZIE}|${Z_KIM}) (?=\\S)`), O_POSILKU = new RegExp(`^${POSILEK} `), O_POSILKU_POTEM = new RegExp(` ${POSILEK}(?= |$)`);
const KONCOWKA = new RegExp(`^(?: (?:${KIEDY}|${POSILEK}|${GDZIE}|${Z_KIM}|${OCENA}|${OD_KOGO}|${Z_LEKCJI}|bardzo|najbardziej|sobie|tez|razem|pandziczku|wiesz|pod choinke|i juz))*$`);
const DODATEK = /^ (?:z|ze|bez) (?:serem|serkiem|twarogiem|szynka|dzemem|maslem|mlekiem|cukrem|smietana|bita smietana|owocami|truskawkami|malinami|borowkami|jagodami|bananem|jablkami|sliwkami|wisniami|dynia|miesem|kapusta|ziemniakami|makaronem|ryzem|sosem|keczupem|ketchupem|czekolada|nutella|miodem|cytryna|sokiem|posypka|rodzynkami|orzechami|pomidorem|ogorkiem|salata|jajkiem|kurczakiem|tunczykiem|frytkami|surowka|warzywami|budyniem|kruszonka|polewa|piankami|malin|jablek|pomaranczy|truskawek|wisni|porzeczek|marchewki|marchwi|sliwek|owocow|aronii|agrestu|burakow|kubka|butelki|slomka)(?= |$)/;
const JAKI = /^(?:now(?:[yae]|ego|ym|ych)|duz(?:[yae]|ego|ym|ych)|mal(?:[yae]|ego|ym|ych)|malutk\w+|wielk\w+|ogromn\w+|ladn\w+|piekn\w+|sliczn\w+|fajn\w+|super|mega|ekstra|ulubion\w+|swoj\w*|moj\w*|moim\w*|swoim\w*|nasz\w*|wlasn\w+|czerwon\w+|niebiesk\w+|zielon\w+|zolt\w+|rozow\w+|fioletow\w+|pomaranczow\w+|bial\w+|czarn\w+|szar\w+|brazow\w+|zlot\w+|srebrn\w+|kolorow\w+|teczow\w+|drewnian\w+|pluszow\w+|mieciutk\w+|miekk\w+|cieplutk\w+|ciepl\w+|zimow\w+|letni\w*|elektryczn\w+|swiecac\w+|blyszczac\w+|taki\w*|taka|takie|jed(?:en|na|no|nego)|dwa|dwie|trzy|cztery|piec|duzo|troche|kilka|pare|jeszcze|te|ten|ta|wszystkie|szybk\w+|wysok\w+)$/;
/** Jedzenie znalezione w lesie albo na podłodze to sprawa dla dorosłego, a nie „mniam”. */
const NIE_ZE_STOLU = /\b(?:lasu|lesie|dworze|dworu|podworku|podlogi|podlodze|ziemi|smietnika|smieci|kosza)\b/;

// ---- co zrobiło dziecko
const JEDZ = ['jedzenie', 'picie'], WTRET = '(?: (?:sobie|bardzo|najbardziej|tez|teraz|wlasnie|juz|jeszcze|dzisiaj|dzis|wczoraj|jutro|zaraz|troche|duzo))*';
const MI = `(?: (?:mi|nam|sobie|dla mnie|dla nas|dzisiaj|dzis|wczoraj|jutro|teraz|wlasnie|juz|zaraz|na (?:urodziny|swieta|gwiazdke|mikolajki)|pod choinke|${OD_KOGO}))*`;
const WPLOT = `(?: (?:sobie|bardzo|tez|teraz|wlasnie|juz|jeszcze|dzisiaj|dzis|wczoraj|jutro|zaraz|troche|duzo|${GDZIE}|${Z_KIM}))*`;      // „jadłam u babci pierogi”, „widziałem z tatą w parku wiewiórkę”
const CHCE = `(?:chce|chcialbym|chcialabym|chcemy)${WTRET}`, LUBIE = `(?:(?:bardzo|najbardziej|tez|mega) )*(?:lubie|uwielbiam|kocham|lubimy)${WTRET}`;
const zbior = (t) => new Set(t.split(' ')), jeden = (z) => (w) => z.has(w.id), pozaTym = (z) => (w) => !z.has(w.id);
const DO_GLASKANIA = zbior('rybki chomik kotek piesek krolik swinka-morska papuga zolw konik krowa kury owieczka koza'), Z_DWORU = zbior('muszelka kasztany szyszka listki patyk kamyk piorko kwiatek');
const OSTRE = zbior('nozyczki klej magnes kuchenka lampka patyk bilet'), DWUZNACZNE = zbior('uszka paluszki paczek platki ryba'), UFF = zbior('kartkowka');
/** [co powiedziało dziecko, o czym, czasownik, dodatkowy warunek]. Pierwszy pasujący wygrywa. */
const MOWI = [
  ['nielubi', JEDZ, 'nie (?:lubie|cierpie|znosze)(?: jesc| pic)?|nie smakuj[ea](?: mi)?'],
  ['lubi', ['zwierzaki', 'jedzenie', 'picie', 'rzeczy', 'czynnosci', 'lekcje'], `${LUBIE}(?: jesc| pic)?|smakuj[ea] mi|smakowal[aoy]? mi`, pozaTym(UFF)],
  ['lubi', ['miejsca'], `${LUBIE} (?:chodzic|jezdzic|byc|spacerowac|bawic sie|latac|plywac)`],
  ['moze', JEDZ, '(?:czy )?(?:moge|mozna)(?: (?:prosic|dostac|zjesc|wypic|jesc|pic|wziac|sobie|jeszcze|troche|napic sie|sie napic))*'],
  ['moze', ['rzeczy'], '(?:czy )?(?:moge|mozna)(?: (?:wziac|dostac|prosic|miec|sobie|jeszcze))*'],
  ['chce', JEDZ, `${CHCE}(?: (?:zjesc|jesc|wypic|pic|dostac|napic sie|sie napic))*|(?:po)?prosze(?: o)?|mam ochote na|daj(?:cie)? mi|dasz mi|zrob(?:isz)? mi|kup(?:isz)? mi|zjadl(?:bym|abym)|wypil(?:bym|abym)|napil(?:bym|abym) sie|marze o`],
  ['marzy', ['rzeczy', 'zwierzaki'], `${CHCE}(?: (?:miec|dostac|kupic|sobie))*|marze o|marzy mi sie|kup(?:isz)? mi`],
  ['chce', ['miejsca'], `${CHCE} (?:isc|pojsc|jechac|pojechac|wyjsc|poleciec|jezdzic|pojezdzic)`],
  ['zrobil', JEDZ, `${KTO}${MI} (?:zrobil|zrobila|ugotowal|ugotowala|upiekl|upiekla|usmazyl|usmazyla|przygotowal|przygotowala|robi|gotuje|piecze|smazy|szykuje|zrobi|ugotuje|upiecze|usmazy)${MI}`],
  ['je', JEDZ, `${KTO_DAL}${MI} (?:kupil|kupila|dal|dala|przyniosl|przyniosla)${MI}|(?:dostalem|dostalam|dostalismy)${MI}`, (w, s) => w.id !== 'ryba' || !/ rybk/.test(s)],
  ['dostal', ['rzeczy', 'zwierzaki'], `(?:dostalem|dostalam|dostalismy|dostane)${MI}|(?:mikolaj|swiety mikolaj|${KTO_DAL})${MI} (?:kupil|kupila|dal|dala|przyniosl|przyniosla|podarowal|podarowala|zrobil|zrobila|uszyl|uszyla)${MI}`],
  ['zjadl', JEDZ, `(?:zjadlem|zjadlam|jadlem|jadlam|zjedlismy|zjadlysmy|jedlismy|jadlysmy|wypilem|wypilam|pilem|pilam|wypilismy|pilismy|napil(?:em|am) sie|sprobowal(?:em|am)|probowal(?:em|am))${WPLOT}`],
  ['je', JEDZ, `(?:jem|jemy|zjem|zjemy|zjadam|pije|pijemy|wypije|bede (?:jesc|pic|jadl|jadla|pil|pila)|bedziemy (?:jesc|pic|jedli|pili)|robimy|gotujemy|pieczemy)${WPLOT}`],
  ['je', JEDZ, `(?:mam|mamy|jest|sa|bedzie|beda|byl|byla|bylo|byly|mialem|mialam|mielismy)${WTRET}`, (w, s, posilek) => posilek || !DWUZNACZNE.has(w.id) || O_POSILKU_POTEM.test(s)],
  ['bawi', ['rzeczy'], `(?:(?:po)?bawi(?:e|my) sie|bawil(?:em|am) sie|bawili?smy sie|gra(?:m|my|lem|lam|lismy) (?:w|na)|jez(?:dze|dzimy|dzilem|dzilam) na|uklada(?:m|my|lem|lam|lismy)|budowal(?:em|am) z|buduje z|budujemy z|skacze na|skakal(?:em|am) na|puszcza(?:m|my|lem|lam|lismy)|czyta(?:m|my|lem|lam|lismy))${WTRET}`, pozaTym(OSTRE)],
  ['spotkal', ['zwierzaki'], `(?:widzialem|widzialam|widze|widzielismy|zobaczylem|zobaczylam|spotkalem|spotkalam|spotkalismy|zlapalem|zlapalam|zlapalismy)${WPLOT}`],
  ['spotkal', ['zwierzaki'], `(?:po)?glaska(?:m|lem|lam|lismy)${WTRET}`, jeden(DO_GLASKANIA)],
  ['spotkal', ['rzeczy'], `(?:znalazlem|znalazlam|znalezlismy|zbieralem|zbieralam|zbieralismy|zbieram|zbieramy|nazbieralem|nazbieralam)${WPLOT}`, jeden(Z_DWORU)],
  ['zgubil', ['rzeczy'], `(?:zgubilem|zgubilam|zgubilismy|zapodzialem|zapodzialam|nie moge znalezc|nie wiem gdzie (?:jest|sa))${WTRET}|zginal mi|zginela mi|zginely mi|gdzies mi (?:zginal|zginela|zginely)`],
  ['ma', ['rzeczy', 'zwierzaki'], `(?:mam|mamy|u nas jest)${WTRET}`],
  ['to', ['rzeczy', 'zwierzaki'], 'to jest|to sa|to|tu (?:jest|sa|mam)|tutaj (?:jest|sa|mam)'],
  ['byl', ['miejsca'], `(?:bylem|bylam|bylismy|bylysmy|poszedlem|poszlam|poszlismy|pojechalem|pojechalam|pojechalismy|wrocilem|wrocilam|wrocilismy|wracam|wracamy|jezdzil(?:em|am)|jezdzilismy|jechalem|jechalam|jechalismy|lecialem|lecialam|lecielismy|chodzil(?:em|am)|(?:fajnie|super) bylo|bylo (?:fajnie|super))${WTRET}`],
  ['jest', ['miejsca'], `(?:jestem|jestesmy|siedze|siedzimy|bawie sie|bawimy sie)${WTRET}`],
  ['idzie', ['miejsca'], `(?:ide|idziemy|jade|jedziemy|pojde|pojdziemy|pojade|pojedziemy|lece|lecimy|polecimy|wybieram sie|wybieramy sie|wychodze|wychodzimy|bede|bedziemy|jezdze|jezdzimy|chodze|chodzimy)${WTRET}|${KTO} (?:(?:mnie|nas) (?:zabiera|zabierze|wezmie|zawiezie)|(?:zabiera|zabierze|wezmie|zawiezie) (?:mnie|nas))`],
  ['lekcja', ['lekcje'], `(?:mam|mamy|mialem|mialam|mielismy|jest|byl|byla|bylo)${WTRET}`, (w, s) => !UFF.has(w.id) || /\b(?:mialem|mialam|mielismy|byl|byla|bylo)\b/.test(s)],
].map(([co, kategorie, w, gdy]) => ({ co, kategorie, w: new RegExp(`^(?:${w})(?= |$)`), gdy }));
const KTOS = new RegExp(`^(?:${KTO}|(?:${MOJ} )?(?:pani|kolega|kolezanka|przyjaciel|przyjaciolka))(?: (?:teraz|wlasnie|dzisiaj|dzis|juz|zaraz|jeszcze|tez|zawsze|codziennie|jutro|wczoraj|znowu))* `);

const ogon = (slowa, ile) => (slowa.length > ile ? ' ' + slowa.slice(ile).join(' ') : ''), doKonca = (po, jedz) => KONCOWKA.test(jedz ? po.replace(DODATEK, '') : po), jada = (x) => JEDZ.includes(x.w.kat);
/** Rzecz razem z przymiotnikami: „nowy, czerwony rower”, „dwie kanapki”, „klocki lego”. po: reszta zdania. */
function rzecz(kategorie, reszta) {
  let s = reszta.trim().split(' ');
  for (let i = 0; i < 5 && s.length; i++) {
    const x = znajdz(kategorie, s);
    if (x) {
      let po = s.slice(x.ile); for (;;) { const y = po.length && znajdz([x.w.kat], po); if (y && y.w === x.w) po = po.slice(y.ile); else if (po.length && (jada(x) ? JAKIE : JAKI).test(po[0]) && !/^(?:super|jeszcze|(?:dobr|fajn|pyszn|smaczn)\w)$/.test(po[0])) po = po.slice(1); else break; }
      return { ...x, po: ogon(po, 0) };
    }
    if (!JAKI.test(s[0]) && !ILE.test(s[0]) && !JAKIE.test(s[0])) return null; s = s.slice(1);
  }
  return null;
}
/** „Bawię się nad jeziorem”: miejsce jest ważniejsze niż zabawa. */
const NAD_WODA = /\b(?:jezior|morz|basen|plaz|rzek|rzec|staw)\w*/;
function rozbierzOd(s, posilek) {
  const slowa = s.split(' '), kto = KTOS.exec(s);
  if (kto) { const r = s.slice(kto[0].length).split(' '), x = znajdz(['bliscy'], r); if (x && doKonca(ogon(r, x.ile))) return { co: 'bliski', w: x.w, n: x.n }; }
  if (!/c$/.test(slowa[0])) for (const [kat, co] of [['swiat', 'swiat'], ['czynnosci', 'robi']]) { const x = znajdz([kat], slowa); if (x && !(x.w.id === 'zabawa' && NAD_WODA.test(s)) && doKonca(ogon(slowa, x.ile))) return { co, w: x.w, n: x.n }; }      // samo „rysować” to jeszcze nie zdanie
  const zLasu = NIE_ZE_STOLU.test(s), gotowe = (co, x) => ({ co, w: x.w, n: x.n });
  for (const m of MOWI) { const c = m.w.exec(s); if (!c) continue; const x = rzecz(m.kategorie, s.slice(c[0].length)); if (x && !(zLasu && jada(x)) && (!m.gdy || m.gdy(x.w, s, posilek)) && doKonca(x.po, jada(x))) return gotowe(m.co, x); }
  const p = rzecz([...JEDZ, 'miejsca', 'zwierzaki', 'rzeczy'], s); if (!p || (zLasu && jada(p))) return null;                // „lody jadłam”, „w parku byliśmy”, „na obiad pierogi”
  if (posilek && jada(p) && doKonca(p.po, true)) return gotowe('je', p); const po = p.po.trim(); if (!po) return null;
  for (const m of MOWI) { if (!m.kategorie.includes(p.w.kat) || (m.gdy && !m.gdy(p.w, s, posilek))) continue; const c = m.w.exec(po); if (c && doKonca(po.slice(c[0].length))) return gotowe(m.co, p); }
  const jaki = /^(?:moj|moja|moje|moi|nasz|nasza|nasze) /.test(s) && ['rzeczy', 'zwierzaki'].includes(p.w.kat) && /^(?:jest|sa) (?:bardzo )?(\w+)(?: i (\w+))?$/.exec(po); return jaki && jaki.slice(1).every((x) => !x || JAKI.test(x)) ? gotowe('ma', p) : null;      // „mój kotek jest czarny”
}
/** Rozbiera całe zdanie: { co, w, n } albo null, gdy choć jedno słowo jest nieznane. */
export function rozbierz(zd) {
  if (!zd || zd.length > 110 || zd.includes('?')) return null; let s = zd, posilek = false;
  for (let i = 0; i < 6; i++) { const x = rozbierzOd(s, posilek); if (x) return x; const m = WSTEP.exec(s); if (!m) return null; posilek ||= O_POSILKU.test(m[0]); s = s.slice(m[0].length); }
  return null;
}

// ---- dla mozg.js
/** To dziecko mówi o sobie albo o domu, a nie wybiera drogę w bajce. „Idę do lasu”, „chcę jabłko”, „lubię koty” i „to pies” mogą być wyborem. */
export const OD_DZIECKA = zbior('zgubil zjadl je zrobil ma dostal marzy bawi spotkal byl jest robi swiat bliski nielubi moze lekcja');
/** „Chcę kredki”, „mogę farby”: to prośba o kolorowanie. */
export const prosiOKredki = (x) => ['marzy', 'moze'].includes(x.co) && /^(?:kredki|farby|pisaki|kolorowanka)$/.test(x.w.id);
/** Tu nasz wiersz jest tak ogólny, że każdy pasujący temat mówi więcej: „bawię się z bratem”, „mama pracuje w szkole”. */
export const OGOLNE_WIERSZE = zbior('zabawa praca');
/** Tematy z gadki i opowieści, które mówią o tej sprawie więcej niż jedno zdanie o rzeczy. */
export const SZCZEGOLNE = new Set([
  ...'op-basen op-buty op-kolka op-morze op-narty op-nowy-kolega op-nowy-zwierzak op-panda-u-mnie op-pieczenie op-pies op-podworko op-skarby op-snieg op-trening op-urodziny op-wycieczka op-zoo za-brum za-ciuchcia za-cwiczenie za-hop za-kon za-licze za-mam-misia za-role za-smiech za-zamek cu-ciemno cu-juz-po cu-pic cu-po-lekarzu do-mamy pr-chce-telefon pr-chce-zwierzaka jestem-duzy chodzmy-dwor kapiel pomoc-w-domu op-bawie-sie-sam'.split(' ').map((x) => 'gadka:' + x),
  ...'fryzjer gram-w grzyb-w-lesie maluszek zajecia rysuje taniec'.split(' ').map((x) => 'opowiada:' + x),
]);

// ---- odpowiedź
/** Tu nie wołamy „Hurra!” ani „Miłej zabawy!”: samo zdanie wystarczy. */
const CICHE = zbior('kosciol dentysta fryzjer'), W_TLUMIE = zbior('zakupy miasto las plaza jezioro morze gory lodowisko wesole-miasteczko pociag autobus zoo wycieczka garaz strych');
const pytanie = (co, w) => (co === 'lubi' ? { jedzenie: 'lubi', lekcje: 'lekcja' }[w.kat] : co === 'ma' || co === 'dostal' ? (w.kat === 'zwierzaki' ? 'zwierzak' : 'rzecz') : ['byl', 'idzie', 'jest'].includes(co) && !CICHE.has(w.id) ? co : null);
/**
 * Odpowiedź na zwykłe zdanie albo null. grupa: 'male', 'srednie' albo 'duze'; losuj(nazwa, lista) wybiera bez powtórek.
 * Starsze dzieci słyszą ciekawostkę, najmłodsze żart, a te od sześciu do ośmiu lat raz jedno, raz drugie.
 */
export function codzienne(zd, grupa, losuj) {
  const x = typeof zd === 'string' ? rozbierz(zd) : zd; if (!x) return null;
  if (x.w.id === 'dentysta' && x.co === 'byl') return null;                                                    // po wizycie bywa różnie: odpowiada spokojna karta, a nie żart
  const { co, w, n } = x, ile = grupa === 'duze' ? 'd' : 'm', D = DOPOWIADA[co === 'to' ? 'ma' : co], S = D[ile];
  const o = ile === 'd' ? w.d : grupa === 'srednie' && !w.tak ? losuj(`co-${w.kat}-${w.id}`, [w.m, w.d]) : w.m;
  let [przed, po] = CICHE.has(w.id) ? ['', ''] : D.zawsze ? [losuj(`co-${co}-przed-${ile}`, S.przed), losuj(`co-${co}-po-${ile}`, S.po)] : losuj(`co-${co}-${ile}`, [...S.przed.map((t) => [t, '']), ...S.po.map((t) => ['', t])]);
  const blisko = co === 'jest' && W_TLUMIE.has(w.id); if (blisko) po = losuj('co-blisko', BLISKO_DOROSLEGO); if (co === 'spotkal' && /^(?:piesek|kotek|konik|krolik)$/.test(w.id)) po = 'Obcego zwierzaka głaszczemy tylko wtedy, gdy pozwoli jego właściciel.'; if (w.id === 'woda' && (co === 'chce' || co === 'moze')) po = 'Poproś kogoś dorosłego o kubeczek.';
  const pyt = blisko ? null : pytanie(co, w), P = pyt && losuj('co-pyta', [1, 0]) ? DOPYTUJE[pyt] : null;
  return { id: `codzienne:${co}:${w.id}`, gadka: 1, t: [przed, n && `${n}!`, D.bez ? '' : o, P && !D.zawsze ? '' : po].filter(Boolean).join(' '), p: P ? losuj('co-p-' + pyt, P.p) : null, r: P?.r, o: w.o, n: co === 'nielubi' || co === 'zgubil' || CICHE.has(w.id) ? 'pogoda' : 'radosc', g: ['moze', 'nielubi', 'zgubil'].includes(co) ? 'przechyl' : 'kiwnij' };
}
