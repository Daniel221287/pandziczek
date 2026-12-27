// Atlas Pandziczka: stolice, flagi, kraje, miasta, słynne miejsca i rekordy świata.
// Odpowiada od razu, bez modelu i bez internetu, a w polu `ekran` mówi, co pokazać: globus, flagę albo porównanie.
import { uprosc, slownie, odmien, odmowa } from './tekst.js';
import { KRAJE, KRAINY, CZESCI, STOLICA_W_ZDANIU, PRZYMIOTNIKI } from '../tresci/kraje.js';
import { MIASTA, MIEJSCA, WYMOWA } from '../tresci/miejsca.js';
import { REKORDY } from '../tresci/rekordy.js';
import { SASIEDZI } from '../swiat/sasiedzi.js';

// ------------------------------------------------------------------ co dziecko nazwało

const gotowe = new Map(), kompiluj = (w) => { let k = gotowe.get(w); if (!k) gotowe.set(w, k = w.split(';').map((c) => c.split('+').map((g) => g.split('|')))); return k; };
/** Numery słów, które pasują do wzorca (z najdłuższego wariantu), albo null. „;” oddziela warianty, „+” łączy słowa, „|” to albo, „=” znaczy całe słowo. */
export function gdzieW(w, tok) {
  let naj = null;
  for (const grupy of kompiluj(w)) {
    const u = [], ok = grupy.every((g) => { const i = tok.findIndex((s, n) => !u.includes(n) && g.some((a) => (a[0] === '=' ? s === a.slice(1) : s.startsWith(a)))); if (i >= 0) u.push(i); return i >= 0; });
    if (ok && u.length > (naj?.length || 0)) naj = u;
  }
  return naj;
}
const AMERYKA = '=ameryka|=ameryki|=ameryce|=ameryke';
const CZESC_W_ZDANIU = { N: AMERYKA + '+polnocn', S: AMERYKA + '+poludniow', E: '=europa|=europy|=europie|=europe', A: '=azja|=azji|=azje', F: '=afryka|=afryki|=afryce|=afryke', O: '=oceania|=oceanii', X: 'antarktyd|antarktyk' };
/** Wszystko, co da się nazwać: rodzaj, klucz, wzorzec i pełna nazwa. Kolejność rozstrzyga, gdy dwie rzeczy pasują do tych samych słów. */
const HASLA = [
  ...MIEJSCA.map((x, i) => ({ r: 'miejsce', k: i, w: x[5], n: x[0] })), ...Object.entries(KRAJE).map(([k, x]) => ({ r: 'kraj', k, w: x[5], n: `${x[0]} ${x[1]}` })), ...Object.entries(KRAINY).map(([k, x]) => ({ r: 'kraj', k, w: x[4], n: `${x[0]} ${x[1]}` })),
  ...Object.entries(CZESC_W_ZDANIU).map(([k, w]) => ({ r: 'czesc', k, w, n: '' })), { r: 'nic', k: '', w: AMERYKA + '+lacinsk|srodkow', n: '' },
  ...Object.entries(STOLICA_W_ZDANIU).map(([k, w]) => ({ r: 'stolica', k, w, n: KRAJE[k]?.[2] || KRAINY[k]?.[2] || '' })), ...MIASTA.map((x, i) => ({ r: 'miasto', k: i, w: x[4], n: x[0] })),
].map((h) => ({ ...h, slowa: uprosc(h.n).split(/[^a-z0-9]+/).filter(Boolean) }));
/** Wzorzec łapie to, co w nazwie najważniejsze: „brytani”. Tu dochodzą pozostałe słowa tej samej nazwy: „Wielką”, „San”, „nad Menem”. */
const caleSlowa = (h, tok) => tok.flatMap((s, i) => (h.u.includes(i) || h.slowa.some((n) => pokrewne(s, n)) ? [i] : []));
function pokrewne(s, n) { if (s === n) return true; let p = 0; while (p < n.length && s[p] === n[p]) p++; return p >= Math.max(4, n.length - 2) && s.length <= p + 3; }      // „wielkiej” i „wielka” tak, „wielbłąd” i „wielka” nie
/** Te nazwy znaczą też coś innego: Kuba i Dominika to imiona, dania stoją na stole, a czad bywa groźny. Liczą się tylko przy słowach o mapie. */
const DWUZNACZNE = new Set(['kraj:CU', 'kraj:DM', 'kraj:ML', 'kraj:DK', 'kraj:TG', 'kraj:TD', 'kraj:NE', 'kraj:JO', 'stolica:AZ', 'stolica:BG', 'stolica:PE', 'stolica:AE',
  ...MIASTA.flatMap((x, i) => (['Łódź', 'Kolonia', 'Zakopane'].includes(x[0]) ? ['miasto:' + i] : [])), ...MIEJSCA.flatMap((x, i) => (['Bali', 'Kreta'].includes(x[0]) ? ['miejsce:' + i] : []))]);
const MOCNE = /\b(s?tolic\w*|flag\w*|choragiew|globus\w*|map[aeiy]\w*|kraj\w*|panstw\w*|lez[yea]\w*|polozon\w*|granic\w*|sasiad\w*|sasiedz\w*|wysp\w*|miast\w*|miescie|kontynent\w*)\b/;
/** Słowa, które nie zmieniają sensu prośby. Jeśli zostaje cokolwiek innego („czy w Egipcie są krokodyle?”), to nie jest pytanie do atlasu. */
export const WYPELNIACZE = new Set(('a i o w we z ze u na do od po ale no ej hej co to ten ta te tego tej jest sa jaki jacy jaka jakie jakim jakiej jak ktory ktora ktore ktorym ktorej gdzie czy za sie mi mnie nam ty ja my tam tu teraz jeszcze raz tez prosze pandziczku pandziczek kto ' +
  'powiedz powiesz opowiedz opowiesz pokaz pokazesz pokazac mozesz moglbys umiesz chce chcemy chcialbym chcialabym zobaczyc zobaczymy zobacze wiedziec dowiedziec znajdz znajdziesz wskaz wskazesz wiesz wiem nie cos ciekawego fajnego mozna warto temat temacie nazywa wyglada lezy leza stoi stoja znajduje znajduja ' +
  'polozony polozona polozone globus globusie globusa globusem zakrec pokrec mapa mape mapie mapy swiat swiata swiecie ziemi kraj kraju kraje krajow panstwo panstwa panstwie panstw miasto miasta miescie wyspa wyspe wyspy wyspie wysp gora gore gory gor rzeka rzeke rzeki plynie plyna wpada jezioro morze morza morzu ocean oceanu oceanie zamek zamku pomnik wodospad ' +
  'pustynia pustynie wulkan kontynent kontynentem kontynencie kontynentu wieza wieze most tak wlasciwie dokladnie naprawde bo zgadnij hm hmm yyy eee').split(' '));
const reszta = (tok, nazwy) => { const u = new Set(nazwy.flatMap((x) => x.cale || x.u)); return tok.filter((s, i) => !u.has(i) && !WYPELNIACZE.has(s)); };

