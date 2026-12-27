// Mikrofon działa tylko po dotknięciu brzuszka: jedno nagranie, potem natychmiast się wyłącza.

/** Safari ma przełącznik rodzaju dźwięku: 'playback' gra także przy wyciszonym dzwonku, 'play-and-record' pozwala słuchać. Inne przeglądarki go nie mają. */
export function sesjaDzwieku(rodzaj) { try { if (navigator.audioSession) navigator.audioSession.type = rodzaj; } catch { /* brak */ } }

/** Rozpoznaje początek i koniec mówienia po głośności, sam dostraja się do szumu pokoju. */
export class WykrywaczMowy {
  constructor({ cisza = 1300, brak = 7000, max = 15000, krok = 20 } = {}) { Object.assign(this, { cisza, brak, max, krok }); this.t = 0; this.tlo = null; this.okno = []; this.od = -1; this.ost = -1; }
  dodaj(rms) {
    this.t += this.krok;
    this.tlo = this.tlo == null ? Math.min(rms, .02) : this.tlo + (rms - this.tlo) * (rms < this.tlo ? .3 : .004);
    this.okno.push(rms > Math.max(.009, this.tlo * 3) ? 1 : 0); if (this.okno.length > 8) this.okno.shift();
    const ile = this.okno.reduce((a, b) => a + b, 0);
    if (this.od < 0) { if (ile >= 5) { this.od = Math.max(0, this.t - 8 * this.krok); this.ost = this.t; return 'start'; } return this.t >= this.brak ? 'brak' : null; }
    if (ile >= 3) this.ost = this.t;
    return this.t - this.ost >= this.cisza ? 'koniec' : this.t >= this.max ? 'max' : null;
  }
}

/** Zmiana częstotliwości z filtrem (sinc z oknem Hanna), żeby słuch dostał czyste 16 kHz. */
export function przeprobkuj(x, z, na = 16000) {
  if (z === na) return x; const r = z / na, w = new Float32Array(Math.floor(x.length / r)), fc = Math.min(1, 1 / r) * .94, L = Math.ceil(12 * Math.max(1, r));
  for (let i = 0; i < w.length; i++) { const c = i * r, od = Math.max(0, Math.ceil(c - L)), doo = Math.min(x.length - 1, Math.floor(c + L)); let s = 0, n = 0; for (let j = od; j <= doo; j++) { const d = j - c, p = Math.PI * d * fc, k = (Math.abs(p) < 1e-6 ? 1 : Math.sin(p) / p) * (.5 + .5 * Math.cos((Math.PI * d) / (L + 1))); s += x[j] * k; n += k; } w[i] = n ? s / n : 0; }
  return w;
}
export function naWav(x, hz = 16000) {
  const b = new DataView(new ArrayBuffer(44 + x.length * 2)), t = (o, s) => [...s].forEach((z, i) => b.setUint8(o + i, z.charCodeAt(0)));
  t(0, 'RIFF'); b.setUint32(4, 36 + x.length * 2, true); t(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, hz, true); b.setUint32(28, hz * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); t(36, 'data'); b.setUint32(40, x.length * 2, true);
  for (let i = 0; i < x.length; i++) b.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 32767, true); return b.buffer;
}

export class Mikrofon {
  constructor({ worklet = 'mikrofon-worklet.js' } = {}) { this.worklet = worklet; this.trwa = null; }
  static mozliwy() { return !!(globalThis.isSecureContext && navigator.mediaDevices?.getUserMedia && globalThis.AudioWorkletNode); }

