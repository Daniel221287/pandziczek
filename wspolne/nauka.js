// Nauka według programu nauczania: który temat, jakie zadanie i jak dziecku idzie. Tematy opisuje tresci/program.js.
// Rachunki liczy program, a wiedza stoi w quizach ze źródłami. Model AI niczego tu nie układa i niczego nie ocenia.
import { UKLADA } from './uklada.js';
import { UKLADA_SLOWA } from './uklada-slowa.js';
import { UKLADA_PALCEM } from './uklada-palcem.js';
import { UKLADA_PROGRAM } from './uklada-program.js';
import { slad } from './rysowanie.js';
import { etapWieku, TEMAT, TEMATY } from '../tresci/program.js';
import { slownie, uprosc, Worek } from './tekst.js';
import { zPulapka } from './lamiglowki.js';
import { dobrzeIdzie, kluczDnia, stopien, trudnoIdzie } from './poziom.js';

const U = { ...UKLADA, ...UKLADA_SLOWA, ...UKLADA_PALCEM, ...UKLADA_PROGRAM };
const wielkie = (t) => new RegExp(`(^|[^\\p{L}])${t}(?=$|[^\\p{L}])`, 'iu');
/** Podpowiedź, w której pada wynik, to nie podpowiedź. */
const zdradza = (z) => z.w !== undefined && z.h && ['m', 'k', 'n'].some((r) => wielkie(slownie(z.w, r)).test(z.h));
const podpis = (z) => JSON.stringify([z.t, z.tab, z.wiersze, z.obr, z.fig, z.slad ?? z.d ?? z.w]);

/** Jedno zadanie z tematu. `byly`: podpisy kilku ostatnich, żeby się nie powtarzały. */
export function zadanieTematu(k, id, byly = []) {
  let z, p; for (let i = 0; i < 30; i++) { z = U[id](k); p = podpis(z); if (!zdradza(z) && !byly.includes(p)) break; }
  if (zdradza(z)) z.h = ''; byly.push(p); if (byly.length > 5) byly.shift(); return z;
}
/** Słowa, po których na głos poznajemy odpowiedź: te z zadania albo najkrótszy początek słowa, którego nie ma w pozostałych odpowiedziach. */
export function wzory(z) {
  const l = [z.d, ...z.zle], sl = l.map((n) => uprosc(n).replace(/[^a-z0-9 ]/g, ' ').split(' ').filter((s) => s.length > 2));
  const poczatek = (s, i) => { const obce = sl.flatMap((x, j) => (j === i ? [] : x)); for (let n = Math.min(4, s.length); n <= s.length; n++) if (!obce.some((o) => o.startsWith(s.slice(0, n)))) return s.slice(0, n); return obce.includes(s) ? null : '=' + s; };
  return Object.fromEntries(l.map((n, i) => [n, z.wz?.[n] || (/^\d+$/.test(n) && ['=' + n, uprosc(slownie(+n)).split(' ').map((s) => '=' + s).join('+')]) || [...new Set(sl[i].map((s) => poczatek(s, i)).filter(Boolean))]]));
}
/** Same liczby do wyboru: wtedy liczy się powiedziana liczba. */
const liczby = (z) => [z.d, ...z.zle].every((n) => /^\d[\d ]*$/.test(n));
const wiersze = (z) => z.wiersze || (z.tab ? [['duze', z.tab]] : null);
/** Co pokazać na ekranie: figurę, tablicę albo nic (wtedy zostaje sam obrazek). */
export const ekranZadania = (z) => (z.fig ? { typ: 'figura', figura: z.fig } : wiersze(z) ? { typ: 'tablica', wiersze: wiersze(z) } : undefined);

const kontekst = (los, worek, st) => { const L = (a, b) => a + Math.floor(los() * (b - a + 1)); return { los, L, worek, st, z1: (l) => l[L(0, l.length - 1)], miesz: (l) => { const t = [...l]; for (let i = t.length - 1; i > 0; i--) { const j = L(0, i); [t[i], t[j]] = [t[j], t[i]]; } return t; } }; };
/** Przykładowe zadania dla rodzica, z rozwiązaniem. Od łatwego do trudnego. */
export function przyklady(id, ile = 3, los = Math.random) {
  const worki = {}, byly = [], worek = (n, l) => (worki[n] ||= new Worek(l, los)).wez(); return Array.from({ length: ile }, (_, i) => zadanieTematu(kontekst(los, worek, Math.min(2, i)), id, byly));
}

// ------------------------------------------------------------------ jak idzie

