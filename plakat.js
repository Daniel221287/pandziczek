// Zapas dla starych urządzeń bez WebGL2: ten sam Pandziczek jako obrazek, bez ruchu pyszczka.
export class Plakat {
  constructor(obraz, plotno, wariant) { Object.assign(this, { obraz, wariantTeraz: wariant, r: { gora: 0, dol: 0, lewo: 0, prawo: 0 } }); plotno.hidden = true; obraz.hidden = false; }
  async wczytaj() { this.opis = await (await fetch('postac/plakat.json')).json(); await this.wariant(this.wariantTeraz); }
  async wariant(n) { this.wariantTeraz = n; this.tlo(); this.obraz.src = `postac/plakat-${n}.webp`; await this.obraz.decode().catch(() => {}); this.uklad({}); }
  /** Ten sam pokoik pod spodem, a kiedy Pandziczek śpi, w pokoiku robi się ciemniej. */
  tlo() { const c = this.spi ? '#2b23206b' : '#2b232000'; this.obraz.parentElement.style.background = `linear-gradient(${c}, ${c}), url(postac/pokoj-${this.wariantTeraz === 'swiateczny' ? 'wieczor' : 'dzien'}.webp) center / cover`; this.obraz.style.filter = this.spi ? 'brightness(.68)' : ''; }
  stan(n) { this.spi = n === 'spi'; this.tlo(); }
  uklad(r) {
    Object.assign(this.r, r); if (!this.opis) return;
    // Panel rodzica rezerwuje dół sceny również na urządzeniu bez WebGL.
    const o = this.opis[this.wariantTeraz], { lewo, prawo, gora, dol } = this.r;
    const w = Math.max(1, innerWidth - lewo - prawo), stopa = innerHeight - dol, h = Math.max(1, stopa - gora);
    const s = Math.min(w / o.szer, h / (1 - o.czubek) / o.h);
    this.s = s; this.x = lewo + w / 2 - o.brzuch[0] * o.w * s; this.y = stopa - o.h * s;
    Object.assign(this.obraz.style, { inset: 'auto', left: this.x + 'px', top: this.y + 'px', width: o.w * s + 'px', height: o.h * s + 'px' });
  }
  brzuszek() { const o = this.opis?.[this.wariantTeraz]; return o && { x: this.x + o.brzuch[0] * o.w * this.s, y: this.y + o.brzuch[1] * o.h * this.s, rx: o.brzuch[2] * o.w * this.s, ry: o.brzuch[2] * o.w * this.s }; }
  glowaEkran() { const o = this.opis?.[this.wariantTeraz]; return o && { x: this.x + o.glowa[0] * o.w * this.s, y: this.y + o.glowa[1] * o.h * this.s, r: o.glowa[2] * o.w * this.s, gora: this.y + o.czubek * o.h * this.s }; }
  plynnosc() { return null; }
  start() {} stop() {} nastroj() {} gest() {} usta() {} patrz() {} oddychaj() {} stopRuch() {} async wczytajRuchy() {} maRuch() { return false; } async ruch() { return false; }
}
