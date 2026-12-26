// Tłumaczenie słówek bez modelu: „jak jest po angielsku kot?”, „co znaczy dog?”, „policz po angielsku do pięciu”, „powiedz kolory po angielsku”.
import { uprosc, liczbyW, slownie } from './tekst.js';
import { SLOWNICZEK, CECHY, ZESTAWY, JEDNOSTKI, DZIESIATKI } from '../tresci/slowniczek.js';

// ------------------------------------------------------------------ szukanie słówka

const DOKLADNIE = new Map(), ODMIANY = [], ANGIELSKIE = new Map(), ZE_SLUCHU = new Map(), cecha = new Set(CECHY), dodaj = (m, k, w) => { if (k && !m.has(k)) m.set(k, w); };
for (const w of SLOWNICZEK) { dodaj(DOKLADNIE, uprosc(w[0]), w); dodaj(ANGIELSKIE, uprosc(w[1]), w); dodaj(ZE_SLUCHU, uprosc(w[2]), w); }
for (const w of SLOWNICZEK) {
  const p = uprosc(w[0]), inne = w[3] || ''; for (const f of inne.replace(/^=/, '').split('|')) dodaj(DOKLADNIE, f, w);
  if (inne[0] === '=' || p.includes(' ')) continue;
  const samogloska = /[aeoyi]$/.test(p), rdzen = samogloska ? p.slice(0, -1) : p;
  if (rdzen.length > 2) ODMIANY.push({ w, rdzen, konce: cecha.has(w) ? (/[kg]$/.test(rdzen) ? /^(a|i|ie|iego|iej|im|ich)$/ : /^(y|i|a|e|ego|ej|ym|im|ych|ich)$/) : samogloska ? /^(y|i|e|o|a|u|ie|om|ami|ach)$/ : /[ńśćź]$/.test(w[0]) ? /^(i|ie|ia|iu|iem|iom)$/ : /^(y|i|e|a|u|ie|ow|em|om|owie)$/ });
}
const FRAZY = [...DOKLADNIE.keys()].filter((f) => f.includes(' ')).sort((a, b) => b.length - a.length);
/** „kot”, „koty”, „kotek” -> [kot, cat, ket]. Czego nie ma, tego nie zgaduje. */
export const slowko = (s) => DOKLADNIE.get(s) || ODMIANY.find((x) => s.startsWith(x.rdzen) && x.konce.test(s.slice(x.rdzen.length)))?.w || null;
/** 21 -> ['twenty-one', 'tłenti łan'] */
export function liczbaPoAngielsku(n) {
  if (!Number.isInteger(n) || n < 0 || n > 1000) return null; if (n === 1000) return ['one thousand', 'łan fałzend']; if (n < 20) return JEDNOSTKI[n];
  if (n < 100) { const [d, j] = [DZIESIATKI[Math.floor(n / 10)], JEDNOSTKI[n % 10]]; return n % 10 ? [`${d[0]}-${j[0]}`, `${d[1]} ${j[1]}`] : d; }
  const s = JEDNOSTKI[Math.floor(n / 100)], r = n % 100 ? liczbaPoAngielsku(n % 100) : null; return [`${s[0]} hundred${r ? ' and ' + r[0] : ''}`, `${s[1]} handred${r ? ' end ' + r[1] : ''}`];
}

// ------------------------------------------------------------------ o co pyta dziecko

