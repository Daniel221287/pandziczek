// Programowanie i AI z programu nauczania: robocik na kratkach, pętle, warunki, szukanie błędów i to, jak uczy się AI.
// Wszystko układa i liczy zwykły program. Na tablicy stoi prawdziwy, mały program, który testy wykonują jeszcze raz osobnym wykonawcą.
// Zapis zadania jak w uklada.js. Styl wiersza „krata”: jeden rząd pól, a „kod”: jedna linijka programu.
// lista: odpowiedzi stoją zawsze w tej kolejności, bo „pierwsza” ma być naprawdę pierwsza.
import { slownie, odmien } from './tekst.js';
import { zPulapka } from './lamiglowki.js';

const s = slownie, wielka = (t) => t[0].toLocaleUpperCase('pl') + t.slice(1), ile = (n, f, r) => `${s(n, r)} ${odmien(n, f)}`;
const KROK = ['krok', 'kroki', 'kroków'], PKT = ['punkt', 'punkty', 'punktów'], RAZ = (n) => (n === 1 ? 'raz' : `${s(n)} razy`);
const trzy = (k, w, ...pomylki) => { const z = [...new Set(pomylki.filter((x) => Number.isInteger(x) && x >= 0 && x !== w))].slice(0, 2); for (const x of zPulapka(w, null, k.los)) if (z.length < 2 && x !== w && !z.includes(x)) z.push(x); return [w, ...z].sort((a, b) => a - b); };

// ------------------------------------------------------------------ robocik na kratkach

const KIER = { prawo: ['➡️', 1, 0, 'W prawo', 'w prawo'], lewo: ['⬅️', -1, 0, 'W lewo', 'w lewo'], gora: ['⬆️', 0, -1, 'Do góry', 'do góry'], dol: ['⬇️', 0, 1, 'Na dół', 'na dół'] }, KIERUNKI = Object.keys(KIER);
const CELE = [['⭐', 'gwiazdka', 'gwiazdki', 'gwiazd'], ['🍎', 'jabłko', 'jabłka', 'jabl'], ['🎈', 'balonik', 'balonika', 'balon'], ['🧀', 'ser', 'sera', '=ser|=sera|=serek'], ['🍓', 'truskawka', 'truskawki', 'truskaw'], ['⚽', 'piłka', 'piłki', 'pilk'], ['🎁', 'prezent', 'prezentu', 'prezent'], ['🍌', 'banan', 'banana', 'banan'], ['🧸', 'miś', 'misia', '=mis|=misia|=misiek|=misiem']];
/** Rysunek pól: gdzie co stoi. */
const krata = (szer, wys, stoi) => Array.from({ length: wys }, (_, y) => ['krata', Array.from({ length: szer }, (_, x) => stoi.find((q) => q[0] === x && q[1] === y)?.[2] || '⬜').join('')]);
const guzik = (r) => `${KIER[r][3]} ${KIER[r][0]}`, strzalki = (l) => l.map((r) => KIER[r][0]).join('');
const idz = ([x, y], l) => l.reduce(([a, b], r) => [a + KIER[r][1], b + KIER[r][2]], [x, y]), wKracie = ([x, y], sz, w) => x >= 0 && y >= 0 && x < sz && y < w;
/** Droga, która nie wychodzi za kratki, nie zawraca i nie staje dwa razy na tym samym polu. */
function droga(k, sz, w, n) {
  const od = [k.L(0, sz - 1), k.L(0, w - 1)], byly = new Set([String(od)]), l = [];
  const dalej = (p) => { if (l.length === n) return new Set(l).size > 1 && p; for (const r of k.miesz(KIERUNKI)) { const q = idz(p, [r]), id = String(q); if (!wKracie(q, sz, w) || byly.has(id)) continue; l.push(r); byly.add(id); const c = dalej(q); if (c) return c; l.pop(); byly.delete(id); } return null; };
  return { od, cel: dalej(od), l, byly };
}

// ------------------------------------------------------------------ przedszkole: co najpierw, co potem

