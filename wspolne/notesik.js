// Rozmowa o kalendarzyku: zapisywanie ważnych dni, przypominanie, szukanie i usuwanie.
// Zdania i daty rozumie kalendarz.js, zapisuje dzieci.js. Do modelu AI nic z tego nie trafia (prywatne: true).
import { rozumiem, dataZ, nazwaZ, szukaj, nadchodzace, wypada, kiedySlownie, kiedyNastepnie, krotko, zaIle, kartka, pytanieODzien } from './kalendarz.js';
import { uprosc, slownie, odmien } from './tekst.js';

const wielka = (t) => (t ? t[0].toLocaleUpperCase('pl') + t.slice(1) : ''), PRZYKLAD = 'zapisz, że mama ma urodziny piętnastego marca';
const TAK = /^(tak|no|jasne|pewnie|dobrze|dobra|ok|okej|zapisz|zapisuj|zgadza sie|poprosze|prosze|chce)\b/, NIE = /^((no|o|oj|ale|a) )?(nie|niee|zle|inaczej|zostaw|niewazne|stop|wystarczy|dosc|koniec)\b/, NIE_WIEM = /\b(nie wiem|nie pamietam|nie mam pojecia)\b/;
const SPRAWDZIAN = /^(klasowk|sprawdzian|kartkowk|egzamin|dyktand|odpytywani)/, URODZINY = /^(urodzin|imienin|rocznic|twoje urodzin|twoje imienin)/;
const lista = (l) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' i ' + l.at(-1)), wpisow = (n) => `${slownie(n)} ${odmien(n, ['wpis', 'wpisy', 'wpisów'])}`;
const maPamiec = (m) => !!(m.dzieci && m.dziecko?.pamiec), kartki = (m, l) => ({ typ: 'kalendarz', wpisy: l.map((w) => kartka(w, m.teraz())) });
const mow = (m, tekst, o = {}) => m.mow(tekst, { zrodlo: 'kalendarz', nastroj: 'pogoda', gest: 'kiwnij', prywatne: true, ...o });
const czekaj = (krok, w = {}, wybor = null, reszta = {}) => ({ zadanie: true, czeka: { typ: 'kal', krok, w, proby: 0, ...(wybor ? { wybor } : {}), ...reszta } });
const dane = (m) => mow(m, 'Adresów, numerów i haseł nie zapisuję. Takie rzeczy trzyma dorosły. Za to chętnie zapiszę urodziny albo klasówkę!');
const dorosly = (m) => mow(m, 'O tym niech pamięta dorosły, a nie panda. Poproś mamę albo tatę, żeby zapisali to u siebie.');

function potwierdz(m, w, samo = false) {
  const nowy = { co: w.co, ...w.kiedy }, kiedy = kiedySlownie({ ...w.kiedy, g: w.g }, m.teraz()), us = uprosc(w.co), jest = m.dziecko.daty.find((x) => uprosc(x.co) === us && x.rodzaj === nowy.rodzaj);
  if (jest && jest.m === nowy.m && jest.d === nowy.d && jest.dt === nowy.dt && jest.r === nowy.r && (jest.g || '') === (w.g || '')) return mow(m, `To już mam zapisane! ${wielka(w.co)}: ${kiedy}.`, { ekran: kartki(m, [jest]) });
  if (jest && jest.rodzaj === 'rok') return mow(m, `Mam już zapisane: ${w.co}, ${kiedySlownie(jest, m.teraz())}. Zmienić na ${kiedy}?`, { gest: 'glowka', ...czekaj('zapis', { ...w, zamiast: jest.id }, [{ n: 'Tak, zmień ✅', tak: 1 }, { n: 'Zostaw ✋', nie: 1 }], { samo: true }) });
  if (samo) {
    const okrzyk = /^twoje urodzin/.test(us) ? 'Hurra, urodziny! ' : SPRAWDZIAN.test(us) ? 'Dobrze wiedzieć! ' : URODZINY.test(us) ? 'O, jakie święto! ' : 'Ale fajnie! ';
    return mow(m, `${okrzyk}${wielka(w.co)}, ${kiedy}. Zapisać to w kalendarzyku?`, { nastroj: 'radosc', ...czekaj('zapis', w, [{ n: 'Tak, zapisz ✅', tak: 1 }, { n: 'Nie trzeba ✋', nie: 1 }], { samo: true }) });
  }
  return mow(m, `${wielka(w.co)}, ${kiedy}. Dobrze słyszę?`, { gest: 'glowka', ...czekaj('zapis', w, [{ n: 'Tak, zapisz ✅', tak: 1 }, { n: 'Nie, inaczej ✏️', nie: 1 }]) });
}
/** Ma nazwę i dzień: prosi o potwierdzenie. Brakuje czegoś: dopytuje dokładnie o to. */
function uzupelnij(m, w, samo = false) {
  if (!w.co) return mow(m, w.kiedy ? `${wielka(krotko(w.kiedy, m.teraz()))}: a co wtedy będzie?` : `Powiedz mi, co i kiedy. Na przykład: ${PRZYKLAD}.`, { gest: 'sluchawki', ...czekaj(w.kiedy ? 'co' : 'zdanie', w) });
  if (!w.kiedy) return mow(m, w.miesiac !== undefined ? `${wielka(w.co)}. ${pytanieODzien(w.miesiac)}` : `${wielka(w.co)}. A kiedy to będzie?`, { gest: 'glowka', ...czekaj('kiedy', w) });
  return potwierdz(m, w, samo);
}
function zapisz(m, w) {
  if (w.zamiast) m.dzieci.usunDate(m.dziecko.id, w.zamiast);
  const z = m.dzieci.dopiszDate(m.dziecko.id, { co: w.co, ...w.kiedy, ...(w.g ? { g: w.g } : {}) });
  if (!z.ok) return mow(m, z.blad === 'pelny' ? 'Kalendarzyk jest już pełny! Usuńmy coś, co już było, i zapiszemy nowe.' : 'Tego nie umiem zapisać. Poproś kogoś dorosłego o pomoc.');
  const pierwszy = !m.licz.kalendarz; m.licz.kalendarz = (m.licz.kalendarz || 0) + 1;
  return mow(m, `Zapisane! ${pierwszy ? 'Przypomnę ci, kiedy mnie obudzisz, bo sam z siebie się nie odzywam.' : 'Mam to w kalendarzyku.'}`, { nastroj: 'duma', gest: 'brawo', ekran: kartki(m, [z.wpis]) });
}

