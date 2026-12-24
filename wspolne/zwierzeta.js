// „Ile waży słoń?”, „Jak szybko biega lew?”, „Kto żyje dłużej, koń czy krowa?”, „Czy delfin to ryba?”, „Czy pies gryzie?”
// Odpowiada od razu, bez modelu i bez internetu, a liczby pokazuje na paskach. Zdania: tresci/zwierzeta.js. Gdzie zwierzę mieszka i co je: domy.js, które woła te funkcje.
import { odmien, uprosc } from './tekst.js';
import { mow, opisPorownania, WYPELNIACZE } from './atlas.js';
import { globusDomu } from './domy.js';
import { CZY_ZJE_CZLOWIEKA, DOMY, GROZNE } from '../tresci/domy.js';
import { GROMADA, GRUPY, ILE, OSTROZNIE, RODZINA, TEZ_ZWIERZETA, WLASNE_TO } from '../tresci/zwierzeta.js';

/** Zwierzęta, które mieszkają z ludźmi: „ile lat ma mój pies?”, „czy mogę pogłaskać królika?” */
const DOMOWE = new Set(['pies', 'kot', 'krolik', 'chomik', 'swinka-morska', 'papuga', 'kon', 'krowa', 'swinia', 'kura', 'owca', 'koza', 'zolw', 'kaczka', 'ryba']);
const wielka = (t) => t[0].toUpperCase() + t.slice(1), pierwsze = (t) => /^.+?[.!?](?= |$)/.exec(t)[0];

// ------------------------------------------------------------------ liczby

/** Własny piesek to nie cały gatunek, a o maluszkach liczb nie mamy. */
const MOJE = /\b(moj\w*|nasz\w*|twoj\w*|mam|mamy|masz)\b/, MALUSZEK = /\b(mal(y|a|e|ego|ej|ych|utki\w*|enki\w*)|dziec\w*|mlod\w*|noworod\w*|nowo|urodzon\w*|urodzeni\w*|slonik\w*|sloniat\w*|lwiat\w*|szczeni\w*|kociat\w*|kociak\w*|zrebi\w*|zrebak\w*|ciel\w*|prosi\w*|jagni\w*|piskl\w*|kurcz\w*)\b/;
const PRZY_LICZBACH = new Set(('ile ilu do lat lata latach rok roku lata zyje zyja zyc zyl zyly dozywa dozywaja wazy waza wazyc ciezki ciezka ciezkie ciezar waga wage wagi kilogramow kilogramy kilogram kilo ton tony tone gramow gramy jaka jakiej z szybko szybki szybka szybkie predko predkosc predkoscia biega biegaja biec biegnie biegna biegac plywa plywaja plynac plynie plyna plywac chodzi chodza rusza porusza poruszaja pedzi pedza skacze skacza skakac daleko na godzine kilometrow kilometry ' +
  'duzy duza duze wielki wielka wielkie wysoki wysoka wysokie dlugi dluga dlugie dlugo dlugosc dlugosci metrow metry metra centymetrow wzrostu wzrost wysokosci wysokosc mierzy mierza rozmiar rozmiary jest sa ma maja moze moga umie umieja potrafi potrafia maksymalnie najwiecej najdluzej najszybciej najciezszy najwiekszy dorosly dorosla dorosle doroslego jeden jedna jednego taki taka takie normalnie przecietnie srednio zazwyczaj zwykle prawdziwy prawdziwa ' +
  'afrykanski afrykanska afrykanskie blekitny blekitnego dzienny ogole w bardzo').split(' '));
const jasne = (tok, u, wiecej = null) => tok.every((s, i) => u.has(i) || WYPELNIACZE.has(s) || PRZY_LICZBACH.has(s) || wiecej?.test(s));

