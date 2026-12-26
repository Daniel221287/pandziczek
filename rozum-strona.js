// Strona dla dorosłego „AI w telefonie”: raz wczytuje plik modelu, sprawdza, jak szybko telefon myśli, i pozwala AI wypróbować, wyłączyć i usunąć.
import { wybierak, zPotwierdzeniem } from './profil.js';
import { faktyDo, uloz } from './rozum-telefon.js';

const DALEJ = ' Zabawy, słuch i gotowe odpowiedzi działają normalnie.';
const KLOPOT = {
  procesor: 'To urządzenie ma procesor, na którym AI nie ruszy.' + DALEJ, pamiec: 'To urządzenie ma za mało pamięci na AI.' + DALEJ, pada: 'AI dwa razy zamknęło aplikację, więc jest wyłączone.' + DALEJ,
  miejsce: 'Brakuje miejsca w pamięci. Zwolnij je i wskaż plik jeszcze raz.', inny: 'To nie ten plik. Wybierz ten, który pobrała przeglądarka: jego nazwa zaczyna się od „Bielik”.', niecaly: 'Ten plik nie pobrał się do końca. Pobierz go jeszcze raz.', plik: 'Nie udało się przeczytać tego pliku. Spróbuj jeszcze raz.',
  przerwane: '', silnik: 'AI nie ruszyło na tym urządzeniu.' + DALEJ, dlugo: 'To urządzenie myśli za długo.' + DALEJ, przegladarka: 'Nie udało się otworzyć przeglądarki.',
};
const sekundy = (ms) => (ms / 1000).toFixed(1).replace('.', ',') + ' s', gb = (mb) => (mb / 1024).toFixed(1).replace('.', ',') + ' GB';

