// „Pandziczek tłumaczy”: prawdziwa lekcja przy stole. Pokazuje, robi razem, daje spróbować samemu, a na końcu sam się myli i dziecko uczy jego.
// Ekran (../lekcja.js) pokazuje stół, stol.js pilnuje, co na nim leży, tresci/tlumaczy.js ma przepisy, a tu jest rozmowa. Wynik liczy program, nie AI.
// Nic nie jest „źle” i nie ma punktów ani poganiania. Po dwóch nieudanych próbach Pandziczek pokazuje sam, a temat wraca do powtórki.
import { DOBRZE, LEKCJE, NAKONIEC, POPRAWIONE, PRAWIE, ROZUMIESZ, START, TERAZ_TY, UCZ_MNIE, ZLEKCJA } from '../tresci/tlumaczy.js';
import { etapWieku, TEMAT } from '../tresci/program.js';
import { wyniki } from './nauka.js';
import { dobrzeIdzie, stopien, trudnoIdzie } from './poziom.js';
import { odtworz, opiszStol, spelnia } from './stol.js';
import { liczbyW, slownie, uprosc } from './tekst.js';

const CZESCI = ['pokaz', 'razem', 'sam', 'uczysz', 'koniec'];
const stan = (m) => (m.lekcja ||= { nr: 0, id: null, byly: [] });
const kontekst = (m, st) => { const L = (a, b) => a + Math.floor(m.los() * (b - a + 1)); return { st, L, z1: (l) => l[L(0, l.length - 1)], miesz: (l) => m.mieszaj(l) }; };
/** Lekcje dla tego wieku: najpierw swojego etapu, od tego, co sprawia kłopot. */
export const lekcjeDla = (wiek) => { const e = etapWieku(wiek); return ZLEKCJA.filter((id) => id[0] === e && !(wiek <= 4 && id === 'p-czytam')); };
function wybierz(m) {
  const d = stan(m), l = lekcjeDla(m.wiek), plan = (m.dziecko?.plan || []).filter((id) => ZLEKCJA.includes(id)), z = plan.length ? plan : l, nowe = z.filter((id) => !d.byly.includes(id));
  if (!nowe.length) { d.byly = d.byly.slice(-1); return z.find((id) => !d.byly.includes(id)) || z[0]; }
  return nowe.find((id) => trudnoIdzie(wyniki(m, id))) || nowe.find((id) => !dobrzeIdzie(wyniki(m, id), id)) || nowe[0];
}

/** Co widzi ekran: stół, część lekcji i czy wolno dotykać. */
const ekran = (m, s, dod = {}) => { const d = m.lekcja; return { typ: 'lekcja', nr: d.nr, id: d.id, n: d.n, cz: CZESCI.indexOf(d.cz), s, opis: `${d.n}. ${opiszStol(s)}`, ...dod }; };
const mow = (m, zdania, s, o = {}, dod = {}) => m.mow(zdania.filter(Boolean).join(' '), { zrodlo: 'lekcja', nastroj: 'pogoda', gest: null, zadanie: true, ekran: ekran(m, s, dod), czeka: { typ: 'lekcja' }, ...o });
const przyciski = (l) => ({ czeka: { typ: 'lekcja', wybor: l } }), odpowiedzi = (d) => przyciski(d.lista.map((n) => ({ n, o: n })));

// ------------------------------------------------------------------ części lekcji

/** Skleja dwie wypowiedzi. Druga układa się pierwsza, bo to na jej pytanie dziecko będzie odpowiadać. */
function potem(m, pierwsza, druga) { const n = druga(), c = m.czeka, r = pierwsza(); m.czeka = c; return { ...r, potem: n }; }

