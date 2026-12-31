// Rozmowa o kolorowance na życzenie: „zrób kolorowankę: Pandziczek i dinozaur w kosmosie”, „a teraz dodaj koronę”, „jeszcze raz” oraz wymyślanie z obrazków: kto, gdzie i co ma na sobie.
// Zdanie czyta czyta-rysunek.js, a rysuje ekran (sklada-rysunek.js). W rozmowie krąży tylko krótki zapis rysunku.
import { KOLOROWANKI } from '../tresci/kolorowanki.js';
import { OBRAZKI, WIECEJ_OBRAZKOW } from '../tresci/obrazki.js';
import { GDZIE, KTO, NA_SOBIE } from '../tresci/rysunki-slowa.js';
import { czytaj, naId, nazwa, pasuje, zaplanuj, zId, zmien } from './czyta-rysunek.js';
import { prosbaOObrazek } from './pokaz.js';
import { odmowa, uprosc } from './tekst.js';

const wymyslony = (id) => { const p = zId(id); return p && { ...nazwa(p), id, plan: p }; };
/** Gotowa kolorowanka albo wymyślona, po samym zapisie. */
export const jaki = (id) => KOLOROWANKI.find((x) => x.id === id) || wymyslony(id) || KOLOROWANKI[0];
export const malunek = (o, m) => ({ typ: 'kolorowanka', id: o.id, ...(m.wiek <= 6 ? { mowi: 1 } : {}), opis: 'Kolorowanka: ' + o.n });

export const WYMYSL = { n: 'Wymyśl swoją ✨', wymysl: 1 };
const GOTOWE = { n: 'Gotowe ✅', gotowe: 1 }, ZNOWU = { n: 'Jeszcze raz 🔁', inne: 1 }, KOGOS = { n: 'Dorysuj 🖍️', kogos: 1 };
const HURA = ['Hurra!', 'Ale super pomysł!', 'Juhu!', 'O rety, już mam!', 'Ta-dam!', 'Hihi, uwielbiam to!'], FARBY_MALE = ['Wybierz farbę i koloruj!', 'Teraz twoje kolory!', 'Bierz farbki i do dzieła!', 'Kolory wybierasz ty!'];
const zdanie = (s) => s[0].toLocaleUpperCase('pl') + s.slice(1), ziarno = (m) => 1 + Math.floor(m.los() * 900), wylicz = (l, i = 'albo') => (l.length > 1 ? `${l.slice(0, -1).join(', ')} ${i} ${l.at(-1)}` : l[0]);

/** Pokazuje wymyślony rysunek. wstep: co powiedzieć zamiast „Narysowałem …”, dalej: szczere dopowiedzenie. */
function narysuj(m, plan, { wstep, dalej = '' } = {}) {
  const o = wymyslony(naId(plan)), miejsce = plan.kto.length < 3 && !plan.jazda;
  return m.mow([m.zWorka('rysunek-hura', HURA), wstep || `Narysowałem ${o.b}.`, dalej, m.zWorka('rysunek-farby', FARBY_MALE)].filter(Boolean).join(' '), { zrodlo: 'koloruj', nastroj: 'radosc', gest: 'podskok', zadanie: true, ekran: malunek(o, m), czeka: { typ: 'rysuje', robi: 'koloruj', co: 'koloruj', id: o.id, wybor: [GOTOWE, ZNOWU, miejsce ? KOGOS : WYMYSL] } });
}
/** To samo życzenie, inna kompozycja. */
export function jeszczeRaz(m, c) { const p = zId(c.id); return narysuj(m, { ...p, ziarno: p.ziarno % 9000 + 1 }, { wstep: m.zWorka('rysunek-znowu', ['To samo, ale zupełnie inaczej!', 'Proszę, nowy obrazek!', 'Narysowałem jeszcze raz, po nowemu!']) }); }

// ------------------------------------------------------------------ czego nie umiem

