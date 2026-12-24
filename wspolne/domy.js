// „Gdzie żyje tygrys?”, „Co je lew?”, „Jakie zwierzęta żyją w Afryce?”, „Jak się nazywa dziecko krowy?”: zwierzęta na globusie i na obrazku.
// Odpowiada od razu, bez modelu i bez internetu. Zdania: tresci/domy.js, ich źródła: tresci/zrodla.js pod kluczami „dom-…” i „je-…”. Ciekawostki o zwierzętach to zwykłe karty (tresci/wiedza.js).
import { uprosc } from './tekst.js';
import { gdzieW, mow, nazwyW, WYPELNIACZE } from './atlas.js';
import { KRAJE, CZESCI } from '../tresci/kraje.js';
import { CO_JE, CZY_ZJE_CZLOWIEKA, DOMY, GROZNE, KTO_TAM_ZYJE, MALE_ZWIERZETA, MIESZKANIA } from '../tresci/domy.js';
import { SKAD } from '../tresci/zrodla.js';
import { brakLiczby, czyTo, faktIle, ileMa, ileNog, ktoryWiekszy, liczba, ostroznie, znaLiczbe } from './zwierzeta.js';

const ZYJE = /\b(r?zyj[ae]\w*|r?zyl[aiy]?|mieszka\w*|zamieszkuj\w*|wystepuj\w*|pochodz\w*|spotka\w*|zobacz\w*|grasuj\w*)\b/, CZASOWNIK = new RegExp(`^(?:${ZYJE.source.slice(3, -3)})$`);
const GDZIE = /\b(gdzie|skad|(w|na|z) (jakim|jakiej|jakich|jakiego|ktorym|ktorej|ktorych|ktorego))\b/, DOMEK = /\b(dom(ek|ku|ki|kiem|u|y|em)?|gniazd\w*|nor[aey]|legowisk\w*)\b/, JAK = /\b(jak|jaki|jakie|jaka|co to)\b/;
/** „Gdzie są pandy?” i „skąd jest kangur?” pytają o świat, a „gdzie jest miś?” najczęściej o pluszaka. */
const GDZIE_SA = /^((a|no|ej|hej|pandziczku|powiedz|wiesz|mi) )*(gdzie (to )?(sa|jest najwiecej|znajde|mozna znalezc|moge znalezc)|skad (to )?(sa|jest))\b/, NA_MAPIE = /\b(globus\w*|map[aeiy]\w*)\b/, SPI = /\b(spi|spia|chowa\w*|ukrywa\w*|odpoczywa\w*|nocuj\w*)\b/;
/** Własny piesek i zwierzątko z sąsiedztwa to nie pytanie o cały gatunek. */
const SWOJE = /\b(moj\w*|nasz\w*|twoj\w*|mam|mamy|masz|babci|babcia|dziadka|dziadek|cioci|wujka|sasiad\w*|kolezank\w*|koleg\w*)\b/;
const PRZY_ZWIERZETACH = new Set(('skad dzikie dziki dzika dzikich dzikim wolnosci naturze naturalnym naturalnie srodowisku prawdziwe prawdziwy prawdziwa najwiecej najczesciej zwykle najchetniej glownie zwierze zwierzeta zwierzat zwierzatka zwierzaki zwierzaka mozna moge moga zima zime zimie lato lato latem lecie ' +
  'dom domek domku domki domu domy gniazdo gniazda gniazd nora nory nore legowisko ma maja swoj swoje swoja swojego robi robia buduje buduja wszystkie wszystkich rozne duzo inne afryki azji australii europy polski znalezc znajde znasz znam jakies jakis sobie ogole tylko chyba moze podobno zawsze wlasny wlasna jakich jakiego jakiej ktorych ktorego ktorej krajach kontynentach miejscach miejscu zwierzetach zwierzetami taki taka takie takich duze duzy duza duzych male maly malych wielkie wielki').split(' '));
const slowa = (tok0) => tok0.flatMap((s) => s.split(/[^a-z0-9]/)).filter(Boolean);

/** Zwierzęta nazwane w zdaniu, w jego kolejności. Dokładniejsza nazwa wygrywa: „panda czerwona” to nie „panda”, a „dziki” obok innego zwierzęcia to przymiotnik. */
function zwierzeta(tok) {
  const l = Object.entries(DOMY).map(([id, x]) => ({ id, u: gdzieW(x.w, tok) })).filter((h) => h.u);
  const w = l.filter((a, i) => !l.some((b, j) => i !== j && a.u.every((n) => b.u.includes(n)) && (b.u.length > a.u.length || j < i))).sort((a, b) => Math.min(...a.u) - Math.min(...b.u));
  if (w.length === 1 && w[0].id === 'niedzwiedz' && tok.some((s) => /^(biegun|arkty|antarkty)/.test(s))) return [{ ...w[0], id: 'niedzwiedz-polarny' }]; return w.length > 1 ? w.filter((a) => a.id !== 'dzik' || tok[a.u[0]] !== 'dziki') : w;
}
/** „w stajni”, „w kurniku”: { id: kto tam mieszka, u } albo undefined. */
const mieszkanie = (tok) => Object.keys(MIESZKANIA).map((id) => ({ id, u: gdzieW(MIESZKANIA[id], tok) })).find((h) => h.u);
/** Czy w zdaniu nie zostało nic, czego nie rozumiemy? „Gdzie mieszka świnka Peppa?” to nie pytanie o chlewik. */
const wszystkoJasne = (tok, uzyte) => tok.every((s, i) => uzyte.has(i) || WYPELNIACZE.has(s) || PRZY_ZWIERZETACH.has(s) || CZASOWNIK.test(s));
const numery = (...l) => new Set(l.flat().flatMap((h) => h.cale || h.u || []));

