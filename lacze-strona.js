// Strona dla dorosłego „Telefon rodzica”: łączy dwa telefony tym samym kodem, pokazuje, kto jest podłączony, i pozwala go odłączyć.
import { wybierak, zPotwierdzeniem } from './profil.js';

const NAJWIECEJ = 4, DLUGO_MS = 9000;
const KLOPOT = {
  'nie-ma': 'Nie mogę się połączyć z tym telefonem. Sprawdź, czy oba telefony są w tym samym Wi-Fi.', 'nie-czeka': 'Telefon rodzica jeszcze nie czeka. Dotknij na nim „Dodaj telefon dziecka” i spróbuj jeszcze raz.',
  kod: 'Połączenie przerwane, bo kody nie zostały potwierdzone na obu telefonach. Spróbuj jeszcze raz.', 'zly-adres': 'To nie wygląda na adres telefonu rodzica. Przepisz go z jego ekranu, na przykład 192.168.1.20.', sieci: 'Ten telefon nie jest teraz w żadnym Wi-Fi. Włącz Wi-Fi i spróbuj jeszcze raz.', przerwane: '',
};

/** strona(tytul, …tresc): okno dorosłego. */
export function telefonRodzica({ S, el, strona, naPanelu }) {
  const calosc = el('div', { className: 'profil' }), l = () => S.pol.lacze || null; let etap = '', klopot = '', adresy = [], probowane = new Set(), reczny = false, zegar = 0, podlaczone = null, dodaje = false, ostatni = ''; const odrzucone = new Set();
  const p = (textContent, className = '') => el('p', { textContent, className }), guzik = (textContent, zrob, className = '') => { const b = el('button', { type: 'button', textContent, className }); b.addEventListener('click', zrob); return b; }, rzad = (...b) => el('div', { className: 'rzad' }, ...b);

  function szukaj() { klopot = ''; adresy = []; probowane = new Set(); reczny = false; etap = 'szuka'; clearTimeout(zegar); zegar = setTimeout(() => { if (etap === 'szuka') { reczny = true; rysuj(); } }, DLUGO_MS); l().szukaj(true); rysuj(); }
  function koniec(co = '') { clearTimeout(zegar); if (etap) l()?.szukaj(false); etap = ''; klopot = co; rysuj(); }
  function sprobuj(a) { ostatni = a; probowane.add(a); etap = 'laczy'; if (!l().paruj(a)) { etap = 'szuka'; klopot = 'zly-adres'; reczny = true; } rysuj(); }
  function zdarzenie({ co, adres, kod }) {
    if (!etap) return;
    if (co === 'znaleziony') { if (!adresy.includes(adres)) adresy.push(adres); if (etap === 'szuka' && !probowane.has(adres) && !odrzucone.has(adres)) sprobuj(adres); return; }
    if (co === 'kod') { etap = 'kod'; klopot = ''; } else if (co === 'sparowany') { clearTimeout(zegar); l().szukaj(false); etap = ''; dodaje = false; klopot = ''; }
    else if (co === 'blad') { const nast = adresy.find((a) => !probowane.has(a) && !odrzucone.has(a)); if (etap === 'laczy' && nast) return sprobuj(nast); if (kod === 'sieci' || etap === 'kod' || etap === 'potwierdza') return koniec(kod); etap = 'szuka'; klopot = kod; reczny = true; if (kod === 'nie-czeka') probowane.clear(); }       // w domu mogą być dwa telefony rodziców, a czeka tylko jeden
    rysuj();
  }

  const zgodaAI = () => (S.pol.rozum?.gotowy || S.pol.stan.ust.ai ? [wybierak('Kto zatwierdza odpowiedzi AI?', 'pamiec', [['rodzic', 'Telefon rodzica'], ['tu', 'Dorosły obok']], S.pol.stan.ust.zgoda, (w) => { S.pol.ustaw({ zgoda: w }); rysuj(); }),
    p(S.pol.stan.ust.zgoda === 'rodzic' ? 'AI odzywa się tylko wtedy, gdy telefon rodzica jest połączony. Bez niego Pandziczek używa gotowych odpowiedzi.' : 'Odpowiedź AI pokazuje się na tym ekranie i zatwierdza ją dorosły, który siedzi obok. Dziecko nie powinno robić tego samo.', 'drobny')] : []);

  function rysuj() {
    const x = l(); if (!x) return; const r = x.rodzice, t = [];
    if (etap === 'kod') t.push(p('Czy na telefonie rodzica widać ten sam kod?'), el('p', { className: 'kod-lacza', textContent: x.kod }), p('Nie ma tam żadnego kodu albo jest inny? Dotknij „Nie”.', 'drobny'), rzad(guzik('Tak, ten sam', () => { etap = 'potwierdza'; x.zgoda(true); rysuj(); }, 'glowny'), guzik('Nie', () => { odrzucone.add(ostatni); x.zgoda(false); koniec('kod'); })));
    else if (etap === 'potwierdza') t.push(p('Czekam, aż rodzic potwierdzi kod u siebie.'), el('p', { className: 'kod-lacza', textContent: x.kod }), rzad(guzik('Przerwij', () => { x.zgoda(false); koniec(); })));
    else if (etap) {
      const pasek = el('progress', {}); pasek.setAttribute('aria-label', 'Szukam telefonu rodzica'); t.push(p(etap === 'laczy' ? 'Znaleziony! Łączę telefony.' : 'Szukam telefonu rodzica w tym Wi-Fi.'), pasek); if (klopot && KLOPOT[klopot]) t.push(p(KLOPOT[klopot], 'blad'));
      if (reczny && etap === 'szuka') { const pole = el('input', { type: 'text', inputMode: 'decimal', placeholder: 'Na przykład 192.168.1.20', autocomplete: 'off' }); pole.setAttribute('aria-label', 'Adres telefonu rodzica'); const f = el('form', { className: 'kroki' }, p('Nie widać go? Przepisz adres, który pokazuje telefon rodzica.'), pole, el('button', { type: 'submit', textContent: 'Połącz' })); f.addEventListener('submit', (e) => { e.preventDefault(); if (pole.value.trim()) sprobuj(pole.value.trim()); }); t.push(f); }
      t.push(rzad(...(klopot === 'nie-czeka' ? [guzik('Spróbuj jeszcze raz', szukaj, 'glowny')] : []), guzik('Przerwij', () => koniec())));
    } else if (!r.length || dodaje) {
      if (klopot && KLOPOT[klopot]) t.push(p(KLOPOT[klopot], 'blad'));
      t.push(p('Rodzic zobaczy u siebie, czy trwa zabawa, ile minut zostało i czego dziecko się uczy. Może też pozwolić na zabawę, zakończyć ją i napisać wiadomość, a Pandziczek ją przeczyta.'),
        el('ol', { className: 'spis-krokow' }, el('li', { textContent: 'Połącz oba telefony z tym samym Wi-Fi.' }), el('li', { textContent: 'Na telefonie rodzica otwórz „Pandziczek dla rodzica” i dotknij „Dodaj telefon dziecka”.' }), el('li', { textContent: 'Tutaj dotknij „Szukaj telefonu rodzica”.' })),
        rzad(guzik('Szukaj telefonu rodzica', szukaj, 'glowny'), ...(dodaje ? [guzik('Wróć do listy', () => { dodaje = false; klopot = ''; rysuj(); })] : [])));
      t.push(p('Telefony rozmawiają tylko ze sobą, szyfrem i bez naszego serwera. Rodzic nie widzi rozmów dziecka. Wyjątki są dwa: pytanie, na które ma odpowiedzieć AI, i wiadomość, którą dziecko samo wyśle.', 'drobny'));
    } else {
      t.push(el('ul', { className: 'telefony' }, ...r.map((y) => el('li', {}, el('i', { className: 'kropka' + (y.polaczony ? ' jest' : '') }), el('span', {}, el('b', { textContent: y.od }), el('small', { textContent: y.polaczony ? 'Połączony' : 'Teraz poza zasięgiem' })), zPotwierdzeniem('Odłącz', 'Na pewno?', () => { x.odlacz(y.id); rysuj(); })))));
      t.push(p('Telefony łączą się, gdy Pandziczek jest na ekranie. W domu przez Wi-Fi, a w innym mieście przez aplikację Tailscale na obu telefonach.', 'drobny'), ...zgodaAI()); if (r.length < NAJWIECEJ) t.push(guzik('Dodaj drugi telefon rodzica', () => { dodaje = true; klopot = ''; rysuj(); }, 'link'));
    }
    calosc.replaceChildren(...t); naPanelu();
  }
  function podlacz() { const x = l(); if (!x || podlaczone === x) return; podlaczone = x; x.addEventListener('zmiana', () => { if (!etap) rysuj(); }); x.addEventListener('parowanie', ({ detail }) => zdarzenie(detail)); }
  return {
    otworz() { podlacz(); odrzucone.clear(); dodaje = false; klopot = ''; etap = ''; strona('Telefon rodzica', calosc); rysuj(); },
    /** Odnośnik w panelu; null, gdy to nie aplikacja na Androida. */
    panel() { const x = l(); if (!x) return null; podlacz(); const r = x.rodzice; return !r.length ? 'Połącz telefon rodzica' : `Telefon rodzica: ${r.some((y) => y.polaczony) ? 'połączony' : 'poza zasięgiem'}`; },
    schowaj() { if (etap) { l()?.zgoda(false); l()?.szukaj(false); clearTimeout(zegar); etap = ''; } },
    raport() { const x = l(); return x ? (x.rodzice.length ? `${x.rodzice.length}, ${x.polaczony ? 'połączony' : 'niepołączony'}` : 'niepołączony nigdy') : null; },
  };
}
