// Kalendarzyk: rozumie „zapisz, że mama ma urodziny piętnastego marca”, „co mam jutro?” i „kiedy jest klasówka?”.
// Wszystko liczy zwykły kod, więc daty się zgadzają i nic nie trafia do modelu AI.
import { uprosc, slownie, liczbyW } from './tekst.js';

/** Kiedy Pandziczek sam zakłada czapkę Mikołaja: cały grudzień i do Trzech Króli. */
export const swieta = (d = new Date()) => d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6);
export const MIES_DOP = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
export const MIES_MIA = ['styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec', 'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień'];
const MIES_MSC = ['styczniu', 'lutym', 'marcu', 'kwietniu', 'maju', 'czerwcu', 'lipcu', 'sierpniu', 'wrześniu', 'październiku', 'listopadzie', 'grudniu'];
export const MIES_SKROT = ['STY', 'LUT', 'MAR', 'KWI', 'MAJ', 'CZE', 'LIP', 'SIE', 'WRZ', 'PAŹ', 'LIS', 'GRU'];
export const DNI_MIA = ['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'], DNI_BIE = ['w niedzielę', 'w poniedziałek', 'we wtorek', 'w środę', 'w czwartek', 'w piątek', 'w sobotę'], DNI_CO = ['co niedzielę', 'co poniedziałek', 'co wtorek', 'co środę', 'co czwartek', 'co piątek', 'co sobotę'];
const DNI_SKROT = ['NIE', 'PON', 'WTO', 'ŚRO', 'CZW', 'PIĄ', 'SOB'], DLUG = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const RDZEN_PORZ = ['', 'pierwsz', 'drug', 'trzec', 'czwart', 'piat', 'szost', 'siodm', 'osm', 'dziewiat', 'dziesiat', 'jedenast', 'dwunast', 'trzynast', 'czternast', 'pietnast', 'szesnast', 'siedemnast', 'osiemnast', 'dziewietnast'];
const PORZ = ['', 'pierwsz', 'drugi', 'trzeci', 'czwart', 'piąt', 'szóst', 'siódm', 'ósm', 'dziewiąt', 'dziesiąt', 'jedenast', 'dwunast', 'trzynast', 'czternast', 'piętnast', 'szesnast', 'siedemnast', 'osiemnast', 'dziewiętnast'];
const porz = (n, k) => (n < 20 ? PORZ[n] + k : (n < 30 ? 'dwudziest' : 'trzydziest') + k + (n % 10 ? ' ' + PORZ[n % 10] + k : ''));
const DZIEN = {}, MIESIAC = {};
[['niedziela', 'niedziele', 'niedzieli'], ['poniedzialek', 'poniedzialki', 'poniedzialku'], ['wtorek', 'wtorki', 'wtorku'], ['sroda', 'srode', 'srody'], ['czwartek', 'czwartki', 'czwartku'], ['piatek', 'piatki', 'piatku'], ['sobota', 'sobote', 'soboty']].forEach((l, i) => l.forEach((s) => { DZIEN[s] = i; }));
[MIES_DOP, MIES_MIA, MIES_MSC].forEach((l, j) => l.forEach((s, i) => { MIESIAC[uprosc(s)] = { m: i, msc: j === 2 }; }));
const MNOGIE = /^(poniedzialki|wtorki|srody|czwartki|piatki|soboty)$/;
const STALE = [['wigilie|wigilia|wigilii', 11, 24, 'Wigilia'], ['sylwestra|sylwester', 11, 31, 'sylwester'], ['mikolajki', 11, 6, 'mikołajki'], ['walentynki', 1, 14, 'walentynki'], ['nowy rok', 0, 1, 'Nowy Rok'], ['trzech kroli', 0, 6, 'Trzech Króli'], ['boze narodzenie', 11, 25, 'Boże Narodzenie'],
  ['dzien mamy|dzien matki', 4, 26, 'Dzień Mamy'], ['dzien taty|dzien ojca', 5, 23, 'Dzień Taty'], ['dzien babci', 0, 21, 'Dzień Babci'], ['dzien dziadka', 0, 22, 'Dzień Dziadka'], ['dzien dziecka', 5, 1, 'Dzień Dziecka']].flatMap(([w, ...x]) => w.split('|').map((y) => [y.split(' '), ...x]));

const bezCzasu = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()), plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const roznica = (a, b) => Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 864e5);
const zDaty = (d) => ({ rodzaj: 'dzien', r: d.getFullYear(), m: d.getMonth(), d: d.getDate() });
const tokeny = (t) => String(t ?? '').normalize('NFC').split(/\s+/).map((x) => x.replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu, '')).filter(Boolean).map((o) => ({ o, u: uprosc(o).replace(/^azeby$/, 'zeby') }));

// ------------------------------------------------------------------ daty i godziny

