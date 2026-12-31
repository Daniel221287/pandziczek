// Ekran dziecka: Pandziczek, brzuszek do rozmowy, dymek, zabawy i wejście dla dorosłego.
import { KADRY } from './tresci/poznanie.js';
import { Pandziczek } from './postac.js';
import { Glos } from './glos.js';
import { wlasnyGlos } from './glos-telefon.js';
import { rozumTelefonu } from './rozum-telefon.js';
import { Mikrofon } from './mikrofon.js';
import { Dom, Sam, api, rozgrzej, swieta } from './polaczenie.js';
import { IKONY, dzialyDla } from './ikony.js';
import { ZNAK, obrazek, ozdob, wczytajObrazki } from './obrazki3d.js';
import { bezEkranu } from './zabawa-bez-ekranu.js';
import { dodajRazem } from './zabawa-dom.js';
import { pokazScene } from './zabawa-scena.js';
import { pokazKwiat } from './zabawa-oddech.js';
import { grupa } from './wspolne/dzieci.js';
import { dopiszGre, graZAdresu } from './wspolne/przepis.js';
import { zTekstu } from './usta.js';
import { naEkran, podpisDoPorcji, porcje } from './wspolne/tekst.js';
import { podpisDE } from './wspolne/rozmowki.js';
import { NA_EKRANIE_DE, POLKA_DE, DZIALY_DE } from './tresci/niemiecki.js';
import { Plakat } from './plakat.js';
import { podlaczDoroslego } from './dorosly.js';
import { uchoTelefonu } from './ucho.js';
import { laczeTelefonu } from './lacze.js';
import { widzetowi } from './widzet.js';
import { odRodzica } from './poczta.js';
import { NOWOSCI, PODPIS_WERSJI, WERSJA } from './wersja.js';
import { bambus } from './bambus.js';
import { wiersz, figura } from './figury.js';
import { hura, serduszka, wybrane } from './radosc.js';
import * as film from './bajka-film.js';

const $ = (id) => document.getElementById(id), spij = (ms) => new Promise((r) => setTimeout(r, ms));
export const el = (znacznik, wlasnosci = {}, ...dzieci) => { const e = Object.assign(document.createElement(znacznik), wlasnosci); e.append(...dzieci); return e; };
// Wydanie bez domowego komputera: 'lekka' (strona z ikonką, działa bez sieci) albo 'link' (podgląd dla dorosłych na claude.ai). Wpisuje je tylko narzedzia/zbuduj.mjs, adresem się go nie zmieni.
const WYDANIE = document.documentElement.dataset.wydanie || '', APK = !!document.documentElement.dataset.apk;
const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1), zIkonki = () => APK || navigator.standalone === true || matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches;
export const nazwaUrzadzenia = () => { const t = IOS || /Android/.test(navigator.userAgent), m = Math.min(screen.width, screen.height); return t ? (m >= 600 ? 'Tablet' : 'Telefon') : 'Komputer'; };

const S = { stan: 'laduje', nr: 0, obudzony: false, pol: null, postac: null, abort: null, minuta: false, slowa: [], uzycia: 0, bezMikrofonu: false, zabawy: {}, bezOdp: 0, bledy: [], gry: [] };
const glos = new Glos({ usta: (k, s, slychac = true) => {
  if (S.polana) S.polanaUsta?.(slychac ? s : 0);
  else S.postac?.usta(slychac ? k : 'cisza', slychac ? s : 0);
}, slowo: podswietl }), mikrofon = new Mikrofon();
const spokojnie = () => ust().spokojnie || malyRuch(), malyRuch = () => matchMedia('(prefers-reduced-motion: reduce)').matches, ust = () => S.pol.stan.ust, poNiem = () => S.pol?.stan?.ust?.jezyk === 'de', maMikrofon = () => !S.bezMikrofonu && Mikrofon.mozliwy() && S.pol.maSluch();

// ------------------------------------------------------------------ wygląd stanu

const BRZUCH = { czeka: ['mikrofon', 'Mów do Pandziczka'], slucha: ['fale', 'Skończ mówić'], mysli: ['kropki', 'Przerwij'], mowi: ['lapka', 'Przerwij Pandziczkowi'] };
function ustaw(stan) {
  S.stan = stan; document.body.dataset.stan = stan; const cisza = stan === 'spi' || stan === 'laduje', bez = stan === 'czeka' && !maMikrofon();
  S.postac?.stan(stan === 'laduje' ? 'spi' : stan);
  $('brzuch').hidden = cisza; $('zabawy').hidden = cisza || $('polka').hidden === false; $('pisz').hidden = cisza || maMikrofon(); $('cisza').hidden = stan !== 'spi';
  if (!cisza) { const [ik, opis] = bez ? ['klocki', 'Wybierz zabawę'] : BRZUCH[stan]; if ($('brzuch').dataset.ik !== ik) { $('brzuch').dataset.ik = ik; $('brzuch').querySelector('.ik').innerHTML = IKONY[ik]; } $('brzuch-opis').textContent = opis; }
  for (const id of ['zabawy', 'pisz']) { const s = $(id).lastElementChild, t = s.firstChild.textContent, de = poNiem() && NA_EKRANIE_DE[t]; if (!!s.querySelector('small') !== !!de) s.replaceChildren(t, ...(de ? [el('small', { lang: 'de', textContent: de })] : [])); }
  podpis(stan === 'slucha' ? 'Słucham cię!' : stan !== 'czeka' ? '' : bez ? 'Wybierz zabawę' : S.uzycia < 3 || S.zachec ? (innerWidth < 560 ? 'Dotknij i mów' : 'Dotknij brzuszka i mów') : '');
  if (stan !== 'slucha') document.body.style.removeProperty('--poziom');
  stanLekcji(); if (cisza) { for (const id of ['dymek', 'wybor', 'pisanie']) $(id).hidden = true; schowajPolke(); }
  uloz();
}
const podpis = (t) => { const de = poNiem() && NA_EKRANIE_DE[t]; $('podpis').replaceChildren(t, ...(de ? [el('small', { lang: 'de', textContent: de })] : [])); srodekPodpisu(); };
/** Napis stoi pod brzuszkiem, ale na wąskim telefonie odsuwa się, żeby nie wejść na „Zabawy” ani „Napisz”. */
function srodekPodpisu() {
  const p = $('podpis'), pol = p.offsetWidth / 2, x = S.brzuchX; if (!pol || !x) return; let lewy = 4, prawy = innerWidth - 4;
  for (const id of ['zabawy', 'pisz']) { const k = $(id).getBoundingClientRect(); if (!k.width) continue; if (k.left + k.width / 2 < x) lewy = Math.max(lewy, k.right + 4); else prawy = Math.min(prawy, k.left - 4); }
  document.documentElement.style.setProperty('--px', Math.round(Math.max(lewy + pol, Math.min(prawy - pol, x))) + 'px');
}
function podswietl(i) { if (i === S.slowo) return; S.slowa[S.slowo]?.classList.remove('teraz'); S.slowo = i; S.slowa[i]?.classList.add('teraz'); }

