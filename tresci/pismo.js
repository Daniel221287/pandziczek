// Kształty do pisania palcem po śladzie: litery drukowane, cyfry i szlaczki. Każda kreska jest osobno, w takiej kolejności i w tę stronę, w jaką się ją rysuje.
// Pole litery: góra wielkiej litery to 0, góra małej 40, linia, na której stoi, 100, a ogonki schodzą do 135. „E cx cy rx ry od do” to łuk w stopniach (0 w prawo, 90 w dół).
// To litery drukowane, jak w pierwszych książeczkach. Pisma łączonego uczy szkoła, w zeszycie i ołówkiem.
const ogon = (x) => `M${x} 100 C${x - 11} 106 ${x - 13} 123 ${x + 3} 120`;
const kr = (x, y) => `M${x + 7} ${y} L${x - 6} ${y + 15}`;

const WIELKIE = {
  A: ['M42 0 L4 100', 'M42 0 L80 100', 'M18 63 L66 63'],
  B: ['M6 0 L6 100', 'M6 0 L30 0 E30 24 25 24 -90 90 L6 48 L34 48 E34 74 28 26 -90 90 L6 100'],
  C: ['E46 50 42 50 -48 -312'], D: ['M6 0 L6 100', 'M6 0 L26 0 E26 50 48 50 -90 90 L6 100'],
  E: ['M6 0 L6 100', 'M6 0 L58 0', 'M6 48 L50 48', 'M6 100 L58 100'], F: ['M6 0 L6 100', 'M6 0 L58 0', 'M6 48 L50 48'],
  G: ['E46 50 42 50 -48 -360 L54 50'], H: ['M6 0 L6 100', 'M66 0 L66 100', 'M6 48 L66 48'], I: ['M6 0 L6 100'],
  J: ['M44 0 L44 72 C44 110 8 108 4 80'], K: ['M6 0 L6 100', 'M62 0 L6 58', 'M26 38 L66 100'], L: ['M6 0 L6 100 L56 100'], Ł: ['M16 0 L16 100 L66 100', 'M0 66 L38 36'],
  M: ['M6 0 L6 100', 'M6 0 L45 68 L84 0 L84 100'], N: ['M6 0 L6 100', 'M6 0 L68 100 L68 0'], O: ['E48 50 44 50 -90 -450'],
  P: ['M6 0 L6 100', 'M6 0 L34 0 E34 27 27 27 -90 90 L6 54'], R: ['M6 0 L6 100', 'M6 0 L33 0 E33 26 26 26 -90 90 L6 52', 'M30 52 L62 100'],
  S: ['M60 18 C52 -6 6 -8 6 25 C6 56 62 44 62 74 C62 108 10 108 2 80'], T: ['M36 0 L36 100', 'M0 0 L72 0'], U: ['M6 0 L6 62 C6 113 66 113 66 62 L66 0'],
  W: ['M0 0 L25 100 L50 12 L75 100 L100 0'], Y: ['M4 0 L36 52', 'M68 0 L36 52 L36 100'], Z: ['M4 0 L64 0 L4 100 L66 100'],
};
const MALE = {
  a: ['E32 70 28 30 -40 -400', 'M60 40 L60 100'], b: ['M6 0 L6 100', 'E34 70 28 30 180 540'], c: ['E32 70 28 30 -48 -312'], d: ['E32 70 28 30 -40 -400', 'M60 0 L60 100'],
  e: ['M5 70 L59 70 E32 70 27 30 0 -310'], f: ['M48 8 C36 -6 20 0 20 24 L20 100', 'M2 40 L42 40'], g: ['E32 70 28 30 -40 -400', 'M60 40 L60 110 C60 140 16 142 8 120'],
  h: ['M6 0 L6 100', 'M6 66 C12 32 54 30 54 64 L54 100'], i: ['M6 40 L6 100', '.6 18'], j: ['M28 40 L28 112 C28 136 12 139 2 129', '.28 18'], k: ['M6 0 L6 100', 'M48 40 L6 78', 'M21 65 L52 100'],
  l: ['M6 0 L6 82 C6 98 15 102 25 97'], ł: ['M16 0 L16 82 C16 98 25 102 35 97', 'M0 62 L34 38'], m: ['M6 40 L6 100', 'M6 66 C12 32 45 30 45 62 L45 100', 'M45 66 C51 32 84 30 84 62 L84 100'],
  n: ['M6 40 L6 100', 'M6 66 C12 32 54 30 54 64 L54 100'], o: ['E34 70 30 30 -90 -450'], p: ['M6 40 L6 135', 'E34 70 28 30 180 540'], r: ['M6 40 L6 100', 'M6 66 C10 42 28 35 42 45'],
  s: ['M46 52 C38 34 6 36 6 54 C6 74 47 66 47 84 C47 106 8 104 2 88'], t: ['M20 8 L20 80 C20 98 30 102 42 95', 'M2 40 L40 40'], u: ['M6 40 L6 74 C6 110 54 108 54 74', 'M54 40 L54 100'],
  w: ['M0 40 L19 100 L38 48 L57 100 L76 40'], y: ['M4 40 L31 100', 'M58 40 L16 135'], z: ['M4 40 L48 40 L4 100 L50 100'],
};
const CYFRY = {
  0: ['E32 50 28 50 -90 -450'], 1: ['M4 34 L36 0 L36 100'], 2: ['M6 28 C6 -10 60 -10 60 27 C60 54 24 72 4 100 L62 100'],
  3: ['M6 14 C18 -8 56 -4 55 24 C54 42 40 48 26 48 C46 48 61 56 60 75 C58 108 12 108 2 84'], 4: ['M40 0 L4 66 L66 66', 'M48 38 L48 100'],
  5: ['M14 0 L9 46 C24 32 61 34 61 68 C61 106 14 108 2 86', 'M14 0 L56 0'], 6: ['M50 2 C22 12 4 42 4 70 E32 70 28 30 180 -180'], 7: ['M4 0 L62 0 L24 100', 'M20 50 L60 50'],
  8: ['M52 18 C44 -7 7 -5 9 24 C11 50 60 46 60 75 C60 109 4 109 4 75 C4 48 55 48 54 24 Q54 20 52 18'], 9: ['E32 30 28 30 0 -360 C60 62 50 88 28 100'],
};
Object.assign(WIELKIE, { Ą: [...WIELKIE.A, ogon(80)], Ć: [...WIELKIE.C, kr(50, -30)], Ę: [...WIELKIE.E, ogon(56)], Ń: [...WIELKIE.N, kr(37, -28)], Ó: [...WIELKIE.O, kr(50, -30)], Ś: [...WIELKIE.S, kr(34, -30)], Ź: [...WIELKIE.Z, kr(35, -28)], Ż: [...WIELKIE.Z, '.35 -20'] });
Object.assign(MALE, { ą: [...MALE.a, ogon(60)], ć: [...MALE.c, kr(35, 12)], ę: [...MALE.e, ogon(44)], ń: [...MALE.n, kr(31, 12)], ó: [...MALE.o, kr(35, 12)], ś: [...MALE.s, kr(26, 12)], ź: [...MALE.z, kr(27, 12)], ż: [...MALE.z, '.27 18'] });
export const ZNAKI = { ...WIELKIE, ...MALE, ...CYFRY };

