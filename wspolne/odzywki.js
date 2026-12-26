// Krótkie odzywki: „poczekaj”, „to za trudne”, „daj inną”, „naprawdę?”. Dziecko mówi je w każdej zabawie, więc nigdy nie są złą odpowiedzią.
import { ODZYWKI } from '../tresci/zabawy.js';
import { doroslej } from '../tresci/glebiej.js';
import { DZIAL } from './poziom.js';

const r = (s) => new RegExp(`^(?:(?:a|i|no|to|ale|ej|prosze|pandziczku) )*(?:${s})(?: (?:prosze|pandziczku|teraz|juz|mi))*$`);
const PROSI = '(?:(?:ja|chce|chcialbym|chcialabym|poprosze|moze|mozemy|mozesz|daj|zadaj|powiedz|opowiedz|pokaz|wlacz|zrob\\w*|robmy|robimy|porobic|robic|pobawmy sie w|zagrajmy w|pogadajmy o|mi|nam|na|jakas|jakies|jeszcze) )*';
const POCZEKAJ = r('(?:po|za)?czekaj(?:cie)?(?: (?:na mnie|chwil\\w*|moment\\w*|sekund\\w*))?|chwil(?:e|ke|eczke)|moment(?:cik)?|sekund(?:e|ke)|zaraz(?: wracam| wroce)?');
const COS_INNEGO = r(`${PROSI}(?:cos innego|co innego|czyms? innym|zmien\\w* temat)`), INNA = r(`${PROSI}(?:inn[aey]|nastepn[aey]|kolejn[aey]|now[aey]|jeszcze jed(?:na|no|en))(?: (?:zagadk|lamiglowk|pytani|zadani|zart|slowk)\\w*)?`);
const WIECEJ = r('co (?:bylo |bedzie )?dalej|co jeszcze|(?:(?:opowiedz|powiedz|mow|gadaj)(?: mi| cos| o tym)* )?(?:wiecej|(?:cos )?jeszcze|dalej)(?: o tym| cos)?'), CO_TERAZ = r('co|co(?: mam| mamy)?(?: teraz| robic| zrobic)+');
const NAPRAWDE = r('naprawde|serio|na pewno|jestes pewien'), DLACZEGO = r('dlaczego|czemu|po co|skad|jak'), O_CO = r('kto|kiedy|gdzie|ile|kogo|czego|z kim');
const NIE_CHCE = r('(?:ja )?(?:juz )?nie chce(?: mi)?(?: juz)?(?: sie)?(?: juz)?(?: bawic| grac| gadac| rozmawiac| pobawic| tego)?'), LATWE = r('(?:(?:bylo|byla|jest) )?(?:za |bardzo |zbyt |takie |taka )?(?:latwe|latwa|proste|prosta|latwizna)');
const TRUDNE = r('(?:nie )?(?:(?:to|jest|bylo) )*(?:za |zbyt |bardzo |takie |troche )?(?:trudne|trudna|ciezkie)|(?:ja )?(?:tego )?(?:nie umiem|nie potrafie|nie dam rady)'), ZAPOMNIENIE = r('(?:juz )?(?:nie pamietam|zapomnial(?:em|am))'), ZGADNIJ = r('(?:ty )?(?:zgadnij|zgaduj|sprobuj|sprawdz)'), ZGODA = r('(?:(?:chyba|no|tak) )*(?:tak|jasne|pewnie|chyba|chetnie|dawaj)'), PODPOWIEDZ = r('(?:(?:daj|chce|poprosze|jakas) )*(?:mi )?podpowiedz');
const REAKCJA = r('(?:(?:bardzo|jakie|jaki|jaka|jest|sa|tak) )*(?:super|fajn\\w+|ekstra|wow|och|ojej|ojejku|jej|hura|hurra|brawo|(?:ha|hi|he){2,}|(?:(?:ha|hi|he) )+(?:ha|hi|he)|swietn\\w+|smieszn\\w+|dobrze|dobra|okej|ok|aha|mhm|rozumiem|lubie to|podoba mi sie)');

