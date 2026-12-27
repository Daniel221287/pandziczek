// Co Pandziczek mówi, gdy sam wraca do tego, o czym dziecko opowiadało. Kod: wspolne/kolega.js.
// {n}: nazwa z naszej tabeli w mianowniku, dlatego zawsze stoi po dwukropku. {M} i {D}: imię zwierzaka („Burek”, „Burka”).
// Zasady: bez „mówiłaś” i „mówiłeś”, najwyżej jedno pytanie, żadnego „tęskniłem” ani „wróć jutro”. Pytania prowadzą do ludzi, zwierzaków i zabawy bez ekranu.

/** Początek, zależnie od tego, po czym rozmowa stanęła. */
export const WSTEP = {
  nuda: { t: ['Ojej, nuda! To ja coś mam!', 'Na nudę mam sposób!'], d: ['Na nudę coś się znajdzie.', 'Na nudę najlepszy jest stary, dobry temat.'] },
  niewiem: { t: ['Nic nie szkodzi! To ja coś powiem.', 'To ja podpowiem temat!'], d: ['Spoko, to ja coś rzucę.', 'Nie szkodzi. Mam pomysł na temat.'] },
  dobrze: { t: ['Dobrze!', 'Super!'], d: ['Super!', 'Dobra!'] },
  gadamy: { t: ['Jasne, pogadajmy!', 'O, bardzo chętnie!'], d: ['Jasne, gadamy!', 'Chętnie!'] },
  nielapie: { t: ['Hmmm, tego jeszcze nie łapię. Ale o czymś pamiętam!', 'Oj, tu moje uszka się pogubiły. Za to coś pamiętam!'], d: ['Tego jeszcze nie łapię. Ale coś innego pamiętam.', 'Tu się pogubiłem. Wracam do czegoś, co pamiętam.'] },
  witaj: { t: [''], d: [''] },
};

export const WRACA = {
  zwierzak: { t: ['Przypomniał mi się twój zwierzak.', 'Jedna ważna sprawa: twój zwierzak!'], d: ['Przypomniał mi się twój zwierzak.', 'Wracam do ważnej sprawy: twój zwierzak.'], p: ['Jak ma na imię?'], r: ['Aha! Przekaż pozdrowienia od pandy.'] },
  imieM: { t: [''], d: [''], p: ['A co dziś porabia {M}?', 'A jaki humor ma dziś {M}?', 'A gdzie teraz jest {M}?'], r: ['Hihihi! Przekaż pozdrowienia od pandy.', 'Wszystko jasne! Pomachaj ode mnie łapką.'] },
  imieD: { t: [''], d: [''], p: ['A co tam u {D}?', 'A opowiesz mi coś śmiesznego o zabawach {D}?'], r: ['Hihihi! Przekaż pozdrowienia od pandy.', 'Wszystko jasne! Pomachaj ode mnie łapką.'] },
  jedzonko: { t: ['Mam w główce karteczkę z napisem: ulubione jedzonko. Jest na niej: {n}!'], d: ['Prowadzę listę ulubionych smaków. Na razie jest na niej: {n}.'], p: ['Co jeszcze na nią dopiszemy?'], r: ['Dopisane! Ta karteczka pachnie coraz lepiej.', 'Mniam, dopisuję! Aż mi zaburczało w brzuszku.'] },
  zajecie: { t: ['Pamiętam, co lubisz: {n}! Na to nie trzeba ekranu. Zawołaj kogoś z domu i do dzieła, a ja sobie odpocznę.', 'Mam pomysł! Pamiętam, co lubisz: {n}. Zaproś kogoś z domu i do dzieła!'], d: ['Pamiętam, co lubisz: {n}. Dobry moment, żeby odłożyć ekran i się tym zająć.', 'Pomysł na teraz: {n}. Lubisz to, a ekran nie jest do tego potrzebny.'] },
  zabawka: { t: ['Ciągle chodzi mi po główce jedna rzecz: {n}!', 'Przypomniała mi się twoja zabawa: {n}!'], d: ['Wracam do jednego tematu: {n}.', 'Chodzi mi po głowie jedna rzecz: {n}.'], p: ['Kogo najłatwiej namówić na taką zabawę?', 'Kogo z domu zaprosisz dziś do tej zabawy?'], r: ['Ooo, to dobrana drużyna!', 'Super! We dwoje bawi się dwa razy lepiej.'] },
  wyprawa: { t: ['Ciągle myślę o twojej wyprawie: {n}!', 'Wracam jeszcze do twojej przygody: {n}!'], d: ['Wracam do twojej wyprawy: {n}.', 'Jeszcze słowo o twojej wyprawie: {n}.'], p: ['Z kim było tam najweselej?', 'Co było tam najśmieszniejsze?'], r: ['Ooo, już to sobie wyobrażam!', 'Hihihi, dobra wyprawa to dobra ekipa!'] },
  plany: { t: ['Pamiętam o twoich planach: {n}!'], d: ['Pamiętam o twoich planach: {n}.'], p: ['Co tam zrobisz najpierw?', 'Co zabierasz ze sobą?'], r: ['Ooo, to ci ciekawe! Opowiedz o tym też w domu.', 'Dobrze wiedzieć! Taką wyprawę planuje się razem z kimś dorosłym.'] },
  pychota: { t: ['Burczy mi w brzuszku, bo przypomniała mi się jedna pyszność: {n}!'], d: ['Od tamtej pory myślę o jednym: {n}.'], p: ['Zostało jeszcze troszeczkę?', 'Pomożesz następnym razem w kuchni?'], r: ['Mniam! Kucharzom należą się brawa.', 'Dobrze wiedzieć! Pochwal kucharzy ode mnie.'] },
  spotkanie: { t: ['Ciągle myślę o twoim spotkaniu: {n}!'], d: ['Wracam do twojego spotkania: {n}. Niezła historia.'], p: ['Komu jeszcze o tym opowiesz?'], r: ['O, to na pewno będzie ciekawa rozmowa!', 'Super! Takie historie najlepiej opowiada się przy stole.'] },
};

