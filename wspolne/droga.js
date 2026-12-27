// „Droga Pandziczka”: rozmowa przy układaniu strzałek. Ekran (../droga.js) pokazuje planszę i chodzenie, uklada-droge.js układa plansze i liczy, dokąd prowadzi program,
// a tu jest to, co Pandziczek mówi, który stopień wybiera i co widzi potem rodzic. Kolejność jest jak u programisty: plan, uruchomienie, poprawka.
// Nic nie jest „źle”: Pandziczek staje i pyta, co zmienić. Nie ma gwiazdek, serii ani nagród za powrót.
import { CELE, CO_DALEJ, DALEJ, DOTKNIJ_MNIE, JAK, KONIEC, MIEJSCA, NACISNIJ, NA_DZIS, PODPOWIEDZ, PO_NIEMIECKU, STANAL, STOI, UDALO, ZAMIAST_GRY, ZBIERA, ZNOWU } from '../tresci/droga.js';
import { W_DRODZE } from '../tresci/program.js';
import { ile, odczytaj, plansza, podpowiedz, przebieg, STOPNIE, zapisz } from './uklada-droge.js';
import { wyniki } from './nauka.js';
import { stopien } from './poziom.js';
import { podpisDE } from './rozmowki.js';

/** Droga przez stopnie według wieku. Pierwsza plansza jest zawsze łatwa, a dalej idzie się tylko wtedy, gdy dobrze wychodzi. */
const DRABINA = Object.fromEntries(Object.entries({
  3: 'k1 k1 k2 k2', 4: 'k1 k2 s2 s3', 5: 'k2 s2 s3 s3 s4', 6: 's2 s3 s4 s4 s5', 7: 's3 s4 s5 p1 s5 p1', 8: 's4 p1 s5 b1 p2 s6', 9: 's4 p1 b1 s5 p2 n1 s6', 10: 's5 p1 b1 p2 n1 p3 b2 s6', 11: 's5 p2 b1 n1 p3 b2 n2 s6', 12: 's6 p2 b2 n1 p3 n2 b2',
}).map(([w, l]) => [w, l.split(' ')]));
/** Gdy dorosły wybrał w „Nauce” konkretny temat, plansze są właśnie o nim. */
const Z_TEMATU = { 'p-robocik': 'k2 s2 s3 s4', 'm-robot': 's3 s4 s5 s6', 'm-powtorz': 'p1 p2 p2 p3', 's-program': 's5 p2 p3 n1 n2', 's-blad': 'b1 b1 b2 b2' };
const drabina = (m) => (m.droga.temat && Z_TEMATU[m.droga.temat].split(' ')) || DRABINA[Math.min(12, Math.max(3, m.wiek))];
/** Do którego tematu z programu nauczania liczy się ta plansza. */
function temat(m, p) { const petla = p.tryb === 'petla' || p.petla; return m.wiek <= 6 ? 'p-robocik' : m.wiek <= 9 ? (petla ? 'm-powtorz' : 'm-robot') : p.tryb === 'blad' ? 's-blad' : 's-program'; }
const stan = (m) => (m.droga ||= { nr: 0, poz: null, p: null, proby: 0, zle: 0, znane: {}, temat: null, gotowe: false });
/** Rodzaj planszy: od niego zależą zdania. */
const rodzaj = (p) => (p.tryb === 'petla' ? (p.miejsc > 1 ? 'petla2' : 'petla') : p.petla ? 'wlasna' : p.krotko ? 'krotko' : p.tryb);
const WIELKA = (t) => t[0].toLocaleUpperCase('pl') + t.slice(1);

