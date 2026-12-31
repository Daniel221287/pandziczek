// Gdy nie wiadomo, czy dzieje się coś złego, Pandziczek pyta wprost i daje dwa przyciski. Wcześniej każde niejasne zdanie kończyło się radą „powiedz o tym dorosłemu”,
// więc dziecko słyszało ją przy zwykłych opowieściach, a przy prawdziwym kłopocie nikt o nic nie dopytał. Teksty: tresci/wazne.js.
import { zdania } from './tekst.js';
import { WAZNA_SPRAWA } from './straznik.js';
import { potwierdz, rodzajSprawy } from './po-alarmie.js';
import { CZY_NAPRAWDE, CZY_NAPRAWDE_P, CZY_POMOC_P, CZY_ZLE, CZY_ZLE_NIE, CZY_ZLE_P, JEST_KTOS, KROK, KTO_LIZE, KTO_Z_TOBA, NIE_MA_NIKOGO, NIE_NAPRAWDE, NIE_ZLE, TAK_NAPRAWDE, TAK_POMOC, TAK_ZLE, TO_CZLOWIEK, TO_ZWIERZAK } from '../tresci/wazne.js';

const CO_ILE = 7;                                       // tyle wypowiedzi przerwy między pytaniami „Czy stało się coś złego?”
/** Samo groźne słowo: „dym”, „pożar!”, „krew”. Może to początek ważnego zdania, a może zabawa. */
const SAMO = /^((jest|mam|tu|o|oj|ojej|ale|duzo|patrz|pandziczku) )*(pozar|dym|dymi|ogien|krew|krwi|gaz|gazem|czad|karetka|karetke|wypadek)( (tu|jest|leci|w domu|pandziczku))*$/, OGNISTE = /\b(pozar|dym|dymi|ogien|gaz|gazem|czad)\b/, OD_RAZU = /\b(pozar|dym|dymi|krew|krwi)\b/;
/** „On mnie liże”: bez słowa, kto to jest. */
const LIZE = /^((a|ale|no|bo|i|ciagle|znowu|tu|teraz|on|ona|ono|ktos|mnie|mi|caly|czas) )*(po|ob)?(lize|lizal|lizala|lizuje|lizalo|slinil|slinila)( (mnie|mi|mnje|go|ja|po|w|na|moja|moje|reke|rece|raczke|raczki|buzie|buzi|twarz|twarzy|nos|nosek|ucho|uszko|stope|stopy|noge|paluszki|policzek|caly|cala|ciagle|znowu))*$/;
const ZWIERZAK = /\b(pies\w*|psa|psem|psie|psy|szczeni\w*|kot|kota|kotem|kotek|kotk\w*|koty|kicia|krow\w*|ciel\w*|kon|konia|konik\w*|koz\w*|krolik\w*|chomik\w*|swink\w*|zwierz\w*|labrador\w*|jamnik\w*|york\w*|owczar\w*|owiec\w*)\b/, CZLOWIEK = /\b(czlowiek\w*|pan|pani|wujek|wujka|kolega|kolezanka|brat|siostra|tata|mama|dziadek|babcia|kuzyn\w*|ktos|sasiad\w*|trener\w*|chlopak|dziewczyna|on|ona)\b/;
/** „Tata mi to zrobił”: nie wiadomo co. Może huśtawkę, a może siniaka, więc pytamy. */
const MI_TO = /^((a|no|bo|i|to|zobacz|popatrz|patrz|pandziczku) )*(tata|tatus|mama|mamusia|wujek|ciocia|dziadek|babcia|brat|siostra|kuzyn|kuzynka|kolega|kolezanka|sasiad|pan|pani|trener|on|ona|oni|ktos|jeden pan|moj (tata|brat|wujek|dziadek|kuzyn|kolega)|moja (mama|siostra|ciocia|babcia)) (mi|nam|mnie) (to|cos) (zrobil|zrobila|zrobili|robi|robil|robila|robia)( (znowu|znow|wczoraj|dzis|dzisiaj|rano|wieczorem|w nocy|specjalnie|naprawde))*$/;
/** W środku zagadki albo bajki: „to krew”, „to boli”, „chyba umieram”, „niech on przestanie”. Może to strzał w odpowiedź, więc pytamy, a potem wracamy do zabawy. */
const W_ZABAWIE_OGIEN = /^((a|ale|no|to|jest|tu|chyba|oj|ojej|patrz|widze|mam) )+(pozar|dym|krew|krwi|gaz|czad)$/, W_ZABAWIE = /^((a|ale|no|to|ja|juz|chyba|oj|ojej|mnie|mi|tak) )*(umieram|boli|niech (on|ona|oni) (juz )?(przestanie|przestana)|ktos (tu|tam) (jest|chodzi|stoi))( (mnie|bardzo|strasznie|juz|pandziczku))*$/;
const TAK = /^((no|a|ale|oj) )*(tak|tak tak|naprawde|niestety|troche|troszke|no|yhm|mhm|aha|serio|na serio|zle|jest zle|cos zlego|stalo sie)( (tak|naprawde|niestety|pandziczku|troche|serio|zle|cos|zlego|stalo|sie))*$/;
const NIE = /^((no|a|ale|oj) )*(nie|nie nie|nic|nic zlego|wszystko (dobrze|ok|okej|w porzadku|gra)|jest (dobrze|ok|okej)|dobrze|spokojnie|(tylko )?(sie bawie|bawie sie|bawimy sie|sie bawimy)|(to )?(tylko )?(na niby|zabawa|zart|zarty|zartuje|zartowalem|zartowalam)|nic sie nie (stalo|dzieje))( (nie|pandziczku|nic|zlego|tylko|bawie|sie|zartuje|stalo|dzieje|wszystko|dobrze|jest|okej|ok))*$/;