// ------------------------------------------------------------------ gdzie mieszka jedno zwierzę

const krajeCzesci = (k) => [...Object.keys(KRAJE).filter((x) => KRAJE[x][4] === k), ...(k === 'F' ? ['EH'] : [])];
export function globusDomu({ n, g }) {
  const kraje = [...new Set([...(g.cz || []).flatMap(krajeCzesci), ...(g.k || [])])], nazwy = [...(g.cz || []).map((k) => CZESCI[k][0]), ...(g.k || []).filter((k) => KRAJE[k]).map((k) => KRAJE[k][0])];
  const srodek = g.s || (g.cz?.length === 1 ? CZESCI[g.cz[0]][2] : !kraje.length && g.m ? g.m.slice(1) : null);
  return { typ: 'globus', ...(kraje.length === 1 ? { kraj: kraje[0] } : kraje.length ? { kraje } : {}), ...(g.m ? { znak: g.m.slice(1), napis: g.m[0] } : {}), ...(srodek ? { srodek, zoom: g.z || 1.25 } : {}), ...(g.kreci ? { obrot: 9 } : {}),
    opis: `Globus. Tu żyją ${n[1]}${nazwy.length || g.m ? ': ' + [...(g.m ? [g.m[0]] : []), ...nazwy].slice(0, 5).join(', ') : ''}` };
}
const jedenKraj = (x) => (x.g && !x.g.cz && x.g.k?.length === 1 && KRAJE[x.g.k[0]] ? x.g.k[0] : null), przycisk = (id) => ({ n: `${DOMY[id].n[0][0].toUpperCase()}${DOMY[id].n[0].slice(1)} ${DOMY[id].o || '🐾'}`, zrob: 'dom:' + id });
const INNE = { n: 'Inne zwierzę 🐾', zrob: 'zwierze' };
/** Te dwie odpowiedzi o jedzeniu są kartami, bo mają ciąg dalszy. */
const JE_W_KARCIE = { panda: 'co jedzą pandy', zolw: 'co jedzą żółwie' };
const LICZBY = [['w', 'Ile waży? ⚖️'], ['l', 'Ile żyje? 🎂'], ['v', 'Jak szybko? 💨'], ['d', 'Ile mierzy? 📏']];
/** Pod odpowiedzią są najwyżej trzy przyciski: to, czego o tym zwierzęciu jeszcze nie było, i losowe inne zwierzę. `teraz`: o czym właśnie była mowa, żeby „a lew?” dostało to samo o lwie. */
function obok(m, id, teraz) {
  const x = DOMY[id], kod = jedenKraj(x), od = LICZBY.findIndex(([co]) => co === teraz), ile = [...LICZBY.slice(od + 1), ...LICZBY.slice(0, Math.max(od, 0))].find(([co]) => znaLiczbe(id, co)), l = [
    (od >= 0 || teraz === 'je') && ile && { n: ile[1], zrob: `ile:${id}:${ile[0]}` }, teraz !== 'ciekawe' && m.znaCiekawostke(x.n[0]) && { n: 'Ciekawostka ✨', zrob: 'ciekawe:' + id }, teraz !== 'je' && { n: 'Co je? 😋', zrob: 'je:' + id },
    teraz !== 'dom' ? { n: `Gdzie mieszka? ${x.g ? '🌍' : '🏡'}`, zrob: 'dom:' + id } : kod && { n: `${KRAJE[kod][0]} 🌍`, zrob: 'kraj:' + kod }].filter(Boolean);
  return { typ: 'atlas', co: 'dom', dom: id, teraz, kod: teraz === 'dom' ? kod : null, wybor: [...l.slice(0, 2), INNE] };
}
function oDomu(m, id, przed = '') { const x = DOMY[id]; return mow(m, przed + x.t, { zrodlo: 'dom:' + id, gest: 'glowka', obrazek: x.o || null, ekran: x.g ? globusDomu(x) : x.o ? { typ: 'obrazek' } : undefined, czeka: obok(m, id, 'dom') }); }
function coJe(m, id, przed = '', po = '') {
  if (JE_W_KARCIE[id]) return m.opowiedzO(JE_W_KARCIE[id], przed.trim(), {});
  const x = DOMY[id]; return mow(m, przed + CO_JE[id] + po, { zrodlo: 'je:' + id, gest: 'glowka', obrazek: x.o || null, ekran: x.o ? { typ: 'obrazek' } : x.g ? globusDomu(x) : undefined, czeka: obok(m, id, 'je') });
}
/** Karta ➜ zwierzę, gdy nazywają się inaczej. */
const KARTA_O = { pszczoly: 'pszczola', ryby: 'ryba', 'ryby-spia': 'ryba', ptaki: 'ptak', karmnik: 'ptak', 'krowa-mleko': 'krowa', swinka: 'swinia', najszybsze: 'gepard', 'niedzwiedz-brunatny': 'niedzwiedz', 'kot-mruczy': 'kot', 'pies-ogon': 'pies', 'pies-szczeka': 'pies', 'flaming-noga': 'flaming', 'nozki-pajaka': 'pajak', 'hipopotam-plywa': 'hipopotam', 'slon-plywa': 'slon', 'slon-traba': 'slon', 'slon-uszy': 'slon', 'zolw-skorupa': 'zolw', 'lew-grzywa': 'lew', 'krokodyl-zeby': 'krokodyl', 'krowa-zoladek': 'krowa', 'nietoperz-krew': 'nietoperz', 'kot-plywa': 'kot', 'wielblad-garby': 'wielblad', 'ptaki-spiewaja': 'ptak', 'karmienie-kaczek': 'kaczka', 'wilk-wyje': 'wilk', 'tygrys-paski': 'tygrys', 'kangur-skacze': 'kangur', 'krol-zwierzat': 'lew', alpaka: 'lama' };
/** Po ciekawostce o zwierzęciu: przyciski „Co je?” i „Gdzie mieszka?”, a jeśli nie mamy obrazka, to od razu globus. Null: karta nie jest o zwierzęciu. */
export function poKarcie(m, k) { const id = KARTA_O[k.id] || (Object.hasOwn(DOMY, k.id) ? k.id : null); return id && { ekran: !k.o && DOMY[id].g ? globusDomu(DOMY[id]) : undefined, czeka: obok(m, id, 'ciekawe') }; }
/** „Gdzie żyją lwy i tygrysy?”: o każdym jedno zdanie, a przycisk prowadzi do globusa z tym zwierzęciem. */
function kilkaDomow(m, l, przed = '') {
  const pierwsze = (t) => /^.+?[.!?](?= |$)/.exec(t)[0], x = DOMY[(l.find((id) => DOMY[id].g) || l[0])];
  return mow(m, [przed, ...l.map((id) => pierwsze(DOMY[id].t))], { zrodlo: 'dom:' + l[0], gest: 'glowka', obrazek: l.map((id) => DOMY[id].o).filter(Boolean), ekran: x.g ? globusDomu(x) : undefined, czeka: { typ: 'atlas', co: 'dom', dom: l[0], kod: null, wybor: l.map(przycisk) } });
}