const POMYSLY = ['kot', 'jednorozec', 'rakieta', 'dinozaur', 'pies', 'syrenka', 'smok', 'auto', 'motyl', 'robot', 'lew', 'ksiezniczka', 'pirat', 'zajaczek'], ZNACZKI = { kot: '🐱', jednorozec: '🦄', rakieta: '🚀', dinozaur: '🦕', pies: '🐶', syrenka: '🧜‍♀️', smok: '🐉', auto: '🚗', motyl: '🦋', robot: '🤖', lew: '🦁', ksiezniczka: '👸', pirat: '🏴‍☠️', zajaczek: '🐰' };
/** Szczerze mówi, że tego nie narysuje, i daje trzy rzeczy, które umie. */
function zamiast(m, tekst, w = null) {
  const l = [0, 1, 2].map(() => m.zWorka('rysunek-pomysly', POMYSLY)).filter((x, i, t) => t.indexOf(x) === i), wybor = l.map((id) => ({ n: `${zdanie(KTO[id][1])} ${ZNACZKI[id]}`, kto: id }));
  return m.mow(`${tekst} Umiem ${wylicz(l.map((id) => KTO[id][1]), 'i')}. Co wybierasz?`, { zrodlo: 'koloruj', nastroj: 'pogoda', gest: 'glowka', czeka: { typ: 'rysuje', robi: 'wymysl', krok: 'kto', co: 'koloruj', w: { kto: [], gdzie: w?.gdzie || null, luzem: [], jazda: false }, wybor } });
}
/** Nazwy, które wolno powtórzyć: tylko rzeczy z naszych obrazków, w dobrej odmianie. Cudzych słów nie powtarzamy. */
const NAZWANE = new Map([...OBRAZKI, ...WIECEJ_OBRAZKOW].flatMap(([n, , b]) => [[uprosc(n), n], [uprosc(b), n]]));
const nieUmiem = (l) => [...new Set(l.map((s) => NAZWANE.get(s) || [...NAZWANE].find(([k]) => k.length > 4 && k.slice(0, -1) === s.slice(0, k.length - 1) && s.length - k.length < 3)?.[1]).filter(Boolean))][0], trudny = (n) => `${zdanie(n)} to dla mnie jeszcze za trudny rysunek.`;
const dopowiedz = (w) => { if (w.bron) return 'Bez broni, za to z uśmiechem.'; if (w.niemile) return 'Jest wesoło, bo strasznych nie rysuję.'; if (w.nadmiar) return 'Więcej się nie zmieściło.'; if (!w.nieznane.length) return ''; const l = nieUmiem(w.nieznane); return l ? trudny(l) : w.rzeczy?.length ? 'Nie wszystko z tego umiem narysować.' : ''; };

/** Z przeczytanego życzenia robi rysunek albo mówi, dlaczego nie. */
function spelnij(m, w) {
  // Ciało dziecka to nie żart: spokojnie, bez rysunku i z furtką, gdyby ktoś je o to poprosił.
  if (w.bezUbrania) return m.mow('Ludzi rysuję zawsze w ubraniach, bo ciało pod ubraniem jest prywatne. Gdyby ktoś prosił cię o taki rysunek albo zdjęcie, od razu powiedz o tym dorosłemu, któremu ufasz.', { zrodlo: 'koloruj', nastroj: 'troska', gest: 'glowka' });
  if (w.straszne || (w.niemile && !w.kto.length)) return zamiast(m, 'Strasznych rzeczy nie rysuję, wolę wesołe.', w); if (w.brzydkie) return zamiast(m, 'Hihi, tego nie narysuję!', w);
  const jest = w.kto.length || w.gdzie || w.luzem.length; if (w.bron && !w.kto.length) return zamiast(m, 'Broni nie rysuję.', w);
  if (w.ja) return m.mow('Pewnie! Kogo mam narysować, dziewczynkę czy chłopca?', { zrodlo: 'koloruj', nastroj: 'radosc', gest: 'podskok', czeka: { typ: 'rysuje', robi: 'wymysl', krok: 'kto', co: 'koloruj', gotowy: 1, w: { ...w, ja: false }, wybor: [{ n: 'Dziewczynkę 👧', kto: 'dziewczynka' }, { n: 'Chłopca 👦', kto: 'chlopiec' }] } });
  if (!jest) { const l = nieUmiem(w.nieznane); return zamiast(m, l ? trudny(l) : 'Ojej, takiego obrazka jeszcze nie umiem narysować.', w); }
  const plan = zaplanuj(w, { wiek: m.wiek, ziarno: ziarno(m) }); return narysuj(m, plan, w.cudze ? { wstep: `Mam ${w.cudze}, po mojemu!`, dalej: dopowiedz(w) } : { dalej: dopowiedz(w) });
}

