// Polski dla dzieci, które mieszkają w Niemczech: rozmówki, słówka z obrazkiem i „pomost” od niemieckiego zdania do polskiego.
// Funkcje dostają mózg (m) i mówią jego głosem, tak samo jak szkoła AI. Nikt tu nie ocenia wymowy: każda próba jest dobra.
import { uprosc, odmowa } from './tekst.js';
import { proste, jezykTekstu } from './obce.js';
import { slowko, poAngielskuMa } from './slownik.js';
import { ROZMOWKI, R } from '../tresci/rozmowki.js';
import { PO_NIEMIECKU, SLOWKA_Z_OBRAZKIEM, PODPISY_DE, POMOST, KROTKIE, PO_NIEMIECKU_TROCHE, PO_ANGIELSKU_TROCHE, NIE_MAM_DE } from '../tresci/niemiecki.js';

const de = (t) => (t ? { j: 'de', t } : undefined), tablica = (...wiersze) => ({ typ: 'tablica', wiersze }), wielka = (t) => (t ? t[0].toLocaleUpperCase('pl') + t.slice(1) : '');
const NIE_WIEM = /\b(nie wiem|nie mam pojecia|poddaje sie|podpowiedz|pomoz|pomocy|ty powiedz|nie umiem)\b/, PYTA = /\?|^(a |ale )?(czy|co to|co znaczy|jak|kto|dlaczego|czemu|skad|gdzie|kiedy|po co|opowiedz|pokaz|zagraj\w*|zadaj)\b/;
const NA_PODPIS = new Map(PODPISY_DE);
/** Niemiecki podpis pod stałym zdaniem Pandziczka. */
export const podpisDE = (t) => NA_PODPIS.get(t) || null;

/** Jaka część słów ze zdania padła (0..1). Końcówki się nie liczą: dziecko dopiero się uczy, a słuch też się myli. */
export function pasuje(zdanie, u) {
  const z = uprosc(zdanie).split(/[^a-z0-9]+/).filter((s) => s.length > 1), tok = u.split(/[^a-z0-9]+/).filter(Boolean); if (!z.length) return 0;
  return z.filter((s) => tok.some((t) => t === s || (s.length > 3 && t.length > 2 && t.slice(0, Math.min(4, s.length - 1)) === s.slice(0, Math.min(4, s.length - 1))))).length / z.length;
}
function najblizsza(lista, u, prog = .5) {
  const p = lista.map((w) => pasuje(w.n, u)), naj = Math.max(...p); return naj >= prog && p.filter((x) => x === naj).length === 1 ? lista[p.indexOf(naj)] : null;
}
const POWTORKA = [{ n: 'Powiedziane ✅', de: 'Gesagt', tak: 1 }, { n: 'Jeszcze raz 🔊', de: 'Noch einmal', raz: 1 }];

// ------------------------------------------------------------------ rozmówki