/** Liczebnik porządkowy albo „15”, „15-go”: zwraca { n, ile } (ile słów zajął). */
function porzadkowy(tok, i) {
  const u = tok[i]?.u || ''; let m;
  if ((m = /^(\d{1,2})(-?e?go)?$/.exec(u))) return { n: +m[1], ile: 1, cyfra: !m[2] };
  const k = /^(.+?)(iego|ego|iej|ej|iemu|emu|y|i|a|ia)$/.exec(u); if (!k) return null; const dz = k[1] === 'dwudziest' ? 20 : k[1] === 'trzydziest' ? 30 : 0;
  if (dz) { const j = porzadkowy(tok, i + 1); return j && !j.cyfra && j.n > 0 && j.n < 10 && j.ile === 1 ? { n: dz + j.n, ile: 2 } : { n: dz, ile: 1 }; }
  const n = RDZEN_PORZ.indexOf(k[1]); return n > 0 ? { n, ile: 1 } : null;
}
const obslugiwanyRok = (r) => Number.isInteger(r) && r > 2000 && r < 2200;
const poprawny = (m, d, r = null) => m >= 0 && m < 12 && d >= 1 && d <= DLUG[m]
  && (r === null || new Date(r, m, d).getMonth() === m);
function najblizsza(m, d, teraz) { const r = teraz.getFullYear(); for (let i = 0; i < 9; i++) { const x = new Date(r + i, m, d); if (x.getMonth() === m && x >= bezCzasu(teraz)) return x; } return null; }