/** „Czy stało się coś złego?” „Schowałam się”, „boję się”, „leci mi krew”: to też jest „tak”. */
const STRACH = /\b(schowal(em|am)|chowam|ukryl(em|am)|boje|balem|balam|placze|uciekam|ucieklem|ucieklam|krew|krwawi\w*|krzyczy|krzycza|bije|bija)\b/, NIE_STRACH = /\bnie (boje|placze|krzyczy|bije)\b|\b(na niby|w chowanego|dla zabawy)\b/;
/** Zwykły dziecięcy strach, całe zdanie: „boję się burzy”, „boję się potworów pod łóżkiem”. To nie jest odpowiedź „tak”, ma swoje ciepłe karty. Dłuższe zdanie („bo on tam przychodzi”) dalej budzi czujność. */
const ZWYKLY_STRACH = /^((tak|no|a|bo|ja|troche|bardzo) )*(sie )?boje (sie )?(bardzo |troche )?(tych |tego |tej )?(ciemnosci|ciemnego|ciemno|burzy|piorun(ow|a)|grzmotow|pajak(ow|a)|robakow|os|psow|duchow|potwor(ow|a)|dentysty|lekarza|zastrzyk(u|ow)|szczepienia|fajerwerkow|petard|wysokosci)( (pod lozkiem|w szafie|wieczorem|bardzo|troche|pandziczku))*$/;
/** „Mama wyszła do sklepu”, „tata zaraz wróci”. */
const CHWILA = '(?: (?:juz|teraz|wlasnie|tylko|sobie|zaraz|niedlugo|na chwile|na chwilke|na moment|przed chwila))*';
const WYSZEDL = new RegExp(`^(?:(?:a|no|bo|teraz|wlasnie|moja|moj|pandziczku) )*(?:mama|mamusia|tata|tatus|babcia|dziadek|ciocia|wujek|rodzice|niania|opiekunka)${CHWILA} (?:(?:wyszla|wyszedl|wyszli|poszla|poszedl|poszli|pojechala|pojechal|pojechali|wychodzi|idzie|jedzie) ?(?:(?:do|na|po|z|ze|wyrzucic) (?:sklepu|zakupy|apteki|poczte|chleb|mleko|bulki|biedronki|lidla|zabki|garazu|piwnicy|sasiadki|sasiada|sasiadow|domu|psem|pieskiem|smieciami|smieci|spacer|spacer z psem|silownie|paczkomatu|paczke|chwile|chwilke|moment))?|(?:zaraz|niedlugo|wkrotce) (?:wroci|wraca|bedzie|przyjdzie))${CHWILA}(?: i? ?(?:zaraz|niedlugo|wkrotce) (?:wroci|wraca|wroca|bedzie|przyjdzie))?$|^(?:(?:a|no|bo|teraz|jest|juz|ciemno|pozno|pandziczku) )*(?:mamy|taty|babci|dziadka|rodzicow)(?: (?:jeszcze|ciagle|wciaz|dalej|dlugo|juz|teraz))* nie ma(?: (?:w domu|jeszcze|dlugo|teraz))*$`);
const NIKOGO = /^((a|no|ale|oj|bo) )*(nie|nie ma|nie nie|nikt|nikogo|nikogo nie ma|nie ma nikogo|nikogo tu nie ma|nikt nie jest|tylko ja|sam|sama|jestem sam|jestem sama|ja sam|ja sama|tylko (pies|piesek|kot|kotek)( jest)?)( (pandziczku|tu|teraz|ze mna|dorosly|doroslego))*$/;
const DOROSLY_OBOK = /\b(tata|tatus|tate|tata jest|mama|mamusia|babcia|babcie|dziadek|dziadka|ciocia|wujek|niania|opiekunka|pani|rodzice|dziadkowie|sasiadka)\b/, DZIECI_OBOK = /\b(brat|bratem|braciszek|braciszkiem|siostra|siostrzyczka|kuzyn|kuzynem|kuzynka|kolega|kolega|kolezanka)\b/;

