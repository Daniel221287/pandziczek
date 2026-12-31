// Rysowanie palcem: pisanie po śladzie, kolorowanki i zabawa w kolory. Ekran pilnuje palca (slad.js, kolorowanka.js), a tu jest rozmowa i to, co jest ćwiczone.
// Nic nie jest „źle”: ślad prowadzi rękę, a kolorowanka przyjmuje każdy kolor. O mieszaniu farb mówią tylko pary ze sprawdzonej karty „kolory-mieszanie”.
import { odmowa, uprosc } from './tekst.js';
import { NAZWY_LITER } from '../tresci/zabawy.js';
import { DO_SLOW, SZLACZKI, ZNAKI } from '../tresci/pismo.js';
import { biernik, CYFRA, obrazekZnaku, poNapisaniu, PULE, rodzaj, TEMAT_ZNAKU, wielka } from './uklada-palcem.js';
import { FARBY, KOLOROWANKI } from '../tresci/kolorowanki.js';
import { dodajKogos, dotknietyKafelek, jaki, jeszczeRaz, malunek, WYMYSL, wymyslaj, wymyslaWToku, zmienRysunek } from './wymysl-rysunek.js';

const JAK = 'Połóż paluszek na zielonej kropce i jedź po śladzie.', JAK_DUZE = 'Zacznij od zielonej kropki i jedź palcem po śladzie.', l = (s) => s.split(' ');

/** Jedno pisanie. co: skąd przyszło („slad” albo temat z programu), od tego zależy, co będzie dalej. */
export function slad(m, znak, co = 'slad', przed = '') {
  const s = SZLACZKI[znak], pierwszy = !m.pisane, trudno = m.grupa === 'duze' ? JAK_DUZE : JAK; m.pisane = (m.pisane || 0) + 1;
  const t = s ? `${s[2]}${pierwszy ? ' Zacznij od zielonej kropki!' : ''}` : `${m.zWorka('slad-start', ['Piszemy', 'Teraz', 'Napiszmy razem'])} ${biernik(znak)}. ${pierwszy || znak.length > 1 ? trudno : m.zWorka('slad-kropka', ['Zacznij od zielonej kropki.', 'Zielona kropka pokazuje, gdzie zacząć.', 'Powolutku, od zielonej kropki.'])}`;
  return m.mow(przed + t, { zrodlo: co === 'slad' ? 'slad' : co, nastroj: 'radosc', gest: 'pokaz', zadanie: true, ekran: { typ: 'slad', znak, szeroko: m.wiek <= 5, pomoc: m.grupa !== 'duze', opis: 'Pisanie palcem po śladzie: ' + (s ? s[1] : znak) }, czeka: { typ: 'rysuje', robi: 'slad', co, znak, wybor: [{ n: 'Pokaż mi 👀', pokaz: 1 }, { n: s ? 'Inny szlaczek 🔁' : CYFRA.test(znak) ? 'Inna cyfra 🔁' : znak.length > 1 ? 'Inne słowo 🔁' : 'Inna literka 🔁', inne: 1 }] } });
}
/** Co teraz pisać w swobodnej zabawie: według poziomu dziecka, na zmianę litery, cyfry i szlaczki. */
function doPisania(m) {
  const p = m.poziom('literki'), k = (m.kolejPisania = (m.kolejPisania ?? -1) + 1) % 4, z = (t, st) => m.zWorka(`slad-${t}-${st}`, PULE[t][st]);
  if (p <= 3) return z(k % 2 ? 'p-pisze' : 'p-szlaczki', 0); if (p <= 5) return k === 3 ? z('p-szlaczki', p === 4 ? 1 : 2) : z('p-pisze', k === 1 && p === 5 ? 1 : p - 4); if (p === 6) return k === 3 ? z('p-szlaczki', 2) : z('p-pisze', k === 0 ? 1 : 2);
  return p >= 9 ? m.zWorka('slad-slowa', DO_SLOW.map((x) => x[0])) : z('m-pisze', p === 7 ? k % 2 : 1 + (k % 2));
}
/** „Inna literka”: ten sam rodzaj znaku co przed chwilą. */
function inny(m, c) { const t = TEMAT_ZNAKU(c.znak), pula = PULE[t].flat().filter((z) => z !== c.znak && rodzaj(z) === rodzaj(c.znak)); return slad(m, m.zWorka(`slad-inny-${t}-${rodzaj(c.znak)}`, [...new Set(pula)]), c.co); }

