// Co Pandziczek mówi, gdy odpowiedź układa model językowy: z domowego komputera albo z samego telefonu.
import { uprosc } from './tekst.js';
import { ZASTEPCZE } from './straznik.js';

// Krótkie zagajenia na czas myślenia: dziecko od razu wie, że Pandziczek usłyszał.
export const MYSLE = ['Hmmm, niech pomyślę...', 'Ooo, ciekawe pytanko! Już szukam w główce...', 'Chwileczkę, poprawię słuchaweczki i pomyślę...', 'Oj, to wymaga myślenia dwiema łapkami...', 'Czekaj, czekaj, już prawie mam...'];
export const PYTAM = 'Zapytam jeszcze dorosłego, czy dobrze to wytłumaczę.';
export function nastrojZ(t) {
  const u = uprosc(t);
  if (/hihi|haha/.test(u)) return ['smiech', 'chichot'];
  if (/nie wiem|nie jestem pewien|zapytaj|zapytajmy/.test(u)) return ['zdziwienie', 'glowka'];
  if (/przykro|smutno|rozumiem|boli|ostroznie|uwazaj/.test(u)) return ['troska', 'przechyl'];
  if (/^(ooo|wow|ojej|hurra)/.test(u)) return ['zdziwienie', 'podskok'];
  return [/!/.test(t) ? 'radosc' : 'pogoda', 'kiwnij'];
}
/** Dorosły pominął odpowiedź albo nie zdążył odpowiedzieć. */
export const ZAMIAST = { pomin: ZASTEPCZE[1], brak: 'Hmmm, zapytajmy o to razem mamę albo tatę!' };
