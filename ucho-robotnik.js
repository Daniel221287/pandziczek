// Słuch w samym telefonie: whisper.cpp (WebAssembly) w osobnym wątku. Wchodzi nagranie, wychodzi tekst, a próbki są od razu zerowane.
// To zwykły robotnik, nie moduł, bo silnik ładuje się przez importScripts. Pliki podaje pamięć podręczna telefonu, a ten kod niczego nigdzie nie wysyła.
let m = null, pamiec = null, watki = 1;
const napisy = {}, sterta = () => (pamiec ? new Uint8Array(pamiec.buffer) : m.HEAPU8);
const napis = (t) => { if (!napisy[t]) { const n = m.lengthBytesUTF8(t) + 1; m.stringToUTF8(t, (napisy[t] = m._malloc(n)), n); } return napisy[t]; };

/** Model leży na dysku telefonu w kilku kawałkach. Idzie do silnika po trochu, więc nigdy nie ma go w pamięci dwa razy. */
function czytnik(kawalki) {
  const r = new FileReaderSync(); let i = 0, od = 0, okno = new Uint8Array(0), w = 0;
  const dalej = () => { while (i < kawalki.length && od >= kawalki[i].size) { i++; od = 0; } if (i === kawalki.length) return false; okno = new Uint8Array(r.readAsArrayBuffer(kawalki[i].slice(od, od + 1048576))); od += okno.length; w = 0; return okno.length > 0; };
  return (cel, ile) => { let n = 0; while (n < ile && (w < okno.length || dalej())) { const k = Math.min(ile - n, okno.length - w); sterta().set(okno.subarray(w, w + k), cel + n); w += k; n += k; } return n; };
}
/** Kilka wątków potrzebuje wspólnej pamięci. Telefon może nie dać dużego zapasu, więc prosimy coraz skromniej. */
function wspolnaPamiec() { if (!self.crossOriginIsolated || typeof SharedArrayBuffer === 'undefined') return null; for (const max of [16384, 8192, 5120]) try { return new WebAssembly.Memory({ initial: 2816, maximum: max, shared: true }); } catch { /* za dużo dla tego telefonu */ } return null; }

/** Pierwsze pytanie, jeszcze przed pobraniem: czy ten telefon uruchomi taki program i czy da mu kilka wątków? */
const umiesz = ({ simd }) => ({ simd: WebAssembly.validate(simd) && !!new WebAssembly.Module(simd) && typeof FileReaderSync === 'function' && !!self.caches, watki: !!self.crossOriginIsolated });

async function wczytaj({ adresy, model, schowek, ile = 0 }) {
  const t = performance.now(), wiele = ile !== 1 && (pamiec = wspolnaPamiec()), silnik = wiele ? 'ucho-w' : 'ucho-1', p = await caches.open(schowek), kawalki = [];
  for (const a of model) { const o = await p.match(a); if (!o) throw new Error('brak ' + a); kawalki.push(await o.blob()); }
  importScripts(adresy[silnik + '.js']);
  m = await self.Ucho({ ...(wiele ? { wasmMemory: pamiec } : {}), mainScriptUrlOrBlob: adresy[silnik + '.js'], locateFile: (n) => adresy[n], czytaj: czytnik(kawalki), print() {}, printErr() {} });
  if (!m._ucho_wczytaj()) throw new Error('model się nie wczytał'); m.czytaj = null; watki = wiele ? ile || 3 : 1;
  return { watki, ms: Math.round(performance.now() - t), pamiecMB: Math.round(sterta().length / 1048576) };
}

function slysz({ pcm, jezyk = 'pl', drugi = '', podpowiedz = '' }) {
  const t = performance.now(), n = pcm.length; let s = 0; for (const v of pcm) s = Math.max(s, Math.abs(v)); if (s < .003) return { tekst: '', jezyk, ms: 0 };
  const g = Math.min(8, .85 / s), q = m._malloc(n * 4), x = new Float32Array(sterta().buffer, q, n); for (let i = 0; i < n; i++) x[i] = pcm[i] * g; pcm.fill(0);      // ciche dziecięce głosy wyrównujemy do jednego poziomu
  const w = m.UTF8ToString(m._ucho_slysz(q, n, watki, Math.min(1500, Math.ceil(n / 320) + 64), napis(jezyk), napis(podpowiedz), napis(drugi))).split('\n');
  new Float32Array(sterta().buffer, q, n).fill(0); m._free(q); if (w.length < 4) throw new Error('słuch nie dał wyniku');
  const [cisza, pewnosc, j, ...tekst] = w; return { tekst: +cisza > .75 && +pewnosc < -.8 ? '' : tekst.join(' ').trim(), jezyk: j, cisza: +cisza, pewnosc: +pewnosc, ms: Math.round(performance.now() - t) };
}
/** Drugie słuchanie: na ile ostatnie nagranie pasuje do każdego z tych zdań? Im bliżej zera, tym lepiej. Dźwięku nie liczymy drugi raz, więc trwa to krótko. */
function ocen({ zdania, jezyk = 'pl', podpowiedz = '' }) {
  const t = performance.now(), kol = zdania.map((x, i) => i).sort((a, b) => (zdania[a] < zdania[b] ? -1 : 1)), z = kol.map((i) => zdania[i]).join('\n'), n = m.lengthBytesUTF8(z) + 1, q = m._malloc(n), oceny = []; m.stringToUTF8(z, q, n);      // po kolei, bo wspólny początek liczy się raz
  m.UTF8ToString(m._ucho_ocen(q, watki, napis(jezyk), napis(podpowiedz))).trim().split('\n').forEach((x, i) => { oceny[kol[i]] = +x; }); m._free(q); return { oceny, ms: Math.round(performance.now() - t) };
}
/** Ile wątków służy temu telefonowi najlepiej? Mierzymy na jego własnych rdzeniach: drugie i trzecie „ucho” czasem przeszkadza, zamiast pomagać. */
function zmierz({ proby }) {
  slysz({ pcm: Float32Array.from({ length: 32000 }, (_, i) => Math.sin(i / 9) * .02 * Math.sin(i / 900)) }); const w = {}; if (!pamiec) return { watki: 1 };
  for (const n of proby) for (let i = 0; i < 3; i++) { const t = performance.now(); m._ucho_koduj(n); const ms = Math.round(performance.now() - t); if (i) w[n] = Math.min(w[n] ?? ms, ms); }                       // pierwszy raz to rozgrzewka
  watki = +Object.keys(w).reduce((a, b) => (w[b] < w[a] * .95 ? b : a)); return { watki, czasy: w };
}

const PRACE = { umiesz, wczytaj, slysz, ocen, zmierz }; let kolejka = Promise.resolve();
self.onmessage = ({ data }) => { kolejka = kolejka.then(async () => { try { self.postMessage({ nr: data.nr, wynik: await PRACE[data.co](data) }); } catch (e) { self.postMessage({ nr: data.nr, blad: String(e?.message || e).slice(0, 200) }); } }); };