/** Plansza słowami, dla czytnika ekranu. */
export function opisz(p) {
  const gdzie = (i) => `kolumna ${(i % p.w) + 1}, rząd ${Math.floor(i / p.w) + 1}`, l = [`Plansza: ${MIEJSCA[p.miejsce].n}. Kolumn: ${p.w}, rzędów: ${p.h}, licząc od góry.`, `Pandziczek: ${gdzie(p.start)}.`, `Meta, ${CELE[p.cel][1]}: ${gdzie(p.meta)}.`];
  for (const i of p.zbierz) l.push(`Do zebrania, ${ZBIERA[p.co][1]}: ${gdzie(i)}.`); for (const [i, x] of Object.entries(p.stoi)) l.push(`${WIELKA(STOI[x][1])}: ${gdzie(+i)}.`);
  const puste = [...p.pola].map((z, i) => (z === ' ' ? gdzie(i) : null)).filter(Boolean); if (puste.length) l.push(`Bez drogi: ${puste.join('; ')}.`); return l.join(' ');
}
const ekran = (m, dod = {}) => ({ typ: 'droga', nr: m.droga.nr, p: m.droga.p, opis: opisz(m.droga.p), ...dod });
/** Zdania po kolei, razem z niemieckim podpisem, gdy dziecku łatwiej w tym języku. Pytanie na końcu dokłada mózg, więc podpis obejmuje i je. */
const podpis = (m, l) => { const de = m.de && l.map((x) => PO_NIEMIECKU.get(x) || podpisDE(x)); return de && de.every(Boolean) ? { tlum: { j: 'de', t: de.join(' ') } } : {}; };
const mow = (m, zdania, o = {}, dod = {}) => { const l = zdania.filter(Boolean); return m.mow(l.join(' '), { zrodlo: 'droga', nastroj: 'radosc', gest: null, zadanie: true, ekran: ekran(m, dod), czeka: { typ: 'droga', co: 'droga' }, ...podpis(m, o.p ? [...l, o.p] : l), ...o }); };

// ------------------------------------------------------------------ nowa plansza

/** Zimą zaczynamy na śniegu, a potem miejsca idą po kolei. */
function miejsce(m) { const d = stan(m), mies = m.teraz().getMonth(); if (!d.bylo) { d.bylo = 1; if (mies === 11 || mies < 2) return 'zima'; } let x; do x = m.zWorka('droga-miejsca', Object.keys(MIEJSCA)); while (x === d.p?.miejsce); return x; }
function nowa(m, przed = '') {
  const d = stan(m), l = drabina(m); d.poz ??= Math.min(stopien(wyniki(m, d.temat || (m.wiek <= 6 ? 'p-robocik' : m.wiek <= 9 ? 'm-robot' : 's-program'))), l.length - 2);
  const s = d.poz < l.length ? l[d.poz] : m.zWorka(`droga-dalej-${m.wiek}-${d.temat || ''}`, [...new Set(l.slice(-5))]), p = plansza(s, Math.floor(m.los() * 2147483647), miejsce(m)); Object.assign(d, { nr: d.nr + 1, p, proby: 0, zle: 0, pomoc: 0, gotowe: false });
  const r = rodzaj(p), jak = d.znane[r] ? ZNOWU[r] : JAK[r]; d.znane[r] = 1; const z = p.zbierz.length ? `Po drodze zbierz ${ZBIERA[p.co][p.zbierz.length > 1 ? 3 : 2]}.` : '';
  return mow(m, [przed, `Zaprowadź mnie ${CELE[p.cel][2]}!`, z, jak], { gest: 'pokaz' });
}

// ------------------------------------------------------------------ po uruchomieniu

function poBiegu(m, zapis) {
  const d = stan(m), p = d.p, program = odczytaj(zapis); if (!p || !program) return nowa(m); if (d.gotowe) return mow(m, [m.zWorka('droga-male', UDALO.male)], { ...m.jeszcze('droga', DALEJ) }, { koniec: 1 });
  const b = przebieg(p, program); if (b.wynik === 'meta') return udalo(m, p);
  const pierwszy = p.tryb === 'blad' && zapis === zapisz(p.dane); d.zle++; if (!pierwszy) d.proby++;
  if (d.zle % 3 === 0) return pomoz(m, program, stanal(p, b));
  const r = rodzaj(p), petla = p.tryb === 'petla', co = b.wynik === 'malo' && petla ? 'maloPetla' : CO_DALEJ[b.wynik] ? b.wynik : petla ? 'petla' : p.tryb, pyt = p.tryb === 'krok' ? m.zWorka('droga-krok', CO_DALEJ.krok) : pierwszy ? CO_DALEJ.blad[0] : m.zWorka('droga-' + co + (r === 'blad'), CO_DALEJ[co]);
  return mow(m, [stanal(p, b), pyt, d.zle === 2 ? DOTKNIJ_MNIE : ''], { nastroj: 'zdziwienie', gest: 'glowka' });
}
const stanal = (p, b) => (b.wynik === 'stoi' ? STOI[p.stoi[b.na]]?.[2] : STANAL[b.wynik]) || STANAL.brzeg;