export function pokazKalendarz(m, dni = Infinity) {
  if (!maPamiec(m)) return bezPamieci(m);
  const l = nadchodzace(m.dziecko.daty, m.teraz(), dni), dopisz = { n: 'Dopisz ✏️', dopisz: 1 }, dosc = { n: 'Wystarczy ✋', nie: 1 };
  if (!l.length) return mow(m, `${dni === Infinity ? 'Kalendarzyk jest jeszcze pusty.' : 'W tym tygodniu mam pusto.'} Powiedz na przykład: ${PRZYKLAD}!`, { gest: 'glowka', ...czekaj('menu', {}, [dopisz, dosc]) });
  const [a] = l;
  return mow(m, `W kalendarzyku mam ${wpisow(l.length)}. Najbliżej: ${a.w.co}, ${zaIle(a.dni)}.`, { nastroj: 'radosc', ekran: kartki(m, l.slice(0, 4).map((x) => x.w)), ...czekaj('menu', {}, [dopisz, { n: 'Usuń 🗑️', usun: 1 }, dosc]) });
}
const naPewno = (m, w) => mow(m, `Usunąć z kalendarzyka: ${w.co}?`, { ekran: kartki(m, [w]), ...czekaj('usun', { id: w.id }, [{ n: 'Tak, usuń 🗑️', tak: 1 }, { n: 'Zostaw ✋', nie: 1 }]) });
const bezPamieci = (m) => mow(m, !m.dzieci ? 'Teraz nie mogę zajrzeć do kalendarzyka, bo leży w domowym komputerze. Spróbujmy, gdy wróci połączenie!' : 'Kalendarzyk włącza dorosły w swoim panelu. Poproś mamę albo tatę, a potem zapiszemy razem ważne dni!');

function usuwanie(m, slowa, tekst = '') {
  if (slowa.some((s) => /^wszystk/.test(s))) return mow(m, 'Cały kalendarzyk może wyczyścić dorosły w swoim panelu. Ja usuwam po jednym wpisie.');
  const l = slowa.length ? szukaj(m.dziecko.daty, slowa, tekst) : nadchodzace(m.dziecko.daty, m.teraz()).map((x) => x.w);
  if (!l.length) return mow(m, 'Nie widzę takiego wpisu w kalendarzyku.', { nastroj: 'zdziwienie', gest: 'glowka' });
  if (l.length === 1) return naPewno(m, l[0]);
  return mow(m, 'Który wpis usunąć?', { gest: 'glowka', ...czekaj('ktory', {}, [...l.slice(0, 3).map((w) => ({ n: w.co, id: w.id })), { n: 'Zostaw ✋', nie: 1 }]) });
}