/** Kilka zdań pod rząd, każde z własnym stołem: gdy Pandziczek mówi „osiem”, na stole jest osiem. */
function pokaz(m, przed = '', i = 0) {
  const d = stan(m); d.cz = 'pokaz'; const [t, s] = d.l.pokaz[i];
  if (i === d.l.pokaz.length - 1) return mow(m, [przed, t], s, { p: ROZUMIESZ, ...przyciski([{ n: 'Próbujemy ▶️', a: 'razem' }, { n: 'Jeszcze raz 🔁', a: 'pokaz' }]) });
  return potem(m, () => mow(m, [przed, t], s, { gest: i ? null : 'pokaz' }), () => pokaz(m, '', i + 1));
}
function razem(m, przed = '') { const d = stan(m), r = d.l.razem; d.cz = 'razem'; d.s = r.s; d.zad = r; d.zle = 0; return mow(m, [przed, r.t], r.s, { gest: 'pokaz', nastroj: 'radosc' }, { rusza: 1, cel: r.cel, ...(r.licz ? { licz: 1 } : {}) }); }
/** Pytanie z przyciskami. Stół dalej działa: można sprawdzić na nim, zanim się odpowie. */
function pytanie(m, z, cz, przed = [], rusza = 1) {
  const d = stan(m); d.cz = cz; d.s = z.s; d.zad = z; d.zle = 0; const dobra = z.w !== undefined ? String(z.w) : z.d; d.dobra = dobra; d.lista = z.lista || m.mieszaj([dobra, ...new Set(z.zle.map(String))].filter((x, i, l) => l.indexOf(x) === i));
  const doWyboru = m.wiek <= 7 && z.w === undefined && !z.lista && !z.czyta ? ` Do wyboru: ${d.lista.map((x) => x.toLocaleLowerCase('pl')).join('; ')}.` : '';
  return mow(m, [...przed, z.t + doWyboru], z.s, { nastroj: cz === 'uczysz' ? 'zdziwienie' : 'radosc', gest: cz === 'uczysz' ? 'glowka' : 'pokaz', ...odpowiedzi(d) }, { rusza });
}
const sam = (m, i, przed = []) => { stan(m).i = i; return pytanie(m, stan(m).l.sam[i], 'sam', przed); };
const uczysz = (m, przed = []) => pytanie(m, stan(m).l.uczysz, 'uczysz', [...przed, m.zWorka('lekcja-ucz', UCZ_MNIE)], 0);
function koniec(m, przed = []) {
  const d = stan(m), t = TEMAT[d.id]; d.cz = 'koniec'; if (!d.byly.includes(d.id)) d.byly.push(d.id);
  const dalej = m.ostatniaMinuta ? { czeka: null, zadanie: false } : { p: m.grupa === 'duze' ? 'Kończymy czy jeszcze jeden temat?' : 'Kończymy czy chcesz jeszcze jedną lekcję?', ...przyciski([{ n: 'Wystarczy ✋', a: 'stop' }, { n: 'Nowa lekcja ▶️', a: 'nowa' }]) };
  const razemBez = t.razem.replace(/[^.!?]*\?\s*/g, '').trim();      // jedno pytanie naraz
  return mow(m, [...przed, `Zapamiętaj: ${d.l.umie.charAt(0).toLocaleLowerCase('pl')}${d.l.umie.slice(1)}`, m.wiek <= 6 || !razemBez ? '' : `A bez ekranu: ${razemBez.charAt(0).toLocaleLowerCase('pl')}${razemBez.slice(1)}`], d.s, { nastroj: 'duma', gest: 'brawo', dobrze: true, ...dalej }, { koniec: 1 });
}

/** Odpowiedź na pytanie. Wynik do tematu liczy się tylko z części „sam”, i tylko za pierwszym razem jako „od razu”. */
function odpowiedz(m, o) {
  const d = stan(m), z = d.zad, dobrze = o === d.dobra, uczy = d.cz === 'uczysz';
  if (!dobrze && !d.zle++) { if (d.lista.length > 2) d.lista = d.lista.filter((x) => x !== o); return mow(m, [m.zWorka('lekcja-prawie', PRAWIE), uczy ? (d.l.umie) : z.h, z.t.match(/[^.!?]*\?/g)?.at(-1).trim()], z.s, { nastroj: 'pogoda', gest: 'glowka', ...odpowiedzi(d) }, { rusza: uczy ? 0 : 1 }); }
  if (!uczy) m.skonczone({ co: 'temat:' + d.id, proby: d.zle }, dobrze);
  const s = z.sPo || z.s, wstep = dobrze ? m.zWorka('lekcja-dobrze', DOBRZE) : 'Popatrz, pokażę.'; d.s = s;
  if (uczy) return potem(m, () => mow(m, [dobrze ? '' : wstep, z.po, dobrze ? m.zWorka('lekcja-popr', POPRAWIONE) : ''], s, { nastroj: 'radosc', gest: 'brawo', dobrze }), () => koniec(m));
  const o2 = () => mow(m, [wstep, z.po], s, { nastroj: dobrze ? 'radosc' : 'pogoda', gest: dobrze ? 'brawo' : 'pokaz', dobrze }); return potem(m, o2, () => (d.i + 1 < d.l.sam.length ? sam(m, d.i + 1) : uczysz(m)));
}
/** Dziecko coś zrobiło na stole w części „razem”. Ruchy przychodzą jako lista i są powtarzane tutaj, więc wynik jest pewny. */
function poRuchach(m, zapis) {
  const d = stan(m), r = d.zad; if (d.cz !== 'razem' || !r?.cel) return null; const s = odtworz(d.s, zapis); if (!s) return razem(m);
  if (spelnia(s, r.cel)) return potem(m, () => mow(m, [r.licz ? `${slownie(s.w).replace(/^./, (x) => x.toLocaleUpperCase('pl'))}!` : '', r.po], s, { nastroj: 'radosc', gest: 'brawo', dobrze: true }), () => sam(m, 0, [m.zWorka('lekcja-ty', TERAZ_TY)]));
  return mow(m, [r.pom || 'Jeszcze chwilka. Popatrz na stół i spróbuj dalej.'], r.nadmiar ? r.s : s, { gest: 'pokaz' }, { rusza: 1, cel: r.cel, ...(r.nadmiar ? {} : { zostaw: 1 }) });
}