/** Kroki, których naprawdę nie da się zamienić miejscami. */
const KOLEJNO = [
  ['Myjemy ręce.', '🚰', 'Moczymy ręce 💧', 'Namydlamy i płuczemy 🧼', 'Wycieramy ręcznikiem 👐'], ['Robimy kanapkę.', '🥪', 'Kroimy chleb 🍞', 'Kładziemy ser 🧀', 'Zjadamy kanapkę 🥪'], ['Lepimy bałwana.', '⛄', 'Toczymy kule ❄️', 'Stawiamy kulę na kuli ⛄', 'Zakładamy kapelusz 🎩'],
  ['Pieczemy ciasto.', '🍰', 'Mieszamy ciasto 🥣', 'Pieczemy w piekarniku 🔥', 'Zjadamy po kawałku 🍰'], ['Rysujemy obrazek.', '🖼️', 'Bierzemy kredki 🖍️', 'Rysujemy 🎨', 'Wieszamy obrazek na ścianie 🖼️'], ['Sadzimy kwiatek.', '🌷', 'Nasionko do ziemi 🌰', 'Wyrasta listek 🌱', 'Kwitnie kwiatek 🌷'],
  ['Ubieramy się na śnieg.', '⛄', 'Zakładamy skarpetki 🧦', 'Zakładamy buty 👟', 'Wychodzimy na śnieg ❄️'], ['Szykujemy prezent.', '🎁', 'Kupujemy zabawkę 🧸', 'Pakujemy prezent 🎁', 'Wiążemy wstążkę 🎀'], ['Kładziemy się spać.', '😴', 'Zakładamy piżamę 👕', 'Kładziemy się do łóżka 🛏️', 'Zasypiamy 😴'], ['Myjemy zęby.', '🦷', 'Pasta na szczoteczkę 🪥', 'Szczotkujemy zęby 🦷', 'Wypluwamy pianę 💦'],
];
const bez = (t) => t.replace(/ [^\p{L} ]+$/u, '');

// ------------------------------------------------------------------ klasy 4–6: programy na tablicy

const numery = (l) => l.map((x, i) => ['kod', `${i + 1}. ${x}`]);
const RAZY = (n) => `powtórz ${n} razy:`, WCIECIE = '   ';
const W_LINIJCE = ['W pierwszej', 'W drugiej', 'W trzeciej'], WZ_LINIJKI = { [W_LINIJCE[0]]: ['pierwsz', '=1', '=jeden|=jedynka'], [W_LINIJCE[1]]: ['drug', '=2', '=dwa|=dwojka'], [W_LINIJCE[2]]: ['trzeci', '=3', '=trzy|=trojka'] };
/** Program, który ma coś zrobić: [cel, dobre linijki, [która linijka się psuje, jak wygląda zepsuta, dlaczego]]. */
const Z_BLEDEM = [
  (k) => { const n = k.L(3, 9); return [`Program ma zacząć od zera i ${RAZ(n)} dodać jeden.`, ['licznik = 0', RAZY(n), WCIECIE + 'dodaj 1 do licznika'], [[0, 'licznik = 1', 'Start miał być od zera.'], [1, RAZY(n - 1), 'Powtórzeń jest o jedno za mało.'], [1, RAZY(n + 1), 'Powtórzeń jest o jedno za dużo.'], [2, WCIECIE + 'dodaj 2 do licznika', 'Za każdym razem dodaje się za dużo.'], [2, WCIECIE + 'odejmij 1 od licznika', 'Zamiast dodawać, program odejmuje.']]]; },
  (k) => { const n = k.L(3, 9); return ['Program ma narysować kwadrat, a kwadrat ma cztery równe boki i kąty proste.', ['powtórz 4 razy:', WCIECIE + `narysuj bok: ${n} cm`, WCIECIE + 'skręć o 90°'], [[0, 'powtórz 3 razy:', 'Kwadrat ma cztery boki, więc jednego zabraknie.'], [2, WCIECIE + 'skręć o 60°', 'To nie jest kąt prosty.'], [2, WCIECIE + 'skręć o 45°', 'To nie jest kąt prosty.'], [0, 'powtórz 2 razy:', 'Kwadrat ma cztery boki, więc dwóch zabraknie.']]]; },
  (k) => { const n = k.L(3, 9); return [`Na liczniku rakiety jest na początku ${s(n)}. Licznik ma maleć aż do zera, a wtedy start!`, [`licznik = ${n}`, 'powtarzaj, aż licznik = 0:', WCIECIE + 'odejmij 1 od licznika'], [[0, 'licznik = 0', 'Odliczanie zaczyna się od zera, więc od razu się kończy.'], [2, WCIECIE + 'dodaj 1 do licznika', 'Licznik rośnie, zamiast maleć, i nigdy nie dojdzie do zera.']]]; },
  (k) => { const n = k.L(3, 15), x = k.z1(['złapana rybka 🐟', 'złapane jabłko 🍎', 'złapana gwiazdka ⭐']); return [`W tej grze za każdą złapaną rzecz ma być jeden punkt, a wygrana jest wtedy, gdy punktów jest ${s(n)}.`, ['punkty = 0', `jeżeli ${x}: dodaj 1 punkt`, `jeżeli punkty = ${n}: wygrana 🏆`], [[1, `jeżeli ${x}: odejmij 1 punkt`, 'Za złapanie rzeczy punkt znika, zamiast przybywać.'], [2, `jeżeli punkty = ${n + 5}: wygrana 🏆`, 'Do wygranej trzeba by zebrać za dużo punktów.'], [2, 'jeżeli punkty = 0: wygrana 🏆', 'Wygrana byłaby od razu na początku.']]]; },
  (k) => { const a = k.L(2, 8), b = k.L(2, 8); return [`Jeden bilet kosztuje ${ile(a, ['złoty', 'złote', 'złotych'])}, a biletów ma być ${s(b)}. Program liczy, ile to wszystko kosztuje.`, [`bilety = ${b}`, `cena = ${a} zł`, 'razem = bilety × cena'], [[2, 'razem = bilety + cena', 'Za każdy bilet płaci się osobno, więc trzeba mnożyć.'], [1, `cena = ${a + 1} zł`, 'Cena jest inna, niż miała być.'], [0, `bilety = ${b + 1}`, 'Biletów jest za dużo.']]]; },
];
/** Czego uczy się mały program AI: rzecz, wiele rzeczy, zdjęć czego. */
const NAUKA_AI = [['Kot 🐱', 'kotów', 'kota', '🐱'], ['Pies 🐶', 'psów', 'psa', '🐶'], ['Królik 🐰', 'królików', 'królika', '🐰'], ['Lew 🦁', 'lwów', 'lwa', '🦁'], ['Krowa 🐮', 'krów', 'krowę', '🐮'], ['Żaba 🐸', 'żab', 'żabę', '🐸'], ['Pingwin 🐧', 'pingwinów', 'pingwina', '🐧'], ['Małpka 🐵', 'małpek', 'małpkę', '🐵'], ['Słoń 🐘', 'słoni', 'słonia', '🐘']];