/** [{ r: 'kraj'|'stolica'|'miasto'|'miejsce'|'czesc', k, u: numery słów wzorca, cale: całej nazwy }], w kolejności zdania. Dokładniejsza nazwa wygrywa: „Sudan Południowy” to nie „Sudan”. */
export function nazwyW(tok, { mocne = false, luzno = false } = {}) {
  const l = HASLA.map((h) => ({ ...h, u: gdzieW(h.w, tok) })).filter((h) => h.u).map((h) => ({ ...h, cale: caleSlowa(h, tok) })).filter((h) => (mocne || !DWUZNACZNE.has(h.r + ':' + h.k)) && !(h.k === 'PL' && !mocne && tok[h.u[0]] === 'polski'));      // „polski” to najczęściej lekcja, a nie kraj
  const lepsza = (b, a, wczesniej) => a.u.every((x) => b.cale.includes(x)) && (b.u.length - a.u.length || b.cale.length - a.cale.length || (wczesniej ? 1 : -1)) > 0;
  const w = l.filter((a, i) => !l.some((b, j) => i !== j && lepsza(b, a, j < i))).filter((x) => x.r !== 'nic').sort((a, b) => Math.min(...a.u) - Math.min(...b.u));
  return w.length || !luzno ? w : podobneNazwy(tok);
}
/** Mikrofon w telefonie bywa przygłuchy: „stolica Ustrali” to Australia. Szukamy tylko wtedy, gdy zdanie na pewno jest o mapie. */
let formy = null;
function podobneNazwy(tok) {
  const obie = (o) => Object.entries(o).flatMap(([k, x]) => [x[0], x[1]].map((n) => ({ r: 'kraj', k, n: uprosc(n) })));
  formy ||= [...obie(KRAJE), ...obie(KRAINY), ...Object.entries(KRAJE).filter(([k]) => STOLICA_W_ZDANIU[k]).map(([k, x]) => ({ r: 'stolica', k, n: uprosc(x[2]) })), ...MIASTA.map((x, i) => ({ r: 'miasto', k: i, n: uprosc(x[0]) }))].filter((x) => /^[a-z]{5,}$/.test(x.n));
  return tok.flatMap((s, i) => {
    if (s.length < 4 || WYPELNIACZE.has(s) || MOCNE.test(s)) return []; let naj = 3, kto = [];
    for (const f of formy) { const d = odleglosc(s, f.n, Math.max(s.length, f.n.length) >= 8 ? 2 : 1); if (d < naj) { naj = d; kto = [f]; } else if (d === naj && d < 3) kto.push(f); }
    return new Set(kto.map((f) => f.r + f.k)).size === 1 ? [{ r: kto[0].r, k: kto[0].k, u: [i] }] : [];
  });
}
/** Ile liter trzeba zmienić, dodać albo skreślić; więcej niż `ile` to po prostu 9. */
function odleglosc(a, b, ile) {
  if (Math.abs(a.length - b.length) > ile) return 9; let p = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (Math.min(...q) > ile) return 9; p = q; }
  return p[b.length] > ile ? 9 : p[b.length];
}
const slowaZ = (tekst) => uprosc(tekst).replace(/[^a-z0-9 ]/g, ' ').split(' ').filter(Boolean);

// ------------------------------------------------------------------ odpowiedzi o miejscach

/** Nazwy, które polski głos przeczytałby źle, dostają zapis do czytania: [[Mont Blanc|~Mą Blą]]. */
const DO_WYMOWY = new RegExp(Object.keys(WYMOWA).sort((a, b) => b.length - a.length).join('|'), 'g');
const wymow = (t) => t.split(/(\[\[[^\]]+\]\])/).map((x) => (x.startsWith('[[') ? x : x.replace(DO_WYMOWY, (n) => `[[${n}|~${WYMOWA[n]}]]`))).join('');
export const mow = (m, t, o) => m.mow(wymow(t.filter?.(Boolean).join(' ') ?? t), { zrodlo: 'atlas', nastroj: 'radosc', gest: 'kiwnij', ...o });

/** Jeden zapis dla krajów i krain: nazwa, dopełniacz, stolica, zdanie, kod na mapie, flaga i miejsce stolicy. */
function kr(k) {
  const x = KRAJE[k], y = KRAINY[k];
  return x ? { k, n: x[0], d: x[1], s: x[2], glos: x[3], cz: x[4], zd: x[6], mapa: k, flaga: k, st: k } : y ? { k, n: y[0], d: y[1], s: y[2], glos: y[3], cz: k === 'grenlandia' ? 'N' : 'E', zd: y[5], mapa: y[6], flaga: y[7], st: y[8], kraina: true } : null;
}
const miasto = (x) => (x.glos ? `[[${x.s}|~${x.glos}]]` : x.s), GDZIE_LEZY = { RU: 'w Europie i w Azji', TR: 'w Azji i trochę w Europie', CY: 'na skraju Azji, ale należy do Unii Europejskiej' };
const gdzieLezy = (x) => GDZIE_LEZY[x.k] || CZESCI[x.cz][1];
/** Kraje, o których mówi się w liczbie mnogiej: „Niemcy leżą”, „Włochy mają”. */
const LICZNE = /^(Katowice|Kielce|Niemcy|Czechy|Włochy|Węgry|Chiny|Indie|Stany|Wyspy|Filipiny|Malediwy|Bahamy|Seszele|Komory|Zjednoczone|Antigua|Trynidad|Saint Kitts|Saint Vincent|Bośnia|Trynidad)/;
const stolicaTo = (x) => `Stolicą ${x.d} ${/^(Ateny|Helsinki)$/.test(x.s) ? 'są' : 'jest'} ${miasto(x)}`;
const lista = (l) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' i ' + l.at(-1)), ileK = (n) => `${slownie(n)} ${odmien(n, ['kraj', 'kraje', 'krajów'])}`;

/** Przyciski pod odpowiedzią: najwyżej dwie rzeczy, których dziecko jeszcze nie widziało. */
function dalej(x, co) {
  const p = [['stolica', 'Stolica 🏛️', co !== 'kraj'], ['flaga', 'Flaga 🚩', true], ['sasiedzi', 'Sąsiedzi 🤝', !x.kraina && SASIEDZI[x.k]], ['kraj', 'Na globusie 🌍', co === 'flaga']];
  return { typ: 'atlas', kod: x.k, co, wybor: p.filter(([c, , tak]) => tak && c !== co).slice(0, 2).map(([c, n]) => ({ n, zrob: `${c}:${x.k}` })) };
}
const globusKraju = (x, zeStolica = true) => ({ typ: 'globus', kraj: x.mapa, flaga: x.flaga, ...(zeStolica ? { znak: x.st, napis: x.s } : {}), opis: `Globus. Zaznaczony kraj: ${x.n}${zeStolica ? `, stolica: ${x.s}` : ''}` });
const kilkaKrajow = (l) => ({ typ: 'globus', kraj: l[0].mapa, kraje: [...new Set(l.map((x) => x.mapa))], opis: `Globus. Zaznaczone kraje: ${lista(l.map((x) => x.n))}` }), dwaKraje = (a, b) => kilkaKrajow([a, b]);
const globusCzesci = (k) => ({ typ: 'globus', srodek: CZESCI[k][2], zoom: k === 'E' ? 2.4 : 1.25, opis: `Globus. Widać: ${CZESCI[k][0]}` });
const doKrecenia = (o = {}) => ({ typ: 'globus', srodek: [19, 48], zoom: 1.15, obrot: 9, opis: 'Globus, można nim kręcić i dotykać krajów', ...o });

