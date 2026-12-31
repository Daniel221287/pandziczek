// Kolorowanka na życzenie: co dziecko chce mieć na rysunku. Zwykłe reguły na słowach, bez AI i bez sieci. Rysunek składa sklada-rysunek.js.
import { BRON, BRZYDKIE, CUDZE, GDZIE, KTO, NA_CZYM, NA_SOBIE, NIEMILE, PRZEBRANI, STRASZNE } from '../tresci/rysunki-slowa.js';
import { IMIONA } from './imiona.js';
import { uprosc } from './tekst.js';

// ------------------------------------------------------------------ zapis

/** plan: { kto: [{ id, na: [dodatki] }], gdzie, ziarno, wiek, jazda }. jazda: pierwszy jedzie na ostatnim. */
export const naId = (p) => ['moja', p.kto.map((b) => [b.id, ...b.na].join('+')).join('.'), p.gdzie, p.ziarno, p.wiek, ...(p.jazda ? ['j'] : [])].join('~');
export function zId(id) {
  const [m, kto, gdzie, ziarno, wiek, j] = String(id).split('~'); if (m !== 'moja' || !kto || !GDZIE[gdzie] || !/^\d{1,9}$/.test(ziarno) || !/^\d{1,2}$/.test(wiek)) return null;
  const l = kto.split('.').slice(0, 3).map((x) => { const [b, ...na] = x.split('+'); return { id: b, na: na.filter((d) => NA_SOBIE[d]) }; }); return l.every((b) => KTO[b.id]) ? { kto: l, gdzie, ziarno: +ziarno, wiek: +wiek, jazda: j === 'j' && l.length > 1 && wozi(l.at(-1).id) } : null;
}

/** Gdzie bohater jest u siebie, gdy dziecko nie powiedziało, gdzie ma być. */
const DOM = { pandziczek: ['las', 'laka', 'dzungla'], zajaczek: ['laka', 'las'], kot: ['laka', 'pokoj'], pies: ['laka', 'pokoj'], mis: ['las'], lis: ['las'], lew: ['dzungla'], tygrys: ['dzungla'], malpka: ['dzungla'], slon: ['dzungla'], zyrafa: ['dzungla'], swinka: ['farma'], krowa: ['farma'], owca: ['farma', 'laka'], kon: ['farma', 'laka'], traktor: ['farma'], jednorozec: ['chmury', 'zamek'], dinozaur: ['dzungla'], smok: ['zamek'], jez: ['las'], wiewiorka: ['las'], sowa: ['las'], grzyb: ['las'], pingwin: ['zima'], balwan: ['zima'], choinka: ['zima'],
  delfin: ['morze', 'dno'], rybka: ['dno'], rekin: ['dno'], wieloryb: ['morze', 'dno'], osmiornica: ['dno'], syrenka: ['dno'], statek: ['morze'], ksiezniczka: ['zamek'], 'krolewna-z-lodu': ['zima'], rycerz: ['zamek'], wrozka: ['laka', 'chmury'], superbohater: ['miasto'], pirat: ['plaza'], astronauta: ['kosmos'], rakieta: ['kosmos'], robot: ['kosmos', 'miasto'], auto: ['miasto'], 'woz-strazacki': ['miasto'], radiowoz: ['miasto'], karetka: ['miasto'], autobus: ['miasto'], koparka: ['miasto'], pociag: ['laka', 'farma'], samolot: ['chmury'], helikopter: ['miasto', 'chmury'], tort: ['urodziny'], prezent: ['urodziny'], lody: ['plaza'], pilka: ['plaza', 'laka'], domek: ['las', 'laka'], slonce: ['chmury'], serduszko: ['chmury'] };
export const dom = (id, ziarno = 0) => { const l = DOM[id] || ['laka']; return l[ziarno % l.length]; };
/** Czy da się na tym jechać: pasażer siedzi za grzbietem albo za dachem, więc widać go od pasa w górę, a w rakiecie wygląda przez okno. */
export const wozi = (id) => !!NA_CZYM[id];
// ------------------------------------------------------------------ jak to nazwać