// ------------------------------------------------------------------ kto mieszka w tym miejscu

/** Miejsce, które na pewno zgadza się z naszą odpowiedzią: „Czy w Polsce żyją bobry?” zaczyna się wtedy od „Tak!”. Przy innych miejscach mówimy tylko, gdzie to zwierzę żyje, bo nasze listy krajów są krótsze niż świat. */
const WLASNE = /^(baltyk|tatr|karpat|bieszczad|himalaj|alp[aey])/;                          // „Czy w Bałtyku są rekiny?”: przy morzach i górach z nazwy „Tak!” pada tylko wtedy, gdy sami o nich mówimy
const naPewno = (id, k, tok) => { const n = tok.find((s) => WLASNE.test(s)); return n ? uprosc(DOMY[id].t).includes(WLASNE.exec(n)[1].slice(0, 6)) : jestTam(id, k); };
const jestTam = (id, k) => { const g = DOMY[id].g || {}; return !!KTO_TAM_ZYJE[k]?.z.includes(id) || (CZESCI[k] ? !!(g.cz?.includes(k) || g.k?.some((x) => x !== 'RU' && KRAJE[x]?.[4] === k)) : !!g.k?.includes(k)); };
const lista = (l) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' i ' + l.at(-1));
/** Klucz z KTO_TAM_ZYJE albo kod kraju, o którym mowa w zdaniu, i numery użytych słów. */
function gdzieTo(tok) {
  const l = Object.entries(KTO_TAM_ZYJE).map(([k, x]) => ({ k, p: x.naKoncu || 0, u: x.w && gdzieW(x.w, tok) })).filter((h) => h.u).sort((a, b) => a.p - b.p || b.u.length - a.u.length), n = nazwyW(tok, { mocne: true });
  if (l.length && !n.some((h) => (h.r === 'kraj' && h.k !== 'PL') || (l[0].p && h.r !== 'nic'))) return { k: l[0].k, u: numery(...l, n) };
  const kraj = n.filter((h) => h.r === 'kraj'), czesc = n.filter((h) => h.r === 'czesc'), h = kraj.length === 1 ? kraj[0] : !kraj.length && czesc.length === 1 ? czesc[0] : null; return h && n.length <= 2 ? { k: h.k === 'AU' ? 'O' : h.k === 'US' && tok.some((s) => /^amery[kc]/.test(s)) ? 'N' : h.k, u: numery(...l, n) } : null;      // „w Ameryce” to dla dziecka kontynent
}
function ktoTam(m, k, wstep = '') {
  const kr = KRAJE[k], ile = (id) => (DOMY[id].g.cz ? 99 : 0) + DOMY[id].g.k.length; let x = KTO_TAM_ZYJE[k], tam = x ? x.z.filter((id) => DOMY[id]) : Object.keys(DOMY).filter((id) => DOMY[id].g?.k?.includes(k)).sort((a, b) => ile(a) - ile(b));      // najpierw te, które mieszkają prawie tylko tam
  if (!x && !tam.length) { const c = kr?.[4]; if (!'EAFS'.includes(c || '-')) return null; x = KTO_TAM_ZYJE[c]; wstep = `${kr[0]}? To kraj ${CZESCI[c][1]}. `; tam = x.z; }      // „Jakie zwierzęta żyją w Niemczech?”: o samych Niemczech nic nie mamy, za to o Europie tak
  const ekran = CZESCI[k] ? { typ: 'globus', srodek: CZESCI[k][2], zoom: k === 'E' ? 2.4 : 1.25, opis: `Globus. Widać: ${CZESCI[k][0]}` } : kr ? { typ: 'globus', kraj: k, flaga: k, opis: `Globus. Zaznaczony kraj: ${kr[0]}` } : undefined;
  return mow(m, x ? wstep + x.t : `${kr[0]}! Żyją tam na przykład ${lista(tam.slice(0, 4).map((id) => DOMY[id].n[1]))}.`, { zrodlo: 'dom:kto-' + k, gest: 'glowka', obrazek: x?.o || null, ekran, czeka: { typ: 'atlas', co: 'dom', kto: k, kod: kr ? k : null, wybor: [...m.mieszaj(tam).slice(0, tam.length > 1 ? 2 : 1).map(przycisk), ...(tam.length ? [] : [INNE])] } });
}

