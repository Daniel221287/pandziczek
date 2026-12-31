import { zadanieBezEkranu } from './zabawa-bez-ekranu.js';
import { weDwoje } from './zabawa-duet.js';
import { losujZabawe } from './zabawa-slowa.js';
import { scenka } from './zabawa-scenki.js';

// W zagadkach nietrafiony wybór daje wskazówkę i drugi, krótszy zestaw.
// Sceny są skończonymi drzewkami. Nie zapisujemy wyniku ani słów dziecka.
function zagadka(m, kadr, tekst, odpowiedzi, wskazowka, trafienie) {
  const [cel, ...inne] = odpowiedzi;
  const pokaz = { ...trafienie, tekst: 'Już pokazuję. ' + trafienie.tekst };
  function podpowiedz(odrzucony) {
    const drugi = inne.find(n => n !== odrzucony) || odrzucony;
    const drogi = m.mieszaj([[cel, trafienie], [drugi, pokaz]]);
    const obraz = kadr.tropy ? { ...kadr, tropy: kadr.tropy.filter(znak => drogi.some(([n]) => n.endsWith(znak))) } : kadr;
    return { kadr: obraz, tekst: wskazowka, drogi };
  }
  return { kadr, tekst, drogi: m.mieszaj([[cel, trafienie], ...inne.map(n => [n, podpowiedz(n)])]) };
}

const AKTORZY = [
  ['Zając 🐇', 'Widać długie uszy.', 'Pokaż dłońmi długie uszy.'],
  ['Słoń 🐘', 'Ma długą trąbę.', 'Pokaż ręką trąbę słonia.'],
  ['Kaczka 🦆', 'Widać dziób. Kwa, kwa!', 'Zrób dłonią dziób kaczki.'],
  ['Żółw 🐢', 'Ma na plecach skorupę.', 'Złóż dłonie w skorupę żółwia.'],
];

function teatr(m) {
  const [n, trop, gest] = losujZabawe(m, 'aktorzy', AKTORZY);
  const postac = n.split(' ')[1], kadr = ruch => ({ gra: 'teatr', postac, ruch });
  const inne = m.mieszaj(AKTORZY.filter(([imie]) => imie !== n)).slice(0, m.wiek <= 5 ? 1 : 2);
  return zagadka(m, kadr('cien'), 'Kurtyna w górę! Czyj to cień?', [n, ...inne.map(a => a[0])], trop + ' Kto to?', {
    kadr: kadr('odslona'), tekst: n.split(' ')[0] + ' na scenie! Co ma zrobić?',
    drogi: [
      ['Ukłon 🎩', { kadr: kadr('uklon'), tekst: 'Kłaniamy się publiczności. ' + gest }],
      ['Taniec 💃', { kadr: kadr('taniec'), tekst: 'Ale wygibasy! ' + gest + ' Teraz twój taniec!' }],
    ],
  });
}

const TROPY = [
  ['Piłka ⚽', 'Toczy się i ma łatki.', 'Biało i czarno jak u mnie.', 'coś okrągłego', 'kółko'],
  ['Kredka 🖍️', 'Rysuje i ma czubek.', 'Zostawia kolorowy ślad.', 'coś czerwonego', 'czerwone jabłko'],
  ['Miś 🧸', 'Ma dwa uszka i miękki brzuszek.', 'To pluszak z łapkami.', 'coś miękkiego', 'poduszkę'],
  ['Książka 📖', 'Ma okładkę i wiele kartek.', 'Może się w niej kryć bajka.', 'coś z papieru', 'kartkę'],
  ['Zegar 🕐', 'Ma wskazówki i robi tik, tak.', 'Na tarczy pokazuje godziny.', 'coś z cyframi', 'zegar'],
];

function detektyw(m) {
  const [cel, trop, podpowiedz, szukaj, przyklad] = losujZabawe(m, 'tropy', TROPY);
  const ile = m.wiek <= 5 ? 2 : 3;
  const lista = [cel, ...m.mieszaj(TROPY.map(t => t[0]).filter(n => n !== cel)).slice(0, ile - 1)];
  const kadr = { gra: 'detektyw', cel: cel.split(' ')[1] };
  return zagadka(m, { gra: 'detektyw', tropy: m.mieszaj(lista.map(n => n.split(' ')[1])) },
    trop + ' Co to?', lista, podpowiedz + ' Co pasuje?', {
      kadr, tekst: cel.split(' ')[0] + '! Rozejrzyj się z miejsca. Widzisz ' + szukaj + '?',
      drogi: [
        ['Widzę 👀', { kadr: { ...kadr, koniec: true }, tekst: 'Zamiana! Daj dwie wskazówki, a ktoś zgadnie, co widzisz.' }],
        ['Nie widzę 🤷', { kadr, tekst: 'Możemy sobie wyobrazić ' + przyklad + '. Narysuj ten kształt palcem w powietrzu.' }],
      ],
    });
}

// Tylko rysowanie na ekranie. Po zabawie można podyktować przepis na rysunek.
function kanapki() {
  const oczy = [['Ogórek 🥒', 'ogorek'], ['Pomidor 🍅', 'pomidor'], ['Jajko 🥚', 'jajko']];
  const nosy = [['Ser 🧀', 'ser'], ['Marchewka 🥕', 'marchew']];
  const usta = [['Uśmiech 😊', 'usmiech'], ['Zdziwienie 😲', 'zdziwienie'], ['Wąsy 🥸', 'wasy']];
  const kadr = (oczy, nos, mina) => ({ gra: 'kanapki', oczy, nos, mina });
  const ostatni = (o, n) => usta.map(([nazwa, mina]) => [nazwa, {
    kadr: kadr(o, n, mina), tekst: 'Kanapka gotowa! Opisz ją komuś w domu. Narysujcie razem taką kanapkę.',
  }]);
  const srodek = o => nosy.map(([nazwa, n]) => [nazwa, {
    kadr: kadr(o, n), tekst: 'Już czuję zapach! Jaką zrobimy minę?', drogi: ostatni(o, n),
  }]);
  return { kadr: kadr(), tekst: 'Narysujmy razem kanapkę. Z czego zrobimy oczy?',
    drogi: oczy.map(([nazwa, o]) => [nazwa, { kadr: kadr(o), tekst: 'O, patrzy na mnie! A z czego nos?', drogi: srodek(o) }]) };
}

export function zabawaDomowa(m, co) {
  if (typeof co === 'string' && co.startsWith('bez-')) return zadanieBezEkranu(m, co);
  if (co === 'ogrodek' || co === 'duet') return scenka(m, { co, ...weDwoje(m, co) });
  const gra = { teatr, detektyw, kanapki };
  if (Object.hasOwn(gra, co)) return scenka(m, { co, ...gra[co](m) });
}
