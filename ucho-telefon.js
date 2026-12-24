// Słuch wbudowany w aplikację na Androida. Dla ucho.js wygląda tak samo jak robotnik ze strony (ucho-robotnik.js), tylko pracuje za niego program telefonu.
// Powód: okno strony w aplikacji nie daje kilku wątków naraz, więc WebAssembly słuchałoby tam kilka razy dłużej.
const most = () => globalThis.PandziczekUcho;
export const wbudowane = () => { try { return !!most()?.jest(); } catch { return false; } };

/** Próbki idą do aplikacji jako 16-bitowe liczby w base64. Po drodze ciche dziecięce głosy wyrównujemy do jednego poziomu. */
function paczka(pcm, glosnosc) {
  const g = Math.min(8, .85 / glosnosc), x = Int16Array.from(pcm, (v) => Math.max(-32768, Math.min(32767, Math.round(v * g * 32768)))), b = new Uint8Array(x.buffer); let s = '';
  for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); x.fill(0); pcm.fill(0); return btoa(s);
}

export class RobotnikTelefonu {
  #czekaja = new Map(); #watki = 3; #kolejka = Promise.resolve();
  constructor() { this.zyje = true; globalThis.__pandziczekUcho = (nr, w) => { const c = this.#czekaja.get(nr); this.#czekaja.delete(nr); if (c) 'blad' in w ? c.nie(new Error(w.blad)) : c.tak(w.wynik); }; }
  terminate() { if (!this.zyje) return; this.zyje = false; this.#czekaja.clear(); most().uspij(); }
  postMessage({ co, nr, ...d }) {
    this.#kolejka = this.#kolejka.then(async () => { if (!this.zyje) return; let o; try { o = { nr, wynik: await this.#prace[co](d) }; } catch (e) { o = { nr, blad: String(e?.message || e).slice(0, 200) }; } if (this.zyje) this.onmessage?.({ data: o }); });
  }
  #zrob(co, dane = {}, pcm = '') { return new Promise((tak, nie) => { const nr = ++RobotnikTelefonu.nr; this.#czekaja.set(nr, { tak, nie }); most().zrob(nr, co, JSON.stringify({ watki: this.#watki, ...dane }), pcm); }); }
  static nr = 0;                                                                            // wspólny licznik: spóźniona odpowiedź dla poprzedniego robotnika nie trafi do nowego
  #prace = {
    umiesz: () => ({ simd: true, watki: true }),
    wczytaj: async ({ ile = 0 }) => { const t = performance.now(); await this.#zrob('wczytaj'); this.#watki = ile || Math.min(3, navigator.hardwareConcurrency || 2); return { watki: this.#watki, ms: Math.round(performance.now() - t), pamiecMB: 0 }; },
    slysz: async ({ pcm, jezyk = 'pl', drugi = '', podpowiedz = '' }) => {
      const t = performance.now(), n = pcm.length; let s = 0; for (const v of pcm) s = Math.max(s, Math.abs(v)); if (s < .003) { pcm.fill(0); return { tekst: '', jezyk, ms: 0 }; }
      const w = (await this.#zrob('slysz', { kontekst: Math.min(1500, Math.ceil(n / 320) + 64), jezyk, drugi, podpowiedz }, paczka(pcm, s))).split('\n'); if (w.length < 4) throw new Error('słuch nie dał wyniku');
      const [cisza, pewnosc, j, ...tekst] = w; return { tekst: +cisza > .75 && +pewnosc < -.8 ? '' : tekst.join(' ').trim(), jezyk: j, cisza: +cisza, pewnosc: +pewnosc, ms: Math.round(performance.now() - t) };
    },
    ocen: async ({ zdania, jezyk = 'pl', podpowiedz = '' }) => {
      const t = performance.now(), kol = zdania.map((x, i) => i).sort((a, b) => (zdania[a] < zdania[b] ? -1 : 1)), oceny = [];                       // po kolei, bo wspólny początek liczy się raz
      (await this.#zrob('ocen', { zdania: kol.map((i) => zdania[i]).join('\n'), jezyk, podpowiedz })).trim().split('\n').forEach((x, i) => { oceny[kol[i]] = +x; }); return { oceny, ms: Math.round(performance.now() - t) };
    },
    zmierz: async ({ proby }) => {
      await this.#prace.slysz({ pcm: Float32Array.from({ length: 32000 }, (_, i) => Math.sin(i / 9) * .02 * Math.sin(i / 900)) });
      const w = await this.#zrob('zmierz', { proby }); this.#watki = +Object.keys(w).reduce((a, b) => (w[b] < w[a] * .95 ? b : a)); return { watki: this.#watki, czasy: w };
    },
  };
}
