// Łamigłówki, których nie da się wykuć na pamięć: ciągi liczb i szyfry układa program, więc zawsze mają poprawną odpowiedź.
import { slownie, odmien } from './tekst.js';

const razy = (n) => ({ 2: 'dwa razy', 3: 'trzy razy' })[n] || `${slownie(n)} razy`;
/** Ciąg z brakującą następną liczbą: { liczby, wynik, po (reguła słowami), h (podpowiedź) }. */
export function ciag(wiek = 10, los = Math.random) {
  const L = (a, b) => a + Math.floor(los() * (b - a + 1)), rodzaje = wiek <= 8 ? ['krok', 'krok', 'wdol', 'razy'] : wiek <= 10 ? ['krok', 'wdol', 'razy', 'rosnie', 'dwa'] : ['krok', 'razy', 'rosnie', 'dwa', 'fib', 'kwadraty'], r = rodzaje[L(0, rodzaje.length - 1)];
  const z = (liczby, wynik, po, h) => ({ rodzaj: r, liczby, wynik, po, h });
  if (r === 'krok') { const k = wiek <= 8 ? L(2, 5) : L(3, 12), a = L(1, 12), l = Array.from({ length: 5 }, (_, i) => a + i * k); return z(l.slice(0, 4), l[4], `Za każdym razem dodajemy ${slownie(k)}.`, 'Sprawdź, o ile rośnie każda następna liczba.'); }
  if (r === 'wdol') { const k = wiek <= 8 ? L(2, 4) : L(4, 9), a = k * 4 + L(2, 20), l = Array.from({ length: 5 }, (_, i) => a - i * k); return z(l.slice(0, 4), l[4], `Za każdym razem odejmujemy ${slownie(k)}.`, 'Liczby maleją. Sprawdź, o ile.'); }
  if (r === 'razy') { const k = wiek <= 8 ? 2 : L(2, 3), a = L(1, k === 3 ? 4 : 5), l = Array.from({ length: 5 }, (_, i) => a * k ** i); return z(l.slice(0, 4), l[4], `Każda następna liczba jest ${razy(k)} większa.`, 'Tu nie dodajemy tyle samo. Spróbuj pomnożyć.'); }
  if (r === 'rosnie') { const a = L(1, 9), l = [a]; for (let i = 1; i < 6; i++) l.push(l[i - 1] + i); return z(l.slice(0, 5), l[5], 'Dodajemy coraz więcej: jeden, dwa, trzy, cztery i pięć.', 'Zapisz różnice między liczbami. One też tworzą ciąg!'); }
  if (r === 'dwa') { const a = L(1, 9), k = L(2, 6), b = L(20, 40), m = L(1, 3), l = [a, b, a + k, b - m, a + 2 * k, b - 2 * m, a + 3 * k]; return z(l.slice(0, 6), l[6], `To dwa ciągi w jednym! Co druga liczba rośnie o ${slownie(k)}, a pozostałe maleją.`, 'Spróbuj czytać co drugą liczbę.'); }
  if (r === 'fib') { const a = L(1, 3), b = L(a, 5), l = [a, b]; while (l.length < 7) l.push(l.at(-1) + l.at(-2)); return z(l.slice(0, 6), l[6], 'Każda liczba to suma dwóch poprzednich. Podobne ciągi widać w szyszkach i słonecznikach!', 'Dodaj do siebie dwie sąsiednie liczby. Co wychodzi?'); }
  const a = L(1, 5), l = Array.from({ length: 5 }, (_, i) => (a + i) ** 2); return z(l.slice(0, 4), l[4], `To kwadraty liczb. Następny jest ${slownie(a + 4)} razy ${slownie(a + 4)}.`, 'Sprawdź, czy każda z tych liczb to jakaś liczba razy ona sama.');
}
/** Trzy różne liczby do wyboru, blisko siebie, od najmniejszej. */
export function trzyLiczby(w, los = Math.random) {
  const z = new Set([w]), roz = w > 40 ? 9 : 4; let i = 0; while (z.size < 3 && i++ < 80) { const k = w + (Math.floor(los() * (2 * roz + 1)) - roz || 1); if (k >= 0) z.add(k); } for (let k = 1; z.size < 3; k++) z.add(w + k); return [...z].sort((a, b) => a - b);
}

// ------------------------------------------------------------------ szyfry