// ------------------------------------------------------------------ klasy 4–6: podejrzana wiadomość

const NAGRODA = 'Nagroda znikąd 🎁', HASLO = 'Prośba o hasło albo kod 🔑', STRACH = 'Straszenie i pośpiech ⏰', KASA = 'Prośba o pieniądze 💰', SEKRET = 'Prośba o tajemnicę 🤫', ZNAKI_OSZUSTA = [NAGRODA, HASLO, STRACH, KASA, SEKRET];
const WZ_OSZUST = { [NAGRODA]: ['nagrod', 'wygran'], [HASLO]: ['hasl', 'kod'], [STRACH]: ['strasz', 'pospiech', 'strach'], [KASA]: ['pieniadz', 'pieniedz', 'kasa'], [SEKRET]: ['tajemnic', 'sekret'] };
/** Zmyślone wiadomości: [kto pisze, co pisze, po czym widać oszustwo (najważniejsze pierwsze), dlaczego]. */
const OSZUSTWA = [
  ['Nieznany numer', 'Masz nowy telefon za darmo! Kliknij 🔗', [NAGRODA], 'Nikt nie rozdaje telefonów za kliknięcie.'], ['Nieznany numer', 'Twoje konto zniknie za 10 minut! Kliknij 🔗', [STRACH], 'Oszust straszy, żeby zabrakło czasu na myślenie.'], ['Obsługa gry', 'Podaj hasło, a dostaniesz 1000 diamentów', [HASLO, NAGRODA], 'Prawdziwa obsługa gry nigdy nie pyta o hasło.'],
  ['Nowy numer', 'To ja, twój kolega! Wyślij mi kod, który ci zaraz przyjdzie', [HASLO], 'Taki kod otwiera konto, więc nie dajemy go nikomu.'], ['Nieznany numer', 'Mamo, zepsuł mi się telefon. Przelej 200 zł, szybko!', [KASA, STRACH], 'Oszust udaje kogoś z rodziny. Wystarczy zadzwonić na stary, znany numer i zapytać.'], ['Paczka', 'Dopłać 1,50 zł, bo paczka wróci do sklepu 🔗', [KASA, STRACH], 'Mała kwota ma uśpić czujność, a link prowadzi do fałszywej strony.'],
  ['Znajomy z gry', 'Powiedz, gdzie mieszkasz. Tylko nie mów rodzicom', [SEKRET], 'Kto ma dobre zamiary, nie każe ukrywać rozmowy przed rodzicami.'], ['Loteria', 'Gratulacje! Wygrywasz 5000 zł. Odbierz tylko dzisiaj 🔗', [NAGRODA, STRACH], 'Nie da się wygrać w loterii, w której nie brało się udziału.'], ['Administrator', 'Ktoś włamał się na twoje konto! Wpisz tutaj hasło 🔗', [HASLO, STRACH], 'Hasło wpisuje się tylko na stronie, którą otwiera się samemu, a nie z linku.'],
];
const ZWYCZAJNE = [['Babcia', 'Upiekłam szarlotkę. Wpadniecie w sobotę?'], ['Mama', 'Będę za 10 minut. Zupa jest w lodówce'], ['Tata', 'Jestem w sklepie. Kupić ci zeszyt w kratkę?'], ['Trener', 'Jutro trening o 17:00. Weźcie wodę'], ['Ania z klasy', 'Co było zadane z matematyki?'], ['Dentysta', 'Przypominamy o wizycie w czwartek o 15:30'], ['Biblioteka', 'Książka już na ciebie czeka. Zapraszamy do piątku']];
const KTORA = ['Pierwsza', 'Druga', 'Trzecia'], WZ_KTORA = { Pierwsza: ['pierwsz', '=1', '=jeden|=jedynka'], Druga: ['drug', '=2', '=dwa|=dwojka'], Trzecia: ['trzeci', '=3', '=trzy|=trojka'] };