/** Pierwsza data w zdaniu: { kiedy, od, do } albo { miesiac, od, do }, gdy trzeba dopytać o dzień. Niepoprawna pełna data ma kiedy: null. */
export function znajdzDate(tok, teraz) {
  const przed = (i) => { let j = i; while (j > 0 && /^(w|we|na|dnia|dniu|od|do|ten|ta|te|tego|przyszl[yaeąę]|nastepn[yaeąę]|najblizsz[yaeąę]|kazd[yaeąę]|co|juz|dopiero)$/.test(tok[j - 1].u)) j--; return j; };
  const maPrzed = (i, re) => tok.slice(Math.max(0, i - 3), i).some((x) => re.test(x.u)); let miesiac = null;
  for (let i = 0; i < tok.length; i++) {
    const u = tok[i].u, wynik = (kiedy, ile = 1) => ({ kiedy, od: przed(i), do: i + ile }); let m;
    if (/^dzis(iaj)?$/.test(u)) return wynik(zDaty(teraz)); if (u === 'jutro') return wynik(zDaty(plus(teraz, 1))); if (u === 'pojutrze') return wynik(zDaty(plus(teraz, 2)));
    if (u === 'za') {
      const l = liczbyW(tok.slice(i + 1, i + 4).map((x) => x.u))[0], ile = l && l.od === 0 ? l.wart : 1, j = i + 1 + (l && l.od === 0 ? l.do : 0), co = tok[j]?.u || '';
      if (Number.isInteger(ile) && ile < 400) { if (/^dni$|^dzien$/.test(co)) return wynik(zDaty(plus(teraz, ile)), j + 1 - i); if (/^miesi[ae]c/.test(co)) return wynik(zDaty(new Date(teraz.getFullYear(), teraz.getMonth() + ile, Math.min(teraz.getDate(), new Date(teraz.getFullYear(), teraz.getMonth() + ile + 1, 0).getDate()))), j + 1 - i);
        if (/^tydzien$|^tygodni/.test(co)) { const dt = /^we?$/.test(tok[j + 1]?.u || '') ? DZIEN[tok[j + 2]?.u] : undefined; return dt === undefined ? wynik(zDaty(plus(teraz, 7 * ile)), j + 1 - i) : wynik(zDaty(plus(teraz, ((dt - teraz.getDay() + 7) % 7 || 7) + 7 * ile)), j + 3 - i); } }
    }
    // Nie zgaduj miesiąca po „trzydziestego lutego”. Date sam przesuwa 29.02 na marzec w zwykłym roku.
    const data = (mies, dzien, rok, ile) => {
      if (rok !== null && !obslugiwanyRok(rok)) return null;
      if (poprawny(mies, dzien, rok)) return wynik(zDaty(rok === null ? najblizsza(mies, dzien, teraz) : new Date(rok, mies, dzien)), ile);
      if (rok === null && mies >= 0 && mies < 12) return { miesiac: mies, od: przed(i), do: i + ile };
      return wynik(null, ile);
    };
    if ((m = /^(\d{1,2})[./-](\d{1,2})(?:[./-](\d{2}|\d{4}))?$/.exec(u)) && !/^(o|godzin\w*)$/.test(tok[i - 1]?.u || '')) {
      return data(+m[2] - 1, +m[1], m[3] ? +m[3] + (m[3].length === 2 ? 2000 : 0) : null, 1);
    }
    const p = porzadkowy(tok, i), po = p && MIESIAC[tok[i + p.ile]?.u];
    if (p && po) {
      let ile = p.ile + 1;
      const r = /^\d{4}$/.test(tok[i + ile]?.u || '') ? +tok[i + ile].u : null;
      if (r !== null) ile += /^(roku|rok|r)$/.test(tok[i + ile + 1]?.u || '') ? 2 : 1;
      return data(po.m, p.n, r, ile);
    }
    for (const [slowa, mm, dd, swieto] of STALE) if (slowa.every((s, k) => tok[i + k]?.u === s)) return { ...wynik(zDaty(najblizsza(mm, dd, teraz)), slowa.length), swieto };
    if (u in DZIEN && !/^(o|po|przed)$/.test(tok[i - 1]?.u || '')) {
      if (tok[i - 1]?.u === 'co' || maPrzed(i, /^kazd/) || MNOGIE.test(u)) return wynik({ rodzaj: 'tydzien', dt: DZIEN[u] });
      let n = (DZIEN[u] - teraz.getDay() + 7) % 7 || 7; const doNiedzieli = (7 - teraz.getDay()) % 7; if (maPrzed(i, /^(przyszl|nastepn)/) && n <= doNiedzieli) n += 7; return wynik(zDaty(plus(teraz, n)));
    }
    if (p && !p.cyfra && !/^(o|godzin\w*)$/.test(tok[i - 1]?.u || '') && /ego$|go$/.test(u) && p.n <= 31) { const dzis = teraz.getDate(); for (let k = 0; k < 3; k++) { const d = new Date(teraz.getFullYear(), teraz.getMonth() + (p.n >= dzis ? 0 : 1) + k, p.n); if (d.getDate() === p.n) return wynik(zDaty(d), p.ile); } }
    if (/^weekend$/.test(u)) return wynik(zDaty(plus(teraz, (6 - teraz.getDay() + 7) % 7 || 7)));
    if (MIESIAC[u]?.msc && !miesiac) miesiac = { miesiac: MIESIAC[u].m, od: przed(i), do: i + 1 };
  }
  return miesiac;
}
function znajdzGodzine(tok) {
  const pora = (g, k) => { const s = tok.slice(k, k + 2).map((x) => x.u).join(' '); if (/^wieczorem/.test(s)) return [g < 12 ? g + 12 : g, 1]; if (/^po poludniu/.test(s)) return [g < 12 ? g + 12 : g, 2]; if (/^rano/.test(s)) return [g, 1]; return [g >= 1 && g <= 7 ? g + 12 : g, 0]; };
  for (let i = 0; i < tok.length; i++) {
    if (tok[i].u === 'wpol' && tok[i + 1]?.u === 'do') { const p = porzadkowy(tok, i + 2); if (p && p.n <= 24) { const [g, x] = pora(p.n - 1, i + 2 + p.ile); return { g: `${String(g).padStart(2, '0')}:30`, od: tok[i - 1]?.u === 'o' ? i - 1 : i, do: i + 2 + p.ile + x }; } }
    if (tok[i].u !== 'o') continue; let j = i + 1; if (/^godzin/.test(tok[j]?.u || '')) j++; const c = /^(\d{1,2})(?:[:.](\d\d))?$/.exec(tok[j]?.u || ''), p = c ? null : porzadkowy(tok, j); let g, min = 0, k;
    if (c) { g = +c[1]; min = +(c[2] || 0); k = j + 1; } else if (p && /ej$/.test(tok[j].u)) { g = p.n; k = j + p.ile; const l = liczbyW(tok.slice(k, k + 2).map((x) => x.u))[0]; if (l && l.od === 0 && l.wart > 0 && l.wart < 60) { min = l.wart; k += l.do; } } else continue;
    if (g > 24 || min > 59) continue; const [G, x] = pora(g, k); return { g: `${String(G % 24).padStart(2, '0')}:${String(min).padStart(2, '0')}`, od: i, do: k + x };
  }
  return null;
}

// ------------------------------------------------------------------ nazwa wpisu

