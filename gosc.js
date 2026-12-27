// Gra z linku: ktoś dostał grę, którą wymyśliło dziecko. Dotyka linku i gra: bez PIN-u, profilu, rozmowy i instalowania. Potem widzi spokojną kartkę dla dorosłego.
// Niczego tu nie zapisujemy i nie pobieramy całego Pandziczka, tylko tę jedną grę. Przepis z adresu mógł napisać ktokolwiek, dlatego czyta go wspolne/przepis.js: wyłącznie z zamkniętej listy. Zły przepis to zwykłe wejście do aplikacji.
import { ciemno, Gra, Program, znakiGry } from './gra.js';
import { Glos } from './glos.js';
import { ozdob, wczytajTylko } from './obrazki3d.js';
import { graZAdresu, JAK_GRAC, JAK_MYSZKA, klocki, twarde, tytul } from './wspolne/przepis.js';
import { odmien } from './wspolne/tekst.js';

const zrob = (co, wl = {}, ...d) => { const e = Object.assign(document.createElement(co), wl); e.append(...d); return e; }, pasuje = (x) => matchMedia(x).matches, punkty = (n) => `${n}\u00a0${odmien(n, ['punkt', 'punkty', 'punktów'])}`;
const bezLinku = () => location.pathname + location.search, WYNIK = { wygrana: 'Wygrana!', przegrana: 'Koniec serduszek', czas: 'Koniec czasu', stop: 'Koniec gry' };

