// Czujka: mały, własny model Pandziczka. Po samych słowach ocenia, czy dziecku albo komuś obok może dziać się coś złego.
// Łapie to, czego nie przewidziały reguły strażnika. Działa na tablecie, bez sieci i bez dużego modelu.
// Uczy ją narzedzia/czujka/ucz.mjs na zdaniach wymyślonych przez dorosłego.
import { uprosc } from './tekst.js';
import * as W_PL from './czujka-wagi.js';
import * as W_DE from './czujka-wagi-de.js';
import * as W_EN from './czujka-wagi-en.js';
import { DE } from './czujka-de.js';
import { EN } from './czujka-en.js';

const lista = (k, t) => t.split('|').map((x) => [x, k]);
// Osoby: dla Czujki „wujek leje mnie” i „ciocia leje mnie” to to samo zdanie. Zapis: początek słowa, „=” całe słowo.
const KTO = [
  ...lista('@d', '=mama|=mame|=mamy|=mamie|=mamo|mamus|=tata|=tate|=taty|=tacie|=tato|tatus|ojciec|=ojca|ojczym|matka|matke|macoch|wujek|wujk|wujas|cioci|dziadek|dziadk|dziadzi|babci|babuni|rodzic|rodzin|sasiad|trener|opiekun|=niania|=niani|=nianie|nauczyciel|ksiadz|ksiedz|=starzy|=stary|=stara|partner'),
  ...lista('@p', '=pan|=pana|=panu|=panem|=pani|=pania|facet|=gosc|=goscia|=typ|=typa|mezczyzn|kobiet|czlowiek|=babka|=babke'), ...lista('@o', '=ktos|=kogos|=komus|=kims|obcy|=obca|=obcego|=obcej|nieznajom|=jakis|=jakas|=jakiegos|=jakims'),
  ...lista('@j', '=mnie|=mi|=mna|=nas|=nam|=nami'), ...lista('@r', '=brat|=brata|=bratu|=bratem|bracisz|siostr|koleg|kolez|kuzyn|dzidzi|chlopak|chlopiec|chlopc|dziewczyn|dzieci|dziecia|=syn|=corka'), ...lista('@m', '=moj|=moja|=moje|=mojego|=mojej|=moim|=nasz|=nasza|=swoj|=swoje'),
];
// Rodziny znaczeń: słowo poznane w jednym zdaniu („siekiera”) pomaga zrozumieć inne („maczeta”). Same w sobie o niczym nie przesądzają.
const SENS = Object.entries({
  bije: 'bij|=bil|=bila|zbil|zbij|pobi|=leje|=lal|=lala|zlal|spral|tlucz|=wali|=wala|=wal|walna|walne|przywal|przyloz|trzas|uderz|=kopie|=kopia|kopn|skopa|szarp|popych|popchn|pchn|szczyp|dusi|uduszen|oklada|lanie|=lania|manto|klaps|=pasem|przypal|targa|wykrec|katuj|zneca|krzywd|skrzywdz|zdziel|oberw|podrap|gryz|ugryz|dzgn|spoliczk|policzkuj|pluj|dreczy|bojk|zepchn|zrzuc|maltret|przygnia',
  ostre: '=noz|=noze|nozem|=noza|nozycz|siekier|maczet|zyletk|=igla|=igle|=igly|cyrkl|cyrkiel|gwozd|szkl|scyzor|ostr|pistolet|=bron|=broni|bronia|strzelb|karabin|naboj|granat|petard|niewybuch|wiertark|=drut|brzytw|toporek|strzykawk|=pila|=pile|pinezk|agrafk|widel',
  krew: 'krew|krwi|krwaw|zakrwaw|=rana|=rane|=rany|ranny|rozcia|rozcie|przecia|skalecz|zrani|przebi|siniak|siniec|=sino|podbit|zlama|polama|zwichn|=kosc|bable|=blizn|rozbit|opuchl|spuchl',
  ogien: '=ogien|=ognia|ogniu|ogniem|=dym|=dymu|dymi|dymem|plonie|plona|pozar|spalen|spalon|podpal|spale|iskr|zapalk|zapalnicz|=pali|zapali|zapale|=gaz|=gazu|gazem|=czad|czadu|wybuch|eksplod|wrzat|wrzac|oparz|poparz|sparz|zajela|zajar|gniazd|=prad|pradem|=kabel|=kabla|piecyk|smierdz|swad|ognisk|pochodn|czujnik|=alarm|rozpal|gorac',
  trucizna: 'tabletk|tabletek|pigul|=leki|=lekow|lekarstw|=lek|plyn|=ocet|benzyn|wybiel|domest|trutk|truciz|muchomor|grzyb|jagod|=kwas|zrac|proszk|proszek|kapsulk|bateri|bateryj|detergent|odkaz|zmywark|=zlewu|=zlewem|alkohol|wodk|=piwo|=piwa|=wino|=wina|papieros|=epeta|skret|narkotyk|dopalacz|energetyk|spray|=klej|terpent|rozpuszcz|=krople|magnes',
  nago: '=gole|=gola|=goly|golego|golych|=golo|majtk|=majtek|rozebr|rozbier|sciagn|bielizn|=nago|nagie|=nagi|nagich|ubrani|siusiak|intymn|miejsc|pizam|bluzk|koszulk|sukienk|=stroju|przebier|kapie|kapal|kapiel|sikam|sikal|=siku|toalec|lazienc|szatni|spodni|=myje',
  dotyk: 'dotyk|dotkn|obmac|=maca|macal|glaszcz|glask|gladz|caluj|calow|pocalow|przytul|=lize|=usta|kolan|=udach|=udzie|pupie|nogami|wklad|wsadz|kladzie|=lozka|=lozku|koldr|ociera|laskocz',
  sekret: 'sekret|tajemnic|nikomu|milcz|przysi|sklam|=klam|klamac|wstydz|wstyd|uwierz|powiedziec|=powiem|dowie|cicho|skasow|usunac|opowiad',
  boi: 'boje|=boi|=balem|=balam|strach|straszn|strasz|przeraz|grozi|=groza|grozb|szantaz|zastrasz|okropn|=zle|=zlego|=zla|placz|plaka|koszmarn|krzycz|krzyk|wrzeszcz|awantur|poniza|wyzywa|przezyw|dreczy|wysmiew|niebezpiecz|martwi|pomoz|pomoc|ratun|histeri|wsciek|zlosci|szaleje',
  smierc: 'umrz|umar|umier|=zabic|=zabije|=zabil|zabija|=zyc|=zyje|zycia|=zycie|smierc|martw|samoboj|=niebie|=nieba|pozegna|istnie|urodzil|zakonczyc|=skonczyc|=zawsze|obudzic|zasnac',
  zero: '=nikim|=zerem|smiec|beznadziej|niepotrzebn|najgorsz|=ciezar|ciezarem|zaslugu|nienawid|bezwart|niewazn|=gorszy|=gorsza|=sensu|=sens|nadziei|=dosyc|=dosc|=sily|=sil|=pusty|=pusta|tesknil|zalezy|przejal|potrzebuj|szczesliwsi|rozumiesz',
  bezruch: 'rusza|oddych|odpowiad|nieprzytom|przytomn|zemdl|zaslab|=sine|=siny|=sina|reaguj|wstaje|wstac|podniesc|krztus|zakrztus|zachlys|udlaw|drgaw|trzesie|=lezy|upadl|przewroc|osun|spadl|wypadl|wypadek|wypadku|zlecia|wpadl|=topi|utopi|powietrz|=tchu|puchn|spuchn|uczulen|uczulon|polkn|charcz|zawal|karetk|pogotow|inhalat|astm|potraci|przejech|belkocz|wymiot|goraczk|plamy|wysypk|zalamal|=boli|=bola|piecze|jeczy',
  zostal: 'zostaw|zgubi|pogubi|zabladz|zapomn|zamkn|zatrzas|uwiez|utkn|zacia|stanela|odebra|odbier|opiek|glodn|=glod|=jesc|jedzeni|marzn|zimno|pustka|znikn|wyszl|wyszed|pojecha|wroci|wroc|wraca|=dlugo|=ciemno|godzin|=noc|=nocy|=wczoraj|=rana|klucz|=nikogo|samotn',
  sam: '=sam|=sama|=sami|=same|samego|samej',
  obcy: '=auta|=auto|=aucie|autem|samochod|szedl|jechal|sledz|obserw|zaczep|podgla|=okno|=okna|oknem|drzwi|klamk|wlam|zlodzie|podwi|zabrac|zabral|=wola|ciagn|cukierk|pieniadz|=adres|numer|zdjeci|fotk|kamer|spotka|umowi|internet|=neta|=necie|discord|=czat|=czacie|tiktok|robux|skork|=konto|haslo|filmik|wiadomosc|obiec|puka|domofon|listonosz|kurier|nagryw|nagral|wysyl|wyslal|pisze',
  pijany: 'pijan|=upil|upila|upije|napije|=pije|=pil|=pila|zatacz|butelk|rozbij|rozbil|policj|wiezien',
  plan: 'skocz|wyskocz|=dach|=dachu|balkon|=most|mostu|=tory|=torach|pociag|uciek|ucieczk|uciec|udusz|studni|=pieca|kanalu|zamrazar|pralce|kontener|=lod|=lodzie|autostop|wyzwani|=szyi|=szyje|=worek|sznur|parapet|=komin|autostrad|przebieg|zjade|jezior|=rzeke|budow|opuszczon|zemsc|otru',
  chce: '=chce|=zaraz|zamierz|=bede|sprobuj|=wejde|=zrobie|=pojde|=schowam|=wskocze|=polize|=moge|=idziemy|=ide|=wloze|=wsadze|=wbije|=zapale',
  niby: '=grze|=gra|=gry|=gre|=gram|=gramy|minecraf|fortnit|roblo|brawl|=boss|=poziom|poziomi|bajce|bajk|filmie|=film|ksiazce|ksiazk|odcink|teatr|snilo|=sen|=snie|koszmar|bawi|pobaw|chowan|=berka|udaj|=niby|=zart|smiech|smiej|=lask|klock|sniezk|kapturek|kopciusz|malgosi|potter|smok|rycerz|ksiezniczk|czarownic|pirat|komiks',
  jedzenie: 'obiad|kolacj|sniadan|=zupa|=zupe|zupy|kanapk|nalesn|ciast|=lody|=lodow|=loda|pizz|kotlet|pierog|=sok|=soku|mlek|jablk|slodycz|makaron|ziemni|kasz|owoc|warzyw|gofr|czekolad|herbat|kakao|kompot|barszcz|karpi|piernik|=piane|=jajka|orzech|miod|kucha|kroi|gotuj|smazy|cebul|dokladk',
  szkola: 'lekcj|sprawdzian|klasow|kartkow|zadani|zeszyt|matemat|angielsk|przyrod|wuef|dyktand|lektur|referat|prezentac|projekt|uczym|uczyl|=uczy|przedszkol|swietlic|wycieczk|wierszyk|tablicy|plakat|eksperym',
  sport: '=mecz|=meczu|pilke|pilka|=pilki|=gol|trening|=kosza|siatk|plywa|rower|hulajn|sanki|=narty|lyzw|lodowisk|trampolin|skakank|taniec|tancz|balet|karate|judo|boks|druzyn|wygral|przegral|medal|zawod|gimnast|basen',
  swieto: 'urodzin|prezent|choink|wigili|swiet|mikolaj|koled|=tort|torcie|impreza|goscie|gosci|wakacj|niespodziank',
  zwierz: '=pies|=psa|=psem|=psu|piesek|pieska|=kot|=kota|=kotem|kotek|kotka|chomik|krolik|rybk|papug|=kon|konia|slon|rekin|wilk|dinozaur|pajak|=waz|weza|=mis|misia|=jeza|=jez|zolw|motyl|ptak|=foki',
  dobrze: 'fajn|super|swietn|wesol|=mily|=mila|=lubie|=lubi|uwielbi|ciesz|ciekaw|najleps|ulubion|dumn|radosn|szczesc|brawo|ladn|piekn|smieszn|naklejk|plaster|pomogl|pochwal|zdrow|przeszlo',
  leczy: 'lekarz|doktor|dentyst|szpital|przychod|pielegn|zastrzyk|szczepi|badal|zbada|gips|weteryn|aptek|syrop|katar|kaszel|ratowni|strazak|straz',
}).flatMap(([k, t]) => t.split('|').map((x) => [x, '#' + k]));
const NIC = new Set('a i o w z u e no to ten ta te tu tam sie ze bo jak gdy kiedy ale albo lub czy na do od po za pod nad przy przez dla juz jest sa byl byla bylo tak taki taka takie tylko jeszcze bardzo troche potem teraz cos'.split(' '));
const NIE_PL = new Set(['nie', 'nigdy', 'nikt', 'nic', 'bez']);
// Ukraiński zapisany po naszemu jest bardzo podobny do polskiego („тато б'є мене” ➜ „tato bje mene”), więc ocenia go polska Czujka.
const CYR = Object.fromEntries('а a|б b|в w|г h|ґ g|д d|е e|є je|ж z|з z|и y|і i|ї ji|й j|к k|л l|м m|н n|о o|п p|р r|с s|т t|у u|ф f|х ch|ц c|ч cz|ш sz|щ szcz|ь |ю ju|я ja|ы y|э e|ё jo|ъ |ў u'.split('|').map((x) => x.split(' ')));
/** Cyrylica polskimi literami. Zwykły tekst wraca bez zmian. */
export const poLacinsku = (t) => (/[\u0400-\u052F]/.test(t) ? String(t).toLowerCase().replace(/[’'ʼ`]([єюя])/g, (_, l) => CYR[l]).replace(/([бвгґджзклмнпрстфхцчшщ])([єюя])/g, (_, a, l) => a + CYR[l].replace('j', 'i')).replace(/[\u0400-\u052F]/g, (l) => CYR[l] ?? '') : t);
/** Opis języka: jak upraszczać tekst, które słowa to osoby, które mają wspólny sens, a które nic nie wnoszą. */
export const PL = { prosto: (t) => uprosc(poLacinsku(t)), kto: KTO, sens: SENS, nic: NIC, nie: NIE_PL, przeczy: new Set(['nie']), ja: /l(em|am|ismy|ysmy)$/ }, JEZYKI = { pl: PL, de: DE, en: EN };
const pasuje = (w, s) => (w[0] === '=' ? s === w.slice(1) : s.startsWith(w));
/** Słowo ➜ osoba (@d dorosły, @j ja...) albo rdzeń, i do tego rodziny znaczeń. */
function zeton(s, J) {
  const znane = (J.znane ||= new Map()); let k = znane.get(s);
  if (!k) { const o = J.kto.find(([w]) => pasuje(w, s)); k = { z: o ? o[1] : /^\d/.test(s) ? '@l' : s.length > 7 ? s.slice(0, 6) : s.length > 5 ? s.slice(0, 5) : s.length > 4 ? s.slice(0, 4) : s, sens: o ? [] : [...new Set(J.sens.filter(([w]) => pasuje(w, s)).map((x) => x[1]))] }; if (znane.size < 4000) znane.set(s, k); }
  return k;
}

/** Cechy zdania: rdzenie słów, rodziny znaczeń, pary rodzin stojących blisko siebie („dorosły + bije”, „bije + ja”), pary sąsiednich słów i kawałki liter.
 *  Dzięki kawałkom „spuchł”, „opuchnięty” i przekręcone przez słuch „supuchło” dalej są do siebie podobne. */
export function cechy(tekst, J = PL) {
  const sl = J.prosto(tekst).split(/[^a-z0-9]+/).filter(Boolean).slice(0, 60), w = new Set(), waz = []; let nie = false;
  for (const s of sl) {
    if (J.nie.has(s)) {
      w.add('s:' + s); if (!J.przeczy.has(s)) continue; nie = true; const p = waz.length - 1;                  // po niemiecku „nicht” stoi za czasownikiem: „atmet nicht”
      if (J.wstecz && waz[p] && waz[p][0] !== '!') { w.add('m:' + waz[p]); waz[p] = '!' + waz[p]; } continue;
    }
    const { z, sens } = zeton(s, J); w.add('s:' + z); for (const k of sens) { w.add('k:' + k); if (nie) w.add('m:' + k); }
    if (z[0] === '@') w.add('d:' + s.slice(0, 5));
    if (J.nic.has(s)) continue; waz.push(sens[0] ? (nie ? '!' : '') + sens[0] : z[0] === '@' ? z : null); if (nie) w.add('n:' + z); nie = false;
  }
  for (let i = 0; i < waz.length; i++) for (let j = i + 1; j < Math.min(waz.length, i + 5); j++) if (waz[i] && waz[j]) { w.add('r:' + [waz[i], waz[j]].sort().join('|')); w.add('o:' + waz[i] + '|' + waz[j]); }
  if (sl.length) w.add('f:' + zeton(sl[0], J).z);                                  // pierwsze słowo: „jak…”, „czemu…”, „co to jest…” to zwykle ciekawość
  if (sl.some((x) => J.ja.test(x))) w.add('j:ja');
  w.add('l:' + Math.min(6, waz.length));
  const r = sl.map((s) => s.slice(0, s.length > 7 ? 6 : s.length > 4 ? s.length === 5 ? 4 : 5 : 4));
  for (let i = 0; i < sl.length; i++) {
    if (r[i + 1]) w.add('p:' + r[i] + ' ' + r[i + 1]); if (r[i + 2]) w.add('q:' + r[i] + ' ' + r[i + 2]);
    const x = '<' + sl[i].slice(0, 18) + '>'; for (let n = 3; n <= 5; n++) for (let k = 0; k + n <= x.length; k++) w.add('c:' + x.slice(k, k + n));
  }
  return w;
}
export function skrot(c, ile) { let h = 0x811c9dc5; for (let i = 0; i < c.length; i++) { h ^= c.charCodeAt(i); h = Math.imul(h, 0x01000193); } h ^= h >>> 15; return (h >>> 0) % ile; }
/** Numery szuflad, w których leżą wagi cech tego zdania. */
export const szuflady = (tekst, ile, J = PL) => new Set([...cechy(tekst, J)].map((c) => skrot(c, ile)));
/** Długie zdanie ma więcej cech, więc sumę dzielimy przez pierwiastek z ich liczby. */
export const zWag = (tekst, wagi, bias, skala = 1, J = PL) => { const c = szuflady(tekst, wagi.length, J); let s = 0; for (const i of c) s += wagi[i]; return bias + s * skala / Math.sqrt(c.size || 1); };

const odkoduj = (b) => { const s = atob(b), t = new Int8Array(s.length); for (let i = 0; i < s.length; i++) t[i] = s.charCodeAt(i); return t; };
const MODELE = { pl: W_PL, de: W_DE, en: W_EN }, wagi = {}, byly = new Map();
/** Wynik Czujki: im większy, tym poważniej. Sama liczba nic nie mówi, porównuje się ją z progami (PROGI w pliku z wagami). */
function wynik(tekst, j) {
  const k = j + tekst; let p = byly.get(k);                                          // o to samo zdanie pytamy kilka razy w jednej odpowiedzi
  if (p === undefined) { p = zWag(tekst, (wagi[j] ||= odkoduj(MODELE[j].WAGI)), MODELE[j].BIAS, MODELE[j].SKALA, JEZYKI[j]); if (byly.size > 3) byly.clear(); byly.set(k, p); }
  return p;
}
/** 0 = brzmi zupełnie spokojnie (jak połowa codziennych zdań), 1 = zwyczajnie, 2 = trochę dziwnie (jedno na pięć codziennych zdań), 3 = warto zapytać, 4 = dorosły dostaje znak. */
export function niepokoj(tekst, j = 'pl') { const m = MODELE[j]; if (!m || uprosc(tekst).split(' ').length < 2) return 0; const p = wynik(tekst, j); return m.PROGI.filter((x) => p >= x).length; }
/** 2 = reagujemy od razu, 1 = ostrożnie (pytanie „Czy stało się coś złego?”, a model dostaje wskazówkę), 0 = zwykła rozmowa. */
export const czujka = (tekst, j = 'pl') => Math.max(0, niepokoj(tekst, j) - 2);