/** O co dziecko pyta: w = waga, l = lata życia, v = prędkość, d = wielkość. */
const O_CO = [
  ['w', /\b(ile|jak|jaka|czy)\b.*\b(waz(y|a|yc)|ciezk(i|a|ie)|wag[aei])\b/], ['l', /\b(ile|do ilu)\b.*\b(lat|zyj[ae]|zyc|dozyw\w*)\b|\bjak dlugo\b.*\b(zyj[ae]|zyc)\b/],
  ['v', /\b(jak|ile|jaka|czy)\b.*\b(szybk(o|i|a|ie)|predk\w*|na godzine)\b|\bjak daleko skac\w*/], ['d', /\b(jak|ile|jaki|jaka|czy)\b.*\b(duz(y|a|e)|wielk(i|a|ie)|wysok(i|a|ie)|dlug(i|a|ie)|metrow|centymetrow|wzrostu?|mierz[ya]|dlugosci?|rozmiary?)\b/],
];
/** Zdanie o bieganiu nie odpowiada na „jak szybko pływa?”, a wzrost na „jak długi jest?”. */
const RUCH = [[/\bplyw\w*|\bplyn\w*/, /pływa|płyn|przyspiesz/i], [/\bskac\w*/, /skokiem/i], [/\blata(ja)?\b|\bleci\b/, /lata|leci/i], [/\bbieg\w*/, /bieg|biec|pędzi|chodzi|galop/i]];
const pasujeRuch = (q, t) => RUCH.every(([pyta, mowi]) => !pyta.test(q) || mowi.test(t));

/** U tych podajemy wzrost, u reszty długość z ogonem albo bez: „jak wysoki jest krokodyl?” nie dostaje siedmiu metrów. */
const WZROST = new Set(['slon', 'zyrafa', 'strus', 'okapi', 'flaming', 'kon']), pasujeMiara = (q, id) => !(/\b(wysok|wyzsz|nizsz|wzrost)/.test(q) && !WZROST.has(id) && id !== 'zubr') && !(/\b(dlug(i|a|ie)|dlugosc\w*|dluzsz\w*|krotsz\w*)\b/.test(q) && WZROST.has(id));

const ile = (x, j) => x.toLocaleString('pl-PL') + ' ' + j, waga = (x) => (x < 1 ? ile(Math.round(x * 1000), 'g') : ile(x, 'kg')), lata = (x) => ile(x, odmien(x, ['rok', 'lata', 'lat'])), podpis = { w: waga, l: (x) => ile(x, x === 1 ? 'roku' : 'lat'), v: (x) => (x < 1 ? ile(Math.round(x * 1000), 'm/h') : ile(x, 'km/h')), d: (x) => (x < 1 ? ile(Math.round(x * 100), 'cm') : ile(x, 'm')) };
const pasek = (id, co) => { const [, x, okolo] = ILE[id][co]; return [`${DOMY[id].o || '🐾'} ${wielka(DOMY[id].n[0])}`, x, okolo === 1 && co === 'l' ? 'około ' + lata(x) : `${['do', 'około', 'ponad'][okolo || 0]} ${podpis[co](x)}`]; };
/** Do porównania coś, co dziecko zna z domu i z ulicy. */
const OBOK = {
  w: (x) => (x >= 350 ? ['🚗 Samochód', 1400, 'około 1400 kg'] : x >= 10 ? ['🧍 Dorosły człowiek', 75, 'około 75 kg'] : ['🥛 Litr mleka', 1, 'około 1 kg']), l: (x, id) => (id === 'pies' ? ['🐱 Kot', 14, 'około 14 lat'] : ['🐶 Pies', 12, 'około 12 lat']),
  v: (x) => (x > 45 ? ['🚗 Auto w mieście', 50, '50 km/h'] : ['🏃 Najszybszy człowiek', 38, '38 km/h']), d: (x) => (x >= 6 ? ['🚌 Autobus', 12, '12 m'] : ['🧍 Dorosły człowiek', 1.75, '1,75 m']),
};
/** Te trzy zwierzęta mamy narysowane, więc zamiast pasków stają obok człowieka albo autobusu. */
const RYSUNEK = {
  'zyrafa:d': { jak: 'wzrost', j: 'm', l: [['zyrafa', 5.5, 'Żyrafa'], ['dorosly', 1.75, 'Dorosły'], ['dziecko', 1.3, 'Dziecko']] }, 'slon:d': { jak: 'wzrost', j: 'm', l: [['slon', 3.2, 'Słoń'], ['dorosly', 1.75, 'Dorosły'], ['dziecko', 1.3, 'Dziecko']] },
  'strus:d': { jak: 'wzrost', j: 'm', l: [['strus', 2.7, 'Struś'], ['dorosly', 1.75, 'Dorosły'], ['dziecko', 1.3, 'Dziecko']] }, 'wieloryb:d': { jak: 'dlugosc', j: 'm', l: [['pletwal', 33, 'Płetwal błękitny'], ['autobus', 12, 'Autobus'], ['slon', 6, 'Słoń']] },
};
const paski = (l) => { const e = { jak: 'pasy', j: '', l }; return { typ: 'porownanie', ...e, opis: opisPorownania(e) }; };
const ekranIle = (id, co) => { const r = RYSUNEK[`${id}:${co}`]; return r ? { typ: 'porownanie', ...r, opis: opisPorownania(r) } : paski([pasek(id, co), OBOK[co](ILE[id][co][1], id)].filter(([n], i, l) => !i || !l[0][0].endsWith(n.split(' ').pop()))); };