const CZYJE = { mama: 'mamy', mamusia: 'mamusi', mamunia: 'mamuni', tata: 'taty', tatus: 'tatusia', babcia: 'babci', babunia: 'babuni', dziadek: 'dziadka', dziadzius: 'dziadziusia', siostra: 'siostry', siostrzyczka: 'siostrzyczki', brat: 'brata', braciszek: 'braciszka', ciocia: 'cioci', wujek: 'wujka', kuzyn: 'kuzyna', kuzynka: 'kuzynki', rodzice: 'rodziców', dziadkowie: 'dziadków', pani: 'pani', kolega: 'kolegi', kolezanka: 'koleżanki', przyjaciel: 'przyjaciela', przyjaciolka: 'przyjaciółki', pies: 'psa', piesek: 'pieska', kot: 'kota', kotek: 'kotka', chrzestny: 'chrzestnego', chrzestna: 'chrzestnej', prababcia: 'prababci', pradziadek: 'pradziadka', bliznieta: 'bliźniąt' };
/** Czyje? mama → mamy, Ola → Oli, Kuba → Kuby, Franek → Franka. */
export function czyje(s) {
  const u = uprosc(s), z = (n, k) => s.slice(0, s.length - n) + k; if (CZYJE[u]) return CZYJE[u]; if (/^(moja|moj|moi)$/.test(u)) return '';
  if (/[aeiou]ja$/.test(u)) return z(2, 'i'); if (/ja$/.test(u)) return z(1, 'i'); if (/[lrfwdm]ia$/.test(u)) return z(1, 'i'); if (/ia$/.test(u)) return z(1, ''); if (/(l|k|g)a$/.test(u)) return z(1, 'i'); if (/a$/.test(u)) return z(1, 'y');
  if (/ek$/.test(u)) return z(2, 'ka'); if (u === 'pawel') return 'Pawła'; if (u === 'kacper') return 'Kacpra'; if (u === 'aleksander') return 'Aleksandra'; if (/i$/.test(u)) return s + 'ego'; if (/y$/.test(u)) return s.slice(0, -1) + 'ego'; if (/[eou]$/.test(u)) return s; if (/ś$/.test(s)) return z(1, 'sia'); return s + 'a';
}
const SWIETUJE = /^(urodzin|imienin|rocznic)/, NIEWAZNE = /^(ze|zeby|kiedy|gdy|o|to|tym|mi|nam|sobie|mnie|dla|prosze|kalendarz\w*|pandziczku|przypomnieni\w*|date|data|daty|termin|bo|a|i|no|tez|jak|jest|sa|bedzie|beda|w|we|na|wydarzenie|wazn[eay]|cos)$/;
const CZASOWNIK = /^(mam|mamy|jest|sa|bedzie|beda|gram|gramy|piszemy|pisze|czeka|odbywa|sie|bede|bedziemy|miec|ma|bylo|robimy)$/, MUSZE = /^(musze|musimy|trzeba|mam|mamy|chce|chcemy|powinnam|powinienem|nie zapomniec)$/;
const RELACJA = /^(pani|pan|mama|tata|nauczyciel\w*|wychowawc\w*|trener\w*|kolega|kolezanka|w|szkole)$/, MOWI = /^(powiedzial\w*|mowi\w*|zapowiedzial\w*|zadal\w*)$/;
const MIANOWNIK = { klasowki: 'klasówka', kartkowki: 'kartkówka', wycieczki: 'wycieczka', sprawdzianu: 'sprawdzian', treningu: 'trening', meczu: 'mecz', basenu: 'basen', konkursu: 'konkurs', przedstawienia: 'przedstawienie', wystepu: 'występ', egzaminu: 'egzamin', koncertu: 'koncert' };
function nazwa(tok) {
  let t = tok.filter((x, i) => !/^kalendarz/.test(x.u) && !(/^(do|w)$/.test(x.u) && tok.slice(i + 1, i + 3).some((y) => /^kalendarz/.test(y.u))) && !(/^(mojego|moim)$/.test(x.u) && /^kalendarz/.test(tok[i + 1]?.u || '')));
  const m = t.findIndex((x) => MOWI.test(x.u)); if (m >= 0 && m < 4 && t.slice(0, m).every((x) => RELACJA.test(x.u))) t = t.slice(m + 1);
  while (t.length && NIEWAZNE.test(t[0].u)) t.shift(); while (t.length && (NIEWAZNE.test(t.at(-1).u) || /^(jest|sa|bedzie|beda|mam|ma)$/.test(t.at(-1).u) || (t.at(-1).u === 'mamy' && /^(klasowk|sprawdzian|kartkowk|wycieczk|trening|mecz|basen|konkurs)/.test(t.at(-2)?.u || '')))) t.pop();
  const sw = t.findIndex((x) => SWIETUJE.test(x.u));
  if (sw >= 0) {
    const co = { u: 'urodziny', i: 'imieniny', r: 'rocznica' }[t[sw].u[0]], imieMaja = (x, i) => x.o.toLowerCase() === 'maja' && (i === 0 || t[i + 1]?.u === 'ma'), ma = t.some((x) => /^(ma|maja|obchodzi|obchodza|mam|bede|bedzie)$/.test(x.u)), kto = t.filter((x, i) => imieMaja(x, i) || (i !== sw && !/^(ma|maja|mam|obchodz\w*|swoje|swoj\w*|ich|jego|jej|nasz\w*|bed\w*|miec|ja|jest|sa|tez|slubu)$/.test(x.u) && !NIEWAZNE.test(x.u) && !/^moj/.test(x.u))).slice(0, 3), slub = t.some((x) => x.u === 'slubu') ? ' ślubu' : '';
    if (!kto.length) return t.some((x) => /^(mam|moje|ja|moja|bede)$/.test(x.u)) ? `twoje ${co}`.replace('twoje rocznica', 'twoja rocznica') : co + slub; return `${co}${slub} ${kto.map((x, i) => (ma && t.indexOf(x) < sw ? czyje(x.o) : CZYJE[x.u] && i === 0 && ma ? CZYJE[x.u] : x.o)).filter(Boolean).join(' ')}`;
  }
  if (t.length > 1 && MUSZE.test(t[0].u) && /[ćc]$/.test(t[1].o.toLowerCase())) t.shift(); while (t.length > 1 && CZASOWNIK.test(t[0].u)) t.shift();
  if (t.length > 2 && /^(isc|pojsc|ide|idziemy|pojde|pojdziemy)$/.test(t[0].u) && t[1].u === 'do' && /^(dentyst|lekarz|okulist|fryzjer|ortodont|logoped|doktor)/.test(t[2].u)) t.splice(0, 2, { o: 'wizyta', u: 'wizyta' }, { o: 'u', u: 'u' });
  if (t.length > 1 && /^(isc|pojsc|ide|idziemy|pojde|pojdziemy)$/.test(t[0].u)) t[0] = { o: 'wyjście', u: 'wyjscie' }; else if (t.length > 1 && /^(jechac|pojechac|jade|jedziemy|pojade|pojedziemy|wyjezdza\w*)$/.test(t[0].u)) t[0] = { o: 'wyjazd', u: 'wyjazd' }; else if (t.length > 1 && /^(lece|lecimy)$/.test(t[0].u)) t[0] = { o: 'lot', u: 'lot' };
  const s = t.map((x, i) => (i === 0 && MIANOWNIK[x.u]) || x.o); if (/ą$/.test(s[0] || '') && /ę$/.test(s[1] || '')) { s[0] = s[0].slice(0, -1) + 'a'; s[1] = s[1].slice(0, -1) + 'a'; } else if (/.{3}ę$/.test(s[0] || '')) s[0] = s[0].slice(0, -1) + 'a';                       // klasówkę → klasówka
  const w = s.join(' '); return w ? w[0].toLocaleLowerCase('pl') + w.slice(1) : '';
}
const ZLE_DANE = /\b(ulic\w*|adres\w*|mieszkani\w*|numer\w*|telefon\w*|hasl\w*|pin|kod|konto|karty?)\b|\d{4,}/, NIE_DLA_PANDY = /\b(lek|leki|lekach|lekow|lekarstw\w*|tabletk\w*|syrop\w*|antybiotyk\w*|insulin\w*|inhalator\w*|witamin\w*|zastrzyk\w*|psycholo\w*|psychiatr\w*|terapi\w*|terapeut\w*|szpital\w*|operacj\w*|rozpraw\w*|sadu|sadzie|komornik\w*|pogrzeb\w*)\b/;