/** Zabawa na cały ekran, w której Pandziczek dalej mówi: „Droga Pandziczka” albo lekcja przy stole. Jego słowa i przyciski są wtedy na niej. */
const plansza = () => (S.droga?.otwarta ? S.droga : S.lekcja?.otwarta ? S.lekcja : null);
function pokazTekst(t, jezyk = 'pl') {
  film.zdanie(t, S.maDzwiek);
  const widac = naEkran(t), { slowa } = zTekstu(widac), D = plansza(), p = D ? D.tekst : $('tekst'); p.textContent = ''; p.lang = jezyk; S.slowa = []; S.slowo = -1; let i = 0;
  for (const s of slowa) { if (s.od > i) p.append(widac.slice(i, s.od)); const b = el('b', { textContent: widac.slice(s.od, s.do) }); p.append(b); S.slowa.push(b); i = s.do; } p.append(widac.slice(i));
  p.hidden = !ust().napisy; if (!glos.ctx || !S.maDzwiek) (D ? D.mowione : $('czytnik')).textContent = widac; if (D) D.mowi(); else dymek();
}
function pokazRysunek(o) {
  const r = $('rysunek'); r.className = ''; r.textContent = ''; r.hidden = !o; if (!o) return dymek();
  if (Array.isArray(o)) { const k = el('div', { className: 'karty' }, ...o.map((x) => el('span', { textContent: x }))); k.style.setProperty('--ile', o.length > 5 ? Math.ceil(o.length / 2) : o.length); r.className = 'z-kartami'; r.append(k); }
  else if (/[\p{L}_]/u.test(o)) { const s = (o.match(ZNAK) || []).join(''), t = o.replace(ZNAK, '').trim(); r.className = 'napis'; r.append(...(!s ? [t] : o.indexOf(s) ? [t, s] : [s, t]).map((x) => el('span', { textContent: x }))); }
  else { const n = (o.match(ZNAK) || []).length; if (n > 1 && new Set(o.match(ZNAK)).size === 1) zbior(r, o); else { r.textContent = o; if (n === 1) r.className = 'solo'; } }
  ozdob(r); dymek();
}
/** Rzeczy do policzenia: rzędy po pięć, a przy dwóch i więcej grupach każda na swoim talerzyku, więc nie rozjeżdżają się między linijkami. */
function zbior(r, o) {
  const grupy = o.split(/\s{2,}/).map((g) => g.match(ZNAK)), ile = grupy.filter(Boolean).length, kol = (n) => (ile < 2 ? Math.min(5, n) : n < 4 ? n : Math.ceil(n / 2)), wRzedzie = ile < 4 ? ile : Math.ceil(ile / 2);
  r.className = ile > 1 ? 'zbior wiele' : 'zbior'; r.style.setProperty('--kol', Math.max(...grupy.filter(Boolean).map((g) => kol(g.length))) * 1.26 * wRzedzie + .9 * wRzedzie + (grupy.length > ile ? .8 : 0));
  r.replaceChildren(...grupy.map((g) => { if (!g) return el('span', { className: 'plus', textContent: '+' }); const t = el('span', { className: 'talerz' }, ...g.map((x) => el('span', { textContent: x }))); t.style.setProperty('--k', kol(g.length)); return t; }));
}
/** Ważne dni jako kartki ze zdzieranego kalendarza. */
function pokazKartki(l) { const r = $('rysunek'), nisko = innerHeight < 460; r.className = l.length > 2 || nisko ? 'kartki duzo' : 'kartki'; r.hidden = !l.length; r.replaceChildren(...l.slice(0, nisko ? 2 : 4).map((k) => el('span', {}, el('span', { className: 'kartka' }, el('i', { textContent: k.gora }), el('b', { textContent: k.srodek })), el('span', {}, el('span', { textContent: k.co }), el('small', { textContent: k.kiedy }))))); dymek(); }
/** Szkolna tablica: zagadki, szyfry, zadania i prośby do AI. */
function pokazTablice(w, numery) { const r = $('rysunek'); r.className = numery ? `tablica numery${numery > 1 ? ' dwa' : ''}` : w.filter(([s]) => s === 'klocek').length > 9 ? 'tablica gesta' : 'tablica'; r.hidden = !w.length; r.replaceChildren(...w.map(([styl, t]) => wiersz(styl, t))); ozdob(r); dymek(); }
/** Trójkąt, kwadrat albo kula narysowane kredą, z nazwą pod spodem. */
function pokazFigure(e) { const s = figura(e.figura, e.nazwa), r = $('rysunek'); if (!s) return pokazRysunek(null); r.className = 'tablica z-figura'; r.hidden = false; r.replaceChildren(s, ...(e.nazwa ? [el('span', { className: 'male', textContent: e.nazwa })] : [])); dymek(); }
/** Pieczątki za misje. Każdą można dotknąć i zagrać; zrobione poznaje się po ptaszku, nie tylko po kolorze. */
function pokazPieczatki(l) {
  const r = $('rysunek'); r.className = 'pieczatki'; r.hidden = !l.length;
  r.replaceChildren(...l.map((x) => { const b = el('button', { type: 'button', className: x.jest ? 'jest' : '', title: x.tytul }, el('span', { textContent: x.znak })); b.setAttribute('aria-label', `${x.tytul}${x.jest ? ', zrobione' : ''}`); b.addEventListener('click', () => { glos.odblokuj(); zapytaj({ co: 'zabawa', nazwa: x.nazwa }); }); return b; })); ozdob(r); dymek();
}
/** Co rysuje klasa Obraz, a z tego: na czym dziecko pracuje palcem. */
const OBRAZ = /^(globus|flaga|porownanie|slad|kolorowanka|balony|farby|program)$/, RYSUJE = /^(slad|kolorowanka|balony|program)$/;
/** Globus, flagi, porównania i rysowanie to osobny, większy plik. Wczytuje się w tle zaraz po pobudce, a najpóźniej przy pierwszym obrazie. */
const wczytajObraz = () => (S.zObraz ||= import('./obraz.js').then(({ Obraz }) => (S.obraz = new Obraz($('rysunek'), (nazwa) => { if (S.stan === 'mysli' || S.stan === 'spi') return; glos.odblokuj(); zapytaj({ co: 'zabawa', nazwa }, { zostawObraz: true }); }, () => { if (!spokojnie()) glos.puk(); }))).catch(() => { S.zObraz = null; }));
function bezObrazu() { S.wObrazie = null; S.obraz?.stop(); $('rysunek').removeAttribute('style'); $('dymek').classList.remove('obok'); $('dymek').style.removeProperty('--wt'); }      // wymiary obrazu nie mogą zostać dla obrazka z książeczki
function pokazObraz(o) {
  const juz = S.wObrazie?.gotowy && S.wObrazie.nr === S.nr && JSON.stringify(S.wObrazie.e) === JSON.stringify(o.ekran);      // globus przyleciał tu już w czasie myślenia, więc drugi raz nie leci
  const przed = S.wObrazie, ob = (S.wObrazie = { e: o.ekran, nr: S.nr, teksty: (o.porcje || [{ t: o.tekst || '' }]).map((p) => naEkran(p.t)), tlum: o.tlum ? podpisDoPorcji(o.tlum.t, (o.porcje || [{ t: o.tekst }]).map((p) => p.t)) : [], wyborH: 0 }), r = $('rysunek');
  const klucz = (e) => RYSUJE.test(e?.typ) && [e.typ, e.znak, e.id, e.lista].join(); if (przed && klucz(o.ekran) && klucz(przed.e) === klucz(o.ekran)) { ob.teksty.push(...przed.teksty); ob.trzyma = przed.wymiar; }                 // rysunek nie skacze dziecku pod palcem, gdy zmienia się zdanie: maleją litery, a nie obrazek
  if (o.wybor?.length) { pokazWybor(o.wybor, null, o.wyborTlum); ob.wyborH = $('wybor').offsetHeight; pokazWybor(null); }
  if (przed && ob.teksty.length > 1) ob.wyborH = Math.max(ob.wyborH, przed.wyborH);                       // przyciski przyjdą po ostatnim słowie, ale miejsce czeka na nie od razu
  const wloz = () => { if (S.wObrazie !== ob) return; if (!juz) S.obraz.pokaz(o.ekran, { spokoj: ust().spokojnie || malyRuch(), znaczek: typeof o.obrazek === 'string' ? o.obrazek : '' }); ob.gotowy = true; r.className = 'obraz'; r.hidden = false; dymek(); const k = r.getBoundingClientRect(); S.postac?.patrz?.(k.left + k.width / 2, k.top + k.height / 2); };
  if (S.obraz) wloz(); else { r.hidden = true; r.className = ''; wczytajObraz().then(() => S.obraz && wloz()); }
}
/** To, co w dymku nad tekstem: globus, flaga, porównanie, obrazek, kartki z kalendarza, tablica albo pieczątki. */
function pokazEkran(o) {
  film.pokaz(o, spokojnie());
  const e = o.ekran || {}; if (e.typ === 'droga') return pokazDroge(o); if (e.typ === 'lekcja') return pokazLekcje(o); if (o.zrodlo !== 'zegar') bezDrogi(); if (OBRAZ.test(e.typ)) return pokazObraz(o); bezObrazu(); if (e.typ === 'gra') zagraj(e.p);
  if (e.typ === 'scenka') { pokazScene($('rysunek'), e.kadr, spokojnie()); return dymek(); }
  if (S.poznaje && (o.kadr || o.opis)) {
    const r = $('rysunek');
    const ilustracja = S.kadry?.get(o.kadr);
    if (ilustracja) {
      if (r.firstChild !== ilustracja) r.replaceChildren(ilustracja);
      r.className = 'probka';
    } else {
      r.className = 'wskazowka'; r.textContent = o.opis;
    }
    r.hidden = false; dymek(); return;
  }
  if (e.typ === 'kalendarz') pokazKartki(e.wpisy); else if (e.typ === 'tablica') pokazTablice(e.wiersze, e.numery); else if (e.typ === 'figura') pokazFigure(e); else if (e.typ === 'pieczatki') pokazPieczatki(e.lista);
  else { pokazRysunek(e.typ === 'pamiec' && !e.ms ? e.obrazki : o.obrazek); if (e.typ === 'obrazek') { $('rysunek').classList.add('wielki'); dymek(); } }
}
/** Gra, którą ułożyło dziecko, zajmuje cały ekran. Kiedy się skończy, Pandziczek pyta, co w niej zmienić. */
const wczytajGre = () => (S.zGra ||= import('./gra.js').then(({ Gra }) => (S.gra = new Gra({ koniec: (wynik, pkt, sek) => { S.postac?.start(); glos.odblokuj(); zapytaj({ co: 'zabawa', nazwa: `gra:koniec:${wynik}:${pkt}:${sek}` }); }, dzwiek: { tik: (start) => glos.tik(start), punkt: (n) => glos.punkt(n), ojej: () => glos.ojej(), hura: () => glos.hura() } }))).catch(() => { S.zGra = null; }));
function zagraj(p) { const nr = S.nr; wczytajGre().then(() => { if (!S.gra || nr !== S.nr || S.stan === 'spi') return; S.postac?.stop(); S.gra.graj(p, { spokoj: spokojnie(), wariant: S.wariant }); S.gry = dopiszGre(S.gry, p); }); }
/** „Droga Pandziczka” też zajmuje cały ekran, ale w jej trakcie Pandziczek dalej mówi, a jego słowa i przyciski są na planszy. */
const wczytajDroge = () => (S.zDroga ||= import('./droga.js').then(async ({ Droga, gotowa }) => { await gotowa(S.wariant); S.droga = new Droga({ zdarzenie: (nazwa) => { glos.odblokuj(); if (!S.droga.otwarta) S.postac?.start(); zapytaj({ co: 'zabawa', nazwa }); }, cicho: () => { if (S.stan === 'mowi' || S.stan === 'mysli') przerwij(); }, dzwiek: { tik: (start) => glos.tik(start), punkt: (n) => glos.punkt(n), ojej: () => glos.ojej(), hura: () => glos.hura(), puk: () => glos.puk() } }); }).catch(() => { S.zDroga = null; }));
function pokazDroge(o) {
  const nr = S.nr, wloz = () => {
    if (!S.droga || nr !== S.nr || S.stan === 'spi') return; const D = S.droga, nowa = !D.otwarta; if (nowa) S.postac?.stop(); D.pokaz(o.ekran, { spokoj: spokojnie(), wariant: S.wariant, wiek: ust().wiek, tlum: poNiem() }); if (!nowa) return;
    slowaNaPlansze(D);
  }; if (S.droga) wloz(); else wczytajDroge().then(wloz);
}
/** Pierwsze zdanie zaczęło się jeszcze przed otwarciem planszy, więc przechodzi na nią razem z podświetlonym słowem. */
function slowaNaPlansze(D) { for (const x of ['tekst', 'tlum']) { D[x].replaceChildren(...$(x).childNodes); D[x].hidden = $(x).hidden; } D.mowi(); $('tlum').hidden = $('uslyszane').hidden = true; dymek(); }
/** Lekcja: Pandziczek siada za stołem i tłumaczy. To ten sam, mówiący Pandziczek, więc jego płótno działa dalej, tylko w innym miejscu. */
const wczytajLekcje = () => (S.zLekcja ||= import('./lekcja.js').then(async ({ Lekcja, gotowa }) => { await gotowa(); S.lekcja = new Lekcja({ zdarzenie: (nazwa) => { glos.odblokuj(); if (!S.lekcja.otwarta) uloz(); zapytaj({ co: 'zabawa', nazwa }); }, mow: () => $('brzuch').click(), ulozono: () => uloz(), dzwiek: { punkt: (n) => glos.punkt(n), puk: () => glos.puk() } }); }).catch(() => { S.zLekcja = null; }));
function pokazLekcje(o) {
  const nr = S.nr, wloz = () => {
    if (!S.lekcja || nr !== S.nr || S.stan === 'spi') return; if (S.droga?.otwarta) bezDrogi(); const L = S.lekcja, nowa = !L.otwarta; if (nowa) { bezObrazu(); $('rysunek').hidden = true; S.postac?.stopRuch(); } L.pokaz(o.ekran, { spokoj: spokojnie() }); stanLekcji(); if (nowa) { slowaNaPlansze(L); uloz(); }
  }; if (S.lekcja) wloz(); else wczytajLekcje().then(wloz);
}
const stanLekcji = () => { if (S.lekcja?.otwarta) S.lekcja.stan(S.stan, IKONY[BRZUCH[S.stan]?.[0]] || '', maMikrofon()); };
function bezDrogi() { if (S.droga?.otwarta) { S.droga.zamknij(); if (!document.hidden) S.postac?.start(); } if (S.lekcja?.otwarta) { S.lekcja.zamknij(); uloz(); } }
const dymek = () => { $('dymek').hidden = S.stan === 'spi' || ($('rysunek').hidden && ($('tekst').hidden || !$('tekst').textContent)); uloz(); };
/** To samo po niemiecku, małymi literami pod zdaniem Pandziczka. */
function pokazTlum(t, jezyk = 'de') { const D = plansza(), p = D ? D.tlum : $('tlum'); p.textContent = t || ''; p.lang = jezyk; p.hidden = !t; if (D) D.mowi(); }
function wyczysc({ zostawObraz = false } = {}) {
  if (!zostawObraz) film.zamknij();
  if (plansza()) return plansza().wybor(null);                                                    // słowa zostają na planszy, dopóki nie przyjdą następne
  $('tekst').textContent = ''; pokazTlum(''); $('uslyszane').hidden = true; if (zostawObraz && S.wObrazie?.gotowy) { S.slowa = []; $('wybor').hidden = true; document.body.classList.remove('ma-wybor'); return; }      // globus czeka na następne zdanie, zamiast znikać i wracać
  bezObrazu(); $('rysunek').hidden = true; $('wybor').hidden = true; $('wybor').textContent = ''; document.body.classList.remove('ma-wybor'); $('dymek').hidden = true; S.slowa = [];
}

