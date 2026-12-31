// Znane kwestie, nigdy wypowiedzi dziecka. Każdy wiersz to równoważne zdania
// do jednej czynności. Przy pierwszym spotkaniu zostaje oryginalny podpis.
import { zdania } from './tekst.js';
import { kwestieBezEkranu } from './zabawa-bez-ekranu.js';
import { kwestieDuetu } from './zabawa-duet.js';
import { sprawdzOdpowiedz } from './straznik.js';
import { POCHWALY, POCHWALY_DUZE } from '../tresci/zabawy.js';

const MINUT_10 = 600_000;
const sesje = new WeakMap();
function historia(m) {
  if (!sesje.has(m)) sesje.set(m, { kiedy: new Map(), losowania: new Map() });
  return sesje.get(m);
}

// Nie powtarzaj ostatnich obrazków na granicy dwóch tasowań.
// Pierwsza kolejność jest losowa. Każdy obraz wraca po pełnym obrocie.
export function losujZabawe(m, id, lista) {
  const { losowania } = historia(m);
  let kolej = losowania.get(id);
  if (!kolej) {
    kolej = m.mieszaj(lista);
    losowania.set(id, kolej);
  }
  const x = kolej.shift();
  kolej.push(x);
  return x;
}

const warianty = [
  ...kwestieDuetu,
  ['Widać długie uszy.', 'Ma parę długich uszu.'],
  ['Ma długą trąbę.', 'Spójrz na tę trąbę.'],
  ['Widać dziób.', 'Spójrz na ten dziób.'],
  ['Kwa, kwa!', 'Słychać ciche kwa!'],
  ['Ma na plecach skorupę.', 'Na grzbiecie nosi skorupę.'],
  ['Pokaż dłońmi długie uszy.', 'Z dłoni zrób uszy zająca.'],
  ['Pokaż ręką trąbę słonia.', 'Zamień rękę w trąbę słonia.'],
  ['Zrób dłonią dziób kaczki.', 'Pokaż palcami kaczy dziób.'],
  ['Złóż dłonie w skorupę żółwia.', 'Pokaż dłońmi skorupę żółwia.'],
  ['Kurtyna w górę!', 'Zaczynamy spektakl!', 'Za kurtyną ktoś się chowa.', 'Światło na scenę!', 'Na scenie widać sylwetkę.'],
  ['Czyj to cień?', 'Kogo widzisz?', 'Kto się tu ukrył?', 'Poznajesz to zwierzę?', 'Kto dziś występuje?'],
  ['Co ma zrobić?', 'Który ruch wybierasz?', 'Jak się pożegna?', 'Co teraz pokaże?', 'Taniec czy ukłon?'],
  ['Kłaniamy się publiczności.', 'Niski ukłon dla widzów.', 'Głowa w dół i znów do góry!', 'Ukłon aż do ziemi!', 'Piękny ukłon!'],
  ['Ale wygibasy!', 'Ale pląsy!', 'Łapki same tańczą!', 'Hop w rytm muzyki!', 'Taniec na całej scenie!'],
  ['Teraz twój taniec!', 'Zatańcz po swojemu!', 'A jak ty zatańczysz?', 'Teraz możesz zatańczyć!', 'Pokaż swój taniec!'],
  ['Kto to?', 'Poznajesz tę postać?', 'Kto rzuca ten cień?', 'O kim mowa?', 'Kto się chowa za kurtyną?'],
  ['Co to?', 'Co mam na myśli?', 'Który to przedmiot?', 'Co pasuje do opisu?', 'Poznajesz ten przedmiot?'],
  ['Co pasuje?', 'Co podpowiada ten trop?', 'Który obrazek wybierasz?', 'Jaki to przedmiot?'],
  ['Rozejrzyj się z miejsca.', 'Rozejrzyj się bez wstawania.', 'Popatrz dookoła z miejsca.', 'Spójrz, co masz tuż obok.', 'Popatrz wokół siebie.'],
  ['Zamiana!', 'Zamiana ról!', 'Zamiana, teraz ty zadajesz zagadkę!', 'Zamiana, teraz twoja kolej!'],
  ['Daj dwie wskazówki, a ktoś zgadnie, co widzisz.', 'Podaj dwa tropy osobie obok.', 'Opisz komuś tę rzecz bez podawania nazwy.', 'Niech ktoś odgadnie twoją zagadkę po dwóch podpowiedziach.'],
  ['Narysuj ten kształt palcem w powietrzu.', 'Pokaż palcem w powietrzu, jaki to kształt.', 'Narysuj palcem w powietrzu jego kontur.', 'Spróbuj pokazać ten kształt w powietrzu.'],
  ['Narysujmy razem kanapkę.', 'Rysujemy buzię na kromce.', 'Dziś kanapka ma buzię!', 'Zrobimy portret na chlebie.', 'Czas na kanapkowy rysunek.'],
  ['Z czego zrobimy oczy?', 'Co wybierasz na oczy?', 'Jakie oczy narysujemy?', 'Co położymy w miejscu oczu?', 'Z czego będą oczka?'],
  ['O, patrzy na mnie!', 'Dwa oczka jak malowane!', 'Oczy już są.', 'O, zerka w moją stronę!', 'Teraz nas widzi!'],
  ['A z czego nos?', 'Co będzie nosem?', 'Jaki nos pasuje do tych oczu?', 'Z czego będzie nosek?', 'Co narysujemy zamiast nosa?'],
  ['Już czuję zapach!', 'Nos na swoim miejscu!', 'Widzę oczy i nos.', 'Teraz brakuje tylko buzi.', 'Czas na ostatni szczegół.'],
  ['Jaką zrobimy minę?', 'Jaka mina tu pasuje?', 'Którą minkę wybierasz?', 'Jaką buzię dorysujemy?', 'Jak dokończymy ten portret?'],
  ['Kanapka gotowa!', 'Kromka z buzią jak żywa!', 'Oto nasz portret!', 'Ale wesoła kanapka!', 'Tak wygląda nasza kromka.'],
  ['Opisz ją komuś w domu.', 'Opowiedz komuś o tym rysunku.', 'Powiedz, co jest na kromce.', 'Opisz oczy, nos i buzię.', 'Powiedz komuś, jak wygląda.'],
  ['Narysujcie razem taką kanapkę.', 'Narysujcie ją we dwoje.', 'Spróbujcie narysować podobną na kartce.', 'Możecie narysować ją razem.', 'Narysujcie wspólnie taki portret.'],
  ['Co czuję?', 'Jak się czuję?', 'Która emocja do mnie pasuje?', 'Co mówi moja mina?', 'Jak nazwiesz to uczucie?'],
  ['Hihihi!', 'He, he!', 'Ha, ha!', 'Aż parskam śmiechem!', 'Ojej, ale mnie to bawi!'],
  ['Zgadza się?', 'Czy obie odpowiedzi są takie same?', 'Czy w obu miejscach mówią to samo?'],
  ['Zadanie od Pandziczka!', 'Mam pomysł na zabawę!', 'Oto zadanie na dziś.', 'Teraz mała misja!', 'Mam dla ciebie pomysł.'],
  ['To odkładamy ekran i do dzieła.', 'Czas na zabawę bez ekranu.', 'Można już odłożyć ekran.', 'To teraz zabawa poza ekranem.', 'Teraz odłóżmy ekran.'],
  ['Trzymam łapki!', 'Kibicuję ci!', 'Moje łapki ci kibicują!', 'Udanej zabawy!', 'Miłej zabawy!'],
  ['Już pokazuję.', 'Spójrzmy razem.', 'Pokażę ci.', 'Zobacz, oto rozwiązanie.'],
  ['Robimy jeszcze jedno?', 'Jeszcze jedno?', 'Kolejne?', 'Gramy dalej?', 'Następne?', 'Wolisz kolejne czy przerwę?', 'Jeszcze jedna runda?', 'Gramy czy odpoczywamy?', 'Co wybierasz, grę czy odpoczynek?', 'Jeszcze raz czy wystarczy?'],
  ['To już całkiem sporo!', 'Sporo za nami!', 'Już kilka rund za nami.', 'Ale się działo!'],
  ['Robimy przerwę czy gramy dalej?', 'Odpoczynek czy kolejna runda?', 'Chcesz odpocząć czy grać dalej?', 'Przerwa czy następna runda?'],
];

