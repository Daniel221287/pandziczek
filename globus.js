// Globus Pandziczka: kręci się palcem, podlatuje do kraju i zaznacza stolicę. Zwykłe płótno, bez WebGL i bez internetu.
import { MAPA } from './swiat/mapa.js';

const R = Math.PI / 180, { cos, sin, hypot, min, max, round } = Math, granice = (x, a, b) => max(a, min(b, x));
export const wektor = (lon, lat) => [cos(lat * R) * cos(lon * R), cos(lat * R) * sin(lon * R), sin(lat * R)];
const kat = (a, b) => Math.acos(granice(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1)) / R;
/** Pastele z dziecięcego atlasu: różnią się też jasnością, żeby kraje było widać na czarno-białym tablecie. */
const BARWY = ['#f6e3b4', '#c5dca6', '#f3c9b2', '#d9cdea', '#a9cfae'], WYBRANY = '#c9527b', OBOK = '#f0b3c8', TUSZ = '#2b2320';

/** Kształty rozpakowane raz: punkty w stopniach (do szukania kraju pod palcem) i na kuli (do rysowania). */
let swiat = null, klatka = 0; const krotko = (d) => (d > 180 ? d - 360 : d < -180 ? d + 360 : d);               // przez linię zmiany daty idziemy krótszą drogą
function rozpakuj() {
  if (swiat) return swiat; const s = MAPA.siatka;
  const luki = MAPA.luki.map((l) => { const p = []; let x = 0, y = 0; for (let i = 0; i < l.length; i += 2) { x += l[i]; y += l[i + 1]; p.push([x * s, y * s]); } return p; });
  const kula = luki.map((l) => {                                  // długie proste odcinki na kuli są łukami, więc dostają punkty pośrednie
    const p = [l[0]]; for (let i = 1; i < l.length; i++) { const [a, b] = l[i - 1], [c, d] = l[i], w = krotko(c - a), n = Math.ceil(max(Math.abs(w), Math.abs(d - b)) / 3); for (let j = 1; j <= n; j++) p.push([a + w * j / n, b + (d - b) * j / n]); }
    const v = new Float32Array(p.length * 3); p.forEach((q, i) => v.set(wektor(...q), i * 3));
    const rzadkie = [0]; let o = p[0]; p.forEach((q, i) => { if (i && (i === p.length - 1 || hypot(krotko(q[0] - o[0]) * cos(q[1] * R), q[1] - o[1]) > .7)) { rzadkie.push(i); o = q; } });      // z daleka wystarczy co któryś punkt
    return { v, gesto: Uint16Array.from({ length: p.length }, (_, i) => i), rzadko: Uint16Array.from(rzadkie), rzut: new Float32Array(p.length * 3), klatka: -1 };
  });
  const lady = []; for (const [kod, l] of Object.entries(MAPA.kraje)) for (const pierscienie of l) {
    const p = pierscienie[0].flatMap((i) => luki[i < 0 ? ~i : i]).map((q) => wektor(...q)), o = p.reduce((a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]), n = hypot(...o) || 1, srodek = o.map((x) => x / n); lady.push({ kod, pierscienie, srodek, promien: max(...p.map((q) => kat(srodek, q))) });
  }
  return (swiat = { luki, kula, lady });
}

/** Widok na kilka krajów naraz: środek i przybliżenie. Null, gdy leżą tak daleko od siebie, że z jednej strony ich nie widać. */
function wspolnyWidok(kody) {
  const l = kody.map((k) => MAPA.widok[k]), v = l.map((w) => wektor(w[0], w[1])), o = v.reduce((a, b) => a.map((x, i) => x + b[i])), n = hypot(...o) || 1, c = o.map((x) => x / n), r = max(...v.map((q, i) => kat(q, c) + l[i][2] * .7));
  return r > 58 ? null : { srodek: [Math.atan2(c[1], c[0]) / R, granice(Math.asin(c[2]) / R, -80, 80)], zoom: granice(.78 / sin(max(r, 8) * R), 1, 3.1) };
}

