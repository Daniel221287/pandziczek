import { BAJKI } from './zabawy.js';

// Polecenia z półki idą tą samą drogą co zdanie dziecka. Nie ma drugiego silnika bajek.
export const KINO = {
  chmurka: { nazwa: 'Chmurka', prosba: 'Opowiedz bajkę o chmurce', znak: '☁️' },
  smok: { nazwa: 'Smok', prosba: 'Opowiedz bajkę o smoku', znak: '🐲' },
  piraci: { nazwa: 'Piraci', prosba: 'Opowiedz bajkę o piratach', znak: '🦜' },
  sluchaweczka: { nazwa: 'Słuchawki', prosba: 'Opowiedz bajkę o słuchawkach', znak: '🎧' },
  gwiazdka: { nazwa: 'Gwiazdka', prosba: 'Opowiedz bajkę o gwiazdce', znak: '🌟' },
  pierog: { nazwa: 'Pieróg', prosba: 'Opowiedz bajkę o pierogu', znak: '🥟' },
  wawel: { nazwa: 'Wawel', prosba: 'Opowiedz bajkę o Wawelu', znak: '🏰' },
  rakieta: { nazwa: 'Rakieta', prosba: 'Opowiedz bajkę o kosmosie', znak: '🚀' },
  korona: { nazwa: 'Korona', prosba: 'Opowiedz bajkę o koronie', znak: '👑' },
  dinozaur: { nazwa: 'Dinozaur', prosba: 'Opowiedz bajkę o dinozaurze', znak: '🦕' },
  miau: { nazwa: 'Kotek', prosba: 'Opowiedz bajkę o kotku', znak: '🐱' },
  detektyw: { nazwa: 'Detektyw', prosba: 'Opowiedz bajkę o detektywie', znak: '🔍' },
};

export const WIECZOR = {
  mojdzien: { nazwa: 'Mój dzień', prosba: 'Opowiedz bajkę o dzisiejszym dniu', znak: '☀️' },
  dlonie: { nazwa: 'Teatr dłoni', prosba: 'Opowiedz bajkę o dłoniach', znak: '👏' },
  latarenka: { nazwa: 'Do snu', prosba: 'Opowiedz bajkę o latarence', znak: '🌙' },
};

// Opowieści bez dodatkowych kadrów. Wybór na półce i prośba głosowa idą tą samą drogą.
export const CODZIENNE = {
  przedszkole: { nazwa: 'Kapcie', prosba: 'Opowiedz bajkę o przedszkolu', znak: '🎒' },
  klotnia: { nazwa: 'Koparka', prosba: 'Opowiedz bajkę o kłótni', znak: '🚜' },
  ciemno: { nazwa: 'Po ciemku', prosba: 'Opowiedz bajkę o ciemności', znak: '🌌' },
  zab: { nazwa: 'Ząbek', prosba: 'Opowiedz bajkę o mleczaku', znak: '🦷' },
  babcia: { nazwa: 'Babcia', prosba: 'Opowiedz bajkę o babci', znak: '👵' },
  braciszek: { nazwa: 'Braciszek', prosba: 'Opowiedz bajkę o braciszku', znak: '👶' },
  zguba: { nazwa: 'Przytulanka', prosba: 'Opowiedz bajkę o przytulance', znak: '🐘' },
  deszcz: { nazwa: 'Deszcz', prosba: 'Opowiedz bajkę o deszczu', znak: '🌧️' },
  przeprowadzka: { nazwa: 'Nowy dom', prosba: 'Opowiedz bajkę o przeprowadzce', znak: '📦' },
  zlosc: { nazwa: 'Złość', prosba: 'Opowiedz bajkę o złości', znak: '😤' },
};

export const PORY_ROKU = {
  wiosna: { nazwa: 'Wiosna', prosba: 'Opowiedz bajkę o wiośnie', znak: '🌱' },
  lato: { nazwa: 'Lato', prosba: 'Opowiedz bajkę o lecie', znak: '🌻' },
  jesien: { nazwa: 'Jesień', prosba: 'Opowiedz bajkę o jesieni', znak: '🍁' },
  zima: { nazwa: 'Zima', prosba: 'Opowiedz bajkę o zimie', znak: '⛄' },
  pisanki: { nazwa: 'Pisanki', prosba: 'Opowiedz bajkę o pisankach', znak: '🥚' },
  wakacje: { nazwa: 'Wakacje', prosba: 'Opowiedz bajkę o wakacjach', znak: '🏖️' },
  dozynki: { nazwa: 'Dożynki', prosba: 'Opowiedz bajkę o dożynkach', znak: '🌾' },
  andrzejki: { nazwa: 'Andrzejki', prosba: 'Opowiedz bajkę o andrzejkach', znak: '👟' },
  wigilia: { nazwa: 'Wigilia', prosba: 'Opowiedz bajkę o Wigilii', znak: '🎄' },
  nowyrok: { nazwa: 'Nowy Rok', prosba: 'Opowiedz bajkę o Nowym Roku', znak: '📅' },
};