const wylicz = (l) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' i ' + l.at(-1)), ubior = (b) => (b.na.length ? ' ' + wylicz(b.na.map((d) => NA_SOBIE[d][0])) : '');
/** „miś i drugi miś”, „myszkę i drugą myszkę” */
const RZECZY = new Set(['auto', 'woz-strazacki', 'radiowoz', 'karetka', 'autobus', 'traktor', 'pociag', 'samolot', 'helikopter', 'rakieta', 'statek', 'koparka', 'tort', 'pilka', 'domek', 'kwiatek', 'choinka', 'lody', 'prezent', 'slonce', 'drzewo', 'serduszko', 'grzyb']);
const ktorys = (id, nr, bier) => { const [n, b] = KTO[id], r = b === n ? (/[oy]$/.test(n) ? 'o' : 'r') : /ę$/.test(b) ? 'z' : 'm'; return nr === 1 ? { o: 'drugie', r: 'drugi', z: bier ? 'drugą' : 'druga', m: bier ? 'drugiego' : 'drugi' }[r] : { o: 'trzecie', r: 'trzeci', z: bier ? 'trzecią' : 'trzecia', m: bier ? 'trzeciego' : 'trzeci' }[r]; };
/** { n: „kotek w koronie na plaży”, b: „kotka w koronie na plaży”, krotko: „kotek” } */
export function nazwa(plan) {
  const gdzie = GDZIE[plan.gdzie][0], krotko = KTO[plan.kto[0].id][0], taki = (b) => (x) => x.id === b.id && x.na.join() === b.na.join(), grupy = plan.jazda ? [] : plan.kto.filter((b, i, l) => l.findIndex(taki(b)) === i).map((b) => ({ b, ile: plan.kto.filter(taki(b)).length }));
  if (grupy.some((g) => g.ile > 1) && grupy.every((g) => g.ile === 1 || !RZECZY.has(g.b.id))) { const w = (bier) => wylicz(grupy.map(({ b, ile }) => { const z = /ę$/.test(KTO[b.id][1]); return KTO[b.id][+bier] + ubior(b) + (ile === 2 ? (z ? ' z koleżanką' : ' z kolegą') : ile > 2 ? (z ? ' z dwiema koleżankami' : ' z dwoma kolegami') : ''); })) + ' ' + gdzie; return { n: w(false), b: w(true), krotko }; }      // „pingwinek w szaliku z dwoma kolegami”
  const jada = plan.jazda ? plan.kto.slice(0, -1) : plan.kto, cz = (bier) => { const byli = {}; return wylicz(jada.map((b) => { const nr = (byli[b.id] = (byli[b.id] ?? -1) + 1); return (nr ? ktorys(b.id, nr, bier) + ' ' : '') + (b.id === 'pandziczek' && nr ? 'Pandziczek' : KTO[b.id][+bier]) + ubior(b); })) + (plan.jazda ? ' ' + NA_CZYM[plan.kto.at(-1).id] + ubior(plan.kto.at(-1)) : ''); };
  return { n: cz(false) + ' ' + gdzie, b: cz(true) + ' ' + gdzie, krotko };
}

// ------------------------------------------------------------------ czytanie