// ------------------------------------------------------------------ co je

const LICZBA_POJ = /^(je|jada|zjada|zajada|wcina|zywi|odzywia|poluje|zje|pije)$/, JE = /^(je|jedza|jada|jadaja|zjada|zjadaja|zajada|zajadaja|wcina|wcinaja|jesc|zjesc|zywi|zywia|odzywia|odzywiaja|poluje|poluja|zje|zjedza)$/, PIJE = /^(pije|pija|pic|wypic)$/, KARMI = /^(na|do)?karmi(c|my|sz)?$|^dokarmia(c|my)?$|^(dac|dawac|dam|dajemy)$/;
const PRZY_JEDZENIU = new Set('czym czego one on ona ono oni lubi lubia uwielbia uwielbiaja najbardziej najczesciej zazwyczaj codziennie dziennie dzien dnia noc nocy rano wieczorem sniadanie obiad kolacje podwieczorek jedzenie jedzenia jedzonko pokarm pokarmu ulubione ulubiony wlasciwie powinien powinna powinny wtedy zoo wsi gospodarstwie bardzo'.split(' '));
/** Zwierzęta, które mieszkają z ludźmi: „co je mój pies?” to pytanie o psy. */
const DOMOWE = new Set(['pies', 'kot', 'krolik', 'chomik', 'swinka-morska', 'papuga', 'zolw', 'ryba', 'kon', 'krowa', 'swinia', 'kura', 'owca', 'koza']), LUDZI = /\b(ludzi|czlowieka|dzieci|dziecko|dziecka|mnie|nas|cie|ciebie|kogos|osobe)\b/;
/** „Co zjada myszy?”, „co je krowę?”: mysz i krowa są tu zjadane, a nie głodne. */
function zjadane(id, s) { const [j, d] = DOMY[id].n.map((t) => uprosc(t).split(' ')[0]); return !!s && s !== j && (s === d || (!/a$/.test(j) && /a$/.test(s)) || (/a$/.test(j) && /e$/.test(s))); }
/** Czy zdanie o jedzeniu samo mówi, że to zwierzę je tę rzecz? Tylko wtedy pada „Tak!”. „Nie” nigdy, bo nasze listy są krótsze niż prawdziwe menu. */
const napewnoJe = (id, co) => { const rdzen = co.slice(0, co.length > 5 ? -2 : -1); return co.length > 3 && uprosc(CO_JE[id] || '').split(/[.!?]/).filter((z) => new RegExp(`\\b${rdzen}[a-z]{0,4}\\b`).test(z)).some((z) => !/\b(nie|nigdy|szkodz\w*)\b/.test(z)); };
/** „Co je lew?”, „Czym żywi się jeż?”, „Czy koala je liście?”, „Co dać psu?”. `l`: zwierzęta z pytania, `pyta`: zdanie z pytajnikiem. Null: chodzi o coś innego. */
function oJedzeniu(m, tok, l, pyta) {
  const q = tok.join(' '), a = l[0], karmi = tok.some((s) => KARMI.test(s)), pije = tok.some((s) => PIJE.test(s)), co = /\b(co|czym|czego|ile)\b/.test(q), czy = !co && (pyta || /\bczy\b/.test(q));
  if (!a || !(karmi || pije || tok.some((s) => JE.test(s))) || !(co || czy) || /\b(kto|kogo|dlaczego|czemu|kiedy|gdzie|skad|jak|po co|boj\w*|ludzie|czlowiek|pandziczek)\b/.test(q)) return null;
  const s = tok[Math.min(...a.u)], zdanie = CO_JE[a.id] || '', moje = SWOJE.test(q); if (moje && !DOMOWE.has(a.id)) return null;
  if (!karmi && (/\b(moge|mozna|mozemy|wolno|chce|lubie|lubisz|wolisz|bede|musze|umiem)\b/.test(q) || (tok.some((x) => LICZBA_POJ.test(x)) && zjadane(a.id, s)))) return null;      // „czy można jeść ślimaki?” i „co zjada myszy?”
  if ((pije && !['kot', 'jez'].includes(a.id)) || ((karmi || /\b(chleb|bul(k|ecz)|okruszk)/.test(q)) && ['ptak', 'kaczka', 'labedz'].includes(a.id)) || (/\bile\b/.test(q) && !/kilogram|ton dzien|raz na/.test(uprosc(zdanie)))) return null;      // karmienie ptaków i kaczek ma własne karty
  const inne = tok.filter((x, i) => !a.u.includes(i) && !(JE.test(x) || PIJE.test(x) || KARMI.test(x) || PRZY_JEDZENIU.has(x) || WYPELNIACZE.has(x) || PRZY_ZWIERZETACH.has(x) || (moje && SWOJE.test(x))));
  if (czy && GROZNE.has(a.id) && LUDZI.test(q)) return mow(m, CZY_ZJE_CZLOWIEKA, { zrodlo: 'je:' + a.id, nastroj: 'pogoda', gest: 'kiwnij', czeka: obok(m, a.id, 'je') });
  if (inne.length > (czy ? 3 : 0)) return null;                                                          // „Co je świnka Peppa?”
  const tak = czy && !karmi && !/\bmoz\w*\b/.test(q) && inne.length === 1 && napewnoJe(a.id, inne[0]) ? 'Tak! ' : '';
  return coJe(m, a.id, tak, karmi && !/doros|weterynarz/.test(uprosc(zdanie)) ? (DOMOWE.has(a.id) ? ' Zanim dasz coś zwierzakowi, zawsze zapytaj dorosłego!' : ' Dzikich zwierząt sami nie karmimy, więc najpierw zapytaj dorosłego.') : '');
}