const powtorz = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join(' ');
/** Szlaczki: [kreski, jak nazwać, co powiedzieć, obrazek]. Łuki, pętelki, fale, owale i zygzaki to początki liter. */
export const SZLACZKI = {
  deszcz: [[0, 1, 2, 3, 4].map((i) => `M${10 + i * 40} 4 L${10 + i * 40} 96`), 'deszczyk', 'Pada deszczyk! Rysuj kropelki z góry na dół.', '🌧️'],
  drozki: [[0, 1, 2].map((i) => `M4 ${14 + i * 36} L176 ${14 + i * 36}`), 'proste drogi', 'Autko jedzie prosto. Poprowadź je od początku do końca drogi.', '🚗'],
  gory: [[`M2 90 ${powtorz(4, (i) => `L${24 + i * 44} 12 L${46 + i * 44} 90`)}`], 'góry', 'To są góry! W górę, w dół, i jeszcze raz.', '⛰️'],
  fale: [[`M2 50 ${powtorz(4, (i) => `C${17 + i * 44} ${i % 2 ? 104 : -4} ${31 + i * 44} ${i % 2 ? 104 : -4} ${46 + i * 44} 50`)}`], 'fale', 'Popłyniemy po falach. Powolutku, w górę i w dół.', '🌊'],
  skoki: [[`M2 88 ${powtorz(4, (i) => `C${2 + i * 44} -4 ${46 + i * 44} -4 ${46 + i * 44} 88`)}`], 'skoki żabki', 'Żabka skacze! Hop, i na ziemię, hop, i na ziemię.', '🐸'],
  petelki: [[`M2 86 ${powtorz(3, (i) => `C${50 + i * 56} 86 ${60 + i * 56} 8 ${36 + i * 56} 8 C${12 + i * 56} 8 ${22 + i * 56} 86 ${64 + i * 56} 86`)}`], 'pętelki', 'Samolocik robi pętelki. Leć za nim paluszkiem!', '✈️'],
  slimak: [['M58 52 C58 40 40 40 40 54 C40 76 76 76 76 50 C76 18 22 18 22 54 C22 98 96 98 96 50 C96 34 90 20 80 10'], 'domek ślimaka', 'Ślimak ma domek zakręcony w kółko. Zacznij od środka!', '🐌'],
  slonko: [['E50 50 30 30 -90 -450', ...[-90, -30, 30, 90, 150, 210].map((a) => { const [c, s] = [Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180)].map((x) => Math.round(x * 100) / 100); return `M${50 + 40 * c} ${50 + 40 * s} L${50 + 58 * c} ${50 + 58 * s}`; })], 'słoneczko', 'Narysujemy słoneczko! Najpierw kółko, a potem promyki.', '☀️'],
  serce: [['M50 30 C38 -4 2 6 4 36 C6 62 34 78 50 96 C66 78 94 62 96 36 C98 6 62 -4 50 30'], 'serduszko', 'To będzie serduszko. Zacznij u góry, na środku.', '❤️'],
  domek: [['M12 48 L12 98 L88 98 L88 48', 'M2 52 L50 4 L98 52', 'M40 98 L40 68 L60 68 L60 98'], 'domek', 'Budujemy domek! Najpierw ściany, potem dach, a na końcu drzwi.', '🏠'],
};

