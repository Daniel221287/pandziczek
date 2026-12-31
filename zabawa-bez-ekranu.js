import { runda, WIECZOR } from './wspolne/zabawa-bez-ekranu.js';

const MINUTA = 60_000;
const KONIEC = 5 * MINUTA;
const limit = s => s.gra === WIECZOR[0] ? 10 * MINUTA : KONIEC;

// Podczas mówienia zwykłe odpowiedzi są schowane. STOP działa niezależnie od nich.
function stopWieczoru(klik) {
  const scena = globalThis.document?.getElementById?.('scena');
  if (!scena?.insertBefore) return;
  const stop = document.createElement('button');
  stop.type = 'button';
  stop.id = 'stop-wieczor';
  stop.textContent = 'STOP';
  stop.setAttribute('aria-label', 'STOP · zakończ zabawę');
  stop.addEventListener('click', klik);
  // Wygląd jest w styl.css. Styl wstawiony stąd zablokowałaby ochrona strony, a STOP zniknąłby pod paskiem czasu.
  scena.insertBefore(stop, document.getElementById('zegar'));
  return () => stop.remove();
}

// Jeden zegar od dotknięcia kafelka. Ani pochwała, ani powtórka nie dokłada czasu.
// Zegar ścienny obejmuje uśpienie, monotoniczny chroni przed cofnięciem daty.
export function bezEkranu({ S, zapytaj, pokazWybor, pokazTekst, sluchaj, maMikrofon, przerwij, pokazStop = stopWieczoru,
  ukryta = () => document.hidden, zajete = () => !!document.querySelector('dialog[open], #polka:not([hidden])'),
  pisze = () => !document.getElementById('pisanie').hidden,
  teraz = Date.now, uplynelo = () => performance.now() }) {
  let sesja, budzik, nasluch, pozegnanie;

  function stopDla(s) {
    return pokazStop(() => {
      if (sesja !== s || S.powazne || (s.odpowiedz && !s.zPrzycisku) || S.pol !== s.pol) return;
      zamknij();
      przerwij();
    });
  }

  function koniecPozegnania() {
    pozegnanie?.usun?.();
    pozegnanie = null;
  }

  function dobranoc() {
    const wynik = zapytaj({ co: 'zabawa', nazwa: 'bez-dobranoc' });
    if (!wynik?.then) return;
    const p = pozegnanie = {};
    p.usun = pokazStop(() => {
      if (pozegnanie !== p || S.powazne) return;
      koniecPozegnania();
      przerwij();
    });
    const posprzataj = () => { if (pozegnanie === p) koniecPozegnania(); };
    wynik.then(posprzataj, posprzataj);
  }

  const czas = s => Math.max(teraz() - s.start, uplynelo() - s.od);
  const aktywna = s => sesja === s && !ukryta() && S.obudzony && S.pol === s.pol &&
    S.pol.stan.stan === 'aktywna' && !S.minuta && !S.powazne && !S.odpis && !S.poznaje;

  function zamknij() {
    koniecPozegnania();
    clearTimeout(budzik);
    clearTimeout(nasluch);
    if (!sesja) return;
    const s = sesja;
    sesja = null;
    s.usun?.();
    if (s.klik) pokazWybor(null);
  }

  function schowaj() {
    // Po upływie czasu gra już nie ma sesji, ale może jeszcze mówić „Dobranoc”.
    const zegna = !!pozegnanie && !S.powazne;
    if (!sesja && !zegna) return;
    zamknij();
    if (zegna || S.stan !== 'czeka') przerwij();
  }

  function pilnuj(s) {
    if (sesja !== s) return;
    if (!aktywna(s) || zajete()) return zamknij();
    const ms = czas(s);
    if (ms >= limit(s)) {
      // Dotknięcie tuż przed limitem. Zostaw STOP do końca własnej odpowiedzi,
      // bez następnej rundy, pożegnania ani przerywania niezależnej rozmowy.
      if (s.odpowiedz && s.zPrzycisku && s.usun) { s.wygasla = true; return; }
      zamknij();
      // Odpowiedź z rozmowy może dotyczyć pilnej pomocy. Nigdy jej nie przerywaj.
      if (s.odpowiedz) return;
      if (s.gra === WIECZOR[0]) return dobranoc();
      const nazwa = s.gra === 'bez-dzwieki' ? 'bez-rozwiazanie' : 'bez-czas';
      zapytaj({ co: 'zabawa', nazwa });
      return;
    }
    // Nie wchodź w słowo. Po zastoju tylko aktualna runda, bez nadrabiania.
    const nr = Math.floor(ms / MINUTA);
    if (nr > s.nr && !pisze() && S.stan === 'czeka') {
      s.nr = nr;
      zapytaj({ co: 'zabawa', nazwa: s.gra + ':' + nr });
    }
    if (sesja === s) budzik = setTimeout(() => pilnuj(s), Math.min(1000, MINUTA - ms % MINUTA));
  }

  function tura(dane, sluch) {
    koniecPozegnania();
    clearTimeout(nasluch);
    const krok = dane?.co === 'zabawa' && runda(dane.nazwa);
    if (krok && dane.nazwa === krok.gra) {
      zamknij();
      const s = sesja = { ...krok, start: teraz(), od: uplynelo(), pol: S.pol };
      s.usun = stopDla(s);
      if (maMikrofon() && S.pol.stan.ust.sluchaDalej) dane.nazwa = krok.gra + ':0';
      pilnuj(s);
      return;
    }
    if (!sesja) return;
    const s = sesja;
    if (aktywna(s) && czas(s) < limit(s)) {
      if (sluch) return;
      // Usuń własne przyciski przed odpowiedzią. Kolejne mogą należeć do bajki lub ważnego pytania.
      if (s.klik) {
        s.klik = null;
        pokazWybor(null);
      }
      if (krok && dane.nazwa === s.gra + ':' + s.nr) return;
      if (s.zPrzycisku && dane?.co === 'zabawa' &&
          (dane.nazwa === s.karta + '0' || dane.nazwa === s.karta + '1')) {
        s.odpowiedz = true;
        s.karta = null;
        return;
      }
      if (dane?.tekst) {
        s.zPrzycisku = false;
        // Słowa idą w całości zwykłą drogą Sam/Dom. Niczego nie klasyfikujemy tutaj.
        dane.nazwa = s.gra + ':' + s.nr;
        s.odpowiedz = true;
        // Osobna odpowiedź może dotyczyć ważnej sprawy. Nigdy jej nie przerywamy.
        s.usun?.();
        s.usun = null;
        return;
      }
    }
    zamknij();
  }

  function poTurze(odp) {
    const s = sesja;
    if (!odp?.bezEkranu || odp.powazne || odp.bezEkranu === 'koniec' || !s || s.wygasla || !aktywna(s) || zajete()) {
      zamknij();
      return !!odp?.bezEkranu;
    }
    s.odpowiedz = false;
    s.zPrzycisku = false;
    if (!s.usun) s.usun = stopDla(s);
    if (czas(s) >= limit(s)) { clearTimeout(budzik); pilnuj(s); return true; }
    pokazTekst(odp.tekst);
    const zadanie = odp.bezEkranu === 'zadanie' && !odp.odpoczynek;
    const dalej = odp.bezEkranu === 'proba' && !odp.odpoczynek && runda(s.gra + ':' + (s.nr + 1));
    const opcje = ['Powtórz', 'Koniec'];
    if (zadanie) opcje.unshift('Gotowe');
    else if (dalej) opcje.unshift('Dalej');
    const klik = i => {
      if (sesja !== s || !aktywna(s)) return;
      if (s.klik !== klik || zajete() || czas(s) >= limit(s)) return;
      if (!Number.isInteger(i) || i < 0 || i >= opcje.length || pisze() || S.stan !== 'czeka') return;
      const akcja = opcje[i];
      if (akcja === 'Koniec') return zapytaj({ co: 'zabawa', nazwa: 'bez-koniec' });
      if (akcja === 'Dalej') {
        s.nr = dalej.nr;
        return zapytaj({ co: 'zabawa', nazwa: s.gra + ':' + s.nr });
      }
      s.zPrzycisku = true;
      s.karta = 'bez-karta:' + s.gra + ':' + s.nr + ':';
      zapytaj({ co: 'zabawa', nazwa: s.karta + (akcja === 'Gotowe' ? '0' : '1') });
    };
    s.klik = klik;
    pokazWybor(opcje, klik);
    // Jedno okno słuchania po poleceniu. Tak samo jak w rozmowie potrzebne są
    // obie zgody rodzica. Bez zgody pozostaje zwykły brzuszek lub odpowiedź dotykiem.
    const nr = S.nr;
    if (zadanie && maMikrofon() && S.pol.stan.ust.sluchaDalej) {
      nasluch = setTimeout(() => {
        if (aktywna(s) && !zajete() && !pisze() && S.nr === nr && S.stan === 'czeka' && czas(s) < limit(s) &&
          maMikrofon() && S.pol.stan.ust.sluchaDalej) sluchaj({ cicho: true });
      }, s.gra === 'bez-porzadki' ? 15_000 : 4000);
    }
    return true;
  }

  return { tura, poTurze, zamknij, schowaj };
}
