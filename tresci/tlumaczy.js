// Lekcje, w których Pandziczek TŁUMACZY: pokazuje na stole, robi razem z dzieckiem, daje spróbować samemu, a na końcu sam się myli i dziecko uczy jego.
// Każda lekcja to przepis: z wylosowanych liczb układa zdania i stoły. Wynik liczy program. Sposób tłumaczenia jest ten sam, co w „Jak to wytłumaczyć” dla rodzica (program.js).
// pokaz: [zdanie, stół] po kolei. razem: dziecko robi to na stole. sam: dwa pytania. uczysz: typowy błąd, który robi Pandziczek. umie: zdanie na koniec, razem: co zrobić bez ekranu.
import { odmien, slownie } from '../wspolne/tekst.js';
import { biernik, mianownik, RZECZY as WSZYSTKIE } from '../wspolne/matematyka.js';
const RZECZY = WSZYSTKIE.filter((x) => !['🎋', '🔮'].includes(x.znak));      // te obrazki są drobne albo podobne do czegoś innego, a na stole od razu ma być widać, co się liczy

const W = (t) => t.charAt(0).toLocaleUpperCase('pl') + t.slice(1), n = (x) => slownie(x), ryc = (z) => z.znak;
/** „są dwie mandarynki”, „jest pięć mandarynek” */
const jest = (x, z) => `${odmien(x, ['jest', 'są', 'jest'])} ${mianownik(x, z)}`, dop = (x) => ['', 'jednego', 'dwóch', 'trzech', 'czterech', 'pięciu', 'sześciu', 'siedmiu', 'ośmiu', 'dziewięciu', 'dziesięciu'][x], licz = (x) => W(x === 1 ? 'raz' : n(x)) + '!', rzedy = (x) => `${n(x)} ${odmien(x, ['rząd', 'rzędy', 'rzędów'])}`;
const liczby = (od, doo) => Array.from({ length: doo - od + 1 }, (_, i) => od + i);
/** Dwie złe odpowiedzi blisko dobrej, zawsze większe od zera. */
const obok = (k, w, l = []) => k.miesz([...new Set([...l, w + 1, w - 1, w + 2])].filter((x) => x > 0 && x !== w)).slice(0, 2);
const GODZ = ['', 'pierwsza', 'druga', 'trzecia', 'czwarta', 'piąta', 'szósta', 'siódma', 'ósma', 'dziewiąta', 'dziesiąta', 'jedenasta', 'dwunasta'], godz = (h, m) => GODZ[h] + (m ? ` ${m === 5 ? 'zero pięć' : n(m)}` : '');
const cyf = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
const CZESC = { 2: ['połowa', 'połowę', 'połówki'], 3: ['jedna trzecia', 'jedną trzecią', 'trzecie części'], 4: ['jedna czwarta', 'jedną czwartą', 'czwarte części'], 6: ['jedna szósta', 'jedną szóstą', 'szóste części'], 8: ['jedna ósma', 'jedną ósmą', 'ósme części'] };
const minus = (x) => (x < 0 ? 'minus ' + n(-x) : n(x));