/** Dziecko powiedziało, jak ma na imię zwierzak. */
export const NOWE_IMIE = { t: ['{M}! Ale ładne imię! Teraz wiem, o kogo pytać.', '{M}! Od razu widać, że to ktoś ważny. Zapamiętuję!'], bez: ['Ale fajnie! Zwierzak z imieniem to już prawdziwy domownik. Zapamiętuję!', 'Super, imię zapamiętane!'], d: ['{M}! Dobre imię. Zapamiętuję.', '{M}. Pasuje do zwierzaka z charakterem. Zapamiętuję!'], p: ['Co najbardziej lubi robić?', 'Kto wymyślił to imię?'], r: ['Hihihi, to się dogadamy! Przekaż pozdrowienia od pandy.', 'Wszystko jasne! Pomachaj ode mnie łapką.'] };
export const BEZ_IMIENIA = ['Nic nie szkodzi! Zwierzak i tak wie, kto go lubi.', 'Jasne! Dobre imię czasem trzeba długo wymyślać.'];
/** „Jak ma na imię mój brat?” */
export const IMION_LUDZI = ['Imion ludzi z twojego domu nie zapamiętuję, to wasza prywatna sprawa. Ale pomachaj ode mnie łapką!', 'Tego nie zapisuję. Imiona domowników zostają u was w domu, tak jest najlepiej.'];
/** „Jak ma na imię mój piesek?” */
export const PAMIETAM_IMIE = ['Pewnie, że pamiętam! {M}!', 'To proste: {M}!'], NIE_ZNAM_IMIENIA = { t: 'Tego jeszcze nie wiem.', p: 'Jak ma na imię?' };
/** Kolejne „nudzi mi się”: za każdym razem inny pomysł, najpierw bez ekranu. */
export const NUDA = {
  t: ['Zadanie specjalne: znajdź w domu trzy okrągłe rzeczy! A jeśli wolisz zostać ze mną, wybierz coś z obrazków.', 'Zbuduj z poduszek norkę dla pluszaków! Albo wybierz zabawę ze mną.', 'Zapytaj kogoś w domu, w co się bawił, gdy był mały. To dopiero historie! Albo wybierz coś tutaj.'],
  d: ['Wyzwanie: ułóż wieżę z dziesięciu różnych rzeczy. Albo wybierz coś tutaj.', 'Napisz do kogoś z domu list szyfrem i niech go złamie. Albo wybierz coś ze mną.', 'Zapytaj kogoś w domu o najgłupszy pomysł z dzieciństwa. Te historie są najlepsze. Albo wybierz coś tutaj.'],
};
