import { losujZabawe } from './zabawa-slowa.js';
import { scenka } from './zabawa-scenki.js';

const PODROZE = [
  {
    kadr: 'start', tekst: 'Dokąd polecimy naszą rakietą?', pytanie: 'Co spakujemy na taką wyprawę?',
    drogi: [
      ['Na Księżyc 🌙', { kadr: 'rakieta', tekst: 'Co zrobimy na Księżycu?', drogi: [
        ['Podskok 🐇', { kadr: 'skok', tekst: 'Hop! Zając już tam skacze. Moje uszy też podskakują!' }],
        ['Piknik 🍎', { kadr: 'piknik', tekst: 'Mamy kocyk i jabłka. A tu proszę, kosmiczny gość!' }],
      ] }],
      ['Na planetę 🪐', { kadr: 'planeta', tekst: 'Z czego zrobimy pierścień planety?', drogi: [
        ['Z gwiazd ⭐', { kadr: 'gwiazdy', tekst: 'Nasza planeta ma gwiezdny naszyjnik!' }],
        ['Z bułek 🥐', { kadr: 'bulki', tekst: 'Ale pachnie piekarnią! To chyba planeta Śniadanko.' }],
      ] }],
    ],
  },
  {
    kadr: 'morze', tekst: 'Kto popłynie z nami na wyspę?', pytanie: 'Jak nazwiemy naszą łódkę?',
    drogi: [
      ['Kotek 🐱', { kadr: 'kot', tekst: 'Co pokażemy kotkowi na wyspie?', drogi: [
        ['Muszlę 🐚', { kadr: 'muszla', tekst: 'Kotek miauknął do muszli. A z niej cichutkie miau!' }],
        ['Kłębek 🧶', { kadr: 'klebuszek', tekst: 'Kotek ciągnie nitkę. Oj, cała palma ma już sweterek!' }],
      ] }],
      ['Żółw 🐢', { kadr: 'zolw', tekst: 'Jak przywitamy żółwia?', drogi: [
        ['Machamy 👋', { kadr: 'machamy', tekst: 'Macham łapką, a on mi płetwą. Tak się witają marynarze z naszej bajki!' }],
        ['Prezent 🎁', { kadr: 'kwiat', tekst: 'Żółw dostał kwiatek. Nosi go na skorupie!' }],
      ] }],
    ],
  },
];

export function pogaduchy(m) {
  const x = losujZabawe(m, 'podroze', PODROZE);
  // Własny tekst zostaje w zwykłej ścieżce rozmowy z ochroną i obsługą zmiany tematu.
  const rozmowa = { r: 'To twoja wyprawa!', q2: x.pytanie, r2: 'Już sobie to wyobrażam. Dzięki za wspólną podróż!' };
  return scenka(m, { ...x, co: 'pogaduchy', rozmowa });
}
