// Dobry kolega pamięta, co się do niego mówi: dziecko powie, że ma pieska Burka, a Pandziczek potem sam zapyta: „A co tam u Burka?”.
// Zapamiętuje tylko nazwy z naszych tabel (codzienne.js) i imię zwierzaka, nigdy całe zdania, imiona ludzi, zdrowie ani trudne sprawy.
// Pamięć trwa jedną rozmowę. Dłużej, w profilu dziecka, zostaje tylko to, na co osobno zgodził się dorosły (dzieci.js, pole „drobiazgi”).
import { uprosc } from './tekst.js';
import { czysteImie } from './dzieci.js';
import { RODZAJE, swiezeDrobiazgi } from './drobiazgi.js';
import { sprawdzWejscie } from './straznik.js';
import { WIERSZE } from './codzienne.js';
import { BEZ_IMIENIA, IMION_LUDZI, NIE_ZNAM_IMIENIA, NOWE_IMIE, PAMIETAM_IMIE, WRACA, WSTEP, WYMIANY } from '../tresci/kolega.js';

const zbior = (t) => new Set(t.split(' '));
/** Zwierzak domowy: [jak go nazywa dziecko, odmiana do podstawienia: kto, kogo, z kim, komu]. */
const GATUNKI = {
  piesek: ['pies(?:ek|ka|kiem)?|psa|szczeniak\\w*|suczk\\w*|suni\\w*', ['pies', 'psa', 'psem', 'psu']], kotek: ['kot(?:a|ek|ka|ke|em|kiem)?|kociak\\w*|kici\\w*', ['kot', 'kota', 'kotem', 'kotu']],
  chomik: ['chomi\\w*', ['chomik', 'chomika', 'chomikiem', 'chomikowi']], krolik: ['kroli\\w*', ['królik', 'królika', 'królikiem', 'królikowi']], 'swinka-morska': ['swink[aei]\\w*(?: morsk\\w+)?', ['świnka', 'świnkę', 'świnką', 'śwince']],
  papuga: ['papu[gzż]\\w*', ['papuga', 'papugę', 'papugą', 'papudze']], zolw: ['zolw\\w*', ['żółw', 'żółwia', 'żółwiem', 'żółwiowi']], rybki: ['ryb(?:ka|ke|ki)', ['rybka', 'rybkę', 'rybką', 'rybce']],
};
const JAKI_GATUNEK = Object.entries(GATUNKI).map(([id, [w]]) => [id, new RegExp(`^(?:${w})$`)]), ZWIERZ = Object.values(GATUNKI).map((g) => g[0]).join('|');
const gatunek = (slowo) => JAKI_GATUNEK.find(([, r]) => r.test(slowo))?.[0] || null;
/** Zajęcia, które warto podsunąć zamiast ekranu. W tabeli czynności nie mają nazwy na głos, więc jest tutaj. */
const ZAJECIA = { rysowanie: 'rysowanie', malowanie: 'malowanie', wycinanie: 'wycinanie', lepienie: 'lepienie', bieganie: 'bieganie', skakanie: 'skakanie', spiewanie: 'śpiewanie', majsterkowanie: 'majsterkowanie' };
const ZABAWKI = zbior('rower hulajnoga rolki deskorolka lyzwy narty sanki pilka lalka mis pluszak jednorozec smok dinozaur klocki puzzle autko zdalnie-sterowane-auto kolejka koparka traktor ciezarowka robot latawiec gra-planszowa karty trampolina figurki domek-dla-lalek kuchenka-dla-lalek banki-mydlane zestaw-lekarza');
const WYPRAWY = zbior('park plac-zabaw basen kino teatr zoo cyrk las morze plaza gory jezioro muzeum boisko lodowisko mecz wycieczka sala-zabaw wesole-miasteczko wies ognisko');
const WIERSZ = new Map(WIERSZE.map((w) => [w.kat + ':' + w.id, w])), ILE = 12;