  /** Nagrywa jedną wypowiedź. Zwraca { wav, ms, powod } albo { powod:'brak'|'przerwane' }. Błędy: NotAllowedError itd. */
  async sluchaj({ cisza = 1300, brak = 7000, max = 15000, poziom = () => {}, otwarty = () => {}, pomin = 340 } = {}) {
    this.przerwij(); const ja = (this.trwa = { stop: null, zwolnij: null }); sesjaDzwieku('play-and-record'); let strumien;
    try { strumien = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true }, video: false }); } catch (e) { if (this.trwa === ja) { this.trwa = null; sesjaDzwieku('playback'); } throw e; }
    let wolny = false; const zwolnij = (ja.zwolnij = () => { if (wolny) return; wolny = true; for (const s of strumien.getTracks()) s.stop(); if (!this.trwa || this.trwa === ja) sesjaDzwieku('playback'); });      // tylko raz: spóźnione sprzątanie nie wycisza następnego słuchania
    if (this.trwa !== ja) { zwolnij(); return { powod: 'przerwane' }; }
    const ctx = new AudioContext();
    try {
      const przerwane = new Promise((res) => { ja.stop = (p) => { if (p === 'przerwane') res(); }; });      // przygotowania też da się przerwać, a drugie dotknięcie w tej chwili nic nie psuje
      await Promise.race([ctx.audioWorklet.addModule(this.worklet).then(() => ctx.resume()), przerwane, new Promise((r) => setTimeout(r, 5000))]); if (this.trwa !== ja) return { powod: 'przerwane' }; if (/suspended|interrupted/.test(ctx.state)) return { powod: 'brak' };
      const zrodlo = ctx.createMediaStreamSource(strumien), wezel = new AudioWorkletNode(ctx, 'zbieracz', { numberOfInputs: 1, numberOfOutputs: 1, channelCount: 1, channelCountMode: 'explicit' }), cicho = ctx.createGain(); cicho.gain.value = 0;
      zrodlo.connect(wezel); wezel.connect(cicho); cicho.connect(ctx.destination);
      const kaw = [], wyk = new WykrywaczMowy({ cisza, brak, max }), ramka = Math.round(ctx.sampleRate * .02); let n = 0, suma = 0, ile = 0, wygl = 0, ramek = 0;
      const powod = await new Promise((res) => {
        ja.stop = res; setTimeout(res, max + 3000, 'brak'); strumien.getTracks()[0].addEventListener('ended', () => res('przerwane'));
        wezel.port.onmessage = ({ data }) => {
          kaw.push(data); n += data.length;
          for (const v of data) { suma += v * v; if (++ile >= ramka) { const rms = Math.sqrt(suma / ile); suma = ile = 0; wygl += (Math.min(1, rms * 9) - wygl) * .35; poziom(wygl, wyk.od >= 0); const w = wyk.dodaj(++ramek * 20 <= pomin ? 0 : rms); if (w && w !== 'start') return res(w); } }
        };
        otwarty();                                             // tu gra „plim”: wykrywacz mowy pomija pierwsze ułamki sekundy
      });
      wezel.port.onmessage = null;
      if (powod === 'przerwane' || powod === 'brak' || wyk.od < 0) return { powod: powod === 'gotowe' ? 'brak' : powod };
      const cal = new Float32Array(n); let p = 0; for (const k of kaw) { cal.set(k, p); p += k.length; }
      const hz = ctx.sampleRate, od = Math.max(0, Math.round(((wyk.od - 300) * hz) / 1000)), doo = Math.min(n, Math.round(((wyk.ost + 300) * hz) / 1000)), x = przeprobkuj(cal.subarray(od, doo), hz);
      cal.fill(0); return { powod, wav: naWav(x), ms: Math.round((x.length / 16000) * 1000) };
    } finally { if (this.trwa === ja) this.trwa = null; zwolnij(); ctx.close().catch(() => {}); poziom(0, false); }
  }
  /** Dziecko dotknęło drugi raz: kończymy słuchanie i używamy tego, co już jest. */
  gotowe() { this.trwa?.stop?.('gotowe'); }
  przerwij() { const t = this.trwa; this.trwa = null; t?.stop?.('przerwane'); t?.zwolnij?.(); }      // mikrofon gaśnie od razu, w każdej chwili
}