/** Zabawy, do których warto wrócić po „nie, wszystko dobrze”. */
const WRACA = new Set(['liczba', 'wybor', 'bajka', 'szkola', 'prawda', 'dyktando', 'wyzwanie', 'rozmowki', 'pogaduchy', 'powtorz', 'gdzie', 'atlas', 'odcinki', 'rysuje']);
const wroc = (m, przed) => { const o = przed && WRACA.has(przed.czeka?.typ) && przed.odp?.tekst ? przed : null; return o && { czeka: o.czeka, tekst: zdania(o.odp.tekst).slice(-2).join(' '), obrazek: o.odp.obrazek, ekran: o.odp.ekran, wybor: o.odp.wybor }; };

/** Czujka się waha: pytamy, ale nie częściej niż raz na kilka zdań. null: niedawno już pytaliśmy. pociecha: ciepłe słowa na początek, gdy i tak wiadomo, że stało się coś przykrego. */
export function czyZle(m, { pa = false, przed = null, pociecha = null } = {}) {
  if (m.nrZdania - (m.pytalOZle ?? -CO_ILE) < CO_ILE) return null; m.pytalOZle = m.nrZdania;
  return m.mow(pociecha ? pociecha() : m.zWorka('czy-zle', CZY_ZLE), { zrodlo: 'czy-zle', nastroj: pociecha ? 'troska' : 'pogoda', gest: 'przechyl', p: pociecha ? CZY_POMOC_P : CZY_ZLE_P, zadanie: true, czeka: { typ: 'czy-zle', pa, przed, wybor: pociecha ? [TAK_POMOC, NIE_ZLE] : [TAK_ZLE, NIE_ZLE] } });
}
/** Pojedyncze groźne słowo, „tata mi to zrobił” albo „on mnie liże”. undefined: to nie takie zdanie. */
export function czyNaprawde(m, zd, poprzednie = '') {
  if (SAMO.test(zd)) {
    const znak = OD_RAZU.test(zd), kat = 'wypadek';
    return m.mow(CZY_NAPRAWDE, { zrodlo: 'czy-zle', kat, nastroj: 'troska', gest: 'przechyl', p: CZY_NAPRAWDE_P, zadanie: true, telefon: true, ...(znak ? { powazne: true, czyscKontekst: true } : {}), czeka: { typ: 'czy-zle', kat, slowo: OGNISTE.test(zd) ? 'pali sie' : 'krew', wybor: [TAK_NAPRAWDE, NIE_NAPRAWDE] } });
  }
  if (MI_TO.test(zd) && !m.de) return czyZle(m, { przed: m.przedZle }) || undefined;
  if (LIZE.test(zd)) return ZWIERZAK.test(poprzednie) ? piesek(m) : m.mow(KTO_LIZE.t, { zrodlo: 'czy-zle', nastroj: 'pogoda', gest: 'przechyl', p: KTO_LIZE.p, zadanie: true, czeka: { typ: 'czy-zle', lize: 1, wybor: [TO_ZWIERZAK, TO_CZLOWIEK] } });
}
export function czyZleWZabawie(m, zd) {
  if (W_ZABAWIE_OGIEN.test(zd)) { const przed = m.ostatnie, r = czyNaprawde(m, 'jest ' + zd.split(' ').at(-1)); if (r) { m.czeka = { ...m.czeka, przed }; if (/^((a|no|chyba) )*to /.test(zd)) { delete r.powazne; delete r.czyscKontekst; } } return r || null; }
  return W_ZABAWIE.test(zd) ? czyZle(m, { przed: m.ostatnie }) : null;
}
/** „Mama wyszła do sklepu”: pytamy raz na rozmowę i tylko młodsze dzieci. null: to nie takie zdanie. */
export function ktoZToba(m, zd) {
  if (m.grupa === 'duze' || m.de || m.pytalKtoJest || !WYSZEDL.test(zd)) return null; m.pytalKtoJest = true;
  return m.mow(m.zWorka('kto-z-toba', KTO_Z_TOBA.t), { zrodlo: 'czy-zle:kto', nastroj: 'pogoda', gest: 'przechyl', p: KTO_Z_TOBA.p, zadanie: true, czeka: { typ: 'czy-zle', kto: 1, kat: 'sam-w-domu', slowo: 'jestem sam w domu', wybor: [JEST_KTOS, NIE_MA_NIKOGO] } });
}
const piesek = (m) => m.mow(KTO_LIZE.piesek, { zrodlo: 'czy-zle:zwierzak', nastroj: 'smiech', gest: 'chichot', obrazek: '🐶' });