const NAZWY = [
  ...CUDZE.map(([w, id, na, mowi]) => ['cudze', w, { id, na, mowi }]), ...PRZEBRANI.map(([w, id, na]) => ['kto', w, { id, na }]),
  ['kto', '(?:krolewn|krolow|ksiezn|pann)\\w* (?:z lodu|lodow\\w*|ze sniegu|sniegu|sniezn\\w*|zimow\\w*|z krainy lodu)', { id: 'krolewna-z-lodu', na: [] }], ['gdzie', 'zam\\w* z piasku', 'plaza'], ['gdzie', 'domk?u?|w domku', null],
  ...Object.entries(GDZIE).map(([id, [, , w]]) => ['gdzie', w, id]), ...Object.entries(NA_SOBIE).map(([id, [, , w]]) => ['na', w, id]), ...Object.entries(KTO).filter(([, x]) => x[2]).map(([id, [, , w]]) => ['kto', w, { id, na: [] }]),
].filter((x) => x[2]).map(([typ, w, co]) => [typ, new RegExp(`(^|[^a-z0-9])(?:${w})(?![a-z0-9])`, 'g'), co]);
/** Słowa, które nic nie dodają do rysunku. Reszta to coś, czego nie znamy. */
const LUZ = new RegExp(`^(?:${`a ale no to ten ta te tego i oraz z ze w we na nad pod przy o obok kolo razem miedzy za przed do od dla po u ja ty on ona oni mi mnie nam moj\\w* swoj\\w* tw[oa]j\\w* sie siebie sobie tez jeszcze raz teraz juz potem moze czy jak jaki\\w* co cos kto ktos ktor\\w* jest sa bedzie byl\\w* ma maja mial\\w* bardzo troche tak prosze poprosze pros\\w* dobra dobrze ok okej hej ej czesc pandziczku chce chcemy chc\\w* wole ochote mam mamy lubi\\w* kocha\\w*
zrob\\w* rob\\w* wygeneruj\\w* generuj\\w* wymysl\\w* stworz\\w* narysuj\\w* narysow\\w* rysuj\\w* rysow\\w* rysun\\w* namaluj\\w* namalow\\w* maluj\\w* malow\\w* pomalow\\w* kolor\\w* pokolor\\w* malowank\\w* obraz\\w* daj dawaj pokaz\\w* mozesz umiesz potraf\\w* moze[mn]\\w* wydrukuj\\w* przygotuj\\w* dodaj\\w* doloz\\w* dorysuj\\w* zaloz\\w* ubierz\\w* wstaw\\w* zmien\\w*
jeden jedn\\w* dwa dwie dwoch dwoma dwoje trzy trzech trzema duz\\w* mal(?:y|a|e|ego|ej|ych|ymi|utk\\w*|enk\\w*) wielk\\w* ogromn\\w* wesol\\w* fajn\\w* ladn\\w* sliczn\\w* piekn\\w* slodk\\w* slodziutk\\w* smieszn\\w* kochan\\w* mil\\w* now\\w* inn\\w* super zlot\\w* rozow\\w* czerwon\\w* niebiesk\\w* zielon\\w* zolt\\w* czarn\\w* bial\\w* teczow\\w* kolorow\\w* swiec\\w* magiczn\\w* urodzinow\\w* strazack\\w* pozarn\\w* policyjn\\w* morsk\\w* zimow\\w*
jedzie jedzi\\w* jada jad\\w* jezdz\\w* leci leca lec\\w* lata lata\\w* plynie plyna plyw\\w* siedz\\w* stoi stoja stoj\\w* skacz\\w* biega\\w* biegn\\w* tancz\\w* spiew\\w* macha\\w* bawi\\w* gra graj\\w* spi spia lezy ide idzie ida jedza je trzyma\\w* nosi\\w* prowadz\\w* kieruj\\w* pilotuj\\w* opala\\w* mieszka\\w* przytula\\w* usmiech\\w* ktory glow\\w* glowie nosi nosie nosek szyi szyj\\w* rece lapk\\w* reku ubran\\w* kredkami kredek druku wydruku mama mamo tata tato zwierz\\w* przyjaciel\\w* przyjazn\\w* koleg\\w* rodzin\\w* domu lodu lodow\\w* wod\\w* sam\\w* wszyst\\w* chyba wiesz taki\\w* taka takie normaln\\w* prawdziw\\w* fajowsk\\w* bajkow\\w* zeby azeby aby niech bez zabierz zdejmij usun skasuj wyrzuc zamiast przenies\\w* jada polec\\w* bo albo lub nie`.split(/\s+/).join('|')})$`);
const LICZBY = { dwa: 2, dwie: 2, dwoch: 2, dwoma: 2, dwoje: 2, 2: 2, trzy: 3, trzech: 3, trzema: 3, 3: 3, cztery: 3, piec: 3, duzo: 3, 4: 3, 5: 3 };
/** Zdanie na części: { kto: [{ id, na }], gdzie, luzem: [dodatki bez właściciela], cudze, jazda, nieznane: [słowa], bron, straszne, niemile, brzydkie, ja }. */
export function czytaj(tekst) {
  let u = uprosc(tekst).replace(/[^a-z0-9 ]/g, ' ').replace(/ +/g, ' ').trim().replace(/\bstrzel\w* (?:\w+ )?(?:gol\w*|bramk\w*|karn\w*)/g, 'gra w pilke'); const w = { kto: [], gdzie: null, luzem: [], cudze: null, jazda: false, nieznane: [], bron: BRON.test(u), straszne: STRASZNE.test(u), niemile: NIEMILE.test(u), brzydkie: BRZYDKIE.test(u), ja: /\b(?:narysuj\w*|namaluj\w*) mnie\b|\b(?:ze mna|na ktorej jestem ja)$/.test(u), bezUbrania: !/\b(?:strzel\w*|mecz\w*|bramk\w*|pilk\w*)\b/.test(u) && /\b(?:mnie|mna|siebie|sie|mamy|mame|taty|tate|siostr\w*|brat\w*|kole[gz]\w*|pani[ąa]?|pana|dziewczyn\w*|chlop\w*|bab[ey])\b/.test(u) && /\b(?:gol(?:a|y|ego|ej|ych)|nag(?:a|o|iego|iej|ich)|rozebran\w*|bez (?:ubran\w*|majt\w*|bluzk\w*|koszulk\w*|stanik\w*|spod\w*)|w (?:samych )?(?:majtk\w*|bieliznie))\b/.test(u) }; if (w.bezUbrania) w.brzydkie = true;
  u = u.replace(/\b(?:rodzin\w*|rodzic\w*)\b/g, 'mama i tata').replace(/(^|[^oay] )pandziczku\b/g, '$1');      // „Pandziczku, narysuj…” to wołanie, a „kolorowanka o Pandziczku” to bohater
  if (/\b(?:ciebie|toba|siebie)\b/.test(u)) u = u.replace(/\b(?:ciebie|toba|siebie)\b/g, 'pandziczka'); const t = [];
  for (const [typ, re, co] of NAZWY) for (const m of u.matchAll(re)) { const od = m.index + m[1].length, dok = m.index + m[0].length; if (!t.some((x) => od < x.dok && dok > x.od)) t.push({ typ, co, od, dok }); else { const j = t.findIndex((x) => od <= x.od && dok >= x.dok && dok - od > x.dok - x.od && x.typ !== 'cudze'); if (j >= 0 && !t.some((x, i) => i !== j && od < x.dok && dok > x.od)) t[j] = { typ, co, od, dok }; } }
  t.sort((a, b) => a.od - b.od); let przed = [], ost = null;
  t.forEach((x, i) => {
    const wstep = u.slice(0, x.od).trimEnd().split(' '), pop = wstep.at(-1); let { typ, co } = x;
    if (typ === 'na' && co === 'kwiatek' && !(['z', 'ze', 'trzyma', 'ma', 'dodaj', 'doloz', 'daj'].includes(pop) || /^(?:mal|ladn|czerwon)/.test(pop))) { typ = 'kto'; co = { id: 'kwiatek', na: [] }; } if (typ === 'na' && co === 'kwiatek' && !w.kto.length && /\bkolorowank\w* z$/.test(u.slice(0, x.od).trim())) { typ = 'kto'; co = { id: 'kwiatek', na: [] }; }
    if (typ === 'gdzie') { w.gdzie ||= co; return; } if (typ === 'cudze') { w.cudze ||= co.mowi; typ = 'kto'; }
    if (typ === 'na') { if (/^(?:bez|zdejmij)$/.test(pop)) return; if (ost) { for (const b of ost) if (!b.na.includes(co)) b.na.push(co); } else przed.push(co); return; }
    const ile = LICZBY[pop] || LICZBY[wstep.at(-2)] || 1, nowi = Array.from({ length: ile }, () => ({ id: co.id, na: [...co.na, ...przed] })); przed = []; ost = nowi; const jedzie = wozi(co.id) && (/^(?:na|w|we)$/.test(pop) || /\b(?:jedzie|jedzi|jada|leci|leca|plynie|plyna|prowadzi|kieruje|pilotuje)(?: \w+){0,1}$/.test(wstep.join(' '))) && ile === 1; if (jedzie) { w.jazda = true; w.nosiciel = nowi[0]; } w.kto.push(...nowi);
  });
  w.luzem = przed; let reszta = u; for (const x of [...t].reverse()) reszta = reszta.slice(0, x.od) + ' ' + reszta.slice(x.dok); w.nieznane = reszta.split(' ').filter((s) => s.length > 2 && !LUZ.test(s));
  w.rzeczy = w.nieznane.filter((s) => new RegExp(`\\b(?:z|ze|i|oraz|na|w|we|a|narysuj|dodaj|dorysuj) (?:(?:mal|duz|wielk|ladn|kolorow|now)[a-z]* )?${s}\\b`).test(u));      // „kotek z odkurzaczem”: o takiej rzeczy trzeba powiedzieć, że jej nie ma
  const imie = (s) => [s, s.replace(/e$/, 'a'), s.replace(/k[ai]$/, 'ek')].find((x) => IMIONA.has(x)), imiona = w.nieznane.map(imie).filter(Boolean); w.nieznane = w.nieznane.filter((s) => !imie(s));      // „Zosia na koniu”: imienia nigdzie nie zapisujemy, na rysunku jest po prostu dziewczynka
  for (const s of imiona.slice(0, 2).reverse()) { const id = !/a$/.test(s) || s === 'kuba' ? 'chlopiec' : 'dziewczynka'; if (w.kto.length < 3 && !w.kto.some((b) => b.id === id)) w.kto.unshift({ id, na: w.kto.length ? [] : w.luzem.splice(0) }); }
  w.kto = w.kto.filter((b, i, l) => i < 6 && !(l.length > 3 && b.id === 'pandziczek' && l.indexOf(b) !== i)); if (w.jazda) { w.kto = [...w.kto.filter((b) => b !== w.nosiciel).slice(0, 2), w.nosiciel]; if (w.kto.length < 2) { w.kto.unshift({ id: 'pandziczek', na: w.nosiciel.na.splice(0) }); w.sam = true; } } w.nadmiar = w.kto.length > 3; w.kto = w.kto.slice(0, 3); delete w.nosiciel; return w;
}
/** Nowy rysunek z przeczytanego życzenia. Bez bohatera na kartce staje Pandziczek. */
export function zaplanuj(w, { wiek, ziarno }) {
  const kto = (w.kto.length ? w.kto : [{ id: 'pandziczek', na: [...w.luzem] }]).map((b) => ({ id: b.id, na: porzadek(b.id, b.na) })); return { kto, gdzie: w.gdzie || (w.luzem.includes('urodzinowa') || kto.some((b) => b.na.includes('urodzinowa')) ? 'urodziny' : dom(w.jazda ? kto.at(-1).id : kto.find((b) => DOM[b.id] && b.id !== 'pandziczek')?.id || kto[0].id, ziarno)), ziarno, wiek, jazda: !!w.jazda && kto.length > 1 && wozi(kto.at(-1).id) };
}
const GLOWA = ['korona', 'czapka', 'daszek', 'kapelusz', 'urodzinowa', 'helm', 'kokarda', 'wianek'], BEZ_GLOWY = new Set(['tort', 'pilka', 'domek', 'choinka', 'prezent']), BEZ_OCZU = new Set([...BEZ_GLOWY, 'auto', 'woz-strazacki', 'radiowoz', 'karetka', 'autobus', 'traktor', 'pociag', 'samolot', 'helikopter', 'rakieta', 'statek', 'koparka']);
const BEZ_SZYI = new Set([...BEZ_OCZU, 'jez', 'delfin', 'rybka', 'rekin', 'wieloryb', 'pszczola', 'biedronka', 'zolw', 'slimak', 'kwiatek', 'lody', 'slonce', 'drzewo', 'serduszko', 'grzyb']), Z_REKA = new Set(['balonik', 'kwiatek']);
/** Czy ten dodatek ma się czego trzymać u tego bohatera. */
export const pasuje = (id, na) => (GLOWA.includes(na) ? !BEZ_GLOWY.has(id) : na === 'okulary' ? !BEZ_OCZU.has(id) && !['jez', 'delfin', 'rybka', 'rekin', 'wieloryb', 'zolw', 'dinozaur', 'smok', 'kaczka'].includes(id) || id === 'kon' : na === 'szalik' || na === 'peleryna' ? !BEZ_SZYI.has(id) : Z_REKA.has(na) ? !BEZ_SZYI.has(id) || ['zolw'].includes(id) : false);
/** Jedno nakrycie głowy na raz, a dodatek tylko tam, gdzie pasuje. Ostatnio dodany wygrywa. */
const porzadek = (id, na) => { const l = na.filter((d, i) => na.indexOf(d) === i && pasuje(id, d)), g = l.filter((d) => GLOWA.includes(d)); return l.filter((d) => !GLOWA.includes(d) || d === g.at(-1)).slice(0, 4); };