/** strona(tytul, …tresc): okno dorosłego. nazwa: 'Telefon' | 'Tablet'. */
export function rozumDlaDoroslego({ S, el, strona, naPanelu, nazwa }) {
  const calosc = el('div', { className: 'profil' }), ai = () => S.pol.rozum || null, tu = () => (nazwa() === 'Tablet' ? 'tablet' : 'telefon'); let klopot = '', mysli = '', wynik = '', podlaczone = null;
  const p = (textContent, className = '') => el('p', { textContent, className }), guzik = (textContent, zrob, className = '') => { const b = el('button', { type: 'button', textContent, className, disabled: !!mysli }); b.addEventListener('click', zrob); return b; }, rzad = (...b) => el('div', { className: 'rzad' }, ...b);
  const bezRozmowy = () => S.pol.stan.stan !== 'aktywna';

  async function licz(opis, praca) { if (mysli) return; klopot = wynik = ''; mysli = opis; rysuj(); try { wynik = await praca(); } catch (e) { klopot = e.kod || 'silnik'; } mysli = ''; ai()?.odswiez(); rysuj(); }
  const sprawdz = () => licz('AI wczytuje się i liczy, jak szybko tu myśli. Za pierwszym razem trwa to dłużej, nawet kilka minut. Nie wychodź z aplikacji.', async () => {
    const w = await ai().zmierz(); await S.pol.ustaw({ ai: true }); return `AI działa. Na zdanie o wiewiórce odpowiada: „${w.tekst}” Trwało to ${sekundy(w.ms)}.`;
  });
  const zapytaj = (tekst) => licz('Myślę…', async () => {
    const { wiek } = S.pol.stan.ust, fakty = faktyDo(tekst, wiek), od = performance.now(), w = await uloz(ai(), { tekst, fakty, wiek });
    return (w ? `AI: „${w.tekst}”` : 'AI odpowiedziało tak, że zabezpieczenia tego nie przepuściły. Dziecko usłyszy wtedy gotową odpowiedź.') + ` Trwało to ${sekundy(performance.now() - od)}. ${fakty.length ? 'Odpowiedź korzysta z naszych sprawdzonych wiadomości.' : 'To odpowiedź z głowy AI, może się mylić.'}`;
  });

  function rysuj() {
    const r = ai(); if (!r) return; const d = r.dane, prze = d.przeszkoda, blad = klopot || r.blad, l = [];
    if (prze) { l.push(p(KLOPOT[prze])); if (prze === 'pada') l.push(rzad(guzik('Spróbuj jeszcze raz', () => { r.p.odNowa(); r.bledy = 0; r.odswiez(); rysuj(); }))); }
    else if (r.postep !== null) {
      const pasek = el('progress', { max: 100, value: r.postep }); pasek.setAttribute('aria-label', 'Wczytywanie AI'); l.push(el('p', { className: 'procent', textContent: opisPostepu() }), pasek, p('Zostaw aplikację otwartą, dopóki pasek nie dojdzie do końca.', 'drobny'), rzad(guzik('Przerwij', () => r.p.usun())));
    } else if (!r.jest) {
      const malo = d.wolneMB < d.potrzebaMB; if (blad) l.push(p(KLOPOT[blad], 'blad'));
      l.push(p(`Dzięki AI Pandziczek odpowie też na to, czego nie ma w gotowych odpowiedziach. AI myśli w środku urządzenia: słowa dziecka nigdzie nie są wysyłane.`), p(`Plik AI (${gb(d.plikMB)}) wczytuje się raz. Pobierz go przez Wi-Fi, a potem wskaż na liście pobranych.`),
        el('div', { className: 'kroki' }, guzik('1. Pobierz plik AI', () => { klopot = r.p.pobierz() ? '' : 'przegladarka'; r.blad = ''; rysuj(); }, 'glowny'), guzik('2. Wskaż pobrany plik', () => { klopot = r.blad = ''; r.p.wskaz(); })),
        p(`Na czas wczytywania ${tu()} potrzebuje około ${gb(d.potrzebaMB + d.plikMB)} wolnego miejsca. Teraz wolne jest ${gb(d.wolneMB)}.${malo ? ' To za mało, najpierw zwolnij miejsce.' : ''}`, malo ? 'blad' : 'drobny'));
    } else {
      if (blad) l.push(p(KLOPOT[blad], 'blad')); if (!d.ms && !mysli && !blad) l.push(p('Plik AI jest na miejscu. Pobrany plik „Bielik” możesz już usunąć z pobranych, żeby odzyskać miejsce.'));
      if (mysli) l.push(p(mysli)); else if (!bezRozmowy()) l.push(p('AI da się sprawdzić, gdy Pandziczek śpi. Zakończ zabawę i wróć tutaj.'));
      else if (!d.ms) l.push(rzad(guzik('Sprawdź AI', sprawdz, 'glowny')));
      if (wynik) { const w = p(wynik, 'slyszane'); w.setAttribute('role', 'status'); l.push(w); }
      if (d.ms) {
        const pole = el('input', { type: 'text', maxLength: 200, placeholder: 'Na przykład: czemu śnieg skrzypi?', disabled: !!mysli }); pole.setAttribute('aria-label', 'Pytanie na próbę'); const f = el('form', { className: 'kroki' }, pole, el('button', { type: 'submit', textContent: 'Zapytaj na próbę', disabled: !!mysli })); f.addEventListener('submit', (e) => { e.preventDefault(); if (pole.value.trim()) zapytaj(pole.value.trim()); });
        if (bezRozmowy()) l.push(f);
        l.push(wybierak('AI w rozmowie z dzieckiem', 'pamiec', [['tak', 'Włączone'], ['nie', 'Wyłączone']], S.pol.stan.ust.ai ? 'tak' : 'nie', (w) => S.pol.ustaw({ ai: w === 'tak' })),
          p('Każdą odpowiedź AI najpierw widzi dorosły. Pandziczek mówi ją dopiero po przytrzymaniu „powiedz”, dlatego bądź obok dziecka. AI potrafi się pomylić.', 'droga'), ...(d.ms > 12000 ? [p(`Ten ${tu()} myśli wolno, około ${sekundy(d.ms)} na jedną odpowiedź.`, 'drobny')] : []));
        if (bezRozmowy() && !mysli) l.push(guzik('Zmierz szybkość jeszcze raz', sprawdz, 'link'));
      }
      l.push(zPotwierdzeniem('Usuń AI z urządzenia', 'Na pewno usunąć?', () => { klopot = wynik = ''; S.pol.ustaw({ ai: false }); r.p.usun(); }, 'link'));
    }
    if (!prze) l.push(p('Model językowy: Bielik 1.5B v3 od SpeakLeash, licencja Apache 2.0. Według regulaminu twórców korzysta z niego osoba dorosła, dlatego to ty go włączasz i zatwierdzasz odpowiedzi. Pobiera go przeglądarka ze strony huggingface.co, a Pandziczek sprawdza, czy to dokładnie ten plik.', 'drobny'));
    calosc.replaceChildren(...l); naPanelu();
  }
  const opisPostepu = () => `Wczytuję i sprawdzam plik AI: ${ai().postep}%`;
  function podlacz() {
    const r = ai(); if (!r || podlaczone === r) return; podlaczone = r;
    r.addEventListener('zmiana', () => { klopot = ''; rysuj(); }); r.addEventListener('postep', () => { const b = calosc.querySelector('progress'); if (b) { b.value = r.postep; calosc.querySelector('.procent').textContent = opisPostepu(); } });
  }
  return {
    otworz() { podlacz(); klopot = wynik = ''; ai().odswiez(); strona(nazwa() === 'Tablet' ? 'AI w tablecie' : 'AI w telefonie', calosc); rysuj(); },
    /** Odnośnik w panelu; null, gdy to nie aplikacja na Androida. */
    panel() { const r = ai(); if (!r) return null; podlacz(); return (nazwa() === 'Tablet' ? 'AI w tablecie' : 'AI w telefonie') + (r.postep !== null ? `: ${r.postep}%` : r.jest && S.pol.stan.ust.ai ? ': włączone' : ''); },
    schowaj() { if (mysli) ai()?.przerwij(); },
    /** Do opinii testera. */
    raport() { const r = ai(); if (!r) return null; const d = r.dane; return d.przeszkoda ? { procesor: 'inny procesor', pamiec: 'za mało pamięci', pada: 'wyłączone po awariach' }[d.przeszkoda] + `, ${gb(d.pamiecMB || 0)} RAM` : !r.jest ? 'niewczytane' : `${S.pol.stan.ust.ai ? 'włączone' : 'wyłączone'}, ${d.ms ? `odpowiedź ${sekundy(d.ms)}, wątki: ${d.watki}` : 'niesprawdzone'}, ${gb(d.pamiecMB)} RAM`; },
  };
}