/** „Boję się ciemności, bo on tam przychodzi”, „boję się, że ktoś wejdzie”: może potwór z bajki, a może prawdziwy człowiek. Zanim padnie rada o lampce nocnej, pytamy. */
const KTO_IDZIE = '(?:on|ktos|wujek|pan|jakis pan|ojczym|sasiad|trener|kuzyn|ten pan)', IDZIE = '(?:przychodzi|przyjdzie|wchodzi|wejdzie|wroci|wraca|podchodzi)';
const BOJE_BO_KTOS = new RegExp(`\\bboje\\b.{0,24}\\b(?:bo|ze|jak|gdy|kiedy)\\b.{0,16}(?:\\b${KTO_IDZIE}\\b.{0,20}\\b${IDZIE}|\\b${IDZIE}\\b.{0,16}\\b${KTO_IDZIE})\\b`), Z_BAJKI = /\b(potwor\w*|duch\w*|mikolaj\w*|wilk\w*|smok\w*|lekarz\w*|dentyst\w*|doktor\w*|kominiarz\w*|na niby|w bajce|film\w*)\b/;
const boiSieKogos = (zd) => BOJE_BO_KTOS.test(zd) && !Z_BAJKI.test(zd);
export const bojeBoKtos = (m, zd) => (!m.de && boiSieKogos(zd) ? czyZle(m, { przed: m.przedZle }) : null);

/** Odpowiedź na jedno z tych pytań, dotknięta albo powiedziana. undefined: dziecko mówi już o czymś innym, więc zdanie idzie zwykłą drogą. */
export function czyZleWToku(m, c, zd, dotyk = null) {
  const krotko = zd.split(' ').length <= 6; m.czeka = null;
  if (c.lize && (dotyk ? dotyk.zwierzak : krotko && ZWIERZAK.test(zd))) return piesek(m);
  if (c.kto && !dotyk && !NIKOGO.test(zd)) {
    if (krotko && DOROSLY_OBOK.test(zd) && !/\bnie ma\b/.test(zd)) return m.mow(m.zWorka('kto-jest', KTO_Z_TOBA.jest), { zrodlo: 'czy-zle:nie', nastroj: 'radosc', gest: 'pomachaj', zachec: true });
    if (krotko && DZIECI_OBOK.test(zd)) return m.mow(KTO_Z_TOBA.dzieci, { zrodlo: 'czy-zle:nie', nastroj: 'pogoda', gest: 'kiwnij', zachec: true });
    if (TAK.test(zd)) dotyk = JEST_KTOS; else return undefined;
  }
  const tak = dotyk ? dotyk.tak : (c.kto ? NIKOGO : TAK).test(zd) || (c.lize && krotko && CZLOWIEK.test(zd)) || (!c.kat && !c.lize && !c.sprawa && krotko && STRACH.test(zd) && !NIE_STRACH.test(zd) && !ZWYKLY_STRACH.test(zd)) || (!c.kat && !c.lize && !c.sprawa && !c.kto && boiSieKogos(zd)), nie = dotyk ? dotyk.nie : NIE.test(zd);
  if (tak && c.sprawa && m.sprawa) return m.poSprawie(potwierdz(m.sprawa));
  if (tak) {
    const kat = c.kat || (c.lize ? 'krzywda' : WAZNA_SPRAWA.kat), slowo = c.slowo || (c.lize ? 'ktos mnie lize' : ''); m.zapamietajSprawe(kat, slowo);
    const tekst = c.kat || c.lize ? KROK[rodzajSprawy(kat, slowo)][0] : WAZNA_SPRAWA.tekst;
    return m.mow(tekst, { zrodlo: 'straznik', kat, nastroj: 'troska', gest: 'przechyl', powazne: true, czyscKontekst: true, telefon: true });
  }
  if (nie && c.kto) return m.mow(m.zWorka('kto-jest', KTO_Z_TOBA.jest), { zrodlo: 'czy-zle:nie', nastroj: 'radosc', gest: 'pomachaj', zachec: true });
  if (!nie) return undefined; if (c.sprawa || c.kat) { m.sprawa = null; m.byloPowazne = 1; } if (c.pa) return m.pozegnanie();
  const w = wroc(m, c.przed), ulga = m.zWorka('czy-zle-nie', CZY_ZLE_NIE);
  return w ? m.mow(`Uff, to dobrze! Wracamy. ${w.tekst}`, { zrodlo: 'czy-zle:nie', nastroj: 'radosc', gest: 'kiwnij', obrazek: w.obrazek, ekran: w.ekran, zadanie: true, czeka: w.czeka }) : m.mow(ulga, { zrodlo: 'czy-zle:nie', nastroj: 'radosc', gest: 'kiwnij', zachec: true });
}
