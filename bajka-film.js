// Pandziczek nadal opowiada przez aplikacja.js. Tu zmieniają się wyłącznie kadry i układ.
import { KINO, WIECZOR, CODZIENNE, PORY_ROKU, NOC, scena, ujecie } from './tresci/bajki-film.js';
import { ozdob } from './obrazki3d.js';

const $ = id => document.getElementById(id);
let ekran, aktualny, przelicz;
let noc, wybranoNoc = false, trwaNoc = false;
const bezRuchu = () => ekran.classList.contains('spokojnie') || matchMedia('(prefers-reduced-motion: reduce)').matches;

export function podlacz({ opowiedz, uloz, przerwij }) {
  przelicz = uloz;
  ekran = document.createElement('div');
  ekran.id = 'film-bajki';
  ekran.setAttribute('aria-hidden', 'true');
  ekran.hidden = true;
  $('obrazek-zapas').after(ekran);

  noc = document.createElement('div');
  noc.id = 'noc-bajki';
  noc.hidden = true;
  for (const [co, nazwa] of Object.entries(NOC)) {
    const przycisk = document.createElement('button');
    przycisk.type = 'button';
    przycisk.dataset.noc = co;
    przycisk.textContent = nazwa;
    przycisk.addEventListener('click', () => {
      rozjasnij();
      if (co === 'stop') przerwij();
    });
    noc.append(przycisk);
  }
  ekran.after(noc);
  document.addEventListener('visibilitychange', () => { if (document.hidden) rozjasnij(); });

  const lista = document.createElement('div');
  lista.id = 'kino-bajek';
  // Dwa rzędy przesuwane palcem: okładki z naszych obrazków, a pod nimi krótkie opowieści na co dzień.
  for (const [rzad, bajki] of [['okladki', KINO], ['codzienne', { ...WIECZOR, ...CODZIENNE, ...PORY_ROKU }]]) {
    const pas = document.createElement('div');
    pas.className = rzad;
    for (const [id, b] of Object.entries(bajki)) {
      const przycisk = document.createElement('button');
      przycisk.type = 'button';
      przycisk.dataset.bajka = id;
      let znak;
      if (bajki === KINO) {
        znak = new Image(300, 200);
        znak.loading = 'lazy';
        znak.alt = '';
        znak.src = 'obrazy/okladki/' + id + '.webp';
      } else {
        znak = document.createElement('span');
        znak.textContent = b.znak;
        znak.setAttribute('aria-hidden', 'true');
        ozdob(znak);
      }
      const nazwa = document.createElement('b');
      nazwa.textContent = b.nazwa;
      przycisk.append(znak, nazwa);
      przycisk.addEventListener('click', () => {
        // Rozpoczęcie tury najpierw zamyka poprzednią bajkę.
        if (opowiedz(b.prosba)) wybranoNoc = id === 'latarenka';
      });
      pas.append(przycisk);
    }
    lista.append(pas);
  }
  $('na-polane').append(lista);
}

function rozjasnij() {
  wybranoNoc = trwaNoc = false;
  if (!noc || noc.hidden) return;
  noc.hidden = true;
  document.body.classList.remove('z-noca');
}

export function zamknij() {
  rozjasnij();
  if (!aktualny) return;
  aktualny = null;
  ekran.replaceChildren();
  ekran.hidden = true;
  document.body.classList.remove('z-filmem');
}

async function kadr(klucz) {
  const b = aktualny;
  if (b.ujecie === klucz) return;
  b.ujecie = klucz;
  const img = new Image();
  img.alt = '';
  img.src = 'obrazy/bajki/' + klucz + '.webp';
  b.obraz = img;
  try { await img.decode(); } catch {
    // Po pierwszym wejściu bez sieci zostaje zwykły dymek z obrazkiem i wyborem.
    if (b === aktualny && b.obraz === img) { zamknij(); przelicz(); }
    return;
  }
  if (b !== aktualny || b.obraz !== img) return;
  ekran.dataset.ujecie = klucz;
  const stary = ekran.lastElementChild;
  if (stary && !bezRuchu()) {
    ekran.replaceChildren(stary, img);
    setTimeout(() => stary.remove(), 650);
  } else ekran.replaceChildren(img);
  ekran.hidden = false;
  document.body.classList.add('z-filmem');
  przelicz();
}