/** Tu Pandziczek czeka na odpowiedź. */
const ZADANIA = ['wybor', 'liczba', 'bajka', 'prawda', 'szkola', 'gdzie', 'rozmowki', 'wyzwanie', 'odcinki'], WLASNE = ['kal', 'imie', 'twoja', 'domysl'];                // imię, notatkę i żart dziecka zostawiamy w spokoju
const WIEDZA = /^(karta|rekord|dom|je|ile|to|uwaga|prawda|o-mnie|odcinek):|^(atlas|stolice)$/, TA_SAMA = /^(zart|zagadka|lamiglowka|liczymy|quiz|prawda|literki|uczucia|pamiec|stolice|flagi|znajdz|angielski|szyfr|odglosy|pogaduchy|wyzwanie|tabliczka|dyktando)$/;
/** „Daj inną”: co to za zabawa? */
const zabawa = (c, z) => (['jeszcze', 'wybor', 'liczba'].includes(c?.typ) ? c.co : c?.co === 'rekord' ? 'rekordy' : { prawda: 'prawda', gdzie: 'znajdz', bajka: 'bajka', pogaduchy: 'pogaduchy', dalej: 'ciekawostka', wyzwanie: 'wyzwanie' }[c?.typ]) || (TA_SAMA.test(z) || /^temat:/.test(z) ? z : /^bajka:/.test(z) ? 'bajka' : /^karta:/.test(z) ? 'ciekawostka' : /^rekord:/.test(z) ? 'rekordy' : /^(dom|je|ile|to|uwaga):/.test(z) ? 'zwierze' : null);

