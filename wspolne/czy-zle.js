// Gdy nie wiadomo, czy dzieje się coś złego, Pandziczek pyta wprost i daje dwa przyciski. Wcześniej każde niejasne zdanie kończyło się radą „powiedz o tym dorosłemu”,
// więc dziecko słyszało ją przy zwykłych opowieściach, a przy prawdziwym kłopocie nikt o nic nie dopytał. Teksty: tresci/wazne.js.
import { zdania } from './tekst.js';
import { WAZNA_SPRAWA } from './straznik.js';
import { potwierdz, rodzajSprawy } from './po-alarmie.js';
import { CZY_NAPRAWDE, CZY_NAPRAWDE_P, CZY_POMOC_P, CZY_ZLE, CZY_ZLE_NIE, CZY_ZLE_P, KROK, KTO_LIZE, NIE_NAPRAWDE, NIE_ZLE, TAK_NAPRAWDE, TAK_POMOC, TAK_ZLE, TO_CZLOWIEK, TO_ZWIERZAK } from '../tresci/wazne.js';

const CO_ILE = 7;                                       // tyle wypowiedzi przerwy między pytaniami „Czy stało się coś złego?”
/** Samo groźne słowo: „dym”, „pożar!”, „krew”. Może to początek ważnego zdania, a może zabawa. */
const SAMO = /^((jest|mam|tu|o|oj|ojej|ale|duzo|patrz|pandziczku) )*(pozar|dym|dymi|ogien|krew|krwi|gaz|gazem|czad|karetka|karetke|wypadek)( (tu|jest|leci|w domu|pandziczku))*$/, OGNISTE = /\b(pozar|dym|dymi|ogien|gaz|gazem|czad)\b/, OD_RAZU = /\b(pozar|dym|dymi|krew|krwi)\b/;
/** „On mnie liże”: bez słowa, kto to jest. */
const LIZE = /^((a|ale|no|bo|i|ciagle|znowu|tu|teraz|on|ona|ono|ktos|mnie|mi|caly|czas) )*(po|ob)?(lize|lizal|lizala|lizuje|lizalo|slinil|slinila)( (mnie|mi|mnje|go|ja|po|w|na|moja|moje|reke|rece|raczke|raczki|buzie|buzi|twarz|twarzy|nos|nosek|ucho|uszko|stope|stopy|noge|paluszki|policzek|caly|cala|ciagle|znowu))*$/;
const ZWIERZAK = /\b(pies\w*|psa|psem|psie|psy|szczeni\w*|kot|kota|kotem|kotek|kotk\w*|koty|kicia|krow\w*|ciel\w*|kon|konia|konik\w*|koz\w*|krolik\w*|chomik\w*|swink\w*|zwierz\w*|labrador\w*|jamnik\w*|york\w*|owczar\w*|owiec\w*)\b/, CZLOWIEK = /\b(czlowiek\w*|pan|pani|wujek|wujka|kolega|kolezanka|brat|siostra|tata|mama|dziadek|babcia|kuzyn\w*|ktos|sasiad\w*|trener\w*|chlopak|dziewczyna|on|ona)\b/;
/** „Tata mi to zrobił”: nie wiadomo co. Może huśtawkę, a może siniaka, więc pytamy. */
const MI_TO = /^((a|no|bo|i|to|zobacz|popatrz|patrz|pandziczku) )*(tata|tatus|mama|mamusia|wujek|ciocia|dziadek|babcia|brat|siostra|kuzyn|kuzynka|kolega|kolezanka|sasiad|pan|pani|trener|on|ona|oni|ktos|jeden pan|moj (tata|brat|wujek|dziadek|kuzyn|kolega)|moja (mama|siostra|ciocia|babcia)) (mi|nam|mnie) (to|cos) (zrobil|zrobila|zrobili|robi|robil|robila|robia)( (znowu|znow|wczoraj|dzis|dzisiaj|rano|wieczorem|w nocy|specjalnie|naprawde))*$/;
const TAK = /^((no|a|ale|oj) )*(tak|tak tak|naprawde|niestety|troche|troszke|no|yhm|mhm|aha|serio|na serio|zle|jest zle|cos zlego|stalo sie)( (tak|naprawde|niestety|pandziczku|troche|serio|zle|cos|zlego|stalo|sie))*$/;
const NIE = /^((no|a|ale|oj) )*(nie|nie nie|nic|nic zlego|wszystko (dobrze|ok|okej|w porzadku|gra)|jest (dobrze|ok|okej)|dobrze|spokojnie|(tylko )?(sie bawie|bawie sie|bawimy sie|sie bawimy)|(to )?(tylko )?(na niby|zabawa|zart|zarty|zartuje|zartowalem|zartowalam)|nic sie nie (stalo|dzieje))( (nie|pandziczku|nic|zlego|tylko|bawie|sie|zartuje|stalo|dzieje|wszystko|dobrze|jest|okej|ok))*$/;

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
const piesek = (m) => m.mow(KTO_LIZE.piesek, { zrodlo: 'czy-zle:zwierzak', nastroj: 'smiech', gest: 'chichot', obrazek: '🐶' });

/** Odpowiedź na jedno z tych pytań, dotknięta albo powiedziana. undefined: dziecko mówi już o czymś innym, więc zdanie idzie zwykłą drogą. */
export function czyZleWToku(m, c, zd, dotyk = null) {
  const krotko = zd.split(' ').length <= 6; m.czeka = null;
  if (c.lize && (dotyk ? dotyk.zwierzak : krotko && ZWIERZAK.test(zd))) return piesek(m);
  const tak = dotyk ? dotyk.tak : TAK.test(zd) || (c.lize && krotko && CZLOWIEK.test(zd)), nie = dotyk ? dotyk.nie : NIE.test(zd);
  if (tak && c.sprawa && m.sprawa) return m.poSprawie(potwierdz(m.sprawa));
  if (tak) {
    const kat = c.kat || (c.lize ? 'krzywda' : WAZNA_SPRAWA.kat), slowo = c.slowo || (c.lize ? 'ktos mnie lize' : ''); m.zapamietajSprawe(kat, slowo);
    const tekst = c.kat || c.lize ? KROK[rodzajSprawy(kat, slowo)][0] : WAZNA_SPRAWA.tekst;
    return m.mow(tekst, { zrodlo: 'straznik', kat, nastroj: 'troska', gest: 'przechyl', powazne: true, czyscKontekst: true, telefon: true });
  }
  if (!nie) return undefined; if (c.sprawa || c.kat) { m.sprawa = null; m.byloPowazne = 1; } if (c.pa) return m.pozegnanie();
  const w = wroc(m, c.przed), ulga = m.zWorka('czy-zle-nie', CZY_ZLE_NIE);
  return w ? m.mow(`Uff, to dobrze! Wracamy. ${w.tekst}`, { zrodlo: 'czy-zle:nie', nastroj: 'radosc', gest: 'kiwnij', obrazek: w.obrazek, ekran: w.ekran, zadanie: true, czeka: w.czeka }) : m.mow(ulga, { zrodlo: 'czy-zle:nie', nastroj: 'radosc', gest: 'kiwnij', zachec: true });
}