// ------------------------------------------------------------------ co dziecko chce zrobić

const ZAPISZ = /^(zapisz|zapiszesz|zapisac|zanotuj|zapamietaj|przypomnij|przypomnisz|wpisz|dopisz)$/, DO_KALENDARZA = /^(dodaj|wrzuc|wstaw|daj)$/, WYDARZENIE = /\b(urodzin\w*|imienin\w*|rocznic\w*|klasowk\w*|sprawdzian\w*|kartkowk\w*|wycieczk\w*|trening\w*|mecz\w*|basen\w*|konkurs\w*|przedstawieni\w*|wystep\w*|zawody|egzamin\w*|dentyst\w*|szczepieni\w*|zebrani\w*|olimpiad\w*|koncert\w*|akademi\w*|balet\w*|probe|proba|odpytywani\w*|dyktand\w*|prezentacj\w*)\b/;
const SKASUJ = /^(usun|skasuj|wykasuj|wykresl|wymaz|odwolaj)$/;
/** Zwraca { akcja, ... } albo null, gdy zdanie nie dotyczy kalendarzyka. */
export function rozumiem(tekst, teraz = new Date()) {
  const tok = tokeny(tekst), u = tok.map((x) => x.u).join(' '); if (!tok.length || tok.length > 30) return null;
  const kal = /\bkalendarz/.test(u), pocz = tok.slice(0, 5).findIndex((x) => ZAPISZ.test(x.u) || (kal && DO_KALENDARZA.test(x.u))), pyta = /\?/.test(tekst) || /^(a |czy |pandziczku )*(czy|co|jak|kto|dlaczego|czemu|gdzie|(za )?ile|kiedy|skad)\b/.test(u);
  if (tok.slice(0, 4).some((x) => SKASUJ.test(x.u)) && (kal || WYDARZENIE.test(u) || tok.length <= 6)) return { akcja: 'usun', co: slowaKlucze(u.replace(/^.*?\b(usun|skasuj|wykasuj|wykresl|wymaz|odwolaj)\b/, '')) };
  if (/^(a |pandziczku |prosze )*(pokaz|otworz|sprawdz|zajrzyj do|co (mam |jest |masz )?(w|zapisane w))?( mi| moj)* ?kalendarz\w*( prosze| pandziczku)?$/.test(u) || /^(a |pandziczku )*(co (ja )?(mam|mamy) (zapisane|zaplanowane)|jakie mam plany|co (jest|masz|mam)( zapisane)? w (moim )?kalendarz\w*)$/.test(u)) return { akcja: 'pokaz' };
  if (/^(a |pandziczku )*(co|czy cos) (ja )?(mam|mamy|jest|bedzie|masz)\b/.test(u) && tok.length <= 9) {
    if (/\b(w tym tygodniu|w tygodniu)\b/.test(u)) return { akcja: 'pokaz', dni: 7 }; const d = znajdzDate(tok, teraz); if (d?.kiedy && !tok.slice(d.do).some((x) => !NIEWAZNE.test(x.u) && !/^(zapisan|zaplanowan|mam$)/.test(x.u)) && !tok.slice(0, d.od).some((x) => !NIEWAZNE.test(x.u) && !/^(co|cos|czy|mam|mamy|masz|bedzie|ja|zapisane|zaplanowane)$/.test(x.u))) return { akcja: 'dzien', kiedy: d.kiedy };
  }
  if (pyta && pocz < 0) {
    const m = /\b(?:kiedy|ile (?:jest |zostalo |jeszcze )*dni (?:jest |zostalo |jeszcze )*do|za ile (?:dni )?|jakiego dnia|ktorego)\b(.*)$/.exec(u); if (!m || /\b(masz|twoje|twoja|moge|mozna|mozemy|wolno|trzeba|nalezy)\b/.test(m[1])) return null;
    return { akcja: 'kiedy', co: slowaKlucze(m[1]), wydarzenie: WYDARZENIE.test(m[1]), opis: nazwa(tokeny(tekst.replace(/^.*?\b(kiedy|do|dnia|którego)\b/i, ''))) };
  }
  if (pyta && !(pocz >= 0 && pocz <= 3)) return null;
  const reszta = pocz >= 0 ? tok.slice(pocz + 1) : tok, d = znajdzDate(reszta, teraz), g = znajdzGodzine(reszta.map((x, i) => (d?.kiedy && i >= d.od && i < d.do ? { o: '', u: '#' } : x)));
  if (pocz < 0 && !(d && WYDARZENIE.test(u) && tok.length >= 3 && !/\b(byl\w*|mial\w*|bylo|wczoraj|dostal\w*|boje|boi\w*|stres\w*|martwi\w*|denerw\w*|smut\w*|plak\w*|placz\w*|nienawidz\w*|strasz\w*|strach\w*|zapomnial\w*|nie)\b/.test(u))) return null;                       // samo „jutro mam klasówkę” też wystarczy
  if (pocz >= 0) { const r = reszta.map((x) => x.u).join(' '); if (/\b(mam na imie|nazywam sie|moje imie)\b/.test(r)) return null; if (!d && /^przypomni/.test(tok[pocz].u) && /^(mi |nam |prosze )*(jak|co|kto|kogo|gdzie|ile|dlaczego|bajk\w*|zagadk\w*|ta|te|to)\b/.test(r)) return null; if (!d && tok[pocz].u === 'zapamietaj' && !WYDARZENIE.test(r) && !kal) return null; if (/\b(codziennie|co dzien|kazdego dnia|co wieczor|co rano)\b/.test(r)) return { akcja: 'codziennie' }; if (!d && !WYDARZENIE.test(r) && (/^(mi |sobie |prosze |ze |to |bajk|histori)*(lubi|kocha|uwielbia|jest|bajk|histori|zagadk|zdani|slow|literk|wynik|dzialani)/.test(r) || !r)) return { akcja: 'nie-data' }; }
  const zostalo = reszta.filter((_, i) => !(d && i >= d.od && i < d.do) && !(g && i >= g.od && i < g.do)), nz = nazwa(zostalo).slice(0, 60).trim(), co = nz || d?.swieto || '', us = uprosc(co);
  if (ZLE_DANE.test(us)) return { akcja: 'dane' }; if (NIE_DLA_PANDY.test(us)) return { akcja: 'dorosly' };
  const swieto = (!nz && d?.swieto) || SWIETUJE.test(us) || /^twoje? (urodzin|imienin)/.test(us), kiedy = d?.kiedy ? (swieto && d.kiedy.rodzaj === 'dzien' ? { rodzaj: 'rok', m: d.kiedy.m, d: d.kiedy.d } : d.kiedy) : null;
  return { akcja: 'zapisz', co, kiedy, ...(d && !d.kiedy ? { miesiac: d.miesiac } : {}), ...(g && kiedy ? { g: g.g } : {}), samo: pocz < 0 };
}
/** Sama data z odpowiedzi na pytanie „a kiedy?”; po podaniu miesiąca wystarczy też sam dzień. */
export function dataZ(tekst, teraz = new Date(), miesiac = null) {
  const tok = tokeny(tekst);
  if (miesiac !== null) {
    const i = tok.findIndex((_, k) => porzadkowy(tok, k)), p = i >= 0 && porzadkowy(tok, i);
    if (p && !MIESIAC[tok[i + p.ile]?.u]) return poprawny(miesiac, p.n) ? { kiedy: zDaty(najblizsza(miesiac, p.n, teraz)) } : null;
  }
  const d = znajdzDate(tok, teraz);
  if (!d || d.kiedy === null) return null;
  const g = d.kiedy && znajdzGodzine(tok);
  return { ...d, ...(g ? { g: g.g } : {}) };
}
export const nazwaZ = (tekst) => { const co = nazwa(tokeny(tekst)).slice(0, 60).trim(), us = uprosc(co); return ZLE_DANE.test(us) ? { blad: 'dane' } : NIE_DLA_PANDY.test(us) ? { blad: 'dorosly' } : { co }; };