/** Alfabet bez ogonków, żeby klucz mieścił się na małym telefonie. */
export const ALFABET = [...'ABCDEFGHIJKLMNOPRSTUWYZ'];
const SLOWA = { MAPA: '🗺️', SOWA: '🦉', FOKA: '🦭', KOZA: '🐐', PANDA: '🐼', ROBOT: '🤖', ZAMEK: '🏰', LAMPA: '💡', ZEGAR: '🕰️', BAMBUS: '🎋', KOSMOS: '🌌', DELFIN: '🐬', TYGRYS: '🐯', WULKAN: '🌋', KOMETA: '☄️', KOMPAS: '🧭', RAKIETA: '🚀', PLANETA: '🪐', GWIAZDA: '⭐', PINGWIN: '🐧' };
const nr = (l) => ALFABET.indexOf(l), przesun = (s, k) => [...s].map((l) => ALFABET[(nr(l) + k + ALFABET.length) % ALFABET.length]).join('');
export const szyfrLiczb = (s) => [...s].map((l) => nr(l) + 1).join(' '), szyfrCezara = (s, k = 1) => przesun(s, k), wspak = (s) => [...s].reverse().join('');

/** { rodzaj, haslo, znak, zapis, klucz, opis, h, wybor: [hasło i dwa inne tej samej długości] } */
export function szyfr(wiek = 10, los = Math.random) {
  const L = (a, b) => a + Math.floor(los() * (b - a + 1)), dl = wiek <= 8 ? [4, 5] : [5, 6, 7], ile = dl[L(0, dl.length - 1)], pula = Object.keys(SLOWA).filter((s) => s.length === ile), wez = () => pula.splice(L(0, pula.length - 1), 1)[0], haslo = wez();
  const inne = [wez(), wez()], rodzaje = wiek <= 8 ? ['wspak', 'liczby'] : ['liczby', 'cezar', 'cezar'], r = rodzaje[L(0, rodzaje.length - 1)], wspolne = { rodzaj: r, haslo, znak: SLOWA[haslo], wybor: [haslo, ...inne].sort(() => los() - .5) };
  if (r === 'wspak') return { ...wspolne, zapis: wspak(haslo), klucz: null, opis: 'Ktoś zapisał słowo od końca. Przeczytaj je od prawej do lewej!', h: 'Zacznij od ostatniej litery.' };
  if (r === 'liczby') return { ...wspolne, zapis: szyfrLiczb(haslo), klucz: ALFABET.map((l, i) => `${l}${i + 1}`).join('  '), opis: 'Tajna wiadomość! Każda liczba to jedna litera. Klucz jest na dole. Jakie to słowo?', h: 'Znajdź w kluczu tylko pierwszą liczbę. Która odpowiedź zaczyna się na tę literę?' };
  return { ...wspolne, zapis: szyfrCezara(haslo), klucz: ALFABET.join(' '), opis: 'To szyfr Cezara! Każda litera jest przesunięta o jedno miejsce dalej. Cofnij każdą o jedną. Jakie to słowo?', h: 'Weź pierwszą literę i znajdź w alfabecie tę, która stoi tuż przed nią.' };
}
export const ileLiter = (s) => `${slownie(s.length)} ${odmien(s.length, ['litera', 'litery', 'liter'])}`;

// ------------------------------------------------------------------ matematyka dla starszych

const wielka = (t) => t[0].toUpperCase() + t.slice(1), GODZINY = { 13: 'trzynasta', 14: 'czternasta', 15: 'piętnasta', 16: 'szesnasta', 17: 'siedemnasta', 18: 'osiemnasta', 19: 'dziewiętnasta' };
/** Trzy odpowiedzi, a wśród nich ta, którą daje typowy błąd. */
export const zPulapka = (w, pulapka, los) => { const t = trzyLiczby(w, los); if (pulapka == null || pulapka < 0 || t.includes(pulapka)) return t; t[t.findIndex((x) => x !== w)] = pulapka; return t.sort((a, b) => a - b); };