function pokazWybor(lista, klik = null, tlum = null) {
  if (plansza()) return plansza().wybor(lista, klik || ((i) => zapytaj({ wybor: i }, { zostawObraz: true })), tlum); const w = $('wybor'); w.textContent = ''; w.hidden = !lista?.length; document.body.classList.toggle('ma-wybor', !w.hidden); if (w.hidden) return uloz();
  let same = 0; klik ||= (i) => zapytaj({ wybor: i }, { zostawObraz: true }); w.lang = 'pl';
  lista.forEach((n, i) => {
    const znaki = n.match(ZNAK) || [], slowo = n.replace(ZNAK, '').replace(/\s+/g, ' ').trim(); if (!slowo || /^.{1,2}$/u.test(slowo)) same++;
    const b = el('button', { type: 'button', className: ['kaf', lista.length === 2 && /^(tak|prawda)\b/i.test(slowo) ? 'tak' : /^(nie|fałsz)(?![\p{L}\p{N}])/iu.test(slowo) ? 'nie' : /^(wystarczy|dość|pomiń|koniec)/i.test(slowo) ? 'dosc' : ''].join(' ').trim() }, ...(znaki.length ? [ozdob(el('span', { className: 'znak', textContent: znaki.join('') }))] : []), ...(slowo ? [tlum?.[i] ? el('span', {}, el('span', { textContent: slowo }), el('small', { lang: 'de', textContent: tlum[i] })) : el('span', { textContent: slowo })] : []));
    b.addEventListener('click', () => { glos.odblokuj(); if (!spokojnie()) { glos.puk(); if (!S.poznaje) wybrane(b); } klik(i); }); w.append(b);
  });
  w.className = [...(same === lista.length ? ['znaki'] : [lista.length > 2 ? 'trzy' : '', tlum?.some((t) => t?.length > 16) ? 'zdania' : '']), lista.some((n) => BARWA.test(n)) ? 'bezbarw' : ''].join(' ').trim(); w.dataset.klucz = lista.join('|') + (tlum || ''); uloz();
}
/** Gdy pytanie jest o kolory, klawisze są białe, żeby niczego nie podpowiadały ani nie myliły. */
const BARWA = /czerwon|zielon|niebiesk|żółt|różow|fiolet|pomarańczow|brązow|czarn|biał|szar|\b(red|green|blue|yellow|pink|orange|brown|black|white|purple)\b|[\u{1F534}\u{1F535}\u{1F7E0}-\u{1F7EB}\u{26AA}\u{26AB}\u{2B1B}\u{2B1C}]/iu;
/** Litery na klawiszach: jak największe, jednakowe na wszystkich, bez łamania słów w środku. */
function dopasujWybor(szer, max) {
  const w = $('wybor'), klucz = [w.dataset.klucz, w.className, Math.round(szer), Math.round(max), document.body.className, !!document.fonts?.check?.("800 20px 'Baloo 2'")].join(); if (w.klucz === klucz) return; w.klucz = klucz;
  const znaki = w.classList.contains('znaki'), m = Math.min(innerWidth, innerHeight), l = [...w.children], maly = grupa(ust().wiek) === 'male'; let r = znaki ? Math.min(76, Math.max(34, m * .105)) : (w.querySelector('.znak') ? 1 : 1.3) * Math.min(maly ? 38 : 34, Math.max(19, m * .038 + 7));
  const zle = () => w.offsetHeight > max || l.some((b) => b.scrollWidth > b.clientWidth + 1 || (document.body.classList.contains('rysuje') && (document.body.classList.contains('ciasno') ? Math.max : (...x) => x.reduce((s, y) => s + y, 0))(...[...b.children].map((x) => x.offsetHeight)) > b.clientHeight - 8) || [...b.children].some((s) => s.offsetWidth > b.clientWidth - 6 || s.scrollWidth > s.offsetWidth + 1));
  w.classList.add('mierzy'); for (; ; r = Math.max(16, r * .94)) { w.style.setProperty('--kp', r + 'px'); if (r <= 16 || !zle()) break; } w.classList.remove('mierzy');
}

// ------------------------------------------------------------------ układ: telefon, tablet, pion i poziom

