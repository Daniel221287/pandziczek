import { powodyOdrzucenia, sprawdzOdpowiedz } from './straznik.js';
import { uprosc } from './tekst.js';

// Do rozmowy trafia wyłącznie gotowe zdanie z wybranej sceny, nigdy tekst od dziecka.
export function scenka(m, scena, opcje = {}) {
  const { co, kadr, tekst, drogi = [] } = scena;
  if (m.ostatniaMinuta && scena.bezEkranu) {
    const r = sprawdzOdpowiedz(scena.bezEkranu, { wiek: m.wiek });
    return m.mow(r.ok ? r.tekst : 'Zróbmy przerwę.', { zrodlo: co, gest: 'kiwnij' });
  }
  const wybor = drogi.map(([n, dalej]) => ({ n, scenka: { co, ...dalej } }));
  const czeka = scena.rozmowa ? { typ: 'pogaduchy', krok: 1, x: scena.rozmowa, wybor: [...wybor, { n: 'Inne pytanie 🔁', inne: 1 }] }
    : { typ: 'scenka', wybor };
  const r = sprawdzOdpowiedz(tekst, { wiek: m.wiek });
  if (!r.ok || wybor.some(w => powodyOdrzucenia(w.n).length)) {
    return m.mow('Zróbmy przerwę.', { zrodlo: co, gest: 'kiwnij' });
  }
  return m.mow(r.tekst, {
    zrodlo: co, nastroj: 'pogoda', gest: 'kiwnij', ekran: { typ: 'scenka', kadr },
    ...(wybor.length && !m.ostatniaMinuta ? { zadanie: true, czeka } : {}),
    ...opcje,
  });
}

export function wScence(m, c, u, dotyk) {
  const x = dotyk || c.wybor?.find(w => w.scenka && (uprosc(w.n) === u || (w.scenka.odpowiedz && uprosc(w.scenka.odpowiedz) === u)));
  if (x?.scenka) return scenka(m, x.scenka);
  // Gdy dziecko ma własny pomysł, zwykłe Pogaduchy nadal znają pytanie.
  if (c.typ === 'pogaduchy') return;
  m.czeka = null;
  if (/^(stop|koniec|wystarczy|nie)$/.test(u)) return m.mow('Dobrze, kończymy.', { zrodlo: 'scenka' });
  return null;
}
