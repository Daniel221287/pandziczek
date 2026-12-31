// Rozmowa, która trwa kilka zdań: Pandziczek cieszy się z tego, co usłyszał, pyta o jedną rzecz, rozumie odpowiedź i idzie krok dalej.
// To dalszy ciąg zwykłej „rozmówki” z mozg.js (czeka.typ 'rozmowka'), a nie osobna zabawa: każde inne zdanie, pytanie, prośba i stop działają jak zawsze, a ochrona czyta zdanie wcześniej niż my.
// Treść: tresci/watki.js. Nic nie jest tu wymyślane ani zapisywane: wątek żyje tylko w pamięci tej jednej zabawy.
import { WATKI, OGOLNE, POTAKUJE, ODPUSZCZA, LEKKI, ZABAWA, ZACHECA } from '../tresci/watki.js';
import { uprosc } from './tekst.js';
import { doroslej } from '../tresci/glebiej.js';

const czysto = (t) => uprosc(t).replace(/[^a-z0-9]+/g, ' ').trim();
// Trzy litery to za mało na początek słowa („kot” i „kotlet”, „kon” i „koniec”), dlatego dalej może być tylko zwykła końcówka.
const KONC = '(?:a|e|i|o|u|y|ow|owi|em|om|ami|ach|ie|iem|iami|ia|iu|ka|ki|ke|ek|ko|ku|kiem|kami|yk|ykiem|ik|ej|ego|emu|ym|ymi|ic|il\\w*|al\\w*|imy|isz|ec|el\\w*|enie|enia|ac|am|amy|asz|la|l|lam|lem)?', KONC_C = '(?:l|la|lo|li|ly|lem|lam|lismy|lysmy|c|m|my|sz|ja|ne)?';
const CALE = new Set(['nie', 'tak', 'nic', 'sam', 'raz', 'nos']), KROTKIE = new Set(['nie', 'tak', 'nic']);
function slowo(x) {
  if (x[0] === '=') return x.slice(1).replace(/_/g, ' ') + '\\b';
  const t = x.replace(/_/g, ' ').trimStart(), r = t.trimEnd(); if (t !== r) return r + '\\b';
  if (x === 'mam') return 'mam(?:a|e|y|o|ie|us\\w*)\\b'; if (x === 'sam') return 'sam[aio]?\\b'; if (x === 'tat') return 'ta(?:t(?:a|e|y|o|us\\w*)|cie)\\b';
  if (r.length <= 2 || CALE.has(r)) return r + '\\b';
  return r.length === 3 ? r + (/[aeiouy]$/.test(r) ? KONC_C : KONC) + '\\b' : r.replace(/k$/, '[kc]') + '\\w*';                    // „bramka” i „na bramce”
}
const wyraz = (l) => (l.length ? new RegExp(`\\b(?:${l.map(slowo).join('|')})`, 'g') : null);