// ------------------------------------------------------------------ szukanie i wymawianie

const PUSTE = /^(jest|sa|bedzie|beda|ma|mam|mamy|maja|moj\w*|nasz\w*|te|ten|ta|to|z|ze|do|na|w|we|o|mi|kalendarz\w*|prosze|pandziczku|wpis\w*|juz|jeszcze|najblizsz\w*|nastepn\w*|sie|odbywa|dzien|dnia)$/;
const slowaKlucze = (u) => u.split(' ').filter((s, i, l) => s.length > 1 && (!PUSTE.test(s) || (s === 'mamy' && (SWIETUJE.test(l[i - 1] || '') || SWIETUJE.test(l[i + 1] || '')) && l.length > 1)));
const rdz = (s) => s.slice(0, Math.max(3, s.length - 2)), pokrewne = (a, b) => { const x = rdz(a), y = rdz(b); return x.startsWith(y) || y.startsWith(x); };
/** Wpisy pasujące do słów, najlepsze pierwsze. */
export function szukaj(daty, slowa, tekst = '') {
  if (!slowa.length && !tekst) return []; const swoje = /\b(mam|moje)\b/.test(uprosc(tekst));
  return daty.map((w) => { const t = uprosc(w.co).split(' '), traf = slowa.filter((s) => t.some((x) => x.length > 1 && pokrewne(s, x))).length; return { w, p: slowa.length ? traf / slowa.length : 0, traf, moje: /^twoj/.test(uprosc(w.co)) }; }).filter((x) => x.traf && x.p >= .5 && (!SWIETUJE.test(slowa[0] || '') || slowa.length > 1 || !swoje || x.moje)).sort((a, b) => b.p - a.p || b.moje - a.moje).map((x) => x.w);
}
/** Kiedy to wypada najbliżej: { dni, data } albo null, gdy już minęło. */
export function kiedyNastepnie(w, teraz = new Date()) {
  const dzis = bezCzasu(teraz); let data = null;
  if (w.rodzaj === 'tydzien') data = plus(dzis, (w.dt - dzis.getDay() + 7) % 7); else if (w.rodzaj === 'rok') data = najblizsza(w.m, w.d, teraz) || new Date(dzis.getFullYear(), 1, 28); else { data = new Date(w.r, w.m, w.d); if (data < dzis) return null; }
  return { dni: roznica(dzis, data), data };
}
/** Czy wpis wypada danego dnia (także co tydzień i co rok). */
export const wypada = (w, d) => (w.rodzaj === 'tydzien' ? d.getDay() === w.dt : w.m === d.getMonth() && w.d === d.getDate() && (w.rodzaj === 'rok' || w.r === d.getFullYear()));
export const nadchodzace = (daty, teraz = new Date(), dni = Infinity) => daty.map((w) => ({ w, ...kiedyNastepnie(w, teraz) })).filter((x) => x.data && x.dni <= dni).sort((a, b) => a.dni - b.dni || String(a.w.g || '').localeCompare(String(b.w.g || '')));
export const przeterminowane = (daty, teraz = new Date(), dni = 14) => daty.filter((w) => w.rodzaj === 'dzien' && new Date(w.r, w.m, w.d) < plus(bezCzasu(teraz), -dni));

