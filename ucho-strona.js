// Strona dla dorosłego „Rozmowa głosem”: raz pobiera słuch do telefonu, potem pozwala go sprawdzić, wyłączyć i usunąć.
import { Ucho } from './ucho.js';
import { wybierak, zPotwierdzeniem } from './profil.js';

const WROC = 'pandziczek-wroc', DALEJ = ' Zabawy i pisanie działają normalnie.';
const KLOPOT = {
  mikrofon: 'Ta przeglądarka nie ma mikrofonu dla Pandziczka. Otwórz tę samą stronę w Chrome albo w Safari.' + DALEJ, stary: 'To urządzenie jest za stare, żeby Pandziczek słyszał bez domowego komputera.' + DALEJ,
  siec: 'Pobieranie się przerwało. To, co już przyszło, zostaje, więc dotknij jeszcze raz.', 'brak-miejsca': 'Brakuje miejsca w pamięci. Zwolnij co najmniej 100 MB i spróbuj jeszcze raz.', 'zla-suma': 'Jeden z plików przyszedł uszkodzony. Spróbuj jeszcze raz.',
  'za-slaby': 'Słuch kilka razy zamknął tę stronę, więc to urządzenie chyba nie daje mu rady.' + DALEJ, uszy: 'Słuch nie ruszył na tym urządzeniu.' + DALEJ, 'za-wolno': 'To urządzenie słucha za wolno.' + DALEJ,
};
const APK = !!globalThis.document?.documentElement.dataset.apk;           // w aplikacji na Androida słuch jest już w środku: tylko się rozpakowuje
const sekundy = (ms) => (ms / 1000).toFixed(1).replace('.', ',') + ' s';