export function pokaz(o, spokojnie) {
  const przyciemnij = wybranoNoc && o?.zrodlo === 'bajka:latarenka' && !o.powazne && !o.telefon;
  rozjasnij();
  if (przyciemnij) {
    zamknij();
    trwaNoc = true;
    return;
  }
  const b = scena(o);
  if (!b) return zamknij();
  if (aktualny?.klucz === b.klucz) return;
  const nowa = aktualny?.id !== b.id;
  aktualny = b;
  ekran.classList.toggle('spokojnie', spokojnie);
  zdanie(o.porcje?.[0]?.t || o.tekst);
  // Przy pierwszym wyborze instalacja aplikacji może być jeszcze w toku.
  const tryb = document.documentElement.dataset;
  if (nowa && !tryb.apk && tryb.wydanie !== 'link' && navigator.onLine !== false) {
    navigator.serviceWorker?.ready.then(r => r.active?.postMessage({ bajka: b.id })).catch(() => {});
  }
}

export function zdanie(t, maDzwiek) {
  // Przy braku głosu zostaw tekst. Po rozjaśnieniu kolejne zdanie już go nie zgasi.
  if (trwaNoc) {
    if (!maDzwiek) return rozjasnij();
    noc.hidden = false;
    document.body.classList.add('z-noca');
  }
  if (aktualny) kadr(bezRuchu() ? aktualny.klucz : ujecie(aktualny.klucz, t));
}

// Stałe pole obrazu, także kiedy na końcu wypowiedzi dochodzą dwa duże klawisze.
// Zostają oryginalne przyciski, napisy, dotyk brzuszka i ta sama postać.
export function uklad({ P, w, h, poziom, pasek, pisze, px, dopasujTekst, dopasujWybor }) {
  if (!aktualny || ekran.hidden || pisze) return false;
  const wybor = $('wybor'), d = $('dymek');
  const nisko = poziom && h < 480;
  const bok = poziom ? Math.round(w * (nisko ? .45 : .36)) : 0;
  const margines = Math.max(8, Math.round(Math.min(w, h) * .018));
  const szer = w - bok - 2 * margines, x = bok + margines;
  const dol = Math.max(13, parseFloat(getComputedStyle($('zegar')).top));
  const rezerwa = poziom ? Math.min(h * .21, 136) : Math.min(h * .19, 144);
  px('--ww', szer); px('--wx', x); px('--wd', dol);
  px('--dx', nisko ? margines : x); px('--dw', nisko ? bok - margines : szer);
  if (!wybor.hidden) dopasujWybor(szer, rezerwa);
  // Paski rodzica i zegara nie mogą zasłaniać bohatera. Na leżącym telefonie
  // słowa trafiają nad głowę narratora, więc krab mieści się razem ze skrzynią.
  const tekst = Math.round(nisko ? h * .28 : Math.max(84, h * .145));
  px('--dh', tekst);
  const podpis = tekst + dopasujTekst(tekst);
  px('--dh', podpis);
  const miejsce = h - pasek - dol - rezerwa - 2 * margines;
  const wys = Math.round(Math.min(szer / 1.5, poziom ? miejsce - (nisko ? 0 : podpis) : h * .34));
  const szerokosc = Math.round(wys * 1.5);
  px('--film-x', x + (szer - szerokosc) / 2); px('--film-y', pasek);
  px('--film-w', szerokosc); px('--film-h', wys);
  px('--dy', pasek + (nisko ? 0 : wys + margines * .65) + Math.max(0, (podpis - d.offsetHeight) / 2));
  const od = pasek + (nisko ? podpis + 12 : poziom ? 0 : wys + podpis + margines + 7);
  P.uklad({ gora: od, dol: 0, lewo: 0, prawo: poziom ? w - bok : 0 });
  const brzuch = P.brzuszek();
  if (brzuch) {
    const rozmiar = poziom ? Math.min(bok * .26, Math.max(54, brzuch.rx)) : Math.min(78, w * .17);
    px('--bs', rozmiar);
    px('--bx', poziom ? brzuch.x : w - rozmiar / 2 - margines * 2);
    px('--by', poziom ? Math.min(brzuch.y, h - dol - rozmiar / 2) : (od + h - dol - rezerwa) / 2);
  }
  return true;
}