export class Globus {
  /** dotyk(kod albo null, [lon, lat]) po puknięciu w globus; spokoj: bez kręcenia i lotów. */
  constructor(plotno, { dotyk = () => {}, spokoj = false } = {}) {
    Object.assign(this, { p: plotno, c: plotno.getContext('2d'), dotyk, spokoj, srodek: [15, 35], zoom: 1, wybrane: new Set(), obok: new Set(), znaki: [], okrag: null, lot: null, trasa: [], obrot: 0, ped: [0, 0], prosba: 0, palce: new Map() });
    this.s = rozpakuj(); const l = (n, f) => plotno.addEventListener(n, f);
    l('pointerdown', (e) => { plotno.setPointerCapture?.(e.pointerId); this.palce.set(e.pointerId, [e.clientX, e.clientY]); this.lot = null; this.trasa = []; this.obrot = 0; this.ped = [0, 0]; if (this.palce.size === 1) this.start = { x: e.clientX, y: e.clientY, droga: 0, kiedy: e.timeStamp }; else { this.start = null; this.rozstaw = this.#rozstaw(); } });
    l('pointermove', (e) => this.#ruch(e)); l('pointerup', (e) => this.#koniecRuchu(e)); l('pointercancel', (e) => { this.palce.delete(e.pointerId); this.start = null; });
    l('keydown', (e) => { const k = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, 10], ArrowDown: [0, -10] }[e.key]; if (k) { e.preventDefault(); this.lot = null; this.trasa = []; this.obrot = 0; this.#obroc(k[0] / this.zoom, k[1] / this.zoom); this.odswiez(); } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.dotyk(this.krajW(...this.srodek), [...this.srodek]); } });
  }
  #rozstaw() { const [a, b] = [...this.palce.values()]; return hypot(a[0] - b[0], a[1] - b[1]); }
  #obroc(dl, db) { this.srodek = [((this.srodek[0] + dl + 540) % 360) - 180, granice(this.srodek[1] + db, -88, 88)]; }
  #ruch(e) {
    const p = this.palce.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; this.palce.set(e.pointerId, [e.clientX, e.clientY]);
    if (this.palce.size > 1) { const r = this.#rozstaw(); if (this.rozstaw) this.zoom = granice(this.zoom * r / this.rozstaw, 1, 6); this.rozstaw = r; return this.odswiez(); }
    if (this.start) this.start.droga += hypot(dx, dy); const k = 1 / (this.promien * this.zoom * R), dl = -dx * k / max(.35, cos(this.srodek[1] * R)), db = dy * k; this.#obroc(dl, db); this.ped = [this.ped[0] * .6 + dl * .4, this.ped[1] * .6 + db * .4]; this.odswiez();
  }
  #koniecRuchu(e) {
    const s = this.start; this.palce.delete(e.pointerId); this.start = null; if (!s) return;
    if (s.droga < 9 && e.timeStamp - s.kiedy < 900) { this.ped = [0, 0]; const w = this.miejsce(e.clientX, e.clientY); if (w) this.dotyk(this.krajW(...w), w); return; }
    if (!this.spokoj) this.odswiez(); else this.ped = [0, 0];                 // rozkręcony globus jeszcze chwilę się toczy
  }

  /** Miejsce na Ziemi pod punktem ekranu albo null, gdy to już poza globusem. */
  miejsce(x, y) {
    const r = this.p.getBoundingClientRect(), a = (x - r.left - r.width / 2) / this.promien, b = -(y - r.top - r.height / 2) / this.promien; if (hypot(a, b) > 1) return null;
    const X = a / this.zoom, Y = b / this.zoom, Z = Math.sqrt(max(0, 1 - X * X - Y * Y)), [P, G, F] = this.#osie(), v = [0, 1, 2].map((i) => X * P[i] + Y * G[i] + Z * F[i]); return [Math.atan2(v[1], v[0]) / R, Math.asin(granice(v[2], -1, 1)) / R];
  }
  /** Kraj pod palcem. Maleńkie państwa i wyspy łapie też tuż obok, bo palec jest od nich większy. */
  krajW(lon, lat) {
    const px = 1 / (this.promien * this.zoom * R), v = wektor(lon, lat), lad = (x, y) => { const q = wektor(x, y); return this.s.lady.find((l) => kat(l.srodek, q) <= l.promien + .1 && this.#wSrodku(l, x, y))?.kod; };
    const obok = (d0, miejsca, ok = () => true) => { let naj = null; for (const [k, w] of Object.entries(miejsca)) if (k.length === 2 && MAPA.stolice[k] && ok(w)) { const d = kat(wektor(w[0], w[1]), v); if (d < d0) { d0 = d; naj = k; } } return naj; };
    const tu = lad(lon, lat), malutki = (!tu || this.zoom > 4) && obok(4.5 * px, MAPA.widok, (w) => w[2] < 2.5 * px); if (malutki || tu) return malutki || tu;
    for (const r of [3, 7]) {                                      // palec tuż przy brzegu: wygrywa ląd, którego jest wokół najwięcej
      const ile = {}; for (let i = 0; i < 8; i++) { const x = lad(lon + r * px * cos(i * Math.PI / 4) / max(.2, cos(lat * R)), granice(lat + r * px * sin(i * Math.PI / 4), -89, 89)); if (x) ile[x] = (ile[x] || 0) + 1; }
      const [naj] = Object.entries(ile).sort((a, b) => b[1] - a[1]); if (naj) return naj[0];
    }
    return obok(20 * px, MAPA.widok, (w) => w[2] < 20 * px) || obok(14 * px, MAPA.stolice);
  }
  /** Czy dotknięcie można uznać za ten kraj? Do zabawy „znajdź na globusie”, więc z małą tolerancją. */
  trafia(kod, lon, lat) {
    if (this.krajW(lon, lat) === kod) return true; const px = 1 / (this.promien * this.zoom * R), w = MAPA.widok[kod]; return !!w && kat(wektor(w[0], w[1]), wektor(lon, lat)) < max(12 * px, w[2] < 4 ? w[2] : 0);
  }
  #wSrodku(l, x, y) {
    let w = l.kod === 'AQ' && l.promien > 15;                     // liczymy brzegi między tym miejscem a biegunem południowym, więc biegun na środku lądu odwraca wynik
    for (const r of l.pierscienie) for (const i of r) { const p = this.s.luki[i < 0 ? ~i : i]; for (let n = 1; n < p.length; n++) { const [a, b] = p[n - 1], dl = krotko(p[n][0] - a), dx = krotko(x - a), t = dl ? dx / dl : -1; if ((dx < 0) !== (dx < dl) && b + (p[n][1] - b) * t < y) w = !w; } } return w;
  }

  /**
   * Co pokazać: { kraj, kraje, obok: sąsiedzi, stolica: [lon, lat], napis, srodek: [lon, lat], zoom, obrot }.
   * Bez `srodek` leci do kraju; małym krajom rysuje wokół kółko, żeby było je widać.
   */
  pokaz(o = {}) {
    const kilka = !o.srodek && (o.kraje || []).filter((k) => MAPA.widok[k]), razem = kilka.length > 1 && wspolnyWidok(kilka); if (razem) o = { ...o, ...razem };
    const w = o.kraj && (MAPA.widok[o.kraj] || (o.stolica && [...o.stolica, .4])); this.wybierz(o);      // Tuvalu jest za małe, żeby mieć kształt, więc pokazujemy kółko wokół stolicy
    this.znaki = o.stolica ? [{ w: o.stolica, t: o.napis || '' }] : []; this.okrag = w && w[2] < 1.7 ? w : null; this.obrot = this.spokoj ? 0 : o.obrot || 0; this.ped = [0, 0];
    const cel = o.srodek || (w && [w[0], granice(w[1], -80, 80)]), zoom = o.zoom || (w ? granice(.5 / sin(max(w[2], 1.5) * R), 1, w[2] < 1.7 ? 4.6 : 3.1) : this.zoom); if (!cel) return this.odswiez();
    if (this.spokoj || o.odRazu || !this.bylo) { this.srodek = [...cel]; this.zoom = zoom; this.lot = null; } else this.#lec(cel, zoom);
    this.trasa = kilka.length > 1 && !razem && !this.spokoj ? kilka.slice(1) : []; this.bylo = true; this.odswiez();      // kraje z dwóch stron świata pokazuje po kolei
  }
  /** Lot do miejsca; `kiedy`: chwila startu, gdy po drodze trzeba jeszcze popatrzeć. */
  #lec(cel, zoom, kiedy = 0) { const a = wektor(...this.srodek), b = wektor(cel[0], granice(cel[1], -80, 80)); this.lot = { a, b, z0: this.zoom, z1: zoom, t0: kiedy, ms: 700 + 9 * kat(a, b) }; }
  /** Same kolory, bez ruszania widoku: w szukaniu dziecko zostaje tam, gdzie patrzy. */
  wybierz(o) { this.wybrane = new Set(o.kraje || (o.kraj ? [o.kraj] : [])); this.obok = new Set(o.obok || []); this.odswiez(); }
  rozmiar(px) { const d = min(2, globalThis.devicePixelRatio || 1); if (this.bok === px && this.gest === d) return; this.bok = px; this.gest = d; this.promien = px / 2 - 5; this.p.width = this.p.height = round(px * d); this.p.style.width = this.p.style.height = px + 'px'; this.odswiez(true); }
  odswiez(zaraz) { if (zaraz) return this.#rysuj(); this.prosba ||= requestAnimationFrame((t) => { this.prosba = 0; this.#krok(t); }); }
  stop() { cancelAnimationFrame(this.prosba); this.prosba = 0; this.lot = null; this.trasa = []; this.obrot = 0; this.ped = [0, 0]; }

  #krok(t) {
    const dt = min(60, t - (this.czas || t)); this.czas = t; let dalej = false;
    if (this.lot) {
      const l = this.lot; l.t0 ||= t; const x = granice((t - l.t0) / l.ms, 0, 1), e = x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2, k = kat(l.a, l.b) * R, s = sin(k), v = s < .01 ? l.b : l.a.map((q, i) => (q * sin((1 - e) * k) + l.b[i] * sin(e * k)) / s);
      this.srodek = [Math.atan2(v[1], v[0]) / R, Math.asin(granice(v[2] / hypot(...v), -1, 1)) / R]; const dol = min(l.z0, l.z1, 1 + 1 / (1 + k * 3)); this.zoom = e < .5 ? l.z0 + (dol - l.z0) * min(1, e * 2.4) : dol + (l.z1 - dol) * max(0, (e - .5) * 2);      // w połowie drogi patrzy z góry
      if (x >= 1) { this.lot = null; this.zoom = l.z1; const nast = this.trasa.shift(); if (nast) { this.#lec(MAPA.widok[nast], this.zoom, t + 1700); dalej = true; } } else dalej = true;
    } else if (!this.palce.size && hypot(...this.ped) > .02) { this.#obroc(...this.ped); this.ped = this.ped.map((q) => q * .95 ** (dt / 16)); dalej = true; } else if (this.obrot && !this.palce.size) { this.#obroc(this.obrot * dt / 1000, 0); dalej = true; }
    this.#rysuj(); if (dalej) this.odswiez(); else this.czas = 0;
  }
  /** Prawo, góra i „do nas” dla patrzącego na środek widoku. */
  #osie() { const [l, b] = this.srodek; return [[-sin(l * R), cos(l * R), 0], [-sin(b * R) * cos(l * R), -sin(b * R) * sin(l * R), cos(b * R)], wektor(l, b)]; }
  #rzut(i, o, rr) {
    const l = this.s.kula[i]; if (l.klatka === klatka) return l; l.klatka = klatka; const { v, rzut } = l, idx = l[this.zoom < 1.6 ? 'rzadko' : 'gesto'], [P, G, F] = o;
    for (const n of idx) { const j = n * 3, x = v[j], y = v[j + 1], z = v[j + 2]; rzut[j] = (x * P[0] + y * P[1]) * rr; rzut[j + 1] = -(x * G[0] + y * G[1] + z * G[2]) * rr; rzut[j + 2] = x * F[0] + y * F[1] + z * F[2]; } l.idx = idx; return l;
  }
  #rysuj() {
    const { c, gest: d } = this; if (!d) return; klatka++; const W = this.p.width, r0 = this.promien * d, rr = r0 * this.zoom, o = this.#osie(), F = o[2], zasieg = this.zoom <= 1 ? 90 : Math.asin(1 / this.zoom) / R + 1;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, W); c.translate(W / 2, W / 2); c.save(); c.beginPath(); c.arc(0, 0, r0, 0, 7); c.clip();
    const morze = c.createRadialGradient(-r0 * .35, -r0 * .42, r0 * .1, 0, 0, r0 * 1.05); morze.addColorStop(0, '#d9f1f4'); morze.addColorStop(.55, '#a5d8e2'); morze.addColorStop(1, '#6fb3c6'); c.fillStyle = morze; c.fillRect(-r0, -r0, 2 * r0, 2 * r0);
    c.lineWidth = d; c.strokeStyle = 'rgba(255,255,255,.55)'; this.#siatka(o, rr);
    // lądy: punkty z drugiej strony kuli dosuwamy do brzegu, dzięki temu kształt sam się domyka
    const uzyte = new Set(), sciezka = (l) => {
      for (const r of l.pierscienie) { let pierwszy = true; for (const i of r) {
        const a = this.#rzut(i < 0 ? ~i : i, o, rr), { rzut, idx } = a, n = idx.length; uzyte.add(i < 0 ? ~i : i);
        for (let q = 0; q < n; q++) { const j = idx[i < 0 ? n - 1 - q : q] * 3; let x = rzut[j], y = rzut[j + 1]; if (rzut[j + 2] < 0) { const h = rr / (hypot(x, y) || 1); x *= h; y *= h; } if (pierwszy) { c.moveTo(x, y); pierwszy = false; } else c.lineTo(x, y); }
      } c.closePath(); }
    };
    const widac = this.s.lady.filter((l) => kat(l.srodek, F) - l.promien < min(90, zasieg));
    for (const l of widac) { if (this.wybrane.has(l.kod)) continue; c.beginPath(); sciezka(l); c.fillStyle = this.obok.has(l.kod) ? OBOK : l.kod === 'AQ' || l.kod === 'GL' ? '#fbfaf6' : BARWY[MAPA.barwy[l.kod]] || BARWY[0]; c.fill('evenodd'); }
    const wyb = widac.filter((l) => this.wybrane.has(l.kod)); if (wyb.length) { c.beginPath(); wyb.forEach(sciezka); c.fillStyle = WYBRANY; c.fill('evenodd'); }
    c.beginPath(); for (const i of uzyte) { const { rzut, idx } = this.s.kula[i]; let pisak = false; for (const n of idx) { const j = n * 3; if (rzut[j + 2] <= 0) { pisak = false; continue; } if (pisak) c.lineTo(rzut[j], rzut[j + 1]); else c.moveTo(rzut[j], rzut[j + 1]); pisak = true; } } c.lineJoin = c.lineCap = 'round'; c.lineWidth = d * min(1.5, .55 + this.zoom * .3); c.strokeStyle = 'rgba(70,58,52,.62)'; c.stroke();
    const sas = widac.filter((l) => this.obok.has(l.kod)); if (sas.length) { c.beginPath(); sas.forEach(sciezka); c.setLineDash([5 * d, 4 * d]); c.lineWidth = 1.8 * d; c.strokeStyle = TUSZ; c.stroke(); c.setLineDash([]); }      // kreskowany brzeg widać też bez kolorów
    if (wyb.length) { c.beginPath(); wyb.forEach(sciezka); c.lineWidth = 2.4 * d; c.strokeStyle = TUSZ; c.stroke(); }
    const cien = c.createRadialGradient(-r0 * .3, -r0 * .36, r0 * .3, 0, 0, r0 * 1.02); cien.addColorStop(0, 'rgba(255,255,255,.2)'); cien.addColorStop(.45, 'rgba(255,255,255,0)'); cien.addColorStop(1, `rgba(24,52,70,${(.42 / Math.sqrt(this.zoom)).toFixed(3)})`); c.fillStyle = cien; c.fillRect(-r0, -r0, 2 * r0, 2 * r0);
    if (this.okrag) { const q = this.#punkt(this.okrag, o, rr); if (q) { c.beginPath(); c.arc(q[0], q[1], max(15 * d, sin(this.okrag[2] * R) * rr + 8 * d), 0, 7); c.lineWidth = 5.5 * d; c.strokeStyle = '#fff'; c.stroke(); c.lineWidth = 2.6 * d; c.strokeStyle = TUSZ; c.stroke(); } }
    c.restore(); c.beginPath(); c.arc(0, 0, r0, 0, 7); c.lineWidth = 3 * d; c.strokeStyle = '#8a5a2b'; c.stroke();
    for (const z of this.znaki) this.#znak(z, o, rr, r0, d);
  }
  #punkt([lon, lat], o, rr) { const v = wektor(lon, lat), z = v[0] * o[2][0] + v[1] * o[2][1] + v[2] * o[2][2]; return z < .05 ? null : [(v[0] * o[0][0] + v[1] * o[0][1]) * rr, -(v[0] * o[1][0] + v[1] * o[1][1] + v[2] * o[1][2]) * rr]; }
  #siatka(o, rr) {
    const { c } = this, linia = (f) => { c.beginPath(); let pisak = false; for (let i = 0; i <= 72; i++) { const p = this.#punkt(f(i), o, rr); if (!p) { pisak = false; continue; } if (pisak) c.lineTo(...p); else c.moveTo(...p); pisak = true; } c.stroke(); };
    for (let l = -180; l < 180; l += 30) linia((i) => [l, -90 + i * 2.5]); for (const b of [-60, -30, 0, 30, 60]) { c.setLineDash(b ? [] : [7 * this.gest, 5 * this.gest]); linia((i) => [-180 + i * 5, b]); } c.setLineDash([]);
  }
  /** Gwiazdka w miejscu stolicy i jej nazwa, zawsze w całości na globusie. */
  #znak({ w, t }, o, rr, r0, d) {
    const q = this.#punkt(w, o, rr); if (!q || hypot(...q) > r0) return; const { c } = this, r = 9.5 * d; c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, h = i % 2 ? r * .46 : r; c[i ? 'lineTo' : 'moveTo'](q[0] + cos(a) * h, q[1] + sin(a) * h); } c.closePath(); c.lineJoin = 'round'; c.lineWidth = 4 * d; c.strokeStyle = TUSZ; c.stroke(); c.fillStyle = '#ffd54a'; c.fill();
    if (!t) return; const pismo = granice(this.bok * .062, 14, 22) * d; c.font = `700 ${pismo}px "Baloo 2", sans-serif`; c.textBaseline = 'middle'; const s = c.measureText(t).width, prawo = q[0] + r + 5 * d + s < r0 * 1.02, lewo = q[0] - r - 5 * d - s > -r0 * 1.02, x = prawo ? q[0] + r + 5 * d : lewo ? q[0] - r - 5 * d - s : granice(q[0] - s / 2, -r0 * 1.02, r0 * 1.02 - s), y = prawo || lewo ? q[1] : q[1] + (q[1] > 0 ? -1 : 1) * (r + pismo * .75);
    c.lineWidth = 5 * d; c.strokeStyle = 'rgba(255,253,248,.94)'; c.strokeText(t, x, y); c.fillStyle = TUSZ; c.fillText(t, x, y);
  }
}
