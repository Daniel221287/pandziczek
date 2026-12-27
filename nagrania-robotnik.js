// Rozpakowuje nagrania głosu (Opus) i skleja z nich wypowiedź. Osobny wątek, żeby Pandziczek w tym czasie się nie zacinał.
// Zwykły skrypt, nie moduł: taki robotnik działa też na starszych iPhone'ach.
/* global importScripts */
const HZ = 24000, POCZATEK = 156;                                  // tyle próbek na początku dokłada sam sposób zapisu
const PAUZA = { '.': 250, '!': 230, '?': 310, '…': 380, ',': 110, ':': 220, '': 60 };                    // oddech po zdaniu, w milisekundach
let dekoder = null, kolejka = Promise.resolve();
if (!self.Worker) self.Worker = class {};                          // biblioteka o niego zahacza, a robotnik w robotniku jest dopiero w nowszym Safari

const ramka = (b) => { const w = []; for (let i = 0; i < b.length;) { let n = b[i++]; if (n >= 252) n += 4 * b[i++]; w.push(b.subarray(i, i += n)); } return w; };
/** Jedna z wersji zdania, inna niż poprzednio: trzy razy to samo „Hihihi!” brzmi jak zacięta płyta. */
function wersja(b, ost) {
  const n = b[0], l = []; let p = 1; for (let i = 0; i < n; i++) { const ile = b[p] | (b[p + 1] << 8); l.push(b.subarray(p + 2, p + 2 + ile)); p += 2 + ile; }
  let k = Math.floor(Math.random() * n); if (n > 1 && k === ost) k = (k + 1) % n; return [l[k], k];
}
async function zdanie(b) {
  await dekoder.reset(); const { channelData: [d], samplesDecoded: n, errors } = dekoder.decodeFrames(ramka(b)); if (errors.length || !n) throw new Error('zly zapis');
  let k = n; while (k > POCZATEK && Math.abs(d[k - 1]) < .0015) k--; return d.slice(POCZATEK, k);
}
async function sklej(cz) {
  const l = [], ktore = []; for (const c of cz) { const [b, k] = wersja(new Uint8Array(c.dane), c.ost); ktore.push(k); l.push(await zdanie(b), new Float32Array(Math.round(HZ * (PAUZA[c.koniec] ?? PAUZA['']) / 1000))); }
  const n = l.reduce((a, x) => a + x.length, 0), opis = new TextEncoder().encode('{"ton":1}'), o = 4 + opis.length, d = new DataView(new ArrayBuffer(o + 44 + n * 2)), t = (gdzie, s) => { for (let i = 0; i < s.length; i++) d.setUint8(o + gdzie + i, s.charCodeAt(i)); };
  d.setUint32(0, opis.length, true); new Uint8Array(d.buffer).set(opis, 4); t(0, 'RIFF'); d.setUint32(o + 4, 36 + n * 2, true); t(8, 'WAVEfmt '); d.setUint32(o + 16, 16, true); d.setUint16(o + 20, 1, true); d.setUint16(o + 22, 1, true); d.setUint32(o + 24, HZ, true); d.setUint32(o + 28, HZ * 2, true); d.setUint16(o + 32, 2, true); d.setUint16(o + 34, 16, true); t(36, 'data'); d.setUint32(o + 40, n * 2, true);
  let p = o + 44; for (const x of l) for (let i = 0; i < x.length; i++, p += 2) d.setInt16(p, Math.max(-1, Math.min(1, x[i])) * 32767, true); return { dane: d.buffer, ktore, ms: Math.round((n / HZ) * 1000) };
}
self.onmessage = ({ data }) => {
  kolejka = kolejka.then(async () => {
    if (data.dekoder) { try { importScripts(data.dekoder); dekoder = new self['opus-decoder'].OpusDecoder({ sampleRate: HZ, channels: 1, streamCount: 1, coupledStreamCount: 0, channelMappingTable: [0], forceStereo: false }); await dekoder.ready; } catch (e) { self.postMessage({ padl: String(e) }); } return; }
    try { const w = await sklej(data.cz); self.postMessage({ nr: data.nr, ...w }, [w.dane]); } catch (e) { self.postMessage({ nr: data.nr, blad: String(e) }); }
  });
};
