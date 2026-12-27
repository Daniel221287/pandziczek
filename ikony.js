// Własne rysunki. Każda zabawa ma inny kształt, więc działa też na ekranie w trybie „papier” bez kolorów.
const C = '#2b2320', R = '#e58baa', Z = '#6e9f4e', K = '#fbf4ec', N = '#8cc4d8', Y = '#f2c14e';
const rys = (w, vb = 48) => `<svg viewBox="0 0 ${vb} ${vb}" aria-hidden="true" focusable="false">${w}</svg>`;
const kr = `stroke="${C}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
export const IKONY = {
  mikrofon: rys(`<rect x="17" y="5" width="14" height="24" rx="7" fill="${K}"/><path d="M10 22v2a14 14 0 0 0 28 0v-2M24 38v6M16 44h16" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`),
  fale: rys(`<g stroke="${K}" stroke-width="5" stroke-linecap="round"><path class="f1" d="M8 19v10"/><path class="f2" d="M16 13v22"/><path class="f3" d="M24 8v32"/><path class="f2" d="M32 13v22"/><path class="f1" d="M40 19v10"/></g>`),
  lapka: rys(`<g fill="${K}"><ellipse cx="24" cy="31" rx="12" ry="10.5"/><ellipse cx="9.5" cy="21" rx="4.6" ry="6" transform="rotate(-24 9.5 21)"/><ellipse cx="18.5" cy="12.5" rx="4.8" ry="6.6" transform="rotate(-8 18.5 12.5)"/><ellipse cx="29.5" cy="12.5" rx="4.8" ry="6.6" transform="rotate(8 29.5 12.5)"/><ellipse cx="38.5" cy="21" rx="4.6" ry="6" transform="rotate(24 38.5 21)"/></g>`),
  kropki: rys(`<g fill="${K}"><circle class="k1" cx="11" cy="25" r="5"/><circle class="k2" cx="24" cy="25" r="5"/><circle class="k3" cx="37" cy="25" r="5"/></g>`),
  olowek: rys(`<path d="M9 39l3-11L32 8l8 8-20 20z" fill="${K}"/><path d="M28 12l8 8" stroke="#c9527b" stroke-width="3"/>`),
  klocki: rys(`<rect x="6" y="25" width="17" height="17" rx="3" fill="${R}" ${kr}/><rect x="25" y="25" width="17" height="17" rx="3" fill="${N}" ${kr}/><path d="M24 6l10 16H14z" fill="${Y}" ${kr}/>`),
  coumiem: rys(`<path d="M24 6l5.2 11 12 1.6-8.8 8.3 2.2 12L24 33l-10.600 5.900 2.200-12L6.800 18.600l12-1.600z" fill="${Y}" ${kr}/><path d="M18.500 23.500l4 4 7.500-8" ${kr}/>`),
  nauka: rys(`<path d="M17 13V9a7 7 0 0 1 14 0v4" fill="none" ${kr}/><path d="M9 24a12 12 0 0 1 12-12h6a12 12 0 0 1 12 12v15a4 4 0 0 1-4 4H13a4 4 0 0 1-4-4z" fill="${R}" ${kr}/><path d="M15 28h18v15H15z" fill="${Y}" ${kr}/><path d="M24 28v6M18 20h12" ${kr}/>`),
  liczymy: rys(`<path d="M7 7v35M41 7v35" ${kr}/><path d="M7 15h34M7 25h34M7 35h34" ${kr}/><g ${kr}><circle cx="14" cy="15" r="4" fill="${R}"/><circle cx="23" cy="15" r="4" fill="${R}"/><circle cx="34" cy="25" r="4" fill="${Z}"/><circle cx="25" cy="25" r="4" fill="${Z}"/><circle cx="16" cy="25" r="4" fill="${Z}"/><circle cx="14" cy="35" r="4" fill="${Y}"/></g>`),
  literki: rys(`<rect x="6" y="8" width="36" height="33" rx="6" fill="${Y}" ${kr}/><path d="M16 34l8-20 8 20M19 27h10" fill="none" ${kr} stroke-width="3.4"/>`),
  bajka: rys(`<path d="M24 14c-5-5-12-6-18-5v28c6-1 13 0 18 5 5-5 12-6 18-5V9c-6-1-13 0-18 5z" fill="${K}" ${kr}/><path d="M24 14v28" ${kr}/><path d="M33 16l1.8 3.7 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6z" fill="${Y}" stroke="${C}" stroke-width="1.6" stroke-linejoin="round"/>`),
  zagadka: rys(`<path d="M14 38a10 10 0 0 1-2-19.700A12 12 0 0 1 35 15a11 11 0 0 1 1 23z" fill="${N}" ${kr}/><path d="M20 21a4.600 4.600 0 1 1 6.500 4.300c-1.700.8-2.300 1.600-2.300 3.400" fill="none" ${kr} stroke-width="3.2"/><circle cx="24.200" cy="33.400" r="2.100" fill="${C}"/>`),
  angielski: rys(`<path d="M5 8h27a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H16l-8 7v-7H5a0 0 0 0 1 0 0V8z" fill="${R}" ${kr}/><path d="M12 14v10M12 19h7M19 14v10M26 18v6" ${kr} stroke-width="3"/><circle cx="26" cy="13.800" r="1.900" fill="${C}"/><path d="M40 21v17l-6-5" fill="none" ${kr}/>`),
  ciekawostka: rys(`<circle cx="24" cy="24" r="12.500" fill="${Z}" ${kr}/><path d="M17 17c4 2 7-1 10 1s1 6 5 7M15 28c4-1 6 1 8 4" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/><path d="M12.500 29C5 34 3 38 5 40c3 3 15-2 26-11.500S46 11 43 8c-2-2-6 0-10.500 3.500" fill="none" ${kr}/>`),
  uczucia: rys(`<circle cx="24" cy="25" r="17" fill="${Y}" ${kr}/><circle cx="18" cy="22" r="2.300" fill="${C}"/><circle cx="30" cy="22" r="2.300" fill="${C}"/><path d="M16 29c2 6 14 6 16 0" fill="none" ${kr} stroke-width="3"/>`),
  pamiec: rys(`<rect x="4" y="12" width="20" height="27" rx="4" fill="${K}" ${kr} transform="rotate(-8 14 25)"/><rect x="23" y="9" width="20" height="27" rx="4" fill="${R}" ${kr} transform="rotate(8 33 22)"/><path d="M14 20l1.600 3.200 3.600.5-2.600 2.500.6 3.600-3.200-1.700-3.200 1.700.6-3.600-2.600-2.500 3.600-.5z" fill="${Y}" stroke="${C}" stroke-width="1.500" stroke-linejoin="round"/><path d="M29 24c2-6 8-8 11-7 0 5-3 10-9 10z" fill="${K}" opacity=".9"/>`),
  oddech: rys(`<path d="M7 41C7 20 18 8 41 7c0 21-9 33-27 32" fill="${Z}" ${kr}/><path d="M7 41C14 30 22 22 32 16M17 29v-8M24 23h9" fill="none" stroke="${K}" stroke-width="2.600" stroke-linecap="round"/>`),
  odcinki: rys(`<rect x="5" y="18" width="38" height="24" rx="4" fill="${N}" ${kr}/><path d="M5 18l36-9 2 7-36 9z" fill="${K}" ${kr}/><path d="M14 15.700l4 5M24 13.200l4 5M34 10.700l4 5" ${kr}/><path d="M20 25.500l10 5.500-10 5.500z" fill="${K}" ${kr}/>`),
  zart: rys(`<circle cx="14" cy="18" r="8.5" fill="${N}" ${kr}/><circle cx="34" cy="18" r="8.5" fill="${N}" ${kr}/><path d="M22.500 17q1.500-1.500 3 0" fill="none" ${kr}/><path d="M24 21c5 0 6 8 0 8s-5-8 0-8z" fill="${R}" ${kr}/><path d="M24 32c-4-3-9-2-15 5 5 3 11 3 15-1 4 4 10 4 15 1-6-7-11-8-15-5z" fill="${C}" ${kr}/>`),
  quiz: rys(`<path d="M14 6h20v12a10 10 0 0 1-20 0z" fill="${Y}" ${kr}/><path d="M14 9H6c0 8 3 11 9 12M34 9h8c0 8-3 11-9 12M24 28v7M15 42h18l-2-7H17z" fill="none" ${kr}/><path d="M17 35h14l2 7H15z" fill="${Z}" ${kr}/><path d="M24 10l1.600 3.200 3.600.5-2.600 2.500.6 3.600-3.200-1.700-3.200 1.700.6-3.600-2.600-2.500 3.600-.5z" fill="${K}" stroke="${C}" stroke-width="1.400" stroke-linejoin="round"/>`),
  kalendarz: rys(`<rect x="6" y="9" width="36" height="33" rx="5" fill="${K}" ${kr}/><path d="M6 14a5 5 0 0 1 5-5h26a5 5 0 0 1 5 5v5H6z" fill="${R}" ${kr}/><path d="M15 5v8M33 5v8" ${kr} stroke-width="3.4"/><path d="M24 37.500c-4.500-3.200-7.500-5.600-7.500-8.800a3.900 3.900 0 0 1 7.500-1.600 3.900 3.900 0 0 1 7.500 1.600c0 3.200-3 5.600-7.500 8.800z" fill="#c9527b" stroke="${C}" stroke-width="1.800" stroke-linejoin="round"/>`),
  pogaduchy: rys(`<path d="M7 6h23a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5H18l-8 7v-7H7a5 5 0 0 1-5-5v-9a5 5 0 0 1 5-5z" fill="${K}" ${kr}/><circle cx="11" cy="15.500" r="2.300" fill="${C}"/><circle cx="18.500" cy="15.500" r="2.300" fill="${C}"/><circle cx="26" cy="15.500" r="2.300" fill="${C}"/><path d="M40 18h1a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5h-1v6l-8-6h-9a5 5 0 0 1-5-5v-2h12a10 10 0 0 0 10-10z" fill="${R}" ${kr}/>`),
  misje: rys(`<path d="M24 6v6M4.500 21v8M43.500 21v8" ${kr} stroke-width="3"/><circle cx="24" cy="5" r="3" fill="${R}" ${kr}/><rect x="8" y="12" width="32" height="25" rx="9" fill="${N}" ${kr}/><rect x="13" y="17.500" width="22" height="10" rx="5" fill="${K}" ${kr}/><circle cx="19" cy="22.500" r="2.200" fill="${C}"/><circle cx="29" cy="22.500" r="2.200" fill="${C}"/><path d="M19 32c3 2 7 2 10 0" fill="none" ${kr}/><path d="M17 37h14v6H17z" fill="${Y}" ${kr}/>`),
  lamiglowka: rys(`<path d="M7 16h9.500c-3.500-9 10.500-9 7 0H33v9.500c9-3.500 9 10.500 0 7V42H7z" fill="${R}" ${kr}/><path d="M7 25.500c6-2.500 6 7.500 0 5" fill="${K}" ${kr}/>`),
  prawda: rys(`<circle cx="16" cy="19" r="13" fill="${Z}" ${kr}/><path d="M9.500 19.500l4.500 5 8-10" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="33.500" cy="32.500" r="11.500" fill="${R}" ${kr}/><path d="M29 28l9 9M38 28l-9 9" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`),
  szyfr: rys(`<path d="M15 21v-6a9 9 0 0 1 18 0v6" fill="none" ${kr} stroke-width="4"/><rect x="8" y="20" width="32" height="23" rx="6" fill="${Y}" ${kr}/><path d="M14 31.500h0M21 31.500h0M28 31.500h0M35 31.500h0" stroke="${C}" stroke-width="5.500" stroke-linecap="round"/><path d="M12 38h24" ${kr}/>`),
  wyzwanie: rys(`<path d="M3 42l14-23 8 12 5-7 15 18z" fill="${Z}" ${kr}/><path d="M17 19V5" ${kr} stroke-width="3"/><path d="M17 5h15l-4.500 4.500L32 14H17z" fill="${R}" ${kr}/><path d="M12 28l5 3 4-4" fill="none" stroke="${K}" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>`),
  rozmowki: rys(`<path d="M10 5h28a6 6 0 0 1 6 6v17a6 6 0 0 1-6 6H23l-10 9v-9h-3a6 6 0 0 1-6-6V11a6 6 0 0 1 6-6z" fill="${K}"/><path d="M4 19.500h40V28a6 6 0 0 1-6 6H23l-10 9v-9h-3a6 6 0 0 1-6-6z" fill="#d8435a"/><path d="M10 5h28a6 6 0 0 1 6 6v17a6 6 0 0 1-6 6H23l-10 9v-9h-3a6 6 0 0 1-6-6V11a6 6 0 0 1 6-6zM4 19.500h40" fill="none" ${kr}/>`),
  slowka: rys(`<rect x="7" y="4" width="34" height="40" rx="6" fill="${K}" ${kr}/><path d="M24 14c-3-3-10-2-10 5 0 6 5 9 7.500 9 1 0 1.500-.6 2.500-.6s1.500.6 2.500.6c2.500 0 7.500-3 7.500-9 0-7-7-8-10-5z" fill="${R}" ${kr}/><path d="M24 14c0-3 1-5 4-6" fill="none" ${kr}/><path d="M13 36.500h7M24 36.500h4M32 36.500h3" ${kr} stroke-width="3.6"/>`),
  odglosy: rys(`<path d="M19 13c-3-5 1-8 4-8 0 3 4 2 3 8" fill="${R}" ${kr}/><circle cx="21" cy="27" r="15" fill="${Y}" ${kr}/><path d="M35 22l9 5-9 5z" fill="${R}" ${kr}/><circle cx="27" cy="22" r="2.500" fill="${C}"/><path d="M9 28c2 7 11 7 12 0" fill="${K}" ${kr}/><path d="M16 42v3M26 42v3" ${kr}/>`),
  globus: rys(`<path d="M35 6a19 19 0 0 1-24 29" fill="none" ${kr} stroke-width="3"/><path d="M25 38v5M15 44h20" ${kr} stroke-width="3.6"/><circle cx="22" cy="19.500" r="14.500" fill="${N}" ${kr}/><path d="M10 14c3-5 8-7 12-6 2 3-1 5-3 6s-1 5-4 5-3-3-5-5zM15 22c4-1 7 1 8 4s-2 5-3 7c-4-1-7-5-5-11zM27 12c3-2 6 0 8 3s1 6 0 8c-3 1-3-2-6-2s-4-5-2-9z" fill="${Z}" stroke="${C}" stroke-width="1.600" stroke-linejoin="round"/>`),
  rekordy: rys(`<path d="M13 3h9l5 14h-9zM35 3h-9l-5 14h9z" fill="${R}" ${kr}/><circle cx="24" cy="30" r="14" fill="${Y}" ${kr}/><path d="M20 26l5-4v16M20 38h9.500" fill="none" ${kr} stroke-width="3.400"/>`),
  pisz: rys(`<path d="M8 41l3-11L31 10l8 8-20 20z" fill="${Y}" ${kr}/><path d="M27 14l8 8M11 30l8 8" ${kr}/>`),
  klodka: rys(`<rect x="11" y="21" width="26" height="20" rx="5" fill="currentColor"/><path d="M16 21v-5a8 8 0 0 1 16 0v5" fill="none" stroke="currentColor" stroke-width="4"/>`),
  zamknij: rys(`<path d="M13 13l22 22M35 13L13 35" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>`),
};
/** Obrazek i nazwa każdej zabawy. Nazwy rozumie też mózg Pandziczka, więc o zabawę można po prostu poprosić. */
const ZABAWY = {
  pogaduchy: ['💬', 'Pogaduchy'], bajka: ['📖', 'Bajka'], zart: ['😂', 'Żarty'], odcinki: ['🎬', 'Odcinki'],
  zagadka: ['❓', 'Zagadka'], lamiglowka: ['🧩', 'Łamigłówka'], prawda: ['⚖️', 'Prawda?'], szyfr: ['🔐', 'Szyfr'], pamiec: ['🃏', 'Pamięć'], coumiem: ['🌟', 'Co umiem?'],
  nauka: ['🎒', 'Moja nauka'], liczymy: ['🧮', 'Liczymy'], literki: ['🔤', 'Literki'], angielski: ['🇬🇧', 'Angielski'], slad: ['✍️', 'Piszemy'], koloruj: ['🖍️', 'Kolorowanka'], kolory: ['🎨', 'Kolory'], misje: ['🤖', 'Szkoła AI'],
  gra: ['🎮', 'Zrób grę'], droga: ['🐾', 'Kodujemy'],
  globus: ['🌍', 'Globus'], odglosy: ['🦁', 'Zwierzątka'], rekordy: ['🏆', 'Rekordy'], ciekawostka: ['💡', 'Ciekawostka'],
  wyzwanie: ['🎯', 'Zadanie'], oddech: ['🍃', 'Oddech'], uczucia: ['😊', 'Minki'], kalendarz: ['📅', 'Kalendarz'],
  rozmowki: ['👋', 'Po polsku!'], slowka: ['🍎', 'Słówka'],
};
const INACZEJ = { duze: { liczymy: 'Matma', literki: 'Ortografia', droga: 'Algorytmy' } };
/** Półka zależy od wieku i ma działy. Najwyżej cztery zabawy w dziale, żeby na telefonie stały w jednym rzędzie. */
const DZIALY = { rozmowa: 'Pogadajmy', glowa: 'Główkujemy', nauka: 'Uczymy się', palcem: 'Rysujemy', gry: 'Gry i AI', swiat: 'Poznajemy świat', dzien: 'Mój dzień', polski: 'Mówimy po polsku' };
const POLKI = {
  male: { rozmowa: 'pogaduchy bajka zart odcinki', glowa: 'zagadka droga pamiec coumiem', nauka: 'nauka liczymy literki angielski', palcem: 'slad koloruj kolory', swiat: 'globus odglosy rekordy ciekawostka', dzien: 'uczucia oddech wyzwanie kalendarz' },
  srednie: { rozmowa: 'pogaduchy bajka zart odcinki', gry: 'droga misje', glowa: 'zagadka prawda pamiec coumiem', nauka: 'nauka liczymy literki angielski', palcem: 'slad koloruj kolory', swiat: 'globus rekordy ciekawostka', dzien: 'oddech wyzwanie kalendarz' },
  duze: { rozmowa: 'pogaduchy zart odcinki', gry: 'gra droga misje', glowa: 'lamiglowka szyfr prawda pamiec', nauka: 'nauka liczymy literki angielski', palcem: 'koloruj kolory', swiat: 'globus rekordy ciekawostka', dzien: 'coumiem oddech wyzwanie kalendarz' },
};
/** Dziecko, któremu łatwiej mówić po niemiecku, ma na początku rozmówki i słówka. O to, co ustąpiło im miejsca, dalej można poprosić słowami. */
const USTAPI = { male: ['literki', 'wyzwanie'], srednie: ['literki', 'pamiec'], duze: ['literki', 'szyfr'] };
/** Działy półki: [{ id, nazwa, zabawy: [[id, nazwa, obrazek], …] }, …]. */
export function dzialyDla(grupa, jezyk = 'pl') {
  const g = POLKI[grupa] ? grupa : 'male', de = jezyk === 'de', p = de ? { polski: 'rozmowki slowka', ...POLKI[g] } : POLKI[g];
  return Object.entries(p).map(([id, l]) => ({ id, nazwa: DZIALY[id], zabawy: l.split(' ').filter((x) => !de || !USTAPI[g].includes(x)).map((x) => [x, INACZEJ[g]?.[x] || ZABAWY[x][1], ZABAWY[x][0]]) }));
}
/** To samo jako jedna lista: [[id, nazwa], …]. */
export const zabawyDla = (grupa, jezyk = 'pl') => dzialyDla(grupa, jezyk).flatMap((d) => d.zabawy.map(([id, n]) => [id, n]));
