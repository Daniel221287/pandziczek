// Widżet na ekranie telefonu (tylko aplikacja na Androida, android/…/Widzet.java): dorosły dodaje go jednym stuknięciem.
// Telefon dostaje od nas tylko grupę wieku i wygląd Pandziczka. Bez imienia, bez wieku w latach i bez postępów.
import { grupa } from './wspolne/dzieci.js';

const most = () => globalThis.PandziczekWidzet || null;
/** Mówi widżetowi, dla kogo są karteczki i czy Pandziczek nosi czapkę. Woła się przy każdej zmianie ustawień, a telefon sam pomija powtórki. */
export function widzetowi(stan, m = most()) { if (!m || !stan?.ust) return; try { m.ustaw(grupa(stan.ust.wiek), stan.wariantUst || stan.ust.wariant || 'auto'); } catch { /* starszy środek aplikacji */ } }
export const maWidzet = () => !!most();

export function stronaWidzetu({ S, el, strona }) {
  const m = most(); if (!m) return; const p = (t) => el('p', { textContent: t }), g = grupa(S.pol.stan.ust.wiek), info = el('p', { className: 'drobny' });
  const dodaj = el('button', { type: 'button', className: 'glowny', textContent: 'Dodaj na ekran telefonu' }), recznie = 'Przytrzymaj palec na pustym miejscu ekranu telefonu, wybierz „Widżety” i znajdź Pandziczka.';
  dodaj.addEventListener('click', () => { widzetowi(S.pol.stan, m); let ok = false; try { ok = m.dodaj(); } catch { /* niżej jest droga ręczna */ } info.textContent = ok ? 'Telefon zapyta teraz, czy dodać. Widżet pojawi się na jego ekranie głównym.' : recznie; });
  strona('Pandziczek na ekranie telefonu', p(`Co rano nowa karteczka: ${g === 'male' ? 'literka albo cyferka' : g === 'srednie' ? 'zagadka, angielskie słówko albo ciekawostka' : 'łamigłówka albo ciekawostka'}. Zmienia się sama razem z wiekiem dziecka.`),
    p('Po dwudziestej Pandziczek śpi i życzy dobrej nocy. Widżet nie wysyła powiadomień i nie namawia do zabawy, a stuknięcie tylko otwiera Pandziczka. Zabawę dalej zaczyna dorosły.'), ...(m.moze() ? [el('div', { className: 'rzad' }, dodaj)] : [p(recznie)]), info);
}
