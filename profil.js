// Profil dziecka: formularz i lista ważnych dni. Te same części ma okno na tablecie i panel rodzica.
import { ozdob } from './obrazki3d.js';
import { ZNAKI, WIEK_OD, WIEK_DO, czysteImie, wolacz, lat } from './wspolne/dzieci.js';
import { DZIALY, poziomZadan } from './wspolne/poziom.js';
import { kartka, kiedyNastepnie, ics } from './wspolne/kalendarz.js';

const el = (t, w = {}, ...d) => { const e = Object.assign(document.createElement(t), w); e.append(...d); return e; };
export const nazwaDziecka = (d) => (d ? `${d.znak} ${d.imie || lat(d.wiek)}` : '');

let nr = 0;
/** Przyciski „jeden z wielu”. Wybrana wartość jest w polu .wartosc, na początku może nie być żadnej. */
export function wybierak(opis, klasa, lista, wart, zmiana = () => {}) {
  const n = 'wybierak-' + ++nr, f = el('fieldset', { className: 'wybierak ' + klasa }, el('legend', { textContent: opis }));
  for (const [w, t, czyt] of lista) { const i = el('input', { type: 'radio', name: n, value: String(w), checked: String(w) === String(wart) }); if (czyt) i.setAttribute('aria-label', czyt); i.addEventListener('change', () => zmiana(w)); f.append(el('label', {}, i, ozdob(el('span', { textContent: t })))); }
  Object.defineProperty(f, 'wartosc', { get: () => f.querySelector('input:checked')?.value ?? null }); return f;
}
/** Przycisk, który przy pierwszym dotknięciu tylko pyta. */
export function zPotwierdzeniem(opis, pytanie, zrob, klasa = '') {
  const b = el('button', { type: 'button', textContent: opis, className: klasa }); let t = 0;
  b.addEventListener('click', () => { if (t) { clearTimeout(t); t = 0; b.textContent = opis; return zrob(); } b.textContent = pytanie; t = setTimeout(() => { t = 0; b.textContent = opis; }, 5000); }); return b;
}

/**
 * Formularz jednego dziecka. Imię może zostać puste, a o pamięci decyduje dorosły: nic nie jest zaznaczone z góry.
 * zapisz(dane) zwraca obietnicę; błąd opisuje opisz(e).
 */