/** Słowo do litery: [słowo, obrazek, 1 gdy litera stoi w środku]. */
export const SLOWA_LITER = {
  A: ['arbuz', '🍉'], Ą: ['wąż', '🐍', 1], B: ['banan', '🍌'], C: ['cytryna', '🍋'], Ć: ['ćwierkać', '🐦'], D: ['domek', '🏠'], E: ['elf', '🧝'], Ę: ['gęś', '🪿', 1], F: ['foka', '🦭'], G: ['gitara', '🎸'], H: ['helikopter', '🚁'], I: ['indyk', '🦃'],
  J: ['jabłko', '🍎'], K: ['kotek', '🐱'], L: ['lis', '🦊'], Ł: ['łyżka', '🥄'], M: ['małpa', '🐵'], N: ['nosek', '👃'], Ń: ['koń', '🐴', 1], O: ['owca', '🐑'], Ó: ['wóz', '🚒', 1], P: ['panda', '🐼'], R: ['ryba', '🐟'],
  S: ['sowa', '🦉'], Ś: ['ślimak', '🐌'], T: ['tort', '🎂'], U: ['ucho', '👂'], W: ['wieloryb', '🐳'], Y: ['syrena', '🧜‍♀️', 1], Z: ['zebra', '🦓'], Ź: ['źrebak', '🐴'], Ż: ['żaba', '🐸'],
};
/** Krótkie słowa do napisania w całości. */
export const DO_SLOW = [['kot', '🐱'], ['dom', '🏠'], ['lis', '🦊'], ['nos', '👃'], ['miś', '🧸'], ['ser', '🧀'], ['oko', '👁️'], ['lew', '🦁'], ['krab', '🦀'], ['koń', '🐴'], ['wąż', '🐍'], ['las', '🌲'], ['sok', '🧃']];