/** „Co zjada myszy?”, „Kto je żaby?” Odpowiedź układa się z tego, co sami mówimy o jedzeniu innych zwierząt. */
function ktoZjada(m, tok, l) {
  const q = tok.join(' '), a = l[0]; if (l.length !== 1 || DOMOWE.has(a.id) && !['ryba', 'krolik'].includes(a.id) || SWOJE.test(q) || !/^((a|no|hej|powiedz|wiesz) )*(co|kto|jaki\w* zwierz\w+) (lubi )?(je|jesc|jedza|zjada|zjadaja|poluj[ea] na)\b/.test(q)) return null;
  if (!zjadane(a.id, tok[Math.min(...a.u)]) && !/\b(kto|poluj[ea])\b/.test(q)) return null; const s = uprosc(DOMY[a.id].n[1]).split(' ')[0], kto = Object.keys(CO_JE).filter((id) => id !== a.id && !DOMOWE.has(id) && napewnoJe(id, s)); if (!kto.length || !wszystkoJasne(tok, new Set([...a.u, ...tok.flatMap((x, i) => (/^(je|jesc|jedza|zjada\w*|poluj[ea]|lubi)$/.test(x) ? [i] : []))]))) return null;
  const x = m.mieszaj(kto).slice(0, 3); return mow(m, `Na ${DOMY[a.id].n[1]} ${x.length > 1 ? 'polują na przykład' : 'polują między innymi'} ${lista(x.map((id) => DOMY[id].n[1]))}.`, { zrodlo: 'je:' + x[0], gest: 'glowka', obrazek: x.map((id) => DOMY[id].o).filter(Boolean), czeka: { typ: 'atlas', co: 'dom', dom: x[0], teraz: 'je', kod: null, wybor: x.map(przycisk) } });
}

// ------------------------------------------------------------------ pytanie dziecka