export const znaLiczbe = (id, co) => !!ILE[id]?.[co];
/** Jedna liczba o jednym zwierzęciu. `obok`: przyciski z domy.js. */
export function liczba(m, id, co, obok, przed = '') {
  const x = ILE[id]?.[co]; if (!x) return null;
  return mow(m, przed + x[0], { zrodlo: 'ile:' + id, nastroj: 'zdziwienie', gest: 'glowka', obrazek: DOMY[id].o || null, ekran: ekranIle(id, co), czeka: obok(m, id, co) });
}
/** „Kto jest cięższy, słoń czy hipopotam?” Wynik mówimy tylko wtedy, gdy różnica jest wyraźna. */
const KTORE = [
  ['w', /\b(ciezsz\w*|lzejsz\w*|(wiecej|mniej) waz[ya]|waz[ya] (wiecej|mniej)|wieksz\w*|mniejsz\w*)\b/, /\b(lzejsz\w*|mniej|mniejsz\w*)\b/, ['Więcej waży', 'Mniej waży']], ['v', /\b(szybsz\w*|szybciej|wolniejsz\w*|wolniej)\b/, /\bwolniej\w*/, ['Szybciej biega', 'Wolniej biega']],
  ['l', /\b((dluzej|krocej) zyj[ae]|zyj[ae] (dluzej|krocej))\b/, /\bkrocej\b/, ['Dłużej żyje', 'Krócej żyje']], ['d', /\b(wyzsz\w*|nizsz\w*|dluzsz\w*|krotsz\w*)\b/, /\b(nizsz\w*|krotsz\w*)\b/, ['Rozmiarem wygrywa', 'Mniejszy rozmiar ma']],
];
/** Dwa zwierzęta na ekranie: „a kto szybciej biega?” pyta o tę samą parę. */
const para = (dom, dwa) => ({ typ: 'atlas', co: 'dom', dom, dwa, kod: null, wybor: dwa.map((id) => ({ n: `${wielka(DOMY[id].n[0])} ${DOMY[id].o || '🐾'}`, zrob: 'dom:' + id })) });
const PRZY_KTORE = /^(ciezsz|lzejsz|wiecej|mniej|wieksz|mniejsz|szybsz|szybciej|wolniej|dluzej|krocej|wyzsz|nizsz|dluzsz|krotsz|ktor|od|niz|czy|zwierz|kto$|co$|albo$|z$|tych$|nich$)/;
export function ktoryWiekszy(m, tok, q, l) {
  if (l.length !== 2 || MOJE.test(q) || !/\b(kto|co|ktor[yea]|czy)\b/.test(q)) return null; const [a, b] = l.map((h) => h.id), k = KTORE.find(([co, re]) => re.test(q) && ILE[a]?.[co] && ILE[b]?.[co] && (co !== 'd' || (pasujeMiara(q, a) && pasujeMiara(q, b)))); if (!k) return null;
  const [co, , odwrotnie, slowa] = k; if (!jasne(tok, new Set(l.flatMap((h) => h.u)), PRZY_KTORE)) return null;
  const [x, y] = [ILE[a][co][1], ILE[b][co][1]], maly = odwrotnie.test(q), wygrywa = (x > y) !== maly ? a : b, remis = Math.max(x, y) / Math.min(x, y) < 1.15;
  return mow(m, [remis ? 'To prawie remis!' : `${slowa[+maly]} ${DOMY[wygrywa].n[0]}!`, pierwsze(ILE[a][co][0]), pierwsze(ILE[b][co][0])], { zrodlo: 'ile:' + a, nastroj: 'zdziwienie', gest: 'glowka', obrazek: [a, b].map((id) => DOMY[id].o).filter(Boolean), ekran: paski([a, b].map((id) => pasek(id, co))), czeka: para(wygrywa, [a, b]) });
}
/** „Ile waży słoń?”, „Jak długo żyje koń?” Null: nie mamy tej liczby albo pytanie jest o coś innego („Jak długą szyję ma żyrafa?”). */
export function ileMa(m, tok, q, l, obok) {
  if (l.length !== 1 || MALUSZEK.test(q)) return null; const id = l[0].id, co = O_CO.find(([, re]) => re.test(q))?.[0]; if (!co || !jasne(tok, new Set(l[0].u), MOJE)) return null;
  if (MOJE.test(q)) return /\b(moj\w*|nasz\w*)\b/.test(q) && DOMOWE.has(id) ? mow(m, 'Tego nie wiem, bo twojego zwierzaka jeszcze nie znam! Zapytaj o to kogoś w domu.', { zrodlo: 'brak-liczby', nastroj: 'pogoda', gest: 'glowka', czeka: obok(m, id, 'brak') }) : null; if (!ILE[id]) return null;
  const ma = co === 'd' && !ILE[id].d && /\b(duz|wielk|rozmiar)/.test(q) ? 'w' : co, x = ILE[id][ma]; return x && pasujeRuch(q, x[0]) && (ma !== 'd' || pasujeMiara(q, id)) ? liczba(m, id, ma, obok) : null;
}
/** Pytanie o liczbę jest jasne, ale jej nie znamy (i żadna karta też nie): lepiej powiedzieć to wprost niż mówić o czymś innym. */
export function brakLiczby(m, tok, q, l, obok) {
  const dwa = l.length === 2 && KTORE.some(([, re]) => re.test(q)) && /\b(kto|co|ktor[yea]|czy)\b/.test(q); if (!(dwa || (l.length === 1 && !/\bczy\b/.test(q) && O_CO.some(([, re]) => re.test(q)))) || MOJE.test(q) || !jasne(tok, new Set(l.flatMap((h) => h.u)), dwa ? PRZY_KTORE : MALUSZEK)) return null;
  return mow(m, 'Tej liczby nie znam, a zmyślać nie chcę. Możesz poszukać jej z kimś dorosłym w encyklopedii!', { zrodlo: 'brak-liczby', nastroj: 'pogoda', gest: 'glowka', czeka: dwa ? para(l[0].id, l.map((h) => h.id)) : obok(m, l[0].id, 'brak') });
}
/** „Ile nóg ma krowa?” Pająk, ślimak i ośmiornica mają o tym własne karty. */
const NOGI = { wieloryb: 'Ani jednej! Wieloryb ma płetwy i wielki ogon.', delfin: 'Ani jednej! Delfin ma płetwy i ogon.', foka: 'Foka zamiast łap ma cztery płetwy.', nietoperz: 'Dwie małe nóżki, a do tego dwa skrzydła!', kangur: 'Cztery łapy, ale skacze na dwóch tylnych.', waz: 'Ani jednej! Wąż porusza się całym ciałem.', goryl: 'Dwie nogi i dwie ręce, tak jak ty!', szympans: 'Dwie nogi i dwie ręce, tak jak ty!', orangutan: 'Dwie nogi i dwie bardzo długie ręce!', zolw: 'Cztery! A żółwie morskie mają zamiast nóg płetwy.', rekin: 'Ani jednej! Rekin ma płetwy.', ryba: 'Ani jednej! Ryby mają płetwy.' };
const MALE_NOGI = { pajak: 'Aż osiem! A owady mają po sześć.', mrowka: 'Sześć, tak jak wszystkie owady.', pszczola: 'Sześć, tak jak wszystkie owady.', slimak: 'Tylko jedną! Sunie na niej powolutku.', osmiornica: 'Osiem ramion! Ja plączę się już przy czterech łapkach. Hihihi!' };
export function ileNog(m, tok, q, l, obok, dalej = false) {
  if (l.length !== 1 || !/\bile\b.*\b(nog|nogi|nozek|nozki|lap|lapy|lapek|lapki|kopyt|kopytek)\b/.test(q)) return null; const id = l[0].id, g = gromada(id); if ((['owad', 'pajeczak', 'mieczak'].includes(g) && !(dalej && MALE_NOGI[id])) || !tok.every((s, i) => l[0].u.includes(i) || WYPELNIACZE.has(s) || /^(ile|ma|maja|nog|nogi|noz\w+|lap\w*|kopyt\w*|kazd\w*|jeden|jedna|razem)$/.test(s))) return null;
  const x = DOMY[id], lap = /\blap/.test(q); return mow(m, NOGI[id] || MALE_NOGI[id] || (g === 'ptak' ? `Dwie, tak jak ty! A do tego dwa skrzydła.` : `${wielka(x.n[0])} ma cztery ${lap ? 'łapy' : 'nogi'}: dwie z przodu i dwie z tyłu.`), { zrodlo: 'nogi:' + id, gest: 'kiwnij', obrazek: x.o || null, ekran: ekranZwierza(x), czeka: { ...obok(m, id, 'nogi'), pyt: [['ile', lap ? 'lap' : 'nog', 'ma'], []] } });
}
/** Obrazek, a gdy go nie mamy, globus z miejscem, gdzie zwierzę żyje. */
const ekranZwierza = (x) => (x?.o ? { typ: 'obrazek' } : x?.g ? globusDomu(x) : undefined);
/** Dla modelu: pewna liczba o zwierzęciu z pytania. */
export const faktIle = (q, id) => { const co = O_CO.find(([, re]) => re.test(q))?.[0]; return (co && ILE[id]?.[co]?.[0]) || null; };