const PO_ANGIELSKU = /\b(po angielsku|na angielski|w jezyku angielskim|angielskie slow(o|ko) na)\b/g, PO_POLSKU = /\b(po polsku|na polski|w jezyku polskim)\b/g, INNE = /\bpo (niemiecku|francusku|hiszpansku|wlosku|ukrainsku|rosyjsku|japonsku|chinsku|koreansku|czesku|slowacku|norwesku|szwedzku|finsku|dunsku|turecku|arabsku|portugalsku|wegiersku|grecku|lacinie|litewsku|holendersku|slasku|kaszubsku)\b/;
const PYTA = /^((a|ale|no|ej|hej|to|i|prosze|pandziczku|czy) )*(jak|co|czy|powiedz|powiesz|przetlumacz\w*|tlumacz\w*|napisz\w*|wiesz|umiesz|znasz|potrafisz|mozesz|naucz\w*|podaj|jaki\w*|jaka|ile|policz\w*|licz|liczymy|wymien|chce)\b/;
const OPOWIADA = /\b(mowi|mowia|mowie|mowimy|ucze|uczy|uczymy|ucza|uczyl\w*|lubie|umiem|umie|znam|mam|mial\w*|jest|sa|czyta\w*|oglada\w*|rozmawia\w*|gada\w*|spiewa\w*|moj|moja|pani|pan)\b/;
const MOWA = /^(mow(i|ic|isz|ia|imy|ie|a|e)?|powie\w*|wypowie\w*|wymawia\w*|wymow\w*|tlumacz\w*|przetlumacz\w*|naucz(ysz|yc|cie)?|poucz\w*|umie\w*|potraf\w*|zna(sz|cie|czy|cz\w*)|oznacza|opowiedz|opowiesz|nazyw\w*|napisz\w*|napisac|zapisz\w*|zapisac|pisze|pisza|piszemy|porozmawia\w*|pogada\w*|pocwicz\w*|odpowiedziec|odpowiadac|odpowiada\w*|zapytac|spytac|brzmi\w*|poda(j|sz)|pokaz\w*|przeczyta\w*|pomoz\w*|wymien\w*)$/;
const ZBEDNE = new Set('a i o w na do dla jak co czy to te ten ta jest sa bedzie byloby beda sie mi mnie nam slowo slowko slowka slowek wyraz cos czegos jakies jakis jakas jaki jaka jakie prosze pandziczku wiesz teraz chce chcialbym chcialabym wiedziec azeby mozna ile moge mozesz mam mozemy trzeba da dam jeszcze raz no ok okej dobra hej ej e angielskie angielskiego angielski tylko tez ty razem ze'.split(' '));
const TEZ_PO_POLSKU = new Set(['i', 'a', 'my', 'go', 'me', 'sad', 'ten', 'no', 'film', 'test', 'robot', 'panda', 'zebra', 'tablet', 'pizza', 'pasta', 'weekend', 'lemon', 'lamp', 'tv']);
const tylkoTresc = (u) => u.split(' ').filter((s) => s && !ZBEDNE.has(s) && !MOWA.test(s)), bezRodzajnika = (s) => s.replace(/^(a|an|the) /, '');
export const poAngielskuMa = (s, sluch) => { const x = bezRodzajnika(s); return ANGIELSKIE.get(s) || ANGIELSKIE.get(x) || (x.length > 3 && x.endsWith('s') && ANGIELSKIE.get(x.slice(0, -1))) || (sluch && x.length > 1 && ZE_SLUCHU.get(x)) || null; };

/** „orange” to i pomarańczowy, i pomarańcza */
const naPolski = (w) => ({ w: [[...new Set(SLOWNICZEK.filter((x) => x[1] === w[1]).map((x) => x[0]))].slice(0, 2).join(' albo '), w[1], w[2]], naPolski: true });

