// Opinia testera: dorosły zaznacza kilka odpowiedzi i dostaje gotowy tekst do skopiowania. Nic nie wysyła się samo.
import { wybierak } from './profil.js';
import { zabawyDla } from './ikony.js';
import { odmien } from './wspolne/tekst.js';
import { grupa } from './wspolne/dzieci.js';
import { WERSJA } from './wersja.js';

const el = (t, w = {}, ...d) => { const e = Object.assign(document.createElement(t), w); e.append(...d); return e; };
const PYTANIA = [
  ['glos', 'Czy było słychać głos Pandziczka?', [['tak', 'Tak'], ['slabo', 'Słabo'], ['nie', 'Nie']], { tak: 'było słychać', slabo: 'słabo albo dziwnie', nie: 'nie było słychać' }, 'Głos'],
  ['usta', 'Czy pyszczek ruszał się razem z głosem?', [['tak', 'Tak'], ['obok', 'Trochę obok'], ['nie', 'Nie']], { tak: 'razem z głosem', obok: 'trochę obok głosu', nie: 'nie ruszał się' }, 'Pyszczek'],
  ['chec', 'Czy dziecko chciało jeszcze?', [['tak', 'Tak'], ['srednio', 'Średnio'], ['nie', 'Nie']], { tak: 'tak', srednio: 'średnio', nie: 'nie' }, 'Dziecko chciało jeszcze'],
];
/** Tylko przy dziecku, któremu łatwiej mówić po niemiecku: o to w tej zabawie chodzi najbardziej. */
const PO_POLSKU = ['mowilo', 'Czy dziecko mówiło coś po polsku?', [['tak', 'Tak'], ['troche', 'Trochę'], ['nie', 'Nie']], { tak: 'tak', troche: 'trochę', nie: 'nie' }, 'Dziecko mówiło po polsku'];
/** Tylko wtedy, gdy Pandziczek naprawdę słuchał w tym urządzeniu. */
const SLUCHAL = ['slyszal', 'Czy Pandziczek dobrze rozumiał, co dziecko mówi?', [['tak', 'Tak'], ['czasem', 'Czasem'], ['nie', 'Nie']], { tak: 'tak', czasem: 'czasem', nie: 'nie' }, 'Rozumiał, co dziecko mówi'];
const pytania = (jezyk, sluchal = false) => [...PYTANIA, ...(sluchal ? [SLUCHAL] : []), ...(jezyk === 'de' ? [PO_POLSKU] : [])];
const LATA = { male: '3-5 lat', srednie: '6-8 lat', duze: '9-12 lat' };

/** Nazwa urządzenia po ludzku. Nowe przeglądarki same ukrywają model i dokładny system, więc niczego nie zgadujemy. */
export function urzadzenie(ua, { dotyk = 0, model = '' } = {}) {
  const w = (re) => (re.exec(ua)?.[1] || '').replace(/_/g, '.'), ipad = /iPad/.test(ua) || (/Macintosh/.test(ua) && dotyk > 1), ios = /iPhone|iPod/.test(ua) || ipad;
  const co = ipad ? 'iPad' : ios ? 'iPhone' : /Android/.test(ua) ? [model || 'Android', !model && /Mobile/.test(ua) ? '(telefon)' : !model ? '(tablet)' : ''].join(' ').trim() : /Windows/.test(ua) ? 'komputer z Windows' : /Macintosh/.test(ua) ? 'Mac' : 'inne urządzenie';
  const czym = ios ? (/CriOS/.test(ua) ? 'Chrome' : /FxiOS/.test(ua) ? 'Firefox' : /Version\/\S+.*Safari/.test(ua) ? 'Safari ' + w(/Version\/([\d.]+)/) : 'okno w innej aplikacji') : /; wv\)/.test(ua) ? 'okno w innej aplikacji' : /SamsungBrowser/.test(ua) ? 'Samsung Internet ' + w(/SamsungBrowser\/(\d+)/) : /Edg/.test(ua) ? 'Edge ' + w(/Edg\w*\/(\d+)/) : /Firefox/.test(ua) ? 'Firefox ' + w(/Firefox\/(\d+)/) : /Chrome/.test(ua) ? 'Chrome ' + w(/Chrome\/(\d+)/) : /Version\/\S+.*Safari/.test(ua) ? 'Safari ' + w(/Version\/([\d.]+)/) : 'inna przeglądarka';
  return `${co}, ${czym}`;
}

/** Znane imiona, także odmienione, znikają z uwag, zanim ktokolwiek je skopiuje. */
export function bezImion(tekst, imiona = []) {
  let t = String(tekst || ''); const KON = '(?:a|y|i|ę|ą|o|u|e|ie|owi|em|iem|ia|iu|ią|ię|ii)?';
  for (const m of imiona.map((x) => String(x || '').toLocaleLowerCase('pl').replace(/[^\p{L} -]/gu, '')).filter((x) => x.length > 1)) {
    const r = /ek$/.test(m) ? m.slice(0, -2) + 'k' : /[aeiouyó]$/.test(m) ? m.slice(0, -1) : m, formy = [m, (r.length > 2 ? r + KON : r + '(?:a|y|i|ę|ą|o|u)')];
    t = t.replace(new RegExp(`(^|[^\\p{L}])(?:${formy.join('|')})(?!\\p{L})`, 'giu'), '$1[dziecko]');
  }
  return t;
}