export function rozmowki(m) {
  const byly = (m.rozmowkiByly ||= new Set()), g = m.teraz().getMonth() === 11, l = m.mieszaj(ROZMOWKI), waga = (x) => (byly.has(x.id) ? 4 : 0) + (g && x.swieta ? 0 : 2), trzy = l.sort((a, b) => waga(a) - waga(b)).slice(0, 3), [t, d] = R.menu[m.licz.rozmowki ? 1 : 0];
  m.licz.rozmowki = (m.licz.rozmowki || 0) + 1;
  return m.mow(t, { zrodlo: 'rozmowki', nastroj: 'radosc', gest: 'sluchawki', obrazek: '💬', tlum: de(d), zadanie: true, czeka: { typ: 'rozmowki', krok: 'menu', wybor: trzy.map((x) => ({ n: `${x.tytul} ${x.znak}`, de: x.de, id: x.id })) } });
}
function krok(m, x, i, reakcja = null) {
  const [t, d, w] = x.kroki[i], wybor = m.mieszaj(w).map(([n, nd, po, poDe]) => ({ n, de: nd, po, poDe })), czeka = { typ: 'rozmowki', krok: 'pytanie', id: x.id, i, wybor };
  const naGlos = m.wiek <= 7 ? ` Możesz powiedzieć: ${wybor.map((o) => o.n).join(' ')}` : '', dalej = { tekst: t + naGlos, nastroj: 'radosc', gest: i % 2 ? 'glowka' : 'przechyl', obrazek: x.znak, tlum: de(naGlos ? `${d} Such dir unten einen Satz aus!` : d) };
  if (!reakcja) { const { tekst, ...reszta } = dalej; return m.mow(tekst, { zrodlo: 'rozmowki', ...reszta, zadanie: true, czeka }); }
  const { wybor: a, wyborTlum: b, ...r } = m.mow(reakcja.po, { zrodlo: 'rozmowki', nastroj: 'smiech', gest: reakcja.gest || 'brawo', tlum: de(reakcja.poDe), dobrze: true, zadanie: true, czeka }); return { ...r, potem: { ...dalej, wybor: a, wyborTlum: b } };
}
/** Zdanie na tablicę i na głos: „A teraz ty!”. */
function powiedz(m, c, w, przed = null) {
  const [t, d] = m.zWorka('rozm-teraz', R.teraz), p = przed || ['', ''];
  return m.mow(`${p[0]} ${w.n} ${t}`.trim(), { zrodlo: 'rozmowki', nastroj: 'radosc', gest: 'kiwnij', ekran: tablica(['duze', w.n], ['male', w.de]), tlum: de(`${p[1]}${/:$/.test(p[1]) ? ' ' + w.n : ''} ${d}`.trim()), zadanie: true, czeka: { ...c, typ: 'rozmowki', krok: 'powiedz', zdanie: w.n, w, proby: przed ? (c.proby || 0) : 0, wybor: POWTORKA } });
}
const zlacz = (a, b) => ({ po: `${a[0]} ${b[0]}`.trim(), poDe: `${a[1]} ${b[1]}`.trim() });
function dalej(m, c, r) {
  const x = ROZMOWKI.find((y) => y.id === c.id); if (!x) { const [t, d] = [r.po, r.poDe]; return m.mow(t, { zrodlo: 'rozmowki', nastroj: 'duma', gest: 'brawo', tlum: de(d), dobrze: true, zadanie: true, czeka: { typ: 'rozmowki', krok: 'po', wybor: [{ n: 'Poćwiczymy jeszcze ▶️', de: 'Weiter üben', tak: 1 }, { n: 'Wystarczy ✋', de: 'Das reicht', nie: 1 }] } }); }
  if (c.i + 1 < x.kroki.length) return krok(m, x, c.i + 1, r);
  (m.rozmowkiByly ||= new Set()).add(x.id); const k = zlacz([r.po, r.poDe], m.zWorka('rozm-koniec', R.koniec)), czeka = { typ: 'rozmowki', krok: 'po', wybor: [{ n: 'Następna rozmówka ▶️', de: 'Nächstes Gespräch', tak: 1 }, { n: 'Wystarczy ✋', de: 'Das reicht', nie: 1 }] };
  const { wybor, wyborTlum, ...o } = m.mow(k.po, { zrodlo: 'rozmowki', nastroj: 'duma', gest: 'brawo', tlum: de(k.poDe), dobrze: true, zadanie: true, czeka });
  return { ...o, potem: { tekst: `A teraz naprawdę! ${x.dom[0]}`, nastroj: 'radosc', gest: 'kiwnij', obrazek: '🏡', tlum: de(`Und jetzt in echt! ${x.dom[1]}`), wybor, wyborTlum } };
}