const ULUBIONE = /^((a|no|tak|hej|pandziczku|ja) )*((mo(j\w*|im|ich) )?ulubion\w+ (moj\w* )?zwierz\w*( moj\w*)?( to| jest| sa)?|najbardziej lubie|najbardziej kocham|uwielbiam|lubie)\b/, NA_PEWNO_WIELE = /^(lubie|uwielbiam)\b/;
/** „Moje ulubione zwierzę to lew”, „Najbardziej lubię delfiny”, a także samo „lew”, gdy Pandziczek o to zapytał. */
function ulubione(m, tok, q, l) {
  const pytal = /^(ulubione-zwierze|co-wolisz)$/.test(m.echo?.temat || ''); if (l.length !== 1 || !(pytal || ULUBIONE.test(q)) || /\bnie\b/.test(q)) return null; const x = DOMY[l[0].id], u = new Set([...l[0].u, ...tok.flatMap((s, i) => (/^(ulubion|moj|moim$|moich$|najbardziej|lubie|kocham|uwielbiam|zwierz|ja$|bardzo$|chyba$)/.test(s) ? [i] : []))]);
  if (!wszystkoJasne(tok, u) || (NA_PEWNO_WIELE.test(q) && (['ryba', 'kura'].includes(l[0].id) || tok[l[0].u[0]] !== uprosc(x.n[1]).split(' ')[0]))) return null;      // „lubię rybę” mówi się przy obiedzie
  return m.opowiedzO(x.n[0], 'Ooo, świetny wybór!', {}) || oDomu(m, l[0].id, 'Ooo, świetny wybór! ');
}
/** „Lubisz koty?” i „Co wolisz, psy czy koty?”: Pandziczek też ma swoje zdanie. */
function czyLubisz(m, tok, q, l) {
  const jasno = () => wszystkoJasne(tok, new Set([...numery(l), ...tok.flatMap((s, i) => (/^(lubisz|wolisz|bardziej|kogo|ktor\w+|albo)$/.test(s) ? [i] : []))])); if (!/\b(lubisz|wolisz)\b/.test(q) || !jasno()) return null;
  if (l.length === 1 && /\blubisz\b/.test(q)) return m.opowiedzO(DOMY[l[0].id].n[0], 'Pewnie, że lubię!', {}) || oDomu(m, l[0].id, 'Pewnie, że lubię! ');
  return l.length === 2 ? mow(m, `Ojej, nie umiem wybrać! Lubię i ${DOMY[l[0].id].n[1]}, i ${DOMY[l[1].id].n[1]}.`, { zrodlo: 'o-mnie:co-wolisz', nastroj: 'smiech', gest: 'glowka', obrazek: l.map((h) => DOMY[h.id].o).filter(Boolean), p: 'A co ty wolisz?', czeka: { typ: 'rozmowka', temat: 'co-wolisz', zPytaniem: 1 } }) : null;
}
/** „Jak się nazywa dziecko krowy?”, „Jak mówimy na małego konia?” */
const MALUCH = /\b(dziecko|dzieci|dziecka|dzidzius\w*|mal[aey]|malego|malej|malutk\w*|mlod[aey]|mlodego|maluch\w*)\b/;
const maluch = (m, q, l) => (l.length === 1 && MALE_ZWIERZETA[l[0].id] && /^((a|no|ej|hej|pandziczku|powiedz|wiesz|mi) )*jak\b.*\b(nazyw\w*|mowi\w*)\b/.test(q) && MALUCH.test(q) && !SWOJE.test(q) ? mow(m, MALE_ZWIERZETA[l[0].id], { zrodlo: 'dom:male-' + l[0].id, gest: 'glowka', obrazek: DOMY[l[0].id].o || null, ekran: DOMY[l[0].id].o ? { typ: 'obrazek' } : undefined, czeka: obok(m, l[0].id, 'male') }) : null);
/** „Kto wygra, lew czy krokodyl?” Lew z tygrysem ma własną kartę. */
const ktoWygra = (m, q, l) => (l.length === 2 && /\b(wygra\w*|pokona\w*|silniejsz\w*|mocniejsz\w*)\b/.test(q) && !(l.some((h) => h.id === 'lew') && l.some((h) => h.id === 'tygrys')) ? kilkaDomow(m, l.map((h) => h.id), 'Kto by wygrał, tego nie wiem! Za to wiem, gdzie mieszkają.') : null);