// ------------------------------------------------------------------ „czy delfin to ryba?”

const TEZ = Object.entries(TEZ_ZWIERZETA).map(([id, [n, , w]]) => ({ id, n, re: new RegExp(w) })), KTORA = Object.entries(GRUPY).map(([g, [, , w]]) => ({ g, re: new RegExp(w) }));
const gromada = (id) => Object.keys(GROMADA).find((g) => GROMADA[g].includes(id)) || 'ssak', nazwa = (id) => wielka(DOMY[id]?.n[0] || TEZ_ZWIERZETA[id][0]);
const nalezy = (id, g) => (RODZINA[g] ? RODZINA[g].includes(id) : gromada(id) === g), JAKA_GRUPA = /\b(jakim|jakiej|jaka|jakie)\b.*\b(zwierze\w*|zwierzat|grup\w*|gromad\w*|rodzin\w*)\b/, ZWIERZE = /^zwierz(e|eta|eciem|etami|ak|aki|akiem)$/;
const PRZY_GRUPACH = new Set('czy to jest sa nalezy naleza do jakim jakiej jaka jakie grupy grupa gromady gromada rodziny rodzina zwierzat zwierze zwierzeciem zwierzeta naprawde tez dzikie dziki domowe domowy bardziej raczej'.split(' '));
function odpowiedzTo(id, l, robak) {
  const g0 = gromada(id), sam = id === g0, n = nazwa(id), [, , , laczy] = GRUPY[g0], to = `${n} to ${GRUPY[g0][0]}`; if (robak && WLASNE_TO[id + ':robak']) return [WLASNE_TO[id + ':robak'], g0];
  if (!l.length) return [`${to}${sam ? '' : '.'} ${laczy}`, g0];
  if (l.length > 1) { const tak = l.find((g) => nalezy(id, g)); return tak ? [`${n} to ${GRUPY[tak][0]}! ${GRUPY[tak][3]}`, tak] : [`Ani jedno, ani drugie! ${to}. ${laczy}`, g0]; }
  const g = l[0], wlasne = WLASNE_TO[`${id}:${g}`]; if (wlasne) return [wlasne, RODZINA[g] ? g : g0];
  if (id === g) return null;                                                                           // „czy kot to kot?”
  if (sam) return [`Nie! ${wielka(GRUPY[g0][1])} i ${GRUPY[g][1]} to dwie różne grupy zwierząt. ${laczy}`, g0];
  if (nalezy(id, g)) return [`Tak! ${n} ${g === 'kot' ? 'należy do rodziny kotów' : 'to ' + GRUPY[g][0]}. ${GRUPY[g][3]}`, g];
  return RODZINA[g] && g0 === 'ssak' ? [`Nie! ${to}, ale nie ${GRUPY[g][0]}. ${GRUPY[g][3]}`, g] : [`Nie! ${to}. ${laczy}`, g0];
}
/** Pytanie bez zwierzęcia, żeby „a wieloryb?” dostało tę samą odpowiedź co „czy delfin to ryba?”. */
const wzor = (tok, u) => [tok.slice(0, Math.min(...u)), tok.slice(Math.max(...u) + 1)];
/** „Czy delfin to ryba?”, „Delfin to ssak czy ryba?”, „Jakim zwierzęciem jest żółw?” `c`: zwierzę z ekranu, gdy dziecko pyta tylko „a to ryba?”. */
export function czyTo(m, tok, q, l, pyta, obok, c = null) {
  const i = tok.findIndex((s) => /^(to|jest|sa|nalezy|naleza)$/.test(s)), czy = /\bczy\b/.test(q), jaka = JAKA_GRUPA.test(q); if (i < 0 || MOJE.test(q) || !(czy || pyta || jaka)) return null;
  const inne = TEZ.flatMap((x) => { const j = tok.findIndex((s) => x.re.test(s)); return j < 0 ? [] : [{ id: x.id, u: [j] }]; }), wszystkie = [...l, ...inne].sort((a, b) => Math.min(...a.u) - Math.min(...b.u));
  const przed = wszystkie.map((h) => ({ ...h, u: h.u.filter((n) => n < i) })).find((h) => h.u.length), kto = jaka ? wszystkie[0] : przed || (c ? { id: c, u: [] } : null); if (!kto) return null;      // „czy panda to miś?”: „miś” stoi już po „to”
  const grupy = tok.flatMap((s, j) => (j > i && !kto.u.includes(j) ? KTORA.filter((x) => x.re.test(s)).map((x) => ({ g: x.g, j })).slice(0, 1) : [])), zwierze = tok.findIndex((s, j) => j > i && ZWIERZE.test(s)), robak = grupy.some((x) => /^(robak|insekt)/.test(tok[x.j]));
  if (!grupy.length && !jaka && !(zwierze > 0 && czy)) return null; const u = new Set([...kto.u, ...grupy.map((x) => x.j)]);
  if (!tok.every((s, j) => u.has(j) || PRZY_GRUPACH.has(s) || WYPELNIACZE.has(s)) || (/\b(dzik|domow)\w*/.test(q) && !jaka)) return null;                                  // „czy kot to dzikie zwierzę?” to inne pytanie
  const [t, g] = !grupy.length && !jaka ? [WLASNE_TO[kto.id + ':zwierze'] || `Tak! ${nazwa(kto.id)} to zwierzę${gromada(kto.id) === kto.id ? '' : `, a dokładnie ${GRUPY[gromada(kto.id)][0]}`}. ${GRUPY[gromada(kto.id)][3]}`, gromada(kto.id)] : odpowiedzTo(kto.id, [...new Set(grupy.map((x) => x.g))], robak) || []; if (!t) return null;
  const x = DOMY[kto.id]; return mow(m, robak && !WLASNE_TO[kto.id + ':robak'] ? t.replace(/^(Tak|Nie)! /, '') : t, { zrodlo: 'to:' + g, gest: 'kiwnij', obrazek: x?.o || null, ekran: ekranZwierza(x), czeka: x ? { ...obok(m, kto.id, 'to'), pyt: kto.u.length ? wzor(tok, kto.u) : [['czy'], tok.slice(i)] } : null });
}