/** Dalszy ciąg rozmówki. null = dziecko zmieniło temat, niech odpowie reszta mózgu. */
export function rozmowkiWToku(m, c, tekst, dotyk) {
  const u = uprosc(tekst).replace(/[^a-z0-9 ]/g, ' ').replace(/ +/g, ' ').trim(), nie = odmowa(u.split(' ')), dosc = () => m.mow(R.dosc[0], { zrodlo: 'rozmowki', nastroj: 'pogoda', gest: 'kiwnij', tlum: de(R.dosc[1]) }), brawo = () => m.zWorka('rozm-brawo', R.brawo);
  if (c.krok === 'menu') { const w = dotyk || najblizsza(ROZMOWKI.map((y) => ({ n: y.tytul, id: y.id })), u) || c.wybor[/\bpierwsz/.test(u) ? 0 : /\bdrug/.test(u) ? 1 : /\b(trzeci|ostatni)/.test(u) ? 2 : -1]; if (w) return krok(m, ROZMOWKI.find((y) => y.id === w.id), 0); return nie ? dosc() : null; }
  if (c.krok === 'po') { if (dotyk ? dotyk.nie : nie) return dosc(); return dotyk?.tak || /\b(tak|chce|nastepn|dalej|jeszcze|dawaj|jasne|kolejn)/.test(u) ? rozmowki(m) : null; }
  if (c.krok === 'powiedz') {
    if (dotyk?.tak || (!dotyk && pasuje(c.w.n, u) >= .4)) return dalej(m, c, zlacz(brawo(), [c.w.po || '', c.w.poDe || '']));
    if (dotyk?.raz || NIE_WIEM.test(u) || /\b(jeszcze raz|powtorz)\b/.test(u)) return powiedz(m, c, c.w, ['Posłuchaj:', 'Hör zu:']);
    if (nie) return dosc(); if (m.niepewne || PYTA.test(tekst.toLowerCase())) return null;
    return (c.proby || 0) < 1 ? { ...powiedz(m, { ...c, proby: 1 }, c.w, m.zWorka('rozm-posluchaj', R.posluchaj)) } : dalej(m, c, zlacz(brawo(), [c.w.po || '', c.w.poDe || '']));
  }
  if (dotyk) return powiedz(m, c, dotyk);
  const w = !NIE_WIEM.test(u) && najblizsza(c.wybor, u); if (w) return dalej(m, c, zlacz(brawo(), [w.po, w.poDe]));                                                      // powiedziało od razu, bez dotykania
  const nr = c.wybor[/^(ta |to |te )?pierwsz/.test(u) ? 0 : /^(ta |to |te )?drug/.test(u) ? 1 : /^(ta |to |te )?(trzeci|ostatni)/.test(u) ? 2 : -1]; if (nr) return powiedz(m, c, nr);
  const p = proste(tekst), obcy = jezykTekstu(tekst), po = [...c.wybor].map((y) => [y, pasuje(y.de, p)]).sort((a, b) => b[1] - a[1])[0]; if (po[1] >= .6) return powiedz(m, c, po[0], R.poPolsku);
  const most = POMOST.find((y) => y.w.test(p)); if (most && (m.de || obcy === 'de')) return powiedz(m, c, { n: most.pl, de: most.de, po: '', poDe: '' }, R.poPolsku);
  if (nie) return dosc(); if (NIE_WIEM.test(u) || obcy) return m.mow(R.wybierz[0], { zrodlo: 'rozmowki', nastroj: 'pogoda', gest: 'kiwnij', tlum: de(R.wybierz[1]), zadanie: true, czeka: c });
  if (m.niepewne || PYTA.test(tekst.toLowerCase()) || u.split(' ').length > 9) return null;
  return dalej(m, c, zlacz(m.zWorka('rozm-inaczej', R.inaczej), ['', '']));
}

// ------------------------------------------------------------------ słówka z obrazkiem