/** Zadanie dla 9–12 lat, a powyżej dwunastu poziom dla tych, którym idzie łatwo: { tekst, wynik, wybor, ekran, h (podpowiedź), po (jak to policzyć krok po kroku) }. */
export function zadanieDuze(wiek = 10, los = Math.random, typ = null) {
  const L = (a, b) => a + Math.floor(los() * (b - a + 1)), z1 = (l) => l[L(0, l.length - 1)], s = slownie;
  const r = typ || z1([...(wiek <= 12 ? ['razy', 'dziel', 'czas'] : []), 'kolejnosc', 'mysle', 'ulamek', 'reszta', ...(wiek >= 10 ? ['temperatura', 'kolejnosc', 'procent', 'pole'] : []), ...(wiek >= 11 ? ['procent', 'nawias', 'razy2', 'srednia'] : []), ...(wiek >= 12 ? ['potega', 'droga'] : []), ...(wiek >= 13 ? ['waga', 'waga', 'przedtem', 'przedtem', 'potega', 'droga'] : [])]);
  const gotowe = (zapis, tekst, wynik, h, po, pulapka) => ({ rodzaj: 'matematyka', typ: r, tekst, wynik, h, po, obrazek: null, wybor: zPulapka(wynik, pulapka, los), ekran: { typ: 'tablica', wiersze: [['duze', zapis]] } });
  if (r === 'razy') {
    const a = L(3, wiek >= 11 ? 12 : 10), b = L(3, 9), w = a * b;
    if (b === 9) return gotowe(`${a} × ${b} = ?`, `Ile to jest ${s(a)} razy ${s(b)}?`, w, `Policz dziesięć razy ${s(a)} i odejmij ${s(a)}.`, `Dziesięć razy ${s(a)} to ${s(10 * a)}, a ${s(10 * a)} minus ${s(a)} to ${s(w)}.`, w - a);
    if (b > 5) return gotowe(`${a} × ${b} = ?`, `Ile to jest ${s(a)} razy ${s(b)}?`, w, `Rozbij to na dwie części: pięć razy ${s(a)} i jeszcze ${b === 6 ? 'raz' : s(b - 5) + ' razy'} ${s(a)}.`, `Pięć razy ${s(a)} to ${s(5 * a)}, a ${s(5 * a)} plus ${s((b - 5) * a)} to ${s(w)}.`, w - a);
    return gotowe(`${a} × ${b} = ?`, `Ile to jest ${s(a)} razy ${s(b)}?`, w, `Dodawaj po ${s(a)}, aż uzbierasz ${s(b)} takie porcje.`.replace(/pięć takie porcje/, 'pięć takich porcji'), `${wielka(s(a))} razy ${s(b)} to ${s(w)}.`, w + a);
  }
  if (r === 'razy2') { let a = L(12, 25); if (a === 20) a = 21; const b = L(3, 8), d = Math.floor(a / 10) * 10, j = a - d, w = a * b; return gotowe(`${a} × ${b} = ?`, `Trochę większe liczby: ile to jest ${s(a)} razy ${s(b)}?`, w, `Rozbij ${s(a)} na ${s(d)} i ${s(j)}. Pomnóż każdą część osobno.`, `${wielka(s(d))} razy ${s(b)} to ${s(d * b)}, a ${s(j)} razy ${s(b)} to ${s(j * b)}. Razem ${s(w)}.`, d * b + j); }
  if (r === 'dziel') { const b = L(3, 9), w = L(3, wiek >= 11 ? 12 : 9), a = b * w; return gotowe(`${a} : ${b} = ?`, `Ile to jest ${s(a)} podzielić przez ${s(b)}?`, w, `Pomyśl odwrotnie: ${s(b)} razy ile daje ${s(a)}?`, `Bo ${s(b)} razy ${s(w)} to ${s(a)}.`); }
  if (r === 'kolejnosc') { const a = L(2, wiek >= 11 ? 20 : 9), b = L(2, 9), c = L(2, 6), w = a + b * c; return gotowe(`${a} + ${b} × ${c} = ?`, `Uwaga na kolejność działań! Ile to jest ${s(a)} plus ${s(b)} razy ${s(c)}?`, w, 'Mnożenie ma pierwszeństwo przed dodawaniem.', `Najpierw mnożenie: ${s(b)} razy ${s(c)} to ${s(b * c)}. Potem ${s(a)} plus ${s(b * c)} to ${s(w)}.`, (a + b) * c); }
  if (r === 'nawias') { const a = L(2, 9), b = L(2, 9), c = L(2, 6), w = (a + b) * c; return gotowe(`(${a} + ${b}) × ${c} = ?`, 'Tym razem jest nawias! Popatrz na tablicę i policz.', w, 'Nawias liczymy zawsze jako pierwszy.', `Najpierw nawias: ${s(a)} plus ${s(b)} to ${s(a + b)}. Potem ${s(a + b)} razy ${s(c)} to ${s(w)}.`, a + b * c); }
  if (r === 'mysle') { const x = L(2, wiek >= 11 ? 15 : 10), m = L(2, 5), d = L(1, 10), k = x * m + d; return gotowe(`? × ${m} + ${d} = ${k}`, `Myślę o pewnej liczbie. Mnożę ją przez ${s(m)}, dodaję ${s(d)} i wychodzi ${s(k)}. Jaka to liczba?`, x, `Cofaj się po śladach: najpierw odejmij ${s(d)}, a potem podziel przez ${s(m)}.`, `${wielka(s(k))} minus ${s(d)} to ${s(x * m)}, a ${s(x * m)} podzielić przez ${s(m)} to ${s(x)}.`); }
  if (r === 'ulamek') {
    const [nazwa, m, l, znak] = z1([['połowa', 2, 1, '1/2'], ['jedna czwarta', 4, 1, '1/4'], ['jedna trzecia', 3, 1, '1/3'], ...(wiek >= 10 ? [['trzy czwarte', 4, 3, '3/4']] : [])]), n = z1([12, 24, 36]), cz = n / m, w = n - cz * l;
    return gotowe(`🍫 ${n}   znika ${znak}`, `Czekolada ma ${s(n)} ${odmien(n, ['kostkę', 'kostki', 'kostek'])}. ${l === 3 ? 'Znikają' : 'Znika'} ${nazwa}. Ile kostek zostaje?`, w, `Najpierw podziel czekoladę na ${s(m, 'k')} równe części.`, `${wielka(s(n))} podzielić przez ${s(m)} to ${s(cz)}. ${l === 3 ? `Trzy takie części to ${s(cz * 3)}, a` : 'A'} ${s(n)} minus ${s(cz * l)} to ${s(w)}.`, cz * l);
  }
  if (r === 'czas') { const g = L(13, 18), a = z1([20, 25, 30, 35, 40, 45, 50]), b = z1([5, 10, 15, 20, 25]), w = 60 - a + b, z = (x) => String(x).padStart(2, '0'); return gotowe(`${g}:${z(a)}  ➜  ${g + 1}:${z(b)}`, `Jest ${GODZINY[g]} ${s(a)}. Film zaczyna się o ${GODZINY[g + 1].replace(/a$/, 'ej')} ${s(b)}. Za ile minut?`, w, 'Policz najpierw do pełnej godziny, a potem resztę.', `${wielka(s(60 - a))} minut do pełnej godziny i jeszcze ${s(b)}. Razem ${s(w)}.`); }
  if (r === 'reszta') { const n = L(2, 4), duzo = wiek >= 11, c = duzo ? L(12, 24) : L(7, 12), p = duzo ? 100 : 50, w = p - n * c; return gotowe(`${p} − ${n} × ${c} = ?`, `${wielka(s(n, 'k'))} osoby idą do kina, a jeden bilet kosztuje ${s(c)} ${odmien(c, ['złoty', 'złote', 'złotych'])}. Ile złotych zostanie ${duzo ? 'ze stu' : 'z pięćdziesięciu'}?`, w, 'Najpierw policz, ile kosztują wszystkie bilety.', `${wielka(s(n))} razy ${s(c)} to ${s(n * c)}, a ${s(p)} minus ${s(n * c)} to ${s(w)}.`, p - c); }
  if (r === 'temperatura') { const a = L(2, 12), b = L(1, 9), w = a + b; return gotowe(`−${a}°C  ➜  ${b}°C`, `Rano było minus ${s(a)} ${odmien(a, ['stopień', 'stopnie', 'stopni'])}, a w południe plus ${s(b)}. O ile stopni zrobiło się cieplej?`, w, 'Policz najpierw do zera, a potem dalej w górę.', `Najpierw ${s(a)} do zera, a potem jeszcze ${s(b)}. Razem ${s(w)}.`, Math.abs(a - b)); }
  if (r === 'pole') { const a = L(3, 9), b = L(a + 1, 12), w = a * b; return gotowe(`📐 ${a} m × ${b} m`, `Pokój jest prostokątem. Ma ${s(a)} ${odmien(a, ['metr', 'metry', 'metrów'])} szerokości i ${s(b)} ${odmien(b, ['metr', 'metry', 'metrów'])} długości. Ile metrów kwadratowych ma podłoga?`, w, 'Wyobraź sobie kwadratowe płytki, każda metr na metr. Ile jest rzędów i ile płytek w rzędzie?', `${wielka(s(a))} razy ${s(b)} to ${s(w)}.`, 2 * (a + b)); }
  if (r === 'srednia') { const w = L(4, 12), x = L(1, 3), y = L(1, 3), l = [w - x, w + x + y, w - y]; return gotowe(l.join('   '), `W trzech rundach gry wypadły takie punkty: ${l.map((n) => s(n)).join(', ')}. Jaka jest średnia?`, w, 'Dodaj wszystkie liczby i podziel przez to, ile ich jest.', `Razem to ${s(3 * w)}, a ${s(3 * w)} podzielić przez trzy to ${s(w)}.`, l[1]); }
  if (r === 'potega') { const a = L(3, 9), b = L(2, 9), w = a * a + b; return gotowe(`${a}² + ${b} = ?`, `Mała dwójka u góry mówi: pomnóż liczbę przez nią samą. Ile to jest ${s(a)} do kwadratu plus ${s(b)}?`, w, `Do kwadratu, czyli ${s(a)} razy ${s(a)}. Dopiero potem dodawanie.`, `${wielka(s(a))} razy ${s(a)} to ${s(a * a)}, a ${s(a * a)} plus ${s(b)} to ${s(w)}.`, 2 * a + b); }
  if (r === 'droga') { const v = z1([12, 16, 60, 80, 90]), m = z1([30, 90, 120, 150]), w = v * m / 60; return gotowe(`${v} km/h   ⏱ ${m} min`, `${v < 20 ? 'Rower' : 'Samochód'} jedzie równo, ${s(v)} kilometrów na godzinę. Ile kilometrów przejedzie w ${s(m)} minut?`, w, 'Zamień minuty na godziny i połówki godzin.', `W pół godziny przejedzie ${s(v / 2)}, a takich połówek jest tu ${m === 30 ? 'jedna' : m === 90 ? 'trzy' : m === 120 ? 'cztery' : 'pięć'}. Razem ${s(w)}.`, v + m > 100 ? v : m); }
  if (r === 'waga') { const x = L(2, 9), a = L(3, 6), b = L(1, a - 1), c = L(1, 9), d = (a - b) * x + c; return gotowe(`${a}x + ${c} = ${b === 1 ? '' : b}x + ${d}`, 'Popatrz na tablicę. Po obu stronach znaku równości jest tyle samo. Ile to jest iks?', x, `Zabierz z obu stron po tyle samo iksów, a potem po ${s(c)}.`, `Zostaje ${a - b === 1 ? 'jeden iks' : `${s(a - b)} razy iks`} i to jest ${s(d - c)}. Iks to ${s(x)}.`, d - c === x ? x + 1 : d - c); }
  if (r === 'przedtem') { const p = z1([10, 20, 25, 50]), c = z1({ 10: [40, 60, 80, 120], 20: [40, 50, 60, 100], 25: [40, 60, 80, 120], 50: [30, 44, 70, 90] }[p]), po = c - c * p / 100; return gotowe(`? zł − ${p}% = ${po} zł`, `Po obniżce o ${s(p)} procent gra kosztuje ${s(po)} ${odmien(po, ['złoty', 'złote', 'złotych'])}. Ile kosztowała wcześniej?`, c, `Teraz widzisz ${s(100 - p)} procent dawnej ceny. Znajdź najpierw jej mały kawałek.`, `${wielka(s(p))} procent dawnej ceny to ${s(c * p / 100)}, a ${s(po)} plus ${s(c * p / 100)} to ${s(c)}.`, Math.round(po * (100 + p) / 100)); }
  const p = z1(wiek >= 11 ? [10, 20, 25, 50] : [10, 50]), c = z1({ 10: [30, 40, 60, 80, 120], 20: [30, 40, 60, 80, 90], 25: [20, 40, 60, 80, 120], 50: [18, 24, 36, 48, 90] }[p]), w = c * p / 100, h = { 10: 'Dziesięć procent to jedna dziesiąta.', 20: 'Dwadzieścia procent to jedna piąta.', 25: 'Dwadzieścia pięć procent to jedna czwarta.', 50: 'Pięćdziesiąt procent to połowa.' }[p];
  return gotowe(`${p}% z ${c} zł`, `Plecak za ${s(c)} ${odmien(c, ['złoty', 'złote', 'złotych'])} jest przeceniony o ${s(p)} procent. O ile złotych spadła cena?`, w, h, `${h} ${wielka(s(c))} podzielić przez ${s(100 / p)} to ${s(w)}.`, c - w);
}