export const zaIle = (n) => (n === 0 ? 'dzisiaj' : n === 1 ? 'jutro' : n === 2 ? 'pojutrze' : n === 7 ? 'za tydzień' : n === 14 ? 'za dwa tygodnie' : `za ${slownie(n)} dni`);
const godzina = (g) => { if (!g) return ''; const [h, m] = g.split(':').map(Number); return ` o ${h === 0 ? 'północy' : porz(h, 'ej')}${m ? ' ' + slownie(m, 'k') : ''}`; };
/** „piętnastego marca”, „co wtorek o siedemnastej”, „w piątek, trzydziestego pierwszego grudnia” */
export function kiedySlownie(w, teraz = new Date()) {
  if (w.rodzaj === 'tydzien') return DNI_CO[w.dt] + godzina(w.g); const data = `${porz(w.d, 'ego')} ${MIES_DOP[w.m]}`; if (w.rodzaj === 'rok') return data;
  const n = kiedyNastepnie(w, teraz)?.dni; return (n >= 0 && n <= 2 ? zaIle(n) + ', ' : n > 2 && n < 14 ? DNI_BIE[new Date(w.r, w.m, w.d).getDay()] + ', ' : '') + data + godzina(w.g);
}
/** Krótko, na początek zdania: „jutro”, „w piątek”, „piętnastego marca”. */
export function krotko(w, teraz = new Date()) { if (w.rodzaj === 'tydzien') return DNI_CO[w.dt]; const n = kiedyNastepnie(w, teraz)?.dni; return n >= 0 && n <= 2 ? zaIle(n) : n > 2 && n < 7 ? DNI_BIE[new Date(w.r ?? teraz.getFullYear(), w.m, w.d).getDay()] : `${porz(w.d, 'ego')} ${MIES_DOP[w.m]}`; }
/** Kartka z kalendarza do narysowania w dymku. */
export function kartka(w, teraz = new Date()) { const n = kiedyNastepnie(w, teraz); return { gora: w.rodzaj === 'tydzien' ? 'CO' : MIES_SKROT[w.m], srodek: w.rodzaj === 'tydzien' ? DNI_SKROT[w.dt] : String(w.d), co: w.co, id: w.id, kiedy: (!n ? 'już było' : n.dni > 2 && n.dni !== 7 ? `za ${n.dni} dni` : zaIle(n.dni)) + (w.g ? `, ${w.g.replace(/^0/, '')}` : '') }; }
export const pytanieODzien = (m) => `Którego dnia ${MIES_DOP[m]}?`;

