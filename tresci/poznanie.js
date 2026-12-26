// Pierwsze „dzień dobry” jest dla dorosłych: kim jest Pandziczek, co umie i na co uważać. Krótko i z obrazkami.
export const DLA_DOROSLYCH = [
  { t: 'Dzień dobry! Jestem Pandziczek, bajkowa panda AI. Zanim pobawię się z dzieckiem, chcę się przedstawić.', n: 'radosc', g: 'pomachaj' },
  { t: 'Rozmawiam, opowiadam bajki, pokazuję świat na globusie i pomagam w liczeniu, czytaniu i angielskim. Starszym dzieciom pokazuję, jak mądrze korzystać z AI.', sam: 'Opowiadam bajki, pokazuję świat na globusie i pomagam w liczeniu, czytaniu i angielskim. Znam tylko gotowe odpowiedzi, więc nie na każde pytanie odpowiem.', o: ['📖', '🌍', '🧮', '🔤'], n: 'pogoda', g: 'kiwnij' },
  { t: 'Rozmów nie zapisuję, reklam nie mam i nie łączę dziecka z obcymi. Gdy zauważę coś niepokojącego, pokażę wam znak. Nie wyłapię wszystkiego, więc pytajcie dziecko, jak było.', o: ['🔒', '🛡️', '🔔'], n: 'pogoda', g: 'sluchawki' },
  { t: 'Jestem wersją testową i mogę się pomylić, dlatego bądźcie w pobliżu. A teraz powiedzcie mi, z kim będę się bawić!', n: 'radosc', g: 'glowka' },
];
/** Te same kroki jako gotowe wypowiedzi. Bez domowego komputera Pandziczek mówi uczciwie, że umie mniej. */
export const przedstawienie = (sam = false) => DLA_DOROSLYCH.map((k) => ({ tekst: (sam && k.sam) || k.t, nastroj: k.n, gest: k.g, ...(k.o ? { obrazek: k.o } : {}) }));
