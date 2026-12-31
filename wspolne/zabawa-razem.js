import { ODGLOSY } from '../tresci/zabawy.js';

// Polecenia „jak robi zegar” w rozmowie wciąż korzystają z pełnej listy.
export const ZWIERZETA = ODGLOSY.filter(([, kto]) => !['Zegar', 'Pociąg', 'Autko', 'Syrena'].includes(kto));

export const RAZEM = [
  ['🐧', 'Zrób z dorosłym pingwinie powitanie. Jedno macha łokciami, drugie robi to samo.'],
  ['🐶', 'Z dorosłym udawajcie pieski. Jeden piesek szczeka cicho, drugi odpowiada jeszcze ciszej.'],
  ['👀', 'Zamień się w lustro. Poproś dorosłego o śmieszną minę i zrób taką samą.'],
  ['🖍️', 'Narysuj kółko. Niech ktoś dorosły dorysuje uszy. Dorysuj resztę zwierzaka.'],
  ['🐱', 'Zamieńcie się z dorosłym w kotki. Pokażcie sobie, jak ziewa kotek.'],
].map(([o, t]) => ({ gr: 'ms', o, t }));