const stolica = (m, k, przed = '') => { const x = kr(k); return mow(m, [przed, stolicaTo(x) + '.', x.zd], { zrodlo: 'stolice', nastroj: 'duma', ekran: globusKraju(x), czeka: dalej(x, 'stolica') }); };
function kraj(m, k, przed = '') {
  const x = kr(k), co = k === 'AU' ? 'To kraj i cały kontynent naraz' : `To kraj ${CZESCI[x.cz][1]}`;
  return mow(m, [przed || `Oto ${x.n}!`, x.kraina ? `Główne miasto to ${miasto(x)}.` : `${GDZIE_LEZY[k] ? `Leży ${GDZIE_LEZY[k]}` : co}, a stolica to ${miasto(x)}.`, x.zd], { ekran: globusKraju(x), czeka: dalej(x, 'kraj') });
}
/** Flagi, na których jest coś do odnalezienia. O reszcie Pandziczek nic nie dopowiada, bo flagę i tak widać. */
const FLAGA_ZDANIE = {
  PL: 'Na górze jest biały pasek, a na dole czerwony.', DE: 'Ma trzy paski: czarny, czerwony i złoty.', FR: 'Ma trzy pionowe paski: niebieski, biały i czerwony.', IT: 'Ma trzy pionowe paski: zielony, biały i czerwony.', UA: 'Niebieski jest jak niebo, a żółty jak pole zboża.', US: 'Policz gwiazdki: jest ich pięćdziesiąt, po jednej na każdy stan!',
  CA: 'Widzisz czerwony liść klonu?', JP: 'Czerwone kółko to słońce.', CH: 'Ma biały krzyż i jest cała kwadratowa.', KR: 'W środku czerwony i niebieski kręcą się razem w jednym kółku.', BR: 'W środku jest nocne niebo z gwiazdami.', GB: 'To trzy krzyże położone jeden na drugim.', AL: 'Ma orła z dwiema głowami!', LB: 'Widzisz zielone drzewo? To cedr.', BT: 'Widzisz smoka?',
  LK: 'Widzisz lwa z mieczem?', KH: 'Widzisz starą świątynię?', MX: 'Widzisz orła, który złapał węża?', walia: 'Widzisz czerwonego smoka?', CY: 'Pokazuje kształt całej wyspy!', XK: 'Pokazuje kształt całego kraju!', DM: 'Widzisz papugę?', UG: 'Widzisz ptaka z koroną na głowie?', AR: 'Słońce na środku ma nawet buzię!', UY: 'Słońce w rogu ma nawet buzię!',
  TR: 'Ma biały półksiężyc i gwiazdę.', CN: 'Ma jedną dużą gwiazdę i cztery małe.', EG: 'W środku jest złoty orzeł.', IL: 'W środku jest niebieska Gwiazda Dawida.', AU: 'Gwiazdy po prawej to Krzyż Południa, który świeci tam na niebie.', NZ: 'Gwiazdy po prawej to Krzyż Południa, który świeci tam na niebie.', NP: 'Jako jedyna na świecie nie jest prostokątem.',
};
const flaga = (m, k) => { const x = kr(k); return mow(m, [`Tak wygląda flaga ${x.d}!`, FLAGA_ZDANIE[k]], { ekran: { typ: 'flaga', kraj: x.flaga, opis: `Flaga: ${x.n}` }, czeka: dalej(x, 'flaga') }); };
function sasiedzi(m, k) {
  const x = kr(k), l = (!x.kraina && SASIEDZI[k]) || [], n = l.map((s) => KRAJE[s][0]); if (x.kraina) return null;
  const t = !l.length ? `${x.n} nie ${LICZNE.test(x.n) ? 'mają' : 'ma'} na lądzie żadnego sąsiada. Dookoła jest tylko woda!` : l.length === 1 ? `${x.n} ${LICZNE.test(x.n) ? 'mają' : 'ma'} tylko jednego sąsiada: to ${n[0]}.`
    : l.length > 8 ? `Uwaga, długa lista! Sąsiedzi ${x.d} to między innymi ${lista(n.slice(0, 5))}. Razem jest ich aż ${slownie(l.length)}!` : `Sąsiedzi ${x.d} to ${lista(n)}. Razem to ${ileK(l.length)}.`;
  return mow(m, t, { gest: 'glowka', ekran: { typ: 'globus', kraj: x.mapa, obok: l, flaga: x.flaga, opis: `Globus. ${x.n}, a obok: ${n.join(', ') || 'samo morze'}` }, czeka: dalej(x, 'sasiedzi') });
}
function sasiaduja(m, a, b) {
  const x = kr(a), y = kr(b), tak = (SASIEDZI[a] || []).includes(b); return mow(m, tak ? `Tak! ${x.n} i ${y.n} to sąsiedzi. Na globusie widać ich wspólną granicę.` : `Nie, ${x.n} i ${y.n} nie mają wspólnej granicy. Popatrz, gdzie leżą!`, { ekran: dwaKraje(x, y) });
}

const ekranMiejsca = (x) => ({ typ: 'globus', ...(x[4] && { kraj: x[4], flaga: x[4] }), znak: x[2], napis: x[0], ...(x[3] ? { srodek: x[2], zoom: x[3] } : {}), opis: `Globus. Zaznaczone miejsce: ${x[0]}` });
const ekranMiasta = (x) => ({ typ: 'globus', kraj: x[2], flaga: x[2], znak: x[3], napis: x[0], opis: `Globus. Zaznaczone miasto: ${x[0]}` });
const oKraju = (kod) => (KRAJE[kod] ? { czeka: { typ: 'atlas', kod, co: 'miejsce', wybor: [{ n: `${KRAJE[kod][0]} 🌍`, zrob: 'kraj:' + kod }, { n: 'Flaga 🚩', zrob: 'flaga:' + kod }] } } : {});
const CZESC_ZDANIE = {
  E: 'Tutaj leży Polska i ponad czterdzieści innych krajów.', A: 'To największy kontynent. Mieszka tam najwięcej ludzi na świecie.', F: 'Jest tam Sahara, a na sawannie żyją lwy, słonie i żyrafy.', N: 'Największe kraje to Kanada, Stany Zjednoczone i Meksyk.', S: 'Rośnie tam wielka dżungla, a przez nią płynie Amazonka.',
  O: 'Australia to najmniejszy kontynent. Mieszkają tam kangury i koale.', X: 'Leży na samym dole globusa. Prawie całą przykrywa lód, a na brzegu mieszkają pingwiny.',
};
/** Opowiada o tym, co dziecko nazwało: kraj, stolica, miasto, słynne miejsce albo kontynent. */
function miejsce(m, h, przed = '') {
  if (h.r === 'miejsce') { const x = MIEJSCA[h.k]; return mow(m, [przed, x[1]], { ekran: ekranMiejsca(x), ...oKraju(x[4]) }); }
  if (h.r === 'miasto') { const x = MIASTA[h.k]; return mow(m, [przed, `${x[0]} ${LICZNE.test(x[0]) ? 'leżą' : 'leży'} ${x[1]}.`, x[5]], { ekran: ekranMiasta(x), ...oKraju(x[2]) }); }
  if (h.r === 'stolica') { const x = kr(h.k); return mow(m, [przed, `${miasto(x)} to stolica ${x.d}.`, x.zd], { zrodlo: 'stolice', ekran: globusKraju(x), czeka: dalej(x, 'stolica') }); }
  if (h.r === 'czesc') return mow(m, [przed || `Oto ${CZESCI[h.k][0]}!`, CZESC_ZDANIE[h.k]], { gest: 'glowka', ekran: globusCzesci(h.k) });
  return kraj(m, h.k, przed);
}
/** Na mapie są też wyspy i ziemie, które nie są osobnymi krajami, a palec może w nie trafić. */
const INNE = { NC: 'Nowa Kaledonia', FK: 'Falklandy', FO: 'Wyspy Owcze', PF: 'Polinezja Francuska', BM: 'Bermudy', KY: 'Kajmany', AW: 'Aruba', GU: 'Guam', SH: 'Wyspa Świętej Heleny', HK: 'Hongkong' };
function dotkniete(m, kod) {
  if (kod === 'GL') return kraj(m, 'grenlandia'); if (kod === 'AQ') return miejsce(m, { r: 'czesc', k: 'X' }); if (kr(kod)) return kraj(m, kod);
  const t = kod === 'EH' ? 'To Sahara Zachodnia. Różne państwa spierają się o to, do kogo należy.' : INNE[kod] ? `To ${INNE[kod]}. To nie jest osobny kraj, bo należy do innego państwa.` : 'To mała wyspa, która należy do innego kraju. Dotknij czegoś większego!';
  return mow(m, t, { nastroj: 'pogoda', gest: 'przechyl', ekran: { typ: 'globus', kraj: kod, opis: 'Globus' } });
}

// ------------------------------------------------------------------ rekordy

const NAJ = /\bnaj(wyz|wiek|dluz|gleb|mniej|szyb|ciez|gore|ciep|zimn|wiec|ludn)/;
/** Mikrofon rozdziela „najwyższy” na „na wyższy” albo „naj wyższy”. */
const sklej = (q) => q.replace(/\bnaj? (wyzsz|wieksz|dluzsz|glebsz|mniejsz|szybsz|ciezsz|goretsz|zimniejsz|wyzej|szybciej|gorecej|zimniej)/g, 'naj$1').replace(/\bnaj(wyrzsz|wysz|wyrz)(?=[yaei])/g, 'najwyzsz');
const PRZY_REKORDZIE = new Set(('ile metrow kilometrow wysoki wysoka wysokie dlugi dluga duzy duza duze gleboki szybki szybko wazy mierzy ma wszystkich calym calej calego kiedykolwiek obecnie dzisiaj lubi ludzi ludzie mieszka zyje ciekawe jakies jakas lad ladzie ladu ukladzie slonecznym ukladu slonecznego kosmosie ' +
  'zwierze zwierzat zwierzak zwierzeta ptak ptakow ryb mieszkancow temperatura bylo byl byla bywa moze byc biega najbardziej czlowiek czlowiekiem szczyt budynek budowla drzewo stolica zbudowany zbudowana').split(' '));