export const NOC = { pokaz: 'Pokaż ekran', stop: 'Zatrzymaj' };

const dalej = new WeakMap();

// Po niepasującej odpowiedzi silnik powtarza drogi bez nazwy bajki.
// Rozpoznajemy tylko jednoznaczną parę z biblioteki, również po utracie poprzedniego kadru.
function powtorzoneDrogi(wybor) {
  if (!Array.isArray(wybor) || wybor.length !== 2) return null;
  let wynik = null;
  for (const { id, sceny } of BAJKI) {
    for (const [k, s] of Object.entries(sceny)) {
      if (s.w?.length !== wybor.length || !s.w.every(([n], i) => n === wybor[i])) continue;
      if (wynik || !Object.hasOwn(KINO, id)) return null;
      wynik = { id, klucz: id + '-' + k };
    }
  }
  return wynik;
}

// Odpowiedź może mieć wstęp („Wracamy!”), a doklejona scena nie ma już pola zrodlo.
export function scena(o) {
  if (!o?.tekst || o.powazne || o.telefon) return null;
  if (o.zrodlo === 'bajka') return powtorzoneDrogi(o.wybor);
  const id = o.zrodlo?.startsWith('bajka:') ? o.zrodlo.slice(6) : dalej.get(o);
  if (!Object.hasOwn(KINO, id)) return null;
  const bajka = BAJKI.find(b => b.id === id);
  const nazwa = Object.keys(bajka.sceny).find(k => o.tekst.endsWith(bajka.sceny[k].t));
  if (!nazwa) return null;
  const s = bajka.sceny[nazwa];
  if (s.d && o.potem?.tekst === bajka.sceny[s.d].t) dalej.set(o.potem, id);
  return { id, klucz: id + '-' + nazwa };
}

// Kolejne ujęcia są związane ze słowami, więc nie wyprzedzają wolniejszego lektora.
export function ujecie(klucz, tekst) {
  switch (klucz) {
    case 'chmurka-start': return tekst.includes('Wysoko nad domkiem') ? 'chmurka-dom' : klucz;
    case 'chmurka-koniec': return tekst.includes('ziewnęła') ? 'chmurka-sen' : klucz;
    case 'smok-zupa': return tekst.includes('zakręciło') ? 'smok-nos' : klucz;
    case 'smok-laka': return tekst.includes('Biedronki') ? 'smok-biedronka' : klucz;
    case 'piraci-start': return tekst.includes('butelce') ? 'piraci-butelka' : klucz;
    case 'piraci-koniec': return tekst.includes('Koniec bajeczki') ? 'piraci-powrot' : klucz;
    case 'sluchaweczka-start': return tekst.includes('brakuje') ? 'sluchaweczka-glosnik' : klucz;
    case 'sluchaweczka-okno': return tekst.includes('ziarenek') ? 'sluchaweczka-ziarna' : klucz;
    case 'gwiazdka-koniec': return tekst.includes('Dziękuję') ? 'gwiazdka-domek' : klucz;
    case 'pierog-truskawki': return tekst.includes('mące') ? 'pierog-maka' : klucz;
    case 'pierog-misie': return tekst.includes('uszkiem') ? 'pierog-uszko' : klucz;
    case 'wawel-chrzan':
    case 'wawel-pieprz': return tekst.includes('Buchnął') ? 'wawel-ogien' : klucz;
    case 'rakieta-start': return tekst.includes('pas zapięty') ? 'rakieta-lot' : klucz;
    case 'korona-start': return tekst.includes('na górce') ? 'korona-zamek' : klucz;
    case 'dinozaur-start': return tekst.includes('zaspał na śniadanie') ? 'dinozaur-budzik' : klucz;
    case 'miau-piesek': return tekst.includes('gołębie') ? 'miau-golebie' : klucz;
    case 'miau-przeciaga': return tekst.includes('Ziewnął') ? 'miau-ziewanie' : klucz;
    case 'detektyw-start': return tekst.includes('Wieczorem') ? 'detektyw-wieczor' : klucz;
    case 'detektyw-swiadkowie': return tekst.includes('słuchawki') ? 'detektyw-trop' : klucz;
    default: return klucz;
  }
}