function uloz() {
  const P = S.postac; if (!P) return; if (S.pol) document.body.dataset.wiek = grupa(ust().wiek);
  const { clientWidth: w, clientHeight: h } = $('scena'), r = document.documentElement.style, px = (n, v) => r.setProperty(n, Math.round(v) + 'px'), poziom = w / h > 1.04, d = $('dymek'), wyb = $('wybor');
  // najpierw klasa układu, bo od niej zależą rozmiary przycisków. „ciasno”: telefon leży na boku, a w dymku jest tablica, pieczątki albo obraz
  const ciasno = poziom && h < 460 && (!!S.wObrazie || (!$('rysunek').hidden && /tablica|pieczatki|obraz/.test($('rysunek').className))), obraz = S.wObrazie?.gotowy && !$('rysunek').hidden; document.body.classList.toggle('poziom', poziom); document.body.classList.toggle('ciasno', ciasno); document.body.classList.toggle('pisze', !$('pisanie').hidden); document.body.classList.toggle('rysuje', !!S.wObrazie && RYSUJE.test(S.wObrazie.e.typ));
  const pasek = Math.max($('zegar').offsetTop + 44, $('dorosly').offsetTop + $('dorosly').offsetHeight) + 8, dol = h < 460 ? 8 : 14, jestW = !wyb.hidden, spi = S.stan === 'spi' || S.stan === 'laduje', pisze = !$('pisanie').hidden;
  if (S.lekcja?.otwarta) return void S.lekcja.uklad({ P, w, h });
  if (film.uklad({ P, w, h, poziom, pasek, pisze, px, dopasujTekst, dopasujWybor })) return;
  const maluje = obraz && S.wObrazie.e.typ === 'kolorowanka', kol = poziom ? Math.max(w * (ciasno ? (maluje ? .65 : obraz && S.wObrazie.e.typ === 'farby' ? .6 : .5) : maluje ? .44 : .4), Math.min(300, w * .5)) : 0;            // kolorowanka jest najważniejsza na ekranie, więc dostaje więcej miejsca
  if (jestW) { const ww = poziom ? kol - 20 : w < 700 ? w - 16 : Math.min(w - 2 * (Math.max(84, Math.min(122, w * .11)) + 30), 820); px('--ww', ww); dopasujWybor(ww, (h - pasek) * (ciasno ? .3 : poziom ? .56 : wyb.classList.contains('zdania') ? .4 : h < 500 ? .18 : .26)); if (S.wObrazie) S.wObrazie.wyborH = wyb.offsetHeight; }
  const stan = (gora) => P.uklad(poziom ? { gora: Math.min(24, h * .03), dol: 0, lewo: w > 700 ? 40 : 30, prawo: kol } : { gora, dol: 0, lewo: 0, prawo: 0 }); stan(pasek + Math.min(h * .25, 330));
  if (spi && !poziom && document.body.classList.contains('pierwszy') && !$('cisza').hidden) plakat(P, stan);
  // telefon w przeglądarce ma mało miejsca: gdy tablica albo pieczątki nie mieszczą się nad głową nawet małymi literami, Pandziczek schodzi niżej
  if (!poziom && obraz) { const dw = Math.min(w - 24, 720), zwykle = pasek + Math.min(h * .25, 330), typ = S.wObrazie.e.typ, naj = typ === 'kolorowanka' ? .69 : .62, H = miescObraz(dw, h * naj - 12 - pasek, Math.max(150, h * (typ === 'kolorowanka' ? .6 : RYSUJE.test(typ) ? .5 : .34))); px('--dw', dw); stan(Math.max(zwykle, Math.min(h * naj, pasek + 12 + H))); }
  else if (!poziom && !d.hidden && P.glowaEkran()) { px('--dw', Math.min(w - 24, 720)); const czubek = P.glowaEkran().gora, brak = dopasujTekst(czubek - 12 - pasek); if (brak > 0) stan(Math.min(czubek + brak, h * .62)); }
  const b = P.brzuszek(), g = P.glowaEkran(); if (!b) return;
  px('--mx', w - $('dorosly').offsetLeft + 8); const bs = Math.max(78, Math.min(b.rx * .92, 236)), pod = Math.max(34, bs * .06 + Math.max(16, Math.min(26, bs * .165)) * (poNiem() ? 2.4 : 1.5) + 2), by = Math.min(b.y, h - bs * .5 - (poziom ? pod : jestW ? wyb.offsetHeight + dol + 12 : pisze ? 90 : pod)), bok = !poziom && by - bs * .5 < g.y + g.r * .66;       // na małym ekranie przycisk schodzi na bok, żeby nie zasłaniał pyszczka
  S.brzuchX = bok ? w - bs * .5 - 12 : b.x; px('--bs', bs); px('--bx', S.brzuchX); px('--by', by); srodekPodpisu(); document.body.classList.toggle('bok', bok);
  if (poziom) {
    const x = w - kol + 4, szer = kol - 20; r.setProperty('--wtx', '0'); px('--wx', x); r.setProperty('--wy', 'auto'); px('--wd', pisze ? 84 : dol);
    const kon = h - dol - (jestW ? wyb.offsetHeight + 14 : 0) - (pisze ? 74 : 0); r.setProperty('--dtx', '0'); r.setProperty('--dty', '0'); px('--dx', x); px('--dw', szer); px('--dh', kon - pasek); if (obraz) miescObraz(szer, kon - pasek - (jestW ? 0 : S.wObrazie.wyborH && S.wObrazie.wyborH + 14), h * (RYSUJE.test(S.wObrazie.e.typ) ? .8 : .62), ciasno && !maluje); else dopasujTekst(kon - pasek);
    const H = d.offsetHeight, y = Math.max(pasek, Math.min(kon - H, g.y - H * .45)); px('--dy', y); r.setProperty('--ox', '0'); px('--oy', Math.max(22, Math.min(H - 22, g.y + g.r * .3 - y)));
    px('--sx', x + szer / 2); px('--sy', Math.max(pasek, h * .3)); px('--sw', szer);
  } else {
    r.setProperty('--wtx', '-50%'); px('--wx', w / 2); r.setProperty('--wy', 'auto'); px('--wd', pisze ? 84 : dol);
    const kon = g.gora - 12; r.setProperty('--dtx', '-50%'); r.setProperty('--dty', '-100%'); px('--dx', w / 2); px('--dw', Math.min(w - 24, 720)); px('--dh', kon - pasek); px('--dy', kon); r.setProperty('--ox', '50%'); r.setProperty('--oy', '100%'); if (!obraz) dopasujTekst(kon - pasek);
    px('--sx', w / 2); px('--sy', Math.max(pasek + 6, spi ? (pasek + kon - $('cisza').offsetHeight) / 2 : 0)); px('--sw', Math.min(w * .9, 520));
  }
}
/** Pierwszy ekran jest jak plakat filmu: tytuł u góry, cała buzia pośrodku, obietnice i przycisk na dole. */
function plakat(P, stan) {
  const gora = $('szyld').offsetTop + $('szyld').offsetHeight + 4, lada = $('lada'), max = lada.offsetHeight - 20; stan(gora); let g = P.glowaEkran(); if (!g) return; let dol = Math.max(0, Math.min(max, g.gora - gora)); P.uklad({ dol });
  for (let i = 0; i < 40 && (g = P.glowaEkran()).y + g.r > lada.offsetTop; i++) P.uklad({ dol: dol += 10 });
}
/** Obraz dostaje tyle miejsca, ile zostaje przy najdłuższym zdaniu tej odpowiedzi, więc nie skacze między zdaniami. `bok`: tekst stoi obok obrazu. Zwraca wysokość całego dymka. */
const miara = el('p', { className: 'miara' });
function wysokosc(teksty, szer, pismo) { let naj = 0; if (!teksty.length) return 0; miara.style.width = szer + 'px'; miara.style.fontSize = pismo + 'px'; document.body.append(miara); for (const t of teksty) { miara.textContent = t; naj = Math.max(naj, miara.offsetHeight); } miara.remove(); return naj; }
function miescObraz(dw, max, chce, bok = false) {
  const ob = S.wObrazie, d = $('dymek'), u = $('uslyszane'), klucz = [dw, max, chce, bok, u.hidden, ust().napisy].map((x) => (typeof x === 'number' ? Math.round(x) : x)).join(); if (ob.klucz === klucz) return ob.H; ob.klucz = klucz; d.style.fontSize = '';
  const rys = RYSUJE.test(ob.e.typ), maluje = ob.e.typ === 'kolorowanka', duze = Math.min(parseFloat(getComputedStyle(d).fontSize), maluje ? 22 : 32), teksty = ust().napisy ? ob.teksty : [], st = ob.trzyma?.dw === dw && ob.trzyma.bok === bok ? ob.trzyma : null; let w;
  for (let r = duze; ; r = Math.max(15.5, r * .93)) {
    const ramka = r * 1.15 + 6, wnetrze = dw - r * 1.7, tl = (sz) => wysokosc(ob.tlum, sz - r * .9, Math.max(12.5, r * .68)), slyszane = u.hidden ? 0 : r * .9;
    if (bok) { const szer = st ? st.szer : ob.e.typ === 'program' ? wnetrze * .64 : Math.min(wnetrze * .54, max - ramka), t = wysokosc(teksty, wnetrze - szer - r * .6, r) + (ob.tlum.length ? tl(wnetrze - szer - r * .6) + r * .8 : 0) + slyszane; w = { r, t, szer, wys: st ? Math.min(st.wys, max - ramka) : max - ramka, dobrze: t <= max - ramka }; }
    else { const t = wysokosc(teksty, wnetrze, r), reszta = ramka + t + r * .3 + 5 + slyszane + (ob.tlum.length ? tl(wnetrze) + r : 0), wys = Math.min(st ? st.wys : chce, max - reszta); w = { r, t, szer: st ? Math.min(st.szer, dw - 26) : wnetrze, wys, reszta, dobrze: st ? wys >= st.wys : wys >= Math.min(chce, dw) * (r > duze * .8 ? (rys ? .92 : .8) : r > duze * .68 ? (rys ? .8 : .66) : .56) }; }
    if (w.dobrze || r <= 15.5) break;
  }
  ob.wymiar = { dw, bok, szer: w.szer, wys: w.wys }; d.style.fontSize = w.r + 'px'; const [sz, wy] = S.obraz.rozmiar(Math.max(90, w.szer), Math.max(90, w.wys)), s = $('rysunek').style; s.width = sz + 'px'; s.height = wy + 'px'; d.style.setProperty('--wt', Math.ceil(w.t) + 'px'); d.classList.toggle('obok', bok);
  return (ob.H = Math.ceil(bok ? Math.max(wy, w.t) + w.r * 1.15 + 6 : wy + w.reszta));
}
/** Najpierw trochę maleje obrazek, potem litery, a na końcu jedno i drugie, aż treść się zmieści. Zwraca, ilu pikseli i tak brakuje. */
function dopasujTekst(max) {
  const d = $('dymek'), o = $('rysunek'); d.style.fontSize = ''; o.style.removeProperty('--ob'); if (d.hidden) return 0; const c = [...d.children].filter((x) => !x.hidden), st = getComputedStyle(d); if (!c.length) return 0; let r = parseFloat(st.fontSize), ob = 1; const duze = r, zOb = !o.hidden && !/tablica|pieczatki|kartki|obraz/.test(o.className);
  const wys = () => c.at(-1).offsetTop + c.at(-1).offsetHeight - c[0].offsetTop + parseFloat(st.paddingTop) + parseFloat(st.paddingBottom);
  for (let i = 0; i < 40 && wys() > max; i++) { if (zOb && (ob > .62 || (r <= Math.max(18, duze * .72) && ob > .36))) o.style.setProperty('--ob', (ob *= .93).toFixed(3)); else if (r > 15.5) d.style.fontSize = (r = Math.max(15.5, r * .94)) + 'px'; else if (zOb && ob > .36) o.style.setProperty('--ob', (ob *= .93).toFixed(3)); else break; }
  return Math.ceil(Math.max(0, wys() - max));
}

/** Pokazuje gotową treść bez głosu i bez czasu; używa tego tylko test układu. */
export async function pokazDoTestu(o) { ustaw('mowi'); bezObrazu(); if (OBRAZ.test(o.ekran?.typ)) await wczytajObraz(); pokazEkran(o.kartki ? { ekran: { typ: 'kalendarz', wpisy: o.kartki } } : o); pokazTlum(o.tlum?.t, o.tlum?.j); pokazTekst(o.tekst); pokazWybor(o.wybor, null, o.wyborTlum); podpis(o.podpis || ''); }

let zegarOstatni = '';
function zegar() {
  const s = S.pol?.zostaloS() || 0, z = $('zegar'); z.hidden = !(S.obudzony && s > 0); if (z.hidden) return;
  const b = bambus(s, S.pol.stan.dlugoscS); if (b.klucz === zegarOstatni) return; zegarOstatni = b.klucz; z.innerHTML = b.svg; z.setAttribute('aria-label', `Do końca zabawy: około ${b.min} min`);
}

// ------------------------------------------------------------------ mówienie

/** Mówi jedną porcję tekstu; głos następnej w tym czasie już się robi. */
async function porcja(p, nr, nast, podpis = null, od = 0, rytm = {}) {
  if (document.hidden) { await new Promise((r) => document.addEventListener('visibilitychange', r, { once: true })); if (nr !== S.nr) return false; }      // schowana aplikacja nie mówi: zdanie czeka na powrót
  const dane = p.g ? await (p.dane ||= S.pol.glos(p.g)) : null; if (nr !== S.nr) return false; if (nast?.g) nast.dane ||= S.pol.glos(nast.g);
  S.maDzwiek = !!dane || glos.maTablet(); if (S.stan !== 'mowi') ustaw('mowi'); if (S.wObrazie && !S.wObrazie.teksty.includes(naEkran(p.t))) { S.wObrazie.teksty.push(naEkran(p.t)); S.wObrazie.klucz = ''; } if (!podpis) pokazTekst(p.t);      // zdania z modelu przychodzą po kolei, więc miejsce pod obrazem rośnie razem z nimi
  if (od) S.slowa = podpis.slice(od); // Podświetlanie zaczyna od pierwszego słowa bieżącego fragmentu.
  return glos.powiedz(p.t, dane, { ton: ust().ton, tempo: ust().tempo, ...rytm });
}
async function odegraj(odp, nr) {
  S.kartyPamieci = odp.ekran?.typ === 'pamiec' && odp.ekran.ms ? odp.ekran.obrazki : null;
  let pilne = false;
  for (let o = odp; o; o = o.potem) {
    if (o.powazne || o.telefon || o.zrodlo === 'straznik') pilne = true;
    S.reszta = o; // przerwane pytanie i tak pokaże swoje klawisze (przerwij)
  }
  for (let o = odp; o && nr === S.nr; o = o.potem) {
    S.postac.nastroj(o.nastroj || 'pogoda'); if (o.gest) S.postac.gest(o.gest); pokazEkran(o); if (o.dobrze && o === odp && !o.powazne && !spokojnie()) { const g = S.postac.glowaEkran?.(); glos.hura(); if (g) hura(g); }
    const l = o.czesci ? [] : o.porcje, pod = o.tlum ? podpisDoPorcji(o.tlum.t, l.map((p) => p.t)) : [];
    // W pokazie pytanie zostaje pod obrazkiem, nawet gdy głos dzieli je na dwa nagrania.
    let podpis = null;
    if (S.poznaje && l.length) {
      // Tekst pojawia się razem z wyborem, nawet jeśli dźwięk jest jeszcze w drodze.
      S.maDzwiek = !!l[0].g || glos.maTablet();
      pokazTekst(l.map((p) => p.t).join(' '));
      podpis = S.slowa;
    }
    for (let i = 0, od = 0; i < l.length; i++) {
      pokazTlum(pod[i], o.tlum?.j);
      const nast = l[i + 1] || o.potem?.porcje?.[0];
      const dalej = !!nast && (!S.poznaje || !!l[i + 1]); // przed puentą pokaz ma już własną pauzę
      if (!(await porcja(l[i], nr, nast, podpis, od, { pilne, dalej }))) return;
      if (podpis) od += zTekstu(naEkran(l[i].t)).slowa.length;
    }
    if (S.poznaje && o.potem && nr === S.nr) await spij(1100); // chwila na puentę przed informacją dla rodzica
    if (o.powazne && o.tlum && (o.tlum.porcje || glos.maJezyk(o.tlum.j))) {                                              // przy ważnej sprawie dziecko słyszy to też w swoim języku
      for (const p of o.tlum.porcje || porcje(o.tlum.t).map((t) => ({ t }))) { const dane = p.g ? await S.pol.glos(p.g) : null; if (nr !== S.nr) return; pokazTlum(null); pokazTekst(p.t, o.tlum.j); if (!(await glos.powiedzPo(o.tlum.j, p.t, { ton: ust().ton, tempo: ust().tempo, dane }))) break; }      // co słychać, to widać
      if (nr !== S.nr) return; pokazTlum(o.tlum.t, o.tlum.j); pokazTekst(l.at(-1).t);
    }
    if (o.ekran?.typ === 'pamiec' && o.ekran.ms) { pokazRysunek(o.ekran.obrazki); await spij(o.ekran.ms); if (nr !== S.nr) return; pokazRysunek(null); }
    if (o.ekran?.typ === 'oddech') await oddech(o.ekran, nr);
    if (o.ruch && nr === S.nr) { ustaw('czeka'); podswietl(-1); await S.postac.ruch(o.ruch); }
    if (nr !== S.nr) return; if (o.wybor) pokazWybor(o.wybor, null, o.wyborTlum); S.trzymaj = !!o.trzymaj;
  }
}
async function oddech(e, nr) {
  const faza = async (p, od, doo, ms) => { pokazKwiat($('rysunek'), doo > od, ms, spokojnie()); pokazTekst(p.t); const g = p.g ? await (p.dane ||= S.pol.glos(p.g)) : null; glos.powiedz(p.t, g, { ton: ust().ton, tempo: .9 }); const t0 = performance.now(); for (;;) { const t = (performance.now() - t0) / ms; if (t >= 1 || nr !== S.nr) return; S.postac.oddychaj(od + (doo - od) * (.5 - .5 * Math.cos(Math.PI * t))); await new Promise(requestAnimationFrame); } };
  for (let i = 0; i < e.cykle && nr === S.nr; i++) { await faza(e.mow[0], i ? -.4 : 0, 1, e.wdech); if (nr === S.nr) await faza(e.mow[1], 1, -.4, e.wydech); }
  S.postac.oddychaj(null);
}