/** Własne wieże z klocków i szkolne rekordy to nie rekordy świata. */
const swoje = (q) => /\b(moj\w*|mam|mamy|nasz\w*|zbudowal\w*|zrobil\w*|ulozyl\w*|narysowal\w*|widzial\w*|bylem|bylam)\b/.test(q.replace(/\bkto (go |ja |je |to )?\w+l\b/g, ' '));
/** „Kto zbudował najwyższy most?” to pytanie do modelu. Atlas dokłada mu tylko pewny fakt i obraz. */
const INNE_PYTANIE = /\b(dlaczego|czemu|kiedy|jak (zbud|powsta|sie rob)\w*|zbudowac|kto (go |ja |je |to )?(zbud|wymys|zaproj|odkry)\w*|po co)\b/;
const rodzina = (id) => id.replace(/-(pl|de|jp|e|a|f|n|s|tatry)$/, ''), wPolsce = (q) => /\b(polsce|polski|polska)\b/.test(q);
const klucz = (h) => (h.r === 'kraj' || h.r === 'czesc' ? h.k : h.r === 'stolica' ? '@' + h.k : '#' + (h.r === 'miasto' ? MIASTA : MIEJSCA)[h.k][0]);
/** Rekord pasujący do pytania. Gdy dziecko pyta o kraj, dla którego nie mamy rekordu, zwraca null, a nie rekord świata. `luzno`: w pytaniu może być coś jeszcze. */
function rekord(tok0, { bezMiejsca = false, luzno = false } = {}) {
  const q = sklej(tok0.join(' ')), tok = q.split(' '); if (!NAJ.test(q) || tok.length > (luzno ? 20 : 14) || swoje(q) || (!luzno && INNE_PYTANIE.test(q))) return null;
  const n = nazwyW(tok, { mocne: true }), traf = [];
  for (const r of REKORDY) {
    if (r.bez && gdzieW(r.bez, tok)) continue; const u = r.w.map((w) => gdzieW(w, tok)).filter(Boolean).sort((a, b) => b.length - a.length)[0]; if (!u) continue;
    const gdzie = n.filter((h) => !h.u.every((i) => u.includes(i))).map(klucz); if (wPolsce(q) && !gdzie.includes('PL')) gdzie.push('PL');
    const pasuje = r.gdzie ? gdzie.length && gdzie.every((g) => g === r.gdzie || r.tez?.includes(g)) : gdzie.every((g) => r.tez?.includes(g)); if (bezMiejsca ? r.gdzie : !pasuje) continue;
    const zajete = new Set([...u, ...n.flatMap((h) => h.cale || h.u)]); if (luzno || tok.every((s, i) => zajete.has(i) || WYPELNIACZE.has(s) || PRZY_REKORDZIE.has(s))) traf.push([u.length, r]);
  }
  return traf.sort((a, b) => b[0] - a[0])[0]?.[1] || null;
}
/** Dziecko pyta o rekord w kraju, dla którego go nie mamy. */
export const nieznanyRekord = (tok0) => { const tok = tok0.flatMap((s) => s.split(/[^a-z0-9]/)).filter(Boolean); return !rekord(tok) && !!rekord(tok, { bezMiejsca: true }); };
const maGlobus = (r) => !!(r.k || r.m);
const globusRekordu = (r) => ({ typ: 'globus', ...(r.k && { kraj: r.k, ...(KRAJE[r.k] && { flaga: r.k }) }), ...(r.kraje && { kraje: r.kraje }), ...(r.m?.[0] && { znak: r.m.slice(1), napis: r.m[0] }), ...(r.z ? { zoom: r.z, ...(r.m && { srodek: r.m.slice(1) }) } : {}), opis: `Globus. Zaznaczone miejsce: ${r.m?.[0] || kr(r.k)?.n || ''}` });
export const opisPorownania = (e) => (e.l ? 'Porównanie: ' + e.l.map((x) => `${e.jak === 'pasy' ? `${x[0]} ${x[2] || x[1]}` : `${x[2] || x[0]} ${x[1]}`}${e.j ? ' ' + e.j : ''}`).join(', ') : e.jak === 'most' ? 'Rysunek: most wysoko nad kanionem, a pod nim dwie Wieże Eiffla, jedna na drugiej' : 'Rysunek: cały Mount Everest schowany w najgłębszym miejscu oceanu');
function pokazRekord(m, r, naGlobusie = false, przed = '') {
  const glob = maGlobus(r) && (naGlobusie || !r.e), wybor = [...(glob ? (r.e ? [{ n: 'Porównaj 📏', zrob: 'rekord:' + r.id }] : []) : maGlobus(r) ? [{ n: 'Gdzie to jest? 🌍', zrob: 'gdzie:' + r.id }] : []), { n: 'Inny rekord 🏆', zrob: 'rekordy' }];
  const krotko = naGlobusie && m.czeka?.rekord === r.id && `Popatrz, to tutaj! ${KRAJE[r.k] ? `Ten kraj to ${KRAJE[r.k][0]}.` : r.m?.[0] ? r.m[0] + '.' : ''}`.trim();      // dziecko już to słyszało, teraz tylko patrzy
  return mow(m, krotko || [przed, r.t], { zrodlo: 'rekord:' + r.id, nastroj: 'zdziwienie', gest: 'glowka', ekran: glob ? globusRekordu(r) : r.e && { typ: 'porownanie', ...r.e, opis: opisPorownania(r.e) }, czeka: { typ: 'atlas', co: 'rekord', rekord: r.id, kod: KRAJE[r.k] ? r.k : null, wybor } });
}

// ------------------------------------------------------------------ pytanie dziecka

const GRA = /\b(quiz\w*|zapytaj|pytaj|zgad\w*|poucz\w*|naucz\w*|pouczymy|pobaw\w*|zagra\w*|pogra\w*|gra|gre|gry|grac|gramy|test|odpytaj|przepytaj|pocwicz\w*|cwicz\w*|zagadk\w*|konkurs\w*)\b/;
const GDZIE = /\b(gdzie|w (jakim|ktorym) (kraju|panstwie|miescie|miejscu)|na (jakim|ktorym) kontynencie|lez[ay]|polozon\w*|globus\w*|mapie|map[aey])\b/, POKAZ = /\b(pokaz\w*|zobacz\w*|znajdz\w*|wskaz\w*|opowiedz|opowiesz|powiedz|wiesz|co to|co wiesz|co (jest )?(ciekawego|fajnego)|co (mozna|warto)|co jest (w|we|na))\b/;
const calaCzesc = (h) => h.r === 'kraj' || h.r === 'czesc';
/** Czy dokładne miejsce `h` leży w kraju albo na kontynencie `k`: „Paryż we Francji” to jedno miejsce, a nie dwa. */
const nalezy = (h, k) => { const kod = h.r === 'stolica' ? h.k : h.r === 'miasto' ? MIASTA[h.k][2] : MIEJSCA[h.k][4]; return !kod || (k.r === 'kraj' ? k.k === kod : KRAJE[kod]?.[4] === k.k || !!GDZIE_LEZY[kod]); };
const jedno = (n) => {
  const d = n.filter((h) => !calaCzesc(h)), slynne = d.filter((h) => h.r === 'miejsce'), kod = (h) => (h.r === 'stolica' ? h.k : (h.r === 'miasto' ? MIASTA[h.k][2] : MIEJSCA[h.k][4]));
  const cel = d.length === 1 ? d[0] : d.length === 2 && slynne.length === 1 && kod(d[0]) === kod(d[1]) ? slynne[0] : null;      // „Wawel w Krakowie”
  return cel && n.every((h) => d.includes(h) || nalezy(cel, h)) ? cel : n.length === 1 ? n[0] : null;
};

/** „Gdzie jest Zakopane?” i „gdzie leży Kreta?” to pytania o mapę. „Gdzie jest Kuba?” może być o koledze, a „gdzie jest łódź?” o zabawce. */
const GDZIE_JEST = /^(a |no |pandziczku |powiedz (mi )?|wiesz )*gdzie (to )?(jest|lezy|leza|znajduje sie|sa)\b(?!.*\b(kub[aeyio]|dominik\w*|lod\w*)\b)/;
/** „Pokaż mi Kretę”: samo „pokaż” i jedna nazwa. Zdjęcia kolegi Kuby i tak nie mamy. */
const SAMO_POKAZ = /^((a|no|ej|hej|prosze|pandziczku) )*(pokaz|pokazesz|zobaczyc|chce zobaczyc) (mi |nam )?\w+$/;
/** Czy całe zdanie jest o mapie, bez ani jednego obcego słowa. Takie pytanie jest bezpieczne, nawet gdy Czujka się waha. */
export function samaMapa(tok0) {
  const tok = sklej(tok0.flatMap((s) => s.split(/[^a-z0-9]/)).filter(Boolean).join(' ')).split(' '), n = nazwyW(tok, { mocne: true });
  return (n.length > 0 || NAJ.test(tok.join(' '))) && reszta(tok, n).every((s) => PRZY_REKORDZIE.has(s) || MOCNE.test(s) || NAJ.test(s));
}

