// „Droga Pandziczka” na cały ekran: plansza z drewnianych klocków obszytych filcem, pulpit ze strzałkami i Pandziczek, który robi dokładnie to, co jest w programie.
// Dokąd prowadzi program, wie tylko wspolne/uklada-droge.js, a co przy tym powiedzieć, tylko wspolne/droga.js. Tu jest pokazywanie i dotykanie. Wygląd: droga.css i obrazki w droga/.
// Krzyżyk działa zawsze. Nie ma zegara, punktów ani niczego, co by poganiało.
import { adresObrazka, wczytajObrazki } from './obrazki3d.js';
import { CELE, MIEJSCA, STOI, ZBIERA } from './tresci/droga.js';
import { ile, losy, najkrotsza, obok, odczytaj, przebieg, RAZY, rozwin, zapisz } from './wspolne/uklada-droge.js';

const zrob = (co, wl = {}, ...d) => { const e = Object.assign(document.createElement(co), wl); e.append(...d); return e; }, nazwij = (e, t) => { e.setAttribute('aria-label', t); return e; }, czekaj = (ms) => new Promise((r) => { setTimeout(r, ms); });
/** Style i obrazki wczytują się dopiero z zabawą. Bez stylów nic nie pokazujemy, a na obrazki czekamy najwyżej półtorej sekundy: na słabym internecie lepiej zacząć, a reszta dojdzie za chwilę. */
export function gotowa(wariant) {
  const plik = (n) => new URL(n, import.meta.url).href, styl = new Promise((ok) => { const l = zrob('link', { rel: 'stylesheet', href: plik('droga.css') }); l.onload = l.onerror = ok; document.head.append(l); });
  return Promise.all([styl, Promise.race([czekaj(1500), Promise.all(['pola', 'rzeczy', 'klocki', 'start', 'deska', 'filc', 'pandziczek-' + (wariant === 'swiateczny' ? 'swiateczny' : 'zwykly')].map((n) => zrob('img', { src: plik(`droga/${n}.webp`) }).decode().catch(() => {})))])]);
}

const SLOWO = { P: 'w prawo', L: 'w lewo', G: 'do góry', D: 'na dół' }, KLAWISZ = { ArrowRight: 'P', ArrowLeft: 'L', ArrowUp: 'G', ArrowDown: 'D' }, NUTA = { L: 0, D: 2, G: 4, P: 6 };       // każdy kierunek ma swój dźwięk, więc program to także melodia
/** Plansza jest narysowana z góry, pod kątem 50 stopni: rząd w głąb ma na ekranie 0,766 boku pola, stoi się 0,378 boku pod jego górnym brzegiem, a przód klocka wystaje 0,234. Nad planszą musi się zmieścić głowa. */
const GLAB = .766, STANIE = .378, PRZOD = .234, GLOWA = .74;
const JEDNA = new Set(['🌍', '🪐']);                 // dwie Ziemie obok siebie wyglądają na pomyłkę
const POLA = { laka: 0, las: 2, zima: 4, plaza: 6, staw: 8, kosmos: 10 }, RZECZY = { krzaczek: 0, kaluza: 1, zaspa: 2, krater: 3, meta: 4 };
/** Pozy w droga/pandziczek-*.webp, wycięte z naszych filmików: stoi, mruga, krok jedną łapką, krok drugą, radość, namysł. */
const POZY = { stoi: 0, mruga: 1, a: 2, b: 3, radosc: 4, mysli: 5 }, poza = (m) => `${POZY[m] * 20}% 0`, KROK = 560;