const KROK = 2, R = Math.PI / 180;
/** Jedna kreska jako punkty co dwie jednostki: [[x, y], …]. Kropka to jeden punkt. */
export function punkty(d) {
  if (d[0] === '.') { const [x, y] = d.slice(1).trim().split(' ').map(Number); return [[x, y]]; }
  const l = []; let p = null; const dodaj = (q) => { l.push(q); p = q; };
  for (const [, c, liczby] of d.matchAll(/([MLCQE])([^MLCQE]*)/g)) {
    const n = liczby.trim().split(/[\s,]+/).map(Number);
    if (c === 'M') { dodaj([n[0], n[1]]); continue; }
    const f = c === 'L' ? ((a) => (t) => [a[0] + (n[0] - a[0]) * t, a[1] + (n[1] - a[1]) * t])(p) : c === 'E' ? (t) => { const k = (n[4] + (n[5] - n[4]) * t) * R; return [n[0] + n[2] * Math.cos(k), n[1] + n[3] * Math.sin(k)]; }
      : c === 'Q' ? ((a) => (t) => [0, 1].map((i) => (1 - t) ** 2 * a[i] + 2 * (1 - t) * t * n[i] + t * t * n[i + 2]))(p) : ((a) => (t) => [0, 1].map((i) => (1 - t) ** 3 * a[i] + 3 * (1 - t) ** 2 * t * n[i] + 3 * (1 - t) * t * t * n[i + 2] + t ** 3 * n[i + 4]))(p);
    const ile = c === 'L' ? 1 : 96, gesto = Array.from({ length: ile + 1 }, (_, i) => f(i / ile)); if (!p) dodaj(gesto[0]);
    let zapas = 0; for (let i = 1; i < gesto.length; i++) { const [a, b] = [gesto[i - 1], gesto[i]], dl = Math.hypot(b[0] - a[0], b[1] - a[1]); let s = KROK - zapas; for (; s <= dl; s += KROK) dodaj([a[0] + (b[0] - a[0]) * s / dl, a[1] + (b[1] - a[1]) * s / dl]); zapas = dl - (s - KROK); }
    const k = gesto.at(-1), o = l.at(-1); if (Math.hypot(k[0] - o[0], k[1] - o[1]) > .4) dodaj(k); else { l[l.length - 1] = k; p = k; }
  }
  return l;
}
const ODSTEP = 26;
/** Znak, słowo albo szlaczek jako kreski z punktami i ramka: { kreski: [[[x, y], …], …], ramka: [x0, y0, x1, y1], linie }. Null, gdy nie znamy kształtu. */
export function ksztalt(co) {
  const szl = SZLACZKI[co]; let kreski = [];
  if (szl) kreski = szl[0].map(punkty); else { let x = 0; for (const z of co) { if (!ZNAKI[z]) return null; const k = ZNAKI[z].map(punkty), l = Math.min(...k.flat().map((p) => p[0])), pr = Math.max(...k.flat().map((p) => p[0])); for (const s of k) kreski.push(s.map(([a, b]) => [a - l + x, b])); x += pr - l + ODSTEP; } }
  const p = kreski.flat(), xs = p.map((q) => q[0]), ys = p.map((q) => q[1]);
  return { kreski, linie: !szl, ramka: [Math.min(...xs), Math.min(szl ? Infinity : 0, ...ys), Math.max(...xs), Math.max(szl ? -Infinity : 100, ...ys)] };
}