/** Odpowiedź z atlasu albo null, gdy pytanie jest o czymś innym. `tok0`: słowa zdania bez ogonków. */
export function atlas(m, tok0) {
  if (/^(a )?(jak|skad|dlaczego|czemu|kiedy) (sie )?(powsta\w*|wzi[ea]l\w*|rosn\w*) (sie )?(gor\w*|himalaj\w*|tatry|alpy|karpaty|andy|sudety)( |$)/.test(tok0.join(' '))) return null;      // „Jak powstały Himalaje?” to pytanie o góry, a nie o miejsce na mapie
  const tok = tok0.flatMap((s) => s.split(/[^a-z0-9]/)).filter(Boolean); if (!tok.length || tok.length > 14 || (m.niepewne && !samaMapa(tok))) return null; const q = tok.join(' '), mocne = MOCNE.test(q);
  if (/\bstan(y|ow|ach|om|ami)\b (?!zjedn)/.test(q) && /\b(depres|lek(u|ow)|emocj|skupien|ducha|zapaln|gazow|ciekl|stal(y|e|ego)|przygnebi)\w*/.test(q)) return null;      // „stany depresyjne”, „trzy stany skupienia”
  const r = rekord(tok); if (r) return pokazRekord(m, r, /\bgdzie\b/.test(q));
  if (!mocne && !GDZIE.test(q) && !POKAZ.test(q) && tok.length > 3) return null;
  const n = nazwyW(tok, { mocne: mocne || GDZIE_JEST.test(q) || SAMO_POKAZ.test(q), luzno: mocne }), kraje = n.filter((h) => h.r === 'kraj'), czesci = n.filter((h) => h.r === 'czesc'), koree = /\bkore(a|i|e|ach)\b/.test(q) && !/\b(polnocn|poludniow)/.test(q);
  if (/\bs?tolic/.test(q) && !/\bkatolic/.test(q)) return oStolicy(m, tok, q, n, koree);
  if (/\b(flag\w*|choragiew)\b/.test(q)) return oFladze(m, tok, q, kraje);
  if (/\b(granicz\w*|sasiaduj\w*|sasiedz\w*|sasiad(em|ami|ow|a)?|granic[aey]?)\b/.test(q)) return oSasiadach(m, tok, q, n, kraje);
  if (/\bile\b.*\b(krajow|panstw)\b.*\buni(i|a|e)\b/.test(q)) return mow(m, 'W Unii Europejskiej jest teraz dwadzieścia siedem krajów. Polska należy do niej od dwa tysiące czwartego roku.', { gest: 'glowka', ekran: doKrecenia() });
  if (/\bile\b.*\b(krajow|panstw)\b/.test(q) && !kraje.length) return /\b(zwiedzil\w*|byl\w*|znasz|umiesz)\b/.test(q) ? null : ileKrajow(m, czesci[0]?.k);
  if (/\bkontynent\w*\b/.test(q) && !n.length && /\b(ile|jakie|wymien|pokaz\w*|nazwy)\b/.test(q)) return mow(m, 'Kontynentów jest siedem: Europa, Azja, Afryka, Ameryka Północna, Ameryka Południowa, Australia i Antarktyda. Zakręć globusem i znajdź je wszystkie!', { gest: 'glowka', ekran: doKrecenia() });
  if (/\b(znajdz\w*|szuka\w*|poszuka\w*)\b.*\bkraj/.test(q) && !n.length && !reszta(tok, []).some((s) => !/^(po)?(szuka|znajdz|gra|zagra|baw)/.test(s))) return m.zacznij('znajdz');
  if (koree) return reszta(tok, n).some((s) => !/^kore/.test(s)) ? null : dwieKoree(m);
  if (n.length) {
    if (reszta(tok, n).length) return null; const samaNazwa = tok.every((s, i) => n.some((h) => (h.cale || h.u).includes(i)) || /^(a|i|o|w|we|no|to|ten|ta|pandziczku|kraj|panstwo|miasto)$/.test(s)); if (!mocne && !GDZIE.test(q) && !POKAZ.test(q) && !samaNazwa) return null;
    const x = jedno(n) || (kraje.length === 1 && czesci.length === 1 && n.length === 2 ? kraje[0] : null); if (x) return miejsce(m, x);
    return kilkaMiejsc(m, n);
  }
  if (/\b(globus\w*|map[aey]|mapie)\b/.test(q) && !reszta(tok, []).length) return m.zacznij('globus');
  return /\brekord(y|ow|ach|ami|zie)?\b/.test(q) && tok.length <= 7 && !/\b(pobi\w*|mam|moj\w*|dlaczego|zrobil\w*|szkol\w*)\b/.test(q) ? m.zacznij('rekordy') : null;
}

/** „Stolica Francji” powiedziane w środku zabawy albo zamiast odpowiedzi na pytanie Pandziczka: to nowa prośba, a nie zła odpowiedź. */
export function prosbaOMape(m, tok0) { const q = tok0.join(' '); return MOCNE.test(q) || NAJ.test(sklej(q)) || /\b(pokaz\w*|zobaczyc)\b/.test(q) ? atlas(m, tok0) : null; }

