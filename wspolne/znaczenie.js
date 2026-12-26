// „Co znaczy oszczędny?”, „nie wiem, co to kompromis”, „co to znaczy mieć muchy w nosie?”. Odpowiadamy tylko słowami z tresci/znaczenia.js, nic nie zgadujemy.
import { POWIEDZONKA, SLOWA } from '../tresci/znaczenia.js';
import { uprosc } from './tekst.js';

const czytaj = (s, powiedzonko) => s.trim().split('\n').map((l) => { const [slowo, formy, t, o, od] = l.split('|').map((x) => x.trim()); return { id: uprosc(slowo).replace(/ /g, '-'), slowo, formy: formy.split(',').map((x) => x.trim()), t, o, od: +od, powiedzonko }; });
export const ZNACZENIA = [...czytaj(SLOWA, false), ...czytaj(POWIEDZONKA, true)];

const WSTEP = '(?:(?:a|ej|hej|no|pandziczku|prosze|powiedz|powiesz|wyjasnij|wytlumacz|wytlumaczysz|mi|nam|wiesz|czy|nie wiem|nie rozumiem|chce wiedziec) )*';
const CO = [new RegExp(`^${WSTEP}(?:co|jak) (?:to )?(?:znaczy|oznacza|znacza)(?: to)? (.+)$`), new RegExp(`^${WSTEP}(?:co|kto) to (?:jest |sa |za (?:slowo )?)?(.+)$`), new RegExp(`^${WSTEP}(?:czym|kim) (?:jest|sa) (.+)$`), new RegExp(`^${WSTEP}(?:slowo |slowa )(.+)$`), new RegExp(`^${WSTEP}(.+?) (?:to )?co to (?:znaczy|jest|oznacza)(?: takiego)?$`)];
const LISCIE = /^(?:(?:to|jak|ze|gdy|kiedy|slowo|wyraz|powiedzenie|powiedzonko|przyslowie|takie|taki|taka|ktos|osoba|czlowiek|jest|byc|bycie|ma|sie|cos|ten|ta) )+/;

/** Znaczenie słowa albo powiedzonka, o które ktoś pyta. null: to nie takie pytanie albo nie mamy tego słowa. */
export function znaczenie(tekst) {
  const u = uprosc(tekst).replace(/ (pandziczku|prosze|po polsku|tak naprawde|dokladnie)$/, '');
  for (const r of CO) {
    const m = r.exec(u); if (!m) continue; const cale = m[1], x = cale.replace(LISCIE, '');
    const p = ZNACZENIA.find((z) => z.powiedzonko && z.formy.some((f) => cale.includes(f))); if (p) return p;
    if (x.split(' ').length > 2) continue; const s = x.replace(/ (czlowiek|ktos|osoba|ludzie|charakter)$/, '');
    const z = ZNACZENIA.find((y) => !y.powiedzonko && y.formy.some((f) => (f.endsWith('*') ? s.startsWith(f.slice(0, -1)) && !s.includes(' ') && s.length - f.length < 7 : s === f))); if (z) return z;
  }
  return null;
}
