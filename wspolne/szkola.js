// Zabawy „dla głowy”: szkoła AI z misjami, prawda czy fałsz, łamigłówki, szyfry, wyzwania poza ekranem i „skąd to wiesz?”.
// Funkcje dostają mózg (m) i mówią jego głosem, tak samo jak kalendarzyk w notesik.js.
import { uprosc, slownie, odmien, odmowa } from './tekst.js';
import { ciag, szyfr, trzyLiczby } from './lamiglowki.js';
import { MISJE, SZKOLA, KLOCKI } from '../tresci/szkola.js';
import { RAZEM } from './zabawa-razem.js';
import { PRAWDA, LAMIGLOWKI, WYZWANIA } from '../tresci/glowka.js';
import { ZRODLA, SKAD } from '../tresci/zrodla.js';
import { TEMAT } from '../tresci/program.js';
import { SKAD_ATLAS } from './atlas.js';
import { zrodlaDomu } from './domy.js';

const LITERA = { male: 'm', srednie: 's', duze: 'd' }, literaDla = (m) => LITERA[m.grupa] || 's', wielka = (t) => (t ? t[0].toLocaleUpperCase('pl') + t.slice(1) : '');
const dzis = (m) => { const d = m.teraz(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const tablica = (wiersze) => (wiersze?.length ? { typ: 'tablica', wiersze } : undefined);
const NIE_WIEM = /\b(nie wiem|nie mam (pojecia|pomyslu)|poddaje sie|podpowiedz|pomoz|pomocy|ty powiedz)\b/, PYTA = /\?|^(a |ale )?(czy|co to|co znaczy|jak|kto|dlaczego|czemu|skad|gdzie|kiedy|po co)\b/;

/** Która opcja pasuje do tego, co dziecko powiedziało albo dotknęło: po słowach, po kolejności, po „tak”. */
export function ktora(wybor, u, dotyk) {
  if (dotyk) return dotyk; const tok = u.split(' ').filter(Boolean), slowa = (n) => uprosc(n).split(/[^a-z0-9]+/).filter((s) => s.length > 2 || s === 'ai');
  const pkt = wybor.map((w) => slowa(w.n).reduce((p, s) => p + (tok.some((t) => t === s || (s.length > 3 && t.slice(0, 5) === s.slice(0, 5))) ? 1 : 0), 0)), naj = Math.max(...pkt);
  if (naj > 0 && pkt.filter((p) => p === naj).length === 1) return wybor[pkt.indexOf(naj)];
  const k = /\bpierwsz/.test(u) ? 0 : /\bdrug/.test(u) ? 1 : /\btrzeci/.test(u) ? 2 : /\bostatni/.test(u) ? wybor.length - 1 : -1; return wybor[k] || null;
}

// ------------------------------------------------------------------ szkoła AI

const misjeDla = (m) => MISJE.filter((x) => x.gr === literaDla(m));
const zrobione = (m) => new Set([...Object.keys(m.dziecko?.misje || {}), ...(m.misjeTeraz || [])]);
const pieczatki = (m) => { const z = zrobione(m); return { typ: 'pieczatki', lista: misjeDla(m).map((x) => ({ znak: x.znak, tytul: x.tytul, jest: z.has(x.id), nazwa: 'misja:' + x.id })) }; };

export function szkola(m, przed = '') {
  const l = misjeDla(m); if (!l.length) return m.mow(SZKOLA.male, { zrodlo: 'szkola', nastroj: 'radosc', gest: 'kiwnij' });
  const z = zrobione(m), stop = m.przerwana && !z.has(m.przerwana.id) ? m.przerwana : null, nowe = l.filter((x) => !z.has(x.id)), dobor = [...nowe, ...l.filter((x) => z.has(x.id))].filter((x) => x.id !== stop?.id).slice(0, stop ? 2 : 3), pierwszyRaz = !m.licz.szkola; m.licz.szkola = (m.licz.szkola || 0) + 1;
  const t = !nowe.length ? SZKOLA.komplet : pierwszyRaz && !z.size ? SZKOLA.wstep[literaDla(m)] : m.zWorka('szkola-dalej', SZKOLA.dalej);
  return m.mow(przed + t, { zrodlo: 'szkola', nastroj: 'radosc', gest: 'sluchawki', ekran: pieczatki(m), zadanie: true, czeka: { typ: 'szkola', krok: 'menu', wybor: [...(stop ? [{ n: `Dokończ: ${MISJE.find((x) => x.id === stop.id).tytul} ▶️`, ...stop }] : []), ...dobor.map((x) => ({ n: `${x.tytul} ${x.znak}`, id: x.id }))] } });
}
/** Misja wybrana z tablicy z pieczątkami. */
export function misja(m, id) { const x = misjeDla(m).find((y) => y.id === id); return x ? krokMisji(m, x, 0) : szkola(m); }
function krokMisji(m, x, i, reakcja = null) {
  m.przerwana = null;
  const k = x.kroki[i], w = k.w ? k.w.map(([n, ok, po]) => ({ n, ok, po })) : null, przed = i === 0 && !reakcja ? `Misja: ${x.tytul}${/[?!]$/.test(x.tytul) ? '' : '.'} ` : '';
  const dalej = { tekst: przed + k.t, nastroj: 'radosc', gest: i % 2 ? 'glowka' : 'przechyl', ekran: k.probuj ? tablica(klocki([])) : tablica(k.tab), ...(k.tab || k.probuj ? {} : { obrazek: x.znak }) };
  const czeka = { typ: 'szkola', krok: k.probuj ? 'prosba' : 'misja', id: x.id, i, proby: 0, ...(w ? { wybor: m.mieszaj(w) } : { wybor: [{ n: 'Pokaż przykład 💡', przyklad: 1 }, { n: 'Pomiń ⏭️', nie: 1 }] }) };
  if (!reakcja) { const { tekst, ...reszta } = dalej; return m.mow(tekst, { zrodlo: 'szkola', ...reszta, zadanie: true, czeka }); }
  const r = m.mow(reakcja.po, { zrodlo: 'szkola', nastroj: reakcja.ok ? 'duma' : 'pogoda', gest: reakcja.ok ? 'brawo' : 'kiwnij', obrazek: x.znak, dobrze: !!reakcja.ok, zadanie: true, czeka });
  const wybor = r.wybor; delete r.wybor; return { ...r, potem: { ...dalej, wybor } };
}
/** doModelu: gotowa, dobra prośba dziecka. Jeśli w domu jest model, można ją wysłać naprawdę (zwykłą drogą: strażnik, model, strażnik, rodzic). */
function koniecMisji(m, x, reakcja, doModelu = null, ekran = null) {
  (m.misjeTeraz ||= new Set()).add(x.id); if (m.dziecko) m.dzieci?.misja(m.dziecko.id, x.id, dzis(m));
  const brawo = m.zWorka('szkola-brawo', SZKOLA.brawo), r = m.mow(reakcja?.po ? `${reakcja.po} ${brawo}` : brawo, { zrodlo: 'szkola', nastroj: 'duma', gest: 'brawo', ekran: ekran || pieczatki(m), dobrze: true, zadanie: true, czeka: { typ: 'szkola', krok: 'po', doModelu, wybor: [...(doModelu ? [{ n: 'Wyślij to do AI ✨', wyslij: 1 }] : []), { n: 'Przerwa ✋', nie: 1 }, { n: 'Następna misja ▶️', tak: 1 }] } });
  const wybor = r.wybor; delete r.wybor; return { ...r, potem: { tekst: `A teraz zadanie poza ekranem. ${x.dom}`, nastroj: 'radosc', gest: 'kiwnij', ...(ekran ? { ekran: pieczatki(m) } : { obrazek: '🏡' }), wybor } };
}
const reakcjaI = (m, x, i, r) => (i + 1 < x.kroki.length ? krokMisji(m, x, i + 1, r) : koniecMisji(m, x, r));

/** Które klocki dobrej prośby widać w zdaniu dziecka. Zwykłe reguły: działają tak samo bez internetu i bez modelu. */
export function ocenProsbe(tekst) {
  const u = uprosc(tekst), tok = u.split(' ').filter(Boolean), ma = (w) => w.split('|').some((x) => (x.includes(' ') || x.includes('[') ? new RegExp(`\\b${x}`).test(u) : tok.some((t) => t.startsWith(x))));
  const co = ma(KLOCKI[0][2]) || /\b(napisz|uloz|wymysl|narysuj|stworz|przygotuj|zrob|zaplanuj|opowiedz)( mi| nam)? (?!cos\b)[a-z]{3,}/.test(u);
  const dla = /\bdla (?!mnie$)[a-z]{2,}|\b(mojej|mojego|mojemu|naszej|naszego) (?:[a-z]+ )?(mam|tat|babc|dziadk|siostr|brat|kole|przyjaci|klas|pani|kuzyn|cioc|wuj)|\bdla (mnie|nas)\b/.test(u);
  const oCzym = /\b(o|na temat|na|z okazji|ze) (?!czym|tym|cos|co\b)[a-z]{3,}/.test(u.replace(/\bdla .*?(?= o | na temat | z okazji |$)/, ' ')) || /\b(opis|zagadk[ai]|zart|historia|histori[ae]) [a-z]{4,}/.test(u);
  return [co, oCzym, dla, ma(KLOCKI[3][2])];
}
const klocki = (jest) => KLOCKI.map(([, opis], i) => [jest[i] ? 'klocek jest' : 'klocek', `${jest[i] ? '✅' : '⬜'} ${opis}`]);
function prosba(m, x, c, tekst, dotyk) {
  if (dotyk?.nie) return koniecMisji(m, x, null);
  if (dotyk?.przyklad) { const p = x.kroki[c.i].przyklad, j = ocenProsbe(p); return m.mow(`Na przykład tak: ${p}. A teraz ułóż swoją!`, { zrodlo: 'szkola', nastroj: 'pogoda', gest: 'kiwnij', ekran: tablica([['male', p], ...klocki(j)]), zadanie: true, czeka: { ...c, wybor: [{ n: 'Pomiń ⏭️', nie: 1 }] } }); }
  const jest = ocenProsbe(tekst), ile = jest.filter(Boolean).length, brak = KLOCKI.filter((_, i) => !jest[i]).map((k) => k[1]), wsz = c.jest ? jest.map((x1, i) => x1 || c.jest[i]) : jest, brakW = KLOCKI.filter((_, i) => !wsz[i]).map((k) => k[1]), dobra = brakW.length === 0;
  if (dobra || c.proby >= 1) { const r = { ok: dobra, po: dobra ? 'Komplet! Są wszystkie cztery klocki. Tak wygląda świetna prośba.' : `Dobra robota! Masz ${slownie(4 - brakW.length)} ${odmien(4 - brakW.length, ['klocek', 'klocki', 'klocków'])} z czterech. Następnym razem dopowiedz jeszcze: ${brakW.join(' i ')}.` }; return koniecMisji(m, x, r, m.maModel && ile >= 3 ? tekst.trim() : null, tablica([['male', tekst.trim().slice(0, 90)], ...klocki(wsz)])); }
  return m.mow(ile ? `Nieźle! Masz ${slownie(ile)} ${odmien(ile, ['klocek', 'klocki', 'klocków'])} z czterech. Brakuje: ${brak.join(' i ')}. Powiedz całą prośbę jeszcze raz!` : 'To jeszcze nie jest prośba do AI. Zacznij na przykład od słowa: napisz.', { zrodlo: 'szkola', nastroj: 'pogoda', gest: 'glowka', ekran: tablica([['male', tekst.trim().slice(0, 90)], ...klocki(jest)]), zadanie: true, czeka: { ...c, proby: c.proby + (ile ? 1 : 0), jest: ile ? jest : null } });
}

/** Dalszy ciąg misji. null = dziecko zmieniło temat, niech odpowie reszta mózgu. */
export function szkolaWToku(m, c, tekst, dotyk) {
  const u = uprosc(tekst), nie = odmowa(u.split(' ')), dosc = () => m.mow('Dobrze, robimy przerwę! Szkoła AI nie ucieknie.', { zrodlo: 'szkola', nastroj: 'pogoda', gest: 'kiwnij' }), x = c.id && MISJE.find((y) => y.id === c.id);
  const przerwana = () => { m.przerwana = { id: c.id, i: c.i }; return null; };                          // dziecko pyta o coś innego: najpierw odpowiedź, a misję można dokończyć później
  if (c.krok === 'po') {
    if (c.doModelu && (dotyk ? dotyk.wyslij : /\b(wyslij|zrob to|sprawdz to|sprobuj|do ai)\b/.test(u))) { m.zamiast = c.doModelu; return null; }                 // serwer zapyta model tą prośbą zamiast słów z przycisku
    if (dotyk ? dotyk.nie : nie) return dosc(); return dotyk?.tak || /\b(tak|chce|nastepn|dalej|jeszcze|dawaj|jasne|kolejn)/.test(u) ? szkola(m) : null; }
  if (c.krok === 'prosba') { if (!dotyk && (nie || PYTA.test(tekst.toLowerCase()))) return nie ? dosc() : przerwana(); if (!dotyk && NIE_WIEM.test(u)) return prosba(m, x, c, '', { przyklad: 1 }); return prosba(m, x, c, tekst, dotyk); }
  // Półka przekazuje tytuł jako zdanie. Nie traktuj prośby o bajkę jak odpowiedzi w misji.
  if (!dotyk && c.krok === 'misja' && /^opowiedz bajke o /.test(u)) return przerwana();
  const o = !dotyk && NIE_WIEM.test(u) ? null : ktora(c.wybor, u, dotyk);                 // „nie wiem” to nie wybór odpowiedzi „Nie…”
  if (c.krok === 'menu') { const w = o || ktora(misjeDla(m).map((y) => ({ n: y.tytul, id: y.id })), u); if (w) return krokMisji(m, MISJE.find((y) => y.id === w.id), w.i || 0); return nie ? dosc() : null; }
  if (o) return reakcjaI(m, x, c.i, o); if (NIE_WIEM.test(u)) { const d = c.wybor.find((w) => w.ok); return reakcjaI(m, x, c.i, { ok: false, po: `Nic nie szkodzi, podpowiem! ${d.n.replace(/\s*\p{Extended_Pictographic}.*$/u, '')}. ${d.po}` }); }
  if (nie) return dosc(); if (PYTA.test(tekst.toLowerCase()) || u.split(' ').length > 6) return przerwana();
  return m.mow('Hmmm, nie jestem pewien, co wybierasz. Powiedz jeszcze raz albo dotknij odpowiedzi!', { zrodlo: 'szkola', nastroj: 'zdziwienie', gest: 'sluchawki', ekran: tablica(x.kroki[c.i].tab), zadanie: true, czeka: c });
}

// ------------------------------------------------------------------ prawda czy fałsz

export function prawda(m) {
  const l = PRAWDA.filter((x) => (m.grupa === 'duze' ? x.gr === 'd' : x.gr === 's')), x = m.zWorka('prawda', l);
  return m.mow(x.t, { zrodlo: 'prawda', nastroj: 'zdziwienie', gest: 'przechyl', ekran: tablica([['male', 'Prawda czy fałsz?']]), zadanie: true, czeka: { typ: 'prawda', id: x.id, wybor: [{ n: 'Prawda ✅', w: true }, { n: 'Fałsz ❌', w: false }] } });
}
export function prawdaWToku(m, c, tekst, dotyk) {
  const x = PRAWDA.find((y) => y.id === c.id), u = uprosc(tekst), w = dotyk ? dotyk.w : /\b(falsz|nieprawd|bzdur|sciem|klams|zmysl|to nie tak|nie zgadza)/.test(u) || /^nie( (to|jest|bo|no|nie|sadze|mysle|zgadzam|wierze|chyba|raczej|pandziczku|prawda))*$/.test(u) ? false : /\b(prawd|tak|zgadza|racja|pewnie|jasne)/.test(u) ? true : null;
  if (w === null) { if (!NIE_WIEM.test(u)) return PYTA.test(tekst.toLowerCase()) || u.split(' ').length > 3 ? null : m.mow('Powiedz: prawda albo fałsz. Możesz też dotknąć przycisku!', { zrodlo: 'prawda', nastroj: 'pogoda', gest: 'sluchawki', ekran: tablica([['male', x.t]]), zadanie: true, czeka: c }); }
  const ok = w === x.ok, werdykt = x.ok ? 'To prawda!' : 'To fałsz!';
  const przed = ok ? m.zWorka('prawda-ok', ['Masz nosa!', 'Zgadza się!', 'Brawo, nie dasz się nabrać!', 'Dokładnie!']) : w === null ? 'To podpowiem!' : m.zWorka('prawda-zle', ['A to niespodzianka!', 'Wiele osób tak myśli!', 'Też dałbym się nabrać!']);
  return { ...m.mow(`${przed} ${werdykt} ${x.po}`, { zrodlo: `prawda:${x.id}`, nastroj: ok ? 'duma' : 'zdziwienie', gest: ok ? 'brawo' : 'glowka', dobrze: ok, obrazek: x.ok ? '✅' : '❌', ...m.jeszcze('prawda') }) };
}

// ------------------------------------------------------------------ łamigłówki, szyfry, wyzwania

export function lamiglowka(m) {
  const p = m.poziom('glowka'); if (p < 6) return m.zacznij('zagadka', null, !!m.sprawdza);
  const n = (m.licz.lamig = (m.licz.lamig || 0) + 1); if (n % 3 === 0) return ciagLiczb(m, 'lamiglowka');
  const x = m.zPoziomu('lamiglowki', LAMIGLOWKI.filter((y) => y.od <= p && y.od > p - 6), p), d = `${x.a} ${x.o}`;
  return m.pyta('lamiglowka', x.t, m.mieszaj([d, ...x.z]), d, { obrazek: '🧠', wzor: x.w, po: x.po || `To ${x.a.toLowerCase()}!`, podpowiedz: x.h, gest: 'glowka' });
}
export function ciagLiczb(m, co) {
  const c = ciag(m.poziom('glowka'), m.los), w = trzyLiczby(c.wynik, m.los).map(String);
  return m.pyta(co, 'Jaka liczba powinna być następna? Spróbuj odkryć regułę.', w, String(c.wynik), { ekran: tablica([['duze', `${c.liczby.join('  ')}  ?`]]), po: `${wielka(slownie(c.wynik))}! ${c.po}`, ekranPo: tablica([['duze', `${c.liczby.join('  ')}  ${c.wynik}`]]), podpowiedz: c.h, gest: 'glowka', liczba: true });
}
export function tajnySzyfr(m) {
  const s = szyfr(m.poziom('glowka'), m.los), t = tablica([['duze', s.zapis], ...(s.klucz ? [['klucz', s.klucz]] : [])]);
  return m.pyta('szyfr', s.opis, s.wybor, s.haslo, { ekran: t, wzor: '=' + uprosc(s.haslo), po: `Hasło to: ${s.haslo.toLowerCase()}!`, ekranPo: tablica([['duze', `${s.haslo} ${s.znak}`], ['male', s.zapis]]), podpowiedz: s.h, gest: 'glowka' });
}
export function wyzwanie(m) {
  const g = literaDla(m), x = m.zWorka('wyzwania', [...WYZWANIA, ...RAZEM].filter((y) => y.gr.includes(g)));
  return m.mow(`Zadanie od Pandziczka! ${x.t}`, { zrodlo: 'wyzwanie', nastroj: 'radosc', gest: 'podskok', obrazek: x.o, zadanie: true, czeka: { typ: 'wyzwanie', wybor: [{ n: 'Biorę to! 💪', tak: 1 }, { n: 'Inne zadanie 🔁', inne: 1 }] } });
}
export function wyzwanieWToku(m, c, tekst, dotyk) {
  const u = uprosc(tekst); if (dotyk?.inne || /\b(inne|inny|kolejne|nastepne|zmien)\b/.test(u)) return wyzwanie(m);
  if (dotyk?.tak || /\b(biore|tak|dobra|dobrze|jasne|ok|okej|zrobie|robie|robimy|pewnie)\b/.test(u)) return m.mow('Super! To odkładamy ekran i do dzieła. Trzymam łapki!', { zrodlo: 'wyzwanie', nastroj: 'duma', gest: 'brawo' });
  if (odmowa(u.split(' '))) return m.mow('W porządku! Może innym razem.', { zrodlo: 'wyzwanie', nastroj: 'pogoda', gest: 'kiwnij' });
  if (/\b(zrobion|gotow|udalo|skonczon|juz)/.test(u)) return m.mow('Ale tempo! Brawo za ruszenie z miejsca. Pochwal się tym komuś w domu!', { zrodlo: 'wyzwanie', nastroj: 'duma', gest: 'brawo' }); return null;
}

// ------------------------------------------------------------------ „skąd to wiesz?”

const SKAD_WIESZ = /^(a |ale |no |pandziczku |to |ej )*((skad|z czego) (ty )?(to |o tym |tyle |te rzeczy )?(to )?(wiesz|masz|bierzesz|sie (tego )?(dowiedziales|nauczyles))( to| te informacje| takie informacje| to wszystko| tyle)?|(jestes |na )?(tego )?pew(ien|no)( tego)?|kto ci to powiedzial|gdzie to (sprawdziles|przeczytales)|(podaj |jakie (masz |jest )?(na to )?)?zrodlo|(czy )?to (jest )?(na pewno |naprawde |serio )?prawda|(na pewno|naprawde|serio) (to )?prawda|sprawdziles to|skad to wiadomo)( pandziczku)?$/;
/** „Skąd to wiesz?” W zabawie „prawda czy fałsz” samo „to prawda” jest odpowiedzią, nie pytaniem o źródło. */
export const pytaSkad = (u, czeka) => { const t = u.replace(/[?!.]/g, '').trim(); return SKAD_WIESZ.test(t) && !(czeka?.typ === 'prawda' && /^(to |na pewno |naprawde |serio )*prawda$/.test(t)); };
const nazwaZrodla = (k) => ZRODLA[k][0];
export function skadWiesz(m) {
  const z = m.ostatnie?.odp?.zrodlo || '', id = z.replace(/^[a-z-]+:/, ''), kl = (z === 'szkola' ? SKAD.szkola : z.startsWith('temat:') ? (m.nauka?.s || []).flatMap((x) => SKAD[x] || []) : /^(karta|prawda|rekord):/.test(z) ? SKAD[id] : z.startsWith('lekcja:') ? SKAD['lekcja-' + (/^regula|^pisownia/.test(id) ? 'pisownia' : id)] : z.startsWith('dom:') ? zrodlaDomu(id) : /^(je|ile|to|uwaga):/.test(z) ? SKAD[z.replace(':', '-')] : null) || [], gra = m.czeka && !m.czeka.zPytaniem && !['rozmowka', 'dalej', 'jeszcze'].includes(m.czeka.typ) ? m.czeka : null;
  const mow = (t, o = {}) => m.mow(t, { zrodlo: 'skad-wiesz', nastroj: 'duma', gest: 'kiwnij', ...o, ...(gra ? { zadanie: true, czeka: gra } : {}) });
  if (z === 'prawda') return mow('Najpierw zgaduj! Potem powiem ci, jak jest naprawdę i skąd to wiem.', { nastroj: 'smiech', gest: 'chichot' });
  if (kl.length) return mow(`${kl.length > 1 ? 'Mam na to kilka źródeł. Jedno z nich to' : 'Mam na to źródło. To'} ${nazwaZrodla(kl[0])}. Dorosły znajdzie link w swoim panelu. Super, że sprawdzasz!`, { ekran: tablica([...new Set(kl.map((k) => nazwaZrodla(k).split(',')[0]))].slice(0, 3).map((n) => ['male', `📚 ${wielka(n)}`])) });
  if (/^(karta|prawda|dom|je|ile|to|uwaga):/.test(z)) return mow('Mam to w swojej książeczce z odpowiedziami, ale bez zapisanego źródła. Sprawdźcie to razem z kimś dorosłym w encyklopedii. Może mnie na czymś złapiesz?', { nastroj: 'pogoda', gest: 'glowka' });
  if (/^(stolice|flagi|atlas|globus|znajdz)$/.test(z)) return mow(SKAD_ATLAS, { ekran: tablica([['male', '🌍 Natural Earth'], ['male', '🏛️ Wikidata'], ['male', '🚩 Wikimedia Commons']]) });
  if (/^(odcinek|o-mnie|bajka|quiz|odcinki)/.test(z)) return mow('To z moich własnych przygód! Są zmyślone, bo jestem bajkową postacią. Ale o sobie wiem najwięcej!', { nastroj: 'smiech', gest: 'chichot' });
  if (z === 'model') return mow('To ułożył program AI, który siedzi w domowym komputerze. On czasem się myli, nawet gdy brzmi mądrze. Ważne rzeczy sprawdzaj z kimś dorosłym albo w encyklopedii!', { nastroj: 'pogoda', gest: 'glowka' });
  if (z === 'lekcja:przeciwne' || z === 'lekcja:czesc-mowy') return mow('Mam to w swojej książeczce ze słowami. Sprawdźcie to razem z kimś dorosłym w słowniku!');
  if (z.startsWith('temat:') && !/^temat:[pms]-ang/.test(z) && TEMAT[z.slice(6).split('@')[0]]?.przedmiot !== 'mat') return mow('Mam to w swojej książeczce z zadaniami. Sprawdźcie to razem z kimś dorosłym w podręczniku!');
  if (/^temat:[pms]-ang/.test(z)) return mow('Mam to w swoim słowniczku. Sprawdźcie to razem z kimś dorosłym w słowniku!');
  if (z === 'dyktando') return mow('Słowa i zasady mam ze słownika. Najlepsze źródło to Słownik ortograficzny PWN. Zajrzyjcie do niego razem z kimś dorosłym!');
  if (/^(matematyka|liczymy|liczenie|tabliczka|lamiglowka|szyfr)$|^(lekcja|temat):/.test(z)) return mow('To policzyłem krok po kroku, jak kalkulator. Możesz sprawdzić na kartce, czy się nie mylę!');
  if (/^(zegar|kalendarz)$/.test(z)) return mow('To wiem z zegara w tym urządzeniu. Jeśli zegar jest źle ustawiony, ja też się pomylę!');
  return mow('Część odpowiedzi przygotowali dla mnie ludzie, a część układa program AI. Mogę się mylić, więc ważne rzeczy sprawdzaj z kimś dorosłym.', { nastroj: 'pogoda' });
}