export function formularz({ dziecko: d = null, dom = false, krotko = false, zapisz, wroc = null, usun = null, opisz }) {
  const imie = el('input', { value: d?.imie || '', maxLength: 24, placeholder: 'np. Zosia', autocomplete: 'off', spellcheck: false, enterKeyHint: 'next' }), wola = el('input', { value: d?.wolacz || '', maxLength: 24, placeholder: 'np. Zosiu', autocomplete: 'off', spellcheck: false, enterKeyHint: 'done' }), blad = el('p', { className: 'blad' }); blad.setAttribute('role', 'alert');
  for (const p of [imie, wola]) p.setAttribute('autocapitalize', 'words');
  let reczny = !!d?.imie && d.wolacz !== wolacz(d.imie), pewne = false; const powie = el('p', { className: 'drobny powie' }, el('span'), el('button', { type: 'button', textContent: 'Popraw', onclick: () => { f.querySelector('.wiecej').open = true; wola.focus(); } })), oWolaczu = () => { powie.hidden = !krotko || !wola.value.trim(); powie.firstChild.textContent = `Pandziczek powie: „Cześć, ${wola.value.trim()}!” `; }; imie.addEventListener('input', () => { if (!reczny) wola.value = wolacz(imie.value); oWolaczu(); }); wola.addEventListener('input', () => { reczny = !!wola.value.trim(); oWolaczu(); }); oWolaczu();
  const wiek = wybierak('Wiek', 'wiek', Array.from({ length: WIEK_DO - WIEK_OD + 1 }, (_, i) => [i + WIEK_OD, i + WIEK_OD, lat(i + WIEK_OD)]), d?.wiek), znak = wybierak('Znaczek', 'znaki', ZNAKI.map((z) => [z, z]), d?.znak || ''), pamiec = wybierak('Czy Pandziczek ma pamiętać ważne dni i postępy w nauce?', 'pamiec', [['tak', 'Tak, pamiętaj'], ['nie', 'Nie pamiętaj']], d ? (d.pamiec ? 'tak' : 'nie') : '');
  const drobiazgi = wybierak('Czy zapisać imię zwierzaka i ulubione rzeczy? W rozmowie Pandziczek używa wpisów z ostatnich 90 dni.', 'pamiec', [['tak', 'Tak, pamiętaj'], ['nie', 'Nie pamiętaj']], d?.drobiazgi ? 'tak' : 'nie'), oDrobiazgach = el('p', { className: 'drobny', textContent: 'Dzięki temu zapyta następnym razem: „A co tam u Burka?”. Zapisuje samo imię zwierzaka oraz ulubione jedzenie i zabawy. Zobaczysz je i usuniesz w „Ważnych dniach”. Imion ludzi i rozmów nie zapisuje.' });
  const oJezyku = el('p', { className: 'drobny', textContent: 'Pandziczek dalej mówi po polsku, a pod spodem pokazuje niemiecką podpowiedź. Na półce pojawią się rozmówki i słówka, które zachęcają do mówienia.', hidden: d?.jezyk !== 'de' }), jezyk = wybierak('W którym języku dziecku łatwiej mówić?', 'jezyk', [['pl', 'Po polsku'], ['de', 'Po niemiecku']], d?.jezyk || 'pl', (w) => { oJezyku.hidden = w !== 'de'; });
  const umie = Object.entries(d?.umie || {}), oTrudnosci = el('p', { className: 'drobny', textContent: umie.length && (d.trudnosc || 'auto') === 'auto' ? `Teraz zadania są na poziomie: ${Object.entries(DZIALY).map(([k, n]) => `${n} ${lat(poziomZadan(d.wiek, 'auto', d.umie[k]))}`).join(', ')}.` : 'Pandziczek zaczyna od wieku i sam dobiera trudność po odpowiedziach. Zapamięta ją na później, gdy pamięć jest włączona.' });
  const trudnosc = wybierak('Jak trudne mają być zadania?', 'trudnosc', [['auto', 'Dopasuj'], ['latwiej', 'Łatwiejsze'], ['wiek', 'Według wieku'], ['trudniej', 'Trudniejsze']], d?.trudnosc || 'auto');
  const f = el('form', { className: 'profil', noValidate: true }, ...(krotko ? [el('label', { className: 'pole' }, 'Imię', imie), powie, wiek, pamiec, el('details', { className: 'wiecej' }, el('summary', { textContent: 'Więcej: znaczek, trudność, język' }), el('div', {}, el('label', { className: 'pole' }, 'Jak wołać', wola), drobiazgi, oDrobiazgach, znak, trudnosc, oTrudnosci, jezyk, oJezyku))]
      : [el('div', { className: 'imiona' }, el('label', { className: 'pole' }, 'Imię', imie), el('label', { className: 'pole' }, 'Jak wołać', wola)), wiek, trudnosc, oTrudnosci, jezyk, oJezyku, znak, pamiec, drobiazgi, oDrobiazgach]),
    el('p', { className: 'drobny', textContent: `Imię możesz pominąć. Imię i ważne dni zostają ${dom ? 'w domowym komputerze' : 'na tym urządzeniu'} i nie trafiają do modelu AI.` }), blad,
    el('div', { className: 'rzad' }, el('button', { type: 'submit', className: 'glowny', textContent: 'Zapisz' }), ...(wroc ? [Object.assign(el('button', { type: 'button', textContent: 'Wróć' }), { onclick: wroc })] : [])), ...(usun ? [zPotwierdzeniem('Usuń profil', 'Na pewno usunąć profil i ważne dni?', async () => { try { await usun(); } catch (e) { blad.textContent = opisz(e); } }, 'link')] : []));
  for (const z of ['input', 'change']) f.addEventListener(z, () => { blad.textContent = ''; pewne = false; });
  f.addEventListener('submit', async (e) => {
    e.preventDefault(); const zle = imie.value.trim() && !czysteImie(imie.value) ? 'Wpisz samo imię, bez cyfr i znaków.' : wola.value.trim() && !czysteImie(wola.value) ? 'Wołacz to też samo imię, na przykład Zosiu.' : !wiek.wartosc ? 'Wybierz wiek dziecka.' : !pamiec.wartosc ? 'Wybierz, czy Pandziczek ma pamiętać ważne dni.' : ''; blad.textContent = zle; if (zle.startsWith('Wołacz')) wola.closest('details')?.setAttribute('open', ''); if (zle) return;
    const p = pamiec.wartosc === 'tak'; if (d && d.pamiec && !p && !pewne && (d.daty.length || Object.keys(d.misje).length)) { pewne = true; blad.textContent = 'To usunie zapisane dni i pieczątki. Naciśnij „Zapisz” jeszcze raz, żeby potwierdzić.'; return; }
    const b = f.querySelector('[type=submit]'); b.disabled = true; try { await zapisz({ imie: imie.value.trim(), wolacz: wola.value.trim(), wiek: Number(wiek.wartosc), jezyk: jezyk.wartosc, trudnosc: trudnosc.wartosc, pamiec: p, drobiazgi: drobiazgi.wartosc === 'tak', ...(znak.wartosc ? { znak: znak.wartosc } : {}) }); } catch (x) { blad.textContent = opisz(x); } b.disabled = false;
  });
  return f;
}

