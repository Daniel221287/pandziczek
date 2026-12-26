// Pisanie palcem po śladzie. Farba idzie za palcem tylko wzdłuż kreski i tylko w dobrą stronę, więc litera zawsze wychodzi ładna.
// Zjechanie z drogi niczego nie psuje i nie wydaje dźwięku: farba czeka, a w miejscu, w którym trzeba wrócić, świeci zielona kropka.
import { ksztalt } from './tresci/pismo.js';

const FARBY = ['#e2578a', '#2f8fdd', '#57a639', '#f08c2e', '#8e5bd0', '#17949c', '#e2578a'], TUSZ = '#4a3d37', LINIA = '#b9dcec', { min, max, hypot, PI } = Math;
const dl = (a, b) => hypot(a[0] - b[0], a[1] - b[1]);

export class Slad {
  /** gotowe(zjazdy): cały znak napisany, a tyle razy palec zjechał z drogi. kreska(): skończona jedna kreska. */
  constructor(plotno, { gotowe = () => {}, kreska = () => {} } = {}) {
    Object.assign(this, { p: plotno, c: plotno.getContext('2d'), gotowe, kreska, znak: null, w: 0, h: 0, klatka: 0 }); const l = (n, f) => plotno.addEventListener(n, f);
    l('pointerdown', (e) => { if (this.palec !== undefined || !this.k || this.koniec) return; plotno.setPointerCapture?.(e.pointerId); this.palec = e.pointerId; this.pokaz_ = null; this.poza = false; this.ost = this.#gdzie(e); this.#dotyk(this.ost, true); });
    l('pointermove', (e) => { if (e.pointerId !== this.palec) return; const q = this.#gdzie(e), n = max(1, Math.ceil(dl(q, this.ost) / 3)), o = this.ost; for (let i = 1; i <= n && this.palec !== undefined; i++) this.#dotyk([o[0] + (q[0] - o[0]) * i / n, o[1] + (q[1] - o[1]) * i / n]); this.ost = q; });
    for (const n of ['pointerup', 'pointercancel']) l(n, (e) => { if (e.pointerId === this.palec) { this.palec = undefined; this.odswiez(); } });
  }
  /** e: { znak, szeroko (małe dziecko: szersza droga), pomoc (najpierw Pandziczek pokazuje, jak jechać), gotowe (już napisane) }. */
  pokaz(e, { spokoj = false } = {}) {
    this.spokoj = spokoj; if (e.gotowe && this.znak === e.znak) { this.koniec = true; return this.odswiez(); }
    if (this.znak !== e.znak || !e.zostan) { this.znak = e.znak; this.k = ksztalt(e.znak); this.nr = 0; this.poz = 0; this.zjazdy = 0; this.koniec = !!e.gotowe; this.start = null; if (this.koniec) this.nr = this.k.kreski.length; }
    this.palec = undefined; this.T = e.szeroko ? 21 : 17; this.pokaz_ = e.pomoc && !spokoj && !this.koniec ? { od: 0 } : null; this.#skala(); this.odswiez();
  }
  /** Litera chce kwadratu, szlaczek szerokiego pasa. Zwraca, ile naprawdę zajmie. */
  rozmiar(szer, wys) {
    const [a, b, c, d] = this.k.ramka, m = this.T + 8, prop = (c - a + 2 * m) / (d - b + 2 * m), w = Math.round(min(szer, max(wys * prop, this.k.linie ? wys : 0))), h = Math.round(min(wys, max(w / prop, this.k.linie ? min(wys, w * .8) : 0)));
    if (w !== this.w || h !== this.h) { this.w = w; this.h = h; const dpr = min(devicePixelRatio || 1, 3); this.p.width = w * dpr; this.p.height = h * dpr; this.p.style.width = w + 'px'; this.p.style.height = h + 'px'; this.dpr = dpr; this.#skala(); this.#rysuj(performance.now()); } return [w, h];
  }
  stop() { cancelAnimationFrame(this.klatka); this.klatka = 0; this.palec = undefined; }
  #skala() { if (!this.k || !this.w) return; const [a, b, c, d] = this.k.ramka, m = this.T * .5 + 7; this.s = min((this.w - 2) / (c - a + 2 * m), (this.h - 2) / (d - b + 2 * m)); this.x = this.w / 2 - (a + c) / 2 * this.s; this.y = this.h / 2 - (b + d) / 2 * this.s; }
  #gdzie(e) { const r = this.p.getBoundingClientRect(); return [(e.clientX - r.left - this.x) / this.s, (e.clientY - r.top - this.y) / this.s]; }

  #dotyk(q, poczatek = false) {
    const l = this.k.kreski[this.nr]; if (!l) return; const tol = max(this.T * 1.05, 25 / this.s), dalej = max(10, 18 / this.s); let naj = Infinity, i0 = this.poz;
    for (let i = this.poz, droga = 0; i < l.length && droga <= dalej; i++) { const x = dl(q, l[i]); if (x < naj - .01) { naj = x; i0 = i; } droga += i + 1 < l.length ? dl(l[i], l[i + 1]) : 0; }
    if (naj <= tol) { this.poza = false; if (i0 !== this.poz || l.length === 1) { this.poz = i0; this.odswiez(); } if (this.poz >= l.length - 3 && dl(q, l.at(-1)) <= tol * .8) this.#koniecKreski(); return; }
    if (poczatek) { this.zla = performance.now(); return this.odswiez(); }                             // dotknięcie obok: kropka mocniej mruga
    if (!this.poza && dl(q, l[this.poz]) > tol * 1.7) { this.poza = true; this.zjazdy++; this.zla = performance.now(); this.odswiez(); }
  }
  #koniecKreski() {
    this.poz = 0; this.nr++; this.palec = undefined; if (this.nr < this.k.kreski.length) { this.kreska(); return this.odswiez(); }
    this.koniec = true; this.skok = performance.now(); this.odswiez(); const znak = this.znak; setTimeout(() => { if (this.koniec && this.znak === znak) this.gotowe(this.zjazdy); }, 520);
  }

  odswiez() { this.ruch = performance.now(); if (!this.klatka) this.klatka = requestAnimationFrame((t) => this.#klatka(t)); }
  #klatka(t) { this.klatka = 0; if (!this.p.isConnected) return; const dalej = this.#rysuj(t); if (dalej) this.klatka = requestAnimationFrame((x) => this.#klatka(x)); }
  #linia(l, od, doo) { const c = this.c; c.beginPath(); if (doo - od < 1) { c.moveTo(...l[od]); c.lineTo(l[od][0] + .01, l[od][1]); } else for (let i = od; i <= doo; i++) c[i === od ? 'moveTo' : 'lineTo'](...l[i]); c.stroke(); }
  /** Rysuje jedną klatkę. Zwraca true, gdy coś się jeszcze rusza. */
  #rysuj(t) {
    const { c, k, T } = this; if (!k || !this.w) return false; let rusza = false; c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); c.clearRect(0, 0, this.w, this.h);
    let hop = 1; if (this.koniec && this.skok && !this.spokoj) { const u = (t - this.skok) / 520; if (u < 1) { hop = 1 + .07 * Math.sin(max(0, u) * PI); rusza = true; } }
    if (k.linie) { c.lineWidth = 1.6; c.strokeStyle = LINIA; for (const y of [0, 40, 100]) { const Y = Math.round(this.y + y * this.s) + .5; c.beginPath(); c.moveTo(0, Y); c.lineTo(this.w, Y); c.stroke(); } }
    c.translate(this.w / 2, this.h / 2); c.scale(hop, hop); c.translate(-this.w / 2, -this.h / 2); c.translate(this.x, this.y); c.scale(this.s, this.s); c.lineCap = c.lineJoin = 'round';
    // droga: jasny pas z kropkami pośrodku
    c.strokeStyle = '#e6c3d0'; c.lineWidth = T + 2.4; for (const l of k.kreski) this.#linia(l, 0, l.length - 1); c.strokeStyle = '#fbeaf0'; c.lineWidth = T; for (const l of k.kreski) this.#linia(l, 0, l.length - 1);
    c.fillStyle = '#d58ba5'; k.kreski.forEach((l, i) => { if (i < this.nr) return; for (let j = i === this.nr ? this.poz : 0; j < l.length; j += 5) { c.beginPath(); c.arc(l[j][0], l[j][1], 1.25, 0, 7); c.fill(); } });
    // farba, a na niej jaśniejszy połysk
    const farba = (i, n) => { const l = k.kreski[i]; c.strokeStyle = FARBY[i % FARBY.length]; c.lineWidth = T - 1.5; this.#linia(l, 0, n); c.strokeStyle = 'rgba(255,255,255,.34)'; c.lineWidth = T * .2; c.save(); c.translate(-T * .13, -T * .17); this.#linia(l, 0, n); c.restore(); };
    for (let i = 0; i < this.nr; i++) farba(i, k.kreski[i].length - 1); const l = k.kreski[this.nr]; if (!l || this.koniec) return rusza;
    if (this.poz > 0) farba(this.nr, this.poz);
    // „patrz, jak jadę”: łapka przejeżdża całą drogę, a potem kolej na dziecko
    if (this.pokaz_) {
      const P = this.pokaz_; P.od ||= t; let u = (t - P.od - 250) / 1000 * 115, i = 0; for (; i < k.kreski.length; i++) { const x = (k.kreski[i].length - 1) * 2 + 26; if (u < x) break; u -= x; }
      if (i < k.kreski.length) { const m = k.kreski[i], n = min(m.length - 1, max(0, Math.floor(u / 2))); c.globalAlpha = .4; for (let j = 0; j < i; j++) farba(j, k.kreski[j].length - 1); farba(i, n); c.globalAlpha = 1; this.#lapka(m[n]); return true; }
      this.pokaz_ = null; this.ruch = t;
    }
    // kropka, od której się rusza, i strzałka w dobrą stronę
    const q = l[this.poz], pisze = this.palec !== undefined && !this.poza; if (pisze) { this.#lapka(q); return rusza; }
    const cel = l[min(l.length - 1, this.poz + 9)], a = Math.atan2(cel[1] - q[1], cel[0] - q[0]), zla = t - (this.zla || -9999) < 900, trwa = !this.spokoj && (t - this.ruch < 6500 || zla), puls = trwa ? (Math.sin((t - this.ruch) / (zla ? 90 : 240)) + 1) / 2 : 0;
    if (l.length > 1) { const [x, y] = [q[0] + Math.cos(a) * T * 1.02, q[1] + Math.sin(a) * T * 1.02]; c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(-2.6, -5.2); c.lineTo(4.6, 0); c.lineTo(-2.6, 5.2); c.closePath(); c.fillStyle = '#2f7d32'; c.fill(); c.restore(); }
    c.beginPath(); c.arc(q[0], q[1], T * .5 + 1.5 + puls * 4, 0, 7); c.fillStyle = `rgba(67, 160, 71, ${.18 + puls * .2})`; c.fill(); c.beginPath(); c.arc(q[0], q[1], T * .46, 0, 7); c.fillStyle = '#43a047'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = '#fff'; c.stroke();
    if (k.kreski.length > 1 && this.poz === 0) { c.fillStyle = '#fff'; c.font = `800 ${T * .62}px 'Baloo 2', sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(this.nr + 1, q[0], q[1] + .8); }
    return trwa || rusza;
  }
  #lapka([x, y]) {
    const c = this.c, r = this.T * .62; c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 1.2; c.strokeStyle = TUSZ; c.stroke(); c.fillStyle = '#e2578a';
    const e = (a, b, p, q) => { c.beginPath(); c.ellipse(x + a * r, y + b * r, p * r, q * r, 0, 0, 7); c.fill(); }; e(0, .24, .36, .29); e(-.48, -.1, .15, .19); e(-.17, -.4, .15, .2); e(.17, -.4, .15, .2); e(.48, -.1, .15, .19);
  }
}