export class Droga {
  /** zdarzenie(nazwa): coś dla rozmowy, np. „droga:po:PPG”. cicho(): Pandziczek milknie, bo zaraz pójdzie. dzwiek: { tik, punkt, ojej, hura, puk }. */
  constructor({ zdarzenie, cicho = () => {}, dzwiek = {} }) {
    this.zdarzenie = zdarzenie; this.cicho = cicho; this.dzwiek = dzwiek; this.otwarta = false; this.bieg = 0;
    const guzik = (klasa, opis, klik) => { const b = nazwij(zrob('button', { type: 'button', className: klasa }), opis); b.addEventListener('click', klik); return b; }, grupa = (klasa, opis) => { const g = nazwij(zrob('div', { className: klasa }), opis); g.setAttribute('role', 'group'); return g; };
    this.ozdoby = zrob('div', { className: 'dr-ozdoby' }); this.plansza = zrob('div', { className: 'dr-plansza' }); this.swiat = zrob('div', { className: 'dr-swiat' }, this.ozdoby, this.plansza); this.swiat.setAttribute('aria-hidden', 'true');
    this.tekst = zrob('p', { className: 'dr-tekst' }); this.tlum = zrob('p', { className: 'dr-tlum', lang: 'de', hidden: true }); this.dymek = zrob('div', { className: 'dr-dymek', hidden: true }, this.tekst, this.tlum); this.x = guzik('dr-x', 'Zakończ zabawę', () => this.#koniec());
    this.rowek = grupa('dr-rowek', 'Program'); this.klawisze = grupa('dr-klawisze', 'Strzałki'); this.wybory = zrob('div', { className: 'dr-wybory', hidden: true }); this.k = {};
    for (const [k, opis, f] of [['cofnij', 'Cofnij', () => this.#cofnij()], ['G', 'Do góry'], ['pomoc', 'Podpowiedź', () => this.#pomoz()], ['L', 'W lewo'], ['D', 'Na dół'], ['P', 'W prawo'], ['petla', 'Klocek powtórz', () => this.#dodajPetle()]]) this.k[k] = guzik('dr-k dr-' + k, opis, f || (() => this.#strzalka(k)));
    this.start = guzik('dr-start', 'Start', () => (this.biegnie ? this.#stop() : this.#uruchom())); this.start.append(zrob('span', { textContent: 'Start' })); this.klawisze.append(...Object.values(this.k), this.start);
    this.pulpit = zrob('div', { className: 'dr-pulpit' }, this.rowek, this.klawisze, this.wybory); this.opis = zrob('p', { id: 'dr-opis', className: 'ukryte' }); this.mowione = zrob('p', { className: 'ukryte' }); this.mowione.setAttribute('aria-live', 'polite');
    this.e = zrob('div', { id: 'droga', tabIndex: -1 }, this.swiat, this.dymek, this.pulpit, this.x, this.opis, this.mowione); for (const [a, w] of [['role', 'dialog'], ['aria-modal', 'true'], ['aria-label', 'Droga Pandziczka'], ['aria-describedby', 'dr-opis']]) this.e.setAttribute(a, w);
    this.klawisz = (e) => { this.zKlawiszy = true; this.#zKlawiatury(e); }; this.e.addEventListener('pointerdown', () => { this.zKlawiszy = false; }); this.rozmiar = () => this.#wymierz(); this.widac = () => { if (document.hidden && this.biegnie && this.p.tryb !== 'krok') this.#stop(); };
  }

  // ---- otwieranie, zamykanie i to, co mówi Pandziczek

  /** e: { nr, p, opis, podp?, koniec? } z rozmowy. Ta sama plansza zostaje pod palcem, a zmieniają się tylko słowa i podpowiedź. */
  pokaz(e, { spokoj = false, wariant = 'zwykly', wiek = 5, tlum = false } = {}) {
    const nowa = !this.otwarta || e.nr !== this.nr; Object.assign(this, { spokoj, wariant: wariant === 'swiateczny' ? 'swiateczny' : 'zwykly', wiek, zTlum: tlum }); this.e.classList.toggle('dr-spokoj', spokoj);
    if (!this.otwarta) {
      this.otwarta = true; this.tekst.textContent = ''; this.tlum.textContent = ''; this.dymek.hidden = true; const scena = document.getElementById('scena'); this.schowane = [...scena.children].filter((x) => !x.inert); for (const x of this.schowane) x.inert = true;       // pod planszą nic nie da się dotknąć ani wybrać klawiaturą
      scena.append(this.e); document.body.classList.add('w-grze'); addEventListener('keydown', this.klawisz); addEventListener('resize', this.rozmiar); document.addEventListener('visibilitychange', this.widac); if (!spokoj) this.e.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
    }
    if (nowa) this.#nowa(e); this.#podpowiedz(e.podp); this.#mrugaj(); if (nowa) this.e.focus({ preventScroll: true });
  }
  zamknij() {
    if (!this.otwarta) return; this.otwarta = false; this.biegnie = false; this.nr = null; this.bieg++; clearTimeout(this.mrug); removeEventListener('keydown', this.klawisz); removeEventListener('resize', this.rozmiar); document.removeEventListener('visibilitychange', this.widac);
    for (const x of this.schowane || []) x.inert = false; this.schowane = null; this.e.remove(); document.body.classList.remove('w-grze');
  }
  #koniec() { this.zamknij(); this.zdarzenie('droga:koniec'); }
  /** Zdanie pisze aplikacja prosto w `tekst` i `tlum`. Dymek ma stałe miejsce, więc przy długim zdaniu maleją litery, a plansza nie skacze. */
  mowi() { const d = this.dymek; d.hidden = (this.tekst.hidden || !this.tekst.textContent) && (this.tlum.hidden || !this.tlum.textContent); if (d.hidden) return; for (let r = this.pismo || 18; ; r *= .95) { d.style.fontSize = r.toFixed(1) + 'px'; if (r < 14.5 || d.offsetHeight <= (this.naDymek || 90)) break; } }
  /** Po skończonej planszy: „Dalej” i „Wystarczy”, zamiast klawiszy. */
  wybor(lista, klik, tlum = null) {
    const jest = !!lista?.length; let raz = false; this.wybory.hidden = !jest; this.pulpit.classList.toggle('dr-pyta', jest); if (!jest) return;
    this.wybory.replaceChildren(...lista.map((n, i) => {
      const t = n.replace(/[^\p{L}\s]/gu, '').trim(), z = n.match(/\p{Extended_Pictographic}\uFE0F?/u)?.[0], a = z && adresObrazka(z), znak = z?.startsWith('▶') ? zrob('i', { className: 'dr-dalej' }) : a && zrob('img', { src: a, alt: '', draggable: false });
      const b = zrob('button', { type: 'button', className: 'dr-wyb' + (/^(wystarczy|przerwa|nie)(?!\p{L})/iu.test(t) ? ' dr-dosc' : '') }, ...(znak ? [znak] : []), zrob('span', { textContent: t }), ...(tlum?.[i] ? [zrob('small', { lang: 'de', textContent: tlum[i] })] : [])); b.addEventListener('click', () => { if (raz) return; raz = true; this.dzwiek.puk?.(); klik(i); }); return b;
    }));
    if (this.zKlawiszy) this.wybory.firstChild.focus({ preventScroll: true });                                                   // kto gra klawiaturą, widzi, co zrobi Enter
    if (!this.spokoj) this.wybory.animate?.([{ transform: 'translateY(18px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.2,.8,.25,1)' });
  }

  // ---- plansza

  async #nowa(e) {
    const p = e.p; this.bieg++; Object.assign(this, { nr: e.nr, p, prog: p.tryb === 'blad' ? [...p.dane] : p.tryb === 'petla' ? [{ r: RAZY[0], co: [] }] : [], historia: [], wyb: null, wPetli: p.tryb === 'petla', biegnie: false, gotowe: false, pole: p.start, mam: new Set(), zla: null, teraz: null, raz: 0, puknal: -1e4, kolejka: [], dodane: null });
    Object.assign(this.e.dataset, { miejsce: p.miejsce, tryb: p.tryb, stroj: this.wariant }); this.opis.textContent = e.opis || ''; this.wybor(null); this.k.petla.hidden = !p.petla; this.k.pomoc.hidden = !!p.petla || p.tryb === 'krok'; this.#ustawPole(); this.#rysujRowek(); this.#wymierz();
    await wczytajObrazki(); if (this.nr !== e.nr || !this.otwarta) return; if (!this.obrazki) { this.obrazki = true; this.#ustawPole(); this.#wymierz(); } this.#wejscie();
  }
  /** Punkt na planszy w bokach pola: środek górnej ścianki klocka. Element ma w tym punkcie zero, więc wszystko w nim stoi na polu. */
  #xy(i) { return [(i % this.p.w) + .5, Math.floor(i / this.p.w) * GLAB + STANIE, Math.floor(i / this.p.w)]; }
  #na(e, x, y, z, gdzie = this.plansza) { e.poz = [x, y]; e.style.setProperty('--x', x.toFixed(3)); e.style.setProperty('--y', y.toFixed(3)); e.style.zIndex = z; if (e.parentNode !== gdzie) gdzie.append(e); return e; }
  /** Przesunięcie elementu w pikselach, razem z jego miejscem. Animacje potrzebują gotowych liczb. */
  #tu(e, dx = 0, dy = 0, reszta = '') { return `translate(${((e.poz[0] + dx) * this.s).toFixed(1)}px, ${((e.poz[1] + dy) * this.s).toFixed(1)}px) ${reszta}`; }
  /** Rzecz na polu: obrazek 3D albo własny rysunek z droga/rzeczy.webp. */
  #rzecz(z, r = 1) {
    const e = zrob('div', { className: 'dr-rzecz' }), nr = RZECZY[z]; if (nr !== undefined) { const c = zrob('i', { className: 'dr-co dr-wlasna' }); c.style.backgroundPosition = `${(nr % 3) * 50}% ${Math.floor(nr / 3) * 100}%`; e.append(c); return e; }
    const a = adresObrazka(z); e.style.setProperty('--r', r.toFixed(3)); e.append(zrob('i', { className: 'dr-cien' }), a ? zrob('img', { className: 'dr-co', src: a, alt: '', draggable: false }) : zrob('i', { className: 'dr-co' })); return e;
  }
  #ustawPole() {
    const p = this.p; this.plansza.replaceChildren(); this.rzeczy = new Map(); this.pola = []; this.slady = new Map(); const odStartu = (i) => Math.abs((i % p.w) - (p.start % p.w)) + Math.abs(Math.floor(i / p.w) - Math.floor(p.start / p.w));
    [...p.pola].forEach((z, i) => { if (z === ' ') return; const [x, y, rz] = this.#xy(i), nr = POLA[p.miejsce] + (((i % p.w) + rz) % 2), k = zrob('i', { className: 'dr-pole' }); k.style.backgroundPosition = `${(nr % 4) * 33.3333}% ${Math.floor(nr / 4) * 50}%`; this.#na(zrob('i', { className: 'dr-spod' }), x, y, 0); this.pola.push([this.#na(k, x, y, rz * 10 + 1), odStartu(i)]); });
    for (const [i, n] of Object.entries(p.stoi)) { const [x, y, rz] = this.#xy(+i), o = STOI[n]; this.rzeczy.set(+i, this.#na(this.#rzecz(o[0], o[3] * .9), x, y, rz * 10 + 5)); }
    const [mx, my, mr] = this.#xy(p.meta); this.mata = this.#na(this.#rzecz('meta'), mx, my, mr * 10 + 2); this.meta = this.#na(this.#rzecz(CELE[p.cel][0], .84), mx, my, mr * 10 + 5); for (const i of p.zbierz) { const [x, y, rz] = this.#xy(i); this.rzeczy.set(i, this.#na(this.#rzecz(ZBIERA[p.co][0], .6), x, y, rz * 10 + 5)); }
    this.#na(zrob('i', { className: 'dr-poczatek' }), ...this.#xy(p.start).slice(0, 2), Math.floor(p.start / p.w) * 10 + 2); this.postac = zrob('i', { className: 'dr-postac' }); this.odbicie = zrob('div', { className: 'dr-odbicie' }, this.postac); this.cialo = zrob('div', { className: 'dr-cialo' }, this.odbicie);
    const dotyk = zrob('button', { type: 'button', className: 'dr-dotyk', tabIndex: -1 }); dotyk.addEventListener('click', () => this.#pomoz()); this.cien = zrob('i', { className: 'dr-cien' }); this.panda = zrob('div', { className: 'dr-panda' }, this.cien, this.cialo, dotyk); this.#mina('stoi'); this.#stan(this.pole);
  }
  #stan(i) { const [x, y, rz] = this.#xy(i); this.pole = i; this.#na(this.panda, x, y, rz * 10 + 6); this.#ogon(); }
  /** Dymek pokazuje na Pandziczka: ogonek jest zawsze nad polem, na którym on stoi. */
  #ogon() { if (this.lewo !== undefined && this.panda) this.dymek.style.setProperty('--ogon', (this.lewo + this.panda.poz[0] * this.s - this.dymek.offsetLeft).toFixed(0) + 'px'); }
  #mina(m) { this.minka = m; this.postac.style.backgroundPosition = poza(m); }
  /** Pandziczek czekający na strzałki od czasu do czasu mruga. */
  #mrugaj() { clearTimeout(this.mrug); this.mrug = setTimeout(() => { if (!this.otwarta) return; if (this.minka === 'stoi' && !this.biegnie && !this.spokoj && !document.hidden) this.postac.animate?.([{ backgroundPosition: poza('mruga') }, { backgroundPosition: poza('mruga') }], { duration: 130 }); this.#mrugaj(); }, 2600 + Math.random() * 3600); }
  /** Klocki wyrastają po kolei od Pandziczka, a on wskakuje na start. Trwa to pół sekundy i nie blokuje klawiszy. */
  #wejscie() {
    if (this.spokoj || !this.plansza.animate) return; for (const [e, d] of this.pola) e.animate([{ transform: this.#tu(e, 0, .5, 'scale(.6)'), opacity: 0 }, { transform: this.#tu(e, 0, -.05), opacity: 1, offset: .7 }, { transform: this.#tu(e) }], { duration: 330, delay: d * 38, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'backwards' });
    for (const e of [this.mata, this.meta, ...this.rzeczy.values()]) { const d = Math.abs(e.poz[0] - this.panda.poz[0]) + Math.abs(e.poz[1] - this.panda.poz[1]) / GLAB; e.lastChild.animate([{ transform: 'scale(0)' }, { transform: 'scale(1.1)', offset: .7 }, { transform: 'none' }], { duration: 300, delay: 170 + d * 38, easing: 'ease-out', fill: 'backwards' }); }
    if (!this.biegnie && this.pole === this.p.start) this.cialo.animate([{ transform: `translateY(${-this.s * 1.5}px)`, opacity: 0 }, { transform: 'none', opacity: 1, offset: .62, easing: 'ease-out' }, { transform: 'scale(1.08, .88)', offset: .78 }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.5,0,.8,.6)', fill: 'backwards' });
  }
  /** Największe pola, przy jakich cała plansza razem z głową Pandziczka mieści się między dymkiem a pulpitem. */
  #wymierz() {
    if (!this.otwarta || !this.p) return; const W = innerWidth, H = innerHeight, poziom = W > H * 1.08; this.e.classList.toggle('dr-poziom', poziom); this.#miejscaNaKlocki(poziom); const u = this.pulpit.getBoundingClientRect(), x = this.x.getBoundingClientRect(), prawo = poziom ? u.left : W, dol = poziom ? H : u.top;
    const wierszy = (prawo < 560 ? 3 : 2) + (this.zTlum ? 1.5 : 0) - (H < 430 && poziom ? .9 : 0); this.pismo = Math.max(16.5, Math.min(28, Math.min(W, H) * .031 + 7)); this.naDymek = Math.round(this.pismo * (1.27 * wierszy + 1)); this.mowi();
    const gora = x.top + Math.max(this.naDymek, x.height) + 2, { w, h } = this.p, s = Math.max(30, Math.min((prawo - 16) / (w + .05), (dol - gora - 12) / (h * GLAB + PRZOD + GLOWA), Math.min(prawo, H) * .29, 200)), sw = s * w, sh = s * (h * GLAB + PRZOD), l = (prawo - sw) / 2, t = gora + s * GLOWA + (dol - gora - sh - s * GLOWA) * .44;
    this.s = s; this.lewo = l; this.e.style.setProperty('--s', s.toFixed(2) + 'px'); this.plansza.style.transform = `translate(${l.toFixed(1)}px, ${t.toFixed(1)}px)`; this.#ozdob({ l, t }, { gora: x.top + Math.max(this.naDymek, x.height), prawo, dol }); this.#ogon();
  }
  /** Dookoła planszy i w jej przerwach rosną i leżą rzeczy z tego miejsca. Zawsze te same dla tej samej planszy, nigdy pod Pandziczkiem ani na drodze, a nad startem i metą nic, bo tam celuje ogonek dymka. */
  #ozdob(b, { gora, prawo, dol }) {
    const los = losy(this.nr * 7919 + 17), s = this.s, p = this.p, uzyte = new Set([CELE[p.cel][0], p.co && ZBIERA[p.co][0], ...Object.values(p.stoi).map((x) => STOI[x][0])]), naj = MIEJSCA[p.miejsce].obok, lista = naj.filter((z) => !uzyte.has(z)), z = lista.length ? [...lista] : [...naj], k = Math.max(52, Math.min(s, 120)), l = []; let n = 0;
    const pola = [...p.pola].flatMap((x, i) => (x === ' ' ? [] : [[b.l + (i % p.w) * s, b.t + Math.floor(i / p.w) * GLAB * s]])), wolne = (x0, y0, x1, y1) => !pola.some(([x, y]) => x1 > x - 5 && x0 < x + s + 5 && y1 > y - s * .8 && y0 < y + s * (GLAB + PRZOD) + 2), tuDymek = [p.start, p.meta].map((i) => [b.l + (i % p.w + .5) * s, b.t + Math.floor(i / p.w) * GLAB * s]), podDymkiem = (x, y, r) => tuDymek.some(([a, c]) => Math.abs(x - a) < r / 2 + s * .3 && y < c + s);
    for (let y = gora + k * 1.05; y < dol - k * .1; y += k * .78) for (let x = k * .3; x < prawo; x += k * .92) {
      const qx = x + (los() - .5) * k * .5, qy = Math.min(dol - k * .16, y + (los() - .5) * k * .4), r = k * (.6 + los() * .42), jest = los() > .36, lustro = los() < .5; if (!jest || qx < r * .1 || qx > prawo - r * .1 || qy - r * .86 < gora + 4 || podDymkiem(qx, qy, r) || !wolne(qx - r / 2, qy - r * .86, qx + r / 2, qy + r * .14)) continue;
      const co = z[n % z.length], e = this.#rzecz(co, r / s); if (JEDNA.has(co) && z.length > 1) z.splice(n % z.length, 1); else n++; if (lustro) e.classList.add('dr-lustro'); l.push(this.#na(e, qx / s, qy / s, Math.round(qy), null));
    }
    this.ozdoby.replaceChildren(...l.slice(0, 30));
  }

  // ---- pasek z programem

  /** Klocki mają co najmniej 48 punktów. Gdy program jest długi, układa się w dwóch rzędach i pulpit od początku ma na nie miejsce. */
  #miejscaNaKlocki(poziom) {
    if (this.p.tryb === 'krok') return this.e.classList.remove('dr-dwa'); const p = this.p, st = getComputedStyle(this.rowek), wn = this.rowek.clientWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight) - 2, ilu = p.tryb === 'petla' ? p.miejsc + 1.7 : p.petla ? p.miejsc + 1.6 : p.miejsc, naj = Math.min(poziom ? (innerHeight < 430 ? 54 : 74) : 82, Math.max(54, Math.min(innerWidth, innerHeight) * .105)), k = Math.min(naj, (wn + 6) / ilu - 6);
    const rzedy = k >= 48 ? 1 : 2, bok = rzedy === 1 ? k : Math.min(naj, 60, Math.max(48, (wn + 6) / Math.ceil(ilu / 2 + .3) - 6)); this.e.style.setProperty('--k', Math.floor(bok) + 'px'); this.e.style.setProperty('--rz', rzedy); this.e.classList.toggle('dr-dwa', rzedy === 2);
  }
  #rysujRowek() {
    const p = this.p; if (p.tryb === 'krok') return this.rowek.replaceChildren(); let nr = 0; const adres = (i, j) => (j === undefined ? String(i) : `${i}:${j}`), pelny = ile(this.prog) >= p.miejsc, zm = !!this.wyb && p.tryb !== 'blad';
    const klocek = (k, i, j) => { const a = adres(i, j), b = nazwij(zrob('button', { type: 'button', className: `dr-klocek dr-${k}` }), `Klocek ${++nr}: ${SLOWO[k]}`); b.dataset.a = a; if (this.wyb === a) { b.classList.add('dr-wybrany'); b.setAttribute('aria-pressed', 'true'); } b.classList.toggle('dr-zla', this.zla === a); b.classList.toggle('dr-teraz', this.teraz === a); if (this.dodane === a && !this.spokoj) b.classList.add('dr-nowy'); b.addEventListener('click', () => this.#wybierz(a)); return b; };
    const puste = (kursor, wPetli) => { const b = nazwij(zrob('button', { type: 'button', className: 'dr-puste' + (kursor ? ' dr-kursor' : ''), tabIndex: -1 }), 'Puste miejsce'); b.addEventListener('click', () => { if (this.biegnie || this.gotowe) return; this.wPetli = wPetli; this.wyb = null; this.#rysujRowek(); }); return b; };
    const l = this.prog.map((x, i) => {
      if (typeof x === 'string') return klocek(x, i); const ma = p.tryb === 'petla' ? p.miejsc : Math.min(3, x.co.length + (pelny ? 0 : 1)), sr = x.co.map((k, j) => klocek(k, i, j)); for (let j = x.co.length; j < ma; j++) sr.push(puste(this.wPetli && j === x.co.length && !this.wyb && !this.gotowe, true));
      const r = nazwij(zrob('button', { type: 'button', className: 'dr-razy' + (this.zla === 'r' ? ' dr-zla' : '') }, zrob('b', { textContent: x.r }), zrob('small', { textContent: 'razy' })), `Powtórz ${x.r} razy. Zmień liczbę`); r.addEventListener('click', () => this.#ileRazy(i));
      const z = zrob('div', { className: 'dr-klamra' }, zrob('i', { className: 'dr-znak-petli' }), ...sr, r); z.setAttribute('role', 'group'); return nazwij(z, 'Pętla: to się powtarza');
    });
    if (p.tryb !== 'petla') for (let n = ile(this.prog); n < p.miejsc; n++) l.push(puste(n === ile(this.prog) && !this.wPetli && !this.wyb && !this.gotowe, false));
    this.rowek.replaceChildren(...l); this.dodane = null; const start = this.start; start.disabled = !rozwin(this.prog).length && !this.biegnie; start.classList.toggle('dr-stop', this.biegnie); start.lastChild.textContent = this.biegnie ? 'Stop' : 'Start'; nazwij(start, this.biegnie ? 'Zatrzymaj' : 'Start');
    this.k.cofnij.classList.toggle('dr-usun', zm); nazwij(this.k.cofnij, zm ? 'Usuń ten klocek' : 'Cofnij'); this.k.cofnij.disabled = !this.historia.length && !zm; this.k.petla.disabled = pelny || this.prog.some((x) => x.co); this.pulpit.classList.toggle('dr-zajety', this.biegnie);
  }
  #zmien(f) { this.historia.push(zapisz(this.prog)); f(); this.zla = null; this.teraz = null; this.#czyscSlady(); this.#mina('stoi'); this.#podpowiedz(null); this.#rysujRowek(); }
  #wez(a) { return a.split(':').map(Number); }
  /** Dotknięta strzałka w pasku podnosi się i czeka na inną. Reszta programu zostaje, jaka była. */
  #wybierz(a) { if (this.biegnie || this.gotowe) return; this.wyb = this.wyb === a ? null : a; this.dzwiek.puk?.(); this.#rysujRowek(); this.rowek.querySelector(`[data-a="${a}"]`)?.focus({ preventScroll: true }); }
  #strzalka(k) {
    if (this.gotowe) return; const p = this.p; if (p.tryb === 'krok') return this.#krok(k); if (this.biegnie) return; this.dzwiek.punkt?.(NUTA[k]);
    if (this.wyb) { const [i, j] = this.#wez(this.wyb), a = this.wyb; this.#zmien(() => { if (j === undefined) this.prog[i] = k; else this.prog[i] = { ...this.prog[i], co: this.prog[i].co.map((x, n) => (n === j ? k : x)) }; this.wyb = null; this.dodane = a; }); this.mowione.textContent = `Zmienione: ${SLOWO[k]}`; return; }
    const n = this.prog.findIndex((x) => x.co), pet = this.prog[n], sama = p.tryb === 'petla'; if (pet && this.wPetli && pet.co.length < (sama ? p.miejsc : 3) && (sama || ile(this.prog) < p.miejsc)) this.#zmien(() => { this.prog[n] = { ...pet, co: [...pet.co, k] }; this.dodane = `${n}:${pet.co.length}`; if (!sama && pet.co.length === 2) this.wPetli = false; });
    else if (!sama && ile(this.prog) < p.miejsc) this.#zmien(() => { this.prog.push(k); this.dodane = String(this.prog.length - 1); }); else return this.#pelno();
    this.mowione.textContent = `${SLOWO[k]}. Klocków: ${ile(this.prog)}`;
  }
  /** Nie ma już wolnego miejsca: klocki w pasku podskakują jeden po drugim, bo teraz trzeba wybrać, który wymienić. */
  #pelno() { this.dzwiek.puk?.(); if (!this.spokoj) this.rowek.querySelectorAll('.dr-klocek, .dr-razy').forEach((e, i) => e.animate?.([{ transform: 'none' }, { transform: 'translateY(-9px)' }, { transform: 'none' }], { duration: 240, delay: i * 45, easing: 'ease-out' })); }
  #dodajPetle() { if (this.biegnie || this.gotowe) return; if (this.prog.some((x) => x.co) || ile(this.prog) >= this.p.miejsc) return this.#pelno(); this.dzwiek.puk?.(); this.#zmien(() => { this.prog.push({ r: RAZY[0], co: [] }); this.wPetli = true; this.wyb = null; }); this.mowione.textContent = 'Klocek powtórz. Teraz wybierz strzałki do środka.'; }
  #ileRazy(i, nowa = 0) { if (this.biegnie || this.gotowe) return; const r = nowa || (this.prog[i].r >= RAZY[1] ? RAZY[0] : this.prog[i].r + 1); this.dzwiek.punkt?.(r); this.#zmien(() => { this.prog[i] = { ...this.prog[i], r }; }); this.mowione.textContent = `Powtórz ${r} razy`; const b = this.rowek.querySelector('.dr-razy'); b?.focus({ preventScroll: true }); if (!this.spokoj) b?.firstChild.animate?.([{ transform: 'scale(1.5)' }, { transform: 'none' }], { duration: 220, easing: 'ease-out' }); }
  /** Cofa ostatnią zmianę, a gdy jakiś klocek jest podniesiony, zabiera tylko jego. */
  #cofnij() {
    if (this.biegnie || this.gotowe || this.p.tryb === 'krok') return; this.dzwiek.puk?.(); if (this.wyb && this.p.tryb !== 'blad') { const [i, j] = this.#wez(this.wyb); return this.#zmien(() => { if (j === undefined) this.prog.splice(i, 1); else this.prog[i] = { ...this.prog[i], co: this.prog[i].co.filter((_, n) => n !== j) }; this.wyb = null; }); }
    if (!this.historia.length) return; const przed = this.historia.pop(); this.#zmien(() => { this.prog = odczytaj(przed); this.wyb = null; this.wPetli = this.p.tryb === 'petla' || (this.wPetli && this.prog.some((x) => x.co)); }); this.historia.pop(); this.#rysujRowek();
  }

  // ---- uruchamianie

  /** Za Pandziczkiem zostają strzałki, którymi szedł: widać, który klocek był od którego pola, a w pętli także to, co się powtarza. Gdy wraca na to samo pole, zostaje tylko nowsza strzałka. */
  #slad(i, k) { const [x, y, rz] = this.#xy(i), e = this.#na(zrob('i', { className: `dr-slad dr-w-${k}` }), x, y, rz * 10 + 3); if (!this.spokoj) e.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 260 }); this.slady.get(i)?.remove(); this.slady.set(i, e); }
  #czyscSlady() { for (const e of this.slady.values()) e.remove(); this.slady.clear(); }
  /** Jedno pole to dwa kroki: łapka, druga łapka, a tułów kiwa się na boki jak u pluszaka. Przy ograniczonym ruchu Pandziczek po prostu przesuwa się na następne pole. */
  async #idz(na, ms) {
    const p = this.panda, z = this.#tu(p), [x0] = p.poz, r0 = +p.style.zIndex; this.#stan(na); const doo = this.#tu(p), r1 = +p.style.zIndex; if (p.poz[0] !== x0) this.odbicie.classList.toggle('dr-wlewo', p.poz[0] < x0); p.style.zIndex = Math.max(r0, r1);
    if (this.spokoj || !p.animate) { p.animate?.([{ transform: z }, { transform: doo }], { duration: ms * .5 }); await czekaj(ms * .8); } else {
      const KON = .86, y = (-.055 * this.s).toFixed(1), K = (offset, dy, kat, easing = 'ease-in-out') => ({ offset, transform: `translateY(${dy}px) rotate(${kat}deg)`, easing }); p.animate([{ transform: z, easing: 'cubic-bezier(.35,.1,.6,.9)' }, { transform: doo, offset: KON }, { transform: doo }], { duration: ms });
      this.postac.animate([{ backgroundPosition: poza('a'), easing: 'step-end' }, { backgroundPosition: poza('b'), offset: KON * .52, easing: 'step-end' }, { backgroundPosition: poza('stoi'), offset: KON, easing: 'step-end' }, { backgroundPosition: poza('stoi') }], { duration: ms });
      this.cialo.animate([K(0, 0, 0), K(KON * .25, y, -5), K(KON * .52, 0, 0), K(KON * .77, y, 5), K(KON, 0, 0), K(1, 0, 0)], { duration: ms }); await czekaj(ms);
    }
    if (this.pole === na) p.style.zIndex = r1;
  }
  /** Powrót na start: jeden wysoki skok po łuku, z przysiadem i miękkim lądowaniem. */
  async #skokNaStart() {
    const p = this.panda, z = this.#tu(p); this.odbicie.classList.remove('dr-wlewo'); this.#stan(this.p.start); const doo = this.#tu(p), r = p.style.zIndex, ms = 520; if (this.spokoj || !p.animate) return czekaj(200); p.style.zIndex = 230; const g = -.75 * this.s, K = (y, sx, sy, offset, easing = 'linear') => ({ transform: `translateY(${y.toFixed(1)}px) scale(${sx}, ${sy})`, offset, easing });
    p.animate([{ transform: z }, { transform: z, offset: .16, easing: 'cubic-bezier(.35,.1,.65,.9)' }, { transform: doo, offset: .8 }, { transform: doo }], { duration: ms }); this.cialo.animate([K(0, 1, 1, 0, 'ease-out'), K(0, 1.06, .9, .16, 'cubic-bezier(.2,.7,.4,1)'), K(g, .97, 1.04, .47, 'cubic-bezier(.6,0,.8,.3)'), K(0, 1, 1, .8, 'ease-out'), K(0, 1.07, .91, .89, 'ease-in-out'), K(0, 1, 1, 1)], { duration: ms });
    this.cien.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(.6)', opacity: .35, offset: .47 }, { transform: 'none', opacity: 1, offset: .8 }, { transform: 'none', opacity: 1 }], { duration: ms }); await czekaj(ms); p.style.zIndex = r;
  }
  /** Dalej się nie da: Pandziczek robi pół kroku, zatrzymuje się i wraca na swoje pole. To, na co trafił, tylko się zakołysze. */
  async #oprzyj(k, na) {
    this.dzwiek.ojej?.(); this.#mina('mysli'); const dx = { P: .3, L: -.3 }[k] || 0, dy = { G: -.2, D: .15 }[k] || 0, p = this.panda; if (dx) this.odbicie.classList.toggle('dr-wlewo', dx < 0);
    if (!this.spokoj) { p.animate?.([{ transform: this.#tu(p) }, { transform: this.#tu(p, dx, dy), offset: .32, easing: 'ease-in-out' }, { transform: this.#tu(p, dx * .72, dy * .72), offset: .5 }, { transform: this.#tu(p) }], { duration: 540, easing: 'ease-out' }); this.rzeczy.get(na)?.lastChild.animate?.([{ transform: 'none' }, { transform: 'rotate(7deg)' }, { transform: 'rotate(-5deg)' }, { transform: 'rotate(2deg)' }, { transform: 'none' }], { duration: 560, delay: 150 }); }
    await czekaj(this.spokoj ? 220 : 560);
  }
  #zbierz(i) { const e = this.rzeczy.get(i); this.mam.add(i); if (!e) return; this.dzwiek.punkt?.(7); e.classList.add('dr-wziete'); if (this.spokoj) return; e.style.zIndex = 200; e.animate?.([{ transform: this.#tu(e), opacity: 1 }, { transform: this.#tu(e, 0, -1.35, 'scale(1.25)'), opacity: 1, offset: .5, easing: 'ease-in' }, { transform: this.#tu(e, 0, -1.9, 'scale(.2)'), opacity: 0 }], { duration: 640, easing: 'ease-out' }); }
  #naStart() { for (const i of this.p.zbierz) { const e = this.rzeczy.get(i), [, , rz] = this.#xy(i); if (e) { e.classList.remove('dr-wziete'); e.style.zIndex = rz * 10 + 5; } } this.mam.clear(); this.#czyscSlady(); this.#mina('stoi'); }

  async #uruchom() {
    if (this.biegnie || this.gotowe || this.p.tryb === 'krok') return; const p = this.p, prog = this.prog, zap = zapisz(prog); if (!rozwin(prog).length) return this.#pelno(); const b = przebieg(p, prog), nr = ++this.bieg, trwa = () => nr === this.bieg && this.otwarta;
    this.cicho(); Object.assign(this, { biegnie: true, wyb: null, zla: null, teraz: null, raz: 0 }); this.#podpowiedz(null); this.#naStart(); this.dzwiek.tik?.(true); this.#rysujRowek(); if (this.pole !== p.start) await this.#skokNaStart(); else await czekaj(180); if (!trwa()) return;
    const ms = this.spokoj ? 460 : Math.max(440, KROK - 12 * b.kroki.length) + (this.wiek <= 5 ? 60 : 0);
    for (const k of b.kroki) { this.#podswietl(k); this.dzwiek.punkt?.(NUTA[k.k]); this.#slad(k.z, k.k); await this.#idz(k.na, ms); if (!trwa()) return; if (k.bierze) this.#zbierz(k.na); }
    if (b.wynik === 'stoi' || b.wynik === 'brzeg') { this.#podswietl(b.stop); await this.#oprzyj(b.stop.k, b.na); if (!trwa()) return; } this.#stanal(b, zap);
  }
  /** Klocek, na którym Pandziczek stanął, jest zaznaczony i od razu podniesiony: wystarczy dotknąć innej strzałki. Przy szukaniu błędu dziecko samo wybiera, który klocek jest zły. */
  #stanal(b, zap) {
    this.biegnie = false; this.teraz = null; this.raz = 0; if (b.wynik === 'meta') return this.#udalo(zap); const { tryb } = this.p, a = b.stop && (b.stop.j === undefined ? String(b.stop.i) : `${b.stop.i}:${b.stop.j}`), liczba = b.wynik === 'zaduzo' || (b.wynik === 'malo' && tryb === 'petla');
    this.#mina('mysli'); this.zla = liczba ? 'r' : a || null; this.wyb = a && !liczba && tryb !== 'blad' ? a : null; if (b.wynik !== 'stoi' && b.wynik !== 'brzeg') this.dzwiek.ojej?.(); this.#rysujRowek(); this.zdarzenie('droga:po:' + zap);
  }
  #stop() { this.bieg++; this.biegnie = false; this.teraz = null; this.raz = 0; this.dzwiek.puk?.(); this.#rysujRowek(); }
  #podswietl(k) {
    this.teraz = k.j === undefined ? String(k.i) : `${k.i}:${k.j}`; const nowy = k.raz !== this.raz; this.raz = k.raz || 0; for (const b of this.rowek.querySelectorAll('.dr-klocek')) b.classList.toggle('dr-teraz', b.dataset.a === this.teraz);
    const r = k.raz && nowy && this.rowek.querySelector('.dr-razy'); if (r) { r.firstChild.textContent = k.raz; r.lastChild.textContent = `z ${this.prog[k.i].r}`; if (!this.spokoj) r.firstChild.animate?.([{ transform: 'scale(1.5)' }, { transform: 'none' }], { duration: 220 }); }
  }

  /** Najmłodsi: jedno dotknięcie to jeden krok. Dotknięcia w czasie skoku czekają w kolejce, ale najwyżej dwa. */
  async #krok(k) {
    if (this.kolejka.length < 2) this.kolejka.push(k); if (this.biegnie) return; const nr = ++this.bieg, trwa = () => nr === this.bieg && this.otwarta, p = this.p; this.biegnie = true; this.#podpowiedz(null);
    while (this.kolejka.length) {
      const x = this.kolejka.shift(), na = obok(p, this.pole, x); this.#mina('stoi'); this.mowione.textContent = SLOWO[x];
      if (na < 0 || p.pola[na] === '#') { this.kolejka = []; await this.#oprzyj(x, na); if (!trwa()) return; this.biegnie = false; if (performance.now() - this.puknal > 2600) { this.puknal = performance.now(); this.zdarzenie('droga:po:' + zapisz([...this.#dotad(), x])); } return; }
      this.dzwiek.punkt?.(NUTA[x]); this.#slad(this.pole, x); await this.#idz(na, this.spokoj ? 320 : KROK - 60); if (!trwa()) return; if (na === p.meta) { this.biegnie = false; return this.#udalo(zapisz(this.#dotad())); }
    } this.biegnie = false;
  }
  /** Najmłodsi mogą chodzić w kółko, więc rozmowa dostaje samą drogę ze startu do tego miejsca. */
  #dotad() { return this.pole === this.p.start ? [] : najkrotsza({ ...this.p, meta: this.pole, zbierz: [] }) || []; }

  #udalo(zap) { this.gotowe = true; this.zla = null; this.wyb = null; this.kolejka = []; this.#mina('radosc'); this.dzwiek.hura?.(); this.#rysujRowek(); this.#swietuj(); this.zdarzenie('droga:po:' + zap); }
  /** Rzecz z mety przeskakuje nad głową Pandziczka prosto w jego łapki, a dookoła lecą skrawki filcu. */
  #swietuj() {
    const e = this.meta, z = this.#tu(e, 0, 0, 'scale(1.5)'); this.#na(e, e.poz[0], e.poz[1] - .17, 210); e.classList.add('dr-wygrane'); if (this.spokoj) return; const w = (dy, r = 1) => this.#tu(e, 0, dy, `scale(${r})`);
    e.animate?.([{ transform: z }, { transform: w(-1.12, 1.6), offset: .42, easing: 'cubic-bezier(.5,0,.75,.4)' }, { transform: w(0), offset: .74, easing: 'ease-out' }, { transform: w(-.05, 1.08), offset: .86 }, { transform: w(0) }], { duration: 860, easing: 'cubic-bezier(.2,.7,.3,1)' });
    this.cialo.animate?.([{ transform: 'none' }, { transform: 'scale(1.06, .9)', offset: .12 }, { transform: `translateY(${-this.s * .26}px) scale(.97, 1.04)`, offset: .34 }, { transform: 'scale(1.06, .92)', offset: .56 }, { transform: `translateY(${-this.s * .12}px)`, offset: .74 }, { transform: 'none' }], { duration: 900 });
    const [x, y] = this.panda.poz, kol = ['#e9668f', '#4d9edb', '#f3b13c', '#59b56c', '#fff6e6', '#9a74d2']; for (let i = 0; i < 34; i++) {
      const c = this.#na(zrob('i', { className: 'dr-skrawek' + (i % 3 ? '' : ' dr-kolo') }), x, y - .7, 220), a = Math.random() * Math.PI * 2, r = .7 + Math.random() * 1.8, dx = Math.cos(a) * r, dy = Math.sin(a) * r * .7 - .5, o = Math.random() * 900 - 450; c.style.background = kol[i % kol.length];
      const ruch = c.animate?.([{ transform: this.#tu(c, 0, 0, 'scale(.3)'), opacity: 1 }, { transform: this.#tu(c, dx, dy, `rotate(${o * .6}deg)`), offset: .4, opacity: 1, easing: 'cubic-bezier(.4,0,.8,.6)' }, { transform: this.#tu(c, dx * 1.12, dy + 1.8, `rotate(${o}deg)`), opacity: 0 }], { duration: 1300 + Math.random() * 500, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'forwards' }); if (ruch) ruch.onfinish = () => c.remove(); else c.remove();
    }
  }

  // ---- podpowiedzi i klawiatura

  #pomoz() { if (this.biegnie || this.gotowe) return; this.dzwiek.puk?.(); this.zdarzenie('droga:pomoc:' + zapisz(this.p.tryb === 'krok' ? this.#dotad() : this.prog)); }
  /** x: { i, k } klocek i jego dobra strzałka; { i, j, k } w pętli; { r } liczba powtórzeń; { i } sam klocek; { petla } klocek „powtórz”; { start } wszystko gotowe. */
  #podpowiedz(x) {
    for (const e of this.e.querySelectorAll('.dr-pulsuje')) e.classList.remove('dr-pulsuje'); if (!x || this.gotowe || this.biegnie) return; const puls = (e) => e?.classList.add('dr-pulsuje'), a = x.j === undefined ? String(x.i) : `${x.i}:${x.j}`, wPasku = () => this.rowek.querySelector(`[data-a="${a}"]`);
    if (this.p.tryb !== 'krok' && x.i !== undefined && !x.r) { if (x.k) { this.wyb = wPasku() ? a : null; this.zla = null; if (x.j !== undefined) this.wPetli = true; this.#rysujRowek(); } puls(wPasku()); } if (x.k) puls(this.k[x.k]); if (x.r) puls(this.rowek.querySelector('.dr-razy')); if (x.start) puls(this.start); if (x.petla) puls(this.k.petla);
  }
  #zKlawiatury(e) {
    if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return; const k = KLAWISZ[e.key], petla = /^[2-5]$/.test(e.key) ? this.prog.findIndex((x) => x.co) : -1, naGuziku = e.target.matches?.('#droga button:focus-visible');
    if (e.key === 'Escape') this.#koniec(); else if (k) this.#strzalka(k); else if (e.key === 'Backspace' || e.key === 'Delete') this.#cofnij(); else if (e.key === '?') this.#pomoz(); else if (petla >= 0) this.#ileRazy(petla, +e.key); else if (e.key === 'Enter' && !naGuziku) { if (this.gotowe) this.wybory.querySelector('button')?.focus(); else if (this.biegnie) this.#stop(); else this.#uruchom(); } else return; e.preventDefault();
  }
}