for (const aktor of ['Zając', 'Słoń', 'Kaczka', 'Żółw']) {
  warianty.push([aktor + ' na scenie!', aktor + ' znów przed nami!']);
}
for (const f of ['żółtą', 'niebieską', 'czerwoną']) {
  warianty.push(['Mam farbę ' + f + '.', 'Biorę ' + f + ' farbę.', 'Na pędzlu mam ' + f + ' farbę.']);
}
for (const [a, b, wynik] of [['Żółty', 'niebieski', 'zielony'], ['Czerwony', 'żółty', 'pomarańczowy'], ['Czerwony', 'niebieski', 'fioletowy']]) {
  const para = a.toLowerCase() + ' i ' + b;
  warianty.push(
    [a + ' i ' + b + ' dają ' + wynik + '.', 'Mieszamy ' + para + ', wychodzi ' + wynik + '.', 'Z tych dwóch farb powstaje ' + wynik + '.'],
    ['Którą dodać, żeby uzyskać ' + wynik + '?', 'Czego brakuje, żeby wyszedł ' + wynik + '?', 'Co domieszamy, żeby powstał ' + wynik + '?']
  );
}
for (const rzecz of ['auto', 'latawiec', 'żaglówka']) {
  warianty.push(['Jaki kolor dostanie ' + rzecz + '?', 'Jaki kolor będzie mieć ' + rzecz + '?', 'Jaki kolor ma teraz ' + rzecz + '?']);
}