/** Odpowiedź o zwierzętach albo null, gdy pytanie jest o czymś innym. `tok0`: słowa zdania bez ogonków, `spi`: drugie podejście („Gdzie śpi lis?”), `pyta`: zdanie z pytajnikiem. */
export function dom(m, tok0, spi = false, pyta = false) {
  const tok = slowa(tok0), q = tok.join(' '); if (!tok.length || tok.length > 12) return null;
  const l = zwierzeta(tok); if (l.length && !spi) { const r = ulubione(m, tok, q, l) || czyLubisz(m, tok, q, l) || oJedzeniu(m, tok, l, pyta) || ktoZjada(m, tok, l) || maluch(m, q, l) || ktoWygra(m, q, l) || ktoryWiekszy(m, tok, q, l) || ileMa(m, tok, q, l, obok) || ileNog(m, tok, q, l, obok); if (r) return r; }
  if (!spi) { const r = czyTo(m, tok, q, l, pyta, obok) || ostroznie(m, tok, q, l, pyta, obok); if (r) return r; } if (SWOJE.test(q)) return null;
  const n = nazwyW(tok, { mocne: true }), zyje = ZYJE.test(q), sa = GDZIE_SA.test(q);
  if (l.length && /\bskad\b/.test(q) && l.some((h) => !DOMY[h.id].g)) return null;                      // „skąd są psy?” to pytanie o wilki, a nie o budę
  if (spi) { const b = brakLiczby(m, tok, q, l, obok); if (b) return b; const u = tok.flatMap((s, i) => (SPI.test(s) ? [i] : [])); return l.length === 1 && /\bgdzie\b/.test(q) && u.length && wszystkoJasne(tok, new Set([...numery(l), ...u])) ? oDomu(m, l[0].id) : null; }
  const jakie = /\bjak(ie|i|a)\b/.test(q), czy = (/\bczy\b/.test(q) || jakie) && !GDZIE.test(q), bez = l.length === 1 ? tok.map((s, i) => (l[0].u.includes(i) ? '-' : s)) : tok, gdzie = czy && l.length === 1 ? gdzieTo(bez) || mieszkanie(bez) : null;
  if (l.length && l.length < 4 && ((GDZIE.test(q) && (zyje || DOMEK.test(q))) || (JAK.test(q) && DOMEK.test(q)) || (czy && (jakie ? DOMY[l[0].id].g && gdzie && naPewno(l[0].id, gdzie.k, tok) : zyje || (gdzie && /\b(sa|jest)\b/.test(q)))) || NA_MAPIE.test(q) || (sa && !l.some((h) => DOMY[h.id].swoje || (h.id === 'niedzwiedz' && tok.some((s) => /^mis/.test(s))))))) {
    if (!wszystkoJasne(tok, new Set([...numery(l, n), ...(gdzie?.u || [])]))) return null; return l.length > 1 ? kilkaDomow(m, l.map((h) => h.id)) : oDomu(m, l[0].id, !jakie && gdzie && (gdzie.id === l[0].id || naPewno(l[0].id, gdzie.k, tok)) ? 'Tak! ' : '');
  }
  const zwierz = /\bzwierz\w*\b/.test(q), [, , , kto] = /^((a|no|ej|hej|pandziczku|powiedz|wiesz|mi) )*(co|kto)\b/.exec(q) || []; if (l.length || !(zwierz || (kto && zyje))) return null;
  const pokoj = mieszkanie(tok); if (pokoj && zyje && wszystkoJasne(tok, numery(pokoj))) return oDomu(m, pokoj.id);
  const tu = gdzieTo(tok); if (!tu && zwierz && /\b(znasz|opowiedz|opowiesz)\b/.test(q) && wszystkoJasne(tok, new Set())) return m.zacznij('zwierze'); if (!tu || (!zwierz && ((KRAJE[tu.k] && kto === 'kto') || tu.k === 'domowe' || tu.k === 'dzikie')) || !wszystkoJasne(tok, tu.u)) return null;
  return ktoTam(m, tu.k, !zwierz && kto === 'kto' && 'FAENSO'.includes(tu.k) ? 'Ludzie i mnóstwo zwierząt! ' : '');
}