// ------------------------------------------------------------------ zapis i eksport

/** Przyjmuje wpis z dysku albo z rozmowy. Zwraca czysty wpis albo null. */
export function sprawdzWpis(w) {
  if (!w || typeof w !== 'object') return null; const co = String(w.co ?? '').replace(/[<>{}\[\]\\|\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60); if (!co) return null;
  const c = (x) => Number.isInteger(x), id = typeof w.id === 'string' && /^[a-z0-9]{8,12}$/.test(w.id) ? w.id : Array.from(globalThis.crypto.getRandomValues(new Uint8Array(5)), (x) => x.toString(16).padStart(2, '0')).join(''), g = /^([01]\d|2[0-3]):[0-5]\d$/.test(w.g) ? { g: w.g } : {};
  if (w.rodzaj === 'tydzien') return c(w.dt) && w.dt >= 0 && w.dt <= 6 ? { id, co, rodzaj: 'tydzien', dt: w.dt, ...g } : null;
  if (!c(w.m) || !c(w.d) || !poprawny(w.m, w.d)) return null; if (w.rodzaj === 'rok') return { id, co, rodzaj: 'rok', m: w.m, d: w.d };
  return w.rodzaj === 'dzien' && obslugiwanyRok(w.r) && poprawny(w.m, w.d, w.r) ? { id, co, rodzaj: 'dzien', r: w.r, m: w.m, d: w.d, ...g } : null;
}
/** Plik dla kalendarza w telefonie rodzica. Tylko on przypomina, gdy Pandziczek jest zamknięty. */
export function ics(daty, teraz = new Date()) {
  const n2 = (x) => String(x).padStart(2, '0'), D = (d) => `${d.getFullYear()}${n2(d.getMonth() + 1)}${n2(d.getDate())}`, esc = (s) => s.replace(/([\\;,])/g, '\\$1'), stempel = teraz.toISOString().replace(/[-:]|\.\d+/g, '');
  const w = daty.map((x) => ({ x, n: kiedyNastepnie(x, teraz) })).filter((y) => y.n).flatMap(({ x, n }) => { const g = x.g ? x.g.split(':').map(Number) : null; return ['BEGIN:VEVENT', `UID:${x.id}@pandziczek`, `DTSTAMP:${stempel}`, ...(g ? [`DTSTART:${D(n.data)}T${n2(g[0])}${n2(g[1])}00`, 'DURATION:PT1H'] : [`DTSTART;VALUE=DATE:${D(n.data)}`]), `SUMMARY:${esc(x.co[0].toLocaleUpperCase('pl') + x.co.slice(1))}`,
    ...(x.rodzaj === 'rok' ? ['RRULE:FREQ=YEARLY'] : x.rodzaj === 'tydzien' ? ['RRULE:FREQ=WEEKLY'] : []), 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(x.co)}`, 'TRIGGER:-P1D', 'END:VALARM', 'END:VEVENT']; });
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Pandziczek AI//PL', 'CALSCALE:GREGORIAN', ...w, 'END:VCALENDAR'].map(zawin).join('\r\n') + '\r\n';
}
/** Linia iCalendar ma najwyżej 75 bajtów; dalszy ciąg zaczyna się od spacji. */
function zawin(l) { const b = new TextEncoder(); let w = '', n = 0; for (const z of l) { const k = b.encode(z).length; if (n + k > 74) { w += '\r\n '; n = 1; } w += z; n += k; } return w; }
