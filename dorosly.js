// Wejście dla dorosłego na ekranie dziecka: PIN, czas zabawy, zgoda na odpowiedź i łączenie z komputerem.
import { postepy, tydzien, ileZadan } from './postepy.js';
import { program } from './nauka.js';
import { pogadajcie } from './pogadajcie.js';
import { kartki } from './kartki.js';
import { sprawdzPandziczka } from './sprawdz.js';
import { obrazek, ozdob } from './obrazki3d.js';
import { bambus } from './bambus.js';
import { lat } from './wspolne/dzieci.js';
import { twarde, tytul } from './wspolne/przepis.js';
import { api } from './polaczenie.js';
import { formularz, listaDni, wybierak, nazwaDziecka } from './profil.js';
import { opisDrobiazgu } from './wspolne/kolega.js';
import { opinia, urzadzenie } from './opinia.js';
import { jakDodacGlos } from './glos.js';
import { listaZrodel } from './zrodla.js';
import { sluchDlaDoroslego } from './ucho-strona.js';
import { rozumDlaDoroslego } from './rozum-strona.js';
import { telefonRodzica } from './lacze-strona.js';
import { maWidzet, stronaWidzetu } from './widzet.js';
import { NOWOSCI, PODPIS_WERSJI } from './wersja.js';

const $ = (id) => document.getElementById(id);
export const pinSlaby = (p) => !/^\d{4,8}$/.test(p) || /^(\d)\1+$/.test(p) || '01234567890'.includes(p) || '09876543210'.includes(p);
const KOMUNIKAT = {
  'pin-zly': (d) => `To nie ten PIN. ${d.zostalo ? `Zostało prób: ${d.zostalo}.` : ''}`, 'pin-czekaj': (d) => `Za dużo pomyłek. Spróbuj za ${d.czekajS > 90 ? Math.ceil(d.czekajS / 60) + ' min' : (d.czekajS || 60) + ' s'}.`,
  'limit-dzienny': () => 'Dzisiejszy limit zabawy już się skończył. Możesz go zmienić w ustawieniach.', 'niesparowane': () => 'To urządzenie nie jest już połączone z komputerem.', 'zly-kod': () => 'Ten kod nie pasuje albo już wygasł. Pokaż na komputerze nowy.', 'za-szybko': () => 'Za dużo prób naraz. Odczekaj minutę.',
  'pierwszy-pin-na-komputerze': () => 'Pierwszy PIN ustaw na komputerze, w panelu rodzica.', 'brak-pinu': () => 'To urządzenie nie potrafi bezpiecznie zapisać PIN-u.',
  'za-duzo-dzieci': () => 'Zmieści się najwyżej ośmioro dzieci. Usuń profil, którego już nie potrzebujecie.', 'zle-imie': () => 'Wpisz samo imię, bez cyfr i znaków.', 'nie-ma-dziecka': () => 'Tego profilu już nie ma.',
};
const opisz = (e) => KOMUNIKAT[e.kod]?.(e.dane || {}) || (e.kod ? `Nie udało się (${e.kod}).` : 'Brak połączenia z domowym komputerem.');

