// Świat w metrach, czas w sekundach. Kierunek ekranu przeliczamy na świat w sterowaniu.
export const dom = { x: 0, z: -7.65 };
export const grzyby = [{ x: 2.45, z: 3.2 }, { x: -4.1, z: .15 }, { x: 4.8, z: -4.45 }];
export const odleglosc = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
export const ogranicz = (n, min, max) => Math.max(min, Math.min(n, max));
export const kat = (x) => Math.atan2(Math.sin(x), Math.cos(x));
const trasy = [
  [[-1.6, 2.75], [3, -.75], [-2.7, -4.7]],
  [[1.7, 4], [-4.25, 2.4], [-5.5, -2.6], [3.7, -3.1]],
  [[-1.4, 3.2], [4.6, 4.35], [5.1, -2], [-5.4, -2.5], [-2, -6.3]]
];

export class Spacer {
  constructor(runda = 0) {
    this.runda = runda % trasy.length;
    this.x = this.y = this.vy = this.vx = this.vz = this.kat = this.krok = this.czas = 0;
    this.z = 5.85;
    this.muchy = trasy[this.runda].map(([x, z]) => ({ x, z, zlapana: false }));
    this.razem = 0;
    this.cel = null;
    this.meta = false;
    this.czekaSkok = 0;
    this.odbicie = null;
    this.radosc = 0;
    this.finisz = 0;
  }
  get doDomu() { return this.razem === this.muchy.length; }
  najblizszy() {
    if (this.doDomu) return dom;
    return this.muchy.filter(m => !m.zlapana).sort((a,b) => odleglosc(a,this) - odleglosc(b,this))[0];
  }
  idz(x, z) {
    const k = Math.max(1, Math.hypot(x, z) / 8.95);
    this.cel = { x: x / k, z: z / k };
  }
  skocz() { this.czekaSkok = .145; }
  krokFizyki(dt, dx, dz, efekt) {
    this.czas += dt;
    this.radosc = Math.max(0, this.radosc - dt);
    if (this.meta) {
      this.finisz += dt;
      this.kat += kat(-this.kat) * (1 - Math.exp(-7 * dt));
      return;
    }
    if (dx || dz) this.cel = null;
    let stop = false;
    if (this.cel) {
      const od = odleglosc(this.cel, this);
      if (od < .08) { this.cel = null; stop = true; }
      else {
        const d = Math.max(.52, od);
        dx = (this.cel.x - this.x) / d; dz = (this.cel.z - this.z) / d;
      }
    }
    const k = 4.15 / Math.max(1, Math.hypot(dx, dz));
    const a = stop ? 1 : 1 - Math.exp(-dt * (dx || dz ? 13 : 22));
    this.vx += (dx * k - this.vx) * a; this.vz += (dz * k - this.vz) * a;
    const v = Math.hypot(this.vx, this.vz);
    if (v > .15) this.kat += kat(Math.atan2(this.vx, this.vz) - this.kat) * (1 - Math.exp(-dt * 14));
    this.x += this.vx * dt; this.z += this.vz * dt;
    const d = Math.max(1, Math.hypot(this.x, this.z) / 9);
    this.x /= d; this.z /= d;
    const grzyb = grzyby.find(g => odleglosc(this, g) < .86);
    if (!grzyb) this.odbicie = null;
    if (grzyb && grzyb !== this.odbicie && this.vy <= 0 && this.y < .5) {
      this.odbicie = grzyb; this.y = Math.max(this.y, .42); this.vy = 9.4; this.radosc = .68; efekt('hop');
    } else if (this.y === 0 && this.czekaSkok > 0) {
      this.vy = 6.7; efekt('skok');
    }
    this.czekaSkok = Math.max(0, this.czekaSkok - dt);
    this.vy -= 17 * dt;
    this.y = Math.max(grzyb ? .42 : 0, this.y + this.vy * dt);
    if (this.y === (grzyb ? .42 : 0)) {
      this.vy = 0; this.krok += dt * v * 3.5;
      if (grzyb && this.czekaSkok > 0) this.odbicie = null;
    }
    for (const m of this.muchy) {
      if (!m.zlapana && odleglosc(m, this) < 1.07) {
        m.zlapana = true; m.nr = this.razem++; m.start = this.czas; this.radosc = .68;
        efekt('iskra', m);
      }
    }
    if (!this.brama && this.doDomu && odleglosc(this, dom) < 1.27) {
      this.vx = this.vy = this.vz = 0; this.y = 0; this.meta = true;
      this.cel = null; efekt('dom', dom);
    }
  }
  rusz(czas, x = 0, z = 0, efekt = () => {}) {
    // Po utracie klatek nie przenoś pandy przez cel ani przez granicę wyspy.
    let dt = Math.min(.12, czas);
    while (dt > 0) { const krok = Math.min(dt, 1 / 90); this.krokFizyki(krok, x, z, efekt); dt -= krok; }
  }
}
