// „Pokaż mi słonia!”, „Narysuj choinkę!”, „Jak wygląda jeż?”: duży obrazek i coś ciekawego. Mapy, flagi i rekordy pokazuje atlas.js.
import { uprosc } from './tekst.js';
import { slowko } from './slownik.js';
import { OBRAZKI, WIECEJ_OBRAZKOW } from '../tresci/obrazki.js';
import { PO_NIEMIECKU } from '../tresci/niemiecki.js';
import { pokazZwierze } from './domy.js';

const ZE_SLOWNICZKA = new Map(OBRAZKI.map((x) => [x[0], x])), RESZTA = WIECEJ_OBRAZKOW.map((x) => ({ x, w: x[3].split('|') }));
const PROSI = /^(?:(?:a|ale|no|i|to|ej|hej|prosze|pandziczku|teraz|jeszcze|czy|mozesz|umiesz|potrafisz|chce|chcialbym|chcialabym|moge) )*(?:(pokaz|pokazesz|pokazac|zobaczyc)|(narysuj|narysujesz|narysowac|namaluj|namalujesz|namalowac|rysuj)|(jak wyglada|jak wygladaja|masz (?:obrazek|zdjecie|obrazki)))(?= |$)(.*)$/;
const ZBEDNE = /^(mi|nam|mnie|mu|jej|prosze|pandziczku|teraz|jeszcze|raz|tez|jakis|jakas|jakies|jakiegos|jeden|jedna|jednego|obrazek|obrazka|obrazki|zdjecie|zdjecia|z|ze|na|o|i|a|oraz|taki|taka|takiego|bardzo|troche|troszke|naprawde|(?:prawdziw|duz|mal|wielk|ogromn|ladn|sliczn|slodk|slodzi(?:utk|n)|fajn|smieszn|kolorow|malutk|malenk|groz|strasz|swiateczn)(?:[yaei]|i?ego|i?ej|i?ch|i?m)?)$/;
/** „Pokaż mi Ziemię!”, „pokaż cały świat” */
const ZIEMIA = /^((nasz\w*|cal\w*|kul\w*|planet\w*) )*(ziemi[ae]?|ziemsk\w*|swiat)$/;
/** „Pokaż mi coś”, „pokaż obrazki”: dziecko nie wie, co mamy, więc dostaje wybór. „Pokaż mi jakieś zwierzę”: losujemy. */
const COKOLWIEK = /^(cos|cokolwiek|innego|nowego|jeszcze|wiecej|tu|tutaj|obrazki|obrazkow|co|masz|umiesz|potrafisz)$/, CIEKAWE = /^(ciekaw|super|niesamowit|niezwykl|wyjatkow)\w*$/, ZWIERZ = /^(zwierz\w*|zoo)$/, SIEBIE = /^((a|no|ej|hej|to|pandziczku) )*(jak (ty )?wygladasz|pokaz sie|pokazesz sie|pokaz nam sie|pokaz mi sie)( pandziczku)?$/;
const ZWIERZAKI = ['słoń', 'lew', 'żyrafa', 'pingwin', 'delfin', 'wiewiórka', 'żółw', 'motyl', 'sowa', 'krokodyl', 'koń', 'pszczoła', 'rekin', 'ślimak', 'żaba'];
/** Pandziczek pokazuje siebie, a nie cudzy brzuszek. */
const SAM = /^(siebie|sie|pandziczka|brzusz\w*|brzuch\w*|lapk\w*|lape\w*|ogon\w*|uszk\w*|uszy|ucho|nosek|noska|nos|oczk\w*|oczy|jezyk|futerk\w*|futro)$/;

/** [nazwa, obrazek, biernik, …] dla jednego słowa bez ogonków; dwa: całe zdanie, dla nazw z dwóch słów. */
export const obrazek = (s, dwa) => RESZTA.find(({ w }) => w.includes('=' + s))?.x || ZE_SLOWNICZKA.get(slowko(s)?.[0]) || RESZTA.find(({ w }) => w.some((a) => (a.includes(' ') ? dwa.includes(a) : a[0] !== '=' && s.startsWith(a))))?.x || null;