export function slowka(m) {
  const grupa = m.zWorka('slowka-grupy', SLOWKA_Z_OBRAZKIEM), [pl, o] = m.zWorka('slowka-' + SLOWKA_Z_OBRAZKIEM.indexOf(grupa), grupa), niem = PO_NIEMIECKU.get(pl), inne = m.mieszaj(grupa.filter((x) => x[0] !== pl)).slice(0, 2), n = (m.licz.slowkaNr = (m.licz.slowkaNr || 0) + 1);
  if (n % 3 === 0) {                                                                              // co trzecie: samo słuchanie, bez czytania
    const l = m.mieszaj([o, ...inne.map((x) => x[1])]); return m.pyta('slowka', `Posłuchaj: ${pl}. Który to obrazek?`, l, o, { obrazek: '👂', po: `To ${pl}! Powiedz na głos: ${pl}!`, podpowiedz: `Posłuchaj jeszcze raz: ${pl}.`, wzor: '=' + uprosc(pl), tlum: de(`Hör zu: ${pl}. Welches Bild passt?`), tlumPo: de(`${pl} = ${niem}`), slowo: niem });
  }
  const l = m.mieszaj([pl, ...inne.map((x) => x[0])]); return m.pyta('slowka', `Co to jest: ${l[0]}, ${l[1]} czy ${l[2]}?`, l.map(wielka), wielka(pl), { obrazek: o, po: `To ${pl}! Powiedz na głos: ${pl}!`, podpowiedz: `Podpowiem: zaczyna się tak: ${sylaba(pl)}.`, tlum: de(`Wie heißt das auf Polnisch: ${niem}?`), tlumPo: de(`${pl} = ${niem}`), slowo: niem });
}
const sylaba = (s) => /^[^aąeęioóuy]*[aąeęioóuy]?/u.exec(s)[0];
/** W środku zabawy w słówka dziecko mówi „Hund”: to dobra odpowiedź, tylko jeszcze nie po polsku. */
export function slowkoPoNiemiecku(m, tekst) {
  const c = m.czeka; if (c?.co !== 'slowka' || !c.slowo || bezRodzajnika(proste(tekst)) !== bezRodzajnika(proste(c.slowo))) return null;
  return m.mow('Tak jest, po niemiecku się zgadza! A jak to będzie po polsku?', { zrodlo: 'slowka', nastroj: 'radosc', gest: 'kiwnij', obrazek: c.obrazek, tlum: de(`Genau, ${c.slowo}! Und wie heißt das auf Polnisch?`), zadanie: true, czeka: c });
}

// ------------------------------------------------------------------ od niemieckiego do polskiego

