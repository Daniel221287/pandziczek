// Plan oddechów powstaje na urządzeniu. Tekst na ekranie, scenariusz i klucze
// nagrań zostają bez zmian. Czasy w ms, w tempie słyszanym przez dziecko.
import { obwiednia, kawalkiDzwieku, osCzasu } from './usta.js';

const skrot = /(?:^|\s)(?:np|itd|itp|m\.in|dr|prof|inż|mgr|św|ul|nr|godz|min|ok|r|tzn|tj|im|zob|al|[A-ZĄĆĘŁŃÓŚŹŻ])\.$/u;
const oddechy = { ',': 255, ':': 340, ';': 360, '–': 300, '—': 300, '.': 505, '!': 435, '?': 660, '…': 710 };

function znak(s) {
  if (s.includes('?')) return '?';
  if (/…|\.\.\./.test(s)) return '…';
  return s[0];
}

/** Osobne frazy, razem z interpunkcją potrzebną syntezatorowi.
 * Nie rozcinamy liczb, wyrażeń matematycznych, inicjałów ani skrótów. */
export function frazyMowy(tekst) {
  const frazy = [];
  let od = 0;
  for (const m of tekst.matchAll(/([.,;:!?…–—]+)[”»’")\]]*(?=\s+\S)/gu)) {
    const koniec = m.index + m[0].length;
    const t = tekst.slice(od, koniec).trim();
    if (!/[\p{L}\d]/u.test(t)) continue;
    const z = znak(m[1]);
    if (z === '.' && (skrot.test(t) || /\d\.$/.test(t) && /^\s+\p{Ll}/u.test(tekst.slice(koniec)))) continue;
    if ([':', '–', '—'].includes(z) && /\d\s*.$/.test(t) && /^\s+\d/.test(tekst.slice(koniec))) continue;
    frazy.push({ tekst: t, znak: z, pauza: oddechy[z], koniec });
    od = koniec;
  }
  const reszta = tekst.slice(od).trim();
  if (frazy.length && !/[\p{L}\d]/u.test(reszta)) return [{ tekst, pauza: 0 }];
  frazy.push({ tekst: reszta, znak: znak(reszta.match(/[.?!…]+(?=[”»’")\]]*$)/u)?.[0] || ''), pauza: 0 });
  return frazy;
}

/** Telefon sam prowadzi intonację wewnątrz frazy. Jednowyrazowy okrzyk
 * z krótką odpowiedzią brzmi naturalniej w jednym wywołaniu speak(). */
export function frazyTelefonu(tekst) {
  const f = frazyMowy(tekst);
  if (f.length === 2 && f[0].znak === '!' && !/\s/.test(f[0].tekst) &&
      f[1].znak !== '?' && f[1].tekst.split(/\s+/).length <= 2) return [{ tekst, pauza: 0 }];
  return f;
}

// Najpierw szukamy miejsca między słowami. Potem, już w węższym zakresie,
// wymagamy przynajmniej 45 ms rzeczywistej ciszy. Ciche „k” czy „s” na
// końcu słowa potrafi oddzielić się od samogłoski, stąd ostatnia luka.
export function planNagrania(tekst, probki, hz, ton = 1) {
  const frazy = frazyMowy(tekst).slice(0, -1);
  if (!frazy.length || !probki.length || !Number.isFinite(ton) || ton <= 0) return [];
  const ob = obwiednia(probki, hz, 5);
  const kaw = kawalkiDzwieku(ob, .012, 45);
  const luki = kaw.slice(1).map(([doMs], i) => ({ od: kaw[i][1], do: doMs }));
  if (!luki.length) return [];
  const os = osCzasu(tekst, { ms: probki.length * 1000 / hz, ob, rytm: true });
  const wynik = [];
  let slowo = 0;
  for (const f of frazy) {
    while (os.slowa[slowo]?.do <= f.koniec) slowo++;
    const a = os.slowa[slowo - 1], b = os.slowa[slowo];
    if (!a || !b || b.t0 - a.t1 < 105) continue;
    let luka, cisza;
    for (let n = luki.length - 1; n >= 0; n--) {
      const l = luki[n], pop = luki[n - 1];
      if (l.od < a.t1 - 20) break;
      if (l.do > b.t0 + 20) continue;
      const para = pop && pop.od >= a.t1 - 20 && l.od - pop.do < 40;
      // Krótki wybuch na końcu spółgłoski między dwiema ciszami.
      if (l.do - l.od < 100 && !(para && l.do - pop.od >= 140 && Math.abs(l.do - b.t0) <= 20)) continue;
      luka = l;
      // Dwa długie odcinki z cichym szmerem liczą się jako jeden oddech.
      const razem = para && pop.do - pop.od >= 100 && l.do - l.od >= 100;
      cisza = l.do - (razem ? pop.od : l.od);
      break;
    }
    if (!luka || luka.od <= (wynik.at(-1)?.do ?? 0)) continue;
    const potrzebne = Math.round(f.pauza * ton - cisza);
    if (potrzebne > 20) wynik.push({ ...luka, dodaj: potrzebne });
  }
  return wynik;
}

/** Wstawia brakującą ciszę do nagrania mowy mono. Nie przyspiesza ani
 * nie przestraja głosu. Przy niepewnym dopasowaniu zostaje oryginalny dźwięk. */
export function rytmNagrania(ctx, bufor, tekst, ton = 1) {
  if (bufor.numberOfChannels !== 1 || !ctx.createBuffer) return bufor;
  const hz = bufor.sampleRate, x = bufor.getChannelData(0);
  const plan = planNagrania(tekst, x, hz, ton);
  if (!plan.length) return bufor;
  const probki = ms => Math.round(ms * hz / 1000);
  const ile = plan.reduce((s, l) => s + probki(l.dodaj), 0);
  const nowy = ctx.createBuffer(1, x.length + ile, hz), y = nowy.getChannelData(0);
  let od = 0, przesun = 0;
  for (const l of plan) {
    const p = probki((l.od + l.do) / 2);
    y.set(x.subarray(od, p), od + przesun);
    const n = probki(3);
    for (let i = 0; i < n; i++) y[p + przesun - i - 1] *= i / n;
    przesun += probki(l.dodaj);
    for (let i = 0; i < n; i++) y[p + przesun + i] = x[p + i] * i / n;
    od = p + n;
  }
  y.set(x.subarray(od), od + przesun);
  return nowy;
}