/** „Pokaż Paryż i Londyn”: o każdym miejscu jedno krótkie zdanie, a na globusie wszystkie kraje naraz. */
function kilkaMiejsc(m, n) {
  const kod = (h) => (h.r === 'kraj' || h.r === 'stolica' ? h.k : h.r === 'miasto' ? MIASTA[h.k][2] : MIEJSCA[h.k][4]); if (n.length > 4 || n.some((h) => h.r === 'czesc' || !kr(kod(h)))) return null; const l = n.map((h) => kr(kod(h)));
  if (n.every((h) => h.r === 'kraj')) return mow(m, `Oto ${lista(l.map((x) => x.n))}! ${l.length === 2 ? 'Oba miejsca' : 'Wszystkie miejsca'} są teraz zaznaczone.`, { ekran: kilkaKrajow(l) });
  const zdanie = (h, x) => (h.r === 'stolica' ? `${miasto(x)} to stolica ${x.d}.` : h.r === 'kraj' ? `${x.n} ${LICZNE.test(x.n) ? 'leżą' : 'leży'} ${gdzieLezy(x)}.` : h.r === 'miasto' ? `${MIASTA[h.k][0]} ${LICZNE.test(MIASTA[h.k][0]) ? 'leżą' : 'leży'} ${MIASTA[h.k][1]}.` : /^.+?[.!?](?= |$)/.exec(MIEJSCA[h.k][1])[0]);
  return mow(m, n.map((h, i) => zdanie(h, l[i])), { gest: 'glowka', ekran: new Set(l.map((x) => x.mapa)).size === 1 ? globusKraju(l[0], false) : kilkaKrajow(l) });
}
const dwieKoree = (m) => mow(m, 'Są dwie Koree! Stolicą Korei Południowej jest Seul, a stolicą Korei Północnej jest Pjongjang.', { zrodlo: 'stolice', gest: 'glowka', ekran: dwaKraje(kr('KR'), kr('KP')) });
function oStolicy(m, tok, q, n, koree) {
  const kraje = n.filter((h) => h.r === 'kraj'), miasta = n.filter((h) => h.r === 'stolica' || h.r === 'miasto'), czesc = n.find((h) => h.r === 'czesc');
  if (/\bco (to |znaczy )(jest |sa |znaczy |takiego )*(ta |slowo )?s?tolic\w*$|\bpo co (jest |sa |kraj\w* |panstw\w* |potrzebn\w* )*s?tolic\w*$/.test(q)) return mow(m, 'Stolica to najważniejsze miasto w kraju. Zwykle pracują tam prezydent i rząd. Stolicą Polski jest Warszawa!', { zrodlo: 'stolice', nastroj: 'duma', ekran: globusKraju(kr('PL')), czeka: { typ: 'atlas', kod: 'PL', co: 'stolica', wybor: [{ n: 'Zgaduję stolice 🎯', zrob: 'stolice' }] } });
  if (/\bzimow/.test(q)) { const x = MIASTA.find((y) => y[0] === 'Zakopane'); return mow(m, ['Zimową stolicą Polski nazywa się Zakopane.', x[5]], { ekran: ekranMiasta(x), ...oKraju('PL') }); }
  if (/\b(pierwsz\w*|dawn\w*|star[aey]\w{0,2}|kiedys|poprzedni\w*|wczesniej|byla|byly|historyczn\w*)\b/.test(q)) return kraje.length === 1 && kraje[0].k === 'PL' ? mow(m, 'Za pierwszą stolicę Polski uważa się Gniezno. Potem był nią Kraków, a teraz jest Warszawa.', { zrodlo: 'stolice', nastroj: 'duma', ekran: globusKraju(kr('PL')), czeka: dalej(kr('PL'), 'stolica') }) : null;
  if (/\b(wojewodz\w*|stan|stanu|stanie|landu?|region\w*|kultur\w*|mody|dlaczego|czemu|kiedy|ile (ludzi|osob|mieszk\w*)|naj\w+)\b/.test(q)) return null;                // stolica województwa albo Kalifornii to już pytanie do modelu
  if (koree) return dwieKoree(m);
  if (kraje.length === 1 && !miasta.length) return stolica(m, kraje[0].k);
  if (kraje.length === 1 && miasta.length === 1) {                                                                // „czy Sydney to stolica Australii?”
    const x = kr(kraje[0].k), [h] = miasta; if (h.r === 'stolica' && h.k === x.k) return stolica(m, x.k, 'Tak!');
    return stolica(m, x.k, h.r === 'stolica' ? `Nie! ${miasto(kr(h.k))} to stolica ${kr(h.k).d}.` : `Nie, ${MIASTA[h.k][0]} to nie stolica.`);
  }
  if (kraje.length === 2 && !miasta.length) { const [a, b] = kraje.map((h) => kr(h.k)); return mow(m, `${stolicaTo(a)}, a stolicą ${b.d} ${/^(Ateny|Helsinki)$/.test(b.s) ? 'są' : 'jest'} ${miasto(b)}.`, { zrodlo: 'stolice', nastroj: 'duma', ekran: dwaKraje(a, b) }); }
  if (!kraje.length && miasta.length === 1) { const [h] = miasta; if (h.r === 'stolica') return miejsce(m, h); const x = MIASTA[h.k]; return stolica(m, x[2], `${x[0]} to nie stolica, tylko miasto ${x[1]}.`); }
  if (!kraje.length && czesc) return mow(m, `${CZESCI[czesc.k][0]} to nie jeden kraj, więc nie ma swojej stolicy. Stolicę ma każdy kraj osobno. Dotknij któregoś na globusie!`, { zrodlo: 'stolice', nastroj: 'pogoda', gest: 'glowka', ekran: globusCzesci(czesc.k) });
  return !n.length && (GRA.test(q) || /^(pokaz (mi )?|chce )?(jakies |rozne )?stolice$/.test(q)) ? m.zacznij('stolice') : null;
}
function oFladze(m, tok, q, kraje) {
  if (/\b(dlaczego|czemu|skad|kto|kiedy|znacz\w*|oznacz\w*|symbol\w*|najstarsz\w*|narysow\w*|zrobi\w*|mam|mamy)\b/.test(q)) return null;
  if (/\b(unii|unia|europejsk\w*|europy)\b/.test(q)) return mow(m, 'Flaga Unii Europejskiej jest niebieska. Ma dwanaście złotych gwiazdek ułożonych w kółko!', { ekran: { typ: 'flaga', kraj: 'EU', opis: 'Flaga: Unia Europejska' } });
  const k = kraje.length === 1 ? kraje[0].k : !kraje.length && Object.keys(PRZYMIOTNIKI).find((x) => gdzieW(PRZYMIOTNIKI[x], tok)); if (k) return flaga(m, k);
  return !kraje.length && (GRA.test(q) || /^(pokaz (mi )?|chce )?(jakies |rozne )?flagi$/.test(q)) ? m.zacznij('flagi') : null;
}
function oSasiadach(m, tok, q, n, kraje) {
  if (/\b(moj\w*|nasz\w*|mam|mamy|dlaczego|kiedy|zamek|zamkn\w*)\b/.test(q)) return null; if (kraje.length === 2) return sasiaduja(m, kraje[0].k, kraje[1].k);
  return kraje.length === 1 && !reszta(tok, n).some((s) => !/^(granicz|sasia|granic|sasied|ile|jaki|wymien|ma$|maja|wszystk|kraj|panstw|kim$|czym$|obok)/.test(s)) ? sasiedzi(m, kraje[0].k) : null;
}
function ileKrajow(m, k) {
  if (k === 'X') return miejsce(m, { r: 'czesc', k }); const ile = k && Object.values(KRAJE).filter((x) => x[4] === k).length;
  return mow(m, k ? `Na moim globusie ${CZESCI[k][0]} ma ${ileK(ile)}. Czasem ktoś liczy trochę inaczej, bo kilka krajów leży na dwóch kontynentach.` : 'Do Organizacji Narodów Zjednoczonych należą sto dziewięćdziesiąt trzy państwa. Na moim globusie jest ich trochę więcej, bo kilka krajów do niej nie należy.', { nastroj: 'zdziwienie', gest: 'glowka', ekran: k ? globusCzesci(k) : doKrecenia() });
}

// ------------------------------------------------------------------ zabawy i dotknięcia

const LATWE = 'PL DE FR IT ES GB CZ GR US JP CN EG RU UA SE NO BR AU TR CA'.split(' '), SREDNIE = 'SK LT HU AT CH BE NL DK FI PT IE HR IN MX AR KR KE IS RO BG MA TH VN CU PE CL SA ID PK IR'.split(' '), TRUDNE = 'EE LV BY SI RS CY MT AL GE AM KZ MN IQ SY LB NG ET TN LY MG CO VE EC PY UY PH MY NP NZ BA SN GH'.split(' ');
/** Miasta, które najczęściej mylą się ze stolicą. Uczą więcej niż przypadkowa nazwa. */
const MYLACE = { AU: 'Sydney', BR: 'Rio de Janeiro', US: 'Nowy Jork', TR: 'Stambuł', CH: 'Zurych', CA: 'Toronto', IN: 'Bombaj', PL: 'Kraków', DE: 'Monachium', IT: 'Mediolan', ES: 'Barcelona', CN: 'Szanghaj', RU: 'Petersburg', JP: 'Osaka', FR: 'Marsylia', GB: 'Manchester', MA: 'Marrakesz', VN: 'Hoczimin' };
const pula = (m) => (m.grupa === 'duze' ? [...LATWE, ...SREDNIE, ...TRUDNE] : m.grupa === 'srednie' ? [...LATWE, ...SREDNIE.slice(0, 16)] : LATWE);
const inneKraje = (m, k, ile) => m.mieszaj(pula(m).filter((x) => x !== k)).sort((a, b) => (KRAJE[b][4] === KRAJE[k][4]) - (KRAJE[a][4] === KRAJE[k][4])).slice(0, ile);
const wzorDo = (w) => (w && !w.includes(';') ? w : undefined);