/** Składa gotowy tekst. Rozmów i imion tu nie ma: sama ocena dorosłego i dane o urządzeniu. */
export function tekstOpinii(o, t) {
  const odp = pytania(t.jezyk, !!t.sluch?.ile).filter(([k]) => o[k]).map(([k, , , slowa, nazwa]) => `${nazwa}: ${slowa[o[k]]}`), nazwy = Object.fromEntries(['male', 'srednie', 'duze'].flatMap((g) => [...zabawyDla(g), ...zabawyDla(g, 'de')])), uwagi = bezImion(o.uwagi, t.imiona).replace(/\s+\n/g, '\n').trim();
  const bawil = Object.entries(t.zabawy || {}).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${nazwy[k] || k} ${n}`).join(', ');
  return [`Pandziczek AI ${WERSJA}: opinia testera`, ...odp, ...(o.wiek ? [`Wiek dziecka: ${LATA[o.wiek]}`] : []), ...(uwagi ? ['', 'Uwagi:', uwagi] : []), '', 'Dane techniczne',
    `Urządzenie: ${t.urzadzenie}`, `Ekran: ${t.ekran}${t.ikonka ? ', z ikonki na ekranie' : ', w przeglądarce'}`, `Postać: ${t.postac}`, `Głos: ${t.glos}`, ...(t.sluch ? [`Słuch: ${t.sluch.opis}`] : []), ...(t.ai ? [`AI: ${t.ai}`] : []), ...(t.jezyk === 'de' ? ['Podpowiedzi: po niemiecku'] : []),
    ...(t.minuty == null ? [] : [`Zabawa dziś: ${t.minuty} min`]), ...(bawil ? [`Wybrane zabawy: ${bawil}`] : []), ...(t.bezOdp ? [`Nie umiał odpowiedzieć: ${t.bezOdp} ${odmien(t.bezOdp, ['raz', 'razy', 'razy'])}`] : []), ...(t.bledy?.length ? [`Błędy: ${t.bledy.join(' | ')}`] : [])].join('\n');
}

/** Formularz do okna dorosłego. dane() zwraca bieżące informacje o urządzeniu i zabawie. */
export function opinia({ dane, wiek = null, jezyk = 'pl', sluchal = false }) {
  const pola = pytania(jezyk, sluchal).map(([k, p, l]) => [k, wybierak(p, 'trzy', l, '', odswiez)]), lata = wybierak('Ile lat ma dziecko?', 'trzy', Object.entries(LATA), wiek ? grupa(wiek) : '', odswiez);
  const uwagi = el('textarea', { rows: 4, maxLength: 1500, spellcheck: true }), gotowe = el('textarea', { readOnly: true, rows: 7, className: 'gotowe' }), stan = el('p', { className: 'drobny' }), kopiuj = el('button', { type: 'button', className: 'glowny', textContent: 'Skopiuj opinię' }); stan.setAttribute('role', 'status');
  function odswiez() { gotowe.value = tekstOpinii({ ...Object.fromEntries(pola.map(([k, f]) => [k, f.wartosc])), wiek: lata.wartosc, uwagi: uwagi.value }, dane()); }
  uwagi.addEventListener('input', odswiez);
  kopiuj.addEventListener('click', async () => {
    odswiez(); let ok = false; try { await navigator.clipboard.writeText(gotowe.value); ok = true; } catch { gotowe.focus(); gotowe.setSelectionRange(0, gotowe.value.length); try { ok = document.execCommand('copy'); } catch { /* zostaje ręczne kopiowanie */ } }
    stan.textContent = ok ? 'Skopiowane. Wklej ją w wiadomości do osoby, od której masz Pandziczka.' : 'Nie udało się skopiować. Przytrzymaj tekst poniżej, zaznacz całość i skopiuj.';
  });
  const wyslij = navigator.share && globalThis.top === globalThis.self ? el('button', { type: 'button', textContent: 'Wyślij' }) : null;
  wyslij?.addEventListener('click', async () => { odswiez(); try { await navigator.share({ text: gotowe.value }); } catch (e) { if (e.name !== 'AbortError') stan.textContent = 'Nie udało się otworzyć wysyłania. Użyj „Skopiuj opinię”.'; } });
  odswiez();
  return el('div', { className: 'profil opinia' }, ...pola.map(([, f]) => f), lata, el('label', { className: 'pole' }, 'Co się zacięło? O co dziecko pytało, a Pandziczek nie umiał?', uwagi), el('p', { className: 'drobny', textContent: 'Pisz bez imion. Opinia nie wysyła się sama: skopiuj ją i wyślij, komu chcesz.' }),
    el('div', { className: 'rzad' }, kopiuj, ...(wyslij ? [wyslij] : [])), stan, el('label', { className: 'pole' }, 'Tak będzie wyglądać', gotowe));
}
