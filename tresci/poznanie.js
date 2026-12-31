// Zamknięty pokaz dla rodzica. Żadnego swobodnego wejścia, sesji ani profilu przed PIN-em.
export const DLA_DOROSLYCH = [
  { t: 'Dzień dobry! Jestem Pandziczek, bajkowa panda AI.', n: 'radosc', g: 'pomachaj' },
  { t: 'Tak opowiadam bajki. Chmurka nie może zasnąć. Co jej pomoże?', n: 'pogoda', g: 'pokaz' },
  { t: 'Rozmów nie zapisuję. Nie ma tu reklam ani obcych osób.', n: 'pogoda', g: 'sluchawki' },
  { t: 'Jestem wersją testową. Mogę się pomylić. Bądźcie w pobliżu.', n: 'pogoda', g: 'kiwnij' },
];

export const KADRY = {
  start: 'Chmurka nad domem z zapalonym światłem',
  gwiazdki: 'Chmurka liczy trzy świecące gwiazdki',
  ksiezyc: 'Chmurka przytula księżyc',
};

/** Obie wersje korzystają z tej samej drogi dźwięku co reszta krótkich wypowiedzi. */
export function przedstawienie(sam = false, przygotuj = (o) => o) {
  const [witaj, pytanie, zasady, uwaga] = DLA_DOROSLYCH.map((k) => ({ tekst: k.t, nastroj: k.n, gest: k.g }));
  const odpowiedz = (kadr, tekst) => przygotuj({
    tekst, kadr, nastroj: 'radosc', gest: 'glowka',
    potem: { ...zasady, kadr },
  });
  return [
    przygotuj(witaj),
    przygotuj({ ...pytanie, kadr: 'start' }),
    {
      ...odpowiedz('gwiazdki', 'Chmurka liczy gwiazdki. Raz, dwa… Już śpi!'),
      drugi: odpowiedz('ksiezyc', 'Chmurka przytula księżyc. Ojej, już chrapie!'),
    },
    przygotuj({ ...uwaga, opis: (sam ? 'Mam gotowe odpowiedzi. ' : '') + 'Kropka przy kłódce sygnalizuje trudny temat. Nie wszystko wyłapię.' }),
  ];
}