/** Gdy myślenie trwa dłużej, Pandziczek podpiera pyszczek łapką. Pierwsze słowo odpowiedzi od razu to przerywa. */
function namysl(nr) { setTimeout(() => { if (nr === S.nr && S.stan === 'mysli' && !plansza()) S.postac.ruch('mysli'); }, 900); }
/** Po odpowiedzi, kiedy pyszczek już odpoczywa: radość po dobrej odpowiedzi (co trzeci raz) i łapka w stronę obrazka (co czwarty raz). Każde dotknięcie to przerywa. */
function ruchPo(odp) {
  if (!odp || odp.powazne || odp.ruch || odp.koniec || plansza()) return; const co = odp.gest === 'brawo' ? 'radosc' : (S.wObrazie && !RYSUJE.test(S.wObrazie.e.typ)) || odp.ekran?.typ === 'obrazek' ? 'pokazuje' : null; if (!co || !S.postac.maRuch(co)) return;
  const n = (S.ruchy ||= {}); n[co] = (n[co] || 0) + 1; if (n[co] % (co === 'radosc' ? 3 : 4) === 1) S.postac.ruch(co);
}
/** Po „pa, pa!” Pandziczek odchodzi w głąb pokoju, macha i dopiero zasypia. */
async function odejdz(nr) { ustaw('czeka'); await S.postac.ruch('odchodzi', { czekaj: 1500 }); if (nr === S.nr) zasnij(); }

class Kolejka {
  constructor() { this.l = []; } daj(x) { this.l.push(x); this.budz?.(); } zamknij() { this.k = true; this.budz?.(); }
  async *[Symbol.asyncIterator]() { for (;;) { if (this.l.length) yield this.l.shift(); else if (this.k) return; else await new Promise((r) => { this.budz = r; }); } }
}

// ------------------------------------------------------------------ rozmowa

const bez = bezEkranu({ S, zapytaj, pokazWybor, pokazTekst, sluchaj, maMikrofon, przerwij });
function nowaTura({ zostaw = false, zostawObraz = false, dane, sluch } = {}) { bez.tura(dane, sluch); zamknijPolane(); S.nr++; S.reszta = null; S.abort?.abort(); S.abort = null; glos.stop(); S.pol?.cisza?.(); mikrofon.przerwij(); if (S.gra?.otwarta) { S.gra.zamknij(); S.postac.start(); } dorosly.zgoda(null); S.postac.oddychaj(null); if (!zostaw) wyczysc({ zostawObraz }); return S.nr; }
function przerwij() {
  const karty = S.stan === 'mowi' && S.reszta?.ekran?.typ === 'pamiec' && S.kartyPamieci;
  const praca = S.stan === 'mysli', mowil = S.stan === 'mowi', r = mowil && S.reszta; nowaTura({ zostaw: mowil }); if (praca) S.pol.przerwij(); podswietl(-1);
  if (mowil && S.obudzony && S.pol.stan.stan !== 'aktywna') return zasnij();      // przerwane pożegnanie: zabawa i tak się skończyła
  ustaw('czeka');
  if (!r?.wybor || !r.porcje?.length) return;
  const pytanie = () => { film.pokaz(r, spokojnie()); pokazTekst(r.porcje.at(-1).t); pokazWybor(r.wybor, null, r.wyborTlum); };
  if (!karty) return pytanie();
  // W Pamięci przerwanie słów nie może ominąć oglądania kart ani zostawić pełnej talii przy pytaniu.
  const schowajJedna = () => { pokazEkran(r); pytanie(); };
  if (!$('rysunek').querySelector('.karty')) {
    pokazRysunek(karty);
    pokazWybor(['Dalej'], schowajJedna, poNiem() ? ['Weiter'] : null);
  } else schowajJedna();
  return true;
}

/** Dorosły otwiera swoje okno zaraz po poważnej sprawie: słowa dziecka i odpowiedź znikają z ekranu, a Pandziczek milknie. Dorosły widzi tylko znak. */
function schowajPowazne() { if (!S.powazne) return; S.powazne = false; nowaTura(); podswietl(-1); ustaw('czeka'); }

export async function zapytaj(dane, { uslyszane = '', czasy = null, zostawObraz = false } = {}) {
  rodzic.przerwane();
  const nr = nowaTura({ zostawObraz, dane }), kol = new Kolejka(), abort = (S.abort = new AbortController()), t0 = (S.turaOd = performance.now()); let final = null, blad = null, zagaj = 0, dzwiek = 0;
  if (dane.co === 'zabawa' && !/^(droga|lekcja):(po|pomoc|licz|koniec)/.test(dane.nazwa)) { const z = dane.nazwa.split(':')[0]; S.zabawy[z] = (S.zabawy[z] || 0) + 1; }                       // same nazwy zabaw, do opinii testera; znikają razem ze stroną
  S.powazne = false; ustaw('mysli'); namysl(nr); if (uslyszane) { S.postac.gest('uslyszal'); $('uslyszane').textContent = uslyszane; $('uslyszane').hidden = false; }
  const mowienie = (async () => { for await (const f of kol) { if (nr !== S.nr) return; await f(); } })();
  const zagajenie = (o, ms) => { clearTimeout(zagaj); zagaj = setTimeout(() => kol.daj(async () => { if (final) return; S.postac.gest('glowka'); const pod = o.tlum ? podpisDoPorcji(o.tlum.t, o.porcje.map((p) => p.t)) : []; for (const [i, p] of o.porcje.entries()) { if (nr === S.nr) pokazTlum(pod[i], o.tlum?.j); await porcja(p, nr); } if (nr === S.nr) pokazTlum(null); if (nr === S.nr && !final) { S.postac.stan('mysli'); ustaw('mysli'); } }), ms); };
  glos.zaczeto = () => { if (!dzwiek && nr === S.nr) { dzwiek = performance.now(); if (czasy) S.pol.pomiar({ sluchMs: czasy.sluchMs, odpMs: final?.czasy?.razemMs ?? 0, glosMs: dzwiek - (S.odpO || t0), razemMs: dzwiek - czasy.od }); } };
  try {
    await S.pol.tura(dane, (z) => {
      if (nr !== S.nr) return; S.odpO = performance.now();
      if (z.typ === 'mysli') { if (z.odp.ekran) pokazEkran(z.odp); zagajenie(z.odp, 650); }
      else if (z.typ === 'czeka-na-rodzica') { zagajenie(z.odp, z.patrzy ? 5000 : 2600); podpis('Pyta dorosłego'); if (z.tutaj) dorosly.zgoda(z); }
      else if (z.typ === 'zdanie') { clearTimeout(zagaj); S.postac.nastroj(z.nastroj); const p = { t: z.tekst, g: z.g }; p.dane = S.pol.glos(p.g); kol.daj(() => porcja(p, nr)); }
      else if (z.typ === 'odpowiedz') { clearTimeout(zagaj); final = z; if (z.odp.zrodlo === 'awaryjna') S.bezOdp++; S.powazne = !!z.odp.powazne; if (S.powazne) $('uslyszane').hidden = true; dorosly.zgoda(null); }
      else if (z.typ === 'spi') blad = 'spi'; else if (z.typ === 'przerwane') blad = 'przerwane';
    }, abort.signal);
  } catch (e) { blad = e.name === 'AbortError' ? 'przerwane' : 'siec'; }
  clearTimeout(zagaj); if (nr !== S.nr) return;
  if (blad === 'siec' && S.pol.rodzaj === 'dom') { if (await bezDomu()) return zapytaj(dane.tekst || dane.co ? dane : { co: 'cisza' }, { uslyszane }); }
  if (final) kol.daj(() => odegraj(final.odp, nr)); kol.zamknij(); await mowienie; if (nr !== S.nr) return;
  if (blad === 'spi') return zasnij(); if (final?.odp.koniec) return odejdz(nr); poTurze(final?.odp);
}
async function poTurze(odp) {
  S.zachec = !!odp?.zachec; podswietl(-1); ustaw('czeka'); if (S.gra?.otwarta || odp?.ekran?.typ === 'gra') return; const nr = S.nr;              // po „jasne, mów!” podpowiadamy, jak mówić dalej
  if (odp?.ekran?.koniec && !odp.wybor) setTimeout(() => { if (nr === S.nr) bezDrogi(); }, 1200);                 // ostatnia plansza przed końcem zabawy
  if (S.zachec && !maMikrofon()) pisanie(true);                                                       // bez mikrofonu dziecko pisze, więc pole czeka gotowe
  if (!S.trzymaj) setTimeout(() => { if (nr === S.nr) S.postac.nastroj('pogoda'); }, 2500);
  if (S.minuta) { S.minuta = false; return zapytaj({ co: 'minuta' }); }
  if (rodzic.poTurze() || bez.poTurze(odp)) return;
  if (ust().sluchaDalej && maMikrofon() && odp && !odp.powazne && !S.droga?.otwarta) { await spij(350); if (nr === S.nr && S.stan === 'czeka') sluchaj({ cicho: true }); return; }
  ruchPo(odp);
}
/** Zdanie, które dopowiada sama aplikacja, np. gdy mikrofon jest zablokowany. */
async function dopowiedz(tekst, nastroj = 'zdziwienie', gest = 'sluchawki') { const nr = nowaTura(); const de = poNiem() && podpisDE(tekst); await odegraj({ nastroj, gest, porcje: [{ t: tekst }], ...(de ? { tlum: { j: 'de', t: de } } : {}) }, nr); if (nr === S.nr) poTurze(null); }

