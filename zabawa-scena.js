// Mała scenografia w dymku. Obrazki są w lokalnej paczce, a klocki składamy z SVG.
import { pokazDom } from './zabawa-dom.js';
import { obrazek } from './obrazki3d.js';

const DZIEŃ = 'linear-gradient(#89d6ff 0%, #fff1bd 77%, #93d49e 78%, #68b58e)';
const NOC = 'radial-gradient(ellipse at 70% 108%, #ad87cc, #504896 60%, #292d61)';
const POKOJ = 'linear-gradient(#fbe6cb, #ffecca 76%, #e8ba86 76%, #f8d29a)';
const SCENY = {
  start: ['Rakieta między planetą a Księżycem', NOC, ['🌙', 19, 34, 45], ['🚀', 47, 51, 74], ['🪐', 79, 45, 54]],
  rakieta: ['Lot na Księżyc', NOC, ['🚀', 30, 55, 55], ['🌙', 64, 46, 74]],
  skok: ['Księżycowy zajączek', NOC, ['🌙', 43, 53, 78], ['🐇', 59, 38, 48], ['✨', 77, 41, 28]],
  piknik: ['Piknik z kosmitą', NOC, ['🌙', 23, 33, 39], ['🍎', 45, 70, 38], ['👽', 65, 53, 62]],
  planeta: ['Lot w stronę planety', NOC, ['🚀', 28, 62, 54], ['🪐', 63, 42, 78]],
  gwiazdy: ['Planeta otoczona gwiazdami', NOC, ['🪐', 50, 50, 80], ['⭐', 28, 68, 34], ['⭐', 75, 35, 38], ['⭐', 51, 55, 23]],
  bulki: ['Planeta otoczona rogalikami', NOC, ['🪐', 50, 50, 80], ['🥐', 28, 68, 36], ['🥐', 75, 35, 38], ['🥐', 51, 55, 28]],
  morze: ['Łódka płynie do palmy', DZIEŃ, ['🌴', 78, 42, 72], ['⛵', 36, 51, 76], ['🌊', 18, 75, 44]],
  kot: ['Koci marynarz', DZIEŃ, ['🐱', 63, 54, 60], ['⛵', 33, 50, 72]],
  muszla: ['Kotek i muszla', DZIEŃ, ['🐱', 38, 48, 69], ['🐚', 67, 63, 48]],
  klebuszek: ['Włóczka na palmie', DZIEŃ, ['🐱', 26, 62, 45], ['🌴', 62, 49, 80], ['🧶', 59, 56, 49]],
  zolw: ['Żółw i żaglówka', DZIEŃ, ['🐢', 62, 59, 62], ['⛵', 28, 45, 64]],
  machamy: ['Powitanie żółwia', DZIEŃ, ['🐢', 63, 53, 71], ['👋', 30, 47, 56]],
  kwiat: ['Żółw z kwiatkiem', DZIEŃ, ['🐢', 50, 59, 74], ['🌸', 55, 25, 38]],
  // Opis, tło, obrazki jako [znak, środek w poziomie, w pionie, wysokość, obrót].
  banan: ['Kapelusz i banan', POKOJ, ['🎩', 26, 60, 53, -15], ['🍌', 61, 43, 82, 15], ['✨', 83, 25, 30]],
  skarpeta: ['Skarpetka i banan', POKOJ, ['🍌', 30, 66, 49], ['🧦', 60, 47, 86, 21]],
  korona: ['Korona i banan', POKOJ, ['🍌', 50, 67, 59, -10], ['👑', 55, 27, 56, 12]],
  prezent: ['Balon nad otwartym pudełkiem', DZIEŃ, ['📦', 41, 71, 51], ['🎈', 57, 34, 69, 13], ['✨', 72, 39, 26]],
  noc: ['Balonik na nocnym niebie', NOC, ['🌙', 65, 49, 67], ['🎈', 35, 44, 66, -22], ['✨', 82, 26, 28]],
  laka: ['Balonik wśród kwiatów', DZIEŃ, ['🌸', 26, 72, 43], ['🌻', 71, 63, 66], ['🎈', 49, 47, 74]],
  rozsypane: ['Rozsypane klocki', POKOJ, ['💥', 50, 27, 49]],
  wieza: ['Wieża z klocków', POKOJ, ['✨', 73, 33, 38]],
  gwiazda: ['Gwiazda na wieży', NOC, ['⭐', 50, 20, 42]],
  zamek: ['Korona na wieży', POKOJ, ['👑', 50, 21, 48]],
  razem: ['Dwa misie siedzą obok siebie', DZIEŃ, ['🧸', 37, 57, 71, 10], ['🧸', 64, 56, 74, -10], ['💛', 50, 22, 32]],
};

function klocki(r, rozrzucone) {
  const svg = (tag, attrs) => {
    const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    return e;
  };
  const s = svg('svg', { viewBox: '0 0 220 100', width: '100%', height: '100%' });
  const pozycje = rozrzucone ? [[60, 69, 0], [166, 69, 0], [137, 67, 17], [40, 46, -21], [89, 69, 0], [113, 65, -19]]
    : [[85, 76], [110, 76], [135, 76], [97.5, 58], [122.5, 58], [110, 40]];
  s.append(svg('ellipse', { cx: 110, cy: 85, rx: rozrzucone ? 90 : 49, ry: 6, fill: '#482f4826' }));
  pozycje.forEach(([x, y, a = 0], i) => {
    const g = svg('g', { transform: 'translate(' + x + ' ' + y + ') rotate(' + a + ')' });
    g.append(svg('rect', { x: -12, y: -9, width: 24, height: 18, rx: 3, fill: ['#ffb537', '#ea7068', '#42b6ae', '#98b7ff', '#f593af', '#ffd362'][i], stroke: '#834450', 'stroke-width': 1.25 }),
      svg('path', { d: 'M-8 -5H8', stroke: '#ffffff8a', 'stroke-width': 2.5, 'stroke-linecap': 'round' }));
    s.append(g);
  });
  r.append(s);
}

export function pokazScene(r, kadr, spokoj) {
  const [opis, tlo, ...rzeczy] = kadr.gra ? [kadr.gra] : SCENY[kadr];
  const d = document.createElement('div');
  d.setAttribute('role', 'img'); d.setAttribute('aria-label', opis); d.dataset.scena = kadr.gra || kadr;
  d.style.cssText = 'position:relative;overflow:hidden;margin:0 auto .08em;width:4.4em;max-width:100%;height:2em;border-radius:.32em;box-shadow:inset 0 0 0 2px #50391d0a';
  if (kadr.gra) pokazDom(d, kadr, spokoj);
  else d.style.background = tlo;
  if (['rozsypane', 'wieza', 'gwiazda', 'zamek'].includes(kadr)) klocki(d, kadr === 'rozsypane');
  for (const [znak, x, y, wys, obrot = 0] of rzeczy) {
    const b = document.createElement('span');
    b.style.cssText = 'position:absolute;display:grid;place-items:center;line-height:1;filter:drop-shadow(0 .035em .025em #59362a30)';
    Object.assign(b.style, { left: x + '%', top: y + '%', fontSize: wys / 50 + 'em', transform: 'translate(-50%,-50%) rotate(' + obrot + 'deg)' });
    b.append(obrazek(znak)); d.append(b);
  }
  r.className = ''; r.replaceChildren(d); r.hidden = false;
  if (!spokoj) d.animate?.([{ opacity: .4, transform: 'translateY(5px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 230, easing: 'ease-out' });
}
