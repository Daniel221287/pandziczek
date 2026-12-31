// Nie zbieramy imion ani głosu. W pamięci zostaje tylko kolejność przy tym ekranie.
const kolej = new WeakMap();
const role = ['slonko', 'chmurka'];
export const obrazkiDuetu = {
  ogrodek: [
    ['Tulipan 🌷', 'Słonecznik 🌻'], ['Staw 💧', 'Domek 🏠'],
    ['Motyl 🦋', 'Ślimak 🐌'], ['Tęcza 🌈', 'Gwiazdki ⭐'],
  ],
  duet: [
    ['Klap 👏', 'Tup 👣'], ['Hau 🐶', 'Miau 🐱'],
    ['Szu 🍃', 'Bzz 🐝'], ['Kwa 🦆', 'Kum 🐸'],
  ],
};

// Podczas budowania drzewek zbieramy równoważne zdania. To samo źródło
// zasila rozmowę i listę do nagrania, także dla wszystkich kombinacji echa.
const kwestie = new Map();
function zdanie(...wersje) {
  kwestie.set(wersje[0], wersje);
  return wersje[0];
}

function ogrodek(kto, ruch) {
  switch (ruch) {
    case 0:
      return zdanie('Grajcie jako Słonko i Chmurka.', 'Są dwie role, Słonko i Chmurka.', 'Słonko i Chmurka zakładają ogród.') + ' ' +
        zdanie(kto + ', wybierz kwiat.', kto + ', co zasadzisz?');
    case 1: return zdanie(kto + ', co dodasz za kwiatkiem?', kto + ', staw czy domek?');
    case 2: return zdanie(kto + ', kto odwiedzi ogródek?', kto + ', wybierz gościa.');
    case 3: return zdanie(kto + ', co pojawi się na niebie?', kto + ', jak ozdobisz niebo?');
    case 4:
      return zdanie('Oto wasz wspólny ogródek!', 'Wasz wspólny ogród kwitnie!', 'Wspólny ogród gotowy!') + ' ' +
        zdanie('Jak go nazwiecie?', 'Wymyślcie dla niego nazwę.', 'Jaka nazwa do niego pasuje?');
  }
}

function echo(kto, ciag, ruch) {
  if (!ruch) {
    return zdanie('Jedno z was to Słonko, drugie to Chmurka.', 'Echo dla Słonka i Chmurki!', 'Słonko i Chmurka grają w echo.') + ' ' +
      zdanie(kto + ', wybierz i zrób pierwszy dźwięk.', kto + ', zacznij od klaśnięcia albo tupnięcia.');
  }
  if (ruch === 4) {
    return zdanie('Teraz razem!', 'Powiedzcie to razem!', 'Czas na wspólne echo!') + ' ' +
      zdanie('Powtórzcie ' + ciag + '!', 'Wasze echo to ' + ciag + '!', 'A teraz ' + ciag + '!');
  }
  return zdanie(kto + ', powtórz ' + ciag + ' i dodaj swój dźwięk.', kto + ', zrób ' + ciag + ' i dołóż coś od siebie.');
}

const bezEkranu = {
  ogrodek: zdanie('Teraz bez ekranu narysujcie wspólny ogródek.'),
  duet: zdanie('Zagrajcie bez ekranu, na zmianę klaszcząc i tupiąc.'),
};

function ruch(gra, osoba, wybrane) {
  const pola = obrazkiDuetu[gra], i = wybrane.length;
  const kto = osoba ? 'Chmurko' : 'Słonko';
  const ciag = gra === 'duet' ? wybrane.map((n, j) => pola[j][n].split(' ')[0].toLowerCase()).join(', ') : '';
  const tekst = gra === 'ogrodek' ? ogrodek(kto, i) : echo(kto, ciag, i);
  const kadr = { gra, kto: i === pola.length ? 'razem' : role[osoba], wybrane };
  const scena = { kadr, tekst };
  if (ciag) scena.odpowiedz = ciag;
  if (gra === 'ogrodek' && i === 2 && wybrane[1] === 1) scena.odpowiedz = 'dom';
  if (gra === 'ogrodek' && i === 4 && wybrane[3] === 1) scena.odpowiedz = 'gwiazdy';
  if (i < pola.length) {
    scena.bezEkranu = bezEkranu[gra];
    scena.drogi = pola[i].map((n, j) => [n, ruch(gra, 1 - osoba, [...wybrane, j])]);
  }
  return scena;
}

const start = Object.fromEntries(Object.keys(obrazkiDuetu).map(gra => [gra, [ruch(gra, 0, []), ruch(gra, 1, [])]]));
export const kwestieDuetu = [...kwestie.values()];

export function weDwoje(m, gra) {
  if (!kolej.has(m)) kolej.set(m, {});
  const stan = kolej.get(m), osoba = stan[gra] || 0;
  stan[gra] = 1 - osoba;
  return start[gra][osoba];
}