/** Jakiego rodzaju to wspomnienie? null: nie warto do tego wracać. */
function rodzaj({ co, w }) {
  if (w.kat === 'zwierzaki') return GATUNKI[w.id] && ['ma', 'dostal'].includes(co) ? 'zwierzak' : co === 'spotkal' && !/^(?:mrowki|pajak|dzik)$/.test(w.id) ? 'spotkanie' : null;
  if (w.kat === 'jedzenie') return co === 'lubi' ? 'jedzonko' : co === 'zrobil' ? 'pychota' : null;
  if (w.kat === 'czynnosci') return co === 'lubi' && ZAJECIA[w.id] ? 'zajecie' : null;
  if (w.kat === 'rzeczy') return ZABAWKI.has(w.id) && ['ma', 'dostal', 'bawi', 'lubi'].includes(co) ? 'zabawka' : null;
  if (w.kat === 'miejsca') return WYPRAWY.has(w.id) ? (co === 'byl' ? 'wyprawa' : co === 'idzie' ? 'plany' : null) : null;
  return null;
}
const nazwaZ = (x) => { const [kat, id] = x.klucz.split(':'), w = WIERSZ.get(x.klucz); return kat === 'czynnosci' ? ZAJECIA[id] : (w?.n || '').toLocaleLowerCase('pl'); };
/** „piesek Burek”, „lubi: pierogi”: dla rodzica. */
export function opisDrobiazgu(x) { const n = nazwaZ(x); return { zwierzak: `Zwierzak: ${n}${x.mian || x.dop ? `, imię: ${x.mian || x.dop}` : ''}`, jedzonko: `Lubi jeść: ${n}`, zajecie: `Lubi: ${n}`, zabawka: `Zabawa: ${n}` }[x.rodz] || n; }
/** Na dłużej zostaje tylko to, co się szybko nie zestarzeje (drobiazgi.js). Wyprawa i obiad to sprawa jednego dnia. */
const NIE_IMIE = /^(?:nie|tak|no|nic|nikt|wiem|jeszcze|zapomnial\w*|pamietam|on|ona|ono|ma|jest|to|co|kto|jak|bo|ale|a|i|maly|mala|duzy|duza|nowy|nowa|czarny|czarna|bialy|biala|rudy|ruda|szary|szara|ladny|ladna|fajny|fajna|piesek|pies|kot|kotek|chomik|krolik|mama|mamy|tata|taty|babcia|babci|dziadek|brat|siostra|dzisiaj|wczoraj|teraz|bardzo|juz|domu|od|dla|z|w|na|u|chory|chora|umarl\w*|zdechl\w*|zyje|uciekl\w*|zgubil\w*|glodny|zmeczony|smutny|super|tez|tylko|dwa|dwie|trzy|stop|dosc|koniec|starczy|przestan|cicho|czekaj|poczekaj|pomoc|pomocy|ratunku|czesc|hej|pa|siku|zagadka|bajka|gra|dalej)$/;
const imieZwierzaka = (s) => { const i = czysteImie(s); return i && !/[ -]/.test(i) && i.length <= 14 && !NIE_IMIE.test(uprosc(i)) && !sprawdzWejscie(i) ? i : ''; };
const L = '\\p{L}+', SKAD = new RegExp(`^(?:(?:a|no|bo|wiesz|mamo|tato|pandziczku|ja|moj|moja|nasz|nasza|ten|ta|maly|mala|nowy|nowa|mam|mamy|to|jest|swojego|mojego|malego|mala) )*(${ZWIERZ})(?: i| ktory| ktora| on| ona)* (?:(?:ma na imie|nazywa sie|wabi sie|wola sie) )(${'[a-z]+'})$`);
const BEZ_ZWIERZAKA = /^(?:(?:a|no|bo|i|on|ona|ten|ta|to|moj|moja) )*(?:ma na imie|nazywa sie|wabi sie|nazwalem go|nazwalam go|nazwalem ja|nazwalam ja|nazwalismy go|nazwalismy ja) ([a-z]+)$/;
const OD_RAZU = new RegExp(`^(?:(?:a|no|bo|ja|wiesz|mam|mamy|to|jest|moj|moja|nasz|nasza|mojego|naszego|swojego|malego|mala|male) )+(${ZWIERZ}) ([a-z]+)$`);
const SAMO_IMIE = /^(?:(?:a|no|to|on|ona|jest|ma na imie|nazywa sie|wabi sie) )*([a-z]+)$/;
const JAK_MA = new RegExp(`^(?:(?:a|pandziczku|wiesz|pamietasz|powiedz|zgadnij|czy) )*jak (?:ma na imie|sie nazywa|nazywa sie|wabi sie|sie wabi) (?:moj|moja|nasz|nasza) (${ZWIERZ})$`), PAMIETASZ = new RegExp(`^(?:(?:a|pandziczku|czy) )*pamietasz (?:o )?(?:moj\\w*|nasz\\w*) (${ZWIERZ})$`);
const JAK_BLISKI = /^(?:(?:a|pandziczku|wiesz|pamietasz|powiedz|zgadnij|czy) )*jak (?:ma na imie|sie nazywa|nazywa sie) (?:moj|moja|nasz|nasza) (?:(?:mlodszy|mlodsza|starszy|starsza) )?(?:brat|braciszek|siostra|siostrzyczka|mama|tata|babcia|dziadek|ciocia|wujek|kuzyn|kuzynka|kolega|kolezanka|przyjaciel|przyjaciolka|pani)$/;
/** To samo słowo z ogonkami i wielką literą, jak je zapisał słuch albo dorosły. */
const zOgonkami = (tekst, goly) => [...tekst.matchAll(new RegExp(L, 'gu'))].map((x) => x[0]).reverse().find((x) => uprosc(x) === goly) || goly;