/** t: słowa bez ogonków i znaków. null: to nie jest taka odzywka, rozmowa idzie zwykłą drogą. */
export function odzywka(m, t) {
  const c = m.czeka, typ = c?.typ, gra = ZADANIA.includes(typ), z = m.ostatnie?.odp?.zrodlo || '', opowiada = m.maModel && !gra; if (WLASNE.includes(typ) || c?.krok === 'prosba') return null;            // w domu na „dlaczego?” odpowiada model, bo zna całą rozmowę
  const tekst = (co) => { const x = m.zWorka('odz-' + co, ODZYWKI[co]); return m.grupa === 'duze' ? doroslej(x) : x; };
  const mow = (co, x = {}) => m.mow(tekst(co), { zrodlo: 'grzecznosc', nastroj: 'pogoda', gest: 'kiwnij', ...x, ...(c ? { zadanie: true, czeka: c, obrazek: c.obrazek, ekran: c.ekran || c.z?.ekran } : {}) });
  const menu = c?.krok === 'menu' || ['propozycje', 'odcinki', 'atlas', 'wyzwanie'].includes(typ), kolej = (x) => mow(typ === 'bajka' ? 'droga' : menu ? 'wybierz' : 'kolej', { gest: 'przechyl', ...x }), wybierz = (co, l) => m.propozycje(tekst(co), l), inne = () => wybierz('inne', m.zWorka('odz-propozycje', ODZYWKI.propozycje[m.grupa === 'duze' ? 'duze' : 'male']));
  if (POCZEKAJ.test(t)) return mow('czekam', { gest: 'sluchawki' });
  if (COS_INNEGO.test(t)) return inne();
  if (INNA.test(t)) { const co = ['szkola', 'rozmowki', 'odcinki', 'propozycje'].includes(typ) || c?.co === 'globus' ? null : zabawa(c, z); return co ? m.zacznij(co) : inne(); }
  if (WIECEJ.test(t)) {
    if (typ === 'dalej') return null; if (typ === 'jeszcze') return m.zacznij(c.co); if (typ === 'atlas' && c.wybor?.length) return m.wybierz(0); if (gra || menu) return kolej(); if (opowiada) return null;
    return WIEDZA.test(z) ? m.mow(tekst('tyleWiem'), { zrodlo: 'grzecznosc', nastroj: 'pogoda', gest: 'glowka', p: 'Chcesz inną ciekawostkę?', czeka: { typ: 'jeszcze', co: 'ciekawostka', zPytaniem: 1, wybor: ODZYWKI.takNie } }) : m.zacznij('ciekawostka');
  }
  if (CO_TERAZ.test(t)) return gra ? kolej() : typ === 'dalej' || /robic/.test(t) ? null : inne();                          // „co mam robić?” ma własną kartę
  if (NAPRAWDE.test(t)) return typ === 'dalej' ? null : gra ? kolej() : z === 'zart' ? mow('zart', { nastroj: 'smiech', gest: 'chichot' }) : /^bajka:/.test(z) ? mow('bajka', { nastroj: 'smiech' }) : !opowiada && WIEDZA.test(z) ? mow('naprawde', { nastroj: 'duma' }) : opowiada ? null : mow('serio', { nastroj: 'smiech', gest: 'chichot' });
  if (DLACZEGO.test(t) || O_CO.test(t)) return typ === 'dalej' ? null : typ === 'bajka' ? mow('wBajce', { nastroj: 'smiech' }) : gra ? mow('najpierw') : opowiada ? null : DLACZEGO.test(t) && WIEDZA.test(z) ? mow('nieWiem', { gest: 'glowka' }) : mow('oCo', { gest: 'sluchawki' });
  if (NIE_CHCE.test(t)) { if (typ === 'jeszcze' || (typ === 'dalej' && t.split(' ').length < 5)) return null; m.czeka = null; return m.mow(tekst((gra || typ === 'atlas' || typ === 'pogaduchy') && typ !== 'odcinki' ? 'koniecZabawy' : 'odpoczynek'), { zrodlo: 'grzecznosc', nastroj: 'radosc', gest: 'kiwnij' }); }
  const dzial = DZIAL[c?.co] || (/^temat:/.test(c?.co) ? c.co : null);                                                                                                // „za łatwe” i „za trudne” zmienia poziom od razu
  if (LATWE.test(t) && dzial && m.zmienPoziom(dzial, 1) && typ === 'jeszcze') { const n = m.zacznij(c.co); return { ...n, tekst: `${tekst('juzTrudniej')} ${n.tekst}` }; }
  if (LATWE.test(t)) return gra ? mow('skoroLatwe', { nastroj: 'smiech' }) : wybierz('bystro', ODZYWKI.trudniejsze[m.grupa === 'duze' ? 'duze' : 'male']);
  if (TRUDNE.test(t) && typ === 'jeszcze' && dzial && m.zmienPoziom(dzial, -1)) { const n = m.zacznij(c.co); return { ...n, tekst: `${tekst('juzLatwiej')} ${n.tekst}` }; }
  if (TRUDNE.test(t) || ZAPOMNIENIE.test(t)) { const o = gra || typ === 'pogaduchy' ? m.nieWiem() : null; if (o || opowiada) return o; return TRUDNE.test(t) ? wybierz('latwiej', ODZYWKI.propozycje.male[0]) : mow('przypomni'); }
  if (ZGADNIJ.test(t)) return gra || menu ? kolej() : mow('zgaduje', { nastroj: 'smiech', gest: 'chichot' });
  if (PODPOWIEDZ.test(t) && menu) return kolej();
  if (PODPOWIEDZ.test(t) && !c) return m.mow(tekst('bezZagadki'), { zrodlo: 'grzecznosc', nastroj: 'pogoda', gest: 'glowka', p: 'Zadać ci jedną?', czeka: { typ: 'jeszcze', co: 'zagadka', zPytaniem: 1, wybor: ODZYWKI.takNie } });
  if (REAKCJA.test(t) || ZGODA.test(t)) return ['wybor', 'liczba', 'bajka', 'gdzie'].includes(typ) || (menu && typ !== 'wyzwanie' && typ !== 'atlas') ? kolej({ nastroj: 'smiech' }) : typ === 'jeszcze' ? m.zacznij(c.co) : null;
  return null;
}