function napisane(m, c, zjazdy) {
  const z = c.znak, s = SZLACZKI[z]; m.skonczone({ co: 'temat:' + TEMAT_ZNAKU(z), proby: zjazdy > 3 ? 1 : 0 }, true);
  const t = s ? m.zWorka('slad-po', ['Taki szlaczek ćwiczy rękę do pisania liter.', 'Paluszek jechał jak po szynach!', 'Od takich kresek zaczyna się pisanie.']) : poNapisaniu(z, m.grupa === 'male');
  return m.mow(`${m.pochwala()} ${t}`.trim(), { zrodlo: c.co, nastroj: 'duma', gest: 'brawo', dobrze: true, obrazek: obrazekZnaku(z), ekran: { typ: 'slad', znak: z, szeroko: m.wiek <= 5, gotowe: 1, opis: 'Napisane: ' + (s ? s[1] : z) }, ...m.jeszcze(c.co) });
}

// ------------------------------------------------------------------ kolorowanka

const doMalowania = (m) => { const mies = m.teraz().getMonth(), zima = mies === 11 || mies < 2; return KOLOROWANKI.filter((x) => (m.wiek >= 9 ? x.od >= 5 || x.id === 'pandziczek' : x.od <= Math.max(3, m.wiek)) && (!x.zima || zima)); };
function koloruj(m, id) {
  const wybrana = KOLOROWANKI.some((x) => x.id === id) ? id : m.zWorka('kolorowanki', doMalowania(m).map((x) => x.id)), o = KOLOROWANKI.find((x) => x.id === wybrana);
  return m.mow(m.grupa === 'duze' ? `Mam dla ciebie ${o.b} do pokolorowania. Wybierz farbę i dotykaj pól.` : `Pokolorujmy ${o.b}! Wybierz farbę i dotknij obrazka.`, { zrodlo: 'koloruj', nastroj: 'radosc', gest: 'pokaz', zadanie: true, ekran: malunek(o, m), czeka: { typ: 'rysuje', robi: 'koloruj', co: 'koloruj', id: o.id, wybor: [{ n: 'Gotowe ✅', gotowe: 1 }, { n: 'Inny obrazek 🔁', inne: 1 }, WYMYSL] } });
}
/** Małe dziecko bierze farbę i słyszy, jak się nazywa ten kolor. Ekran pyta o każdą farbę raz na obrazek. */
function barwa(m, c, id) { const f = FARBY[id] || FARBY.czerwony, o = c && jaki(c.id); return m.mow(`${wielka(f[1])}, ${f[2]}!`, { zrodlo: 'koloruj', nastroj: 'radosc', gest: 'kiwnij', ...(o ? { zadanie: true, ekran: malunek(o, m), czeka: c } : {}) }); }
function pomalowane(m, c) {
  const o = jaki(c.id);
  // Farby zostają na urządzeniu. Rozmowa nie wie, ile pól dziecko pomalowało.
  return m.mow('Odkładamy farby. Dziękuję za wspólną chwilę!', { zrodlo: 'koloruj', nastroj: 'pogoda', gest: 'kiwnij', ekran: malunek(o, m), ...m.jeszcze('koloruj') });
}

// ------------------------------------------------------------------ zabawa w kolory

