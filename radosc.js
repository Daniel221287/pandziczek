// Radość na ekranie: tylko jako odpowiedź na to, co zrobiło dziecko. Nic nie mruga samo z siebie, nic nie woła do powrotu.
// Przy „Spokojniejszych ruchach” i ustawieniu „mniej ruchu” w telefonie nie dzieje się tu nic.
const KOLORY = ['#e58baa', '#ffd479', '#a9d8ef', '#b9dfa4', '#fffdf9', '#c8232c'];
const KSZTALTY = {
  serce: (c) => { c.moveTo(0, .45); c.bezierCurveTo(-.9, -.15, -.45, -.75, 0, -.28); c.bezierCurveTo(.45, -.75, .9, -.15, 0, .45); },
  gwiazdka: (c) => { for (let i = 0; i < 10; i++) { const r = i % 2 ? .24 : .55, a = (i * Math.PI) / 5 - Math.PI / 2; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); },
  listek: (c) => { c.moveTo(-.6, 0); c.quadraticCurveTo(0, -.42, .6, 0); c.quadraticCurveTo(0, .42, -.6, 0); },
  kropka: (c) => c.arc(0, 0, .32, 0, 7),
};

let plotno = null, kawalki = [], petla = 0, ostatni = 0;
function rysuj(t) {
  const c = plotno.getContext('2d'), d = plotno.width / plotno.clientWidth, dt = Math.min(.04, (t - ostatni) / 1000 || .016); ostatni = t; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, plotno.width, plotno.height);
  kawalki = kawalki.filter((k) => (k.t += dt) < k.T);
  for (const k of kawalki) {
    k.vx *= 1 - 1.5 * dt; k.vy += (k.g - k.vy * 1.5) * dt; k.x += k.vx * dt; k.y += k.vy * dt; k.a += k.va * dt; const n = k.t / k.T, s = k.s * Math.min(1, k.t * 14);
    c.setTransform(d, 0, 0, d, k.x * d, k.y * d); c.rotate(k.a); c.scale(s * (k.obrot ? Math.cos(k.t * 7 + k.a) : 1), s); c.globalAlpha = n > .7 ? (1 - n) / .3 : 1; c.beginPath(); KSZTALTY[k.co](c); c.fillStyle = k.kolor; c.fill(); c.lineWidth = .07; c.strokeStyle = 'rgba(43,35,32,.2)'; c.stroke();
  }
  petla = kawalki.length ? requestAnimationFrame(rysuj) : 0; if (!petla) { plotno.remove(); plotno = null; }
}
function sypnij(nowe) {
  if (!plotno) { plotno = document.createElement('canvas'); plotno.id = 'radosc'; plotno.setAttribute('aria-hidden', 'true'); document.getElementById('postac').after(plotno); const d = Math.min(devicePixelRatio || 1, 2); plotno.width = Math.round(innerWidth * d); plotno.height = Math.round(innerHeight * d); }
  kawalki.push(...nowe); if (!petla) { ostatni = performance.now(); petla = requestAnimationFrame(rysuj); }
}
const L = (a, b) => a + Math.random() * (b - a), z1 = (l) => l[Math.floor(Math.random() * l.length)];

/** Dobra odpowiedź: serduszka, gwiazdki i listki bambusa wyskakują zza główki Pandziczka na obie strony. Lecą pod dymkiem i przyciskami, więc niczego nie zasłaniają. */
export function hura(g) {
  const m = Math.min(innerWidth, innerHeight), s = Math.max(22, Math.min(44, m * .062)), bok = Math.min(innerWidth, g.r * 3.4), v = Math.sqrt(2 * 900 * Math.min(420, Math.max(150, g.y * .8)));
  sypnij(Array.from({ length: 44 }, (_, i) => { const strona = i % 2 ? 1 : -1, co = z1(['serce', 'gwiazdka', 'listek', 'kropka', 'listek']); return { co, x: g.x + strona * g.r * .55, y: g.y - g.r * .35, vx: strona * bok * L(.05, 1.05), vy: -v * L(.55, 1.1), g: 900, a: L(0, 6), va: L(-4, 4), s: s * L(.7, 1.25), kolor: co === 'listek' ? z1(['#6e9f4e', '#8fbf6a']) : z1(KOLORY), obrot: co === 'listek' || co === 'kropka', t: -L(0, .18), T: L(1.5, 2.3) }; }));
}
/** Głaskanie i łaskotki: kilka serduszek spod palca. */
export function serduszka(x, y) { sypnij(Array.from({ length: 5 }, () => ({ co: 'serce', x: x + L(-14, 14), y: y - 6, vx: L(-70, 70), vy: L(-190, -110), g: -40, a: L(-.4, .4), va: L(-.8, .8), s: L(17, 28), kolor: z1(['#e58baa', '#f8b4ca', '#c9527b']), t: 0, T: L(.8, 1.2) }))); }
/** Dotknięta odpowiedź nie znika od razu: podskakuje i rozpływa się tam, gdzie była. */
export function wybrane(b) {
  const r = b.getBoundingClientRect(); if (!r.width || !b.animate) return; const k = b.cloneNode(true); k.setAttribute('aria-hidden', 'true'); k.tabIndex = -1; k.className = 'kaf odlot'; const st = getComputedStyle(b);
  for (const n of ['--k', '--kc']) k.style.setProperty(n, st.getPropertyValue(n)); Object.assign(k.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', fontSize: st.fontSize, flexDirection: st.flexDirection, color: st.color });
  document.getElementById('scena').append(k); const koniec = () => k.remove(); k.animate([{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(1.09)', opacity: 1, offset: .35 }, { transform: 'scale(.9)', opacity: 0 }], { duration: 380, easing: 'ease-out' }).finished.then(koniec, koniec);
}