async function sluchaj({ cicho = false } = {}) {
  const nr = nowaTura({ zostaw: true, sluch: true }), maly = ust().wiek <= 5; if ($('wybor').hidden) wyczysc({ zostawObraz: true }); schowajPolke(); ustaw('slucha'); let w;
  try { w = await mikrofon.sluchaj({ cisza: maly ? 1600 : 1300, brak: cicho ? 4000 : 7000, otwarty: () => glos.plim(true), poziom: (p) => document.body.style.setProperty('--poziom', p.toFixed(3)) }); }
  catch (e) { if (nr !== S.nr) return; S.bezMikrofonu = true; wstazka(e.name === 'NotAllowedError' ? 'Mikrofon jest zablokowany. Dorosły może go włączyć w ustawieniach tej strony.' : 'Nie widzę mikrofonu w tym urządzeniu.', 12000); return dopowiedz('Ojej, moje uszka nic nie słyszą! Wybierz zabawę na półeczce.'); }
  if (nr !== S.nr) return; if (w.powod === 'przerwane') return ustaw('czeka');
  if (!w.wav) { if (cicho) return ustaw('czeka'); return S.odpis ? rodzic.cisza() : zapytaj({ co: 'cisza' }); }
  const od = performance.now(); S.uzycia++; ustaw('mysli'); let tekst = '';
  try { tekst = await S.pol.sluch(w.wav); } catch (e) { if (nr !== S.nr) return; if (e.kod === 'spi') return zasnij(); if (e.kod) return S.pol.maSluch() ? dopowiedz('Hmmm, moje uszka dopiero się budzą. Spróbujmy za chwileczkę!') : dopowiedz('Ojej, moje uszka nic nie słyszą! Wybierz zabawę na półeczce.'); if (await bezDomu()) return dopowiedz('Ojej, coś zaszumiało! Wybierz zabawę na półeczce.'); }
  if (nr !== S.nr) return; if (!tekst) return S.odpis ? rodzic.cisza() : zapytaj({ co: 'cisza' }); if (S.odpis) return rodzic.uslyszane(tekst);
  zapytaj({ tekst }, { uslyszane: tekst, czasy: { od, sluchMs: performance.now() - od }, zostawObraz: true });
}

// ------------------------------------------------------------------ pierwsze spotkanie

const pierwszyRaz = () => S.pol.stan.dzieci === 0 && !S.pol.stan.znaDom && S.pol.stan.stan !== 'aktywna';
function poznaje(tak) {
  S.poznaje = tak; document.body.classList.toggle('poznaje', tak);
  // W czasie machania przygotuj obie odpowiedzi. Nie wstrzymuj wejścia dla wolnego łącza.
  S.kadry = tak ? new Map(Object.entries(KADRY).map(([k, alt]) => {
    const img = el('img', { src: 'obrazy/powitanie/' + k + '.webp', alt });
    img.decode().catch(() => {});
    return [k, img];
  })) : null;
}
/** Pierwsze „dzień dobry” jest dla dorosłych: Pandziczek mówi, kim jest i na co uważać, a potem pyta o dziecko. */
async function poznanie() {
  const kroki = await S.pol.przedstawienie().catch(() => null); if (!kroki?.[2]?.drugi) return dorosly.otworz();
  poznaje(true); czuwaj(true); $('cisza').hidden = true; S.postac.stan('czeka');
  const koniec = () => { nowaTura({ zostaw: true }); $('wybor').hidden = true; document.body.classList.remove('ma-wybor'); ustaw('czeka'); dorosly.otworz(); };
  const klawisze = [
    ['Pokaż bajkę', 'Pomiń'],
    ['Gwiazdki ⭐', 'Księżyc 🌙'],
    ['Jak zacząć?', 'Jeszcze raz'],
    [S.pol.stan.maPin ? 'Wpisz PIN rodzica' : S.pol.rodzaj === 'sam' ? 'Ustaw PIN rodzica' : 'Jak ustawić PIN?'],
  ];
  const krok = async (i, wariant = 0) => {
    const nr = nowaTura(), scena = wariant ? kroki[i].drugi : kroki[i];
    pokazWybor(klawisze[i], (n) => {
      // Zmiana karty przerywa mowę i zmienia numer tury. Widoczne klawisze nadal należą do pokazu.
      if (!S.poznaje) return;
      if (i === 1) return krok(2, n);
      if (i === 2 && n) return krok(1);
      if (n || i === kroki.length - 1) return koniec();
      return krok(i + 1);
    });
    await odegraj(scena, nr);
    if (nr === S.nr) { podswietl(-1); ustaw('czeka'); }
  };
  if (await wejdz()) krok(0);
}

// ------------------------------------------------------------------ sen, pobudka i połączenie

let ekranCzuwa = null;
async function czuwaj(tak) { if (document.featurePolicy?.allowsFeature('screen-wake-lock') === false) return; try { if (tak && !ekranCzuwa) { ekranCzuwa = await navigator.wakeLock?.request('screen'); ekranCzuwa?.addEventListener('release', () => { ekranCzuwa = null; }); } else if (!tak) { await ekranCzuwa?.release(); ekranCzuwa = null; } } catch { ekranCzuwa = null; } }
export function zasnij() {
  nowaTura(); bezDrogi(); rodzic.koniec(); poznaje(false);
  // Przerwa w zabawie zachowuje szkic. Po zakończeniu sesji nowy profil zaczyna od pustego pola.
  $('pole').value = '';
  $('pisz').setAttribute('aria-expanded', 'false');
  S.obudzony = false; S.minuta = false; S.trzymaj = false; S.postac.nastroj('pogoda'); czuwaj(false); opisSnu(); ustaw('spi'); zegar(); wejdzNowa();
}
function opisSnu() { $('spi-wersja').textContent = PODPIS_WERSJI + (S.wczytujeNowa ? ', wczytuję nowszą' : ''); const gotowy = S.pol.stan.stan === 'aktywna', pierwszy = pierwszyRaz(); document.body.classList.toggle('pierwszy', pierwszy); $('obudz').textContent = pierwszy ? 'Poznaj Pandziczka' : 'Obudź Pandziczka'; $('spi-opis').textContent = WYDANIE === 'link' ? 'To podgląd dla dorosłych. ' + (pierwszy ? 'Pandziczek się przedstawi i zapyta o dziecko.' : 'Pandziczek to bajkowa postać AI.') : pierwszy ? (WYDANIE === 'lekka' && IOS && !zIkonki() ? 'Dla dorosłego: najpierw dodaj ikonkę. Udostępnij ➜ Do ekranu początkowego.' : 'Pokaz dla rodzica bez mikrofonu i bez profilu.') : gotowy || S.pol.bezPinu ? 'Pandziczek to bajkowa postać AI. Już czeka na zabawę!' : 'Pandziczek to bajkowa postać AI. Żeby go obudzić, zawołaj kogoś dorosłego.'; const z = rodzic.naSen(); if (z) $('spi-opis').textContent = z; }
/** Pandziczek podchodzi z głębi pokoju i macha, a dopiero potem mówi „cześć”. Zwraca false, gdy w tym czasie ktoś zaczął coś innego. */
async function wejdz() { ustaw('czeka'); const nr = nowaTura(); S.wchodzi = true; await S.postac.ruch('przychodzi', { czekaj: 1500 }); S.wchodzi = false; return nr === S.nr; }
export async function obudz() {
  glos.odblokuj(); if (pierwszyRaz()) return poznanie(); if (S.pol.stan.stan !== 'aktywna') { if (!S.pol.bezPinu) return dorosly.otworz(); try { await S.pol.sesja('start', ust().limitMin); } catch { return dorosly.otworz(); } }
  poznaje(false); S.obudzony = true; S.bezMikrofonu = false; S.uzycia = 0; czuwaj(true); $('cisza').hidden = true; S.postac.stan('czeka'); zegar(); if (!(await wejdz()) || !S.obudzony) return;
  const nazwa = S.naStart || ''; S.naStart = ''; zapytaj(nazwa ? { co: 'start', nazwa } : { co: 'start' }); setTimeout(() => { wczytajObraz(); S.postac.wczytajRuchy('radosc', 'pokazuje', 'taniec', 'odchodzi'); }, 2500);
}
let wstTimer = 0; export function wstazka(t, ms = 0) { clearTimeout(wstTimer); $('wstazka').textContent = t; $('wstazka').hidden = !t; if (ms) wstTimer = setTimeout(() => { $('wstazka').hidden = true; }, ms); }