const MIESZANKI = [['zolty', 'niebieski', 'zielony'], ['czerwony', 'zolty', 'pomaranczowy'], ['czerwony', 'niebieski', 'fioletowy']], WZ = { czerwony: 'czerwon', pomaranczowy: 'pomarancz', zolty: 'zolt', zielony: 'zielon', niebieski: 'niebiesk', fioletowy: 'fiolet', rozowy: 'rozow', brazowy: 'brazow', czarny: 'czarn', bialy: 'bial' };
const farbe = (id) => FARBY[id][1].replace(/y$/, 'ą').replace('niebieski', 'niebieską');
function kolory(m) {
  if (m.wiek <= 5) {
    const naj = m.wiek <= 3 ? 3 : 4, cel = m.zWorka('kolory-male', ['czerwony', 'zolty', 'niebieski', 'zielony', 'rozowy', 'pomaranczowy', 'fioletowy', 'brazowy']), bliskie = { czerwony: ['rozowy', 'pomaranczowy'], rozowy: ['czerwony', 'fioletowy'], pomaranczowy: ['czerwony', 'zolty', 'brazowy'], fioletowy: ['niebieski', 'rozowy'], brazowy: ['pomaranczowy', 'czerwony'] }[cel] || [];
    const inne = m.mieszaj(['czerwony', 'zolty', 'niebieski', 'zielony', 'rozowy', 'pomaranczowy', 'fioletowy'].filter((x) => x !== cel && !bliskie.includes(x))).slice(0, naj - 1), lista = m.mieszaj([cel, ...inne]);
    return m.mow(`Znajdź ${FARBY[cel][1]} balonik i dotknij go!`, { zrodlo: 'kolory', nastroj: 'radosc', gest: 'glowka', zadanie: true, ekran: { typ: 'balony', lista, opis: 'Kolorowe baloniki' }, czeka: { typ: 'rysuje', robi: 'balon', co: 'kolory', cel, lista, proby: 0 } });
  }
  // Te same trzy receptury z karty „kolory-mieszanie”. Po pełnym obrocie
  // po jednym pytaniu o każdy składnik i wynik każdej receptury.
  const [a, b, w] = m.zWorka('kolory-farby', MIESZANKI);
  const cel = m.zWorka('brak-' + w, [w, a, b]);
  const [motyw, rzecz] = m.zWorka('co-malujemy', [['auto', 'auto'], ['latawiec', 'latawiec'], ['lodka', 'żaglówka']]);
  const nazwa = id => wielka(FARBY[id][1]);
  const pula = cel === w ? ['zielony', 'pomaranczowy', 'fioletowy'] : ['zolty', 'niebieski', 'czerwony'];
  const skladnik = cel === a ? b : a;
  const pytanie = cel === w ? 'Jaki kolor dostanie ' + rzecz + '?'
    : 'Mam farbę ' + farbe(skladnik) + '. Którą dodać, żeby uzyskać ' + FARBY[w][1] + '?';
  const ekran = { typ: 'farby', a, b, motyw };
  return m.pyta('kolory', pytanie, m.mieszaj(pula).map(nazwa), nazwa(cel), {
    ekran: { ...ekran, zamowienie: cel === w ? null : w, brak: cel === w ? 'wynik' : cel === a ? 'lewa' : 'prawa', opis: 'Mieszanie farb' },
    ekranPo: { ...ekran, w, opis: 'Gotowy rysunek' },
    wz: Object.fromEntries(pula.map(x => [nazwa(x), [WZ[x]]])),
    po: nazwa(a) + ' i ' + FARBY[b][1] + ' dają ' + FARBY[w][1] + '.',
    podpowiedz: 'Szukamy koloru ' + FARBY[cel][2] + '.',
  });
}
function balon(m, c, id) {
  const e = { typ: 'balony', lista: c.lista, opis: 'Kolorowe baloniki' }, f = FARBY[c.cel]; if (!FARBY[id]) return kolory(m);
  if (id === c.cel) { m.skonczone({ co: 'kolory', proby: c.proby }, true); return m.mow(`${m.pochwala()} ${wielka(f[1])}, ${f[2]}!`, { zrodlo: 'kolory', nastroj: 'duma', gest: 'brawo', dobrze: true, ekran: { ...e, jest: c.cel }, ...m.jeszcze('kolory') }); }
  if (c.proby >= 1) return m.mow(`To jest ${FARBY[id][1]}. Zobacz, ${f[1]} balonik jest tutaj!`, { zrodlo: 'kolory', nastroj: 'pogoda', gest: 'pokaz', dobrze: false, ekran: { ...e, jest: c.cel }, ...m.jeszcze('kolory') });
  return m.mow(`To jest ${FARBY[id][1]}, ${FARBY[id][2]}. A gdzie jest ${f[1]}?`, { zrodlo: 'kolory', nastroj: 'pogoda', gest: 'glowka', zadanie: true, dobrze: false, ekran: e, czeka: { ...c, proby: c.proby + 1 } });
}