/** Znak z innego dnia ma przy sobie datę i inną radę: tamta chwila już minęła. */
const oZnaku = (w) => { if (!w) return ''; const d = w.kiedy && new Date(w.kiedy); return !d || d.toDateString() === new Date().toDateString() ? w.tekst : `${d.toLocaleDateString('pl-PL', { day: 'numeric', month: 'long' })}: ${w.tekst.replace(/^O /, 'o ').replace(/Podejdź teraz do dziecka i spokojnie zapytaj, co się dzieje\./, 'Zapytaj dziecko spokojnie, co się wtedy działo i jak jest teraz.')}`; };
export function podlaczDoroslego({ S, el, mikrofon, nazwaUrzadzenia, obudz, zasnij, schowajPowazne, zamkniete, wstazka, glos, zegar, WYDANIE, IOS, zIkonki, Sam, start, poprosZabawe, wyjrzyj }) {
  const okno = $('okno-dorosly'), zgoda = $('okno-zgody'), lacz = $('okno-laczenia'); let pin = '', nowy = null, zaproszenie = null, minuty = null, wyjscie = null;

  const WIDOKI = ['dor-pin', 'dor-panel', 'dor-dziecko'], widok = (x) => { for (const w of WIDOKI) $(w).hidden = w !== x; okno.classList.toggle('szeroka', x !== 'dor-pin'); okno.scrollTop = 0; if (okno.open) wyjrzyj(x === 'dor-pin' ? null : okno); };

  // ---- PIN
  const kropki = () => $('pin-kropki').replaceChildren(...(nowy?.krok === 'bramka' ? [el('b', { textContent: pin || '?' })] : Array.from({ length: Math.max(4, pin.length) }, (_, i) => el('i', { className: i < pin.length ? 'jest' : '' }))));
  const krok = (tytul, opis) => { $('dor-tytul').textContent = tytul; $('pin-opis').textContent = opis; $('pin-opis').hidden = !opis; pin = ''; kropki(); };
  const link = (opis, zrob) => { const b = el('button', { type: 'button', className: 'link', textContent: opis }); b.addEventListener('click', zrob); return b; }, opcje = (...p) => $('pin-opcje').replaceChildren(...p.filter(Boolean));
  /** Bez domowego komputera nie ma skąd odzyskać PIN-u. Można zacząć od nowa, ale małe rączki nie zrobią tego przypadkiem. */
  const bramka = () => { const a = 12 + Math.floor(Math.random() * 8), b = 6 + Math.floor(Math.random() * 4); nowy = { krok: 'bramka', wynik: a * b }; krok('Zacznij od nowa', `Znikną PIN, profile i ważne dni. Żeby to potwierdzić, wpisz wynik: ${a} × ${b}.`); opcje(link('Wróć', pokazPin)); };
  const odNowa = (d) => { S.pol.wyczysc(d); S.gry = []; zamknij(); zasnij(); wstazka('Wszystko wyczyszczone. Zaczynamy od nowa.', 5000); };
  function pokazPin() {
    widok('dor-pin'); $('pin-blad').textContent = ''; nowy = null; const ma = S.pol.stan.maPin, sam = S.pol.rodzaj === 'sam', tutaj = sam && !S.pol.zapas && !S.pol.stan.znaDom;
    $('pin-klawisze').hidden = $('pin-kropki').hidden = !ma && !sam; opcje(tutaj && ma && link('Nie pamiętam PIN-u', bramka), tutaj && !ma && S.pol.wolnoBezPinu && link('Na razie bez PIN-u', () => { S.pol.pominPin(); poWejsciu(); }));
    if (ma) krok('PIN rodzica', ''); else if (sam) { nowy = { krok: 1 }; krok('Ustaw PIN rodzica', 'Od 4 do 8 cyfr. Tylko z nim można zacząć zabawę i zmienić ustawienia.' + (WYDANIE === 'lekka' && IOS && !zIkonki() ? ' Najpierw dodaj ikonkę (Udostępnij ➜ Do ekranu początkowego), bo może mieć osobną pamięć.' : '')); } else { krok('Najpierw PIN na komputerze', 'Otwórz panel rodzica na domowym komputerze i ustaw tam PIN. Potem wróć tutaj.'); }
  }
  async function zatwierdz() {
    const p = pin; $('pin-blad').textContent = '';
    if (nowy) {
      if (!p) return;                                                     // drugi stuk w OK, zanim ktoś cokolwiek wpisał
      if (nowy.krok === 'bramka') { if (Number(p) === nowy.wynik) return odNowa({ zostawCzas: true }); bramka(); $('pin-blad').textContent = 'To nie ten wynik.'; return; }
      if (nowy.krok === 1) { if (pinSlaby(p)) { pin = ''; kropki(); $('pin-blad').textContent = 'Ten PIN łatwo zgadnąć. Wybierz inny, od 4 do 8 cyfr.'; return; } nowy = { krok: 2, p }; return krok('Powtórz PIN', ''); }
      if (p !== nowy.p) { nowy = { krok: 1 }; krok('Ustaw PIN rodzica', 'Od 4 do 8 cyfr.'); $('pin-blad').textContent = 'PIN-y się różnią. Zacznijmy od nowa.'; return; }
      try { await S.pol.nowyPin(p); await S.pol.wejdz(p); return poWejsciu(); } catch (e) { $('pin-blad').textContent = opisz(e); return; }
    }
    if (p.length < 4) return void ($('pin-blad').textContent = 'PIN ma co najmniej 4 cyfry.');
    try { await S.pol.wejdz(p); if (S.pol.rodzaj === 'dom') Sam.tenSamPin(p); poWejsciu(); } catch (e) { pin = ''; kropki(); $('pin-blad').textContent = opisz(e); }
  }
  function cyfra(c) { $('pin-blad').textContent = ''; if (c === '⌫') pin = pin.slice(0, -1); else if (pin.length < 8) pin += c; kropki(); }
  $('pin-klawisze').append(...[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, 'OK'].map((c) => { const b = el('button', { type: 'button', textContent: c, className: c === 'OK' ? 'ok' : '' }); if (c === '⌫') b.setAttribute('aria-label', 'Usuń ostatnią cyfrę'); b.addEventListener('click', () => (c === 'OK' ? zatwierdz() : cyfra(String(c)))); return b; }));
  okno.addEventListener('keydown', (e) => { if ($('dor-pin').hidden) return; if (/^\d$/.test(e.key)) cyfra(e.key); else if (e.key === 'Backspace') cyfra('⌫'); else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') { e.preventDefault(); zatwierdz(); } });

  // ---- profile dzieci
  const dzieci = () => S.pol.profile?.lista || [], kto = () => dzieci().find((d) => d.id === S.pol.profile.ktory) || null, zRodzica = () => S.pol.rodzaj === 'dom';
  /** Po PIN-ie: pierwszy raz od razu pytamy o dziecko, potem wystarczy szybki panel. */
  const poWejsciu = () => (dzieci().length || S.pol.zapas || S.pol.stan.znaDom ? panel() : profil());
  /** Każda podstrona panelu zaczyna się od „Wróć” w tym samym miejscu. */
  const powrot = (f) => { const b = el('button', { type: 'button', textContent: 'Wróć' }); b.addEventListener('click', f); return el('div', { className: 'rzad powrot' }, b); };
  function profil(d = null) {
    const pierwszy = !dzieci().length; widok('dor-dziecko');
    $('dor-dziecko').replaceChildren(...(pierwszy ? [] : [powrot(panel)]), el('h2', { textContent: d ? 'Profil dziecka' : pierwszy ? 'Z kim będę się bawić?' : 'Nowe dziecko' }), formularz({ dziecko: d, dom: zRodzica(), krotko: pierwszy, opisz,
      zapisz: async (dane) => { await (d ? S.pol.dziecko('zmien', { id: d.id, dziecko: dane }) : S.pol.dziecko('dodaj', { dziecko: dane })); panel(); }, usun: d ? async () => { await S.pol.dziecko('usun', { id: d.id }); poWejsciu(); } : null }));
  }
  function wazneDni() {
    const d = kto(); if (!d) return panel(); widok('dor-dziecko');
    $('dor-dziecko').replaceChildren(powrot(panel), el('h2', { textContent: d.imie ? `Ważne dni: ${d.imie}` : 'Ważne dni' }), listaDni({ dziecko: d, opisz, opisDrobiazgu, plik: zRodzica() ? 'api/rodzic/kalendarz?id=' + d.id : null, usun: async (wpis, co = 'usun-date') => { await S.pol.dziecko(co, { id: d.id, wpis }); wazneDni(); } }));
  }
  $('dor-dodaj').addEventListener('click', () => profil()); $('dor-zmien').addEventListener('click', () => profil(kto())); $('dor-dni').addEventListener('click', wazneDni);
  const strona = (tytul, ...tresc) => { widok('dor-dziecko'); const wroc = powrot(() => { glos.stop(); sluch.schowaj(); ai.schowaj(); tel.schowaj(); wyjscie?.abort(); panel(); }); $('dor-dziecko').replaceChildren(wroc, el('h2', { textContent: tytul }), ...tresc); wroc.firstChild.focus({ preventScroll: true }); };
  /** Temat wybrany przez dorosłego: w trakcie zabawy od razu zadanie, a śpiący Pandziczek zacznie od niego po obudzeniu. */
  function cwicz(id, zabawa = '') { const nazwa = `${zabawa}temat:${id}`; if (S.pol.stan.stan === 'aktywna' && S.obudzony) { glos.odblokuj(); zamknij(); return poprosZabawe(nazwa); } S.naStart = nazwa; if (S.pol.stan.stan === 'aktywna') { glos.odblokuj(); zamknij(); return obudz(); } panel(); $('dor-start').click(); }
  const naGore = () => { okno.scrollTop = 0; }, naKartke = () => `ikony/umowa-${S.pol.stan.wariant === 'swiateczny' ? 'swiateczny' : 'zwykly'}.webp`;
  $('dor-postepy').addEventListener('click', () => { const d = kto(); if (d) strona(d.imie ? `Czego uczy się ${d.imie}` : 'Czego uczy się dziecko', program({ dziecko: d, zapisz: (plan) => S.pol.dziecko('zmien', { id: d.id, dziecko: { plan } }), cwicz, naGore, obraz: naKartke(), pod: [el('h3', { className: 'naglowek', textContent: 'Trudność w zabawach' }), postepy({ dziecko: d, minuty: S.pol.minutyDzis?.() ?? null })] })); });
  $('dor-gra').addEventListener('click', () => import('./wyslij-gre.js').then(({ wyslijGre }) => strona('Wyślij grę', wyslijGre({ gry: S.gry, wydanie: WYDANIE }))).catch(() => { $('dor-info').textContent = 'Nie udało się otworzyć tej strony. Sprawdź internet i spróbuj jeszcze raz.'; }));
  $('dor-pogadaj').addEventListener('click', () => strona('Pogadajcie', pogadajcie({ wiek: S.pol.stan.ust.wiek, cwicz: S.pol.zapas ? null : cwicz, naGore, obraz: naKartke() })));
  $('dor-kartki').addEventListener('click', () => { const d = kto(); strona('Kartki do druku', kartki({ dziecko: d || { wiek: S.pol.stan.ust.wiek }, naGore, obraz: naKartke() })); });
  $('dor-sprawdz').addEventListener('click', () => { wyjscie?.abort(); wyjscie = new AbortController(); strona('Sprawdź Pandziczka', sprawdzPandziczka({ S, wyjscie: wyjscie.signal })); });
  $('dor-zrodla').addEventListener('click', () => strona('Skąd Pandziczek to wie', listaZrodel()));
  $('dor-wersja').addEventListener('click', () => strona('Co nowego', ...NOWOSCI.flatMap(([w, l], i) => [el('h3', { textContent: `Wersja ${w}${i ? '' : ', masz ją teraz'}` }), el('ul', { className: 'nowosci' }, ...l.map((x) => el('li', { textContent: x })))]), el('p', { textContent: 'PIN, profile i ustawienia zostają po każdej nowej wersji. Żeby zacząć od zera, wybierz w panelu „Wyczyść dane”.' }), ...(WYDANIE === 'lekka' && !document.documentElement.dataset.apk ? [el('p', { textContent: 'Obraz się zacina albo coś wygląda na starą wersję? Ten przycisk wyrzuca z telefonu starą kopię i pobiera najnowszą.' }), el('button', { type: 'button', textContent: 'Wczytaj Pandziczka od nowa', onclick: () => location.assign('rodzic-odswiez.html') })] : [])));
  const sluch = sluchDlaDoroslego({ S, el, mikrofon, glos, strona, nazwa: nazwaUrzadzenia, naPanelu: () => { if (okno.open && !$('dor-panel').hidden) oSluchu(); } }); for (const b of ['dor-ucho', 'dor-sluch']) $(b).addEventListener('click', () => sluch.otworz());
  const ai = rozumDlaDoroslego({ S, el, strona, nazwa: nazwaUrzadzenia, naPanelu: () => { if (okno.open && !$('dor-panel').hidden) oAI(); } }), oAI = () => { const t = ai.panel(); $('dor-ai').hidden = !t; $('dor-ai').textContent = t || ''; }; $('dor-ai').addEventListener('click', () => ai.otworz());
  const tel = telefonRodzica({ S, el, strona, naPanelu: () => { if (okno.open && !$('dor-panel').hidden) oTelefonie(); } }), oTelefonie = () => { const t = tel.panel(); $('dor-rodzic').hidden = !t; $('dor-rodzic').textContent = t || ''; }; $('dor-rodzic').addEventListener('click', () => tel.otworz());
  $('dor-widzet').hidden = !maWidzet(); $('dor-widzet').addEventListener('click', () => stronaWidzetu({ S, el, strona }));

  // ---- głos urządzenia i opinia testera
  $('dor-glos').addEventListener('click', () => {
    const jest = glos.opis().pl, { droga, inaczej } = jakDodacGlos({ ua: navigator.userAgent, jezyk: navigator.language, dotyk: navigator.maxTouchPoints }), akapit = (textContent) => el('p', { textContent }), powiedz = el('button', { type: 'button', className: 'glowny', textContent: 'Powiedz coś' });
    powiedz.addEventListener('click', () => { glos.odblokuj(); const t = 'Dzień dobry! Tu Pandziczek. Czy dobrze mnie słychać?', moj = S.pol.wlasny?.dziala; (moj ? S.pol.glos({ t }) : Promise.resolve(null)).then((d) => glos.powiedz(t, d, { ton: S.pol.stan.ust.ton })); });
    const w = S.pol.wlasny, ile = w?.postep ?? 1, reszta = el('button', { type: 'button', textContent: 'Pobierz resztę teraz', onclick: () => { w.przygotuj({ calosc: true }); reszta.disabled = true; } });
    strona('Głos Pandziczka', ...(w?.dziala && w.opis ? [akapit('Pandziczek mówi własnym głosem, zrobionym komputerowo. To gotowe nagrania zapisane w tym urządzeniu, więc działają bez internetu.'), ...(ile < 1 ? [akapit(`Pobrane: ${Math.floor(ile * 100)}% z ${w.mb} MB. Reszta dochodzi sama, a tymczasem część zdań mówi głos urządzenia.`)] : []), el('div', { className: 'rzad' }, powiedz, ...(ile < 1 && navigator.connection?.saveData ? [reszta] : [])), akapit('Nie słychać? Podgłośnij i wyłącz tryb cichy. iPhone ma go z boku albo w Centrum sterowania.')]
      : w?.dziala ? [akapit('Pandziczek mówi własnym głosem, zrobionym komputerowo. Tworzy go ten telefon, bez internetu.'), el('div', { className: 'rzad' }, powiedz), akapit('Nie słychać? Podgłośnij i sprawdź, czy telefon nie jest wyciszony.')] : jest ? [akapit(`Pandziczek mówi głosem z tego urządzenia: ${jest}.`), el('div', { className: 'rzad' }, powiedz), akapit('Nie słychać? Podgłośnij i wyłącz tryb cichy. iPhone ma go z boku albo w Centrum sterowania.')]
      : [akapit('Na tym urządzeniu nie ma polskiego głosu, więc Pandziczek pokazuje same napisy.'), akapit('Polski głos dodasz za darmo w ustawieniach:'), el('p', { className: 'droga', textContent: droga }), akapit(inaczej + ' Potem otwórz Pandziczka jeszcze raz.')]));
  });
  let model = '';
  const oUrzadzeniu = () => {
    const p = S.postac.plynnosc?.(), g = glos.opis(), dom = S.pol.rodzaj === 'dom', ulamek = (n) => String(Math.round(n * 100) / 100).replace('.', ',');
    return { urzadzenie: urzadzenie(navigator.userAgent, { dotyk: navigator.maxTouchPoints, model }), ekran: `${innerWidth}×${innerHeight}, gęstość ${ulamek(devicePixelRatio || 1)}`, ikonka: zIkonki(), postac: !p ? 'obrazek, bez 3D' : p.klatek ? `3D, ${p.klatek} klatek na sekundę, ostrość ${p.ostrosc}%` : '3D, płynność jeszcze niezmierzona',
      glos: (dom && S.pol.stan.mozliwosci.glos === 'dziala' ? 'z domowego komputera' : S.pol.wlasny?.dziala ? S.pol.wlasny.opisz() : g.pl || 'brak polskiego głosu') + (g.nieme ? `, nie ruszył: ${g.nieme}` : ''), jezyk: kto()?.jezyk, minuty: S.pol.minutyDzis?.(), zabawy: S.zabawy, bezOdp: S.bezOdp, bledy: S.bledy, imiona: dzieci().flatMap((d) => [d.imie, d.wolacz]), ai: dom ? null : ai.raport(), sluch: dom ? null : sluch.raport() };
  };
  $('dor-opinia').addEventListener('click', async () => { try { model ||= (await navigator.userAgentData?.getHighEntropyValues?.(['model']))?.model || ''; } catch { /* przeglądarka nie podaje */ } strona('Jak poszło?', opinia({ dane: oUrzadzeniu, wiek: kto()?.wiek, jezyk: kto()?.jezyk, sluchal: !!sluch.raport()?.ile })); });
  $('dor-zmien-pin').addEventListener('click', () => { widok('dor-pin'); $('pin-blad').textContent = ''; $('pin-klawisze').hidden = $('pin-kropki').hidden = false; nowy = { krok: 1 }; krok('Nowy PIN', 'Od 4 do 8 cyfr.'); opcje(link('Wróć', () => { nowy = null; panel(); })); });

  // ---- szybki panel
  const pola = (id, nazwa, lista, wart, zmiana) => { const f = $(id); f.querySelectorAll('label').forEach((x) => x.remove()); f.append(...lista.map(([w, t]) => { const i = el('input', { type: 'radio', name: nazwa, value: w, checked: String(w) === String(wart) }); i.addEventListener('change', () => zmiana(w)); return el('label', {}, i, el('span', { textContent: t })); })); };
  const ustaw = (u) => S.pol.ustaw(u).catch((e) => { $('dor-info').textContent = opisz(e); });
  /** Słuch w telefonie: przycisk, link i zdanie w panelu. Zmieniają się same, gdy pobieranie idzie w tle. */
  function oSluchu() { const s = sluch.panel(), trwa = S.pol.stan.stan === 'aktywna'; $('dor-ucho').hidden = !s.duzy; $('dor-ucho').textContent = s.duzy; $('dor-sluch').hidden = !s.link; if (s.info && !trwa) $('dor-info').textContent = s.info + bezGlosu(); }
  const bezGlosu = () => (S.pol.rodzaj === 'sam' && !S.pol.zapas && !S.pol.wlasny?.dziala && !glos.opis().pl ? ' Nie widzę tu polskiego głosu: dotknij „Sprawdź głos”.' : '');
  /** Góra panelu: kto się dziś bawi i ile czasu jeszcze zostało. Ten sam bambus, który widzi dziecko. */
  function glowa(d, sam) {
    $('dor-znak').replaceChildren(...(d ? [obrazek(d.znak, 'przedmiot')] : [])); $('dor-imie').textContent = d ? d.imie || lat(d.wiek) : 'Zabawa z Pandziczkiem';
    const lim = S.pol.stan.ust.dziennieMin, bylo = sam ? S.pol.minutyDzis() : 0, reszta = Math.max(0, lim - bylo); $('dor-dzis').hidden = !(d && sam && lim); if ($('dor-dzis').hidden) return;
    $('dor-dzis').innerHTML = bambus(reszta * 60, lim * 60).svg; $('dor-dzis').append(el('span', { textContent: !bylo ? `Na dziś ${lim} min` : reszta ? `Na dziś jeszcze ${reszta} z ${lim} min` : 'Na dziś wystarczy' }));
  }
  function panel(odswiezony = false) {
    odswiezony = odswiezony === true; widok('dor-panel'); $('dor-wersja').textContent = `Co nowego (${PODPIS_WERSJI})`; const jest = dzieci(), d = kto(), bez = S.pol.zapas; const u = S.pol.stan.ust, trwa = S.pol.stan.stan === 'aktywna', dom = S.pol.rodzaj === 'dom', sam = !dom && !bez; if (minuty == null) minuty = [5, 10, 15, 20].includes(u.limitMin) ? u.limitMin : 10;
    pola('dor-czas', 'czas', [[5, '5 min'], [10, '10 min'], [15, '15 min'], [20, '20 min']], minuty, (m) => { minuty = m; });
    glowa(d, sam); $('dor-kto').replaceChildren(...(jest.length > 1 && !trwa ? [wybierak('Kto się bawi?', 'kto', jest.map((x) => [x.id, nazwaDziecka(x)]), d?.id, (id) => S.pol.dziecko('wybierz', { id }).then(panel).catch((e) => { $('dor-info').textContent = opisz(e); }))] : [])); $('dor-profil').hidden = bez || trwa; $('dor-postepy').hidden = bez || !d; if (d) { const w = Object.values(tydzien(d.cwiczyl)).reduce((a, [i]) => a + i, 0); $('dor-postepy-opis').textContent = d.pamiec && w ? `W tym tygodniu ${ileZadan(w)}` : 'Umiejętności krok po kroku'; $('dor-postepy-kto').textContent = d.imie ? `Czego uczy się ${d.imie}` : 'Czego uczy się dziecko'; } $('dor-zmien').hidden = $('dor-dni').hidden = !d;
    const gra = S.gry[0]; $('dor-gra').hidden = !gra; if (gra) { $('dor-gra-opis').textContent = twarde(tytul(gra)); import('./wyslij-gre.js').then(({ obrazekGry }) => obrazekGry(gra, 108, 84, { okno: 200, maly: true })).then((c) => { if (c) $('dor-gra-obraz').replaceChildren(c); }).catch(() => {}); }
    pola('dor-wariant', 'wariant', [['auto', 'W święta'], ['zwykly', 'Bez czapki'], ['swiateczny', 'Zawsze']], S.pol.stan.wariantUst || u.wariant || 'auto', (w) => ustaw({ wariant: w }));
    if (sam) pola('dor-dzien', 'dzien', [[30, '30 min'], [45, '45 min'], [60, '60 min'], [90, '90 min']], u.dziennieMin, (m) => ustaw({ dziennieMin: Number(m) })); $('dor-dzien').hidden = !sam || trwa; $('dor-glos').hidden = !sam; $('dor-zmien-pin').hidden = !sam || S.pol.stan.znaDom; $('dor-zmien-pin').textContent = S.pol.stan.maPin ? 'Zmień PIN' : 'Ustaw PIN';
    $('dor-czas').hidden = trwa; $('dor-start').textContent = trwa ? 'Jeszcze 5 minut' : 'Zacznij zabawę'; $('dor-koniec').hidden = !trwa; $('dor-wiecej').hidden = !dom; $('dor-wyczysc').hidden = dom || bez; delete $('dor-wyczysc').dataset.pewne; $('dor-wyczysc').textContent = 'Wyczyść dane'; $('dor-zainstaluj').hidden = !zaproszenie;
    const min = Math.ceil(S.pol.zostaloS() / 60); $('dor-info').textContent = trwa ? `Do końca zostało około ${min} min.` : dom ? (S.pol.stan.mozliwosci.model ? 'Bądźcie blisko: to wersja testowa.' : 'Model AI teraz nie odpowiada, więc Pandziczek zna tylko gotowe odpowiedzi.') : (S.pol.zapas ? 'Bez domowego komputera Pandziczek nie słucha i nie rozmawia o wszystkim. Działają zabawy, bajki i pisanie.' : 'Dziecko wybiera zabawy, słucha bajek i pisze. Bądźcie blisko: to wersja testowa.') + bezGlosu(); oSluchu(); oAI(); oTelefonie();
    $('dor-wazne').hidden = !S.pol.wazne; $('dor-wazne').textContent = oZnaku(S.pol.wazne);
    if (!odswiezony) { okno.scrollTop = 0; $(S.pol.wazne ? 'dor-wazne' : 'dor-start').focus({ preventScroll: true }); }      // ważna wiadomość ma być na wierzchu także na niskim ekranie
  }
  const zamknij = () => { if (okno.open) okno.close(); };
  $('dor-start').addEventListener('click', async () => {
    glos.odblokuj(); const trwa = S.pol.stan.stan === 'aktywna';
    try { if (!trwa && S.pol.rodzaj === 'sam' && !S.pol.zapas) await S.pol.ustaw({ limitMin: Number(minuty) }); await S.pol.sesja(trwa ? 'przedluz' : 'start', trwa ? 5 : minuty); zamknij(); zegar(); if (matchMedia('(pointer: coarse)').matches && !matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches && WYDANIE !== 'link') document.documentElement.requestFullscreen?.().catch(() => {}); if (!S.obudzony) obudz(); } catch (e) { S.naStart = ''; $('dor-info').textContent = opisz(e); }
  });
  $('dor-koniec').addEventListener('click', async () => { try { await S.pol.sesja('koniec'); } catch (e) { $('dor-info').textContent = opisz(e); return; } zamknij(); });
  $('dor-wyczysc').addEventListener('click', () => { if ($('dor-wyczysc').dataset.pewne) return odNowa(); $('dor-wyczysc').dataset.pewne = 1; $('dor-wyczysc').textContent = 'Na pewno? Usunie PIN, profile i ważne dni'; });
  // 10 minut bez dotknięcia: okno samo się zamyka i następnym razem znowu prosi o PIN. Znak, którego nikt nie potwierdził, zostaje nieprzeczytany.
  let ruch = 0, samo = false; const BEZ_RUCHU = 600e3, zyje = () => { ruch = Date.now(); }, sprawdzRuch = () => { if (okno.open && $('dor-pin').hidden && !S.pol.bezPinu && Date.now() - ruch >= BEZ_RUCHU) { samo = true; zamknij(); } };
  for (const z of ['pointerdown', 'keydown', 'input', 'wheel', 'touchmove']) okno.addEventListener(z, zyje, { passive: true, capture: true }); setInterval(sprawdzRuch, 15000); document.addEventListener('visibilitychange', () => { if (!document.hidden) sprawdzRuch(); });
  okno.addEventListener('close', async () => { const bezLudzi = samo; samo = false; wyjrzyj(null); if (!$('dor-wazne').hidden) { $('dor-wazne').hidden = true; if (!bezLudzi) await S.pol.przeczytane(); } sluch.schowaj(); ai.schowaj(); tel.schowaj(); wyjscie?.abort(); S.pol.wyjdz(); zamkniete(); });
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); zaproszenie = e; }); $('dor-zainstaluj').addEventListener('click', async () => { await zaproszenie?.prompt(); zaproszenie = null; $('dor-zainstaluj').hidden = true; });

  function otworz() { if (okno.open) return; minuty = null; zyje(); schowajPowazne(); if (S.pol.bezPinu) { okno.showModal(); return poWejsciu(); } pokazPin(); okno.showModal(); }
  const przycisk = $('dorosly'); let t = 0;
  const pusc = () => { clearTimeout(t); przycisk.classList.remove('trzymane'); };
  przycisk.addEventListener('pointerdown', () => { przycisk.classList.add('trzymane'); t = setTimeout(() => { pusc(); otworz(); }, 1000); }); for (const z of ['pointerup', 'pointerleave', 'pointercancel']) przycisk.addEventListener(z, pusc);
  przycisk.addEventListener('click', (e) => { if (e.detail === 0) return otworz(); if (!okno.open) { const n = przycisk.lastElementChild; n.textContent = 'Przytrzymaj'; n.classList.add('widac'); setTimeout(() => { n.textContent = 'Dla rodzica'; n.classList.remove('widac'); }, 1600); } });

  // ---- zgoda na odpowiedź modelu, gdy rodzic siedzi obok (opcja)
  let teraz = null, tz = 0;
  function pokazZgode(z) { if (!z) { teraz = null; if (zgoda.open) zgoda.close(); return; } teraz = z; $('zg-pytanie').textContent = `Dziecko: „${z.pytanie}”`; $('zg-odpowiedz').textContent = z.odpowiedz; $('zg-skad').hidden = !z.fakty; $('zg-skad').textContent = !z.fakty ? '' : z.fakty.length ? `Nasze sprawdzone wiadomości: ${z.fakty.join(' ')}` : 'AI mówi to z głowy, więc może się mylić. Jeśli coś się nie zgadza, wybierz „Inaczej” albo „Pomiń”.'; if (!zgoda.open) zgoda.showModal(); }
  const decyduj = async (co) => { const z = teraz; if (!z) return; for (const b of zgoda.querySelectorAll('button')) b.disabled = true; try { const w = await S.pol.decyzja(z.id, co); if (co === 'inaczej') { if (w.odpowiedz) $('zg-odpowiedz').textContent = w.odpowiedz; if (w.id) z.id = w.id; } else pokazZgode(null); } catch { pokazZgode(null); } for (const b of zgoda.querySelectorAll('button')) b.disabled = false; };
  $('zg-tak').addEventListener('pointerdown', () => { $('zg-tak').classList.add('trzymane'); tz = setTimeout(() => { $('zg-tak').classList.remove('trzymane'); decyduj('powiedz'); }, 1200); }); for (const z of ['pointerup', 'pointerleave', 'pointercancel']) $('zg-tak').addEventListener(z, () => { clearTimeout(tz); $('zg-tak').classList.remove('trzymane'); });
  $('zg-tak').addEventListener('click', (e) => { if (e.detail === 0) decyduj('powiedz'); }); $('zg-inaczej').addEventListener('click', () => decyduj('inaczej')); $('zg-nie').addEventListener('click', () => decyduj('pomin')); zgoda.addEventListener('cancel', (e) => e.preventDefault());

  // ---- łączenie z domowym komputerem
  $('lacz-kod').addEventListener('submit', async (e) => {
    e.preventDefault(); const kod = $('kod').value.replace(/\D/g, ''); if (kod.length !== 6) return void ($('lacz-blad').textContent = 'Kod ma sześć cyfr.');
    try { await api('api/paruj', { kod, nazwa: 'Tablet' }); lacz.close(); await start(); wstazka('Połączone z domowym komputerem.', 5000); if (S.stan === 'spi') zasnij(); } catch (b) { $('lacz-blad').textContent = opisz(b); $('kod').select(); }
  });
  $('lacz-bez').addEventListener('click', () => { lacz.close(); if (S.stan === 'spi') zasnij(); });

  return { otworz, wroc: () => sluch.wroc(() => { zyje(); if (!okno.open) okno.showModal(); }), zgoda: pokazZgode, odswiez() { if (okno.open && !$('dor-panel').hidden) panel(true); }, laczenie(blad = '') { $('lacz-blad').textContent = blad; if (!lacz.open) lacz.showModal(); } };
}
