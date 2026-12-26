// Treść kartek do druku: które pole w kolorowance ma jaki kolor i co jest w tajnej wiadomości.
const od = (a, b, k = 1) => Array.from({ length: Math.floor((b - a) / k) + 1 }, (_, i) => a + i * k);
/** Kolorowanki z liczbami: { rysunek: { farba: [numery pól z listy p] } }. Pole, którego tu nie ma, zostaje białe. */
export const POLA_KOLORY = {
  motyl: { pomaranczowy: [0, 1], zolty: [2, 3], niebieski: [4, 5], czerwony: [6, 7], brazowy: [8, 9] },
  rybka: { pomaranczowy: [3], czerwony: [0, 1, 2], zolty: [4], niebieski: [5] },
  kwiatek: { rozowy: od(3, 8), zolty: [9], zielony: [0, 1, 2] },
  domek: { zolty: [0, 7], czerwony: [3, 1], pomaranczowy: [2], brazowy: [4], niebieski: [5, 6], zielony: [8] },
  autko: { czerwony: [0, 1], niebieski: [2, 3], czarny: [4, 5], zolty: [8] },
  rakieta: { czerwony: [1, 2, 4], niebieski: [5, 6], pomaranczowy: [0], zolty: [7] },
  zolw: { zielony: [0, 1, 2], brazowy: [4], zolty: [5], pomaranczowy: [6, 7], czerwony: [8] },
  slimak: { zolty: [0], czerwony: [1, 3], pomaranczowy: [2, 4] },
  tort: { rozowy: [4, 5], brazowy: [2, 3], pomaranczowy: [1], niebieski: [6], czerwony: [0] },
  sowa: { brazowy: [0], pomaranczowy: [1, 2, 8, 9, 10], zolty: [3], niebieski: [4, 5], czarny: [6, 7] },
  balwan: { czerwony: [4, 5], niebieski: [3], zolty: [2], pomaranczowy: [6] },
  choinka: { zielony: [1, 2, 3], zolty: [4], czerwony: [5, 7, 9, 11], niebieski: [6, 8, 10, 12], brazowy: [0] },
  zamek: { zielony: [0], niebieski: [5, 6, 15, 16], zolty: [1, 2, 14], pomaranczowy: [3, 4], brazowy: [7], czerwony: [12, 13, 8, 9, 10, 11] },
  smok: { zielony: [10, 3, 0], zolty: [4, 13], czerwony: [2], pomaranczowy: [1, 5, 6, 7, 8, 9], fioletowy: [14, 15] },
  'mandala-kwiat': { niebieski: od(0, 11, 2), fioletowy: od(1, 11, 2), rozowy: od(12, 23), zolty: od(24, 35), pomaranczowy: od(36, 41), czerwony: [48] },
  'mandala-gwiazda': { niebieski: od(0, 15, 2), zielony: od(1, 15, 2), zolty: od(16, 23), pomaranczowy: od(32, 39), czerwony: od(40, 47), fioletowy: od(24, 31), rozowy: [56, ...od(48, 55)] },
};
/** [od ilu lat, wiadomość]. Same miłe rzeczy do zrobienia bez ekranu, bez kosztów i bez wychodzenia samemu z domu. */
export const SZYFRY = [
  [7, 'NARYSUJ SMOKA'], [7, 'UPIECZCIE RAZEM CIASTO'], [7, 'POWIEDZ KOMUŚ COŚ MIŁEGO'], [7, 'ZBUDUJ BAZĘ Z KOCÓW'], [7, 'ZRÓB KOMUŚ LAURKĘ'], [7, 'OPOWIEDZ MI BAJKĘ'],
  [9, 'NARYSUJ MAPĘ SWOJEGO POKOJU'], [9, 'ZAGRAJCIE RAZEM W PLANSZÓWKĘ'], [9, 'ZAPYTAJ BABCIĘ O JEJ SZKOŁĘ'], [9, 'WYMYŚL WŁASNY SZYFR I DAJ GO KOMUŚ'], [10, 'HASŁA NIE PODAJEMY NAWET KOLEDZE Z KLASY'], [10, 'AI TEŻ SIĘ MYLI WIĘC SPRAWDZAJ'],
];
export const ZNAKI_SZYFRU = [...'🐼🍎⭐🌙🐟🚗🎈🍄🌈🐸🔑🎲🍌🐝🚀🌻🎁🦊⚽🐙🍓🐢🎵🧀🐘☂🍪🐌🌵🏠🍕🐧'].map((z) => (z === '☂' ? '☂️' : z));