const DODAJ = /\b(?:dodaj|dodasz|doloz|dorysuj|dorysujesz|domaluj|jeszcze|zaloz|zalozysz|ubierz|daj (?:mu|jej|im)|i (?:jeszcze )?z|niech (?:ma|nosi|bedzie)|w (?:koronie|czapce|okularach|pelerynie|szaliku|kapeluszu|helmie)|z (?:balon|kwiat|kokard))\w*/, ZABIERZ = /\b(?:bez|zabierz|zdejmij|usun|skasuj|wyrzuc|nie chce)\b/, ZAMIAST = /\bzamiast\b/;
const po = (l, u) => l.filter((d) => !new RegExp(`\\bzamiast (?:${NA_SOBIE[d][2]})\\b`).test(u));
/** Zmiana bieżącego rysunku: „dodaj koronę”, „a teraz w kosmosie”, „bez czapki”, „jeszcze piesek”. { plan, co: 'dodatek' | 'miejsce' | 'bohater' | 'mniej', w } albo null, gdy to nie o rysunku. */
export function zmien(plan, tekst) {
  const u = uprosc(tekst).replace(/[^a-z0-9 ]/g, ' ').replace(/ +/g, ' ').trim(), w = czytaj(tekst), slow = u.split(' ').length, n = { ...plan, kto: plan.kto.map((b) => ({ ...b, na: [...b.na] })) }; if (slow > 12 || w.straszne || w.brzydkie || w.bron) return w.straszne || w.brzydkie || w.bron ? { zle: true, w } : null;
  if (w.nieznane.length > 1 || (w.nieznane.length && !DODAJ.test(u))) return null; const juz = (b) => n.kto.find((x) => x.id === b.id);
  if (ZABIERZ.test(u) && !ZAMIAST.test(u)) { const zdejmij = Object.keys(NA_SOBIE).filter((d) => new RegExp(`\\b(?:${NA_SOBIE[d][2]})\\b`).test(u)); let ile = 0; for (const b of n.kto) { const l = b.na.filter((d) => !zdejmij.includes(d)); ile += b.na.length - l.length; b.na = l; } if (n.kto.length > 1) for (const b of w.kto) { const i = n.kto.findIndex((x) => x.id === b.id); if (i >= 0 && n.kto.length > 1 && !zdejmij.length) { n.kto.splice(i, 1); ile++; n.jazda = false; } } return ile ? { plan: n, co: 'mniej', w } : null; }
  const dodatki = po(w.luzem, u), dod = DODAJ.test(u) || slow <= 5; if (!dod && !(w.gdzie && /\b(?:teraz|niech|zmien|przenies|a)\b/.test(u))) return null; let co = null;
  if (dodatki.length) { const ilu = n.kto.map((b) => { const p = porzadek(b.id, [...b.na, ...dodatki]), zm = p.join() !== b.na.join(); return zm ? p : null; }), pierwszy = ilu.findIndex(Boolean); if (pierwszy < 0) return { nieda: dodatki[0], w }; const wszyscy = /\b(?:im|wszystk\w*|oboj\w*|kazde\w*)\b/.test(u); ilu.forEach((p, i) => { if (p && (wszyscy || i === pierwszy)) n.kto[i].na = p; }); co = 'dodatek'; }
  for (const b of w.sam ? w.kto.slice(1) : w.kto) { const m = juz(b); if (m && b.na.length) { m.na = porzadek(m.id, [...m.na, ...b.na]); co ||= 'dodatek'; } else if (!m || /\b(?:drug|jeszcze jed)\w*/.test(u)) { if (n.kto.length >= 3 || n.jazda) { if (n.kto.length >= 3) return { pelno: true, w }; n.jazda = false; } n.kto.push({ id: b.id, na: porzadek(b.id, b.na) }); co = 'bohater'; } } if (w.jazda && wozi(n.kto.at(-1).id) && n.kto.length > 1) n.jazda = true;
  if (w.gdzie && w.gdzie !== n.gdzie) { n.gdzie = w.gdzie; co ||= 'miejsce'; } return co ? { plan: n, co, w } : w.gdzie || w.kto.length ? { plan: n, co: 'juz', w } : null;
}