/** Zabawy z półki, przyciski pod odpowiedzią i palec na globusie: „globus”, „kraj:FR”, „flaga:FR”, „rekord:r-most”. Zwraca undefined, gdy to nie nasza nazwa. */
export function atlasZabawa(m, nazwa) {
  const [co, k] = nazwa.split(':'), x = k && kr(k), r = k && REKORDY.find((y) => y.id === k);
  if (co === 'kraj' && k) return m.czeka?.typ === 'gdzie' ? znalezione(m, m.czeka, k) : dotkniete(m, k);
  if (x && co === 'flaga') return flaga(m, k); if (x && co === 'stolica') return stolica(m, k); if (x && co === 'sasiedzi') return sasiedzi(m, k) || kraj(m, k);
  if (r && (co === 'rekord' || co === 'gdzie')) return pokazRekord(m, r, co === 'gdzie');
  if (k) return undefined;
  if (co === 'globus') return mow(m, m.grupa === 'duze' ? 'Oto mój globus! Zakręć nim i dotknij kraju, a opowiem ci, co tam jest.' : 'To mój globus! Zakręć nim paluszkiem i dotknij jakiegoś kraju, a powiem ci, jak się nazywa.', { zrodlo: 'globus', gest: 'podskok', ekran: doKrecenia(), zadanie: true, czeka: { typ: 'atlas', co: 'globus', kod: null, wybor: [{ n: 'Stolice 🏛️', zrob: 'stolice' }, { n: 'Flagi 🚩', zrob: 'flagi' }, { n: 'Znajdź kraj 🔎', zrob: 'znajdz' }] } });
  if (co === 'rekordy') return pokazRekord(m, m.zWorka('rekordy', REKORDY.filter((y) => !y.gdzie && (m.grupa !== 'male' || y.e))));
  if (co === 'stolice') {
    const y = kr(m.zWorka('stolice-' + m.grupa, pula(m))), zle = [MYLACE[y.k], ...inneKraje(m, y.k, 3).map((z) => KRAJE[z][2])].filter((z) => z && z !== y.s).slice(0, 2);
    return m.pyta('stolice', `Które miasto jest stolicą ${y.d}?`, m.mieszaj([y.s, ...zle]), y.s, { ekran: globusKraju(y, false), ekranPo: globusKraju(y), wzor: wzorDo(STOLICA_W_ZDANIU[y.k]), po: wymow([stolicaTo(y) + '.', y.zd].join(' ')), podpowiedz: `Ta stolica zaczyna się na literę ${y.s[0]}.` });
  }
  if (co === 'flagi') { const y = kr(m.zWorka('flagi-' + m.grupa, pula(m))); return m.pyta('flagi', 'Czyja to flaga?', m.mieszaj([y.n, ...inneKraje(m, y.k, 2).map((z) => KRAJE[z][0])]), y.n, { ekran: { typ: 'flaga', kraj: y.flaga, opis: 'Flaga do odgadnięcia' }, ekranPo: globusKraju(y, false), wzor: wzorDo(KRAJE[y.k][5]), po: `To flaga ${y.d}!`, podpowiedz: `Ten kraj leży ${gdzieLezy(y)}.` }); }
  if (co === 'znajdz') { const y = kr(m.zWorka('znajdz-' + m.grupa, pula(m).filter((z) => !['CY', 'MT', 'LB', 'AL', 'SI', 'BE'].includes(z)))); return szukaj(m, y, `Znajdź na globusie ten kraj: ${y.n}! Możesz kręcić i przybliżać dwoma palcami.`, 0); }
  return undefined;
}
const szukaj = (m, x, t, proby, dod = {}) => mow(m, t, { zrodlo: 'znajdz', gest: 'glowka', zadanie: true, ekran: { typ: 'globus', szukaj: x.mapa, ...(proby ? { zostan: true, ...dod } : { srodek: CZESCI[x.cz][2], zoom: x.cz === 'E' ? 2 : 1.2 }), opis: `Globus. Szukamy kraju: ${x.n}` }, czeka: { typ: 'gdzie', co: 'znajdz', kod: x.k, proby, wybor: [{ n: 'Pokaż mi 👀', pokaz: 1 }] } });
/** Druga podpowiedź: ciekawostka o kraju albo jego sąsiedzi, gdy ciekawostka mówi tylko o stolicy. */
const podpowiedz = (x) => { const s = (SASIEDZI[x.k] || []).slice(0, 2).map((y) => KRAJE[y][0]); return x.zd && !/^(A nie|Ale|Tak |Rząd|Leży tuż)|stolic|za to|miast/i.test(x.zd) ? x.zd : s.length ? `Zaraz obok jest ${s.join(', a także ')}.` : `Leży ${gdzieLezy(x)}, na wyspie.`; };
function znalezione(m, c, k) {
  const x = kr(c.kod); if (k === x.mapa || k === x.k) return mow(m, `${m.pochwala()} To właśnie ${x.n}!`, { zrodlo: 'znajdz', nastroj: 'duma', gest: 'brawo', dobrze: true, ekran: globusKraju(x), ...m.jeszcze('znajdz') });
  const y = KRAJE[k]?.[0] || INNE[k] || (k === 'GL' ? 'Grenlandia' : k === 'AQ' ? 'Antarktyda' : null), to = y ? `To ${y}.` : ''; if (c.proby >= 2) return pokazSzukany(m, c, to);
  return szukaj(m, x, [to, c.proby ? `Podpowiem! ${podpowiedz(x)}` : `Szukamy dalej: ${x.n}. ${LICZNE.test(x.n) ? 'Leżą' : 'Leży'} ${gdzieLezy(x)}.`], c.proby + 1, { kraj: k });
}
const pokazSzukany = (m, c, przed = '') => { const x = kr(c.kod); return mow(m, [przed, `Zobacz, ${x.n}: to tutaj!`], { zrodlo: 'znajdz', nastroj: 'pogoda', dobrze: false, ekran: globusKraju(x), ...m.jeszcze('znajdz') }); };

/** Co dziecko robi, gdy na ekranie jest coś z atlasu: przycisk, „a Niemiec?”, „a flaga?”, „a gdzie to jest?”. Null: to już inny temat. */
/** Tak dziecko dopytuje o rzecz z ekranu: „gdzie on stoi?”, „gdzie jest ta góra?”, „a u nas w Polsce?”. „Gdzie jest mama?” i „Mieszkam w Polsce” to już coś nowego. */
const O_TYM = /^(on|ona|ono|oni|one|nim|niej|nich|go|ja|jego|jej|tak|byl[aoiy]?|miejsc\w*|rekord\w*|rosn(ie|a)|zyj[ea]|mieszkaj?a?|zimn\w*|gorac\w*|ciepl\w*|mroz\w*|nas|nasz\w*)$/;
const oRekordzie = (tok, n, r) => { const l = r.w.flatMap((w) => w.split('+').slice(1)).flatMap((g) => g.split('|')); return reszta(tok, n).every((s) => O_TYM.test(s) || l.some((w) => (w[0] === '=' ? s === w.slice(1) : s.startsWith(w)))); };
export function atlasWToku(m, c, tok0, dotyk) {
  if (dotyk?.zrob) return m.zacznij(dotyk.zrob); const tok = tok0.flatMap((s) => s.split(/[^a-z0-9]/)).filter(Boolean), q = tok.join(' '), n = nazwyW(tok, { mocne: true });
  if (c.typ === 'gdzie') {
    const inny = n.some((h) => klucz(h) !== c.kod), pyta = /^(a |ale |no )?(dlaczego|czemu|co|kto|jak|jaki|jaka|skad|kiedy|ile|czy|po co)\b/.test(q);                 // „pokaż mi Japonię”, gdy szukamy Chin, i „dlaczego niebo jest niebieskie” to nowa prośba
    if (dotyk?.pokaz || (tok.length <= 5 && !inny && /\b(nie wiem|poddaje sie|pokaz|podpowiedz|pomoz|nie moge|nie umiem)\b/.test(q))) return pokazSzukany(m, c); if (odmowa(tok)) return mow(m, 'Dobrze, kończymy tę zabawę. Fajnie było!', { zrodlo: 'znajdz' });
    return tok.length <= 4 && !n.length && !pyta && /\b(tu|tutaj|mam|juz|jest)\b/.test(q) ? mow(m, 'Dotknij go paluszkiem na globusie!', { zrodlo: 'znajdz', nastroj: 'pogoda', gest: 'przechyl', zadanie: true, ekran: { typ: 'globus', szukaj: kr(c.kod).mapa, zostan: true }, czeka: c }) : null;
  }
  if (tok.length > 7) return null; if (odmowa(tok)) return mow(m, 'Dobrze! To powiedz, na co masz ochotę.', { nastroj: 'pogoda' });
  if (c.co === 'rekord' && !NAJ.test(sklej(q))) {
    const r = REKORDY.find((x) => x.id === c.rekord), rodz = rodzina(r.id), g = n.length === 1 ? klucz(n[0]) : wPolsce(q) ? 'PL' : null;
    if (/\b(inny|inne|nastepny|kolejny|jeszcze|dalej)\b/.test(q) && tok.length <= 4 && reszta(tok, []).every((s) => /^(inn\w*|nastepn\w*|kolejn\w*|dalej|jede?n\w*|jakis\w*|rekord\w*|daj|dawaj|popros\w*|mozna|masz|znasz)$/.test(s))) return m.zacznij('rekordy'); const inny = REKORDY.find((x) => x !== r && rodzina(x.id) === rodz && (g ? x.gdzie === g : /\bswie?[ac]/.test(q) && !x.gdzie)); if (inny && tok.length <= 5 && !/\b(kto|co|ile|dlaczego|czemu)\b/.test(q) && oRekordzie(tok, n, r)) return pokazRekord(m, inny);      // „a w Polsce?”
    if (/\b(gdzie|mapie|globusie|pokaz)\b/.test(q) && tok.length <= 5 && !n.length && !/\b(pandziczek|mieszkasz|spisz|jestes)\b/.test(q) && maGlobus(r) && oRekordzie(tok, n, r)) return pokazRekord(m, r, true);
  }
  if (c.co === 'globus' && !n.length) { const gra = /\bstolic/.test(q) ? 'stolice' : /\bflag/.test(q) ? 'flagi' : /\b(znajdz\w*|(po)?szuka(j|jmy|my|c)|szukanie)\b/.test(q) ? 'znajdz' : null; if (gra) return m.zacznij(gra); }
  if (n.length === 1 && n[0].r === 'kraj' && tok.length <= 4 && !reszta(tok, n).length && ['stolica', 'flaga', 'sasiedzi'].includes(c.co) && !MOCNE.test(q)) return m.zacznij(`${c.co}:${n[0].k}`);
  if (!c.kod || n.length || tok.length > 6) return null; if (/\bflag/.test(q)) return m.zacznij('flaga:' + c.kod); if (/\bs?tolic/.test(q)) return m.zacznij('stolica:' + c.kod); if (/\b(sasiad|sasiedz|granicz)/.test(q) && !/\b(moj\w*|nasz\w*|pies|psa|kot\w*|pan|pani|sasiadk\w*|obok|glosn\w*)\b/.test(q)) return m.zacznij('sasiedzi:' + c.kod);
  return /\b(gdzie|mapie|globusie|(co to za|jaki to) (kraj|panstwo)|opowiedz)\b/.test(q) && !reszta(tok, []).length ? m.zacznij('kraj:' + c.kod) : null;
}