const bezRodzajnika = (s) => s.replace(/^(der|die|das|ein|eine|einen|einem|den|dem|ich) (?=\S)/, ''), bezDwuznakow = (s) => s.replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue(?!r?$)/g, 'u');
const Z_NIEMIECKIEGO = new Map(); for (const [pl, n] of PO_NIEMIECKU) { const k = bezRodzajnika(proste(n)); Z_NIEMIECKIEGO.set(k, [...(Z_NIEMIECKIEGO.get(k) || []), pl]); }
/** „Hund”, „Hunde”, „der Hund” -> ['pies'] */
export function poPolsku(slowo) {
  const s = bezRodzajnika(proste(slowo)); for (const x of [s, bezDwuznakow(s)]) { const w = Z_NIEMIECKIEGO.get(x); if (w) return w; }
  for (const k of [/en$/, /er$/, /e$/, /n$/, /s$/]) if (s.length > 4 && k.test(s)) { const w = Z_NIEMIECKIEGO.get(s.replace(k, '')); if (w) return w; }
  return null;
}
const NA_POLSKI = /^(?:und |hey |hallo |bitte )*(?:wie (?:heisst|heist|sagt man|sage ich|sag ich) (.+?)(?: auf| in)? polnisch|was (?:heisst|heist|ist|bedeutet) (.+?)(?: auf| in)? polnisch|(.+?) auf polnisch|auf polnisch (.+))$/, NA_NIEMIECKI = /^(?:und |hey |hallo |bitte )*(?:was (?:heisst|heist|bedeutet) (.+?)(?: auf deutsch)?|wie (?:heisst|heist|sagt man) (.+?) auf deutsch|(.+?) auf deutsch)$/, Z_ANGIELSKIEGO = /^(?:how do (?:you|i) say|how to say|what is|whats) (.+?) in polish$/;
/** „Was heißt Hund auf Polnisch?”, „co znaczy Schmetterling”, „jak jest pies po niemiecku”. undefined: to nie o słówkach, null: słówka nie mamy. */
export function slowkoNiemieckie(m, tekst) {
  const p = proste(tekst), u = uprosc(tekst).replace(/[^a-z0-9 ]/g, ' ').replace(/ +/g, ' ').trim(); let x;
  const odp = (pl, niem, naPolski) => m.mow(naPolski ? `Po polsku to: ${pl}. Powiedz na głos: ${pl.split(' albo ')[0]}!` : `${wielka(pl)}! Zobacz na tablicy, jak to jest po niemiecku.`, { zrodlo: 'slowniczek', nastroj: 'radosc', gest: 'kiwnij', ekran: tablica(['duze', naPolski ? pl : niem], ['male', naPolski ? niem : pl]), tlum: de(naPolski ? `${niem} = ${pl}. Sag es laut!` : `${pl} = ${niem}`) });
  const zDe = (s) => { const w = s && poPolsku(s); return w && odp(w.slice(0, 2).join(' albo '), PO_NIEMIECKU.get(w[0]), true); }, zPl = (s) => { const w = s && slowko(uprosc(s)), n = w && PO_NIEMIECKU.get(w[0]); return n && odp(w[0], n, false); };
  if ((x = NA_POLSKI.exec(p))) { const s = x.slice(1).find(Boolean); return zDe(s) || (slowko(s) ? zPl(s) : null) || null; }
  if ((x = Z_ANGIELSKIEGO.exec(p))) { const w = poAngielskuMa(x[1], false); return w ? m.mow(`Po polsku to: ${w[0]}. Powiedz na głos: ${w[0]}!`, { zrodlo: 'slowniczek', nastroj: 'radosc', gest: 'kiwnij', ekran: tablica(['duze', w[0]], ['male', w[1]]), tlum: { j: 'en', t: `${w[1]} = ${w[0]}. Say it out loud!` } }) : null; }
  if (/\bpo niemiecku\b/.test(u) && /^(a |ale |to |i |pandziczku |wiesz |powiedz )*(jak|co|powiedz|przetlumacz)\b|^(?!umiem|mowi|gada|rozmawia|potrafi|ucz[eay]|rozumie|czyta|pisz|spiewa|liczy|znam)\w+( \w+)? po niemiecku$|^po niemiecku \w+/.test(u)) {
    const s = u.replace(/\bpo niemiecku\b/g, ' ').replace(/\b(a|ale|to|i|pandziczku|wiesz|jak|co|jest|bedzie|sie|mowi|powiedziec|powiedz|przetlumacz|slowo|slowko|prosze|mi|nazywa|znaczy)\b/g, ' ').replace(/ +/g, ' ').trim(); if (!s) return undefined; return zPl(s) || zDe(s) || null;
  }
  if ((x = /^(?:a |ale |to |i |pandziczku |wiesz )*(?:co (?:to )?(?:znaczy|oznacza)|co to(?: jest)?|jak (?:jest|bedzie|powiedziec))(?: po polsku)? (.+?)(?: po polsku)?$/.exec(p)) && !slowko(uprosc(x[1])) && poPolsku(x[1]) && (m.de || / po polsku\b/.test(p) || /znaczy|oznacza/.test(p))) return zDe(x[1]);
  if ((x = NA_NIEMIECKI.exec(p))) { const s = x.slice(1).find(Boolean); return zPl(s) || (m.de ? null : undefined); }
  if (m.de && !m.czeka && p.split(' ').length <= 3 && !slowko(u) && p.length > 2) return zDe(p) || undefined;                            // samo „Hund” albo „der Hund”
  return undefined;
}
export const nieMamNiemieckiego = (m) => m.mow(NIE_MAM_DE[0], { zrodlo: 'slowniczek', nastroj: 'pogoda', gest: 'glowka', tlum: de(NIE_MAM_DE[1]) });