/** Przyciski: „dom:lew”, „je:lew”, „ile:lew:w”, „ciekawe:lew”, „kto:F” i „zwierze” (losowe). */
export function domZabawa(m, nazwa) {
  const [co, k, c] = nazwa.split(':'); if (co === 'ile') return liczba(m, k, c, obok); if (co === 'dom' && DOMY[k]) return oDomu(m, k); if (co === 'je' && DOMY[k]) return coJe(m, k); if (co === 'kto' && k) return ktoTam(m, k);
  if (co === 'ciekawe' && DOMY[k]) return m.opowiedzO(DOMY[k].n[0], '', {}) || domZabawa(m, 'zwierze');
  return nazwa === 'zwierze' ? oDomu(m, m.zWorka('domy', Object.keys(DOMY).filter((id) => DOMY[id].g))) : null;
}
/** Na ekranie jest jakieś zwierzę: „a lew?”, „a co je?”, „a gdzie mieszka?”, „inne zwierzę”, „a w Australii?”, „a coś ciekawego?”. Null: niech spróbuje atlas albo reszta. */
/** „A lew?” to dopytanie, a „Opowiedz o lwie”, „Pokaż mi lwa” i „Jak duży jest lew?” to pełne, nowe pytania. */
const PELNE = /\b(pokaz\w*|narysuj\w*|chce|chcialb\w*|mam|mial[ae]m|lubie|kocham|widzial\w*|byl[aoiy]?|opowie\w*|powiedz|znasz|lubisz|widzisz|wyglada\w*|robi\w*|gdzie|ile|dlaczego|czemu|po co|kiedy|jaki|jaka|jakie|duz[yae]|kto|co (?!z\b|ze\b))|\bjak\b(?! (z|ze)\b)|\bczy \w+( \w+)? to \w+/;
const O_PANDZICZKU = /\b(mieszkasz|zyjesz|spisz|jesz|wazysz|biegasz|mierzysz|pandziczek|ty czy ja|to ty)\b/;
export function domWToku(m, c, tok0, pyta = false) {
  const tok = slowa(tok0), q = tok.join(' '), l = zwierzeta(tok), skrot = !PELNE.test(q); if (tok.length > 7 || SWOJE.test(q) || O_PANDZICZKU.test(q)) return null;      // „gdzie ty mieszkasz?” to nie pytanie o słonia
  if (c.dom && !l.length) {
    const to = [{ id: c.dom, u: [] }], r = oJedzeniu(m, tok, to, pyta) || ileMa(m, tok, q, to, obok) || ileNog(m, tok, q, to, obok) || czyTo(m, tok, q, [], pyta, obok, c.dom) || ostroznie(m, tok, q, to, pyta, obok) || brakLiczby(m, tok, q, to, obok); if (r) return r;
    if (/\bgdzie\b/.test(q) && (ZYJE.test(q) || DOMEK.test(q) || SPI.test(q)) && tok.every((s) => WYPELNIACZE.has(s) || PRZY_ZWIERZETACH.has(s) || PRZY_JEDZENIU.has(s) || CZASOWNIK.test(s) || SPI.test(s))) return oDomu(m, c.dom);
  }
  if (c.dwa && !l.length) { const obaj = c.dwa.map((id) => ({ id, u: [] })), r = ktoryWiekszy(m, tok, q, obaj) || brakLiczby(m, tok, q, obaj, obok); if (r) return r; }                     // „Co jest większe, słoń czy żyrafa?”, „a kto szybciej biega?”
  if (tok.length > 5) return null;
  if (c.pyt && skrot && l.length < 2 && tok.length < 5) { const t = [...c.pyt[0], ...tok.filter((s) => !/^(a|i|no|to|jest|czy|tez|taki|taka)$/.test(s)), ...c.pyt[1]], q1 = t.join(' '), r = czyTo(m, t, q1, zwierzeta(t), true, obok) || ostroznie(m, t, q1, zwierzeta(t), true, obok) || ileNog(m, t, q1, zwierzeta(t), obok, true); if (r) return r; }      // „Czy delfin to ryba?”, „a wieloryb?”
  if (l.length === 1 && skrot && wszystkoJasne(tok, new Set([...numery(l), ...tok.flatMap((s, i) => (/^(co|z|ze)$/.test(s) ? [i] : []))]))) { const id = l[0].id; return (c.teraz === 'je' ? coJe(m, id) : liczba(m, id, c.teraz, obok)) || oDomu(m, id); } if (l.length) return null;      // „Ile waży słoń?”, „a lew?”
  if (/\b(inn[eay]|nastepn[ey]|kolejn[ey]|jeszcze jedno|losuj)\b/.test(q) && wszystkoJasne(tok, new Set(tok.flatMap((s, i) => (/^(inn|nastepn|kolejn|jedno|losuj|zwierz)/.test(s) ? [i] : []))))) return m.zacznij('zwierze');
  if (c.dom && /\b(ciekawostk\w*|wiecej|cos (jeszcze|ciekawego)|co jeszcze|opowiedz)\b/.test(q) && !/\bgdzie\b/.test(q) && tok.every((s) => WYPELNIACZE.has(s) || PRZY_ZWIERZETACH.has(s) || /^(ciekawostk\w*|ciekaw\w*|wiecej|cos|jeszcze|opowiedz|powiedz|o|on|ona|nim|niej|nich|nie|tym|inn\w*)$/.test(s))) return m.znaCiekawostke(DOMY[c.dom].n[0]) ? m.zacznij('ciekawe:' + c.dom) : null;
  const tu = c.kto && gdzieTo(tok); return tu && wszystkoJasne(tok, tu.u) ? ktoTam(m, tu.k) : null;
}
/** „Pokaż mi kapibarę”, gdy obrazka z jej nazwą nie ma: podobny obrazek, a bez niego globus albo chociaż ciekawostka. Null: to nie zwierzę. */
const DOKLADNIE = new Set(['lampart', 'orangutan', 'niedzwiedz-polarny', 'nosorozec', 'kapibara']);
export function pokazZwierze(m, tok0, sam = true) {
  const l = zwierzeta(slowa(tok0)); if (l.length !== 1) return null; const id = l[0].id, x = DOMY[id]; if (x.o) return sam ? m.opowiedzO(x.n[0], DOKLADNIE.has(id) ? `Proszę, oto ${x.n[0]}!` : 'Takiego obrazka nie mam, ale ten jest trochę podobny!', { obrazek: x.o, ekran: { typ: 'obrazek' } }) : null;
  return x.g ? oDomu(m, id, 'Obrazka jeszcze nie mam, ale pokażę ci, gdzie to zwierzę żyje! ') : m.opowiedzO(x.n[0], 'Obrazka jeszcze nie mam, ale coś o tym wiem!', {});
}
/** Klucze źródeł do „skąd to wiesz?”: „dom:lew” ma swoje, a „dom:kto-F” te od wymienionych zwierząt. */
export const zrodlaDomu = (id) => (id.startsWith('kto-') ? [...new Set((KTO_TAM_ZYJE[id.slice(4)]?.z || Object.keys(DOMY).filter((x) => DOMY[x].g?.k?.includes(id.slice(4)))).flatMap((x) => SKAD['dom-' + x] || []))] : SKAD['dom-' + id] || []);
/** Dla modelu: pewne zdania o domach i jedzeniu zwierząt z pytania („Dlaczego pandy mieszkają w Chinach?”, „Dlaczego lew nie je trawy?”). */
export function faktyDomow(tekst, ile = 2) {
  const tok = uprosc(tekst).replace(/[^a-z0-9 ]/g, ' ').split(' ').filter(Boolean), q = tok.join(' '), l = zwierzeta(tok).slice(0, ile);
  return [...l.map((h) => (SWOJE.test(q) ? null : faktIle(q, h.id))).filter(Boolean), ...(tok.some((s) => JE.test(s) || KARMI.test(s)) ? l.map((h) => CO_JE[h.id]).filter(Boolean) : []), ...(SWOJE.test(q) || !(ZYJE.test(q) || GDZIE.test(q)) ? [] : l.map((h) => DOMY[h.id].t))].slice(0, ile);
}
