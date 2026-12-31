// Pilnuje, żeby Pandziczek był ostry. Ostrość spada tylko wtedy, gdy telefon naprawdę nie nadąża, i wraca, gdy nadąża albo gdy obniżenie nic nie dało.
// Do wersji test.23 był tu błąd: spokojna panda jest rysowana 30 razy na sekundę, a program brał to za wolny telefon i po 12 sekundach na każdym urządzeniu zostawała połowa ostrości.
export const OKNO = 90, WOLNO = .042, NAJMNIEJ = .6, KROK = .84;
export class Plynnosc {
  constructor() { this.skala = 1; this.okno = []; this.naPelnej = 0; this.dobre = 0; this.powroty = 0; this.stop = false; this.klatkaS = 0; }
  /** Czas jednej narysowanej klatki w sekundach. Zwraca true, gdy zmieniła się ostrość. */
  klatka(dt) {
    if (dt > .5) return false; this.okno.push(dt); if (this.okno.length < OKNO) return false;
    const m = this.okno.sort((a, b) => a - b)[Math.floor(OKNO * 2 / 3)], byla = this.skala; this.okno = []; this.klatkaS = m;
    if (m > WOLNO) {
      this.dobre = 0; if (this.stop) return false;
      if (this.skala === 1) this.naPelnej = m;
      if (this.skala > NAJMNIEJ) this.skala = Math.max(NAJMNIEJ, this.skala * KROK);
      else if (m > this.naPelnej * .85) { this.skala = 1; this.stop = true; }          // mniej punktów, a klatki tak samo rzadkie: to nie karta graficzna, więc wracamy do pełnej ostrości i zostajemy
    } else if (this.skala < 1 && ++this.dobre >= 5 && this.powroty < 2) { this.dobre = 0; this.powroty++; this.skala = 1; }      // chwilowa zadyszka, na przykład przy wczytywaniu
    return this.skala !== byla;
  }
}

// Szybka reakcja na przerwy podczas mówienia. Pierwsza klatka po wznowieniu
// nie ma poprzedniczki, więc nie mierzymy czasu spędzonego w tle.
// Limit jest osobny od pomiaru 90 klatek. Nie zmienia położenia ani ruchu ust.
export class LimitMowy {
  skala = 1;
  poprzednia = false;
  dobre = 0;
  zmiany = 0;

  klatka(dt, mowi, widoczna) {
    const ciagla = widoczna && this.poprzednia && mowi;
    this.poprzednia = widoczna && mowi;
    if (!ciagla) return;
    if (dt > .1) {
      this.dobre = 0;
      if (this.skala > NAJMNIEJ) {
        this.skala = this.skala === 1 ? KROK : NAJMNIEJ;
        this.zmiany++;
      }
    } else if (this.skala < 1) {
      // Powrót dopiero po kilku sekundach płynnej mowy. Bez migania między zdaniami.
      this.dobre = dt <= WOLNO ? this.dobre + 1 : 0;
      if (this.dobre >= 180) {
        this.dobre = 0;
        this.skala = this.skala === NAJMNIEJ ? KROK : 1;
      }
    }
  }
}