export const LEKCJE = {
  'p-licz': (k) => {
    const z = k.z1(RZECZY), a = k.st ? k.L(5, 7) : k.L(3, 4), b = k.st ? k.L(7, 10) : k.L(4, 5), c = k.st ? k.L(6, 9) : k.L(3, 5), s = (x, w) => ({ r: 'miska', z: ryc(z), n: x, w });
    return {
      pokaz: [['Patrz, jak liczę! Wkładam po jednej rzeczy do miski i mówię jedną liczbę.', s(a, 0)], ...liczby(1, a).map((x) => [licz(x), s(a, x)]), [`Ostatnia liczba to ${n(a)}. Czyli w misce ${jest(a, z)}!`, s(a, a)]],
      razem: { t: 'Teraz razem! Dotykaj po kolei, a ja będę liczyć.', s: s(b, 0), cel: { w: b }, licz: 1, po: `Ostatnia liczba to ${n(b)}, więc w misce ${jest(b, z)}.` },
      sam: [{ t: 'Policz sobie na stole. Ile tu leży?', s: s(c, 0), w: c, zle: obok(k, c), h: 'Wkładaj po jednej rzeczy do miski i licz głośno.', po: `Tu ${jest(c, z)}.` }, { t: 'A teraz ile?', s: s(c + 1, 0), w: c + 1, zle: obok(k, c + 1), h: 'Każdą rzecz policz tylko raz.', po: `Teraz ${jest(c + 1, z)}, o jeden więcej niż przedtem!` }],
      uczysz: { t: `Ojej, spieszyłem się i jedną rzecz policzyłem dwa razy. Wyszło mi ${n(a + 1)}. Ile jest naprawdę?`, s: s(a, a), w: a, zle: [a + 1, a + 2], po: `No tak, ${n(a)}! Każdą rzecz liczymy tylko raz.` },
      umie: 'Ostatnia liczba mówi, ile jest wszystkich.',
    };
  },
  'p-dodaj': (k) => {
    const z = k.z1(RZECZY), a = k.L(2, k.st ? 5 : 3), b = k.st ? k.L(2, 4) : k.L(1, 2), c = k.L(2, k.st ? 5 : 3), d = k.st ? k.L(2, 4) : 2, s = (x, y) => ({ r: 'miska', z: ryc(z), n: x + y, w: x });
    return {
      pokaz: [[`W misce ${jest(a, z)}.`, s(a, b)], [`Obok ${jest(b, z)}. Dodawanie to dosypywanie do miski!`, s(a, b)], ...liczby(1, b).map((x) => [`${W(n(a + x))}!`, { ...s(a, b), w: a + x }]), [`${W(n(a))} dodać ${n(b)} to ${n(a + b)}. Razem ${jest(a + b, z)}!`, { ...s(a, b), w: a + b }]],
      razem: { t: `W misce ${jest(c, z)}. Dosyp resztę, a ja będę doliczać.`, s: s(c, d), cel: { w: c + d }, licz: 1, po: `Razem ${jest(c + d, z)}!` },
      sam: [{ t: `W misce ${jest(b + 1, z)}, a obok ${jest(a, z)}. Ile będzie razem?`, s: s(b + 1, a), w: a + b + 1, zle: obok(k, a + b + 1, [a]), h: 'Dosyp wszystko do miski i licz dalej od tego, co już w niej jest.', po: `Razem ${jest(a + b + 1, z)}.` }, { t: `W misce ${jest(c, z)}. Dosypujemy ${biernik(1, z)}. Ile będzie?`, s: s(c, 1), w: c + 1, zle: obok(k, c + 1, [c]), h: 'Gdy dochodzi jeden, mówimy następną liczbę.', po: `Dodać jeden to powiedzieć następną liczbę: ${n(c + 1)}.` }],
      uczysz: { t: `Do ${dop(a)} dosypałem ${n(b)}, ale policzyłem tylko te nowe. Mówię: razem ${n(b)}! A ile jest naprawdę?`, s: { ...s(a, b), w: a + b }, w: a + b, zle: [b, a + b + 1], po: `Racja, ${n(a + b)}! Trzeba policzyć i stare, i nowe.` },
      umie: 'Dodawanie to dosypywanie i liczenie dalej.',
    };
  },
  'p-odejmij': (k) => {
    const z = k.z1(RZECZY), a = k.L(4, k.st ? 8 : 5), b = k.L(1, 2), c = k.L(4, k.st ? 9 : 5), d = k.L(2, 3), s = (x, w) => ({ r: 'miska', z: ryc(z), n: x, w, zab: 1 });
    return {
      pokaz: [[`W misce ${jest(a, z)}.`, s(a, a)], [`Odejmowanie to zabieranie. Zabieram ${biernik(b, z)}!`, s(a, a)], ...liczby(1, b).map((x) => [x === 1 ? 'Hop, z miski na bok!' : 'I jeszcze raz hop!', s(a, a - x)]), [`${W(n(a))} odjąć ${n(b)} to ${n(a - b)}. Teraz w misce ${jest(a - b, z)}.`, s(a, a - b)]],
      razem: { t: `W misce ${jest(c, z)}. Zabierz ${biernik(d, z)}: dotykaj ich w misce.`, s: s(c, c), cel: { w: c - d }, po: `${W(n(c))} odjąć ${n(d)} to ${n(c - d)}. W misce ${jest(c - d, z)}!` },
      sam: [{ t: `W misce ${jest(a, z)}. Zabieramy ${biernik(1, z)}. Ile zostanie?`, s: s(a, a), w: a - 1, zle: obok(k, a - 1, [a]), h: 'Zabierz z miski i policz, co zostało.', po: `W misce ${jest(a - 1, z)}.` }, { t: `W misce ${jest(c, z)}. Zabieramy ${biernik(2, z)}. Ile zostanie?`, s: s(c, c), w: c - 2, zle: obok(k, c - 2, [c - 1]), h: 'Zabieraj po kolei i licz do tyłu.', po: `W misce ${jest(c - 2, z)}.` }],
      uczysz: { t: `Z ${dop(c)} zabrałem ${biernik(2, z)} i mówię: wyszło ${n(c + 2)}! Coś tu nie pasuje. Ile jest naprawdę?`, s: s(c, c - 2), w: c - 2, zle: [c + 2, c], po: `Tak, ${n(c - 2)}! Gdy zabieramy, robi się mniej, a nie więcej.` },
      umie: 'Gdy zabieramy, zostaje mniej.',
    };
  },
  'p-czytam': (k) => {
    const S = [['k', 'o', 't', '🐱'], ['d', 'o', 'm', '🏠'], ['l', 'a', 's', '🌲'], ['n', 'o', 's', '👃'], ['s', 'o', 'k', '🧃'], ['l', 'i', 's', '🦊'], ['s', 'e', 'r', '🧀']], [a, b, c, d] = k.miesz(S), sl = (x) => x.slice(0, 3).join(''), p = (x, ok, wiecej = {}) => ({ r: 'pociag', w: x.slice(0, 3), ok, z: ok === 3 ? x[3] : '', ...wiecej });
    const zle = (x) => k.miesz(S.filter((y) => y !== x)).slice(0, 2);
    return {
      pokaz: [['Litery to wagony. Same stoją, a połączone jadą i robi się słowo!', p(a, 0)], ['Pierwszy wagon.', p(a, 1)], ['Dołącza drugi. Czytamy je razem, bez przerwy.', p(a, 2)], [`I trzeci. Jedziemy: ${sl(a)}!`, p(a, 3)]],
      razem: { t: 'Teraz ty łączysz! Dotykaj wagonów po kolei i czytaj.', s: p(b, 0), cel: { ok: 3 }, po: `Pociąg jedzie! To słowo to ${sl(b)}.` },
      sam: [c, d].map((x, i) => ({ t: i ? 'A co jest napisane tutaj?' : 'Przeczytaj i wybierz obrazek. Jakie to słowo?', s: { ...p(x, 3), z: '' }, sPo: p(x, 3), d: x[3], lista: k.miesz([x, ...zle(x)]).map((y) => y[3]), slowa: Object.fromEntries(S.map((y) => [y[3], sl(y)])), h: 'Przeciągaj głoski jedną po drugiej, coraz szybciej.', po: `Tu jest napisane ${sl(x)}!` })),
      uczysz: { t: `Czytam i czytam! Połączyłem tylko dwa wagony i mówię, że to ${sl(a).slice(0, 2)}. Co zrobić, żeby wyszło całe słowo?`, s: p(a, 2), d: 'Dołączyć ostatni wagon', zle: ['Zabrać pierwszy wagon', 'Zostawić tak, jak jest'], po: `No jasne! Z ostatnim wagonem wychodzi ${sl(a)}.`, sPo: p(a, 3) },
      umie: 'Czytamy, łącząc głoski, bez przerw między nimi.',
    };
  },
  'm-20': (k) => {
    const los = (nie = '') => { for (;;) { const a = k.L(7, 9), b = k.L(11 - a + (k.st ? 1 : 0), k.st ? 9 : 6); if (b <= 9 && `${a}${b}` !== nie) return [a, b]; } }, z = k.z1(RZECZY), s = (a, b, m = 0) => ({ r: 'ramki', z: ryc(z), a: a + m, b: b - m, m });
    const [a, b] = los(), [c, d] = los(`${a}${b}`), [e, g] = los(`${c}${d}`), br = 10 - a, bc = 10 - c, be = 10 - e, prosto = a + b;
    return {
      pokaz: [[`Ile to jest ${n(a)} dodać ${n(b)}? Pokażę ci sztuczkę z ramką!`, s(a, b)], [`W ramce mieści się dziesięć. Do pełnej brakuje ${n(br)}.`, { ...s(a, b), brak: 1 }], [`Biorę ${n(br)} z drugiej ramki i pierwsza jest pełna!`, s(a, b, br)], [`Dziesięć i jeszcze ${n(b - br)}. To już widać od razu: ${n(prosto)}!`, s(a, b, br)]],
      razem: { t: `Teraz ${n(c)} dodać ${n(d)}. Dotykaj rzeczy w drugiej ramce, aż pierwsza będzie pełna.`, s: s(c, d), cel: { a: 10 }, po: `Pełna dziesiątka i jeszcze ${n(d - bc)}. Razem ${n(c + d)}!` },
      sam: [{ t: `Ile to jest ${n(e)} dodać ${n(g)}?`, s: s(e, g), w: e + g, zle: obok(k, e + g, [e + g - 10 || 1]), h: `Do dziesięciu brakuje ${n(be)}. Weź tyle z drugiej ramki.`, po: `Dziesięć i jeszcze ${n(g - be)}, czyli ${n(e + g)}.` }, { t: `A ${n(9)} dodać ${n(b)}?`, s: s(9, b), w: 9 + b, zle: obok(k, 9 + b), h: 'Do dziesięciu brakuje tylko jednego.', po: `Jeden idzie do dziesiątki, ${odmien(b - 1, ['zostaje', 'zostają', 'zostaje'])} ${n(b - 1)}. Razem ${n(9 + b)}.` }],
      uczysz: { t: `Liczę ${n(a)} dodać ${n(b)}. Zabrałem ${n(br)} do dziesiątki, a potem do dziesięciu dodałem jeszcze całe ${n(b)}. Wyszło mi ${n(10 + b)}. Co poprawić?`, s: s(a, b, br), d: `Dodać tylko ${n(b - br)}, bo tyle zostało`, zle: [`Dodać jeszcze ${n(br)}`, 'Nic, jest dobrze'], po: `Ach, tak! Część już poszła do dziesiątki, więc dokładam tylko ${n(b - br)}. Razem ${n(prosto)}.` },
      tytul: 'dodawanie do dwudziestu', umie: 'Najpierw dobijamy do dziesięciu, a potem dokładamy resztę.',
    };
  },
  'm-razy': (k) => {
    const pula = k.st > 1 ? [6, 7, 8] : k.st ? [3, 4, 6] : [2, 5, 3], a = k.L(3, 4), b = k.z1(pula.filter((x) => x !== a)), c = k.L(2, 4), d = k.z1(pula.filter((x) => x !== b)), z = k.z1(RZECZY), s = (w, kk, r = {}) => ({ r: 'rzedy', z: ryc(z), w, k: kk, naj: w, ...r }), suma = (w, x) => Array(w).fill(n(x)).join(' dodać ');
    return {
      pokaz: [[`Co to znaczy ${n(a)} razy ${n(b)}? Układam rzędy!`, s(0, b, { naj: a })], [`Jeden rząd, a w nim ${n(b)}.`, s(1, b, { naj: a })], ...liczby(2, a).map((x) => [`${x === a ? 'I ostatni' : 'Następny'} rząd: razem ${n(x * b)}.`, s(x, b, { naj: a })]), [`${W(suma(a, b))} to ${n(a * b)}. Czyli ${n(a)} razy ${n(b)} to ${n(a * b)}!`, s(a, b)], [`A teraz sztuczka: obracam tackę! Wyszło ${n(b)} razy ${n(a)}, a rzeczy jest dalej ${n(a * b)}.`, s(b, a, { obr: 1 })]],
      razem: { t: `Ułóż ${n(c)} razy ${n(d)}. Dotykaj plusa, aż będą ${rzedy(c)}.`, s: s(0, d, { naj: c }), cel: { w: c }, po: `${W(rzedy(c))}, w każdym ${n(d)}. Razem ${n(c * d)}!` },
      sam: [{ t: `Ile to jest ${n(a)} razy ${n(d)}?`, s: s(a, d), w: a * d, zle: k.miesz([a + d, a * d + d, a * d - d].filter((x) => x > 0 && x !== a * d)).slice(0, 2), h: `Licz rzędami: ${n(d)}, ${n(2 * d)} i dalej.`, po: `${W(rzedy(a))} po ${n(d)} to ${n(a * d)}.` }, { t: `Popatrz, tacka się obróciła. Ile to jest ${n(d)} razy ${n(a)}?`, s: s(d, a), w: a * d, zle: k.miesz([a * d + a, a * d - a].filter((x) => x > 0)), h: 'To ta sama tacka, tylko obrócona.', po: `Tyle samo, bo to ta sama tacka, tylko obrócona: ${n(a * d)}.` }],
      uczysz: { t: `${W(n(a))} razy ${n(b)}: dodaję ${n(a)} i ${n(b)}, wychodzi ${n(a + b)}. Co poprawić?`, s: s(a, b), d: `Dodać ${n(b)} tyle razy, ile jest rzędów`, zle: [`Dodać ${n(b)} tylko raz`, 'Nic, jest dobrze'], po: `Racja! ${W(suma(a, b))} to ${n(a * b)}.` },
      umie: 'Mnożenie to równe rzędy, a kolejność nie zmienia wyniku.',
    };
  },
  'm-dziel': (k) => {
    const t = k.L(3, 4), w = k.L(2, 3), t2 = t === 3 ? 4 : 3, w2 = k.st ? 4 : w === 2 ? 3 : 2, z = k.z1(RZECZY), s = (kupka, l) => ({ r: 'talerze', z: ryc(z), kupka, t: l }), puste = (x) => Array(x).fill(0);
    return {
      pokaz: [[`Mam ${biernik(t * w, z)} i ${n(t)} talerze. Dzielę po równo!`, s(t * w, puste(t))], ...liczby(1, w).map((x) => [x === 1 ? 'Najpierw po jednym na każdy talerz.' : 'I znowu po jednym na każdy.', s(t * w - x * t, Array(t).fill(x))]), [`Kupka pusta, a na każdym talerzu ${jest(w, z)}. ${W(n(t * w))} podzielić na ${n(t)} to ${n(w)}!`, s(0, Array(t).fill(w))]],
      razem: { t: 'Teraz ty rozdajesz! Dotykaj talerzy, aż kupka zniknie i wszędzie będzie tyle samo.', s: s(t2 * w2, puste(t2)), cel: { rowno: 1 }, pom: 'Kupka jest pusta, ale nie ma po równo. Dotknij rzeczy na talerzu, żeby ją oddać.', po: `Po równo! ${W(n(t2 * w2))} podzielić na ${n(t2)} to ${n(w2)}.` },
      sam: [{ t: `Ile to jest ${n(t2 * w)} podzielić na ${n(t2)}?`, s: s(t2 * w, puste(t2)), sPo: s(0, Array(t2).fill(w)), w, zle: obok(k, w), h: `Rozdaj na ${n(t2)} talerze i zobacz, ile jest na jednym.`, po: `Na każdym talerzu ${jest(w, z)}, bo ${n(t2)} razy ${n(w)} to ${n(t2 * w)}.` }, { t: `A ${n(t * w2)} podzielić na ${n(t)}?`, s: s(t * w2, puste(t)), sPo: s(0, Array(t).fill(w2)), w: w2, zle: obok(k, w2), h: `Pomyśl: ${n(t)} razy ile to ${n(t * w2)}?`, po: `Na talerzu ${jest(w2, z)}, bo ${n(t)} razy ${n(w2)} to ${n(t * w2)}.` }],
      uczysz: { t: 'Rozdałem wszystko i kupka jest pusta. Mówię: podzielone! Co jest nie tak?', s: s(0, [w + 1, w - 1, ...Array(t - 2).fill(w)]), d: 'Nie ma po równo', zle: ['Zostało coś na kupce', 'Nic, jest dobrze'], po: `Ojej, racja! Jedną rzecz przekładam i teraz na każdym talerzu ${jest(w, z)}.`, sPo: s(0, Array(t).fill(w)) },
      umie: 'Dzielenie to rozdawanie po równo.',
    };
  },
  'm-ulamki': (k) => {
    const a = k.z1([3, 4]), b = a === 4 ? 6 : 4, c = k.z1([6, 8]), s = (...l) => ({ r: 'czesci', kolo: 1, l: l.map(([x, ile, stoi]) => ({ n: x, c: liczby(0, ile - 1), ...(stoi ? { stoi: 1 } : {}) })) });
    return {
      pokaz: [['To jest cała pizza. Jedna!', s([1, 0])], ['Kroję ją na dwie równe części. Jedna taka część to połowa.', s([2, 1])], [`A teraz na ${n(a)} równe części. Jedna to ${CZESC[a][0]}.`, s([a, 1])], [`Liczba na dole ułamka mówi, na ile części kroimy: ${n(a)}. Liczba na górze mówi, ile części bierzemy: jedną.`, { ...s([a, 1]), zapis: 1 }]],
      razem: { t: `${b === 4 ? 'Tu są cztery równe części' : 'Tu jest sześć równych części'}. Weź jedną, a potem jeszcze jedną.`, s: s([b, 0]), cel: { ile: [2] }, po: `Masz dwie części z ${b === 4 ? 'czterech' : 'sześciu'}. Tak właśnie czyta się ułamek!`, zapis: 1 },
      sam: [{ t: `Która część jest większa: ${CZESC[2][0]} czy ${CZESC[a][0]}?`, s: s([2, 1, 1], [a, 1, 1]), d: W(CZESC[2][0]), zle: [W(CZESC[a][0])], h: 'Popatrz na oba kawałki na stole.', po: 'Połowa jest większa, bo pizza jest pokrojona na mniej części.' }, { t: `Pizza ma ${c === 6 ? 'sześć' : 'osiem'} części. Możesz je zaznaczać. Ile części to połowa?`, s: s([c, 0]), sPo: s([c, c / 2]), w: c / 2, zle: obok(k, c / 2), h: 'Po obu stronach ma być tyle samo.', po: `Połowa to ${n(c / 2)} ${c === 6 ? 'części z sześciu' : 'części z ośmiu'}.` }],
      uczysz: { t: 'Osiem to więcej niż cztery, więc mówię: jedna ósma pizzy jest większa niż jedna czwarta. Co ty na to?', s: s([8, 1, 1], [4, 1, 1]), d: 'Większa jest jedna czwarta', zle: ['Większa jest jedna ósma', 'Są takie same'], po: 'O rany, faktycznie! Im więcej kawałków kroimy, tym mniejszy jest każdy z nich.' },
      umie: 'Im więcej równych części, tym mniejsza jest każda z nich.',
    };
  },
  'm-zegar': (k) => {
    const h = k.L(2, 5), h2 = k.L(7, 10), h3 = k.L(1, 6), h4 = k.L(8, 11), s = (hh, m, x = {}) => ({ r: 'zegar', h: hh, m, ...x }), polowa = (x) => `${GODZ[x]} trzydzieści`;
    return {
      pokaz: [['Zegar ma dwie wskazówki. Krótka jest od godzin.', s(h, 0, { swiec: 'h' })], [`Krótka pokazuje ${n(h)}, a długa stoi prosto do góry. Jest równo ${GODZ[h]}!`, s(h, 0)], ['Długa wskazówka jest od minut. Od liczby do liczby mija pięć minut.', s(h, 5, { swiec: 'm' })], [`Długa zeszła na sam dół: minęło trzydzieści minut. Jest ${polowa(h)}, czyli wpół do ${['', 'drugiej', 'trzeciej', 'czwartej', 'piątej', 'szóstej'][h]}.`, s(h, 30)]],
      razem: { t: `Ustaw równo ${GODZ[h2].replace(/a$/, 'ą')}. Dotykaj strzałek pod zegarem.`, s: s(h2 - 1, 0, { ustaw: 1 }), cel: { h: h2, m: 0 }, po: `Jest ${GODZ[h2]}! Krótka na liczbie, długa prosto do góry.` },
      sam: [{ t: 'Która to godzina?', s: s(h3, 0), d: cyf(h3, 0), zle: [cyf(12, h3 * 5), cyf(h3 + 1, 0)], czyta: godz(h3, 0), h: 'Najpierw popatrz na krótką wskazówkę.', po: `To ${GODZ[h3]}.` }, { t: 'A teraz?', s: s(h4, 30), d: cyf(h4, 30), zle: [cyf(h4 + 1, 30), cyf(6, h4 * 5)], czyta: godz(h4, 30), h: 'Długa na dole to trzydzieści minut. Krótka stoi za liczbą, która już była.', po: `To ${polowa(h4)}. Krótka jest już w połowie drogi do następnej liczby.` }],
      uczysz: { t: `Długa wskazówka stoi na trójce, więc mówię: minęły trzy minuty. Co poprawić?`, s: s(h, 15, { swiec: 'm' }), d: 'Minęło piętnaście minut', zle: ['Minęły trzy godziny', 'Nic, jest dobrze'], po: 'No tak! Od liczby do liczby jest pięć minut: pięć, dziesięć, piętnaście.' },
      umie: 'Krótka wskazówka mówi o godzinach, a długa o minutach.',
    };
  },
  'm-orto': (k) => {
    const R = [['wóz', 'wozy'], ['nóż', 'noże'], ['miód', 'miody'], ['stół', 'stoły'], ['wieczór', 'wieczory'], ['ogród', 'ogrody'], ['sposób', 'sposoby']], [a, b, c, d, e] = k.miesz(R), s = (x, ok = x.length, swiec) => ({ r: 'pociag', w: [...x], ok, ...(swiec !== undefined ? { swiec } : {}) }), o = (x) => [...x].indexOf('ó'), luka = (x) => ({ r: 'pociag', w: [...x.replace('ó', '_')], ok: x.length, swiec: o(x) });
    return {
      pokaz: [[`Słowo ${a[0]}. Słyszę u. Ale jak je napisać? Są dwa sposoby!`, luka(a[0])], ['Robię sztuczkę: szukam słowa z tej samej rodziny.', luka(a[0])], [`Jeden ${a[0]}, a dwa... ${a[1]}! W słowie ${a[1]} słychać o.`, s(a[1], undefined, o(a[0]))], [`Skoro zmienia się w o, to piszemy ó z kreską: ${a[0]}!`, s(a[0], undefined, o(a[0]))]],
      razem: { t: `Teraz razem! ${W(b[0])}, a dalej ${b[1]}. Połącz wagony i patrz na ó z kreską.`, s: s(b[0], 0, o(b[0])), cel: { ok: b[0].length }, po: `Gotowe: ${b[0]}, bo ${b[1]}!` },
      sam: [c, d].map((x) => ({ t: `Pomyśl o słowie ${x[1]}. Jak napisać: ${x[0]}?`, s: luka(x[0]), sPo: s(x[0], x[0].length, o(x[0])), d: x[0], zle: [x[0].replace('ó', 'u')], h: `W słowie ${x[1]} słychać o.`, po: `Piszemy ó z kreską, bo ${x[1]}.` })),
      uczysz: { t: `Piszę ${e[0]} przez zwykłe u, bo tak słyszę. Które słowo mi podpowie, jak jest dobrze?`, s: { ...s(e[0].replace('ó', 'u')), swiec: o(e[0]) }, d: W(e[1]), zle: ['Zupa', 'Żadne, trzeba zgadywać'], po: `Tak! ${W(e[1])} mają w środku o, więc piszę ó z kreską.`, sPo: s(e[0], undefined, o(e[0])) },
      tytul: 'ó z kreską', umie: 'Gdy ó zmienia się w o, piszemy ó z kreską.',
    };
  },
  's-ulskr': (k) => {
    const [a, b] = k.z1([[2, 4], [3, 6], [4, 8], [2, 6]]), m = b / a, [c, d] = k.z1([[1, 2], [2, 3], [3, 4]].filter((x) => x[1] !== a)), s = (...l) => ({ r: 'czesci', zapis: 1, l: l.map(([x, i, stoi = 1]) => ({ n: x, c: liczby(0, i - 1), ...(stoi ? { stoi: 1 } : {}) })) });
    return {
      pokaz: [[`Mam tabliczkę czekolady. ${W(CZESC[a][0])} jest dla mnie.`, s([a, 1])], [`Druga taka sama tabliczka, ale każdą część kroję jeszcze na ${n(m)}. Części jest teraz ${n(b)}.`, s([a, 1], [b, 0])], [`Żeby mieć tyle samo czekolady, biorę ${slownie(m, 'k')} części.`, s([a, 1], [b, m])], [`Kawałki są mniejsze, ale jest ich więcej. Na górze i na dole pomnożyłem przez ${n(m)}, a czekolady jest tyle samo!`, s([a, 1], [b, m])]],
      razem: { t: 'Na dole zaznacz tyle samo czekolady, ile jest na górze.', s: s([d, c], [2 * d, 0, 0]), cel: { ile: [null, 2 * c] }, po: `Równo! Licznik i mianownik pomnożyliśmy przez dwa.` },
      sam: [{ t: `Ile części z ${d * 2 === 4 ? 'czterech' : d * 2 === 6 ? 'sześciu' : 'ośmiu'} to tyle samo, co ułamek na górze?`, s: s([d, 1], [2 * d, 0, 0]), sPo: s([d, 1], [2 * d, 2, 0]), w: 2, zle: [1, 3], h: 'Zaznaczaj części na dole, aż będzie równo.', po: 'Dwie, bo każdą część przekroiliśmy na pół.' }, { t: 'Skracamy cztery ósme. Który ułamek to tyle samo?', s: s([8, 4], [2, 0, 0]), sPo: s([8, 4], [2, 1, 0]), d: '1/2', zle: ['1/4', '4/4'], czyta: 'jedna druga', h: 'Górę i dół podziel przez tę samą liczbę: przez cztery.', po: 'Cztery ósme to jedna druga. Górę i dół podzieliliśmy przez cztery.' }],
      uczysz: { t: 'Chcę rozszerzyć jedną drugą, więc mnożę tylko dół przez dwa. Wyszła jedna czwarta. Co poprawić?', s: s([2, 1], [4, 1]), d: 'Pomnożyć przez dwa także górę', zle: ['Pomnożyć dół jeszcze raz', 'Nic, jest dobrze'], po: 'Widzę! Jedna czwarta to za mało czekolady. Mnożę górę i dół, wychodzą dwie czwarte i jest równo.', sPo: s([2, 1], [4, 2]) },
      umie: 'Górę i dół ułamka mnożymy albo dzielimy przez tę samą liczbę.',
    };
  },
  's-ujemne': (k) => {
    const a = k.L(2, 3), b = a + k.L(2, 4), c = k.L(2, 4), d = c + k.L(2, 3), e = k.L(4, 6), g = k.L(1, 3), s = (x, y = {}) => ({ r: 'os', od: -8, do: 8, x, ...y });
    return {
      pokaz: [['To jest oś liczbowa. Na środku stoi zero, jak na termometrze.', s(0)], ['W prawo liczby rosną: jeden, dwa, trzy.', s(3, { skad: 0 })], ['A w lewo od zera są liczby ujemne: minus jeden, minus dwa.', s(-2, { skad: 0 })], [`Stoję na liczbie ${n(a)} i odejmuję ${n(b)}. Skaczę w lewo ${n(b)} razy, mijam zero i ląduję na ${minus(a - b)}!`, s(a - b, { skad: a })]],
      razem: { t: `Są ${n(c)} stopnie na plusie, a temperatura spada o ${n(d)}. Prowadź mnie w lewo!`, s: s(c), cel: { x: c - d }, po: `Jest ${minus(c - d)}. Brrr, mróz!` },
      sam: [{ t: `Która liczba jest większa: minus ${n(e)} czy minus ${n(g)}?`, s: s(0), sPo: s(-g, { skad: -e }), d: `-${g}`, zle: [`-${e}`], czyta: minus(-g), h: 'Większa jest ta, która stoi bardziej w prawo.', po: `Minus ${n(g)}, bo stoi na osi bardziej w prawo.` }, { t: `Stoję na minus ${n(g)} i skaczę w prawo ${n(e)} razy. Gdzie wyląduję?`, s: s(-g), sPo: s(e - g, { skad: -g }), d: String(e - g), zle: [String(-g - e), String(e + g)], czyta: minus(e - g), h: 'Przesuwaj mnie w prawo i licz skoki.', po: `Na liczbie ${minus(e - g)}. Minus ${n(g)} dodać ${n(e)} to ${minus(e - g)}.` }],
      uczysz: { t: 'Pięć to więcej niż dwa, więc minus pięć to więcej niż minus dwa. Co poprawić?', s: s(-5), d: 'Większe jest minus dwa', zle: ['Są równe', 'Nic, jest dobrze'], po: 'Racja! Przy minus pięciu jest zimniej, więc to mniejsza liczba.', sPo: s(-2, { skad: -5 }) },
      umie: 'Im bardziej w prawo na osi, tym większa liczba.',
    };
  },
  's-rownania': (k) => {
    const x = k.L(3, 6), l = k.L(2, 4), x2 = k.L(2, 5), l2 = k.L(2, 3), x3 = k.L(4, 8), l3 = k.L(3, 6), s = (xx, ll, p) => ({ r: 'waga', x: xx, l: ll, p }), c1 = k.L(3, 6), c2 = k.L(2, 5);
    return {
      pokaz: [['Równanie to waga, która stoi równo. W pudełku siedzi iks, czyli liczba, której nie znamy.', s(x, l, x + l)], [`Po lewej jest pudełko i ${n(l)}, po prawej ${n(x + l)}. Chcę, żeby pudełko zostało samo.`, s(x, l, x + l)], [`Zabieram ${n(l)} z lewej. Oj, waga się przechyla!`, s(x, 0, x + l)], [`Więc z prawej też zabieram ${n(l)}. Znowu równo! Iks to ${n(x)}.`, s(x, 0, x)]],
      razem: { t: 'Teraz ty! Zabieraj po jednym klocku z obu stron, aż pudełko zostanie samo, a waga stanie równo.', s: s(x2, l2, x2 + l2), cel: { l: 0, wspolnie: 1 }, nadmiar: 1, pom: 'Z prawej zniknęło za dużo i waga już nie stanie równo. Ustawiam od nowa, spróbujmy jeszcze raz.', po: `Pudełko jest samo, a waga równo. Iks to ${n(x2)}!` },
      sam: [{ t: `Iks plus ${n(l3)} równa się ${n(x3 + l3)}. Ile to iks?`, s: s(x3, l3, x3 + l3), sPo: s(x3, 0, x3), w: x3, zle: obok(k, x3, [x3 + 2 * l3]), h: `Zabierz ${n(l3)} z obu stron.`, po: `Iks to ${n(x3)}, bo ${n(x3)} plus ${n(l3)} to ${n(x3 + l3)}.` }, { t: `A iks plus ${n(c1)} równa się ${n(c1 + c2)}?`, s: s(c2, c1, c1 + c2), sPo: s(c2, 0, c2), w: c2, zle: obok(k, c2, [c1 + c2 + c1]), h: 'Co zabierzesz z lewej, zabierz i z prawej.', po: `Iks to ${n(c2)}. Zawsze możesz sprawdzić: wstaw liczbę zamiast iksa.` }],
      uczysz: { t: `Zabrałem ${n(l)} z lewej i mówię: iks to ${n(x + l)}. Ale waga się przechyliła. Co poprawić?`, s: s(x, 0, x + l), d: `Zabrać ${n(l)} także z prawej`, zle: [`Dołożyć ${n(l)} z prawej`, 'Nic, jest dobrze'], po: `Tak jest! Teraz waga stoi równo i iks to ${n(x)}.`, sPo: s(x, 0, x) },
      umie: 'Co robimy po jednej stronie, robimy i po drugiej.',
    };
  },
};
export const ZLEKCJA = Object.keys(LEKCJE);

export const START = ['Dzisiaj ja tłumaczę! Temat:', 'Zapraszam do stołu! Temat:', 'Siadamy do stołu! Temat:'];
export const ROZUMIESZ = 'Pokazać jeszcze raz czy próbujemy razem?';
export const TERAZ_TY = ['Teraz twoja kolej.', 'Spróbuj bez mojej pomocy.', 'Dajesz!'];
export const DOBRZE = ['Tak!', 'Dokładnie tak!', 'Zgadza się!', 'Hihihi, jest!'];
export const PRAWIE = ['Jeszcze nie to.', 'Hmm, sprawdźmy na stole.', 'Blisko, popatrzmy jeszcze raz.'];
export const UCZ_MNIE = ['A teraz zamiana: ty uczysz mnie!', 'Zamiana miejsc! Teraz ty tłumaczysz mi.'];
export const POPRAWIONE = ['Dziękuję, teraz i ja to rozumiem!', 'Dobrze, że mi to pokazujesz!', 'O, dzięki tobie już się nie pomylę!'];
export const NIE_SZKODZI = 'To pokażę to na innych liczbach.';
export const NAKONIEC = ['Koniec lekcji. Do zobaczenia!', 'Sprzątam ze stołu. To była dobra lekcja!'];