// ------------------------------------------------------------------ dla modelu i dla odpowiedzi awaryjnych

/** Przy smutnych i strasznych sprawach żadnego „o, popatrz, to tutaj!”. */
const CIEZKIE = /\b(wojn|bomb|zgin|umar|umier|umrz|smier|zabi|zabo|strzel|atak|napad|uciek|boje|boi|bali|smut|plac|tesk|chor|szpital|wypad|pozar|powodz|trzesien|terror|katastrof|glod|bied|krzywd|bije|bija)\w*/;
/** Pewne zdania o miejscach i rekordach z pytania, dla modelu: najpierw to, co najdokładniejsze. */
export function faktyAtlasu(tekst, ile = 2) {
  const tok = slowaZ(tekst), r = rekord(tok, { luzno: true }), n = nazwyW(tok, { mocne: MOCNE.test(tok.join(' ')) }), KOLEJ = ['miejsce', 'miasto', 'stolica', 'kraj', 'czesc'];
  const zdanie = { miejsce: (k) => MIEJSCA[k][1], miasto: (k) => [`${MIASTA[k][0]} ${LICZNE.test(MIASTA[k][0]) ? 'leżą' : 'leży'} ${MIASTA[k][1]}.`, MIASTA[k][5]], stolica: (k) => [`${kr(k).s} to stolica ${kr(k).d}.`, kr(k).zd], czesc: (k) => `${CZESCI[k][0]}: ${CZESC_ZDANIE[k]}`,
    kraj: (k) => { const x = kr(k); return [`${x.n} ${LICZNE.test(x.n) ? 'leżą' : 'leży'} ${gdzieLezy(x)}, a ${x.kraina ? 'główne miasto' : 'stolica'} to ${x.s}.`, x.zd]; } };
  const w = [...(r ? [r.t] : []), ...n.sort((a, b) => KOLEJ.indexOf(a.r) - KOLEJ.indexOf(b.r)).map((h) => [zdanie[h.r](h.k)].flat().filter(Boolean).join(' '))];
  return [...new Set(w)].slice(0, ile).map((t) => t.replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, '$1'));
}
const ekranRekordu = (r) => (r.e ? { typ: 'porownanie', ...r.e, opis: opisPorownania(r.e) } : globusRekordu(r));
/** Obraz do odpowiedzi, której udzieli model: rekord albo globus, jeśli pytanie wskazuje jedno miejsce. */
export function ekranDo(tekst) {
  const tok = slowaZ(tekst), q = tok.join(' '); if (tok.length > 16 || CIEZKIE.test(q)) return null; const r = rekord(tok, { luzno: true }); if (r) return ekranRekordu(r); const h = jedno(nazwyW(tok, { mocne: MOCNE.test(q) })); if (!h) return null;
  return h.r === 'miejsce' ? ekranMiejsca(MIEJSCA[h.k]) : h.r === 'miasto' ? ekranMiasta(MIASTA[h.k]) : h.r === 'czesc' ? globusCzesci(h.k) : globusKraju(kr(h.k), h.r === 'stolica');
}
/** Bez modelu: skoro dziecko wspomniało o jakimś miejscu, to chociaż je pokażmy. */
export function atlasZagadnij(m, tok0, pyta) {
  const tok = tok0.flatMap((s) => s.split(/[^a-z0-9]/)).filter(Boolean), q = tok.join(' '); if (tok.length > 12 || CIEZKIE.test(q)) return null;
  const w = pyta && rekord(tok, { luzno: true }); if (w) return pokazRekord(m, w, false, 'Tego dokładnie jeszcze nie wiem. Ale opowiem ci, co wiem!');
  const r = pyta && rekord(tok, { bezMiejsca: true }); if (r) return pokazRekord(m, r, false, 'Takiego rekordu jeszcze nie znam. Ale wiem, jak jest na całym świecie!');
  const h = jedno(nazwyW(tok, { mocne: MOCNE.test(q) })), nazwa = h && (h.r === 'miejsce' ? MIEJSCA : h.r === 'miasto' ? MIASTA : null)?.[h.k][0], kod = h && (h.r === 'miejsce' ? MIEJSCA[h.k][4] : h.r === 'miasto' ? MIASTA[h.k][2] : h.k);
  if (h && h.k !== 'PL') return mow(m, `${pyta ? 'Tego jeszcze nie wiem, ale mogę ci pokazać, gdzie to jest.' : ''} ${pyta ? '' : 'O, '}${nazwa || (h.r === 'stolica' ? kr(h.k).s : h.r === 'czesc' ? CZESCI[h.k][0] : kr(h.k).n)}${pyta ? ': popatrz tutaj!' : '! Popatrz, to tutaj.'}`.trim(), { ekran: ekranDo(q), ...(kr(kod) && { czeka: dalej(kr(kod), 'kraj') }) });
  return pyta && /\b(s?tolic\w*|flag\w*|kraj\w*|panstw\w*|globus\w*|mapie|mapa|kontynent\w*)\b/.test(q) ? mow(m, 'Tego miejsca jeszcze nie znam. Zakręć globusem i dotknij kraju, a powiem ci, co wiem!', { nastroj: 'pogoda', gest: 'przechyl', ekran: doKrecenia() }) : null;
}
/** Odpowiedź na „skąd to wiesz?” po stolicach, flagach i globusie. Rekordy mają własne źródła w tresci/zrodla.js. */
export const SKAD_ATLAS = 'Kształty krajów są z mapy [[Natural Earth|~Naczural Erf]], którą robią kartografowie, czyli ludzie od map. Stolice są z bazy Wikidata, a flagi z biblioteki Wikimedia. Super, że sprawdzasz!';
/** Wiadomości z książeczki, które warto pokazać na globusie: gdzie mieszka kangur, gdzie stoją piramidy, skąd są klocki. */
const W_KRAJU = {
  kangur: 'AU', koala: 'AU', panda: 'CN', 'panda-je': 'CN', 'samochod-kto': 'DE', 'pociag-kto': 'GB', 'lego-kto': 'DK', minecraft: 'SE', 'czekolada-kto': 'MX', mundial: 'ES', 'euro-kto': 'ES', ronaldo: 'PT', messi: 'AR', lewandowski: 'PL', swiatek: 'PL',
  chopin: 'PL', curie: 'PL', 'poczatek-polski': 'PL', chrobry: 'PL', hymn: 'PL', 'ile-polakow': 'PL', 'jan-pawel': 'PL', papiez: 'VA', einstein: 'DE', leonardo: 'IT', faraon: 'EG', mumia: 'EG', 'harry-potter': 'GB',
};
export const NA_GLOBUSIE = Object.fromEntries([...Object.entries(W_KRAJU).map(([id, k]) => [id, globusKraju(kr(k), false)]), ...Object.entries({ piramidy: 'Piramidy w Gizie', 'everest-kto': 'Mount Everest', dzungla: 'Amazonka' }).map(([id, q]) => [id, ekranDo(q)]),
  ['mundial-kiedy', kilkaKrajow(['ES', 'PT', 'MA'].map(kr))], ['kolumb', globusCzesci('N')], ['pingwin', globusCzesci('X')], ['kontynenty', doKrecenia()]]);
