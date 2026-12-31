// Gra ułożona przez dziecko. Program to klocki w dymku, a Gra to sama zabawa na cały ekran, zrobiona dokładnie według tego programu, razem z jego błędem.
// Nie ma tu nagród za powrót, rankingów ani odliczania do następnej próby. Krzyżyk działa zawsze, a gra sama kończy się najpóźniej po półtorej minuty.
import { adresObrazka, ozdob, wczytajObrazki } from './obrazki3d.js';
import { BOHATER, RZECZ } from './tresci/gry.js';

const zrob = (co, wl = {}, ...d) => { const e = Object.assign(document.createElement(co), wl); e.append(...d); return e; }, ogr = (x, a, b) => Math.min(b, Math.max(a, x)), L = (a, b) => a + Math.random() * (b - a), z1 = (l) => l[Math.floor(Math.random() * l.length)];

export class Program {
  /** dotyk(id): dziecko dotknęło klocka. Bez tego program jest tylko do oglądania. */
  constructor(dotyk) { this.dotyk = dotyk; this.e = zrob('div', { className: 'klocki' }); this.e.setAttribute('role', 'group'); }
  pokaz(e) {
    const klucz = JSON.stringify([e.klocki, e.nowe, e.szukaj]); this.e.setAttribute('aria-label', e.opis || 'Program gry'); if (klucz === this.klucz) return; this.klucz = klucz; this.e.classList.toggle('szukaj', !!e.szukaj);
    const klocek = (k) => { const b = zrob(this.dotyk ? 'button' : 'div', { type: 'button', className: 'kl' + (e.nowe?.includes(k.id) ? ' nowy' : '') }, zrob('span', { textContent: k.t })); b.dataset.k = k.id; if (this.dotyk) b.addEventListener('click', () => this.dotyk(k.id)); return b; };
    const luzem = e.klocki.filter((k) => !k.w && k.id !== 'petla'), srodek = e.klocki.filter((k) => k.w);
    this.e.replaceChildren(...luzem.map(klocek), zrob('div', { className: 'petla' }, klocek(e.klocki.find((k) => k.id === 'petla')), zrob('div', { className: 'wnetrze' }, ...srodek.map(klocek)), zrob('i'))); ozdob(this.e);
  }
  /** Litery największe, przy jakich cały program mieści się naraz. */
  rozmiar(szer, wys) {
    const s = this.e.style; s.maxWidth = szer + 'px'; let r = Math.min(25, szer / 13); for (; ; r *= .95) { s.fontSize = r + 'px'; if (r <= 11 || (this.e.offsetHeight <= wys && ![...this.e.querySelectorAll('.kl')].some((b) => b.offsetHeight > r * 2.35))) break; }
    return [this.e.offsetWidth, this.e.offsetHeight];
  }
}

// ------------------------------------------------------------------ sceneria

/** niebo: kolor u góry i na dole; dal: obrazki w tle, przygaszone, żeby nikt nie wziął ich za coś do złapania. */
const TLO = {
  laka: { niebo: ['#8fd3f4', '#e9f7df'], ziemia: ['#8fca6b', '#74b153'], dal: ['🌳', '🏡', '🌳'], chmury: 1 }, las: { niebo: ['#a9dcc0', '#eef6dc'], ziemia: ['#6aa659', '#528a45'], dal: ['🌲', '🌳', '🌲', '🌲'], chmury: 1 },
  kosmos: { niebo: ['#17183f', '#5b4a9c'], ziemia: ['#9a93c4', '#7f77ad'], dal: ['🌍', '🌕'], gwiazdy: 1 }, woda: { niebo: ['#6fd0ec', '#1f6ea6'], ziemia: ['#edd9a3', '#dcc182'], dal: ['🪸', '🌿', '🪸'], babelki: 1 },
  miasto: { niebo: ['#9fd6f3', '#fbf0da'], ziemia: ['#9298a3', '#777d88'], dal: ['🏢', '🏠', '🏬', '🏢', '🏫'], chmury: 1 }, zima: { niebo: ['#a9d3ee', '#f1f8fc'], ziemia: ['#ffffff', '#d9e8f3'], dal: ['🏔️', '🌲', '🏔️', '🌲'], snieg: 1 },
  plaza: { niebo: ['#7fd0f2', '#fdf1cf'], ziemia: ['#f3dba0', '#e2c37e'], dal: ['🌴', '⛱️', '🌴'], chmury: 1, morze: 1 }, noc: { niebo: ['#1a2150', '#6a5fa6'], ziemia: ['#4b6b59', '#3b5648'], dal: ['🏠', '🌲', '🌙'], gwiazdy: 1 }, pustynia: { niebo: ['#fbcf8a', '#fef3d8'], ziemia: ['#ecbd74', '#d8a357'], dal: ['🐪', '⛺', '🐪'], chmury: 1 },
};
/** Obrazki jednej gry: rzeczy, bohater, serduszka i to, co stoi w tle. */
export const znakiGry = (p) => [...[...p.dobre, ...p.zle].map((x) => RZECZ[x].znak), BOHATER[p.kto].znak, BOHATER[p.kto].bok, ...TLO[p.tlo].dal, '☁️', '❤️'].filter(Boolean);
/** Czy niebo w tej grze jest ciemne, więc napis na nim musi być jasny. */
export const ciemno = (p) => !!TLO[p.tlo].gwiazdy;
const W_PRAWO = new Set(['🚀', '✈️']), SKOS = { '🚀': 1, '✈️': 1 };      // reszta zwierząt i aut patrzy na obrazkach w lewo
const PASEK = 66, NAJDLUZEJ = 90;