// ------------------------------------------------------------------ wejścia z ekranu i z rozmowy

/** Nazwa zabawy albo zdarzenie z ekranu. undefined: to nie nasze. */
export function rysowanie(m, co) {
  if (co === 'slad') return slad(m, doPisania(m)); if (co === 'koloruj') return koloruj(m); if (co === 'kolory') return kolory(m); if (co === 'wymysl') return wymyslaj(m);
  const [a, b, d] = co.split(':'), c = m.czeka?.typ === 'rysuje' ? m.czeka : null; if (!b) return undefined;
  if (a === 'slad' && (SZLACZKI[b] || [...b].every((z) => ZNAKI[z]))) return slad(m, b); if (a === 'koloruj') return koloruj(m, b); if (a === 'wymysl') return dotknietyKafelek(m, b, d);
  if (a === 'gotowe') return c?.robi === 'slad' ? napisane(m, c, Math.min(99, +d || 0)) : m.mow(m.pochwala(), { zrodlo: 'slad', nastroj: 'duma', gest: 'brawo', ...m.jeszcze('slad') });      // spóźniona wiadomość z ekranu: rozmowa poszła już dalej
  if (a === 'barwa') return barwa(m, c?.robi === 'koloruj' ? c : null, b); if (a === 'balon') return c?.robi === 'balon' ? balon(m, c, b) : kolory(m); return undefined;
}
const ILE = { zero: 0, jeden: 1, jedynk: 1, dwa: 2, dwojk: 2, trzy: 3, trojk: 3, cztery: 4, czwork: 4, piec: 5, piatk: 5, szesc: 6, szostk: 6, siedem: 7, siodemk: 7, osiem: 8, osemk: 8, dziewiec: 9, dziewiatk: 9, dziesiec: 10, dziesiatk: 10 };
/** „literę K”, „cyfrę pięć”, „ósemkę”: który znak dziecko chce pisać. */
function ktoryZnak(m, tekst, tok) {
  const t = tekst.normalize('NFC'), g = /\b(?:liter\p{L}*)\s+([\p{L}]{1,4})(?![\p{L}])/iu.exec(t)?.[1]; if (g) { const L = g.length === 1 ? g.toLocaleUpperCase('pl') : Object.keys(NAZWY_LITER).find((x) => uprosc(NAZWY_LITER[x]) === uprosc(g)); if (L && ZNAKI[L]) return m.poziom('literki') >= 7 && !/\b(wielk|duz)/.test(uprosc(t)) || /\bmal[aą]/iu.test(t) ? L.toLocaleLowerCase('pl') : L; }
  const c = /\b(\d|10)\b/.exec(t)?.[1]; if (c) return c; for (const s of tok) for (const [w, n] of Object.entries(ILE)) if (s === w || (w.length > 4 && w.endsWith('k') && s.startsWith(w))) return String(n); return null;
}
const PISAC = /\b(pisac|popisac|napisac|piszemy|popiszmy|popiszemy|pisanie|pisania|pisze sie|sie pisze|napiszmy|rysujemy|rysowac|cwiczyc|naucz|nauczysz|pocwicz\w*|pokaz)\b/, ZNAKOW = /\b(liter\w*|cyfr\w*|cyferk\w*|szlacz\w*|po sladzie|numerk\w*|(jedyn|dwoj|troj|czwor|piat|szost|siodem|osem|dziewiat)k[ie])\b/, REGULA = /^(a |ale )?(co|kiedy|jakie|ktore|czemu|dlaczego) .*(wielk|mal|duz)\w* liter/;      // „Co piszemy wielką literą?” to pytanie o ortografię
const MALOWAC = /\b(kolorowank\w*|(po)?kolorowac|pokolorujmy|pokolorujemy|kolorujemy|kolorujmy|pomalujmy|pomalujemy|malujemy)\b/, KOLORY = /\b(nauk\w*|uczy\w*|poucz\w*|naucz\w*|pocwicz\w*|pobaw\w*|zabaw\w*|gra\w*) (sie |mnie |ze mna |w |w nauke )*kolor(y|ow|ami|ach)\b/, OPOWIADA = /\b(lubi\w*|umiem|umie|bylo|byl\w*|wczoraj|w szkole|w przedszkolu|pani|dostal\w*|pokolorowal\w*|mam|skonczy\w*|nie (chce|umiem|lubie)|dlaczego|czemu|po co|kiedy|kto)\b/;
export function prosbaORysowanie(m, tekst, u, tok) {
  if (tok.length > 10 || OPOWIADA.test(u) || odmowa(tok)) return null;
  if (MALOWAC.test(u)) { const o = KOLOROWANKI.find((x) => tok.some((s) => s.length > 3 && uprosc(x.n).split(' ').some((n) => n.length > 3 && s.slice(0, 4) === n.slice(0, 4)))); return koloruj(m, o?.id); }
  if (KOLORY.test(u)) return kolory(m);
  if (PISAC.test(u) && ZNAKOW.test(u) && !REGULA.test(u)) { const z = ktoryZnak(m, tekst, tok); if (z) return slad(m, z); if (/\bszlacz/.test(u)) return slad(m, m.zWorka('slad-szlaczki', Object.keys(SZLACZKI))); if (/\b(cyfr|cyferk|numerk)/.test(u)) return slad(m, m.zWorka('slad-cyfry', l('1 2 3 4 5 6 7 8 9 0'))); return /\b(pisac|popisac|piszemy|popiszmy|popiszemy|napiszmy|pisanie|pisania|po sladzie)\b/.test(u) ? slad(m, doPisania(m)) : null; }
  return null;
}
/** Dziecko rysuje, a w tym czasie coś mówi albo dotyka przycisku. Null: to już inny temat. */
export function rysujeWToku(m, c, tekst, tok, dotyk) {
  const u = uprosc(tekst), krotko = tok.length <= 5, nie = !dotyk && krotko && c.robi !== 'wymysl' && (odmowa(tok) || /\b(koniec|konczymy|wystarczy|stop|dosc)\b/.test(u));
  if (c.robi === 'balon') {
    const k = !dotyk && Object.keys(WZ).find((x) => tok.some((s) => s.startsWith(WZ[x]))); if (k && c.lista.includes(k)) return balon(m, c, k);
    if (nie) return m.mow('Dobrze, baloniki odlatują. Fajnie się z tobą bawiło!', { zrodlo: 'kolory', nastroj: 'radosc', gest: 'kiwnij' });
    return !dotyk && krotko && /\b(gdzie|jak|jaki|ktory|nie wiem|nie umiem|trudne|pomoz|co (mam )?(teraz )?(mam )?(robic|zrobic))\b/.test(u) && !/\bjak sie (masz|nazywasz|czujesz)\b/.test(u) ? m.mow(`Szukamy balonika: ${FARBY[c.cel][1]}, ${FARBY[c.cel][2]}. Dotknij go!`, { zrodlo: 'kolory', nastroj: 'pogoda', gest: 'pokaz', zadanie: true, ekran: { typ: 'balony', lista: c.lista, opis: 'Kolorowe baloniki' }, czeka: c }) : null;
  }
  if (c.robi === 'wymysl') return wymyslaWToku(m, c, tekst, tok, dotyk);
  if (nie) return c.robi === 'koloruj' ? (/\bnie\b/.test(u) ? m.mow('Dobrze, odkładamy farbki. Fajnie się z tobą malowało!', { zrodlo: 'koloruj', nastroj: 'radosc', gest: 'kiwnij' }) : pomalowane(m, c)) : m.mow('Dobrze, odkładamy pisanie. Fajnie się z tobą rysowało!', { zrodlo: c.co, nastroj: 'radosc', gest: 'kiwnij' });
  if (dotyk?.inne || (krotko && /\b(inn[aeyo]|nastepn\w*|kolejn\w*|cos innego)\b/.test(u))) return c.robi === 'koloruj' ? (c.id.startsWith('moja~') ? jeszczeRaz(m, c) : koloruj(m)) : inny(m, c);
  if (c.robi === 'koloruj' && dotyk?.wymysl) return wymyslaj(m); if (c.robi === 'koloruj' && dotyk?.kogos) return dodajKogos(m, c);
  if (c.robi === 'koloruj' && !dotyk && krotko && /\b(jak (to|sie|mam)|nie umiem|nie wiem|nie potrafie|trudne|pomoz|pomocy|co (mam )?(teraz )?(mam )?(robic|zrobic))\b/.test(u)) return m.mow('To proste! Dotknij farbki, a potem miejsca na obrazku. Nie da się tu pomylić!', { zrodlo: 'koloruj', nastroj: 'pogoda', gest: 'pokaz', zadanie: true, ekran: malunek(jaki(c.id), m), czeka: c });
  if (c.robi === 'koloruj') { if (dotyk?.gotowe || (krotko && /\b(gotowe|juz|skonczone|zrobione|patrz|zobacz)\b/.test(u))) return pomalowane(m, c); if (dotyk) return null; return c.id.startsWith('moja~') && krotko && /\b(jeszcze raz|od nowa|inaczej)\b/.test(u) ? jeszczeRaz(m, c) : zmienRysunek(m, c, tekst, tok); }
  if (!dotyk && krotko && /^((no|i|o|patrz|zobacz|pandziczku) )*(juz|gotowe|skonczone|skonczyl(em|am)|zrobione|zrobil(em|am)|napisal(em|am)|narysowal(em|am)|mam)( (juz|gotowe|to|patrz|zobacz|pandziczku))*$/.test(u)) return napisane(m, c, 0);
  if (dotyk?.pokaz || (krotko && /\b(pokaz|jak( to| sie| mam| pisac| napisac| narysowac| trzeba|$)|co (mam )?(teraz )?(mam )?(robic|zrobic)|nie wiem|nie umiem|nie potrafie|trudne|trudna|trudny|pomoz|pomocy)\b/.test(u) && !/\bjak sie (masz|nazywasz|czujesz|bawisz)\b/.test(u))) return m.mow(m.zWorka('slad-patrz', ['Patrz, jak jedzie moja łapka. Potem twoja kolej!', 'Najpierw ja, a potem ty. Patrz na łapkę!']), { zrodlo: c.co, nastroj: 'pogoda', gest: 'pokaz', zadanie: true, ekran: { typ: 'slad', znak: c.znak, szeroko: m.wiek <= 5, pomoc: true, opis: 'Pandziczek pokazuje, jak pisać' }, czeka: c });
  const z = !dotyk && ZNAKOW.test(u) && ktoryZnak(m, tekst, tok); return z ? slad(m, z, c.co) : null;
}