/** strona(tytul, …tresc): okno dorosłego. nazwa: 'Telefon' | 'Tablet' | 'Komputer'. */
export function sluchDlaDoroslego({ S, el, mikrofon, glos, strona, naPanelu, nazwa }) {
  const calosc = el('div', { className: 'profil' }), gdzie = { Tablet: 'w tym tablecie', Komputer: 'w tym komputerze' }[nazwa()] || 'w tym telefonie', ucho = () => S.pol.ucho || null, widac = () => calosc.isConnected && !!calosc.offsetWidth;
  let klopot = '', slyszane = '', zajete = false, podlaczone = null;
  const p = (textContent, className = '') => el('p', { textContent, className }), guzik = (textContent, zrob, className = '') => { const b = el('button', { type: 'button', textContent, className }); b.addEventListener('click', zrob); return b; }, rzad = (...b) => el('div', { className: 'rzad' }, ...b);

  async function pobierz() {
    klopot = slyszane = ''; try { await ucho().pobierz(); } catch (e) { klopot = e.kod === 'przerwane' ? '' : e.kod; return rysuj(); }
    await S.pol.ustaw({ mikrofon: true });
    if (!ucho().wbudowane && !globalThis.crossOriginIsolated && navigator.serviceWorker?.controller) { if (widac()) return odNowa(); S.nowaWersja = true; }        // kilka wątków naraz przeglądarka daje dopiero po ponownym otwarciu strony
    obudz();
  }
  function odNowa() { try { sessionStorage.setItem(WROC, String(Date.now())); } catch { /* wróci ekran startowy */ } location.reload(); }
  const obudz = () => { rysuj(); ucho().obudz().then(() => { klopot = ''; }, (e) => { if (e.kod !== 'przerwane') klopot = e.kod; }).then(rysuj); };
  async function sprawdz() {
    if (zajete) return mikrofon.gotowe(); glos.odblokuj(); zajete = true; klopot = ''; slyszane = 'Mów teraz, na przykład: „Pokaż mi Francję”.'; rysuj();
    try {
      const w = await mikrofon.sluchaj({ otwarty: () => glos.plim(true) }); S.bezMikrofonu = false; if (!w.wav) slyszane = w.powod === 'przerwane' ? '' : 'Nic nie słychać. Powiedz coś głośniej albo bliżej.';
      else { slyszane = 'Chwileczkę…'; rysuj(); const o = await ucho().rozpoznaj(w.wav, { drugi: S.pol.stan.ust.jezyk === 'de' ? 'de' : '' }); slyszane = o.tekst ? `Usłyszane: „${o.tekst}” Trwało to ${sekundy(o.ms)}.` : 'Słychać głos, ale nie słowa. Spróbuj jeszcze raz.'; }
    } catch (e) { slyszane = e.kod ? '' : e.name === 'NotAllowedError' ? 'Mikrofon jest zablokowany. Włącz go w ustawieniach tej strony i spróbuj jeszcze raz.' : 'Nie widzę mikrofonu w tym urządzeniu.'; if (e.kod && e.kod !== 'przerwane') klopot = e.kod; }
    zajete = false; rysuj();
  }
  const przelacznik = (opis, pole, tak, nie) => wybierak(opis, 'pamiec', [['tak', tak], ['nie', nie]], S.pol.stan.ust[pole] ? 'tak' : 'nie', (w) => S.pol.ustaw({ [pole]: w === 'tak' }));

  function rysuj() {
    const u = ucho(); if (!u) return; const przeszkoda = Ucho.przeszkoda(), blad = klopot || (u.stan === 'blad' ? 'uszy' : ''), l = [];
    if (przeszkoda) l.push(p(KLOPOT[przeszkoda]));
    else if (u.stan === 'pobiera') {
      const pasek = el('progress', { max: 1, value: u.postep }); pasek.setAttribute('aria-label', APK ? 'Rozpakowywanie słuchu' : 'Pobieranie słuchu'); l.push(el('p', { className: 'procent', textContent: opisPostepu() }), pasek, p('Możesz wrócić do zabawy. ' + (APK ? 'Rozpakowywanie' : 'Pobieranie') + ' idzie dalej, dopóki Pandziczek jest otwarty.', 'drobny'), rzad(guzik('Przerwij', () => u.przerwijPobieranie())));
    } else if (u.stan === 'brak') {
      l.push(p(`Pandziczek może słuchać dziecka ${gdzie}. Nagranie nie wychodzi z urządzenia i znika od razu po wysłuchaniu.`), p(u.wbudowane ? 'Słuch jest już w aplikacji. Internet nie jest potrzebny.' : APK ? `Słuch jest już w aplikacji. Trzeba go raz rozpakować, zajmie ${u.mb} MB. Internet nie jest potrzebny.` : `Słuch pobiera się raz: ${u.mb} MB, najlepiej przez Wi-Fi. Potem działa bez internetu.` + (navigator.connection?.type === 'cellular' ? ' Teraz to urządzenie korzysta z danych komórkowych.' : '')), ...(blad ? [p(KLOPOT[blad], 'blad')] : []), rzad(guzik(APK ? 'Włącz słuch' : `Pobierz słuch (${u.mb} MB)`, pobierz, 'glowny')));
    } else {
      l.push(...(blad ? [p(KLOPOT[blad], 'blad'), rzad(guzik('Spróbuj jeszcze raz', () => { klopot = ''; u.odNowa().catch((e) => { if (e.kod !== 'przerwane') klopot = e.kod; }).then(rysuj); rysuj(); }, 'glowny'))]
        : [p(u.stan === 'budzi' ? 'Chwileczkę, uszka się budzą i sprawdzają, jak szybko tu słychać.' : `Pandziczek słyszy ${gdzie}, bez internetu.`), rzad(guzik(zajete ? 'Skończ mówić' : 'Sprawdź słuch', sprawdz, 'glowny'))]));
      const wynik = p(slyszane, 'slyszane'); wynik.setAttribute('role', 'status'); wynik.hidden = !slyszane; l.push(wynik);
      if (!blad) l.push(p('Dziecko może poprosić na przykład: „Pokaż mi Japonię”, „Jaki jest najwyższy most?”, „Opowiedz bajkę”, „Ile to siedem razy osiem?”.', 'droga'), przelacznik('Mikrofon w zabawie', 'mikrofon', 'Włączony', 'Wyłączony'), przelacznik('Po odpowiedzi Pandziczek', 'sluchaDalej', 'słucha dalej', 'czeka na dotknięcie'), p('Mówcie z bliska, jedno zdanie naraz. Pandziczek czasem się przesłyszy, a bez domowego komputera zna tylko to, czego go nauczyliśmy.', 'drobny'));
      l.push(zPotwierdzeniem(u.wbudowane ? 'Wyłącz słuch' : `Usuń słuch (${u.mb} MB)`, u.wbudowane ? 'Na pewno wyłączyć?' : 'Na pewno usunąć?', () => { klopot = slyszane = ''; S.pol.ustaw({ mikrofon: false }); u.usun().then(rysuj); }, 'link'));
    }
    calosc.replaceChildren(...l); naPanelu();
  }
  const opisPostepu = () => `${APK ? 'Rozpakowuję słuch' : 'Pobieram słuch'}: ${Math.floor(ucho().postep * 100)}%`;
  /** Zdarzenia ucha odświeżają to, co widać. Sam postęp zmienia tylko liczbę i pasek, żeby przyciski nie uciekały spod palca. */
  function podlacz() { const u = ucho(); if (!u || podlaczone === u) return; podlaczone = u; u.addEventListener('zmiana', rysuj); u.addEventListener('postep', () => { const b = calosc.querySelector('progress'); if (b) { b.value = u.postep; calosc.querySelector('.procent').textContent = opisPostepu(); } naPanelu(); }); }

  function otworz() { podlacz(); klopot = slyszane = ''; strona('Rozmowa głosem', calosc); rysuj(); if (ucho().stan === 'jest' && S.pol.stan.ust.mikrofon) obudz(); }
  return {
    otworz, podlacz, schowaj() { if (zajete) mikrofon.przerwij(); },
    /** Co ma być w szybkim panelu: duży przycisk, mały link i zdanie dla dorosłego. */
    panel() {
      const u = ucho(), prze = u && Ucho.przeszkoda(); if (!u) return { duzy: '', link: false, info: '' }; podlacz(); const slyszy = u.gotowe && S.pol.stan.ust.mikrofon;
      return { duzy: prze || slyszy || u.stan === 'blad' ? '' : u.stan === 'pobiera' ? opisPostepu() : 'Włącz rozmowę głosem', link: !prze && (slyszy || u.stan === 'blad'),
        info: prze ? KLOPOT[prze] : slyszy ? 'Pandziczek słucha i odpowiada z tego, co umie. O wszystkim porozmawia dopiero z domowym komputerem.' : u.stan === 'blad' ? KLOPOT.uszy : 'Na razie Pandziczek nie słyszy: dziecko wybiera zabawy i pisze.' };
    },
    /** Strona otworzyła się na nowo zaraz po pobraniu słuchu: dorosły wraca tam, gdzie był, bez wpisywania PIN-u drugi raz. */
    async wroc(pokaz) { let t = 0; try { t = Number(sessionStorage.getItem(WROC)); sessionStorage.removeItem(WROC); } catch { /* nic */ } if (!t || Date.now() - t > 30000 || !ucho()) return; await ucho().sprawdz(); if (ucho().gotowe) { pokaz(); otworz(); } },
    /** Do opinii testera. */
    raport() {
      const u = ucho(); if (!u) return null; const prze = Ucho.przeszkoda(), r = u.raport(); if (prze) return { opis: prze === 'mikrofon' ? 'brak mikrofonu w tej przeglądarce' : 'urządzenie za stare', ile: 0 };
      return { opis: r.stan === 'brak' ? 'niepobrany' : r.stan === 'pobiera' ? 'pobiera się' : r.stan === 'blad' ? 'pobrany, ale nie działa' : `w urządzeniu${r.watki ? `, wątki: ${r.watki}` : ''}${r.ile ? `, zwykle ${sekundy(r.ms)} (nagrań: ${r.ile})` : ''}${S.pol.stan.ust.mikrofon ? '' : ', wyłączony'}`, ile: r.ile };
    },
  };
}