// ------------------------------------------------------------------ wymyślanie z obrazków

export const KAFELKI = {
  kto: 'pandziczek kot jednorozec dinozaur ksiezniczka auto pies rakieta zajaczek syrenka robot smok lew wrozka traktor pirat motyl krolewna-z-lodu superbohater slon mis malpka astronauta pociag zyrafa lis kon chlopiec dziewczynka rekin zaba woz-strazacki pingwin balwan sowa tort swinka delfin wiewiorka samolot rycerz koparka zolw tygrys owca krowa kaczka helikopter'.split(' '),
  gdzie: 'laka kosmos zamek plaza las chmury dno urodziny zima dzungla miasto pokoj farma morze noc'.split(' '), nasobie: 'korona okulary kapelusz peleryna kokarda balonik czapka urodzinowa helm szalik wianek kwiatek daszek'.split(' '),
};
const PYTANIA = { kto: ['Kogo rysujemy?', 'Kto ma być na obrazku?', 'Super, wymyślamy! Kogo narysować?'], kogos: ['Kto jeszcze ma być na obrazku?', 'Kogo dorysować?'], gdzie: ['A gdzie?', 'Gdzie to będzie?', 'I w jakim miejscu?'], nasobie: ['A co ma na sobie?', 'Co jeszcze dorysować?', 'Dodać coś fajnego?'] };
const kafelkow = (m) => (m.wiek <= 4 ? 6 : m.wiek <= 7 ? 9 : 12);
/** Jeden krok: pytanie i obrazki do dotknięcia. Można też powiedzieć albo napisać. */
function krok(m, k, w, strona = 0, wstep = '', plan = null) {
  const rodzaj = k === 'kogos' ? 'kto' : k, n = kafelkow(m), pula = KAFELKI[rodzaj].filter((x) => rodzaj !== 'nasobie' || pasuje(w.kto[0]?.id || 'pandziczek', x)).filter((x) => k !== 'kogos' || !w.kto.some((b) => b.id === x)), stron = Math.max(1, Math.floor(pula.length / n)), od = (strona % stron) * n, lista = pula.slice(od, od + n);
  const wybor = [{ n: 'Losuj 🎲', los: 1 }, ...(stron > 1 ? [{ n: 'Inne 🔁', inne: 1 }] : []), ...(k === 'nasobie' ? [{ n: 'Nic, gotowe ✅', nic: 1 }] : [])], pyt = m.zWorka('rysunek-pyt-' + k, PYTANIA[k]);
  return m.mow(`${wstep} ${pyt}`.trim(), { zrodlo: 'koloruj', nastroj: 'radosc', gest: 'glowka', zadanie: true, ekran: { typ: 'kolorowanka', id: `wybor~${rodzaj}~${lista.join('.')}`, wybierak: rodzaj, lista, opis: pyt }, czeka: { typ: 'rysuje', robi: 'wymysl', krok: k, co: 'koloruj', w, strona, wybor, ...(plan ? { plan } : {}) } });
}
const PUSTE = () => ({ kto: [], gdzie: null, luzem: [], jazda: false, nieznane: [] });
export const wymyslaj = (m, w = PUSTE()) => krok(m, 'kto', w);
/** Co dalej po wyborze: kolejny krok albo gotowy rysunek. */
function dalej(m, c, w, wstep) {
  if (c.gotowy || c.krok === 'kogos' || c.krok === 'nasobie') return c.krok === 'kogos' && c.plan ? narysuj(m, w) : spelnij(m, w);
  if (!w.kto.length) return krok(m, 'kto', w); if (!w.gdzie) return krok(m, 'gdzie', w, 0, wstep || zdanie(KTO[w.kto[0].id][0]) + ', super!'); return pasuje(w.kto[0].id, 'korona') && !w.kto.some((b) => b.na.length) ? krok(m, 'nasobie', w, 0, zdanie(GDZIE[w.gdzie][0]) + '!') : spelnij(m, w);
}
/** Dotknięty obrazek albo przycisk: „kto”, „gdzie” lub „nasobie”. */
function wybrane(m, c, rodzaj, id) {
  if (c.plan) { const p = { ...c.plan, kto: [...c.plan.kto, { id, na: [] }], ziarno: c.plan.ziarno + 1 }; return dalej(m, c, p); }
  const w = { ...PUSTE(), ...c.w, kto: c.w.kto.map((b) => ({ ...b, na: [...b.na] })) }; if (rodzaj === 'kto') w.kto = [{ id, na: w.luzem.splice(0) }, ...(c.gotowy ? w.kto : [])].slice(0, 3); else if (rodzaj === 'gdzie') w.gdzie = id; else w.kto[0] ? w.kto[0].na.push(id) : w.luzem.push(id); return dalej(m, c, w);
}
/** Dziecko jest w trakcie wymyślania i coś mówi albo dotyka przycisku. Null: to już inny temat. */
export function wymyslaWToku(m, c, tekst, tok, dotyk) {
  const rodzaj = c.krok === 'kogos' ? 'kto' : c.krok; if (dotyk?.kto) return wybrane(m, c, 'kto', dotyk.kto); if (dotyk?.nic) return spelnij(m, { ...PUSTE(), ...c.w }); if (dotyk?.inne) return krokDalej(m, c); if (dotyk?.los) return wybrane(m, c, rodzaj, los1(m, c, rodzaj)); if (dotyk) return null;
  const u = uprosc(tekst), krotko = tok.length <= 5; if (krotko && /\b(niespodzian\w*|obojetn\w*|cokolwiek|wszystko jedno|sam wybierz|ty wybierz|wybierz (ty|sam|cos)|nie wiem|losuj|wylosuj)\b/.test(u)) return wybrane(m, c, rodzaj, los1(m, c, rodzaj)); if (krotko && /\b(inn[aeyo]|cos innego|kolejne|nastepne)\b/.test(u)) return krokDalej(m, c);
  if (c.krok === 'nasobie' && krotko && (odmowa(tok) || /\b(nic|gotowe|juz|bez niczego|tak zostaw|starczy)\b/.test(u))) return spelnij(m, { ...PUSTE(), ...c.w });
  if (krotko && (odmowa(tok) || /\b(koniec|konczymy|wystarczy|dosc)\b/.test(u))) return m.mow('Dobrze, odkładamy kredki. Fajnie się z tobą wymyślało!', { zrodlo: 'koloruj', nastroj: 'radosc', gest: 'kiwnij' });
  if (tok.length > 16 || SMUTEK.test(u) || (O_CZYMS.test(u) && !ROZKAZ.test(u))) return null; const w = czytaj(tekst); if (w.straszne || w.brzydkie || (w.bron && !w.kto.length)) return spelnij(m, w);
  if (!w.kto.length && !w.gdzie && !w.luzem.length) return w.nieznane.length && tok.length <= 3 && nieUmiem(w.nieznane) ? spelnij(m, w) : null;
  if (c.plan) { let p = c.plan; const r = zmien(p, 'dodaj ' + tekst); return r?.plan ? narysuj(m, { ...r.plan, ziarno: p.ziarno + 1 }, { dalej: dopowiedz(w) }) : null; }
  const n = { ...w, kto: w.kto.length ? w.kto : c.w.kto.map((b) => ({ ...b, na: [...b.na] })), gdzie: w.gdzie || c.w.gdzie }; if (!w.kto.length && n.kto.length) n.kto[0].na.push(...n.luzem.splice(0)); if (w.kto.length && c.w.kto.length && c.krok !== 'kto') n.kto = [...c.w.kto, ...w.kto].slice(0, 3);
  return (w.kto.length && w.gdzie) || w.jazda || w.nieznane.length || w.kto.length > 1 ? spelnij(m, n) : dalej(m, c, n);
}
const krokDalej = (m, c) => krok(m, c.krok, { ...PUSTE(), ...c.w }, (c.strona || 0) + 1, '', c.plan);
const los1 = (m, c, rodzaj) => { const l = KAFELKI[rodzaj].filter((x) => (rodzaj !== 'nasobie' || pasuje(c.w.kto[0]?.id || 'pandziczek', x)) && !(c.plan || c.w).kto.some((b) => b.id === x)); return l[Math.floor(m.los() * l.length)]; };
/** Zdarzenie z ekranu: „kto:kot”, „gdzie:plaza”, „nasobie:korona”. Spóźnione zaczyna od tego jednego wyboru. */
export function dotknietyKafelek(m, rodzaj, id) { if (!KAFELKI[rodzaj]?.includes(id)) return undefined; const c = m.czeka?.typ === 'rysuje' && m.czeka.robi === 'wymysl' ? m.czeka : { krok: rodzaj, w: PUSTE() }; return wybrane(m, c, rodzaj, id); }
/** „Dodaj kogoś”: te same obrazki, ale rysunek zostaje i dochodzi do niego nowy bohater. */
export function dodajKogos(m, c) { const plan = zId(c.id); return krok(m, 'kogos', { ...PUSTE(), kto: plan.kto }, 0, '', plan); }

