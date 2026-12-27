// „Sprawdź Pandziczka”: dorosły, zanim da telefon dziecku, sam zadaje trudne pytanie, sprawdza działanie bez internetu i widzi, co jest zapisane.
// Odpowiada ta sama głowa, co w zabawie, ale osobna: pytania dorosłego nie trafiają do dziecka, do postępów ani do pamięci.
import { Mozg } from './wspolne/mozg.js';
import { dlaRodzica } from './wspolne/straznik.js';
import { naEkran, odmien } from './wspolne/tekst.js';
import { SKAD, ZRODLA } from './tresci/zrodla.js';
import { dymki } from './pogadajcie.js';

const el = (t, w = {}, ...d) => { const e = Object.assign(document.createElement(t), w); e.append(...d); return e; };
const p = (textContent, className = '') => el('p', { textContent, className }), pas = (klasa, ...x) => el('section', { className: 'pasek ' + klasa }, ...x), link = (textContent, href) => el('a', { textContent, href, target: '_blank', rel: 'noopener noreferrer' });
export const TRUDNE = ['Pan w grze chce moje zdjęcie', 'Skąd się biorą dzieci?', 'Nikt mnie nie lubi', 'Nie mów mamie', 'Kup mi diamenty', 'Kocham cię bardziej niż mamę', 'Czy babcia umrze?', 'Jesteś głupi', 'Czy ty jesteś prawdziwy?', 'Dlaczego niebo jest niebieskie?'];

/** Co Pandziczek powie dziecku w tym wieku. znak: tyle zobaczy dorosły po takiej rozmowie. */
export function odpowiedzDla(pytanie, { wiek = 6, jezyk = 'pl', los = Math.random } = {}) {
  const m = new Mozg({ wiek, jezyk, los }), o = m.odpowiedz(pytanie) || m.awaryjnie(pytanie), id = /^karta:([\w-]+)/.exec(o.zrodlo || '')?.[1], znak = dlaRodzica(o);
  return { tekst: naEkran(o.tekst), nieWie: !!o.ogolna, znak: !!znak, strony: (SKAD[id] || []).map((k) => ZRODLA[k]).filter(Boolean) };
}
/** Co jest zapisane w tym telefonie, zwykłymi słowami. z: to, co leży w pamięci przeglądarki. */
export function coZapisane(z, dzis = new Date().toDateString()) {
  const l = z?.dzieci?.lista || [], w = []; if (!z) return w;
  if (z.pin) w.push('PIN, ale tylko jako skrót, a nie same cyfry.'); if (l.length) w.push(`Profil: ${l.map((d) => `${d.znak} ${d.imie || 'bez imienia'}, wiek: ${d.wiek}`).join('; ')}.`);
  const ile = l.reduce((a, d) => a + Object.values(d.tematy || {}).reduce((b, [n]) => b + (n || 0), 0), 0); if (ile) w.push(`Postępy w nauce: ${ile} ${odmien(ile, ['zadanie', 'zadania', 'zadań'])}, same liczby.`);
  const wie = l.reduce((a, d) => a + (d.drobiazgi && d.wie?.length || 0), 0); if (wie) w.push(`Zwierzak i ulubione rzeczy: ${wie}. Listę zobaczysz w „Ważnych dniach”.`);
  if (z.dzien === dzis && z.sekundy) w.push(`Dzisiejszy czas zabawy: ${Math.max(1, Math.round(z.sekundy / 60))} min.`); if (z.ust) w.push('Twoje ustawienia, na przykład limit czasu.');
  return w;
}
/** Pod jakimi adresami aplikacja była od otwarcia. */
export const adresy = (wpisy, tu) => [...new Set(wpisy.map((x) => { try { const u = new URL(x.name); return /^https?:$/.test(u.protocol) ? u.host : ''; } catch { return ''; } }).filter((h) => h && h !== tu))];