/** Ważne dni zapisane przez dziecko: podgląd, usuwanie i plik do kalendarza w telefonie. */
export function listaDni({ dziecko: d, usun, plik = null, opisz, opisDrobiazgu = (x) => x.klucz }) {
  const teraz = new Date(), ile = (w) => kiedyNastepnie(w, teraz)?.dni ?? 1e6, daty = [...d.daty].sort((a, b) => ile(a) - ile(b)), blad = el('p', { className: 'blad' }), k = el('div', { className: 'dni' });
  if (!d.pamiec) k.append(el('p', { textContent: 'Pamięć o ważnych dniach jest wyłączona. Włączysz ją w profilu dziecka.' }));
  else if (!daty.length) k.append(el('p', { textContent: 'Jeszcze pusto. Dziecko może powiedzieć na przykład: „Zapisz, że mama ma urodziny piętnastego marca”.' }));
  else {
    k.append(el('ul', {}, ...daty.map((w) => { const o = kartka(w, teraz); return el('li', {}, el('span', { className: 'kartka mala' }, el('i', { textContent: o.gora }), el('b', { textContent: o.srodek })), el('span', { className: 'opis' }, el('b', { textContent: w.co }), el('small', { textContent: o.kiedy })), zPotwierdzeniem('Usuń', 'Na pewno?', async () => { try { await usun(w.id); } catch (e) { blad.textContent = opisz(e); } })); })), blad);
    const a = el('a', { textContent: 'Dodaj do kalendarza w telefonie', download: 'kalendarzyk.ics' }); if (plik) a.href = plik; else { const adres = URL.createObjectURL(new Blob([ics(d.daty, teraz)], { type: 'text/calendar' })); a.href = adres; setTimeout(() => URL.revokeObjectURL(adres), 600000); }
    k.append(el('p', { className: 'drobny' }, 'Pandziczek przypomina dopiero wtedy, gdy ktoś go obudzi. Ważne terminy trzymajcie też u siebie. ', ...(document.documentElement.dataset.apk ? [] : [a])));
  }
  if (d.drobiazgi) k.append(el('h3', { textContent: 'Co wie o dziecku' }), ...(d.wie.length ? [el('ul', {}, ...d.wie.map((x) => el('li', {}, el('span', { className: 'opis' }, el('b', { textContent: opisDrobiazgu(x) })), zPotwierdzeniem('Usuń', 'Na pewno?', async () => { try { await usun(x.klucz, 'usun-drobiazg'); } catch (e) { blad.textContent = opisz(e); } }))))] : [el('p', { textContent: 'Jeszcze nic. Dziecko może powiedzieć na przykład: „Mam psa i nazywa się Burek”.' })]), el('p', { className: 'drobny', textContent: 'W rozmowie Pandziczek używa wpisów z ostatnich 90 dni. Starsze mogą zostać w profilu, aż je usuniesz. Do telefonu rodzica nie są wysyłane.' }));
  return k;
}