// ------------------------------------------------------------------ wejścia

function zacznij(m, id) {
  const d = stan(m), st = stopien(wyniki(m, id)); Object.assign(d, { id, nr: d.nr + 1, l: LEKCJE[id](kontekst(m, st)), i: 0, zle: 0 }); d.n = d.l.tytul || TEMAT[id].n; return pokaz(m, `${m.zWorka('lekcja-start', START)} ${d.n.charAt(0).toLocaleLowerCase('pl')}${d.n.slice(1)}.`);
}
/** „lekcja” z półki, „lekcja:temat:m-razy” od rodzica i zdarzenia z ekranu: „lekcja:po:p,p,p”, „lekcja:koniec”. undefined: to nie do mnie. */
export function tlumaczy(m, co) {
  if (!/^lekcja(:|$)/.test(co)) return undefined; const [, a, b] = co.split(':'), d = stan(m);
  if (a === 'koniec') { d.l = null; d.cz = null; return m.mow(m.zWorka('lekcja-koniec', NAKONIEC), { zrodlo: 'lekcja', nastroj: 'pogoda', gest: 'kiwnij' }); }
  if (a === 'licz' && d.l && d.cz === 'razem' && +b > 0 && +b < 21) return mow(m, [`${slownie(+b).replace(/^./, (x) => x.toLocaleUpperCase('pl'))}!`], d.s, {}, { zostaw: 1 });      // dziecko wkłada po jednym, a Pandziczek liczy na głos
  if (a === 'po' && d.l) { const r = poRuchach(m, b); if (r) return r; return d.zad && d.cz !== 'pokaz' ? powtorz(m) : pokaz(m); }
  return zacznij(m, a === 'temat' && ZLEKCJA.includes(b) ? b : wybierz(m));
}
function powtorz(m) { const d = stan(m); return d.cz === 'razem' ? razem(m) : d.cz === 'koniec' ? koniec(m) : mow(m, [d.zad.t], d.zad.s, odpowiedzi(d), { rusza: d.cz === 'uczysz' ? 0 : 1 }); }
function poPrzycisku(m, w) { if (w.o !== undefined) return odpowiedz(m, w.o); return { razem: () => razem(m), pokaz: () => pokaz(m), stop: () => tlumaczy(m, 'lekcja:koniec'), nowa: () => zacznij(m, wybierz(m)) }[w.a](); }

