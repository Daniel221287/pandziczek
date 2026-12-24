// Zbiera dźwięk z mikrofonu w małych porcjach. Nic nie zapisuje i nic nie wysyła.
class Zbieracz extends AudioWorkletProcessor {
  process(we) { const k = we[0]?.[0]; if (k?.length) this.port.postMessage(k.slice(0)); return true; }
}
registerProcessor('zbieracz', Zbieracz);