function podlacz(pol) {
  S.pol = pol; if (pol.rodzaj === 'dom') S.dom = pol; widzetowi(pol.stan);
  pol.addEventListener('stan', async ({ detail: d }) => {
    if (pol !== S.pol) return; widzetowi(d); if (!S.postac?.opis) return; S.postac.spokojnie = d.ust.spokojnie || malyRuch(); if (d.wariant !== S.wariant) { S.wariant = d.wariant; doWstepu(); S.postac.wariant(d.wariant).then(uloz); } dorosly.odswiez();
    if (d.stan === 'aktywna') { if (!S.obudzony) { opisSnu(); uloz(); } else if (S.stan === 'czeka' && maMikrofon() === ($('brzuch').dataset.ik === 'klocki')) ustaw('czeka'); return; }      // dorosły właśnie włączył albo wyłączył mikrofon
    if (!S.obudzony) return S.poznaje ? undefined : opisSnu(); if (d.powod === 'pozegnanie') return;                                   // pożegnanie właśnie wybrzmiewa
    if (!d.odp) return zasnij(); const nr = nowaTura(); await odegraj(d.odp, nr); if (nr === S.nr) odejdz(nr);
  });
  const znak = () => { if (pol !== S.pol) return; $('dorosly').classList.toggle('znak', !!pol.wazne); $('dorosly').setAttribute('aria-label', pol.wazne ? 'Dla rodzica, czeka ważna wiadomość' : 'Dla rodzica'); }; pol.addEventListener('znak', znak); znak();      // znak zostaje przy kłódce, dopóki dorosły go nie przeczyta
  pol.addEventListener('ucho', () => { if (pol === S.pol && S.stan === 'czeka') ustaw('czeka'); });                                // mikrofon na brzuszku pojawia się i znika razem ze słuchem
  pol.addEventListener('minuta', () => { if (pol === S.pol && S.obudzony) { if (S.stan === 'czeka' && !S.gra?.otwarta && !S.droga?.biegnie && !S.polana) zapytaj({ co: 'minuta' }); else S.minuta = true; } });
  pol.addEventListener('polaczenie', ({ detail: jest }) => { clearTimeout(S.przerwa); if (jest && S.dom && S.pol !== S.dom) { S.pol = S.dom; wstazka('Domowy komputer wrócił. Można znowu rozmawiać.', 5000); if (S.stan !== 'spi') { if (S.dom.stan.stan !== 'aktywna') zasnij(); else if (S.stan === 'czeka') ustaw('czeka'); } } else if (!jest) S.przerwa = setTimeout(() => { if (S.pol === S.dom && !S.dom.jest && S.stan !== 'mysli') bezDomu(); }, 3500); });      // krótkie zacięcie Wi-Fi to jeszcze nie rozłączenie
  pol.polacz(); if (pol.lacze) rodzic.podlacz(pol.lacze);
}
/** Zniknął domowy komputer: zostajemy przy gotowych zabawach z tabletu, z tym samym zegarem. */
async function bezDomu() {
  if (S.pol.rodzaj !== 'dom') return true; const s = S.pol.zostaloS(); S.dom = S.pol; S.dom.jest = false;
  const sam = (S.zapas ||= (() => { const n = new Sam(); podlaczZapas(n); return n; })()); sam.stan.ust = { ...sam.stan.ust, ...S.dom.stan.ust }; if (s > 0) sam.przejmij(S.dom.stan, s); S.pol = sam; wstazka('Nie ma połączenia z domowym komputerem. Zabawy z półki działają dalej.', 9000); if (S.stan === 'spi') opisSnu(); else if (S.stan === 'czeka') ustaw('czeka'); return s > 0;
}
function podlaczZapas(n) { const stary = S.pol; podlacz(n); S.pol = stary; }

// ------------------------------------------------------------------ półka, pisanie, dotyk

/** Pandziczek zostaje na widoku nad półką albo panelem: w pionie wygląda znad krawędzi, w poziomie stoi obok. */
function wyjrzyj(kto) {
  document.body.classList.toggle('z-panelem', !!kto && kto.id !== 'polka'); const c = $('postac').style, g = kto && S.postac?.glowaEkran(); if (!g) { c.transform = ''; return; }
  const { offsetLeft: x, offsetTop: y } = kto, bok = x > 60; c.transform = bok ? `translateX(${Math.round(Math.min(0, x / 2 - g.x))}px)` : `translateY(${Math.round(Math.min(0, y - g.y - g.r * .3))}px)`;      // offset, bo krawędź właśnie wjeżdża
  S.postac.patrz(bok ? x + 60 : g.x, bok ? innerHeight * .55 : innerHeight);
}
const schowajPolke = () => { $('polka').hidden = true; wyjrzyj(null); document.body.classList.remove('z-polka'); };
/** Półka z zabawami. Pandziczek zostaje na widoku: w pionie wygląda znad półki, w poziomie stoi obok niej. */
function polka(pokaz) {
  if (pokaz) bez.zamknij();
  if (pokaz) { $('na-polane').hidden = !S.obudzony || S.powazne || S.poznaje; budujPolke(); pisanie(false); $('polka').hidden = false; document.body.classList.add('z-polka'); } else schowajPolke(); $('zabawy').setAttribute('aria-expanded', pokaz); $('zabawy').hidden = pokaz || S.stan === 'spi'; uloz();
  if (pokaz) wyjrzyj($('polka'));
}
function pisanie(pokaz) { $('pole').placeholder = poNiem() ? 'Pisz tutaj · Schreib hier' : 'Pisz tutaj'; $('pisanie').hidden = !pokaz; $('pisz').setAttribute('aria-expanded', pokaz); uloz(); }
/** Zabawy zależą od wieku, więc półka układa się na nowo, gdy bawi się inne dziecko. */
function budujPolke() {
  const g = grupa(ust().wiek), j = ust().jezyk || 'pl', p = $('polka').querySelector('.rzeczy'), nazwa = (n, de) => [n, ...(j === 'de' && de ? [el('small', { lang: 'de', textContent: de })] : [])]; if (p.dataset.grupa === g + j) return; p.dataset.grupa = g + j;
  p.replaceChildren(...dzialyDla(g, j).map((d) => el('section', { className: 'dzial ' + d.id }, el('h2', {}, ...nazwa(d.nazwa, DZIALY_DE[d.id])), el('div', { className: d.zabawy.length < 4 ? 'rzad-zabaw duze' : 'rzad-zabaw' }, ...d.zabawy.map(([id, n, znak]) => { const b = el('button', { type: 'button' }, obrazek(znak, 'przedmiot', 'zabawa-' + id), el('span', {}, ...nazwa(n, POLKA_DE[id]))); b.dataset.zabawa = id; b.addEventListener('click', () => { glos.odblokuj(); polka(false); zapytaj({ co: 'zabawa', nazwa: id }); }); return b; })))));
  dodajRazem(p, j, nazwa => { glos.odblokuj(); polka(false); zapytaj({ co: 'zabawa', nazwa }); });
}

// Polana ma tę samą sesję i ten sam limit czasu co pozostałe zabawy.
function zamknijPolane() {
  if (!S.polana) return;
  S.polana.usun(); S.polana = null;
  if (!document.hidden) S.postac.start();
}
async function naPolane() {
  if (!S.obudzony || S.powazne || S.poznaje || S.stan !== 'czeka' || S.pol.stan.stan !== 'aktywna') return;
  const nr = nowaTura();
  polka(false);
  const wyjdz = () => {
    zamknijPolane();
    if (nr !== S.nr || !S.obudzony || S.pol.stan.stan !== 'aktywna') return;
    if (S.minuta) { S.minuta = false; zapytaj({ co: 'minuta' }); }
    else { polka(true); $('polana-start').focus({ preventScroll: true }); }
  };
  try {
    const [{ polana }, { kwestie, glosPolany }, { sprawdzOdpowiedz }] = await Promise.all([
      import('./polana/polana.js'), import('./polana/wyprawa.js'), import('./wspolne/straznik.js')
    ]);
    if (nr !== S.nr || S.pol.stan.stan !== 'aktywna' || S.stan !== 'czeka') return;
    const { wiek } = ust();
    for (const tekst of Object.values(kwestie)) {
      const o = sprawdzOdpowiedz(tekst, { wiek });
      if (!o.ok || o.tekst !== tekst) throw Error('Treść Polany');
    }
    const telefon = glosPolany({ pol: S.pol, glos, porcje, ustawUsta: usta => { S.polanaUsta = usta; } });
    S.polana = polana({ wyjdz, wiek, telefon, spokoj: spokojnie() });
    S.postac.stop();
  } catch {
    if (nr === S.nr) { wyjdz(); wstazka('Polana jeszcze się wczytuje. Spróbuj ponownie.', 4000); }
  }
}

function brzuszek() {
  glos.odblokuj(); if (navigator.vibrate) navigator.vibrate(12); if (S.wchodzi) return S.postac.stopRuch();                 // dotknięcie skraca wejście
  if ((S.stan === 'mysli' || S.stan === 'mowi') && performance.now() - S.turaOd < 600) return;      // drugi stuk w odpowiedź: klawisze już znikły, a brzuszek zjechał na ich miejsce
  if (S.stan === 'slucha') return mikrofon.gotowe(); if (S.stan === 'mysli') return przerwij();
  if (S.stan === 'mowi') { if (przerwij()) return; return S.obudzony && maMikrofon() ? sluchaj({ cicho: true }) : undefined; }
  return maMikrofon() ? sluchaj() : polka(true);
}

const rodzic = odRodzica({ S, el, glos, odegraj, nowaTura, pokazWybor, ustaw, zapytaj, zasnij, obudz, opisSnu, uloz, wstazka, pisanie, podswietl, maMikrofon, schowajPolke, czuwaj });
const dorosly = podlaczDoroslego({ S, el, mikrofon, nazwaUrzadzenia, obudz, zasnij, schowajPowazne, zamkniete: () => { if (S.poznaje && S.pol.stan.stan !== 'aktywna') zasnij(); else wejdzNowa(); }, wstazka, glos, zegar, WYDANIE, IOS, zIkonki, Sam, wyjrzyj, start: polaczSie, poprosZabawe: (nazwa) => { nowaTura(); zapytaj({ co: 'zabawa', nazwa }); } });