/** Ostatnie wyniki w temacie: z pamięci dziecka, a bez pamięci tylko z tej zabawy. */
export const wyniki = (m, id) => (m.dziecko?.pamiec ? m.dziecko.tematy?.[id]?.[1] : m.tematy?.[id]) || '';
export function zapiszTemat(m, co, odRazu) {
  const id = co === 'tabliczka' ? 'm-razy' : /^temat:/.test(co) ? co.slice(6).split('@')[0] : null; if (!id) return;
  if (m.dziecko?.pamiec) m.dzieci?.temat?.(m.dziecko.id, id, odRazu, kluczDnia(m.teraz())); else (m.tematy ||= {})[id] = (wyniki(m, id) + (odRazu ? '1' : '0')).slice(-10);
}
/** Do tygodniowej liczby zadań: rachunki i język. Reszta przedmiotów ma swoje miejsce na ekranie nauki. */
export const dzialTematu = (co) => (/^temat:/.test(co) ? (TEMAT[co.slice(6).split('@')[0]] ? { mat: 'liczenie', pol: 'literki' }[TEMAT[co.slice(6).split('@')[0]].przedmiot] || 'inne' : null) : null);
/** „To za łatwe!” i „To za trudne!” w środku tematu: tylko do końca tej zabawy. */
export function zmienStopien(m, co, o) { const id = co.slice(6).split('@')[0], s = (m.stopnie ||= {}), przed = stopien(wyniki(m, id), s[id]); s[id] = Math.min(2, Math.max(-2, (s[id] || 0) + o)); return stopien(wyniki(m, id), s[id]) !== przed; }

// ------------------------------------------------------------------ który temat

const KOLEJ = ['mat', 'pol', 'swiat', 'mat', 'pol', 'zycie', 'inf', 'mat', 'swiat', 'pol', 'ang'], LATA = { p: [3, 4], m: [7, 3], s: [10, 3] };
/** Tematy przedmiotu ułożone tak, żeby starsze dziecko nie zaczynało od samego początku etapu. */
export function poKolei(wiek, przedmiot) { const e = etapWieku(wiek), l = TEMATY.filter((t) => t.e === e && t.przedmiot === przedmiot).map((t) => t.id), [od, lat] = LATA[e], i = Math.floor((l.length * Math.max(0, wiek - od)) / lat); return [...l.slice(i), ...l.slice(0, i)]; }
/** Najpierw to, co sprawia kłopot, potem to, czego jeszcze nie było albo nie siedzi mocno, a na końcu powtórki. */
function nastepny(m, n) {
  const plan = (m.dziecko?.plan || []).filter((id) => TEMAT[id]), wybierz = (l) => { const nowe = l.filter((id) => !n.byly.includes(id)); return nowe.find((id) => trudnoIdzie(wyniki(m, id))) || nowe.find((id) => !dobrzeIdzie(wyniki(m, id), id)) || nowe[Math.floor(m.los() * nowe.length)]; };
  if (plan.length) { if (plan.every((id) => n.byly.includes(id))) n.byly = plan.length > 1 ? [n.temat] : []; return wybierz(plan); }
  for (let i = 0; i < KOLEJ.length; i++) { const id = wybierz(poKolei(m.wiek, KOLEJ[n.kolej++ % KOLEJ.length])); if (id) return id; }
  n.byly = []; return wybierz(poKolei(m.wiek, 'mat'));
}

// ------------------------------------------------------------------ zabawa

const PO_ILE = 3;
/** nazwa: „nauka” (Pandziczek prowadzi przez program), „temat:m-razy” (jeden temat) albo „temat:m-razy@nauka” (dalszy ciąg prowadzenia). */
export function nauka(m, nazwa) {
  const n = (m.nauka ||= { byly: [], temat: null, ile: 0, kolej: Math.floor(m.los() * KOLEJ.length), ostatnie: {}, s: [] }); let id = nazwa.slice(6).split('@')[0], zapowiedz = '';
  const prowadzi = nazwa === 'nauka' || nazwa.endsWith('@nauka'); if (!prowadzi && !TEMAT[id]) return null;
  if (prowadzi) { if (!n.temat || n.ile >= PO_ILE) { n.temat = nastepny(m, n); n.byly.push(n.temat); n.ile = 0; } n.ile++; id = n.temat; }
  if (n.teraz !== id) zapowiedz = `${m.zWorka('nauka-start', ['Teraz ćwiczymy:', 'Nowy temat:', 'A teraz:'])} ${TEMAT[id].n}. `; n.teraz = id;
  const z = zadanieTematu(kontekst(m.los, (x, l) => m.zWorka(x, l), stopien(wyniki(m, id), m.stopnie?.[id])), id, (n.ostatnie[id] ||= [])), co = `temat:${id}${prowadzi ? '@nauka' : ''}`, ekran = ekranZadania(z); n.s = z.s || []; if (z.slad) return slad(m, z.slad, co, zapowiedz);
  const r = z.d === undefined ? m.zadanie({ tekst: z.t, wynik: z.w, wybor: z.wybor || zPulapka(z.w, z.pul, m.los), raz: !z.h, ekran, h: z.h, po: z.po, obrazek: z.obr, ekranPo: z.wierszePo ? { typ: 'tablica', wiersze: z.wierszePo } : undefined }, co)
    : m.pyta(co, z.t, z.lista || m.mieszaj([z.d, ...z.zle]), z.d, { obrazek: z.obr, ekran, ekranPo: z.wierszePo ? { typ: 'tablica', wiersze: z.wierszePo } : z.kol ? { typ: 'tablica', wiersze: [[z.d.length > 14 ? 'male' : 'duze', z.d]] } : /= \?$|◯/.test(z.tab || '') ? { typ: 'tablica', wiersze: [['duze', z.tab.replace(/\?$|◯/, z.d)]] } : undefined, po: z.po, podpowiedz: z.h, raz: z.raz || !z.h, kolejnosc: z.kol, liczba: liczby(z), wz: (z.kol && !z.wz) || liczby(z) ? null : wzory(z), powaznie: TEMAT[id].przedmiot === 'zycie' });
  const nazwy = m.wiek <= 6 && r.wybor && !r.wybor.some((n) => /^(tak|nie),/i.test(n)) ? r.wybor.map((n) => n.replace(/[^\p{L}, -]/gu, '').replace(/\s+/g, ' ').trim().toLocaleLowerCase('pl')) : [], pyta = r.tekst.toLocaleLowerCase('pl');
  const czyta = nazwy.length > 1 && nazwy.every((n) => n.length > 2) && !nazwy.every((n) => pyta.includes(n)), lista = nazwy.some((n) => n.includes(',')) ? nazwy.join('; ') : `${nazwy.slice(0, -1).join(', ')} albo ${nazwy.at(-1)}`;      // dziecko, które jeszcze nie czyta, musi odpowiedzi usłyszeć
  return { ...r, tekst: zapowiedz + r.tekst + (czyta ? ` Do wyboru: ${lista}.` : '') };
}