const SAMO_ZAPISZ = /^((pandziczku|prosze|mozesz|a|hej) )*(zapisz|zanotuj|dopisz|przypomnij)( (mi|cos|to|prosze|w kalendarz\w*|pandziczku))*$/;
/** Zdanie dziecka, które dotyczy kalendarzyka. Inne zdania: null. */
export function kalendarz(m, tekst) {
  if (SAMO_ZAPISZ.test(uprosc(tekst).replace(/[.!?]/g, '').trim())) return maPamiec(m) ? uzupelnij(m, { co: '', kiedy: null }) : bezPamieci(m);
  const r = rozumiem(tekst, m.teraz()); if (!r) return null;
  if (!maPamiec(m)) return r.samo || r.akcja === 'nie-data' || (r.akcja === 'kiedy' && !r.wydarzenie) ? null : bezPamieci(m);
  const daty = m.dziecko.daty, teraz = m.teraz();
  switch (r.akcja) {
    case 'dane': return dane(m);
    case 'dorosly': return dorosly(m);
    case 'codziennie': return mow(m, 'Codziennego przypominania jeszcze nie umiem. Mogę zapisać jeden dzień albo na przykład każdy wtorek.');
    case 'nie-data': return mow(m, `Do kalendarzyka wpisuję tylko ważne dni. Powiedz na przykład: ${PRZYKLAD}.`);
    case 'pokaz': return pokazKalendarz(m, r.dni);
    case 'usun': return usuwanie(m, r.co, tekst);
    case 'zapisz': return uzupelnij(m, { co: r.co, kiedy: r.kiedy, g: r.g, miesiac: r.miesiac }, r.samo);
    case 'dzien': {
      const k = r.kiedy, l = daty.filter((w) => (k.rodzaj === 'tydzien' ? w.rodzaj === 'tydzien' && w.dt === k.dt : wypada(w, new Date(k.r, k.m, k.d)))).sort((a, b) => String(a.g || '').localeCompare(String(b.g || ''))), kiedy = wielka(krotko(k, teraz));
      return l.length ? mow(m, `${kiedy}: ${lista(l.map((w) => w.co))}.`, { nastroj: 'radosc', ekran: kartki(m, l.slice(0, 4)) }) : mow(m, `${kiedy} mam w kalendarzyku pusto. ${m.grupa === 'duze' ? 'Czyli luz!' : 'Dzień na bambus i pierożki!'}`, { nastroj: 'radosc' });
    }
    case 'kiedy': {
      const [w] = szukaj(daty, r.co, tekst);
      if (w) { const n = kiedyNastepnie(w, teraz); return mow(m, `${wielka(w.co)}: ${kiedySlownie(w, teraz)}${!n ? '. To już było!' : n.dni > 2 && w.rodzaj !== 'tydzien' ? `, czyli ${zaIle(n.dni)}!` : '!'}`, { nastroj: 'radosc', ekran: kartki(m, [w]) }); }
      if (!r.wydarzenie) return null;
      return mow(m, 'Tego jeszcze nie mam w kalendarzyku. Jeśli wiesz, którego to dnia, powiedz mi, a ja zapiszę!', { gest: 'glowka', ...(r.opis ? czekaj('kiedy', { co: r.opis, kiedy: null }) : {}) });
    }
    default: return null;
  }
}