const pochwala = [...new Set([...POCHWALY, ...POCHWALY_DUZE].flatMap(zdania))];
const dobre = ['Pięknie!', 'Brawo za pomysł!', 'Właśnie tak!', 'Świetna odpowiedź!', 'Bardzo dobrze!', 'Udało się!', 'Świetnie ci idzie!', 'To się zgadza!', 'Piątka za pomysł!', 'Tak, to jest to!', 'Moje łapki klaszczą!', 'W sam raz!', 'Znakomicie!', 'Ale radość!', 'Piękna robota!', 'W punkt!', 'Doskonale!', 'Jest powód do dumy!', 'Pięknie to wyszło!', 'O to chodziło!'];
const grupy = new Map(warianty.flatMap(w => w.map(z => [z, w])));
for (const z of pochwala) grupy.set(z, [z, ...dobre]);
export const doNagrania = [...new Set([...warianty.flat(), ...pochwala, ...dobre, ...kwestieBezEkranu()])];

const klucz = s => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const gry = new Set(['ogrodek', 'duet', 'teatr', 'detektyw', 'kanapki', 'kolory', 'uczucia', 'zart', 'wyzwanie', 'pamiec', 'literki', 'liczymy', 'zagadka', 'quiz', 'tabliczka', 'slad', 'angielski', 'lamiglowka', 'prawda']);

// Tylko zamknięta lista. Nie zmieniamy porad, dialogów ochronnych, słów do
// powtórzenia ani tekstu z niemieckim podpisem. Po wyczerpaniu wybieramy najstarsze.
export function slowaZabawy(m, gra, tekst) {
  if (!gry.has(gra) || m.de || m.sprawa || m.ostatniaMinuta) return tekst;
  const pamiec = historia(m), teraz = +m.teraz(), zmiany = new Map();
  const { kiedy } = pamiec;
  const czas = z => zmiany.get(klucz(z)) ?? kiedy.get(klucz(z)) ?? -Infinity;
  const czesci = zdania(tekst);
  if (m.wiek <= 4 && czesci.at(-2) === 'To już całkiem sporo!') czesci.splice(-2, 1);
  if (czesci.length > 3 && pochwala.includes(czesci[0]) && pochwala.includes(czesci[1])) czesci.splice(1, 1);
  let pierwsza;
  const nowy = czesci.map((z, i) => {
    const grupa = grupy.get(z);
    if (!grupa) return z;
    let wynik = z;
    const chwalimy = i === 0 && pochwala.includes(z);
    if (teraz - czas(z) < MINUT_10 || (chwalimy && pamiec.ostatnia === klucz(z))) {
      for (const inny of grupa) {
        if (chwalimy && pamiec.ostatnia === klucz(inny)) continue;
        if ((chwalimy && pamiec.ostatnia === klucz(wynik)) || czas(inny) < czas(wynik)) wynik = inny;
      }
    }
    if (chwalimy) pierwsza = klucz(wynik);
    zmiany.set(klucz(wynik), teraz);
    return wynik;
  }).join(' ');
  if (!zmiany.size) return tekst;
  if (nowy !== tekst) {
    const r = sprawdzOdpowiedz(nowy, { wiek: m.wiek });
    if (!r.ok || r.tekst !== nowy) return tekst;
  }
  if (pierwsza) pamiec.ostatnia = pierwsza;
  for (const [z, t] of zmiany) kiedy.set(z, t);
  return nowy;
}
