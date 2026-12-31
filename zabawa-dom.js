import { GRY_BEZ_EKRANU, WIECZOR } from './wspolne/zabawa-bez-ekranu.js';
import { obrazkiDuetu } from './wspolne/zabawa-duet.js';
import { obrazek } from './obrazki3d.js';

const GRY = [
  ['teatr', 'Teatr cieni', 'Schattenspiel', '🎭'],
  ['detektyw', 'Detektyw', 'Detektiv', '🔍'],
  ['kanapki', 'Kanapki', 'Brotgesichter', '🥪'],
];

export function dodajRazem(polka, jezyk, graj) {
  function podpis(tag, pl, de) {
    const n = document.createElement(tag);
    n.textContent = pl;
    if (jezyk === 'de') {
      const t = document.createElement('small');
      t.lang = 'de'; t.textContent = de; n.append(t);
    }
    return n;
  }
  function dzial(kolor, tytul, de, gry) {
    const sekcja = document.createElement('section'), rzad = document.createElement('div');
    sekcja.className = 'dzial ' + kolor; rzad.className = 'rzad-zabaw duze';
    rzad.style.gridTemplateColumns = 'repeat(' + Math.min(3, gry.length) + ', minmax(0, 1fr))';
    for (const [id, pl, niemiecki, znak] of gry) {
      const b = document.createElement('button');
      b.type = 'button'; b.dataset.zabawa = id;
      b.append(obrazek(znak, 'przedmiot'), podpis('span', pl, niemiecki));
      b.addEventListener('click', () => graj(id));
      rzad.append(b);
    }
    sekcja.append(podpis('h2', tytul, de), rzad);
    return sekcja;
  }
  polka.querySelector('.rozmowa').after(
    dzial('palcem', 'Bawmy się razem', 'Zusammen spielen', GRY),
    dzial('dzien', 'We dwoje', 'Zu zweit', [
      ['ogrodek', 'Ogródek', 'Garten', '🌻'],
      ['duet', 'Echo', 'Echo', '👏'],
    ]),
    dzial('palcem', 'Pięć minut bez ekranu', 'Fünf Minuten ohne Bildschirm', GRY_BEZ_EKRANU),
    dzial('dzien', 'Wyciszenie · dziesięć minut', 'Abendruhe · zehn Minuten', [WIECZOR]));
}

function element(tag, attrs, ...dzieci) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  e.append(...dzieci);
  return e;
}