// ------------------------------------------------------------------ „poćwicz ze mną ułamki”

const CWICZY = /\b(pocwicz\w*|cwicz|cwiczmy|cwiczymy|potrenuj\w*|trenuj\w*|poucz\w*|naucz|nauczysz|naucz\w* sie|przepytaj\w*|przepytasz|odpytaj\w*|odpytasz)\b|\b(daj|dasz|zadaj|zadasz|zrob\w*|chce|chcemy|poprosze|poprosimy|dawaj|masz|rozwiaz\w*)\b.*\b(zadan\w*|cwiczen\w*|quiz\w*|test\w*)\b.* (z|ze|o) /;
const PRZED_SPRAWDZIANEM = /\b(mam|mamy|bede mial\w*|bedzie|jutro|pojutrze|przygotuj\w*)\b.*\b(kartkowk\w*|sprawdzian\w*|klasowk\w*|test\w*)\b.* (z|ze) /;
const NIE_TERAZ = /\b(nie|nienawidze|bylo|byl|dostal\w*|mielismy|pomoz|pomocy|pomozesz|czemu|dlaczego|czegos|cos|boje|boi|stres\w*|smutn\w*)\b|\bo (czym|kim)\b/, SWOJE = new Set(['m-razy', 'm-orto', 's-orto', 'p-ang', 'm-ang', 's-ang']);      // tabliczka, dyktando i angielski mają własne zabawy
const PRZEDMIOT = { mat: /\b(matematyk\w*|matm\w*|rachunk\w*)\b/, pol: /\b(jezyk\w* polski\w*|polskiego|gramatyk\w*)\b/, swiat: /\b(przyrod\w*)\b/, inf: /\b(informatyk\w*)\b/ };
const pasuje = (s, tok, u) => s.split('+').every((x) => (x.includes(' ') ? ` ${u}`.includes(` ${x}`) : tok.some((t) => (x[0] === '=' ? t === x.slice(1) : t.startsWith(x)))));
/** Temat, o który prosi dziecko: najpierw z jego etapu, potem z sąsiednich. null, gdy to nie prośba o ćwiczenie. */
export function prosbaOTemat(m, u, tok) {
  const sprawdzian = PRZED_SPRAWDZIANEM.test(u); if ((!CWICZY.test(u) && !sprawdzian) || NIE_TERAZ.test(u) || tok.length > 12) return null;
  const e = etapWieku(m.wiek), etapy = { p: 'pms', m: 'mps', s: 'smp' }[e];
  for (const x of etapy) { let naj = null, ile = 0; for (const t of TEMATY) if (t.e === x && !SWOJE.has(t.id)) for (const s of t.slowa.split('|')) if (s.length > ile && pasuje(s, tok, u)) { naj = t.id; ile = s.length; } if (TEMAT[naj]?.przedmiot === 'inf' && /^(a |ale )?jak\b/.test(u)) return null; if (naj) return { nazwa: `temat:${naj}`, sprawdzian }; }
  // cały przedmiot: przed sprawdzianem odpowiada karta z życzeniami, a „daj mi zadanie z matematyki” to zabawa „Liczymy”
  if (!sprawdzian) for (const [p, wz] of Object.entries(PRZEDMIOT)) if (wz.test(u) && (p !== 'mat' || !/\bzadan/.test(u))) { const l = poKolei(m.wiek, p), id = l.find((y) => trudnoIdzie(wyniki(m, y))) || l.find((y) => !dobrzeIdzie(wyniki(m, y), y)) || l[0]; return { nazwa: `temat:${id}`, sprawdzian }; }
  return null;
}