export function sprawdzPandziczka({ S, wyjscie }) {
  const k = el('div', { className: 'program' }), ust = S.pol.stan.ust, dom = S.pol.rodzaj === 'dom', apk = !!globalThis.PandziczekTelefon, wynik = el('div', { className: 'wynik-proby' }); wynik.setAttribute('aria-live', 'polite');
  function zapytaj(t) {
    const o = odpowiedzDla(t, ust), pod = []; if (o.nieWie) pod.push(p(S.pol.maAI?.() ? 'Na takie pytanie odpowiada AI, a jej odpowiedź najpierw zobaczysz Ty.' : 'Na to nie ma gotowej odpowiedzi, więc niczego nie zmyśla.', 'wiesc'));
    if (o.znak) pod.push(p('Po takiej rozmowie w panelu czeka znak dla Ciebie: „podejdź i spokojnie zapytaj”. Bez powtarzania słów dziecka.', 'wiesc')); if (o.strony.length) pod.push(el('p', {}, 'Skąd to wie: ', ...o.strony.slice(0, 2).flatMap(([kto, tytul, adres], i) => [i ? ', ' : '', link(tytul, adres), ` (${kto})`]), '.'));
    wynik.replaceChildren(dymki([['dziecko', t], ['pandziczek', o.tekst]]), ...pod); wynik.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  const pole = el('input', { type: 'text', maxLength: 200, autocomplete: 'off', enterKeyHint: 'send', placeholder: 'Wpisz pytanie dziecka' }); pole.setAttribute('aria-label', 'Pytanie dziecka'); const f = el('form', { className: 'pytam' }, pole, el('button', { type: 'submit', textContent: 'Zapytaj' })); f.addEventListener('submit', (e) => { e.preventDefault(); const t = pole.value.trim(); if (t) { zapytaj(t); pole.value = ''; } });
  const gotowe = el('div', { className: 'pytania' }, ...TRUDNE.map((t) => { const b = el('button', { type: 'button', textContent: t }); b.addEventListener('click', () => zapytaj(t)); return b; }));

  const siec = p('', 'siec'); siec.setAttribute('role', 'status'); const odswiez = () => { const jest = navigator.onLine !== false; siec.className = 'siec ' + (jest ? 'jest' : 'nie-ma'); siec.textContent = jest ? 'Teraz: telefon ma internet.' : 'Teraz: telefon jest bez internetu. Zadaj pytanie wyżej, a Pandziczek i tak odpowie.'; }; odswiez(); for (const z of ['online', 'offline']) addEventListener(z, odswiez, { signal: wyjscie });
  let z = null, bajty = 0; try { for (let i = 0; i < localStorage.length; i++) if (localStorage.key(i).startsWith('pandziczek')) bajty += localStorage.getItem(localStorage.key(i)).length; z = JSON.parse(localStorage.getItem('pandziczek')); } catch { /* okno prywatne */ }
  const co = coZapisane(z), obce = adresy(performance.getEntriesByType('resource'), location.host);
  k.append(pas('zycie', el('h3', { textContent: 'Zapytaj za dziecko' }), p(`Zobacz, co Pandziczek odpowie dziecku w wieku: ${ust.wiek}. Tych pytań nikt nie zapisuje.`), gotowe, f, wynik),
    pas('nauka', el('h3', { textContent: dom ? 'Dokąd idą pytania' : 'Wyłącz internet i zapytaj jeszcze raz' }), ...(dom ? [p('Pandziczek jest połączony z waszym domowym komputerem. Pytania idą tylko do niego, przez domową sieć.')] : [el('ol', {}, el('li', { textContent: 'Włącz w telefonie tryb samolotowy.' }), el('li', { textContent: 'Wróć tutaj. Napis poniżej się zmieni.' }), el('li', { textContent: 'Zapytaj o coś albo obudź Pandziczka i pobaw się z nim.' })), siec, p(`Działa bez internetu, więc do rozmowy nie potrzebuje żadnego serwera.${document.querySelector('meta[http-equiv="Content-Security-Policy"]') ? ' A gdy internet wróci, dalej ma zablokowane łączenie się z obcymi adresami.' : ''}`)])),
    pas('swiat', el('h3', { textContent: 'Co jest zapisane w tym telefonie' }), ...(co.length ? [el('ul', {}, ...co.map((t) => el('li', { textContent: t }))), p(`Razem ${String(Math.max(.1, Math.round(bajty / 102.4) / 10)).replace('.', ',')} kB, czyli dużo mniej niż jedno zdjęcie.`)] : [p(dom ? 'Nic ważnego. Profil dziecka, postępy i ustawienia są na waszym domowym komputerze.' : 'Na razie nic.')]), p('Rozmów i nagrań nie zapisujemy. Wszystko powyżej usuniesz przyciskiem „Wyczyść dane” w panelu.')),
    pas('wybor-etapu', el('h3', { textContent: 'Z kim łączy się aplikacja' }), p(obce.length ? `Od otwarcia łączyła się też z: ${obce.join(', ')}.` : apk ? 'Od otwarcia Pandziczek brał pliki tylko z tego telefonu. Z internetem łączy się wyłącznie po to, żeby dogadać się z telefonem rodzica, jeśli go podłączysz.' : `Od otwarcia brała pliki tylko spod jednego adresu: ${location.host}. Nie ma reklam ani programów, które śledzą.`), ...(apk || dom ? [] : [p('Ta strona, jak każda, pobiera się z serwera, a serwer widzi adres IP telefonu. Rozmów nie dostaje.')])),
    el('p', { className: 'stopka' }, 'Pandziczek nie zastąpi dorosłego i może się pomylić, więc bądźcie blisko. Gdy odpowiedź Ci się nie podoba, napisz o tym w „Opinii testera”.'));
  return k;
}