// ------------------------------------------------------------------ życzenie w zwykłej rozmowie

const KARTKA = /\b(?:kolorowan[a-z]*|malowan(?:ka|ke|ki|ek|ko))\b/, RYSUJ = /\b(?:narysuj|narysujesz|narysujcie|narysujmy|narysujemy|namaluj|namalujesz|namalujmy|namalujemy|rysuj|domaluj|dorysuj|(?:mozesz|umiesz|potrafisz|chce|chcialbym|chcialabym|sprobujesz)(?: mi| nam| ty| tez| teraz)*(?: \w+)? (?:narysowac|namalowac)|(?:zrob|zrobisz|zrobic|wygeneruj|wygenerujesz|stworz|wymysl|przygotuj|daj|chce|poprosze|poprosimy)(?: \w+){0,2} (?:obrazek|obrazka|rysunek|rysunku)|(?:obrazek|rysunek) do (?:po)?kolorowania|wymysl(?:my|imy|isz|cie)? (?:swoja|swoj|wlasna|wlasny)(?! (?:gr[eay]|bajk|histori|opowie|zagadk|piosenk|wierszyk|zabaw)))\b/, KOLORUJ = /\b(?:pokolorujmy|pokolorujemy|kolorujmy|kolorujemy|pomalujmy|pomalujemy|chce (?:po)?kolorowac|chce pomalowac)\b/;
const ROZKAZ = /\b(?:zrob|zrobisz|zrobmy|zrobimy|wygeneruj|generuj|wygenerujesz|wymysl|wymyslmy|wymyslisz|stworz|przygotuj|wydrukuj|daj|dasz|popros\w*|prosz\w*|chc\w*|wol\w*|dawaj|pokaz|masz|ochot\w*|nastepn\w*|moze|teraz|dodaj|doloz|dorysuj|domaluj|zaloz|ubierz|zmien|przenies|niech|narysuj\w*|namaluj\w*|rysuj)\b/;
const O_CZYMS = /\b(?:mam|mamy|mial\w*|lubi\w*|kocha\w*|boje|boi|widz\w*|bylo|byl|byla|byli|wczoraj|w szkole|w przedszkolu|pani|dostal\w*|dal|dala|(?:po|na|z)?(?:kolorowal|malowal|rysowal)\w*|skonczy\w*|jestem|gdzie|kto|ile|dlaczego|czemu|po co|kiedy|nie (?:chce|umiem|lubie|rysuj|maluj)|brat\w*|siostr\w*|babci\w*|dziad\w*)\b/;
const INNE = /\b(?:liter\w*|cyfr\w*|cyferk\w*|szlacz\w*|map\w*|flag\w*|godzin\w*|zegar\w*|figur\w*|kolko|kwadrat\w*|trojkat\w*|prostokat\w*|z liczb\w*|wykres\w*|dzialani\w*)\b/;
/** W prośbie o rysunek siedzi coś smutnego: „narysuj kotka, bo mi smutno”, „zrób kolorowankę, nikt mnie nie lubi”. Wtedy najpierw rozmowa, a rysunek może poczekać. Groźne zdania łapie wcześniej straznik.js. */
const SMUTEK = /\b(?:smutno|jestem (?:\w+ )?smutn\w*|smutek|przykro|plac(?:z|ze|zy|ze|za|zacy|zaca)|placz\w*|plakal\w*|nikt|nikogo|samotn\w*|boli|bola|boje sie|skacz\w* z|wyskak\w*|nie zyj\w*|umar\w*|zgin\w*|krzycz\w*|bije|bija|uderz\w*|nienawidz\w*|uciekam|uciec|(?:mam|tat|babc|dziad|brat|siostr)\w* (?:\w+ )?w niebie)\b/;
function najpierwRozmowa(m, u) {
  const reszta = u.replace(/^.*?\b(?:kolorowank\w*|narysuj\w*|namaluj\w*|rysuj)\b(?: (?:mi|mnie|nam|prosze|cos|jak))*(?: \w+){0,3}? (?:bo|gdy|kiedy|ktor\w*|jak|i|ze)\b/, '').replace(/^.*?\b(?:kolorowank\w*|narysuj\w*|namaluj\w*|rysuj)\b(?: (?:mi|jak|nam))?/, '').trim(), o = reszta && reszta !== u ? m.odpowiedz(reszta) : null; if (o && (o.powazne || /^(?:straznik|karta:|gadka:|opowiada:)/.test(o.zrodlo))) return o;
  return m.mow('Słyszę, że to coś smutnego. Rysunek poczeka, a ja słucham. Co się stało? Możesz też powiedzieć o tym komuś dorosłemu, kto jest blisko.', { zrodlo: 'smutek-rysunek', nastroj: 'troska', gest: 'kiwnij' });
}
/** Prośba o rysunek w zwykłej rozmowie. Null: to nie do nas (na przykład rzecz, do której mamy tylko obrazek). */
export function zyczenieRysunku(m, tekst, tok) {
  const u = tok.join(' '), kartka = KARTKA.test(u), rysuj = RYSUJ.test(u), koloruj = KOLORUJ.test(u); if (!(kartka || rysuj || koloruj) || tok.length > 24 || INNE.test(u) || /\bpomysl(?:y|u|ow)? na (?:rysun|obraz)/.test(u)) return null; if (SMUTEK.test(u)) return najpierwRozmowa(m, u);
  const rozkaz = ROZKAZ.test(u); if (odmowa(tok) || /\bnie (?:chce|rysuj|maluj|rob|umiem)\b/.test(u) || (O_CZYMS.test(u) && !/\b(?:narysuj|namaluj|zrob|wygeneruj|wymysl|stworz|chc\w*|popros\w*)\b/.test(u))) return null;
  const w = czytaj(tekst), pusto = !w.kto.length && !w.gdzie && !w.luzem.length && !w.straszne && !w.brzydkie && !w.bron && !w.ja;
  if (pusto && !w.nieznane.length) return (kartka && /\b(?:zrob\w*|wygeneruj\w*|generuj|wymysl\w*|stworz\w*|przygotuj|nowa|swoja|wlasna)\b/.test(u)) || rysuj ? wymyslaj(m) : null;      // „wygeneruj kolorowankę”: to czego chcesz?
  if (pusto) { if (koloruj || (kartka && !rozkaz && !/^(?:(?:a|no|to|i) )*kolorowank/.test(u))) return null; const p = rysuj && prosbaOObrazek(tekst); if (p?.zwierz) return wybrane(m, { krok: 'nasobie', w: PUSTE() }, 'kto', ['kot', 'lew', 'slon', 'lis', 'zajaczek', 'zyrafa', 'pies', 'mis'][Math.floor(m.los() * 8)]); if (p && (p.co.length || p.sam || p.ziemia || p.godzina || p.ciekawe)) return null; return spelnij(m, w); }
  if (koloruj && !rysuj && !kartka && w.kto.length <= 1 && !w.gdzie && !w.jazda && !w.kto[0]?.na.length && (KOLOROWANKI.some((x) => x.id === w.kto[0]?.id) || !w.kto.length)) return null;      // „pokolorujmy motyla”: taki jest gotowy
  if (kartka && !rozkaz && !rysuj && !koloruj && !/^(?:(?:a|no|to|i|nowa|ladna|fajna) )*kolorowank/.test(u)) return null; return spelnij(m, w);
}
/** Najpierw zmiany w wymyślonym rysunku, żeby „jeszcze raz” i „bez korony” nie poszły do innych rozmów. */
export function rysunekWToku(m, tekst, tok) { const c = m.czeka, u = uprosc(tekst); if (c?.robi !== 'koloruj' || SMUTEK.test(u) || !c.id.startsWith('moja~') || tok.length > 8) return null; return /^(?:(?:a|no|to|zrob|narysuj|i) )*(?:jeszcze raz|jeszcze jeden|od nowa|inaczej)(?: prosze)?$/.test(tok.join(' ')) ? jeszczeRaz(m, c) : ZMIANA.test(u) && !/\b(?:jest|sa|robi|idzie|ide|bede|bedzie|bedziemy|chodzmy|mozesz mi powiedziec)\b/.test(u) ? zmienRysunek(m, c, tekst, tok) : null; }
const ZMIANA = /\b(?:nie chce|dodaj\w*|doloz\w*|dorysuj\w*|domaluj\w*|zaloz\w*|ubierz\w*|bez|zabierz|zdejmij|usun|teraz|przenies|zmien|jeszcze|niech|zamiast)\b/;
/** Kolorowanka jest na ekranie, a dziecko mówi: „dodaj koronę”, „a teraz w kosmosie”, „narysuj pieska”. Null: to nie o rysunku. */
export function zmienRysunek(m, c, tekst, tok) {
  const u = uprosc(tekst); if (tok.length > 14 || SMUTEK.test(u) || /\b(?:nie(?! chce)|jest|robi|idzie|ide|bede)\b/.test(u) || (O_CZYMS.test(u) && !ROZKAZ.test(u)) || INNE.test(u)) return null;
  const zostaje = (t) => m.mow(t, { zrodlo: 'koloruj', nastroj: 'pogoda', gest: 'kiwnij', zadanie: true, ekran: malunek(jaki(c.id), m), czeka: c }), byl = zId(c.id), plan = byl || { kto: [{ id: KTO[c.id] ? c.id : 'pandziczek', na: [] }], gdzie: 'laka', ziarno: ziarno(m), wiek: m.wiek, jazda: false };
  if (!ZMIANA.test(u)) { const nowe = zyczenieRysunku(m, tekst, tok); if (nowe) return nowe; if (!byl) return null; }
  const r = zmien(plan, tekst), trudne = !r && /^(?:(?:a|no|to|i|teraz|jeszcze) )*(?:dodaj|dorysuj|domaluj|doloz)\b/.test(u) && nieUmiem(tok.filter((s) => s.length > 3)); if (trudne) return zostaje(trudny(trudne)); if (!r) return ZMIANA.test(u) ? zyczenieRysunku(m, tekst, tok) : null; if (r.zle) return spelnij(m, r.w);
  if (r.nieda) return zostaje(`Ojej, ${NA_SOBIE[r.nieda][3]} trudno tu założyć. Spróbuj czegoś innego!`); if (r.pelno) return zostaje('Na kartce jest już pełno! Więcej się nie zmieści.'); if (r.co === 'juz') return zostaje('To już jest na obrazku. Koloruj śmiało!');
  const p = r.plan, nowy = p.kto.flatMap((b, i) => b.na.filter((d) => !plan.kto[i]?.na.includes(d)))[0], co = p.jazda && !plan.jazda ? undefined : r.co === 'dodatek' ? `Proszę, jest ${NA_SOBIE[nowy]?.[1] || 'nowa ozdoba'}!`.replace('jest okulary', 'są okulary') : r.co === 'miejsce' ? `Teraz jesteśmy ${GDZIE[p.gdzie][0]}!` : r.co === 'bohater' ? `Dorysowałem ${KTO[p.kto.at(-1).id][1] === 'siebie' ? 'siebie' : KTO[p.kto.at(-1).id][1]}!` : 'Gotowe, już bez tego!';
  return narysuj(m, p, { wstep: co, dalej: dopowiedz(r.w) });
}