/** Zwykłe niemieckie zdanie („Ich habe Hunger!”): to samo po polsku na tablicy, a jeśli Pandziczek zna odpowiedź, to od razu odpowiada. */
export function pomost(m, tekst) {
  const p = proste(tekst).replace(/^(?:(?:hallo|hey|hi|du|und|also|pandziczek|panda) )+(?=\S+ \S)/, ''), x = POMOST.find((y) => y.w.test(p)); if (!x) return null;
  const podpis = `Auf Polnisch sagst du: ${x.pl}`;
  if (x.jako || x.zabawa) { m.przedtem = ''; const r = x.zabawa ? m.zacznij(x.zabawa) : m.odpowiedz(x.jako) || m.awaryjnie(x.jako); return { ...r, tekst: `Po polsku powiesz to tak: ${x.pl} ${r.tekst}`, ...(r.ekran || r.obrazek ? {} : { ekran: tablica(['duze', x.pl], ['male', x.de]) }), tlum: de([podpis, x.odp || r.tlum?.t].filter(Boolean).join(' ')) }; }
  const [t, d] = m.zWorka('rozm-teraz', R.teraz);
  return m.mow(`${x.t} A po polsku powiesz to tak: ${x.pl} ${t}`, { zrodlo: 'pomost', nastroj: 'radosc', gest: 'kiwnij', ekran: tablica(['duze', x.pl], ['male', x.de]), tlum: de(`${podpis} ${d}`), zadanie: true, czeka: { typ: 'rozmowki', krok: 'powiedz', zdanie: x.pl, w: { n: x.pl, de: x.de }, proby: 0, wybor: POWTORKA } });
}
/** „ja”, „nein”, „keine Ahnung” w środku zabawy i liczby po niemiecku: to samo po polsku. */
const JEDN = { null: 0, ein: 1, eins: 1, eine: 1, zwei: 2, zwo: 2, drei: 3, vier: 4, funf: 5, fuenf: 5, sechs: 6, sieben: 7, acht: 8, neun: 9, zehn: 10, elf: 11, zwolf: 12, zwoelf: 12, dreizehn: 13, vierzehn: 14, funfzehn: 15, fuenfzehn: 15, sechzehn: 16, siebzehn: 17, achtzehn: 18, neunzehn: 19 }, DZIES = { zwanzig: 20, dreissig: 30, vierzig: 40, funfzig: 50, fuenfzig: 50, sechzig: 60, siebzig: 70, achtzig: 80, neunzig: 90, hundert: 100, einhundert: 100 };
export function liczbaNiemiecka(s) { if (s in JEDN) return JEDN[s]; if (s in DZIES) return DZIES[s]; const x = /^(\w+?)und(\w+)$/.exec(s); return x && JEDN[x[1]] > 0 && JEDN[x[1]] < 10 && DZIES[x[2]] < 100 ? DZIES[x[2]] + JEDN[x[1]] : null; }
export function poNaszemu(m, tekst) {
  const p = proste(tekst); if (KROTKIE[p]) return KROTKIE[p];
  if (m.czeka?.typ === 'liczba' || m.czeka?.liczba) { const l = p.replace(/^(das sind|es sind|das ist|es ist|ich glaube|sind|ist) /, '').split(' '), n = l.length <= 2 ? liczbaNiemiecka(l[0]) : null; if (n !== null) return String(n); }
  return null;
}
/** Zdanie po niemiecku albo po angielsku, którego nie znamy: życzliwie, bez zgadywania. */
export function trocheObcego(m, j) {
  const [t, d] = m.zWorka('obce-' + j, j === 'en' ? PO_ANGIELSKU_TROCHE : PO_NIEMIECKU_TROCHE); return { t, tlum: { j, t: d } };
}