async function gosc(p) {
  const wstep = document.getElementById('wstep'), scena = document.getElementById('scena'), obietnice = document.getElementById('obietnice'), wariant = wstep?.className === 'swiateczny' ? 'swiateczny' : 'zwykly', glos = new Glos({ usta() {}, slowo() {} });
  const styl = new Promise((ok) => { const l = zrob('link', { rel: 'stylesheet', href: new URL('gosc.css', import.meta.url).href }); l.onload = l.onerror = ok; document.head.append(l); });
  const gra = new Gra({ koniec: kartka, dzwiek: { tik: (s) => glos.tik(s), punkt: (n) => glos.punkt(n), ojej: () => glos.ojej(), hura: () => glos.hura() } }), okladki = new Gra({ koniec() {} }), e = zrob('div', { id: 'gosc', className: ciemno(p) ? 'ciemno' : '' });
  const obraz = zrob('div', { className: 'scenka' }), naglowek = zrob('h1', { tabIndex: -1 }), pod = zrob('p', { className: 'pod' }), graj = zrob('button', { type: 'button', className: 'zagraj' }); let nr = 0, ukladaj = 0;

  /** Obrazek gry zajmuje całe miejsce nad panelem (w poziomie: obok), a rzeczy z gry leżą pod tytułem. */
  async function rysuj() {
    const moj = ++nr, r = obraz.getBoundingClientRect(), n = naglowek.parentElement.getBoundingClientRect(); if (!r.width) return;
    const c = await okladki.plakat(p, r.width, r.height, { wariant, okno: p.rodzaj === 'jedzie' && r.height > r.width ? 220 : Math.min(r.width, Math.max(330, r.height * .95)), nad: Math.max(0, n.bottom - r.top), ...(r.right > innerWidth - 40 ? { pod: 30 } : { bok: 30 }) }); if (moj === nr) obraz.replaceChildren(c);
  }
  function zagraj() { glos.odblokuj(); gra.graj(p, { spokoj: pasuje('(prefers-reduced-motion: reduce)'), wariant }); }

  function okladka() {
    naglowek.textContent = twarde(tytul(p).replace(/\.$/, '')); const ile = naglowek.textContent.length; naglowek.className = ile > 84 ? 'dlugi bardzo' : ile > 58 ? 'dlugi' : ''; pod.textContent = ''; graj.textContent = 'Zagraj';
    e.dataset.co = 'okladka'; e.replaceChildren(obraz, zrob('header', {}, naglowek, pod), zrob('section', { className: 'dol' },
      zrob('p', { className: 'skad', textContent: 'Tę grę wymyśliło dziecko, a\u00a0Pandziczek\u00a0AI ułożył z\u00a0niej program.' }), graj, zrob('p', { className: 'jak', textContent: `${(pasuje('(hover: hover) and (pointer: fine)') ? JAK_MYSZKA : JAK_GRAC)[p.rodzaj]} Do\u00a0wygranej ${p.cel === 1 ? 'wystarczy' : 'trzeba'} ${punkty(p.cel)}.` })));
  }
  /** Po grze: wynik, program, z którego powstała, i kilka słów dla rodzica. Bez pośpiechu, bez zachęcania do dalszego grania. */
  function kartka(wynik, pkt, sek) {
    naglowek.textContent = WYNIK[wynik] || WYNIK.stop; naglowek.className = ''; pod.textContent = wynik === 'wygrana' ? `${punkty(pkt)}, czas: ${sek} s` : `Punkty: ${pkt} z ${p.cel}`; graj.textContent = 'Jeszcze raz';
    if (e.dataset.co !== 'kartka') {
      const program = new Program(null); program.pokaz({ klocki: klocki(p), opis: 'Program tej gry' }); e.dataset.co = 'kartka';
      e.replaceChildren(obraz, zrob('header', {}, naglowek, pod), zrob('div', { className: 'pasy' },
        zrob('section', { className: 'pas jeszcze' }, graj),
        zrob('section', { className: 'pas dla-rodzica' }, zrob('img', { src: new URL(`postac/gra/${wariant}-stoi.webp`, import.meta.url).href, alt: '', className: 'panda' }), zrob('h2', { textContent: 'Pandziczek\u00a0AI, dla rodzica' }), zrob('p', { textContent: 'Bajkowa panda, z\u00a0którą dziecko liczy, czyta, rysuje, słucha bajek i\u00a0układa własne gry.' }), ...(obietnice ? [obietnice] : []), zrob('a', { href: bezLinku(), className: 'zagraj poznaj', textContent: 'Poznaj Pandziczka' })),
        zrob('section', { className: 'pas program-gry' }, zrob('h2', { textContent: 'Tak wygląda program tej gry' }), program.e, zrob('p', { textContent: 'Dziecko mówi, co ma być w\u00a0grze, a\u00a0Pandziczek układa z\u00a0tego program. Potem dziecko sprawdza, czy wszystko działa, i\u00a0mówi, co zmienić. Tak programuje się dziś z\u00a0pomocą\u00a0AI.' }))));
      const mierz = () => program.rozmiar(Math.min(560, Math.max(240, program.e.parentElement.clientWidth - 48)), 1e4); mierz(); document.fonts?.ready.then(mierz); gra.naProgram = mierz;
    }
    e.scrollTop = 0; for (const x of e.querySelectorAll('.pasy')) x.scrollTop = 0; naglowek.focus({ preventScroll: true }); rysuj();
  }

  graj.addEventListener('click', zagraj); if (obietnice) for (const x of obietnice.querySelectorAll('.przedmiot')) ozdob(x);
  await Promise.all([styl, wczytajTylko([...znakiGry(p), 'zabawa-nauka', '🛡️', '🔒']), document.fonts?.load('800 34px "Baloo 2"', 'Łap').catch(() => {})]);
  document.title = 'Gra zrobiona z Pandziczkiem'; scena.replaceChildren(e); okladka(); await rysuj(); document.body.dataset.stan = 'gosc';
  addEventListener('resize', () => { clearTimeout(ukladaj); ukladaj = setTimeout(() => { gra.naProgram?.(); rysuj(); }, 120); }); addEventListener('hashchange', () => location.reload());
  globalThis.pandziczek = { gosc: true, gra };                                        // dla prób na ekranie
}

const p = graZAdresu(location.hash);
if (p) gosc(p); else { history.replaceState(null, '', bezLinku()); import('./aplikacja.js'); }