/** undefined: to nie jest prośba o tłumaczenie. { nieznane }: jest, ale tego słówka nie ma. { lekcja }: samo „mów po angielsku”. { liczby }: do ilu policzyć. { zestaw }: numer zestawu. { lista }: kilka słówek naraz. Reszta: { w: [po polsku, po angielsku, jak czytać] }. */
export function tlumaczenie(tekst) {
  const jakMowi = (s) => (String(tekst).toLowerCase().match(/[\p{L}\d]+/gu) || []).find((x) => uprosc(x) === s) || s;
  let u = uprosc(tekst).replace(/[^a-z0-9 -]/g, ' ').replace(/ +/g, ' ').trim(); const pyta = PYTA.test(u) || /\?/.test(tekst), ang = u.search(PO_ANGIELSKU) >= 0, pol = u.search(PO_POLSKU) >= 0;
  if (!ang && INNE.test(u)) return pyta || (!OPOWIADA.test(u) && tylkoTresc(u.replace(INNE, ' ')).length < 3) ? { nieznane: 'inny' } : undefined;
  if (!ang && (pol || /\bco (to )?(znaczy|oznacza)\b/.test(u))) {
    const s = u.replace(PO_POLSKU, ' ').replace(/\b(jak|jest|bedzie|to|co|znaczy|oznacza|sie|mowi|slowo|slowko|powiedz|powiedziec|przetlumacz\w*|angielskie|czyli|pandziczku|prosze|wiesz|mi|czy)\b/g, ' ').replace(/ +/g, ' ').trim(), w = s && poAngielskuMa(s, pol);
    if (w && (pol || !TEZ_PO_POLSKU.has(s))) return naPolski(w); return pol && s && /\b(jak|co|przetlumacz\w*)\b/.test(u) && !slowko(s) ? { nieznane: 'angielski' } : undefined;
  }
  if (!ang) return undefined;
  const czyste = u.replace(/^.*\b(?=jak (jest|bedzie|powiedziec|sie mowi|to powiedziec)\b)/, ''), pytanie = pyta || czyste !== u; u = czyste; const r = u.replace(PO_ANGIELSKU, ' ').replace(/ +/g, ' ').trim(), t = tylkoTresc(r);
  const goly = r.replace(/\b(jak|jest|bedzie|sie|mowi|powiedziec|przetlumacz|slowo|slowko|pandziczku)\b/g, ' ').replace(/ +/g, ' ').trim(), sam = DOKLADNIE.get(goly) || DOKLADNIE.get(r.replace(/^jak (jest|bedzie|powiedziec|to|sie mowi)? ?/, '').trim()); if (sam) return { w: sam };
  if (!pytanie && (OPOWIADA.test(r) || t.length > 3)) return undefined;                                  // „mój tata mówi po angielsku” to opowieść, a nie pytanie
  if (/\b(policz\w*|licz|liczyc|liczymy|liczenie|liczby|liczb|cyfry|cyferki|numerki)\b/.test(r)) { const l = liczbyW(r).map((x) => x.wart).filter((n) => Number.isInteger(n) && n > 1); return { liczby: Math.min(20, l.length ? Math.max(...l) : 10) }; }
  const z = ZESTAWY.findIndex((x) => x.w.test(r)); if (z >= 0) return { zestaw: z };
  for (const f of FRAZY) if (` ${r} `.includes(` ${f} `) && !tylkoTresc(` ${r} `.replace(` ${f} `, ' ')).length) return { w: DOKLADNIE.get(f) };
  const lat = /\bmam (.+?) (lat|lata|latek)\b/.exec(r), ile = lat && liczbyW(lat[1])[0]?.wart, wiek = ile > 0 && liczbaPoAngielsku(ile); if (wiek) return { w: [`mam ${slownie(ile)} ${lat[2]}`, `I'm ${wiek[0]} years old`, `ajm ${wiek[1]} jirz old`] };
  if (!t.length) return { lekcja: true };
  const l = liczbyW(t); if (l.length === 1 && l[0].od === 0 && l[0].do === t.length) { const x = liczbaPoAngielsku(l[0].wart); if (x) return { w: [slownie(l[0].wart), ...x] }; }
  const s = t.join(' '), w = slowko(s); if (w) return { w };
  if (t.length === 2) { const [c, x] = t.map(slowko); if (c && x && cecha.has(c) && !cecha.has(x)) return { w: [[c, x].map((y, i) => (uprosc(y[0]) === t[i] ? y[0] : jakMowi(t[i]))).join(' '), `${c[1]} ${x[1]}`, `${c[2]} ${x[2]}`] }; }
  const kilka = t.length < 5 && t.length > 1 && t.map(slowko); if (kilka && kilka.every(Boolean)) return { lista: kilka };
  const p = poAngielskuMa(s, true); return p ? naPolski(p) : { nieznane: 'angielski' };
}

/** Słówka z zestawów od razu z tłumaczeniem. */
export const ZESTAW = ZESTAWY.map((z) => ({ ...z, l: z.l?.map((x) => DOKLADNIE.get(uprosc(x))) }));