/** Dalszy ciąg zaczętej rozmowy o kalendarzyku. Zwraca null, gdy dziecko zmieniło temat. */
export function kalendarzWToku(m, c, tekst, dotyk) {
  const u = uprosc(tekst), tak = dotyk ? dotyk.tak : (TAK.test(u) || (c.krok === 'usun' && /^usun\b/.test(u))) && !NIE.test(u), nie = dotyk ? dotyk.nie : NIE.test(u), krotkie = u.split(' ').length <= 6, teraz = m.teraz();
  const dosc = (t = 'Dobrze, to zostawiamy.') => mow(m, t), jeszcze = (t) => mow(m, t, { nastroj: 'zdziwienie', gest: 'sluchawki', zadanie: true, czeka: { ...c, proby: c.proby + 1 } }), pyta = /\?|^(co|jak|czy|dlaczego|czemu|kto|gdzie|opowiedz|powiedz)\b/.test(tekst.trim().toLowerCase());
  switch (c.krok) {
    case 'zapis': {
      if (tak) return zapisz(m, c.w);
      const d = !dotyk && dataZ(tekst, teraz); if (d?.kiedy && krotkie) return potwierdz(m, { ...c.w, kiedy: /^(urodzin|imienin|rocznic|twoje)/.test(uprosc(c.w.co)) && d.kiedy.rodzaj === 'dzien' ? { rodzaj: 'rok', m: d.kiedy.m, d: d.kiedy.d } : d.kiedy, g: d.g || c.w.g });       // „nie, szesnastego”
      if (nie && (dotyk || krotkie)) return c.samo ? dosc('Dobrze, nie zapisuję.') : mow(m, 'Dobrze, zaczynamy od nowa. Powiedz mi, co i kiedy mam zapisać.', { gest: 'sluchawki', ...czekaj('zdanie') });
      return null;
    }
    case 'kiedy': {
      if (NIE_WIEM.test(u) || (nie && krotkie)) return dosc('Nic nie szkodzi! Zapytaj o to w domu, a potem zapiszemy razem.');
      const d = dataZ(tekst, teraz, c.w.miesiac ?? null);
      if (d?.kiedy) return potwierdz(m, { ...c.w, kiedy: /^(urodzin|imienin|rocznic|twoje)/.test(uprosc(c.w.co)) && d.kiedy.rodzaj === 'dzien' ? { rodzaj: 'rok', m: d.kiedy.m, d: d.kiedy.d } : d.kiedy, g: d.g });
      if (d) return mow(m, pytanieODzien(d.miesiac), { gest: 'glowka', ...czekaj('kiedy', { ...c.w, miesiac: d.miesiac }) });
      if (pyta || !krotkie) return null; return c.proby >= 1 ? dosc('Zapiszmy to później, razem z kimś dorosłym.') : jeszcze('Hmmm, nie złapałem tego dnia. Powiedz na przykład: dwunastego maja, jutro albo w piątek.');
    }
    case 'co': {
      if (nie && krotkie) return dosc(); const n = nazwaZ(tekst); if (n.blad) return n.blad === 'dane' ? dane(m) : dorosly(m);
      return n.co && !pyta ? potwierdz(m, { ...c.w, co: n.co }) : pyta ? null : jeszcze('Hmmm, nie dosłyszałem. Co mam zapisać?');
    }
    case 'zdanie': { if (nie && krotkie) return dosc(); const r = rozumiem(tekst, teraz); if (r && !r.samo) return kalendarz(m, tekst); if (pyta) return null; return kalendarz(m, 'zapisz ' + tekst); }
    case 'menu': if (dotyk?.dopisz || /^(dopisz|zapisz|dodaj|nowy wpis)$/.test(u)) return uzupelnij(m, { co: '', kiedy: null }); if (dotyk?.usun || /^(usun|skasuj)$/.test(u)) return usuwanie(m, []); return nie && krotkie ? dosc('Dobrze! Kalendarzyk zamknięty.') : null;
    case 'ktory': { if (nie && krotkie) return dosc(); const w = dotyk ? m.dziecko.daty.find((x) => x.id === dotyk.id) : szukaj(m.dziecko.daty.filter((x) => c.wybor.some((y) => y.id === x.id)), u.split(' '))[0]; return w ? naPewno(m, w) : null; }
    case 'usun': if (tak) { m.dzieci.usunDate(m.dziecko.id, c.w.id); return mow(m, 'Usunięte z kalendarzyka!', { nastroj: 'radosc' }); } return nie && (dotyk || krotkie) ? dosc() : null;
    default: return null;
  }
}

/** Co powiedzieć na powitanie: dzisiaj i jutro, a przed urodzinami już tydzień wcześniej. */
export function przypomnienie(m) {
  if (!maPamiec(m)) return null; const l = nadchodzace(m.dziecko.daty, m.teraz(), 7).filter((x) => x.dni <= 1 || (x.w.rodzaj === 'rok' && URODZINY.test(uprosc(x.w.co)))).slice(0, 2); if (!l.length) return null;
  const zd = l.map(({ w, dni }) => {
    const u = uprosc(w.co), kiedy = wielka(zaIle(dni)), g = w.g && dni <= 1 ? kiedySlownie(w, m.teraz()).match(/ o .+$/)?.[0] || '' : '';
    if (/^twoje urodzin/.test(u)) return dni === 0 ? 'Wszystkiego najlepszego! Dzisiaj twoje urodziny! Sto lat, sto lat!' : `${kiedy} twoje urodziny! Już ćwiczę śpiewanie: sto lat, sto lat!`;
    if (URODZINY.test(u)) return dni === 0 ? `Dzisiaj ${w.co}! Pamiętaj o życzeniach.` : `${kiedy} ${w.co}. ${dni === 1 ? 'Zdążysz jeszcze zrobić laurkę!' : 'To dobry czas na laurkę!'}`;
    if (SPRAWDZIAN.test(u)) return dni === 0 ? `Dzisiaj ${w.co}${g}. Trzymam za ciebie łapki!` : `Jutro ${w.co}${g}. Powtórz coś na spokojnie i idź wcześniej spać.`;
    return `Przypominam: ${zaIle(dni)} ${w.co}${g}.`;
  });
  return { tekst: zd.join(' '), ekran: kartki(m, l.map((x) => x.w)) };
}