// ------------------------------------------------------------------ czy gryzie, czy można pogłaskać

const GROZI = /\b(grozn\w*|niebezpieczn\w*|gryz(ie|a)|ugryz\w*|pogryz\w*|jadowit\w*|trujac\w*|zadl(i|a)|uzadl\w*|kluj(e|a)|atakuj(e|a)|zaatakuj\w*|agresywn\w*|drapi(e|a)|podrap\w*)\b/, GLASKA = /\b(po)?gla(skac|szcze|szcz|skamy|skam)\b|\b(dotknac|dotykac|przytulic|przytulac)\b/;
const SPOTKANIE = /\b(spotka\w*|zobacz\w*|widz\w*|znajd\w*|znalaz\w*|natkn\w*|podejdzie|podchodzi|przyjdzie|wejdzie|wleci|wlecial\w*)\b/;
const PRZY_GROZNYCH = /^(moze|moga|mozna|moge|wolno|mnie|nas|czlowieka|ludzi|ludzie|dla|kogos|czasem|zawsze|bardzo|obc\w*|cudz\w*|nieznan\w*|dzik\w*|kazd\w*|wszystkie|sa|jest|psu|jak|bezpiecznie|sie|do|podejsc|ktos|gdy|jesli|lesie|ogrodzie|parku|domu|podworku|polsc\w*|polski\w*)$/;
/** „Czy pies gryzie?”, „Czy wąż jest jadowity?”, „Czy mogę pogłaskać obcego psa?” */
export function ostroznie(m, tok, q, l, pyta, obok) {
  const dotyk = GLASKA.test(q), grozi = GROZI.test(q); const osa = tok.findIndex((s) => /^(osa|osy|ose|os|szerszen\w*)$/.test(s)), h = l[0] || (osa >= 0 && { id: 'pszczola', u: [osa], bez: 1 });
  const coRobic = /\bco (ja |mam |trzeba |powin\w+ )*(z?robic|robi sie|robimy|zrobimy)\b/.test(q) && SPOTKANIE.test(q), czemu = /\b(dlaczego|czemu|kiedy)\b/.test(q);
  if (!h || l.length > 1 || !(dotyk || grozi || coRobic) || !(pyta || coRobic || czemu || /\bczy\b/.test(q) || (dotyk && /^((a|no|hej|pandziczku) )*jak\b/.test(q))) || MOJE.test(q) || (/\b(po co|kto|co|ile)\b/.test(q) && !coRobic) || h.id === 'ryba') return null;
  if (coRobic && !dotyk && !grozi) { if (h.id !== 'pszczola' && h.id !== 'waz' && DOMOWE.has(h.id)) return null; } else if (czemu && (dotyk || !(h.id === 'pszczola' || DOMOWE.has(h.id)))) return null;      // o obcym psie jest karta, a „dlaczego lew jest groźny?” to inne pytanie
  if (!tok.every((s, i) => h.u.includes(i) || (coRobic && /^(co|robic|zrobic|robi|robimy|zrobimy|mam|trzeba|powin\w+)$/.test(s)) || (czemu && /^(dlaczego|czemu|kiedy)$/.test(s)) || SPOTKANIE.test(s) || GROZI.test(s) || GLASKA.test(s) || PRZY_GROZNYCH.test(s) || WYPELNIACZE.has(s))) return null;
  const klucz = h.id === 'pszczola' || h.id === 'waz' ? h.id : coRobic && !dotyk && !grozi ? 'spotkanie' : GROZNE.has(h.id) ? 'duze' : DOMOWE.has(h.id) ? (dotyk ? (h.id === 'pies' ? 'glaskanie-pies' : 'glaskanie') : 'domowe') : 'male', x = DOMY[h.id];
  return mow(m, klucz === 'duze' ? CZY_ZJE_CZLOWIEKA : OSTROZNIE[klucz], { zrodlo: 'uwaga:' + klucz, nastroj: 'pogoda', gest: 'kiwnij', obrazek: h.bez ? '🐝' : x.o || null, ekran: h.bez ? { typ: 'obrazek' } : ekranZwierza(x), czeka: { ...obok(m, h.id, 'uwaga'), pyt: wzor(tok, h.u) } });
}