export class Gra {
  /** koniec(wynik, punkty, sekundy): „wygrana”, „przegrana”, „stop”, „czas”. dzwiek: { tik, punkt, ojej, hura }. */
  constructor({ koniec, dzwiek = {} }) {
    this.koniec = koniec; this.dzwiek = dzwiek; this.otwarta = false; this.obrazy = new Map(); this.tlo = zrob('canvas', { className: 'tlo' }); this.plotno = zrob('canvas', { className: 'plansza', tabIndex: 0 }); this.plotno.setAttribute('role', 'application');
    this.pkt = zrob('span', { className: 'pkt' }); this.serca = zrob('span', { className: 'serca' }); this.x = zrob('button', { type: 'button', className: 'zamknij-gre', textContent: '✕' }); this.x.setAttribute('aria-label', 'Zakończ grę'); this.napis = zrob('div', { className: 'napis' }); this.napis.setAttribute('aria-live', 'polite');
    this.e = zrob('div', { id: 'gra' }, this.tlo, this.plotno, zrob('div', { className: 'gora' }, this.pkt, this.serca, this.x), this.napis); this.e.setAttribute('role', 'dialog'); this.e.setAttribute('aria-modal', 'true'); this.e.setAttribute('aria-label', 'Gra');
    this.x.addEventListener('click', () => this.#koncz('stop', 0)); const gdzie = (e) => { this.cel = { x: e.clientX, y: e.clientY }; };
    this.plotno.addEventListener('pointerdown', (e) => { e.preventDefault(); if (this.pauza) return this.#wroc(); gdzie(e); this.#dotkniete(e.clientX, e.clientY); try { this.plotno.setPointerCapture(e.pointerId); } catch { /* sztuczne dotknięcie */ } }); this.plotno.addEventListener('pointermove', (e) => { if (e.buttons || e.pointerType !== 'touch') gdzie(e); });
    this.klawisz = (e) => { const s = this.s * .8, c = this.cel || { x: this.b.x, y: this.b.y }; if (e.key === 'Escape') this.#koncz('stop', 0); else if (e.key === 'ArrowLeft') this.cel = { ...c, x: c.x - s }; else if (e.key === 'ArrowRight') this.cel = { ...c, x: c.x + s }; else if (e.key === 'ArrowUp' && this.p.rodzaj !== 'skacze') this.cel = { ...c, y: c.y - s }; else if (e.key === 'ArrowDown') this.cel = { ...c, y: c.y + s }; else if (e.key === ' ' || e.key === 'ArrowUp') this.#skok(); else return; e.preventDefault(); };
    this.rozmiar = () => this.#wymierz(); this.widac = () => { if (document.hidden) this.#stoj(); };
  }

  // ---- początek i koniec
  async graj(p, { spokoj = false, wariant = 'zwykly' } = {}) {
    this.zamknij(); const nr = (this.nr = (this.nr || 0) + 1); this.p = p; this.spokoj = spokoj; this.wariant = wariant; this.otwarta = true; Object.assign(this, { rzeczy: [], iskry: [], dymki: [], t: 0, od: -2.4, nast: .1, wynik: 0, zycia: p.serca, cel: null, droga: 0, mina: null, minaDo: 0, odporny: 0, pauza: false, gotowe: null, odliczone: 0, okno: null, dal: [] });
    this.b = { x: 0, y: 0, vy: 0, naZiemi: true }; document.getElementById('scena').append(this.e); document.body.classList.add('w-grze'); this.#licznik(); this.#wymierz(true); this.plotno.setAttribute('aria-label', 'Gra. Strzałki ruszają bohaterem, spacja to skok, Escape kończy.'); this.plotno.focus({ preventScroll: true });
    addEventListener('keydown', this.klawisz); addEventListener('resize', this.rozmiar); document.addEventListener('visibilitychange', this.widac); this.#pisz('3');
    const dal = await this.#wczytaj(p); if (nr !== this.nr || !this.otwarta) return; this.dal = dal; this.#sceneria(); this.ost = performance.now(); this.petla = requestAnimationFrame((t) => this.#klatka(t));
  }
  /** Nieruchomy obrazek gry: ta sama sceneria, ten sam bohater i te same rzeczy, co w grze. Ogląda go dorosły, który grę wysyła, i ktoś, kto ją dostał. `okno` to szerokość ekranu, dla jakiego rysujemy: im mniejsza, tym wszystko większe. `nad`: tyle miejsca u góry zostaje na tytuł, a tyle z prawej (`bok`) i na dole (`pod`) zasłania panel. `maly`: miniatura, więc bohater i dwie rzeczy zamiast pięciu. */
  async plakat(p, szer, wys, { wariant = 'zwykly', okno = szer, nad = 0, bok = 0, pod = 0, maly = false, gestosc = Math.min(devicePixelRatio || 1, 2) } = {}) {
    this.wariant = wariant; const dal = await this.#wczytaj(p);                                       // dalej już bez czekania, więc dwa obrazki naraz się nie pomieszają
    const napis = nad * okno / szer, tnij = p.rodzaj === 'jedzie' ? 0 : Math.max(0, PASEK - 24 - napis);        // w grze jest u góry miejsce na punkty i krzyżyk; na obrazku ucinamy je albo stoi tam tytuł
    Object.assign(this, { p, dal, spokoj: true, okno: [okno, okno * wys / szer + tnij, gestosc * szer / okno], rzeczy: [], iskry: [], dymki: [], czas: 0, droga: 0, mina: 'radosc', odporny: 0, cel: null, gotowe: null, b: { x: 0, y: 0, vy: 0, naZiemi: true } });
    this.#wymierz(true); this.ziemia -= pod * okno / szer; this.gora = Math.max(this.gora, tnij + napis + this.s * (p.rodzaj === 'jedzie' ? .7 : .5)); this.#sceneria();
    const { s, b, gora, ziemia } = this, W = this.W - bok * okno / szer, r = p.rodzaj, D = p.dobre, Z = p.zle, dol = ziemia - s * .4, co = (i, zla) => (zla ? Z : D)[i % (zla ? Z : D).length];
    // gdzie co leży: [ułamek szerokości, ułamek wysokości między górą a ziemią, zła?]. Gdy złych nie ma, w tym miejscu nie ma nic, a gdy są same złe, stoją w obu.
    const uklad = { lapie: [[.13, .5], [.3, -.16], [.72, .56, 1], [.9, -.02], [.6, -.24]], skacze: [[.6, .06], [p.kto === 'panda' ? .5 : .385, 1, 1], [.75, 1], [.91, -.1]], leci: [[.46, .12], [.55, .78], [.76, .4, 1], [.92, .84], [.93, .02]], jedzie: [[.48, .17], [.7, .5, 1], [.92, .83], [.9, .17]], stuka: [[.15, .3], [.36, .72], [.52, .12], [.7, .62, 1], [.87, .22]] }[r];
    if (r === 'lapie') b.x = W * .47; if (r === 'skacze') { b.x = W * (p.kto === 'panda' ? .28 : .37); b.y = Math.max(ziemia - s * (Z.length ? 1.02 : .8), tnij + napis + s * (p.kto === 'panda' ? 1.86 : 1)); b.naZiemi = false; b.vy = -1; } if (r === 'leci' || r === 'jedzie') { b.x = Math.max(s * .95, W * .2); b.y = r === 'jedzie' ? (gora + ziemia) / 2 : gora + (dol - gora) * .5; }
    const dobre = uklad.filter((u) => !u[2]), widac = maly ? [dobre[Z.length && D.length ? 0 : 1], uklad.find((u) => u[2]) && Z.length ? uklad.find((u) => u[2]) : dobre[0]] : uklad;
    let nr = 0; for (const [x, y0, zla] of widac) {
      const y = napis && r !== 'skacze' ? (y0 + .24) / 1.24 : Math.max(napis ? 0 : -1, y0);         // pod tytułem nic nie wchodzi na litery
      if (zla ? !Z.length : !D.length && !Z.length) continue; const zle = zla || !D.length, k = co(zla ? 0 : nr++, zle), w = s * (r === 'stuka' ? 1.1 : zle ? .86 : .8); this.rzeczy.push({ co: k, zla: zle, znak: RZECZ[k].znak, s: w, t: 1, a: (x - .5) * .5, x: W * x, y: r === 'skacze' && y === 1 ? ziemia - w * .46 : r === 'jedzie' ? gora + (ziemia - gora) * y : gora + (dol - gora) * y }); }
    this.#maluj(); const c = zrob('canvas', { width: Math.round(szer * gestosc), height: Math.round(wys * gestosc), className: 'plakat-gry' }), k = c.getContext('2d'); for (const x of [this.tlo, this.plotno]) k.drawImage(x, 0, c.height - x.height); this.okno = null; return c;
  }
  /** Znika bez słowa: Pandziczek zasypia, kończy się czas albo zaczyna się coś innego. */
  zamknij() { if (!this.otwarta) return; this.otwarta = false; this.nr++; cancelAnimationFrame(this.petla); clearTimeout(this.potem); removeEventListener('keydown', this.klawisz); removeEventListener('resize', this.rozmiar); document.removeEventListener('visibilitychange', this.widac); this.e.remove(); document.body.classList.remove('w-grze'); }
  #koncz(wynik, czekaj = 1500) {
    if (!this.otwarta || this.gotowe) return; this.gotowe = wynik; const pkt = this.wynik, sek = Math.round(Math.max(0, this.t)), dalej = () => { this.zamknij(); this.koniec(wynik, pkt, sek); }; if (!czekaj) return dalej();
    if (wynik === 'wygrana') { this.dzwiek.hura?.(); this.#mina('radosc', 9); this.#pisz('Wygrana!'); if (!this.spokoj) for (let i = 0; i < 46; i++) this.iskry.push(this.#iskra(this.W / 2 + L(-.3, .3) * this.W, this.H * .42, 1.7)); } else { this.#mina('ojej', 9); this.#pisz(this.p.blad ? 'Coś tu nie gra…' : wynik === 'czas' ? 'Koniec czasu' : 'Koniec serduszek'); } this.potem = setTimeout(dalej, czekaj);
  }
  #stoj() { if (this.gotowe || this.pauza) return; this.pauza = true; cancelAnimationFrame(this.petla); this.#pisz('Dotknij, żeby grać dalej', 'male'); }
  #wroc() { this.pauza = false; this.#pisz(''); this.ost = performance.now(); this.petla = requestAnimationFrame((t) => this.#klatka(t)); }
  #pisz(t, klasa = '') { this.napis.textContent = t; this.napis.className = 'napis ' + klasa; if (t && !this.spokoj) this.napis.animate?.([{ transform: 'scale(.6)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'ease-out' }); }
  #licznik() { const p = this.p, cel = p.blad === 'cel' ? 500 : p.cel; this.pkt.replaceChildren(zrob('b', { textContent: this.wynik }), ` z ${cel}`); this.pkt.setAttribute('aria-label', `Punkty: ${this.wynik} z ${cel}`); const ma = p.zle.length || p.blad === 'serce'; this.serca.hidden = !ma; if (!ma) return; this.serca.setAttribute('aria-label', `Serduszka: ${this.zycia}`); this.serca.textContent = '❤️'.repeat(p.serca); ozdob(this.serca); [...this.serca.children].forEach((x, i) => x.classList.toggle('puste', i >= this.zycia)); }

  // ---- obrazki i wymiary
  async #wczytaj(p) {
    await wczytajObrazki(); const t = TLO[p.tlo], znaki = [...p.dobre, ...p.zle].map((x) => RZECZ[x].znak), b = BOHATER[p.kto], ma = new Set(znaki), dal = t.dal.filter((z) => !ma.has(z)); znaki.push(...dal, '☁️', ...(b.znak ? [b.znak, b.bok] : []));
    const jeden = async (klucz, src) => { if (this.obrazy.has(klucz)) return; const i = new Image(); i.src = src; try { await i.decode(); this.obrazy.set(klucz, i); } catch { /* zostaje znak z telefonu */ } };
    await Promise.all([...new Set(znaki)].map((z) => { const a = adresObrazka(z); return a ? jeden(z, a) : this.obrazy.set(z, this.#zeZnaku(z)); })); await Promise.all(['stoi', 'radosc', 'ojej'].map((m) => jeden('panda-' + m, new URL(`postac/gra/${this.wariant === 'swiateczny' ? 'swiateczny' : 'zwykly'}-${m}.webp`, import.meta.url).href))); return dal;
  }
  #zeZnaku(z) { const c = zrob('canvas', { width: 128, height: 128 }), k = c.getContext('2d'); k.font = '100px sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(z, 64, 70); return c; }
  #wymierz(pierwszy = false) {
    const przed = { w: this.W, s: this.s, dol: this.ziemia, gora: this.gora };
    const o = this.okno, W = (this.W = o ? o[0] : innerWidth), H = (this.H = o ? o[1] : innerHeight), d = (this.d = o ? o[2] : Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.6e6 / (W * H)))), r = this.p.rodzaj; for (const c of [this.tlo, this.plotno]) { c.width = Math.round(W * d); c.height = Math.round(H * d); }
    this.s = ogr(Math.min(W, H) * (r === 'skacze' ? .215 : .195), 54, 132); this.ziemia = H - (r === 'skacze' ? Math.max(70, H * .2) : r === 'leci' ? H * .07 : r === 'jedzie' ? H * .06 : Math.max(46, H * .12)); this.gora = PASEK + this.s * .5; if (r === 'jedzie') this.gora = Math.max(this.gora, H * .36);
    const s = this.s, b = this.b, lot = r === 'leci' || r === 'jedzie';
    if (pierwszy) {
      b.x = r === 'lapie' || r === 'stuka' ? W / 2 : Math.max(s * .85, W * .17);
      b.y = lot ? (this.gora + this.ziemia) / 2 : this.ziemia;
      return;
    }
    // Po obrocie zachowaj tor i postęp ruchu. Skok mierzymy od ziemi, lot od góry planszy.
    const skala = s / przed.s, poziom = W / przed.w;
    const tor = (y) => this.gora + (y - przed.gora) * (this.ziemia - this.gora) / Math.max(1, przed.dol - przed.gora);
    const odDolu = (y) => this.ziemia - (przed.dol - y) * skala;
    b.x = r === 'lapie' ? ogr(b.x * poziom, s / 2, W - s / 2) : r === 'stuka' ? W / 2 : Math.max(s * .85, W * .17);
    b.y = lot ? tor(b.y) : b.naZiemi ? this.ziemia : odDolu(b.y);
    if (r === 'skacze' && !b.naZiemi) { b.vy *= skala; b.g *= skala; }
    if (this.cel) { this.cel.x *= poziom; if (lot) this.cel.y = tor(this.cel.y); }
    for (const q of this.rzeczy) {
      q.s *= skala;
      if (r === 'lapie' || r === 'stuka') {
        const bok = s * (r === 'lapie' ? .55 : .7);
        q.x = ogr(q.x * poziom, bok, W - bok);
        if (r === 'lapie') q.y = PASEK + (q.y - PASEK) * (this.ziemia - PASEK) / Math.max(1, przed.dol - PASEK);
        else q.y = ogr(tor(q.y), PASEK + s * .7, this.ziemia - s * 1.5);
      } else {
        q.x *= (W + s) / (przed.w + przed.s);
        q.y = lot ? tor(q.y) : odDolu(q.y);
      }
    }
    this.#sceneria();
    if (this.pauza) this.#maluj();
  }
  /** Tło rysuje się raz, na osobnym płótnie, więc w czasie gry telefon ma mało do roboty. */
  #sceneria() {
    const k = this.tlo.getContext('2d'), { W, H, d, s } = this, t = TLO[this.p.tlo], z = this.ziemia, r = this.p.rodzaj; k.setTransform(d, 0, 0, d, 0, 0); const g = k.createLinearGradient(0, 0, 0, H); g.addColorStop(0, t.niebo[0]); g.addColorStop(1, t.niebo[1]); k.fillStyle = g; k.fillRect(0, 0, W, H); const h = r === 'jedzie' ? H * .3 : z;
    if (t.gwiazdy) for (let i = 0; i < 70; i++) { k.fillStyle = `rgba(255,255,255,${L(.35, .95)})`; k.beginPath(); k.arc(L(0, W), L(0, h), L(.6, 2.1), 0, 7); k.fill(); }
    if (t.chmury) { k.globalAlpha = .75; for (const [x, y, q] of [[.16, .2, 1.1], [.78, .15, 1.5], [.5, .32, .8]]) this.#rys(k, '☁️', W * x, PASEK + h * y, s * q); k.globalAlpha = 1; }
    if (t.morze) { k.fillStyle = '#4fb6da'; k.fillRect(0, h - s * .9, W, s); k.fillStyle = 'rgba(255,255,255,.4)'; k.fillRect(0, h - s * .9, W, 3); }
    if (!t.gwiazdy || this.p.tlo === 'noc') { k.fillStyle = t.ziemia[1]; k.globalAlpha = .45; k.beginPath(); k.moveTo(0, H); for (let x = 0; x <= W + 20; x += 20) k.lineTo(x, h - s * (.45 + .3 * Math.sin(x / (s * 2.1)) + .15 * Math.sin(x / (s * .9) + 1))); k.lineTo(W, H); k.fill(); k.globalAlpha = 1; }
    const n = Math.max(3, Math.round(W / (s * 1.9))); if (this.dal.length) for (let i = 0; i < n; i++) { const x = W * (i + .5) / n + s * .5 * Math.sin(i * 2.4), z0 = this.dal[i % this.dal.length], niebo = /[🌍🌕🌙]/u.test(z0), w = s * (1.25 + .5 * Math.abs(Math.sin(i * 1.7))); if (niebo && i >= this.dal.length) continue; k.globalAlpha = niebo ? .62 : .5; this.#rys(k, z0, x, niebo ? PASEK + h * (.2 + .12 * (i % 3)) : h - w * .42, w); } k.globalAlpha = 1;
    const gz = k.createLinearGradient(0, h, 0, H); gz.addColorStop(0, t.ziemia[0]); gz.addColorStop(1, t.ziemia[1]); k.fillStyle = gz; k.fillRect(0, h, W, H - h);
    if (r === 'jedzie') { k.fillStyle = '#5e636e'; k.fillRect(0, this.gora - s * .62, W, this.ziemia - this.gora + s * 1.24); k.fillStyle = '#f4efe6'; k.fillRect(0, this.gora - s * .62, W, 4); k.fillRect(0, this.ziemia + s * .62 - 4, W, 4); } else { k.fillStyle = 'rgba(255,255,255,.28)'; k.fillRect(0, h, W, 5); }
  }
  #rys(k, klucz, x, y, w, { obrot = 0, lustro = false, sx = 1, sy = 1 } = {}) { const i = this.obrazy.get(klucz); if (!i) return; const iw = i.naturalWidth || i.width, ih = i.naturalHeight || i.height, h = w * ih / iw; k.save(); k.translate(x, y); if (obrot) k.rotate(obrot); k.scale(lustro ? -sx : sx, sy); k.drawImage(i, -w / 2, -h / 2, w, h); k.restore(); }

  // ---- jedna klatka
  #klatka(teraz) { if (!this.otwarta || this.pauza) return; const dt = Math.min(.034, (teraz - this.ost) / 1000); this.ost = teraz; this.#krok(dt); this.#maluj(); this.petla = requestAnimationFrame((t) => this.#klatka(t)); }
  #krok(dt) {
    const p = this.p; this.czas = (this.czas || 0) + dt; this.#bohater(dt); for (const l of [this.iskry, this.dymki]) for (const x of l) { x.t += dt; x.x += (x.vx || 0) * dt; x.y += x.vy * dt; if (x.g) x.vy += x.g * dt; } this.iskry = this.iskry.filter((x) => x.t < x.T); this.dymki = this.dymki.filter((x) => x.t < x.T); if (this.gotowe) return;
    if (this.od < 0) { this.od += dt; const n = Math.ceil(-this.od / .6); if (n !== this.odliczone) { this.odliczone = n; this.#pisz(n > 3 ? '3' : n > 0 ? String(n) : 'Start!'); this.dzwiek.tik?.(n <= 0); if (n <= 0) setTimeout(() => { if (this.napis.textContent === 'Start!') this.#pisz(''); }, 550); } if (this.od < 0) return; }
    this.t += dt; this.droga += dt; if (p.blad && this.t > 11) return this.#koncz('przegrana'); if (this.t > NAJDLUZEJ) return this.#koncz('czas'); this.nast -= dt; if (this.nast <= 0) this.#nowaRzecz(); this.#rzeczy(dt);
  }
  /** Ile sekund rzecz jest w drodze. Tyle samo na telefonie i na tablecie, więc gra jest wszędzie tak samo trudna. */
  get wDrodze() { const t = this.p.blad === 'szybko' ? 30 : this.p.tempo; return t > 5 ? .5 : this.p.rodzaj === 'stuka' ? 3 - .38 * t : this.p.rodzaj === 'skacze' ? 3.3 - .4 * t : 3.7 - .45 * t; }
  #nowaRzecz() {
    const p = this.p, { W, s } = this, zla = !p.dobre.length || (p.zle.length && (this.zRzedu = Math.random() < [0, .34, .48, .62][p.ile] ? (this.zRzedu || 0) + 1 : 0) > 0 && this.zRzedu < 4), co = z1(zla ? p.zle : p.dobre), r = { co, zla, znak: RZECZ[co].znak, s: s * (zla ? .82 : .74), t: 0, a: L(-.2, .2) }; if (!zla) this.zRzedu = 0;
    if (p.rodzaj === 'lapie') { let x; for (let i = 0; i < 6; i++) { x = L(s * .55, W - s * .55); if (Math.abs(x - (this.ostX ?? -999)) > s * 1.05) break; } this.ostX = x; Object.assign(r, { x, y: PASEK - s * .2 }); this.nast = Math.max(.32, .98 - .09 * p.tempo); }
    else if (p.rodzaj === 'stuka') { if (this.rzeczy.length > 3) { this.nast = .2; return; } let x, y; for (let i = 0; i < 20; i++) { x = L(s * .7, W - s * .7); y = L(PASEK + s * .7, this.ziemia - s * 1.5); if (!this.rzeczy.some((q) => Math.hypot(q.x - x, q.y - y) < s * 1.35)) break; } Object.assign(r, { x, y, s: s * 1.1 }); this.nast = Math.max(.35, .95 - .1 * p.tempo); }
    else if (p.rodzaj === 'skacze') { const wysoko = !zla && Math.random() < .55; Object.assign(r, { x: W + s, y: this.ziemia - r.s * .46 - (wysoko ? s * 1.35 : 0), wysoko }); this.nast = this.#lot().T + L(.35, .85); }
    else { let y; if (p.rodzaj === 'jedzie') { const tor = Math.floor(Math.random() * 3); y = this.gora + (this.ziemia - this.gora) * (tor + .5) / 3; } else for (let i = 0; i < 6; i++) { y = L(this.gora, this.ziemia - s * .5); if (Math.abs(y - (this.ostY ?? -999)) > s) break; } this.ostY = y; Object.assign(r, { x: W + s, y }); this.nast = Math.max(.36, 1.05 - .1 * p.tempo); }
    this.rzeczy.push(r);
  }
  /** Skok trwa tyle, żeby na każdym ekranie dało się przeskoczyć przeszkodę. */
  #lot() { const v = (this.W + this.s) / this.wDrodze, T = Math.max(.74, this.s * 1.5 / v + .3), h = this.s * 1.75; return { v, T, g: 8 * h / (T * T), skok: 4 * h / T }; }
  #skok() { const b = this.b; if (this.p.rodzaj !== 'skacze' || !b.naZiemi || this.gotowe) return; b.naZiemi = false; b.vy = -this.#lot().skok; b.g = this.#lot().g; }
  #bohater(dt) {
    const { b, p, s, W } = this, c = this.cel, odwrot = p.blad === 'odwrotnie', idz = 1 - Math.exp(-13 * dt);
    if (p.rodzaj === 'lapie' && c) { const x = ogr(odwrot ? W - c.x : c.x, s * .5, W - s * .5), bylo = b.x; b.x += (x - b.x) * idz; b.pochyl = ogr((b.x - bylo) / (dt * W) * .5, -.22, .22); }
    else if (p.rodzaj === 'skacze') { if (!b.naZiemi) { b.vy += b.g * dt; b.y += b.vy * dt; if (b.y >= this.ziemia) { b.y = this.ziemia; b.vy = 0; b.naZiemi = true; } } }
    else if ((p.rodzaj === 'leci' || p.rodzaj === 'jedzie') && c) { const y = ogr(odwrot ? this.gora + this.ziemia - c.y : c.y, this.gora, this.ziemia - (p.rodzaj === 'leci' ? s * .4 : 0)), bylo = b.y; b.y += (y - b.y) * idz; b.pochyl = ogr((b.y - bylo) / (dt * this.H) * .4, -.28, .28); }
    if (this.minaDo && this.czas > this.minaDo) { this.mina = null; this.minaDo = 0; } if (this.odporny > 0) this.odporny -= dt;
  }
  /** Środek bohatera: na ziemi stoi, a w locie wisi w miejscu. */
  get srodek() { const { b, s } = this, r = this.p.rodzaj; return { x: b.x, y: r === 'leci' || r === 'jedzie' ? b.y : b.y - s * .55 }; }
  #rzeczy(dt) {
    const { p, s } = this, r = p.rodzaj, m = this.srodek, zostaja = [], v = r === 'lapie' ? (this.ziemia - PASEK + s) / this.wDrodze : (this.W + s) / this.wDrodze;
    for (const x of this.rzeczy) {
      x.t += dt; if (r === 'stuka') { if (x.t < this.wDrodze) zostaja.push(x); continue; } if (r === 'lapie') { x.y += v * dt; x.a += dt * .7 * (x.a < 0 ? -1 : 1); } else x.x -= v * dt;
      const blisko = Math.hypot(x.x - m.x, x.y - m.y) < s * (x.zla ? .62 : .78), dalej = r === 'lapie' ? x.y > this.ziemia + s * .4 : x.x < -s; if (blisko && !(x.zla && this.odporny > 0)) { this.#trafione(x); continue; } if (dalej) { if (x.zla && !p.dobre.length) this.#punkt(x, m.x, m.y - s); continue; } zostaja.push(x);
    }
    this.rzeczy = this.gotowe ? [] : zostaja;
  }
  #dotkniete(x, y) { if (this.p.rodzaj === 'skacze') return this.#skok(); if (this.p.rodzaj !== 'stuka' || this.od < 0 || this.gotowe) return; const t = this.rzeczy.map((r) => [Math.hypot(r.x - x, r.y - y), r]).filter(([o]) => o < this.s * .85).sort((a, b) => a[0] - b[0])[0]; if (!t) return; this.rzeczy = this.rzeczy.filter((r) => r !== t[1]); this.#trafione(t[1]); }
  #trafione(x) { const b = this.p.blad; if (x.zla ? b === 'nagroda' : b !== 'serce') return this.#punkt(x, x.x, x.y); this.zycia--; this.odporny = 1.1; this.#licznik(); this.dzwiek.ojej?.(); this.#mina('ojej', .8); this.#dymek('−1', x.x, x.y, '#b3123c'); if (navigator.vibrate && !this.spokoj) navigator.vibrate(40); if (this.zycia <= 0) this.#koncz('przegrana'); }
  #punkt(x, px, py) { const ile = this.p.blad === 'zero' ? 0 : 1; this.wynik += ile; this.#licznik(); this.dzwiek.punkt?.(this.wynik); this.#mina('radosc', .5); this.#dymek('+' + ile, px, py, '#2f6b2a'); if (!this.spokoj && ile) for (let i = 0; i < 7; i++) this.iskry.push(this.#iskra(px, py)); if (this.wynik >= (this.p.blad === 'cel' ? 500 : this.p.cel)) this.#koncz('wygrana'); }
  #mina(m, ile) { this.mina = m; this.minaDo = (this.czas || 0) + ile; } #dymek(t, x, y, kolor) { this.dymki.push({ t: 0, T: .8, tekst: t, x, y: y - this.s * .3, vy: -70, kolor }); }
  #iskra(x, y, moc = 1) { const a = L(0, 6.3), v = L(90, 260) * moc; return { t: 0, T: L(.5, .9) * moc, x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90 * moc, g: 520, r: L(3, 7) * (moc > 1 ? 1.3 : 1), kolor: z1(['#ffd479', '#e58baa', '#a9d8ef', '#b9dfa4', '#fffdf9']) }; }

  #maluj() {
    const k = this.plotno.getContext('2d'), { W, H, d, s, p } = this, r = p.rodzaj, m = this.srodek; k.setTransform(d, 0, 0, d, 0, 0); k.clearRect(0, 0, W, H); const v = (W + s) / this.wDrodze, jedzie = r === 'skacze' || r === 'leci' || r === 'jedzie';
    if (jedzie && !this.spokoj) { const o = (this.droga * v) % (s * 1.6); k.fillStyle = r === 'jedzie' ? 'rgba(244,239,230,.85)' : 'rgba(43,35,32,.13)'; if (r === 'jedzie') for (const q of [1, 2]) for (let x = -o; x < W; x += s * 1.6) k.fillRect(x, this.gora + (this.ziemia - this.gora) * q / 3 - 3, s * .8, 6); else for (let x = -o; x < W + s; x += s * 1.6) { k.beginPath(); k.ellipse(x, this.ziemia + (H - this.ziemia) * .4, s * .42, Math.max(3, s * .07), 0, 0, 7); k.fill(); } }
    const cien = (x, y, w) => { k.fillStyle = 'rgba(43,35,32,.2)'; k.beginPath(); k.ellipse(x, y, w * .4, w * .1, 0, 0, 7); k.fill(); };
    if (r !== 'stuka' && r !== 'leci') cien(this.b.x, r === 'jedzie' ? this.b.y + s * .42 : this.ziemia + s * .02, r === 'skacze' ? s * (1 - ogr((this.ziemia - this.b.y) / (s * 4), 0, .5)) : s);
    for (const x of this.rzeczy) { if (r === 'skacze' || r === 'jedzie') cien(x.x, r === 'skacze' ? this.ziemia + 2 : x.y + x.s * .42, x.s); const q = r === 'stuka' ? Math.min(1, x.t * 6) * ogr((this.wDrodze - x.t) * 3.5, .001, 1) : 1; this.#rys(k, x.znak, x.x, x.y, x.s * q, { obrot: r === 'lapie' ? x.a : 0 }); }
    if (r !== 'stuka' || p.kto === 'panda') this.#rysBohatera(k, m);
    for (const x of this.iskry) { k.globalAlpha = 1 - x.t / x.T; k.fillStyle = x.kolor; k.beginPath(); k.arc(x.x, x.y, x.r, 0, 7); k.fill(); }
    k.textAlign = 'center'; k.font = `800 ${Math.round(s * .44)}px 'Baloo 2', system-ui, sans-serif`; k.lineJoin = 'round'; for (const x of this.dymki) { k.globalAlpha = Math.min(1, (x.T - x.t) * 4); k.lineWidth = 6; k.strokeStyle = '#fffdf9'; k.strokeText(x.tekst, x.x, x.y); k.fillStyle = x.kolor; k.fillText(x.tekst, x.x, x.y); } k.globalAlpha = 1;
  }
  #rysBohatera(k, m) {
    const { p, s, b } = this, r = p.rodzaj, t = this.spokoj ? 0 : this.czas || 0, bieg = r === 'skacze' && b.naZiemi, hop = bieg ? Math.abs(Math.sin(t * 11)) * s * .1 : r === 'leci' || r === 'jedzie' ? Math.sin(t * (r === 'jedzie' ? 22 : 4)) * s * (r === 'jedzie' ? .012 : .05) : 0; if (this.odporny > 0 && !this.gotowe && Math.floor(this.odporny * 9) % 2 && !this.spokoj) k.globalAlpha = .45;
    if (p.kto === 'panda') { const w = s * 1.15, i = this.obrazy.get('panda-stoi'), h = i ? w * i.naturalHeight / i.naturalWidth : w; this.#rys(k, 'panda-' + (this.mina || 'stoi'), r === 'stuka' ? this.W / 2 : m.x, (r === 'leci' || r === 'jedzie' ? m.y : r === 'stuka' ? this.ziemia + s * .35 - h / 2 : b.y - h / 2 + s * .08) - hop, w, { obrot: (b.pochyl || 0) + (bieg ? Math.sin(t * 11) * .06 : 0) }); }
    else { const h = BOHATER[p.kto], bokiem = r === 'skacze' || r === 'leci' || r === 'jedzie', z = bokiem ? h.bok : h.znak, skos = SKOS[z] ? (bokiem ? .78 : -.78) : 0; this.#rys(k, z, m.x, m.y - hop, s * 1.14, { lustro: bokiem && !W_PRAWO.has(z), obrot: skos + (bokiem && !skos && !W_PRAWO.has(z) ? (b.pochyl || 0) : b.pochyl || 0) + (bieg ? Math.sin(t * 11) * .07 : 0) + (r === 'skacze' && !b.naZiemi ? ogr(b.vy / 2400, -.25, .25) : 0) }); } k.globalAlpha = 1;
  }
}