function obsluga() {
  // Po wyborze kafelek znika. Następny stuk w tym samym miejscu trafia już w inny przycisk.
  // Inne miejsce, klawiatura i pozostałe przyciski nadal reagują od razu.
  let ostatniKafel = null;
  const tenSamStuk = (e) => ostatniKafel && e.timeStamp - ostatniKafel.czas < 400 &&
    Math.hypot(e.clientX - ostatniKafel.x, e.clientY - ostatniKafel.y) <= 32;
  // W kolorowance pole wypełnia się już przy dotknięciu, zanim przeglądarka zgłosi kliknięcie.
  $('scena').addEventListener('pointerdown', (e) => {
    if (S.obudzony && e.pointerType === 'touch' && tenSamStuk(e) && e.target.closest('#rysunek .malowanie [data-i]')) e.stopPropagation();
  }, true);
  $('scena').addEventListener('click', (e) => {
    if (!S.obudzony || !e.detail || !(e.pointerType === 'touch' || e.sourceCapabilities?.firesTouchEvents)) return;
    if (tenSamStuk(e) && e.target.closest('#zabawy, #pisz, #rysunek button, #rysunek .malowanie, #wybor button')) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    ostatniKafel = e.target.closest('#wybor button, #polka [data-zabawa]') ?
      { x: e.clientX, y: e.clientY, czas: e.timeStamp } : null;
  }, true);
  wczytajObrazki(); for (const e of document.querySelectorAll('.obr, .przedmiot')) ozdob(e); $('szyld').firstElementChild.append(...[...'Pandziczek'].map((l) => el('span', { textContent: l })));
  for (const e of document.querySelectorAll('[data-ik]')) if (e.classList.contains('ik')) e.innerHTML = IKONY[e.dataset.ik];
  $('brzuch').addEventListener('click', brzuszek); $('obudz').addEventListener('click', () => (rodzic.pytanie() ? rodzic.popros() : obudz()));
  film.podlacz({ uloz, przerwij, opowiedz: tekst => {
    if (!S.obudzony || S.powazne || S.poznaje || $('polka').hidden) return;
    glos.odblokuj(); polka(false); return zapytaj({ tekst });
  } });
  $('polana-start').addEventListener('click', naPolane);
  $('lekcja-start').addEventListener('click', () => { glos.odblokuj(); schowajPolke(); zapytaj({ co: 'zabawa', nazwa: 'lekcja' }); });
  $('zabawy').addEventListener('click', () => { if (S.stan === 'mowi' || S.stan === 'slucha') przerwij(); if (S.stan === 'spi') return; polka(true); }); $('polka').querySelector('.schowaj').addEventListener('click', () => polka(false));
  $('pisz').addEventListener('click', () => { pisanie(true); $('pole').focus(); }); $('pisz-schowaj').addEventListener('click', () => pisanie(false));
  $('pole').addEventListener('blur', () => setTimeout(() => scrollTo(0, 0), 60));                      // iPhone po schowaniu klawiatury potrafi zostawić ekran przesunięty
  $('pisanie').addEventListener('submit', (e) => { e.preventDefault(); const t = $('pole').value.trim(); if (!t) return; $('pole').value = ''; $('pole').blur(); pisanie(false); glos.odblokuj(); if (S.odpis) return void rodzic.uslyszane(t, { pewne: true }); zapytaj({ tekst: t }, { uslyszane: t, zostawObraz: true }); });
  $('postac').addEventListener('pointerdown', (e) => {
    if (!$('polka').hidden) return polka(false); if (S.stan === 'spi') return; S.postac.patrz(e.clientX, e.clientY); const g = S.postac.glowaEkran(), b = S.postac.brzuszek(); if (S.stan !== 'czeka' || !g) return;
    const wGlowie = Math.hypot(e.clientX - g.x, e.clientY - g.y) < g.r; if (wGlowie) S.postac.gest(Math.abs(e.clientX - g.x) > g.r * .74 ? 'sluchawki' : ['chichot', 'wech', 'przechyl', 'glowka'][Math.floor(Math.random() * 4)]); else if (Math.hypot((e.clientX - b.x) / b.rx, (e.clientY - b.y) / b.ry) < 1) S.postac.gest('chichot'); else return; glos.odblokuj(); if (!spokojnie()) { glos.puk(); serduszka(e.clientX, e.clientY); }
  });
  addEventListener('resize', () => { uloz(); if (!$('polka').hidden) polka(true); else if ($('okno-dorosly').matches('.szeroka[open]')) wyjrzyj($('okno-dorosly')); }); addEventListener('contextmenu', (e) => { if (!e.target.closest?.('dialog, input')) e.preventDefault(); });
  addEventListener('pagehide', bez.schowaj);
  document.addEventListener('visibilitychange', () => {                                     // schowana aplikacja nigdy nie słucha i nie mówi
    if (document.hidden) { bez.zamknij(); if (['slucha', 'mysli', 'mowi'].includes(S.stan)) przerwij(); S.postac.stop(); S.obraz?.stop(); czuwaj(false); clearTimeout(S.ukryte); S.ukryte = setTimeout(() => S.pol.ucho?.uspij(), 30000); } else { clearTimeout(S.ukryte); if (S.bezMikrofonu) { S.bezMikrofonu = false; if (S.stan === 'czeka') ustaw('czeka'); } if (!S.gra?.otwarta && !S.droga?.otwarta && !S.polana) S.postac.start(); pilnujObrazu(); if (S.obudzony) { czuwaj(true); if (S.pol.ucho && S.pol.maSluch()) S.pol.ucho.obudz().catch(() => {}); } }
  });
  setInterval(zegar, 1000);
  addEventListener('hashchange', () => { if (!graZAdresu(location.hash)) return; wejdzNowa(); wstazka('Gra z linku otworzy się, gdy Pandziczek zaśnie.', 5000); });      // link do gry w tej samej karcie nie przerywa dziecku zabawy
}
for (const [z, f] of [['error', (e) => e.message], ['unhandledrejection', (e) => e.reason?.message || e.reason]]) addEventListener(z, (e) => { const t = String(f(e) || '').slice(0, 120); if (t && S.bledy.length < 3 && !S.bledy.includes(t)) S.bledy.push(t); });      // tylko do opinii testera

/** Szuka domowego komputera; bez niego Pandziczek bawi się tym, co ma na tablecie. */
export async function polaczSie() {
  if (WYDANIE) { const sam = new Sam({ wolnoBezPinu: WYDANIE === 'link', ucho: WYDANIE === 'lekka' ? uchoTelefonu() : null, glos: WYDANIE === 'lekka' ? wlasnyGlos() : null, rozum: WYDANIE === 'lekka' ? rozumTelefonu() : null }); if (WYDANIE === 'lekka') laczeTelefonu()?.podepnij(sam); podlacz(sam); return; }
  const s = await Dom.znajdz(); if (!s) return podlacz(new Sam()); const token = /[#&]polacz=([\w-]+)/.exec(location.hash)?.[1];
  if (token) { history.replaceState(null, '', location.pathname); try { await api('api/paruj', { zeton: token, nazwa: nazwaUrzadzenia() }); return polaczSie(); } catch { dorosly.laczenie('Ten kod już wygasł. Pokaż na komputerze nowy.'); return podlacz(new Sam()); } }
  if (s.niesparowane) { dorosly.laczenie(); return podlacz(new Sam()); }
  podlacz(new Dom(s));
}

/** Telefon potrafi odebrać stronie grafikę. Zwykle zaraz ją oddaje; gdy nie odda, zostaje ten sam Pandziczek jako obrazek. */
async function naPlakat(wariant) { S.postac?.stop(); S.postac = new Plakat($('obrazek-zapas'), $('postac'), wariant); await S.postac.wczytaj(); }
/** Pierwszy ekran (wstep.js) nie zna ustawień, więc dostaje samą nazwę stroju. */
function doWstepu() { try { S.wariant === (swieta() ? 'swiateczny' : 'zwykly') ? localStorage.removeItem('pandziczek-wstep') : localStorage.setItem('pandziczek-wstep', S.wariant); } catch { /* pamięć zablokowana */ } }
function pilnujObrazu() { setTimeout(() => { if (!document.hidden && S.postac.utracony) naPlakat(S.wariant).then(uloz); }, 4000); }

/** Kopia do zabawy bez sieci. Strona z internetu sama się odświeża: nowa wersja pobiera się w tle, a wchodzi dopiero, gdy Pandziczek śpi. */
function pilnujWersji() {
  if (!('serviceWorker' in navigator) || WYDANIE === 'link' || APK || !isSecureContext) return; const sw = navigator.serviceWorker, byla = !!sw.controller;
  sw.register('sw.js').then((r) => {
    if (!WYDANIE) return; if (byla) { const nowa = () => { const n = r.installing; if (!n) return; const stan = () => { S.wczytujeNowa = ['installing', 'installed'].includes(n.state); if (n.state === 'installed') r.active?.postMessage('dosc'); if (S.pol) opisSnu(); }; stan(); n.addEventListener('statechange', stan); }; nowa(); r.addEventListener('updatefound', nowa); }
    setTimeout(() => sw.ready.then((x) => x.active?.postMessage('dobierz')), 4000);      // filmiki i obrazki, których nowa wersja nie wzięła ze starej
    const sprawdz = () => { if (!document.hidden) r.update().catch(() => {}); };       // przeglądarka sama pyta o nową wersję, kiedy chce, czasem wcale
    if (byla) setTimeout(sprawdz, 2000); document.addEventListener('visibilitychange', sprawdz);
  }).catch(() => {});
  sw.addEventListener('message', ({ data: d }) => { const t = d?.kopia, zPlakatu = S.postac instanceof Plakat && Pandziczek.obslugiwane(); try { if (!WYDANIE || !t || (t === 'pandziczek-' + WERSJA && !zPlakatu) || sessionStorage.getItem('pandziczek-kopia') === t) return; sessionStorage.setItem('pandziczek-kopia', t); S.nowaWersja = true; wejdzNowa(); } catch { /* pamięć zablokowana */ } });      // zaraz po zmianie na serwerze przeglądarka potrafi podać stare części strony; w kopii jest już komplet
  if (WYDANIE && byla) sw.addEventListener('controllerchange', () => { S.nowaWersja = true; wejdzNowa(); });
}
function wejdzNowa() { if ((S.nowaWersja || graZAdresu(location.hash)) && !S.poznaje && (S.stan === 'spi' || S.stan === 'laduje') && !document.querySelector('dialog[open]')) location.reload(); }

async function start() {
  if (/^#gra=/.test(location.hash)) { if (graZAdresu(location.hash)) return void import('./gosc.js'); history.replaceState(null, '', location.pathname + location.search); }      // ktoś dostał grę od dziecka: tylko ta gra, bez PIN-u, profilu i zapisywania
  const znana = !!navigator.serviceWorker?.controller; if (znana) pilnujWersji();       // pierwszy raz najpierw ekran, a kopia do telefonu dopiero potem: na wolnym internecie nie zabierają sobie łącza
  const wariant = swieta() ? 'swiateczny' : 'zwykly', laczenie = polaczSie();
  try { if (!Pandziczek.obslugiwane()) throw new Error('bez WebGL2'); S.postac = new Pandziczek($('postac'), { wariant }); await S.postac.wczytaj(); $('postac').addEventListener('webglcontextlost', pilnujObrazu); } catch { await naPlakat(wariant); }
  S.wariant = wariant; await laczenie; S.pol.wlasny?.przygotuj?.(); if (S.pol.stan.wariant !== S.wariant) { S.wariant = S.pol.stan.wariant; await S.postac.wariant(S.wariant).catch(() => {}); } S.postac.spokojnie = ust().spokojnie || malyRuch(); doWstepu();
  obsluga(); S.postac.stan('spi'); S.postac.start(); opisSnu(); ustaw('spi'); S.postac.wczytajRuchy('przychodzi'); document.fonts?.ready.then(uloz); globalThis.pandziczek = S; if (S.pol.nowaWersja?.(WERSJA)) wstazka(`${PODPIS_WERSJI[0].toUpperCase()}${PODPIS_WERSJI.slice(1)}. ${NOWOSCI[0][1][0]}`, 12000); dorosly.wroc(); if (!znana) pilnujWersji(); if (S.pol.rodzaj !== 'dom') setTimeout(rozgrzej, 900);
}
start();