/** Zwierzaka już nie ma w domu. */
const NIE_MA_GO = /\b(umar\w*|umrz\w*|zdech\w*|nie zyje|uspi\w*|zgin\w*|zagin\w*|uciek\w*|zgubil\w*|przejech\w*|potraci\w*|odda(?:l|la|li|lismy)|oddac|nie ma (?:juz|go|jej))\b/, SMUTNE = new RegExp(NIE_MA_GO.source + '|\\b(?:chor\\w*|zachorowal\\w*|weterynarz\\w*|boli|krwawi|zlamal\\w*|kuleje|wymiotuje|nie (?:rusza|wstaje|oddycha|je)|wpad(?:l|la) pod|bij[ae]\\w*|bil\\w*|kopi[ea]\\w*|kopn\\w*|krzywdz\\w*|dusi\\w*|smutn\\w*)\\b');

// Krótkie odpowiedzi, które bez kontekstu zaczynają odrębny temat.
// Całe zdanie musi pasować do pytania. Pytania o fakty i zmiana tematu pozostają dostępne.
const KROTKO = {
  jablko: /^(?:chrup(?: chrup){0,2}|o (?:chrupaniu|jablkach|jablku|sadzie)|(?:odglosy|dzwieki) chrupania)$/,
  kukurydza: /^o (?:kosmosie|planetach|rakietach|gwiazdach)$/,
  wycinanie: /^(?:piracki skarb|skarb(?: piratow| pirata)?|zloto piratow)$/,
  lyzwy: /^(?:(?:male|duze|wielkie|czerwone) )?(?:serce|serduszko)$/,
  smok: /^(?:(?:mydlane|kolorowe) )?banki(?: mydlane)?$/,
  trampolina: /^(?:plum|plusk|chlup|kap)(?: (?:plum|plusk|chlup|kap)){0,2}$/,
  gory: /^(?:halo|czesc|hej)(?: pando| pandziu| pandziczku| misiek)?$/,
  lodowisko: /^(?:mis|niedzwiedz)(?: polarny| bialy)?$/,
  slimak: /^(?:(?:male|malutkie|wielkie|cieple) )?(?:kapcie|buty|kalosze)$/,
  wrona: /^o (?:(?:wielkim|malym|zoltym) )?(?:serze|chlebie|ziarnie)$/,
  bocian: /^(?:rozowy )?flaming(?:i)?$/,
};

