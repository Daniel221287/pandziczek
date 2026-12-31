// To, co Pandziczek pokazuje w dymku: globus, flaga, porównanie w skali, ślad do pisania palcem, kolorowanka i farby. Wczytuje się dopiero, gdy jest potrzebne.
import { ozdob } from './obrazki3d.js';
import { Globus } from './globus.js';
import { MAPA } from './swiat/mapa.js';
import { FLAGI } from './swiat/flagi.js';
import { rysujPorownanie } from './porownania.js';
import { Slad } from './slad.js';
import { Balony, Farby, Kolorowanka } from './kolorowanka.js';
import { Program } from './gra.js';

const zrob = (co, wl) => Object.assign(document.createElement(co), wl);
/** Flaga to tekst SVG albo, przy herbie z tysiącem kresek, gotowe zdjęcie rysunku: [szerokość, wysokość, dane WebP]. */
const flagaObr = (kod, klasa) => { const f = FLAGI[kod]; return f ? zrob('img', { className: klasa + (kod === 'NP' ? ' ksztalt' : ''), alt: '', draggable: false, src: Array.isArray(f) ? 'data:image/webp;base64,' + f[2] : 'data:image/svg+xml,' + encodeURIComponent(f) }) : null; };
/** Szerokość do wysokości, prosto z rysunku flagi: szwajcarska jest kwadratowa. */
const proporcja = (kod) => { const f = FLAGI[kod], [w, h] = Array.isArray(f) ? f : (/viewBox="([^"]+)"/.exec(f || '')?.[1] || '0 0 3 2').split(/[\s,]+/).slice(2).map(Number); return w / h; };

const PALCEM = /^(slad|kolorowanka|balony|farby|program)$/;

export class Obraz {
  /** zabawa(nazwa): dziecko dotknęło kraju na globusie, dokończyło literę albo wzięło farbę. dzwiek(): skończona kreska albo pomalowane pole. */
  constructor(ramka, zabawa, dzwiek = () => {}) { this.ramka = ramka; this.zabawa = zabawa; this.dzwiek = dzwiek; this.e = null; this.palcem = {}; }
  /** Rysowanie palcem: jeden stały element na rodzaj, żeby nic nie znikało dziecku spod palca między zdaniami Pandziczka. */
  #rysowanie(typ) {
    return (this.palcem[typ] ||= { slad: () => { const c = zrob('canvas', { className: 'slad' }); c.setAttribute('role', 'img'); return Object.assign(new Slad(c, { gotowe: (zjazdy) => this.zabawa('gotowe:slad:' + zjazdy), kreska: () => this.dzwiek() }), { e: c }); },
      kolorowanka: () => { const byly = new Set(), k = new Kolorowanka({ pole: () => this.dzwiek(), wybor: (rodzaj, id) => { this.dzwiek(); this.zabawa(`wymysl:${rodzaj}:${id}`); }, farba: (f) => { const co = this.e.id + f; if (!this.e.mowi || byly.has(co)) return; byly.add(co); this.zabawa('barwa:' + f); } }); return k; },
      balony: () => new Balony((f) => this.zabawa('balon:' + f)), farby: () => new Farby(), program: () => new Program((id) => { this.dzwiek(); this.zabawa('gra:klocek:' + id); }) }[typ]());
  }
  /** Wkłada obraz do ramki. znaczek: emoji z książeczki (🦘), gdy globus pokazuje, gdzie ktoś mieszka. */
  pokaz(e, { spokoj = false, znaczek = '' } = {}) {
    this.e = e; this.bylo = ''; if (PALCEM.test(e.typ)) { this.globus?.stop(); const r = this.#rysowanie(e.typ); if (this.ramka.firstChild !== r.e || this.ramka.childNodes.length > 1) this.ramka.replaceChildren(r.e); if (e.typ === 'slad') r.e.setAttribute('aria-label', e.opis || ''); return r.pokaz(e, { spokoj }); }
    if (e.typ !== 'globus') { this.stop(); return this.ramka.replaceChildren(...(e.typ === 'flaga' ? [flagaObr(e.kraj, 'flaga')].filter(Boolean) : [])); }
    if (!this.globus) { this.plotno = zrob('canvas', { tabIndex: 0 }); this.plotno.setAttribute('role', 'application'); this.globus = new Globus(this.plotno, { dotyk: (kod, gdzie) => this.#dotyk(kod, gdzie) }); }
    this.globus.spokoj = spokoj; this.plotno.setAttribute('aria-label', e.opis || 'Globus'); const rog = znaczek ? ozdob(zrob('span', { className: 'rog znaczek', textContent: znaczek })) : e.flaga && flagaObr(e.flaga, 'rog');
    this.ramka.replaceChildren(this.plotno, ...(rog ? [rog] : [])); if (e.zostan) this.globus.wybierz(e); else this.globus.pokaz({ ...e, stolica: Array.isArray(e.znak) ? e.znak : MAPA.stolice[e.znak], odRazu: !this.globus.bok });
  }
  #dotyk(kod, [lon, lat]) { const s = this.e?.szukaj; if (s && this.globus.trafia(s, lon, lat)) kod = s; if (kod) this.zabawa('kraj:' + kod); }
  /** Dopasowuje obraz do miejsca i zwraca, ile naprawdę zajmuje: [szerokość, wysokość]. */
  rozmiar(szer, wys) {
    const e = this.e; if (PALCEM.test(e.typ)) return this.palcem[e.typ].rozmiar(Math.floor(szer), Math.floor(wys)); szer = Math.floor(szer); wys = Math.floor(wys);
    if (e.typ === 'globus') { const d = Math.min(szer, wys); this.globus.rozmiar(d); return [Math.min(szer, Math.round(d * 1.26)), d]; }
    if (e.typ === 'flaga') { const p = proporcja(e.kraj), h = Math.min(wys, szer / p, 330); return [Math.round(h * p), Math.round(h)]; }
    const klucz = szer + 'x' + wys; if (this.bylo !== klucz) { this.bylo = klucz; this.ramka.innerHTML = rysujPorownanie(e, szer, wys); } const r = this.ramka.firstElementChild; return r ? [Math.ceil(r.width.baseVal.value), Math.ceil(r.height.baseVal.value)] : [0, 0];
  }
  stop() { this.globus?.stop(); this.palcem.slad?.stop(); }
}