/** Co dziecko chce zobaczyć: { co: [[nazwa, obrazek, biernik], …], rysuj, obce: [słowa, których nie znamy] } albo null, gdy to nie jest prośba o obrazek. */
export function prosbaOObrazek(tekst) {
  const u = uprosc(tekst).replace(/[^a-z0-9 -]/g, ' ').replace(/ +/g, ' ').trim().replace(/^((a|no|to) )*co (mi |jeszcze |ty |mozesz |umiesz |potrafisz )*(pokazesz|pokazac)( mi)?$/, 'pokaz cos'); if (SIEBIE.test(u)) return { sam: true, co: [], obce: [] }; const r = PROSI.exec(u); if (!r) return null;
  const slowa = r[4].split(' ').filter((s) => s && !ZBEDNE.test(s)), co = [], obce = []; if (slowa.length > 6) return null;
  if (r[1] && slowa.length && slowa.every((s) => SAM.test(s))) return { sam: true, co: [], obce: [] };
  if (r[1] && slowa.some((s) => CIEKAWE.test(s)) && slowa.every((s) => CIEKAWE.test(s) || COKOLWIEK.test(s))) return { ciekawe: true, co: [], obce: [] };
  if (r[1] && slowa.every((s) => COKOLWIEK.test(s))) return { cokolwiek: true, co: [], obce: [] };
  if (slowa.length && slowa.every((s) => ZWIERZ.test(s))) return { zwierz: true, rysuj: !!r[2], co: [], obce: [] };
  if (/^godzin\w*$/.test(slowa.join(' '))) return { godzina: true, co: [], obce: [] };
  if (ZIEMIA.test(slowa.join(' '))) return { ziemia: true, co: [], obce: [] };
  for (const s of slowa) { const x = obrazek(s, r[4]); if (!x) obce.push(s); else if (!co.includes(x)) co.push(x); }
  return { co: co.slice(0, 3), rysuj: !!r[2], obce };
}

/** smialo: pokaż to, co znamy, nawet gdy reszta zdania jest niezrozumiała („pokaż mi strasznie wielkiego dinozaura”). Bez tego nieznane słowo zostawia prośbę innym, na przykład mapie („pokaż mi Wyspę Wielkanocną”). */
export function pokaz(m, tekst, smialo = false) {
  const p = prosbaOObrazek(tekst); if (!p) return null;
  if (p.sam) return m.mow('Proszę bardzo, oto cały ja! Okrągły brzuszek, puchate uszka i różowe słuchaweczki. Hihihi!', { zrodlo: 'pokaz', nastroj: 'smiech', gest: 'podskok' });
  if (p.ziemia) return m.zacznij('globus');
  if (p.godzina) return m.odpowiedz('Która jest godzina?');
  if (p.ciekawe) return m.zacznij('rekordy');
  if (p.cokolwiek && !m.de && !m.czeka?.wybor?.some((x) => x.pokaz)) return m.propozycje('Mam mnóstwo obrazków i cały globus! Co wybierasz?', ['Zwierzę 🦁', 'Globus 🌍', 'Flagi 🚩']);
  if (p.zwierz || (p.cokolwiek && m.de)) p.co = [ZE_SLOWNICZKA.get(m.zWorka('pokaz-zwierze', ZWIERZAKI))];
  const zwierz = smialo && pokazZwierze(m, uprosc(tekst).replace(/[^a-z0-9 ]/g, ' ').split(' ').filter(Boolean), !p.co.length); if (zwierz) return zwierz;                    // „pokaż mi kapibarę”: takiego obrazka nie mamy
  if (!p.co.length || (p.obce.length && !smialo)) return null;
  const n = p.co.map((x) => x[0]), wstep = `${p.rysuj ? 'Tego jeszcze nie umiem narysować, ale mam obrazek. Oto' : 'Proszę, oto'} ${n.length > 1 ? n.slice(0, -1).join(', ') + ' i ' + n.at(-1) : n[0]}!`, de = m.de && n.map((x) => PO_NIEMIECKU.get(x)).filter(Boolean).join(', '), tlum = de ? { j: 'de', t: de } : null;
  if (n.length > 1) return m.mow(wstep, { zrodlo: 'pokaz', nastroj: 'radosc', gest: 'podskok', obrazek: p.co.map((x) => x[1]), tlum });
  if (n[0] === 'panda') return m.mow(`${wstep} Zupełnie jak ja, tylko bez słuchawek. Hihihi!`, { zrodlo: 'pokaz', nastroj: 'smiech', gest: 'podskok', obrazek: '🐼', ekran: { typ: 'obrazek' }, tlum });
  const slowniczek = slowko(uprosc(n[0])), dodatek = de ? `Powiedz głośno: ${n[0]}!` : slowniczek && uprosc(slowniczek[0]) === uprosc(n[0]) ? `Po angielsku to [[${slowniczek[1]}|${slowniczek[2]}]].` : '';
  return m.opowiedzO(n[0], wstep, { obrazek: p.co[0][1], ekran: { typ: 'obrazek' }, ...(tlum ? { tlum } : {}) }) || m.mow(`${wstep} ${dodatek}`.trim(), { zrodlo: 'pokaz', nastroj: 'radosc', gest: 'podskok', obrazek: p.co[0][1], ekran: { typ: 'obrazek' }, tlum });
}