export class Kolega {
  constructor(m) { this.m = m; this.lista = swiezeDrobiazgi(m.dziecko?.drobiazgi ? m.dziecko.wie : [], m.teraz()).filter((x) => WIERSZ.has(x.klucz)).map((x) => ({ ...x, stare: true })); }
  #dzis() { const d = this.m.teraz(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
  #zapisz() { const d = this.m.dziecko; if (d?.drobiazgi) this.m.dzieci?.zapiszDrobiazgi?.(d.id, this.lista.filter((x) => RODZAJE.has(x.rodz))); }
  zwierzak(id = null) { return this.lista.findLast((x) => x.rodz === 'zwierzak' && (!id || x.klucz === 'zwierzaki:' + id)) || null; }
  #dodaj(rodz, klucz, reszta = {}) {
    const i = this.lista.findIndex((x) => x.klucz === klucz && x.rodz === rodz), stary = i < 0 ? {} : this.lista.splice(i, 1)[0];
    const x = { ...stary, rodz, klucz, ...reszta, dzien: this.#dzis(), nr: this.m.nrZdania }; delete x.stare; this.lista.push(x); if (this.lista.length > ILE) this.lista.splice(this.lista.findIndex((y) => y.rodz !== 'zwierzak'), 1);
    this.#zapisz(); return x;
  }
  /** Po odpowiedzi: czy w zdaniu było coś, do czego warto wrócić? Woła to Mózg i tylko wtedy, gdy nie działo się nic trudnego. */
  sluchaj(zwykle) { const r = zwykle && rodzaj(zwykle); if (r) this.#dodaj(r, zwykle.w.kat + ':' + zwykle.w.id); }

  /** „Azor uciekł”, „Mia jest chora”: to samo zdanie z „pies” zamiast imienia. null: nic takiego. */
  strata(tekst) { return SMUTNE.test(uprosc(tekst)) ? this.bezImienia(tekst) : null; }
  /** Po trudnej wiadomości nie wypytujemy o zwierzaka. Gdy umarł albo uciekł, Pandziczek w ogóle o nim zapomina i nigdy sam do tego nie wróci. */
  zleWiesci(tekst, poPytaniu) {
    const z = uprosc(tekst), bez = this.bezImienia(tekst), g = poPytaniu?.id || Object.keys(GATUNKI).find((id) => uprosc(bez || tekst).split(/[^a-z]+/).some((s) => JAKI_GATUNEK.find((x) => x[0] === id)[1].test(s))), ostatni = this.zwierzak(), o = g || (ostatni && this.m.nrZdania - (ostatni.uzyte ?? ostatni.nr) <= 3 ? ostatni.klucz.split(':')[1] : null);
    if (o && NIE_MA_GO.test(z)) { this.lista = this.lista.filter((x) => x.klucz !== 'zwierzaki:' + o); this.#zapisz(); }
    for (const x of this.lista) if (x.rodz === 'zwierzak') x.uzyte = Infinity;
  }

  /** „Mój pies nazywa się Burek”, „Burek” po pytaniu o imię, „jak ma na imię mój piesek?”. null: zdanie o czymś innym. */
  imiona(tekst, zd) {
    const m = this.m, pyt = JAK_MA.exec(zd) || PAMIETASZ.exec(zd);
    if (pyt) {
      const id = gatunek(pyt[1]), x = this.zwierzak(id); if (x?.mian) return m.mow(m.zWorka('kolega-imie', PAMIETAM_IMIE).replace('{M}', x.mian), { zrodlo: 'kolega:imie', nastroj: 'radosc', gest: 'brawo', prywatne: true });
      if (x?.dop) return this.#powrot(x, ''); if (!id) return null; this.#dodaj('zwierzak', 'zwierzaki:' + id); return this.#zapytaj(NIE_ZNAM_IMIENIA.t, id);
    }
    if (JAK_BLISKI.test(zd)) return m.mow(m.zWorka('kolega-ludzie', IMION_LUDZI), { zrodlo: 'kolega:ludzie', nastroj: 'pogoda', gest: 'kiwnij' });
    const c = m.czeka?.temat === 'kolega:zwierzak' ? m.czeka : null, swiezy = this.zwierzak(), b = BEZ_ZWIERZAKA.exec(zd);
    let id = null, slowo = null, przypadek = 'mian', x = SKAD.exec(zd);
    if (x) [id, slowo] = [gatunek(x[1]), x[2]];
    else if (b && swiezy && m.nrZdania - swiezy.nr <= 2) [id, slowo] = [swiezy.klucz.split(':')[1], b[1]];
    else if ((x = OD_RAZU.exec(zd))) {
      const s = zOgonkami(tekst, x[2]); if (!/^\p{Lu}\p{Ll}/u.test(s)) return null; [id, slowo] = [gatunek(x[1]), x[2]];
      if (/^(?:a |no |bo |ja |wiesz )*mam/.test(zd)) { if (/ę$/u.test(s)) return this.#nowe(id, s.replace(/ę$/u, 'a'), 'mian'); if (/a$/.test(s)) przypadek = 'dop'; }
    } else if (c) { x = SAMO_IMIE.exec(zd); if (x) [id, slowo] = [c.id, x[1]]; if (/^(?:a |no |ale |on |ona )*(?:nie (?:ma|wiem|pamietam)|zapomnial\w*|jeszcze nie(?: ma)?|nie|nijak)(?: imienia| jeszcze)?$/.test(zd)) { const y = this.zwierzak(c.id); if (y) y.uzyte = Infinity; return m.mow(m.zWorka('kolega-bez', BEZ_IMIENIA), { zrodlo: 'kolega:bez-imienia', nastroj: 'pogoda', gest: 'kiwnij' }); } }
    return id && slowo ? this.#nowe(id, zOgonkami(tekst, slowo), przypadek) : null;
  }
  #nowe(id, imie, przypadek) {
    const i = imieZwierzaka(imie); if (!i) return null; this.#dodaj('zwierzak', 'zwierzaki:' + id, { [przypadek]: i, uzyte: undefined });
    if (przypadek === 'dop') return this.#mow('z-imieniem', NOWE_IMIE.bez, NOWE_IMIE.p, NOWE_IMIE.r, undefined, { obrazek: WIERSZ.get('zwierzaki:' + id)?.o });                 // „mam psa Burka”: mianownika nie zgadujemy
    const o = this.m.grupa === 'duze' ? 'd' : 't'; return this.#mow('nowe', NOWE_IMIE[o], NOWE_IMIE.p, NOWE_IMIE.r, (t) => t.replaceAll('{M}', i), { obrazek: WIERSZ.get('zwierzaki:' + id)?.o });
  }
  /** „Mam pieska”: dobry kolega od razu pyta o imię. k: gotowa odpowiedź o piesku (codzienne.js). */
  pytaOImie({ co, w }, k, zd = '') {
    const m = this.m; if (/\b(?:dwa|dwie|dwoje|trzy|cztery|piec|szesc|kilka|duzo|koty|kotki|psy|pieski|chomiki|kroliki|papugi|papuzki|swinki|zolwie)\b/.test(zd) || w.kat !== 'zwierzaki' || !GATUNKI[w.id] || w.id === 'rybki' || !['ma', 'dostal'].includes(co) || m.de || m.przerwane || !m.wolnoPytac()) return null;
    const x = this.zwierzak(w.id); return x?.mian || x?.dop ? null : this.#zapytaj(k.t, w.id, k.id);
  }
  #zapytaj(wstep, id, zrodlo = 'kolega:zwierzak') { return this.m.mow(wstep, { zrodlo, nastroj: 'radosc', gest: 'przechyl', p: 'Jak ma na imię?', obrazek: WIERSZ.get('zwierzaki:' + id)?.o, czeka: { typ: 'rozmowka', temat: 'kolega:zwierzak', id, r: WRACA.zwierzak.r, zPytaniem: 1 } }); }
  #mow(nazwa, t, p, r, f = (x) => x, reszta = {}) {
    const m = this.m; return m.mow(f(m.zWorka('kolega-' + nazwa, t)), { zrodlo: 'kolega:' + nazwa, nastroj: 'radosc', gest: 'kiwnij', p: p ? f(m.zWorka('kolega-p-' + nazwa, p)) : null, czeka: p ? { typ: 'rozmowka', temat: 'kolega:' + nazwa, r, zPytaniem: 1 } : null, ...reszta });
  }

  /** Rozmowa stanęła: Pandziczek sam wraca do czegoś, o czym dziecko opowiadało. null: nie ma do czego albo nie pora na to. */
  wroc(skad) {
    const m = this.m; if (skad === 'nuda') m.pytanPodRzad = Math.min(m.pytanPodRzad, 2);                 // „nudno” to prośba o temat, więc wolno zapytać jeszcze raz
    if (m.de || m.obcy || m.niepewne || m.sprawa || m.przerwane || !m.wolnoPytac() || m.nrZdania - (this.ostatnio ?? -9) < 4) return null;
    const x = this.lista.filter((y) => y.uzyte === undefined || (y.rodz === 'zwierzak' && m.nrZdania - y.uzyte > 12)).filter((y) => y.stare || m.nrZdania - y.nr >= 2 || skad === 'nuda')
      .sort((a, b) => (skad === 'nuda' ? (b.rodz === 'zajecie') - (a.rodz === 'zajecie') : 0) || !!b.mian + !!b.dop - !!a.mian - !!a.dop || (b.nr || 0) - (a.nr || 0))[0]; if (!x) return null;
    this.ostatnio = m.nrZdania; const w = WSTEP[skad], o = m.grupa === 'duze' ? 'd' : 't'; return this.#powrot(x, m.zWorka('kolega-w-' + skad, w[o]));
  }
  dopowiedz(zdanie) {
    const m = this.m, c = m.czeka;
    if (c?.typ !== 'rozmowka' || !c.tematWymiany || !KROTKO[c.tematWymiany]?.test(zdanie)) return null;
    return m.mow(c.r[0], { zrodlo: 'echo', nastroj: 'radosc', gest: 'kiwnij' });
  }
  #powrot(x, wstep) {
    x.uzyte = this.m.nrZdania; const o = this.m.grupa === 'duze' ? 'd' : 't', [kat, id] = x.klucz.split(':'), zlacz = (t) => [wstep, t].filter(Boolean).join(' '), znak = WIERSZ.get(x.klucz)?.o;
    if (x.rodz === 'zwierzak' && !x.mian && !x.dop) return this.#zapytaj(zlacz(this.m.zWorka('kolega-zwierzak', WRACA.zwierzak[o])), id);
    const nazwa = x.rodz !== 'zwierzak' ? x.rodz : x.mian ? 'imieM' : 'imieD', W = WRACA[nazwa], n = nazwaZ(x);
    // Nie wracamy tu do danych ze starszych sesji ani do imion. Oddzielny temat dla każdej riposty.
    const para = !x.stare && WYMIANY[nazwa + ':' + id];
    if (para) {
      const [tekst, p, riposta] = para, zrodlo = 'kolega:' + nazwa;
      return this.m.mow(tekst, { zrodlo, nastroj: 'radosc', gest: 'przechyl', p, obrazek: kat === 'czynnosci' ? undefined : znak,
        czeka: { typ: 'rozmowka', temat: zrodlo + ':' + id, tematWymiany: id, r: [riposta], zPytaniem: 1 } });
    }
    return this.#mow(nazwa, W[o].map(zlacz), W.p, W.r, (t) => t.replaceAll('{n}', n).replaceAll('{M}', x.mian || '').replaceAll('{D}', x.dop || ''), { obrazek: kat === 'czynnosci' ? undefined : znak, ...(x.mian || x.dop ? { prywatne: true } : {}) });
  }
  /** Na powitanie następnego dnia: samo pytanie o zwierzaka, którego imię Pandziczek zna. */
  naDzienDobry() { const x = this.lista.findLast((y) => y.stare && (y.mian || y.dop)); return x ? this.#powrot(x, '') : null; }
  /** „Burek przewrócił choinkę” ➜ „Pies przewrócił choinkę”. null: w zdaniu nie ma imienia zwierzaka. */
  bezImienia(tekst) {
    for (const x of this.lista) {
      const imie = x.mian || x.dop; if (!imie) continue; const goly = uprosc(imie), rdzen = goly.slice(0, Math.max(3, goly.length - 2)), [mian, bier, narz, cel] = GATUNKI[x.klucz.split(':')[1]][1]; let jest = false;
      const t = tekst.replace(/\p{L}+/gu, (s) => { const g = uprosc(s); if (!g.startsWith(rdzen) || g.length > goly.length + 3 || (g !== goly && !/^\p{Lu}/u.test(s))) return s; jest = true; return g === uprosc(x.mian || '') ? mian : /(em|a)$/.test(g) && /(em|ą)$/u.test(s) ? narz : /owi$/.test(g) ? cel : bier; });
      if (jest) return t;
    }
    return null;
  }
  /** „Co o mnie pamiętasz?”: uczciwa lista, najwyżej trzy rzeczy. */
  coPamieta() { return this.lista.filter((x) => RODZAJE.has(x.rodz)).slice(-3).map((x) => (x.rodz === 'zwierzak' && x.mian ? `${nazwaZ(x)} ${x.mian}` : nazwaZ(x))); }
}