/** Czyta zapis z tresci/watki.js. */
function wczytaj(tekst) {
  const T = []; let w = null, krok = null;
  for (const wiersz of tekst.split('\n')) {
    const l = wiersz.trim(); if (!l) continue;
    if (l.startsWith('## ')) { const [, id, o] = /^## (\S+) (.+)$/.exec(l); T.push(w = { id, o, zr: null, sl: null, nieSl: null, start: [], kroki: [], plus: [], moje: [], koniec: [] }); krok = null; continue; }
    if (l.startsWith('zr:')) { const x = l.slice(3).trim(); w.zr = x && x !== '^$' ? new RegExp(x) : null; continue; }
    if (l.startsWith('sl:')) { const s = l.slice(3).trim().split(/ +/).filter(Boolean); w.sl = wyraz(s.filter((x) => x[0] !== '!')); w.nieSl = wyraz(s.filter((x) => x[0] === '!').map((x) => x.slice(1))); continue; }
    const znak = l[0], r = l.slice(1).trim();
    if (znak === '>') w.start.push(r); else if (znak === '~') w.moje.push(r); else if (znak === '.') w.koniec.push(r);
    else if (znak === '?') { const [, id, p] = /^(?:#(\S+)\s+)?(.*)$/.exec(r), l2 = p.split('||').map((x) => x.trim()); w.kroki.push(krok = { nr: w.kroki.length, id: id || null, p: l2, znam: l2.map(czysto), o: [] }); }
    else if (znak === '-' || znak === '+') {
      const i = r.indexOf(' : '), s = r.slice(0, i).trim().split(/ +/), [, t, , dalej] = /^(.*?)(\s*@(\S+))?$/.exec(r.slice(i + 3).trim());
      const dl = s.filter((x) => !KROTKIE.has(x) && x !== '*'), x = { re: wyraz(dl), krotko: s.filter((y) => KROTKIE.has(y)), kazde: s.includes('*'), t, dalej: dalej || null }; (znak === '+' ? w.plus : krok.o).push(x);
    } else throw new Error('watki.js: nie rozumiem wiersza: ' + l);
  }
  return T;
}
export const TEMATY = wczytaj(WATKI);
const PO_ID = new Map(TEMATY.map((t) => [t.id, t]));

/** Słowo pada i nie jest zaprzeczone: „nie goni” to nie „goni”. */
function pada(re, zd) { if (!re) return false; re.lastIndex = 0; let x; while ((x = re.exec(zd))) { if (!/\b(?:nie|bez|ani) (?:\w{1,3} )?$/.test(zd.slice(0, x.index)) || /^(?:nie|bez)\b/.test(x[0])) return true; if (!x[0]) break; } return false; }

const NIE_SAMO = /^(?:(?:a|no|ja|to|oj|hm+|chyba|jeszcze|raczej|w sumie|sam|sama|bo) )*(?:nie|nie nie|nie wiem|nie umiem|nie potrafie|nie pamietam|nic|niczego|zadn(?:a|e|ego|ej|y)|zaden|nie mam|nie bardzo|nigdy|wcale|nic takiego|obojetnie|nikt|nie wiadomo)(?: (?:pandziczku|jeszcze|niestety|juz|naprawde|wiem|w sumie))*$/;
const TAK_SAMO = /^(?:(?:a|no|to|oj|chyba|bardzo|i|jeszcze) )*(?:tak|no|jasne|pewnie|aha|mhm|yhy|ehe|tak tak|fajnie|fajna|fajny|fajne|super|okej|ok|dobrze|oczywiscie|jeszcze jak|uwielbiam|lubie|moze|wiem|hihi\w*|haha\w*)(?: (?:pandziczku|bardzo|lubie|tak|to|jest|bylo|byla|byl|super))*$/;
const A_TY = /^(?:(?:a|i|no) )+(?:ty|twoj|twoja|twoje|u ciebie|tobie|ciebie)(?: (?:pandziczku|tez|co|masz|lubisz|jak))?$/;
const PYTA = /^(?:(?:a|ale|no|ej|hej|pandziczku|i) )*(?:czy|co|jak|jaki|jaka|jakie|jakiego|kto|kogo|czyj\w*|dlaczego|czemu|skad|gdzie|kiedy|ile|ilu|po co|o czym|czym|ktory|ktora|umiesz|mozesz|lubisz|znasz|wiesz(?! co)|masz|a ty)\b/;
const PROSI = /\b(?:opowiedz|powiedz|wytlumacz|naucz|pokaz|wlacz|zrob|zrobmy|daj|chce|chcialbym|chcialabym|pobaw\w*|pobawimy|zagraj\w*|zagramy|zaspiewaj|policz|policzmy|poprosze|prosze|przeczytaj|narysuj|pomoz|zgadnij|wymysl|poucz\w*|sprawdz|zadaj|moge|mozemy|musze|pocwicz\w*|zagadk\w*|bajeczk\w*|kolorowank\w*)\b/;
const NOWE = /^(?:(?:a|ale|no|i|bo|wiesz co|wiesz|dzisiaj|dzis|teraz|ja|my) )*(?:mam|mamy|dostal\w*|byl[aei]?(?:m|smy)|bylismy|bylysmy|ide|idziemy|jade|jedziemy|jutro|wczoraj|widzial\w*|kupil\w*|bede|bedziemy|umiem|gralem|gralam|zjadlem|zjadlam|lubie|uwielbiam|zrobil\w*|moj|moja|moje)\b/;
const WYCHODZI = /\b(?:siku|siusiu|kup[ae]|kupke|lazienk\w*|toalet\w*|wola(?:ja)?|zaraz wracam|glodn\w|chce mi sie)\b/;

/** Ktoś odszedł, zginął albo zachorował: o tym mówią spokojne odpowiedzi z mozg.js, a nie wesoła rozmówka. */
const SMUTNE = /\b(?:oddal\w*|uciekl\w*|zagin\w*|zgin\w*|zgubil\w*|umar\w*|umier\w*|zdech\w*|zdych\w*|uspi\w*|uspic|chor(?:y|a|e|uje|owal\w*|ob\w*)|wymiot\w*|wyprowadz\w*|nie zyje|juz (?:go|jej|ich) nie ma|potrac\w*|szpital\w*|weterynarz\w*|kuleje|rozwod\w*|rozstal\w*|tesknie|tesknil\w*)\b/;
/**
 * Coś niemiłego, choć zwykłego. Wątek może na to odpowiedzieć tylko zdaniem napisanym właśnie na takie słowo („przewróciłam się”, „bałem się”), nigdy wesołym „Ooo!”.
 * Gwiazdka: dalej dowolne litery.
 */
const ZAL = new RegExp('\\b(?:' + `plak*, poplak*, place, placz*, rycz*, beks*, smut*, zal, szkoda, przykr*, brak, brakuje mi mamy, brakuje mi taty, jej brak, teskn*, pusto, samotn*, przezyw*, wysmie*, obgad*, sie ze mnie, ze mnie sie, ze mnie smi*, smial* ze, nazwal* mnie, mowi* na mnie, bal sie, balam, balem, balismy, sie bal, boje, boi, bali, cykam, strach*, strasz*, przestrasz*, pod lozkiem, w szafie, udaje potwora, stuka, martwi*, stres*, supel, sciska, sciskalo
  zepsu*, popsu*, rozwali*, polama*, zlama*, skasow*, zniszcz*, spadlam, spadlem, spadlo, spadl mi, spadla mi, upad*, wywali*, przewroci*, zawali*, spalil*, przypali*, pomyli*, zapomnial*, usech*, stopi*, zmyl, porwal*, stluk*, przegra*, szlaban*, kare, kara, pala z, pale z, jedynk*, dwoja, dwoje z, najgorsz*, gorsz*, porazk*, wstyd*, glupio, wkurz*, zlosc*, zly na, zla na, jestem zly, jestem zla, zle, jestem na, obrazen*, obrazon*, obrazil*, niesprawiedl*, nie fair
  kuku, boli, bola, bolal*, strup*, siniak*, drzazg*, kluci*, klul*, uklu*, strzykawk*, zastrzyk*, otart*, babel na, odcisk na, odciska, skurcz*, krew, krwi, krwawi*, z nosa, w nosie, goracz*, wysypk*, alergi*, cukrzyc*, badani* i, na badani*, sanatori*, lekarz*, dentyst*, wyrwa*, operacj*, gardlo, katar*, chrypk*, cisnie, bandaz*, gips*
  w niebie, teczowy*, za tecze, odszed*, odesz*, odchodzi, pogrzeb*, zakopalem, zakopalam, zakopalismy, emerytur*, rzucila mnie, rzucil mnie, sprzedal*, nowa dziewczyn*, chlopaka, inny dom*, nie mieszka*, nie wraca*, wraca dopiero, wraca na, nie zadzwoni*, znowu praca, znowu w pracy, do siebie, poszla do pracy, posla do, nie pamieta*, wyszedl w, kapciach
  nie dal*, nie dosta*, nie chcial*, nie ce, nie pozwol*, nie mam z kim, nie ma czasu, nikt, nikogo, nigdy, tylko ja, a mnie, mnie nie, a ja nie, a ja mus*, ja musial*, musielismy, sama na, sam na, na srodku, wieksz* niz ja, prezent niz ja, mnie rzuci*, podlap*, schowal* mi, zabral*, zabiera*, wyrzuci*, otworz*, skarbie, pod koc*, sorki, egzamin*, baba jaga, dzwonil* dzwon*, ukradl*, ukrad*, trojk*, troja, troje z, gniewa*, ochrzani*, opieprz*, wlaca*, katal*, apsik, kich*, brzydk*, trzasn*, tato wroc, wroc, pokloci*, kloci*, kloca*`.split(/\s*[,\n]\s*/).map((x) => x.trim().replace(/\*/g, '\\w*')).join('|') + ')\\b', 'g');
/** Czy w zdaniu jest coś niemiłego, czego ta reakcja nie zna. */
const DROBNE = /^(?:bal|boj|boi|sie bal|strach|strasz|przestrasz|spad|upad|wywal|przewroc|przegra|pomyl|zepsu|rozwal|zawal|przypal|spalil|stop|smut|zle|na srodku|egzamin|apsik|kich)/;
const niemilo = (zd, x = null) => { for (const [slowo] of zd.matchAll(ZAL)) if (!(x?.re && DROBNE.test(slowo) && slowo.split(' ').some((y) => pada(x.re, y)))) return true; return false; };
const nowa = (m) => (m.watki ||= { t: null, krok: null, ostatnio: -9, przed: null, zadane: new Set(), uzyte: new Set(), pytan: 0, odmowy: 0, kart: null });
const duze = (m) => m.grupa === 'duze', wiekowo = (m, t) => (duze(m) ? doroslej(t) : t), lista = (m, l) => (duze(m) ? l.d : l.m);
/** Po przykrej wiadomości przez kilka zdań nie wypytujemy, a po smutnej wieści o zwierzaku już wcale o zwierzaki. */
const cisza = (m, w) => { const s = nowa(m); return m.nrZdania - (s.smutno ?? -99) <= 3 || (w.id === 'zwierzak' && !!s.bezZwierzat); };
/** Czy właśnie o czymś rozmawiamy. luz: ile zdań przerwy. */
export const trwa = (m, luz = 1) => !!m.watki?.t && m.nrZdania - m.watki.ostatnio <= luz;
export const przerwij = (m) => { if (m.watki) { m.watki.t = m.watki.krok = null; m.watki.kart = null; } };
const wolno = (m) => !m.de && !m.obcy && !m.niepewne && !m.sprawa && !m.przerwane && !m.zamiast && m.byloPowazne <= 0 && !m.ostatniaMinuta;

const humor = (t) => (/Hihihi|Bęc|BUM|Fuuuj/i.test(t) ? ['smiech', 'chichot'] : /Brawo|brawa|Szacun|HURRA|Hurra|GOOOL|Gratul|medal/.test(t) ? ['duma', 'brawo'] : /^(?:Oj|Ojej|Nic nie|Spok|Jasne|W porz|To nic|Okej)/.test(t) ? ['pogoda', 'przechyl'] : /^(?:O rany|Łał|Hop|Uuu|O,|Ooo)/.test(t) ? ['radosc', 'podskok'] : ['radosc', 'kiwnij']);
function mowi(m, w, t, { p = null, krok = null, lekko = false } = {}) {
  const s = nowa(m), [nastroj, gest] = humor(t); if (w.id !== 'wolisz') s.przed = null; else if (s.t && s.t !== w) s.przed = s.t; s.t = w; s.krok = krok; s.kart = null; s.ostatnio = m.nrZdania; s.pytan = p ? s.pytan + 1 : 0; if (krok) s.zadane.add(w.id + krok.nr);
  // czeka bez „r” odpowiedziałoby zwykłym echem: tu odpowiedź czyta wątek, a echo zostaje na wypadek, gdyby coś się urwało
  return m.mow(wiekowo(m, t), { p: p && wiekowo(m, p), zrodlo: 'watek:' + w.id, nastroj: lekko ? 'radosc' : nastroj, gest: lekko ? 'podskok' : gest, zachec: !p, czeka: { typ: 'rozmowka', temat: 'watek:' + w.id, pytanie: p || '', r: lista(m, OGOLNE), ...(p ? { zPytaniem: 1 } : {}) } });
}
/** Gdy wszystkie odpowiedzi prowadzą do tego samego pytania, pasuje ono i po odpowiedzi, której nie znamy. */
const dokad = (k) => { const l = [...new Set((k?.o || []).map((y) => y.dalej).filter(Boolean))]; return l.length === 1 ? l[0] : null; };
/** Następne pytanie tematu, którego jeszcze nie było. */
function nastepny(m, w, dalej) {
  const s = nowa(m), wolne = w.kroki.filter((k) => !s.zadane.has(w.id + k.nr)), wskazany = dalej && wolne.find((k) => k.id === dalej); if (wskazany) return wskazany;
  const l = wolne.filter((k) => !k.id); return l.length ? (w.id === 'wolisz' ? l[m.zWorka('wolisz-ktory', [0, 1, 2, 3, 4]) % l.length] : l[0]) : null;
}
/** Reakcja raz użyta w tej zabawie nie wraca: wtedy mówimy coś ogólnego. */
const reakcja = (m, t, wlasne = null) => { const s = nowa(m); if (t && !s.uzyte.has(t)) { s.uzyte.add(t); return t; } return m.zWorka(wlasne ? 'watek-' + wlasne.temat : 'watek-ogolne', wlasne?.r || lista(m, OGOLNE)); };
const moje = (m, w) => { const s = nowa(m), t = w.moje.find((x) => !s.uzyte.has(x)); if (t) s.uzyte.add(t); return t || null; };
/** Reakcja już jest, a teraz: następne pytanie, coś od siebie albo miłe zakończenie. Po dwóch pytaniach z rzędu przychodzi kolej na opowieść pandy. */
function dalej(m, w, t, co = null) {
  const s = nowa(m), k = nastepny(m, w, co), pytamy = k && m.wolnoPytac();
  if (pytamy && s.pytan < 2) return mowi(m, w, t, { p: k.p[0], krok: k });
  if (k) return mowi(m, w, `${t} ${moje(m, w) || m.zWorka('watek-zacheca', lista(m, ZACHECA))}`);
  const koniec = w.koniec.find((x) => !s.uzyte.has(x)); if (koniec) { s.uzyte.add(koniec); return mowi(m, w, `${t} ${koniec}`); }
  const wlasna = koniec ? null : moje(m, w); if (wlasna) return mowi(m, w, `${t} ${wlasna}`);
  if (w.id !== 'wolisz' && m.wolnoPytac()) return lekko(m, t);
  return mowi(m, w, t);
}
/** „Wolisz latać jak ptak czy pływać jak ryba?”: lekkie pytanie, na które nie ma złej odpowiedzi. */
export function lekko(m, przed = '') {
  const w = PO_ID.get('wolisz'), k = !m.de && !m.obcy && m.wolnoPytac() && nastepny(m, w, null); if (!k) return null;
  return mowi(m, w, [przed, m.zWorka('watek-lekki', lista(m, LEKKI))].filter(Boolean).join(' '), { p: k.p[0], krok: k, lekko: true });
}
/** Temat, o którym mówi zdanie. Wygrywa słowo, które pada najwcześniej. */
export function oCzym(zd, poza = null) {
  let naj = null, gdzie = 1e9;
  for (const w of TEMATY) { if (!w.sl || w === poza || !pada(w.sl, zd) || (w.nieSl && pada(w.nieSl, zd))) continue; w.sl.lastIndex = 0; const i = w.sl.exec(zd).index; if (i < gdzie) { gdzie = i; naj = w; } }
  return naj;
}
const Z_KIMS = new Set(['kolega', 'rodzenstwo', 'dziadkowie', 'przedszkole', 'jedzenie', 'ubranie']);      // „z kolegą”, „z babcią”: to dalej jest o tym samym
const pasuje = (l, zd, ile) => l.find((x) => pada(x.re, zd) || (ile <= 3 && x.krotko.length && new RegExp(`\\b(?:${x.krotko.join('|')})\\b`).test(zd)));

/** Dziecko odpowiada na pytanie, którego jeszcze nie było („z marchewką” o bałwanie): cieszymy się z tego i już o to nie pytamy. */
function zInnego(m, w, zd) { for (const k of w.kroki) { const x = pasuje(k.o, zd, 9); if (x?.re && pada(x.re, zd) && !nowa(m).uzyte.has(x.t)) { nowa(m).zadane.add(w.id + k.nr); return x; } } return null; }

/**
 * Odpowiedź dziecka w trwającym wątku albo null, gdy to zdanie jest o czym innym.
 * spokojne: Czujka jest spokojna i nie pada nic przykrego. lekkie: jest spokojna z dużym zapasem; tylko wtedy cieszymy się ze zdania, którego nie rozumiemy. ogolnie: nikt inny nie wie, co z tym zrobić, więc wystarczy reakcja ogólna. gotowe: ktoś inny ma na to zdanie pewną odpowiedź.
 */
export function wWatku(m, { zd, tekst, spokojne, lekkie = spokojne, jasne = lekkie, ogolnie = false, gotowe = false }) {
  if (!trwa(m, 2) || !wolno(m) || !spokojne || SMUTNE.test(zd)) return null; const s = m.watki, w = s.t, ile = zd.split(' ').length, swiezy = trwa(m, 1), krok = swiezy ? s.krok : null;
  if (A_TY.test(zd)) { const t = moje(m, w); return t && mowi(m, w, t); }
  if (/\?/.test(tekst) || PYTA.test(zd) || (PROSI.test(zd) && !(krok && ile <= 3 && pasuje(krok.o, zd, ile))) || WYCHODZI.test(zd) || ile > 16) return null;
  if (swiezy && NIE_SAMO.test(zd)) {
    const x = krok && s.odmowy < 1 && pasuje(krok.o, zd, 1), po = ++s.odmowy; if (x) return dalej(m, w, reakcja(m, x.t), x.dalej);
    const t = m.zWorka('watek-odpuszcza', lista(m, ODPUSZCZA)); if (po >= 2) { s.odmowy = 0; przerwij(m); return m.proponuj(`${t} ${m.zWorka('watek-zabawa', lista(m, ZABAWA))}`); }
    return lekko(m, t) || mowi(m, w, `${t} ${moje(m, w) || ''}`.trim());
  }
  if (/\b(?:nud(?:no|na|y|zi|ze|zimy)|znudz\w*)\b/.test(zd) && !(krok && pasuje(krok.o, zd, ile))) { przerwij(m); return null; }                               // „nudno” to prośba o coś innego, a nie odpowiedź o deszczu
  const inny = NOWE.test(zd) && !pada(w.sl, zd) && oCzym(zd, w); if (inny && ile > 2) return null;                                                // „A ja mam rower” w środku rozmowy o psie to nowy temat
  if (swiezy && TAK_SAMO.test(zd)) { s.odmowy = 0; const x = krok && pasuje(krok.o, zd, 1); return dalej(m, w, x ? reakcja(m, x.t) : m.zWorka('watek-potakuje', lista(m, POTAKUJE)), x?.dalej); }
  const zNami = (z, r) => !niemilo(z, r) && (lekkie || jasne || (r && ile <= 5));                                                                   // Czujka się waha: odpowiadamy tylko na krótką odpowiedź, którą naprawdę rozumiemy
  const x = (krok && pasuje(krok.o, zd, ile)) || pasuje(w.plus, zd, ile) || zInnego(m, w, zd); if (!zNami(zd, x)) return null; if (x) { s.odmowy = 0; return dalej(m, w, reakcja(m, x.t), x.dalej || dokad(krok)); }
  const bylo = w.id === 'wolisz' && s.przed, y = bylo && (pasuje(bylo.plus, zd, 9) || zInnego(m, bylo, zd)); if (y && zNami(zd, y)) { s.odmowy = 0; return dalej(m, bylo, reakcja(m, y.t), y.dalej); }                    // „Wolisz latać?” „A mój dinozaur ma zęby”: dziecko wraca do swojego
  const kazde = krok?.o.find((z) => z.kazde); if (kazde && lekkie && ile <= 5 && !gotowe) { s.odmowy = 0; return dalej(m, w, reakcja(m, kazde.t), kazde.dalej); }
  const obok = !inny && !gotowe && lekkie && krok !== undefined && oCzym(zd, w); if (obok && !Z_KIMS.has(obok.id) && obok.kroki.some((k) => !s.zadane.has(obok.id + k.nr))) return zacznijWatek(m, zd, true, obok.id);                    // „Co tam robisz?” „Na narty!”: niech będzie o nartach
  if (!swiezy || !lekkie || gotowe || (inny && ile > 1)) return null;
  if ((!ogolnie && ile > 3) || (ile > 8 && !pada(w.sl, zd))) return null; s.odmowy = 0;
  return dalej(m, w, reakcja(m, null, s.kart), dokad(krok));
}
/** Zdanie, na które nikt nie ma odpowiedzi, ale wiadomo, o czym jest: zaczynamy o tym rozmawiać. */
export function zacznijWatek(m, zd, spokojne, id = null) {
  if (!wolno(m) || !spokojne || SMUTNE.test(zd) || PYTA.test(zd) || PROSI.test(zd) || WYCHODZI.test(zd) || niemilo(zd)) return null; const w = id ? PO_ID.get(id) : oCzym(zd); if (!w || cisza(m, w)) return null;
  if (w.id === 'zwierzak' && !/\b(?:mam|mamy|moj\w*|nasz\w*|dostal\w*|kupil\w*|lubi\w*|kocham|ulubion\w*|glask\w*|widzial\w*|spotkal\w*|bylem|bylam|bawi\w*|karmi\w*|u nas)\b/.test(zd)) return null;                                          // „Strażacy uratowali kotka” to nie jest jego kotek
  const s = nowa(m); s.pytan = 0; s.odmowy = 0; const x = pasuje(w.plus, zd, 9), start = w.start.find((t) => !s.uzyte.has(t)); const r = dalej(m, w, x && !s.uzyte.has(x.t) ? reakcja(m, x.t) : start ? reakcja(m, start) : reakcja(m, null)); return r.nastroj === 'smiech' ? { ...r, nastroj: 'radosc' } : r;
}
/** Zwykła odpowiedź z karty („O, piesek!”) otwiera wątek: zapamiętujemy zadane pytanie albo sami pytamy o jedną rzecz. */
export function podepnij(m, r, tekst = '') {
  if (!r || !r.zrodlo) return r; const s = nowa(m), o = dolacz(m, r, tekst); s.rzedu = /\?$/.test(o.tekst) ? (s.rzedu || 0) + 1 : 0; return o;
}
function dolacz(m, r, tekst) {
  if (r.powazne || r.telefon || r.nastroj === 'troska' || /^(?:straznik|czy-zle|przykre|po-alarmie)/.test(r.zrodlo)) { przerwij(m); if (/^(?:przykre|straznik)/.test(r.zrodlo) || r.nastroj === 'troska') nowa(m).smutno = m.nrZdania; if (/\b(?:pies|psa|piesk|kot|chomik|krolik|zwierz)/.test(czysto(tekst)) || SMUTNE.test(czysto(tekst))) nowa(m).bezZwierzat = true; return r; }
  if (r.zrodlo.startsWith('watek:') || r.koniec || r.potem || r.wybor || r.tlum || !wolno(m) || (m.czeka && m.czeka.typ !== 'rozmowka') || m.czeka?.tematWymiany) return r;
  const zd = czysto(tekst), l = TEMATY.filter((t) => t.zr?.test(r.zrodlo)), trwaW = trwa(m) && m.watki.t, zeSlow = /^(?:codzienne:(?:lubi|ma|dostal|bawi|robi)|opowiada:(?:ulubione|zajecie|umiem-to|bylo-super|wolne|ma-cos)$|echo$)/.test(r.zrodlo) && oCzym(zd);
  const w = zeSlow || (l.includes(trwaW) || (trwaW && r.zrodlo === 'gadka:op-imie-zwierzaka') ? trwaW : l.find((t) => pada(t.sl, zd)) || l[0]); if (!w) return r; if (cisza(m, w)) return r;
  const s = nowa(m); s.t = w; s.ostatnio = m.nrZdania; s.krok = null; s.odmowy = 0; s.kart = m.czeka?.r ? m.czeka : null;
  if (m.czeka || /\?$/.test(r.tekst)) { const p = czysto(m.czeka?.pytanie || /[^.!?]*\?$/.exec(r.tekst)?.[0] || ""), k = w.kroki.find((x) => x.znam.includes(p)); s.pytan = 1; if (k) { s.krok = k; s.zadane.add(w.id + k.nr); } return r; }
  const k = nastepny(m, w, null); s.pytan = 0; if (!k || !m.wolnoPytac() || (s.rzedu || 0) >= 2 || r.tekst.length > 180) return r;
  s.krok = k; s.pytan = 1; s.zadane.add(w.id + k.nr); m.pytanPodRzad = (s.rzedu || 0) + 1; const p = wiekowo(m, k.p[0]);
  m.czeka = { typ: 'rozmowka', temat: 'watek:' + w.id, pytanie: p, r: lista(m, OGOLNE), zPytaniem: 1 }; return { ...r, tekst: `${r.tekst} ${p}`, zachec: undefined };
}