const KONCZY = /^(koniec|wystarczy|stop|dosc|nie chce|juz nie|konczymy|przerwa)\b/, POWTORZ = /\b(jeszcze raz|powtorz|od nowa|nie rozumiem|nie czaje|nie kumam|nie lapie|pokaz)\b/, NIE_WIE = /\b(nie wiem|nie umiem|nie potrafie|pomoz\w*|podpowied\w*|trudne)\b/, DALEJ = /^(tak|dobra|ok|okej|dalej|probujemy|sprobujmy|rozumiem|jasne|razem|dawaj|no)\b/;
/** Słowa w trakcie lekcji i dotknięte przyciski. null: to było o czymś innym. */
export function lekcjaWToku(m, c, tekst, tok, dotyk) {
  const d = stan(m), u = tok.join(' '); if (!d.l) return null; if (dotyk) return poPrzycisku(m, dotyk);
  if (KONCZY.test(u)) return tlumaczy(m, 'lekcja:koniec'); if (tok.length > 9) return null;
  if (d.cz === 'sam' || d.cz === 'uczysz') {
    const l = liczbyW(tekst), licz = d.lista.every((x) => /^-?\d+$/.test(x)); if (licz && l.length) { const o = (/\bminus\b/.test(u) ? '-' : '') + l.at(-1).wart, t = d.lista.find((x) => x === o); return t || tok.length <= 3 ? odpowiedz(m, t || o) : null; }
    const klucz = (x) => uprosc(d.zad.slowa?.[x] || (x === d.dobra && d.zad.czyta) || x).split(/[^a-z0-9]+/).filter((s) => s.length > 2), trafia = d.lista.map((x) => klucz(x).filter((s) => tok.some((t) => t === s || (s.length > 4 && t.slice(0, 5) === s.slice(0, 5)))).length), naj = Math.max(...trafia); if (naj && trafia.filter((x) => x === naj).length === 1) return odpowiedz(m, d.lista[trafia.indexOf(naj)]);
    if (NIE_WIE.test(u)) return mow(m, [d.cz === 'uczysz' ? `Podpowiem. ${d.l.umie}` : `Podpowiem. ${d.zad.h}`], d.zad.s, odpowiedzi(d), { rusza: d.cz === 'uczysz' ? 0 : 1 });
  }
  if (POWTORZ.test(u) || NIE_WIE.test(u)) return pokaz(m, 'Pokażę to jeszcze raz, powolutku.');
  if (d.cz === 'pokaz' && DALEJ.test(u)) return razem(m); if (d.cz === 'koniec' && /^(tak|jeszcze|nowa|dalej|nastepn)/.test(u)) return zacznij(m, wybierz(m)); return null;
}

const TLUMACZ = /\b(wytlumacz\w*|wyjasnij\w*|naucz mnie|nauczysz mnie|pokaz mi jak|zrob\w* (mi |nam )?lekcj\w*|nie (rozumiem|czaje|kumam|lapie|ogarniam))\b/, SAMA = /^((a|to|no|pandziczku|poprosze|chce|chcemy|zrob\w*|mi|nam|robimy|zaczynamy|czas na|prosze|o) )*(lekcj[aeię]|lekcje z pandziczkiem|ucz mnie|badz (moim )?nauczycielem)$/;
/** „Nie rozumiem ułamków”, „wytłumacz mi dzielenie”: od razu do stołu. Zwraca nazwę zabawy albo null. */
export function prosbaOLekcje(m, u, tok) {
  if (SAMA.test(u)) return 'lekcja'; if (!TLUMACZ.test(u) || tok.length > 9) return null; const e = etapWieku(m.wiek), l = [...ZLEKCJA].sort((a, b) => (b[0] === e) - (a[0] === e));
  const S = { 'm-ulamki': /\b(ulam\w*|polow\w*)\b/, 's-ulskr': /\b(skrac\w*|rozszerz\w*)\b.*ulam|\bulam\w*\b/, 'm-razy': /\b(mnoz\w*|tabliczk\w*)\b/, 'm-dziel': /\b(dzieleni\w*|dzielic|dzieli)\b/, 'm-zegar': /\b(zegar\w*|godzin\w*)\b/, 'm-20': /\b(dodawa\w*|dodac)\b/, 'p-dodaj': /\b(dodawa\w*|dodac)\b/, 'p-odejmij': /\b(odejmowa\w*|odjac)\b/, 'p-licz': /\bliczyc\b/, 'p-czytam': /\bczyta\w*\b/, 'm-orto': /\b(ortograf\w*|o z kreska)\b/, 's-ujemne': /\b(ujemn\w*|minusow\w*)\b/, 's-rownania': /\b(rownan\w*|iks\w*)\b/ };
  const id = l.find((x) => S[x]?.test(u)); return id ? `lekcja:temat:${id}` : null;
}
/** „Moja nauka”: temat, który sprawia kłopot, Pandziczek najpierw tłumaczy przy stole. Raz w jednej rozmowie, potem już ćwiczą. */
export function trudnaLekcja(m) { const plan = (m.dziecko?.plan || []).filter((id) => TEMAT[id]), id = (plan.length ? plan.filter((x) => ZLEKCJA.includes(x)) : lekcjeDla(m.wiek)).find((x) => !stan(m).byly.includes(x) && trudnoIdzie(wyniki(m, x))); return id ? 'lekcja:temat:' + id : null; }
export { ZLEKCJA };