export const UKLADA_PROGRAM = {
  'p-kolejno': (k) => {
    const [cel, , a, b, c] = k.worek('p-kolejno', KOLEJNO), obr = '🔢', l = [a, b, c], co = k.st ? k.z1([0, 1, 2]) : k.z1([0, 2]), d = l[co], zle = l.filter((x) => x !== d), po = `Najpierw: ${bez(a).toLocaleLowerCase('pl')}. Potem: ${bez(b).toLocaleLowerCase('pl')}. Na końcu: ${bez(c).toLocaleLowerCase('pl')}.`;
    if (co === 1) return { t: `${cel} Co dzieje się w środku, między początkiem a końcem?`, d, zle, obr, h: 'Znajdź to, co jest na samym początku, i to, co na samym końcu. Zostaje środek!', po };
    return { t: `${cel} Co jest ${co ? 'na samym końcu' : 'najpierw'}?`, d, zle, obr, h: co ? 'Pomyśl, po czym nic już nie trzeba robić.' : 'Pomyśl, bez czego nie da się zacząć.', po };
  },
  'p-robocik': (k) => {
    const [znak, , czego] = k.worek('p-robocik', CELE), r = k.z1(KIERUNKI), poz = r === 'prawo' || r === 'lewo', n = k.L(k.st ? 2 : 1, k.st > 1 && poz ? 4 : 3), dl = Math.max(3, n + 1), inny = k.L(0, poz ? 1 : 2), luz = k.L(0, dl - 1 - n), od = r === 'prawo' || r === 'dol' ? luz : dl - 1 - luz, p = poz ? [od, inny] : [inny, od], c = idz(p, Array(n).fill(r)), sz = poz ? dl : 3, w = poz ? 2 : dl, wiersze = krata(sz, w, [[...p, '🤖'], [...c, znak]]);
    if (k.st && k.los() < .6) return { t: `Robocik idzie do ${czego}. Jeden krok to jedno pole. Ile kroków musi zrobić?`, w: n, wybor: ((p) => [p, p + 1, p + 2])(Math.max(1, n - k.L(0, 2))), wiersze, h: 'Połóż paluszek na robociku i skacz pole po polu, licząc na głos.', po: `Robocik robi ${ile(n, KROK)} ${KIER[r][4]}.` };
    const zle = k.miesz(KIERUNKI.filter((x) => x !== r)).slice(0, 2);
    return { t: `Robocik chce dojść do ${czego}. W którą stronę ma iść?`, d: guzik(r), zle: zle.map(guzik), wiersze, h: 'Połóż paluszek na robociku i przesuń go do celu.', po: `Robocik idzie ${KIER[r][4]}.` };
  },
  'm-robot': (k) => {
    const n = [k.L(2, 3), k.L(3, 4), k.L(4, 6)][k.st], sz = k.st ? 5 : 4, { od, l, cel, byly } = droga(k, sz, 3, n), [A, B, C] = k.miesz(CELE);
    if (k.los() < .4) { const i = k.L(0, n - 1), d = l[i], zle = k.miesz(KIERUNKI.filter((x) => x !== d)).slice(0, 2); return { t: `Robot ma dojść do ${A[2]}, ale jednego polecenia brakuje. Jakie polecenie wpisać w miejsce znaku zapytania?`, d: guzik(d), zle: zle.map(guzik), wiersze: [...krata(sz, 3, [[...od, '🤖'], [...cel, A[0]]]), ['duze', l.map((r, j) => (j === i ? '❓' : KIER[r][0])).join('')]], h: 'Wykonaj palcem polecenia, które znasz. Sprawdź, w którą stronę zabrakło jednego kroku.', po: `Brakowało kroku ${KIER[d][4]}. Teraz robot dochodzi do celu.` }; }
    const wolne = k.miesz(Array.from({ length: sz * 3 }, (_, i) => [i % sz, Math.floor(i / sz)]).filter((q) => !byly.has(String(q)))).slice(0, 2), N = (x) => `${wielka(x[1])} ${x[0]}`;
    return { t: 'Robot wykonuje polecenia po kolei, a jedna strzałka to jeden krok. Do czego dojdzie?', d: N(A), zle: [N(B), N(C)], wiersze: [...krata(sz, 3, [[...od, '🤖'], [...cel, A[0]], [...wolne[0], B[0]], [...wolne[1], C[0]]]), ['duze', strzalki(l)]], h: 'Połóż palec na robocie i przesuwaj go po jednym polu za każdą strzałkę.', po: `Droga robota: ${l.map((r) => KIER[r][4]).join(', ')}. Na końcu jest ${A[1]}.`, wz: Object.fromEntries([A, B, C].map((x) => [N(x), x[3].split('|')])) };
  },
  'm-powtorz': (k) => {
    if (k.los() < .4) { const n = k.L(2, k.st ? 6 : 4), sz = n + 1 + k.L(0, 1), [znak, , czego] = k.z1(CELE); return { t: `Robot powtarza jedno polecenie: krok w prawo. Ile razy musi je powtórzyć, żeby dojść do ${czego}?`, w: n, wybor: trzy(k, n, n + 1, n - 1), wiersze: [...krata(sz, 1, [[0, 0, '🤖'], [n, 0, znak]]), ['kod', 'powtórz ? razy: ➡️']], h: 'Policz pola, które robot musi przejść. Pola, na którym stoi, nie liczymy.', po: `Robot powtarza krok ${RAZ(n)} i jest na miejscu.` }; }
    const n = k.L(2, k.st ? 5 : 4), wSrodku = Array.from({ length: k.st ? k.L(2, 3) : k.L(1, 2) }, () => k.z1(['➡️', '⬆️'])), reszta = k.st > 1 ? k.L(1, 3) : 0, w = n * wSrodku.length + reszta;
    return { t: `Pętla powtarza to samo wiele razy. Tutaj robot ${RAZ(n)} powtarza ${ile(wSrodku.length, KROK)}${reszta ? `, a potem robi jeszcze ${ile(reszta, KROK)}` : ''}. Ile kroków zrobi razem?`, w, wybor: trzy(k, w, n + wSrodku.length + reszta, reszta ? n * wSrodku.length : w + n), wiersze: [['kod', RAZY(n)], ['kod', WCIECIE + wSrodku.join('')], ...(reszta ? [['kod', '⬇️'.repeat(reszta)]] : [])], h: `Pokazuj strzałki palcem i licz kroki. Gdy strzałki w pętli się skończą, zacznij od pierwszej, aż będzie ${RAZ(n)}.`, po: `${wielka(RAZ(n))} po ${s(wSrodku.length)}${reszta ? ` i jeszcze ${s(reszta)}` : ''} to ${ile(w, KROK)}.` };
  },
  's-program': (k) => {
    if (!k.st) { const a = k.L(1, 9), b = k.L(2, 9), c = k.L(1, a + b - 1), w = a + b - c; return { t: 'Komputer wykonuje linijki po kolei, od góry do dołu. Ile punktów jest na końcu?', w, wybor: trzy(k, w, a + b, a + b + c), wiersze: [['kod', `punkty = ${a}`], ['kod', `dodaj ${b}`], ['kod', `odejmij ${c}`]], h: 'Zapisuj na kartce, ile jest punktów po każdej linijce.', po: `Na początku ${s(a)}. Po dodaniu ${s(a + b)}, a po odjęciu ${s(w)}.` }; }
    const a = k.L(0, 9), n = k.L(2, k.st > 1 ? 5 : 6), b = k.L(2, k.st > 1 ? 9 : 6);
    if (k.st > 1 && k.los() < .5) { const m = k.L(2, 4), w = a + m * n * b; return { t: 'Tutaj pętla siedzi w pętli! Ile punktów jest na końcu?', w, wybor: trzy(k, w, a + (m + n) * b, a + n * b), wiersze: [['kod', `punkty = ${a}`], ['kod', RAZY(m)], ['kod', WCIECIE + RAZY(n)], ['kod', WCIECIE + WCIECIE + `dodaj ${b}`]], h: 'Najpierw policz, ile razy naprawdę wykona się dodawanie. Pętla w środku rusza od nowa przy każdym powtórzeniu tej z góry.', po: `Dodawanie wykona się ${RAZ(m * n)}, bo ${s(m)} razy ${s(n)} to ${s(m * n)}. Razem przybywa ${s(m * n * b)}, więc wychodzi ${s(w)}.` }; }
    const c = k.st > 1 ? k.L(1, Math.min(9, n * b)) : 0, w = a + n * b - c;
    return { t: 'Pętla powtarza to, co jest wcięte pod nią. Ile punktów jest na końcu?', w, wybor: trzy(k, w, a + b - c, c ? a + n * (b - c) : (a + b) * n), wiersze: [['kod', `punkty = ${a}`], ['kod', RAZY(n)], ['kod', WCIECIE + `dodaj ${b}`], ...(c ? [['kod', `odejmij ${c}`]] : [])], h: c ? 'Odejmowanie nie jest wcięte, więc wykona się tylko raz, już po pętli.' : 'Policz, ile punktów przybywa w całej pętli, i dolicz te z początku.', po: `Pętla dodaje ${RAZ(n)} po ${s(b)}, czyli ${s(n * b)}. Na początku było ${s(a)}${c ? `, a na końcu odejmujemy ${s(c)}` : ''}, więc wychodzi ${s(w)}.` };
  },
  's-jezeli': (k) => {
    const G = 'Gwiazdkę ⭐', C = 'Chmurkę ☁️', P = 'Puchar 🏆', prog = k.L(4, 15), x = k.L(0, 4) ? prog + k.z1([-3, -2, -1, 1, 2, 3, 4]) : prog, stan = `Punktów jest ${s(x)}.`;
    if (!k.st) { const tak = x > prog; return { t: 'Jeżeli warunek jest prawdziwy, komputer robi to, co za nim. W innym wypadku idzie do linijki niżej. Co pokaże ten program?', d: tak ? G : C, zle: [tak ? C : G, 'Nic 🚫'], wiersze: [['kod', `punkty = ${x}`], ['kod', `jeżeli punkty > ${prog}: pokaż ⭐`], ['kod', 'inaczej: pokaż ☁️']], h: 'Wstaw liczbę punktów do warunku i sprawdź, czy to prawda.', po: `${stan} ${tak ? `To więcej niż ${s(prog)}, więc warunek jest prawdziwy.` : `To nie jest więcej niż ${s(prog)}, więc działa linijka ze słowem: inaczej.`}`, wz: WZ_POKAZ }; }
    if (k.st === 1 || k.los() < .5) { const wys = prog + k.L(3, 8), y = k.z1([prog - 2, prog, prog + 1, wys - 1, wys, wys + 1, wys + 4]), d = y > wys ? P : y > prog ? G : C; return { t: 'Program sprawdza warunki od góry i staje na pierwszym prawdziwym. Co pokaże?', d, zle: [P, G, C].filter((q) => q !== d), wiersze: [['kod', `punkty = ${y}`], ['kod', `jeżeli punkty > ${wys}: pokaż 🏆`], ['kod', `inaczej, jeżeli punkty > ${prog}: pokaż ⭐`], ['kod', 'inaczej: pokaż ☁️']], h: 'Sprawdzaj warunki po kolei. Ten sam wynik to jeszcze nie więcej.', po: `Punktów jest ${s(y)}. ${y > wys ? `To więcej niż ${s(wys)}, więc wystarczy pierwszy warunek.` : y > prog ? `To nie jest więcej niż ${s(wys)}, ale jest więcej niż ${s(prog)}.` : `To nie jest więcej ani niż ${s(wys)}, ani niż ${s(prog)}.`}`, wz: WZ_POKAZ }; }
    const lub = k.L(0, 1), serca = k.L(0, 3), a = x > prog, b = serca > 0, tak = lub ? a || b : a && b;
    return { t: `W tym warunku jest słowo „${lub ? 'lub' : 'i'}”. Co pokaże program?`, d: tak ? G : C, zle: [tak ? C : G, 'Nic 🚫'], wiersze: [['kod', `punkty = ${x}`], ['kod', `serca = ${serca}`], ['kod', `jeżeli punkty > ${prog} ${lub ? 'lub' : 'i'} serca > 0:`], ['kod', WCIECIE + 'pokaż ⭐'], ['kod', 'inaczej: pokaż ☁️']], h: lub ? 'Przy słowie „lub” wystarczy, że prawdziwa jest jedna z dwóch części.' : 'Przy słowie „i” prawdziwe muszą być obie części naraz.', po: `${a === b ? `Obie części są ${a ? 'prawdziwe' : 'fałszywe'}` : `Pierwsza część jest ${a ? 'prawdziwa' : 'fałszywa'}, a druga ${b ? 'prawdziwa' : 'fałszywa'}`}. ${lub ? (tak ? 'Przy „lub” wystarczy jedna prawdziwa' : 'Przy „lub” potrzebna jest choć jedna prawdziwa') : 'Przy „i” potrzebne są obie prawdziwe'}, więc cały warunek jest ${tak ? 'prawdziwy' : 'fałszywy'}.`, wz: WZ_POKAZ };
  },
  's-blad': (k) => {
    const [cel, dobre, bledy] = k.worek('s-blad', Z_BLEDEM)(k), [ktora, zla, dlaczego] = k.z1(k.st ? bledy : bledy.slice(0, 3)), linie = dobre.map((x, i) => (i === ktora ? zla : x));
    return { t: `${cel} Coś jest jednak źle! W której linijce siedzi błąd?`, d: W_LINIJCE[ktora], zle: W_LINIJCE.filter((_, i) => i !== ktora), wiersze: numery(linie), wierszePo: numery(dobre), h: 'Udawaj komputer: wykonuj linijki po kolei i porównuj z tym, co program ma robić.', po: `${dlaczego} Na tablicy jest już poprawiony program.`, lista: W_LINIJCE, wz: WZ_LINIJKI };
  },
  's-ai': (k) => {
    const [A, B, C] = k.miesz(NAUKA_AI), rodzaj = k.L(0, k.st ? 3 : 2);
    if (rodzaj === 0) return { t: `Mały program AI umie wybrać tylko jedną z dwóch nazw, bo uczył się na zdjęciach ${A[1]} i ${B[1]}. Pokazujemy mu ${C[2]}. Której odpowiedzi na pewno nie poda?`, d: C[0], zle: [A[0], B[0]], wiersze: [['duze', `${A[3]}${A[3]}${A[3]} ${B[3]}${B[3]}${B[3]}`], ['duze', `${C[3]} ❓`]], h: 'Taka AI wybiera tylko spośród nazw, które ktoś jej podał.', po: 'Tej nazwy AI nie zna, więc odpowie źle: wybierze jedną z dwóch, które zna. Dlatego odpowiedzi AI trzeba sprawdzać.' };
    if (rodzaj === 1) { const n = k.L(6, 9); return { t: 'AI ma rozpoznawać na zdjęciach dwa zwierzęta, ale ciągle się myli. Popatrz, na jakich zdjęciach się uczyła. Czego trzeba dołożyć?', d: `Zdjęć ${B[1]} ${B[3]}`, zle: [`Zdjęć ${A[1]} ${A[3]}`, `Zdjęć ${C[1]} ${C[3]}`], wiersze: [['duze', A[3].repeat(n)], ['duze', B[3]]], h: 'Policz przykłady w obu rzędach.', po: `Przykładów jednego zwierzęcia było ${s(n)}, a drugiego tylko jeden. Z tak małej liczby przykładów trudno się czegoś nauczyć.` }; }
    if (rodzaj === 2) { const zla = k.L(0, 2), rz = [A, B, C].map((x, i) => [x[3], bez((i === zla ? k.z1([A, B, C].filter((y) => y !== x)) : x)[0]).toLocaleLowerCase('pl')]); return { t: 'Zanim AI zacznie się uczyć, ludzie podpisują przykłady. Tutaj jeden podpis jest zły. W której linijce?', d: W_LINIJCE[zla], zle: W_LINIJCE.filter((_, i) => i !== zla), wiersze: numery(rz.map(([o, n]) => `${o} = ${n}`)), h: 'Sprawdź, czy każdy obrazek pasuje do swojego podpisu.', po: 'AI nie wie, że podpis jest zły. Może się nauczyć tego błędu, a potem go powtarzać.', lista: W_LINIJCE, wz: WZ_LINIJKI }; }
    const ile0 = k.L(6, 9), zlych = k.L(1, 3), w = ile0 - zlych; return { t: `Sprawdzamy, czy AI dobrze się nauczyła. Pokazaliśmy jej ${s(ile0)} nowych zdjęć, a dobrych odpowiedzi było ${s(w)}. Ile razy AI się pomyliła?`, w: zlych, wybor: trzy(k, zlych, w, zlych + 1), wiersze: [['duze', '✅'.repeat(w) + '❌'.repeat(zlych)]], h: 'Odejmij dobre odpowiedzi od wszystkich.', po: `${['', 'Pomyłka była jedna', 'Pomyłki były dwie', 'Pomyłki były trzy'][zlych]}. Dlatego AI zawsze sprawdza się na zdjęciach, których jeszcze nie widziała.` };
  },
};
UKLADA_PROGRAM['s-wiadomosc'] = (k) => {
  const [kto, co, znaki, dlaczego] = k.worek('s-wiadomosc', OSZUSTWA), sms = (o, t) => [['male', `${o}:`], ['kod', t]], spokoj = 'Nikt tu nie straszy, nie kusi nagrodą i nie prosi o hasło, pieniądze ani tajemnicę.';
  if (!k.st) {
    if (k.los() < .4) return { t: 'Taka wiadomość przyszła na telefon. Co z nią robisz?', d: 'Nie klikam i pokazuję dorosłemu 🛑', zle: ['Klikam, żeby sprawdzić 👆', 'Wysyłam ją dalej kolegom 📨'], wiersze: sms(kto, co), h: 'Pomyśl, co się stanie, jeśli to pułapka.', po: `${dlaczego} Dorosły może to zgłosić.`, wz: { 'Nie klikam i pokazuję dorosłemu 🛑': ['nie klik', 'pokaz', 'doros'], 'Klikam, żeby sprawdzić 👆': ['=klikam|=kliknac', 'sprawdz'], 'Wysyłam ją dalej kolegom 📨': ['wysyl', 'koleg'] } };
    const zla = k.los() < .5, [o, t] = zla ? [kto, co] : k.worek('s-wiadomosc-ok', ZWYCZAJNE); return { t: 'Taka wiadomość przyszła na telefon. Jest podejrzana czy zwyczajna?', d: zla ? 'Podejrzana 🚩' : 'Zwyczajna 🙂', zle: [zla ? 'Zwyczajna 🙂' : 'Podejrzana 🚩'], raz: true, wiersze: sms(o, t), h: 'Sprawdź, czy ktoś straszy, kusi nagrodą albo o coś dziwnego prosi.', po: zla ? dlaczego : spokoj, wz: { 'Podejrzana 🚩': ['podejrz', 'oszust'], 'Zwyczajna 🙂': ['zwyczajn', 'zwykl'] } };
  }
  if (k.st === 1 || k.los() < .4) return { t: 'To oszustwo! Po czym to widać?', d: znaki[0], zle: k.miesz(ZNAKI_OSZUSTA.filter((x) => !znaki.includes(x))).slice(0, 2), wiersze: sms(kto, co), h: 'Czego chce ten, kto pisze, albo czym próbuje cię złapać?', po: dlaczego, wz: WZ_OSZUST };
  const ok = k.los() < .5, [z1, z2] = k.miesz(ZWYCZAJNE), [o1, o2] = k.miesz(OSZUSTWA), l = k.miesz(ok ? [[z1, 1], [o1], [o2]] : [[o1, 1], [z1], [z2]]), d = KTORA[l.findIndex((x) => x[1])];
  return { t: `Przyszły trzy wiadomości. ${ok ? 'Która jest zwyczajna' : 'Która to oszustwo'}?`, d, zle: KTORA.filter((x) => x !== d), wiersze: l.map(([x], i) => ['kod', `${i + 1}. ${x[0]}: ${x[1]}`]), h: ok ? 'Odrzuć te, które kuszą, straszą albo o coś proszą.' : 'Szukaj tej, która kusi, straszy albo prosi o coś dziwnego.', po: ok ? spokoj : o1[3], lista: KTORA, wz: WZ_KTORA };
};
const WZ_POKAZ = { 'Gwiazdkę ⭐': ['gwiazd'], 'Chmurkę ☁️': ['chmur'], 'Puchar 🏆': ['puchar'], 'Nic 🚫': ['=nic'] };