function udalo(m, p) {
  const d = stan(m), czysto = d.proby <= 1 && !d.pomoc; m.skonczone({ co: 'temat:' + temat(m, p), proby: czysto ? 0 : 1 }, true); d.gotowe = true; d.poz = czysto ? d.poz + 1 : d.proby > 3 || d.pomoc > 1 ? Math.max(0, Math.min(d.poz, drabina(m).length) - 1) : d.poz;
  const co = m.wiek <= 5 ? 'male' : d.proby && p.tryb !== 'blad' ? 'poprawione' : p.tryb === 'blad' ? 'blad' : p.tryb === 'petla' || p.petla ? 'petla' : p.krotko ? 'krotko' : 'program';
  const dalej = m.ostatniaMinuta ? { p: null, czeka: null, zadanie: false } : m.jeszcze('droga', DALEJ);
  return mow(m, [CELE[p.cel][3], m.ostatniaMinuta ? NA_DZIS : m.zWorka('droga-' + co, UDALO[co])], { nastroj: m.wiek <= 5 ? 'radosc' : 'duma', gest: 'brawo', dobrze: true, ...dalej }, { koniec: 1 });
}

/** Podpowiedź nie kasuje tego, co już jest dobre: pokazuje jeden następny klocek. */
function pomoz(m, program, przed = '') {
  const d = stan(m), p = d.p; if (!p) return nowa(m); d.pomoc++; const x = podpowiedz(p, program || []), jest = !x && !p.petla;
  const t = jest ? PODPOWIEDZ.dobrze : p.petla ? PODPOWIEDZ.petla : p.tryb === 'blad' ? (d.pomoc > 1 ? PODPOWIEDZ[x.k] : PODPOWIEDZ.blad) : x.r ? PODPOWIEDZ.razy : PODPOWIEDZ[x.k];
  return mow(m, [przed, t], { nastroj: 'pogoda', gest: 'pokaz' }, { podp: p.petla ? { petla: 1 } : p.tryb === 'blad' && d.pomoc < 2 && x ? { i: x.i } : x || { start: 1 } });
}

// ------------------------------------------------------------------ wejścia

/** Zdarzenia z ekranu i wejście z półki: „droga”, „droga:temat:m-powtorz”, „droga:po:<program>”, „droga:pomoc:<program>”, „droga:koniec”. undefined: to nie do mnie. */
export function droga(m, co) {
  if (!/^droga(:|$)/.test(co)) return undefined; const [, a, b] = co.split(':'), d = stan(m);
  if (a === 'po') return poBiegu(m, b); if (a === 'pomoc') return d.gotowe ? nowa(m) : pomoz(m, odczytaj(b));
  if (a === 'koniec') { d.p = null; const t = m.zWorka('droga-koniec', KONIEC); return m.mow(t, { zrodlo: 'droga', nastroj: 'pogoda', gest: 'kiwnij', ...podpis(m, [t]) }); }
  if (a === 'temat' && W_DRODZE.includes(b)) { if (d.temat !== b) Object.assign(d, { temat: b, poz: null }); } else if (!a && !d.gotowe) d.temat = null; return nowa(m);
}

