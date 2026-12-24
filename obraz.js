// To, co Pandziczek pokazuje w dymku: globus, flaga albo porównanie w skali. Wczytuje się dopiero, gdy jest potrzebne.
import { ozdob } from './obrazki3d.js';
import { Globus } from './globus.js';
import { MAPA } from './swiat/mapa.js';
import { FLAGI } from './swiat/flagi.js';
import { rysujPorownanie } from './porownania.js';

const zrob = (co, wl) => Object.assign(document.createElement(co), wl);
/** Flaga to tekst SVG albo, przy herbie z tysiącem kresek, gotowe zdjęcie rysunku: [szerokość, wysokość, dane WebP]. */
const flagaObr = (kod, klasa) => { const f = FLAGI[kod]; return f ? zrob('img', { className: klasa + (kod === 'NP' ? ' ksztalt' : ''), alt: '', draggable: false, src: Array.isArray(f) ? 'data:image/webp;base64,' + f[2] : 'data:image/svg+xml,' + encodeURIComponent(f) }) : null; };
/** Szerokość do wysokości, prosto z rysunku flagi: szwajcarska jest kwadratowa. */
const proporcja = (kod) => { const f = FLAGI[kod], [w, h] = Array.isArray(f) ? f : (/viewBox="([^"]+)"/.exec(f || '')?.[1] || '0 0 3 2').split(/[\s,]+/).slice(2).map(Number); return w / h; };

export class Obraz {
  /** zabawa(nazwa): dziecko dotknęło kraju na globusie. */
  constructor(ramka, zabawa) { this.ramka = ramka; this.zabawa = zabawa; this.e = null; }
  /** Wkłada obraz do ramki. znaczek: emoji z książeczki (🦘), gdy globus pokazuje, gdzie ktoś mieszka. */
  pokaz(e, { spokoj = false, znaczek = '' } = {}) {
    this.e = e; this.bylo = ''; if (e.typ !== 'globus') { this.stop(); return this.ramka.replaceChildren(...(e.typ === 'flaga' ? [flagaObr(e.kraj, 'flaga')].filter(Boolean) : [])); }
    if (!this.globus) { this.plotno = zrob('canvas', { tabIndex: 0 }); this.plotno.setAttribute('role', 'application'); this.globus = new Globus(this.plotno, { dotyk: (kod, gdzie) => this.#dotyk(kod, gdzie) }); }
    this.globus.spokoj = spokoj; this.plotno.setAttribute('aria-label', e.opis || 'Globus'); const rog = znaczek ? ozdob(zrob('span', { className: 'rog znaczek', textContent: znaczek })) : e.flaga && flagaObr(e.flaga, 'rog');
    this.ramka.replaceChildren(this.plotno, ...(rog ? [rog] : [])); if (e.zostan) this.globus.wybierz(e); else this.globus.pokaz({ ...e, stolica: Array.isArray(e.znak) ? e.znak : MAPA.stolice[e.znak], odRazu: !this.globus.bok });
  }
  #dotyk(kod, [lon, lat]) { const s = this.e?.szukaj; if (s && this.globus.trafia(s, lon, lat)) kod = s; if (kod) this.zabawa('kraj:' + kod); }
  /** Dopasowuje obraz do miejsca i zwraca, ile naprawdę zajmuje: [szerokość, wysokość]. */
  rozmiar(szer, wys) {
    const e = this.e; szer = Math.floor(szer); wys = Math.floor(wys);
    if (e.typ === 'globus') { const d = Math.min(szer, wys); this.globus.rozmiar(d); return [Math.min(szer, Math.round(d * 1.26)), d]; }
    if (e.typ === 'flaga') { const p = proporcja(e.kraj), h = Math.min(wys, szer / p, 330); return [Math.round(h * p), Math.round(h)]; }
    const klucz = szer + 'x' + wys; if (this.bylo !== klucz) { this.bylo = klucz; this.ramka.innerHTML = rysujPorownanie(e, szer, wys); } const r = this.ramka.firstElementChild; return r ? [Math.ceil(r.width.baseVal.value), Math.ceil(r.height.baseVal.value)] : [0, 0];
  }
  stop() { this.globus?.stop(); }
}