const kolko = (cx, cy, r, fill) => element('circle', { cx, cy, r, fill });
const sciezka = (d, fill, obrys = 'none', w = 2) => element('path', { d, fill, stroke: obrys, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
const deski = () => element('svg', { viewBox: '0 0 220 100', width: '100%', height: '100%' });

function aktor(d, znak, x, y, h) {
  const e = document.createElement('span');
  e.style.cssText = 'position:absolute;display:grid;place-items:center;line-height:1;transform:translate(-50%,-50%);filter:drop-shadow(0 .035em .025em #482d3533)';
  Object.assign(e.style, { left: x + '%', top: y + '%', fontSize: h / 61 + 'em' });
  e.append(obrazek(znak)); d.append(e);
  return e;
}

function teatr(d, k, spokoj) {
  const s = deski();
  d.style.background = 'radial-gradient(circle at 50% 45%, #fffbc9 7%, #ffc96a 48%, #bd643a 90%)';
  s.append(sciezka('M0 81H220V100H0Z', '#824144'), sciezka('M0 86H220 M0 94H220', 'none', '#b35947'));
  for (const transform of ['', 'translate(220 0) scale(-1 1)']) {
    s.append(element('g', { transform },
      sciezka('M0 0H63Q59 38 29 60L44 100H0Z', '#a0284b', '#741d41'),
      sciezka('M0 0H46Q43 43 23 62L29 98H0Z', '#d73755'),
      sciezka('M22 6Q24 42 13 59 M14 70L15 91', 'none', '#ff6570', 6),
      sciezka('M0 53Q18 61 34 58L34 65Q13 68 0 61Z', '#ffc949', '#893544')));
  }
  s.append(sciezka('M0 0H220V11Q192 24 165 9Q142 25 110 9Q79 25 55 9Q24 24 0 11Z', '#be264a', '#feae4d', 3));
  d.append(s);
  for (let x = 14; x < 97; x += 12) s.append(kolko(x * 2.2, 94, 2.7, '#ffe086'));
  const e = aktor(d, k.postac, 50, 52, 73);
  if (k.ruch === 'cien') e.style.filter = 'brightness(0) opacity(.87)';
  if (k.ruch === 'uklon' || k.ruch === 'taniec') {
    const pozycje = k.ruch === 'uklon' ? [0, -26, -26, -10] : [0, 15, -16, 15, -12];
    e.style.transformOrigin = '50% 86%';
    const klatki = pozycje.map(a => ({ transform: 'translate(-50%,-50%) rotate(' + a + 'deg)' }));
    e.style.transform = klatki.at(-1).transform;
    if (!spokoj) e.animate?.(klatki, { duration: 1450, easing: 'ease-in-out' });
    aktor(d, k.ruch === 'taniec' ? '✨' : '🌹', 69, 61, 29);
  }
  d.setAttribute('aria-label', k.ruch === 'cien' ? 'Cień zwierzątka na scenie' : 'Teatr cieni ' + k.postac);
}

function detektyw(d, k) {
  d.style.background = 'repeating-linear-gradient(45deg, #d2e8cd 0 11px, #c6e2c6 11px 22px)';
  const s = deski(), rzeczy = k.tropy || [k.cel];
  for (const [i, znak] of rzeczy.entries()) {
    const x = (i + 1) * 100 / (rzeczy.length + 1);
    s.append(kolko(x * 2.2, 52, k.cel ? 40 : 26, '#fff8d8'));
    aktor(d, znak, x, 52, k.cel ? 67 : 44);
  }
  d.prepend(s);
  aktor(d, k.koniec ? '⭐' : '🔍', k.cel ? 72 : 14, k.cel ? 63 : 27, 38);
  d.setAttribute('aria-label', 'Na planszy ' + rzeczy.join(' '));
}

function kanapki(d, { oczy, nos, mina }) {
  d.style.background = 'repeating-linear-gradient(90deg, #ffffff35 0 9px, transparent 9px 18px), repeating-linear-gradient(#ffb2a1 0 9px, #ff917e 9px 18px)';
  const s = deski(), braz = '#844520';
  s.append(element('ellipse', { cx: 110, cy: 52, rx: 88, ry: 47, fill: '#fff3da', stroke: '#71a7b0', 'stroke-width': 4 }),
    sciezka('M63 44C41 23 76 7 110 13C144 7 179 23 157 44L154 81Q154 89 143 89H77Q66 89 66 81Z', '#ffdf91', '#ba5d2f', 6));
  if (oczy) for (const x of [88, 132]) {
    const kolory = { ogorek: ['#409553', '#c4e979'], pomidor: ['#e54443', '#ff8b67'], jajko: ['#fffcf0', '#ffbd28'] }[oczy];
    s.append(kolko(x, 40, 15, kolory[0]), kolko(x, 40, 11, kolory[1]));
    if (oczy !== 'jajko') for (let i = 0; i < 6; i++) s.append(kolko(x + 8.5 * Math.cos(i * Math.PI / 3), 40 + 8.5 * Math.sin(i * Math.PI / 3), 1.4, '#fff4af'));
    s.append(kolko(x, 40, 5, braz), kolko(x + 1.5, 38, 1.8, 'white'));
  }
  if (nos === 'ser') s.append(sciezka('M102 60L110 48L119 60Z', '#ffcf2d', '#df8b1a'), kolko(110, 56, 2, '#de8a00'));
  if (nos === 'marchew') s.append(sciezka('M106 50Q113 48 114 54L109 64Z', '#ff8b2f', '#dc6127'));
  if (mina === 'zdziwienie') s.append(kolko(110, 75, 8, '#b72e3a'), kolko(110, 75, 4, '#622b32'));
  if (mina === 'usmiech') s.append(sciezka('M91 68Q110 94 129 68Q111 77 91 68Z', '#e43536', '#ac3939'));
  if (mina === 'wasy') s.append(sciezka('M110 70Q102 60 94 70T81 69Q86 86 110 76Q134 86 139 69Q134 79 126 70T110 70Z', braz));
  d.append(s);
  d.setAttribute('aria-label', 'Kanapka' + (oczy ? ' z oczami' : '') + (nos ? ' i nosem' : '') + (mina ? ', gotowa' : ''));
}

function ogrodek(d, s, w) {
  const [kwiat, dom, gosc, niebo] = w;
  d.style.background = niebo === 1 ? 'linear-gradient(#263769, #9780e4)' : 'linear-gradient(#76d7f0, #fff5c3)';
  if (niebo === 0) {
    ['#f86577', '#ffb444', '#fff8a4', '#91e877', '#659efa', '#b791ed'].forEach((kolor, i) => {
      const r = 62 - i * 5;
      s.append(sciezka('M' + (122 - r) + ' 69a' + r + ' ' + r + ' 0 0 1 ' + (2 * r) + ' 0', 'none', kolor, 5));
    });
  } else if (niebo === 1) {
    for (const [x, y] of [[73, 21], [107, 34], [137, 15], [182, 25], [202, 9]]) {
      s.append(element('g', { transform: 'translate(' + x + ' ' + y + ')' },
        sciezka('M0 -7L2 -2L7 0L2 2L0 7L-2 2L-7 0L-2 -2Z', '#fff6a2')));
    }
  }
  s.append(sciezka('M0 65Q65 26 150 66Q185 40 220 50V100H0Z', '#83c97a'));
  for (let x = 0; x <= 220; x += 16) {
    s.append(sciezka('M' + x + ' 82v-24l5 -5l5 5v24Z', '#fdf2d3', '#ceb594', 1));
  }
  s.append(sciezka('M0 65H220', 'none', '#f8e6bf', 5), sciezka('M0 72Q55 62 110 72T220 70V100H0Z', '#bdeb6c'));
  if (dom === 0) {
    s.append(element('ellipse', { cx: 164, cy: 77, rx: 46, ry: 14, fill: '#3ab9d1', stroke: '#f7f8bd', 'stroke-width': 3 }),
      sciezka('M140 75q6 -3 12 0t12 0M168 81q6 -3 12 0t12 0', 'none', '#cffbff'));
  }
  if (dom === 1) aktor(d, '🏠', 76, 52, 73);
  aktor(d, kwiat === undefined ? '🌱' : kwiat ? '🌻' : '🌷', 27, 59, kwiat === undefined ? 44 : 74);
  if (gosc !== undefined) aktor(d, gosc ? '🐌' : '🦋', 48, gosc ? 75 : 40, 45);
}

function weDwoje(d, k, spokoj) {
  const s = deski(), w = k.wybrane, pola = obrazkiDuetu[k.gra];
  d.append(s);
  const rola = { slonko: 'Słonko', chmurka: 'Chmurka', razem: 'Razem' }[k.kto];
  const wybrane = w.map((n, i) => pola[i][n].split(' '));
  d.setAttribute('aria-label', [rola, ...wybrane.map(([n]) => n)].join(', '));
  if (k.gra === 'ogrodek') ogrodek(d, s, w);
  else {
    d.style.background = 'linear-gradient(160deg, #392a76, #7a68b7)';
    for (let i = 0; i < pola.length; i++) {
      const x = 32 + 52 * i, teraz = i === w.length;
      s.append(element('rect', { x: x - 23, y: 41, width: 46, height: 50, rx: 12,
        fill: w.length > i ? '#fff4df' : '#3d3177', stroke: teraz ? '#ffdf62' : '#a9a0d4', 'stroke-width': teraz ? 4 : 1 }));
      if (teraz) s.append(kolko(x, 66, 6, '#ffdf62'));
      if (w.length <= i) continue;
      const e = aktor(d, wybrane[i][1], x / 2.2, 66, 44);
      if (!spokoj && k.kto === 'razem') {
        e.animate?.([0, -16, 0].map(y => ({ transform: 'translate(-50%, ' + (y - 50) + '%)' })),
          { duration: 450, delay: i * 480, easing: 'ease-in-out' });
      }
    }
  }
  const oba = k.kto === 'razem', echo = k.gra === 'duet';
  const x = echo ? 110 : oba ? 30 : 21;
  s.append(element('rect', { x: x - (oba ? 27 : 17), y: 3, width: oba ? 54 : 34, height: 32, rx: 15,
    fill: k.kto === 'chmurka' ? '#78bef7' : '#fff1aa', stroke: '#fff', 'stroke-width': 2 }));
  if (k.kto !== 'chmurka') aktor(d, '☀️', (x - (oba ? 10 : 0)) / 2.2, 19, 31);
  if (k.kto !== 'slonko') aktor(d, '☁️', (x + (oba ? 10 : 0)) / 2.2, 19, 31);
}

export function pokazDom(d, kadr, spokoj) {
  if (kadr.gra === 'ogrodek' || kadr.gra === 'duet') weDwoje(d, kadr, spokoj);
  if (kadr.gra === 'teatr') teatr(d, kadr, spokoj);
  if (kadr.gra === 'detektyw') detektyw(d, kadr);
  if (kadr.gra === 'kanapki') kanapki(d, kadr);
}