const PROSI = /\b(chce|chcemy|chcialbym|chcialabym|mozemy|naucz\w*|pouczmy|sprobujmy|zagrajmy|pograjmy|pobawmy|pobaw|bawmy|bawimy|gramy|zagramy|wlacz|pokaz)\b/, CO = /\b(strzalki|strzalkami|strzalek|robocika|robociki|algorytmy|algorytmow|drog[ea] pandziczka)\b/, SAMO = /^(droga pandziczka|strzalki|robocik|algorytmy|idz robociku)$/, KODUJE = /\b(programowa\w*|kodowa\w*|programista|programistka)\b/, SAMO_KOD = /^(programowanie|kodowanie|koduj|kodujemy|programujemy)$/, NIE_TERAZ = /\b(nie (chce|umiem|lubie)|kto|kiedy|co to|dlaczego|czemu|kup\w*|sprzeda\w*|zegar\w*)\b/;
/** „Pobawmy się w strzałki” prowadzi tu każdego, a „chcę kodować” młodsze dzieci. Od dziewięciu lat kodowanie to „Zrób grę”. */
export const chceDroge = (u, wiek) => !NIE_TERAZ.test(u) && (SAMO.test(u) || (PROSI.test(u) && CO.test(u) && !/\bchce\b(?! (sie|grac|pograc|pobawic))/.test(u.replace(/\bchce (grac|pograc)\b/, 'chce sie'))) || (wiek < 9 && (SAMO_KOD.test(u) || (PROSI.test(u) && KODUJE.test(u)))));
/** Każde słowo jest z tej krótkiej listy, więc to na pewno prośba o zabawę: Czujka nie ma tu czego szukać. Reguły strażnika działają zawsze. */
const LUZ = new Set('chce chcemy chcialbym chcialabym mozemy sie w ze mna razem troche teraz a no to prosze pandziczku pobawic pobawmy pobaw bawic bawmy bawimy zagrac zagrajmy zagramy pograc pograjmy gramy grac naucz nauczyc nauczysz mnie pouczmy uczyc pokaz sprobujmy robocik robocika strzalki strzalkami strzalek droga droge pandziczka programowac programowanie programowania programowaniu kodowac kodowanie kodowania kodowaniu koduj kodujemy programujemy algorytmy algorytmow'.split(' '));
export const samaDroga = (tok, wiek) => tok.length <= 9 && tok.every((x) => LUZ.has(x)) && chceDroge(tok.join(' '), wiek);
export function prosbaODroge(m, u, tok) { return tok.length <= 9 && chceDroge(u, m.wiek) ? droga(m, 'droga') : null; }
/** Zamiast „Zrób grę” dla dzieci, które mają mniej niż siedem lat: najpierw strzałki, a gra poczeka. */
export const zamiastGry = (m) => m.mow(ZAMIAST_GRY, { zrodlo: 'droga', nastroj: 'radosc', gest: 'pokaz', zadanie: true, ...podpis(m, [ZAMIAST_GRY]), czeka: { typ: 'jeszcze', co: 'droga', wybor: [{ n: 'Układamy ▶️', tak: 1 }, { n: 'Nie teraz ✋', nie: 1 }] } });

/** Słowa w trakcie układania: „koniec”, „pomóż mi”, „inna droga”. Wszystko inne idzie zwykłą drogą. */
export function drogaWToku(m, c, tekst, tok) {
  const u = tok.join(' '); if (/^(koniec|wystarczy|stop|dosc|nie chce|juz nie|konczymy)\b/.test(u)) return droga(m, 'droga:koniec');
  const d = stan(m); if (d.p && !d.gotowe && /^((no|to|i|dobra|ok|okej) )*(juz|gotowe|mam|mam juz|mam to|zrobione|ulozone|ulozyl(em|am)|zrobil(em|am)|idz|ruszaj|jedz|start|jedziemy|ruszamy)( (juz|to|pandziczku|teraz))*$/.test(u)) return mow(m, [d.p.tryb === 'krok' ? JAK.krok : NACISNIJ], { gest: 'pokaz' });
  if (/\b(pomoz\w*|pomoc|podpowied\w*|nie wiem|nie umiem|nie potrafie|trudne|jak to|co (mam )?(teraz )?(mam )?(robic|zrobic))\b/.test(u)) return droga(m, 'droga:pomoc:'); if (/^(inna|nowa|nastepna|dalej|jeszcze raz|jeszcze jedna)\b/.test(u)) return nowa(m); return null;
}
export { ile, STOPNIE };
