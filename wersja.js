// Numer wydania widoczny dla testera. Ten sam co w package.json (pilnuje tego test).
export const WERSJA = '1.0.0-test.24';
/** Krótko, na ekran: „wersja test.24”. */
export const PODPIS_WERSJI = 'wersja ' + WERSJA.replace(/^1\.0\.0-/, '');
/** Co nowego, od najnowszej wersji. Pierwszy punkt najnowszej pokazuje się raz na ekranie snu, reszta w panelu dla dorosłego. */
export const NOWOSCI = [
  ['test.24', ['Pandziczek jest teraz ostry cały czas. Wcześniej po kilkunastu sekundach tracił połowę ostrości, na każdym telefonie.', 'Szybszy start i mniej przycięć, także na słabym internecie.', 'Nowy panel dla rodzica: nauka, rozmowy i kartki od razu na górze.', 'Siedem nowych bajek z wyborem drogi, na przykład o smoku, piratach i dinozaurze.', '„Co to znaczy…?”: ponad sto trudnych słów i powiedzonek.']],
  ['test.23', ['Kartki do druku dla dziecka: szlaczki, litery, imię, kolorowanki, labirynty i zadania.', 'Podsumowanie tygodnia: co dziecko ćwiczyło, co już idzie i gdzie przyda się twoja pomoc.', 'Pandziczek rozumie więcej zwykłych zdań.', 'Nowa wersja strony wchodzi od razu, także na wolnym internecie.']],
  ['test.22', ['„Zrób grę”: dziecko od 9 lat układa grę razem z AI.', '„Pogadajcie”: gotowe rozmowy z dzieckiem i umowa na lodówkę.', '„Sprawdź Pandziczka”: zadaj mu trudne pytania, zanim zrobi to dziecko.']],
  ['test.21', ['Pandziczek rozumie zwykłe życzenia, na przykład „chcę coś pokolorować”.', 'Pandziczek na ekranie telefonu (aplikacja na Androida).']],
  ['test.20', ['Zwykła pogawędka bez powtarzania się.', 'Pisanie palcem po śladzie, kolorowanki i zabawa w kolory.']],
];
