// „Zrób grę”: dziecko opowiada zwykłymi słowami, a Pandziczek składa z tego program z klocków, w który od razu można zagrać. Tak wygląda programowanie razem z AI:
// opisujesz, sprawdzasz, poprawiasz. Tu nie pisze żaden model: program powstaje z zamkniętej listy (tresci/gry.js), a czego dziecko nie powiedziało, to Pandziczek mówi wprost, że zgaduje.
// Słów dziecka nic nie zapisuje. Zostaje sam przepis na grę, dopóki aplikacja jest otwarta.
import { liczbyW, odmowa, odmien, slownie, uprosc } from './tekst.js';
import { BLEDY, BOHATER, GOSPODARZ, MIEJSCE, MYSLI, POMYSLY, RZECZ, Z_BLEDEM } from '../tresci/gry.js';
import { JAK_GRAC, klocki, lista, oGrze } from './przepis.js';
import { zamiastGry } from './droga.js';
export { klocki, oGrze };

const s = (t) => new Set(t.split(' ')), w = (t) => new RegExp('^(?:' + t + ')$'), wielka = (t) => t[0].toLocaleUpperCase('pl') + t.slice(1), ogr = (x, a, b) => Math.min(b, Math.max(a, x));
const LAPIE = w('zlap\\w*|lap\\w*|wylap\\w*|zbier\\w*|uzbier\\w*|zebra\\w*|zje|zjada\\w*|zjesc|je|jedz|jesc|goni\\w*|dogania\\w*|zdobyw\\w*|zdoby\\w*|szuka\\w*|znajd\\w*|chwyta\\w*|polyka\\w*|pozera\\w*|lowi\\w*|bierz\\w*|dostaje');
const OMIJA = w('omij\\w*|omin\\w*|unik\\w*|uciek\\w*|uwaz\\w*|wymij\\w*|boi|przeskak\\w*|przeskocz\\w*|przeszkadza\\w*|przed|przez');
const STUKA = w('stuka\\w*|puka\\w*|klika\\w*|klikn\\w*|dotyk\\w*|dotkn\\w*|trafi\\w*|przebij\\w*|przekluw\\w*');
const RUCH = [['skacze', w('skacz\\w*|skok\\w*|skak\\w*|podskak\\w*|przeskak\\w*|przeskocz\\w*|biegn\\w*|biega\\w*|biec')], ['leci', w('leci|leciec|lata|latac|fruw\\w*|plyw\\w*|plyn\\w*|szybuj\\w*|nurkuj\\w*')], ['jedzie', w('jedzie|jechac|jezdzi\\w*|sciga\\w*|wyscig|wyscigi')], ['stuka', STUKA]], SPADA = w('spada\\w*|leca|sypi\\w*|zrzuca\\w*');
const PRZEMOC = w('strzel\\w*|zastrzel\\w*|zabij\\w*|zabic|walcz\\w*|walka|walke|walki|bije|bija|bic|niszcz\\w*|zniszcz\\w*|rozwal\\w*|wybuch\\w*|bomb\\w*|pistolet\\w*|karabin\\w*|miecz\\w*|czolg\\w*|atak\\w*');
const SZYBCIEJ = w('szybciej|szybsz\\w*|przyspiesz\\w*|predzej'), WOLNIEJ = w('wolniej|wolniejsz\\w*|zwolnij|zwolnic|powolniej'), TRUDNIEJ = w('trudniej|trudniejsz\\w*'), LATWIEJ = w('latwiej|latwiejsz\\w*'), SERCA = w('serc|serca|serce|serduszek|serduszka|zyc|zycia|zycie|szans\\w*'), PUNKTY = w('punkt\\w*');
/** Każde słowo zdania jest stąd albo z listy bohaterów, rzeczy i miejsc: to na pewno rozmowa o grze, a nie o dziecku. „Mnie”, „mama” ani „pan” tu nie ma. */
const LUZ = s('a i oraz ale no to tak zeby aby byla bylo byl bedzie beda jest sa niech gra gre gry grze gierke gierka gierki w ktorej ktorym ktory ktora ktore gdzie taka taki takie jedna jeden po na pod nad przez od do z ze jak kiedy gdy trzeba ma maja moze mozna sie bo potem sobie duzo malo troche bardzo wszystkie wszystko razem lewo prawo gory gore gora dol dolu bok ziemie ziemi nieba niebo niebie ekranu ekranie palcem pandziczku prosze hej ej czesc teraz jeszcze raz chce chcemy chcialbym chcialabym zrob zrobmy zrobimy zrobic wymysl wymyslmy zbuduj zbudujmy stworz stworzmy dodaj dodac daj dac zmien zmienic zmienmy zmieniamy zamien ustaw zamiast inny inna inne innego inna innym nowy nowa nowe nowego bohater bohatera bohaterem miejsce tlo przeszkody przeszkod przeszkoda przeszkode wiecej mniej mniejsza bez szybko wolno powoli za trudne trudna trudno latwe latwa latwo zbyt cos nie usun wywal wyrzuc zabierz wygrana wygrac wygrywa wygranej predkosc klocek klocka program programu blad bledy bledu znajdz szukamy szukaj zagraj zagrajmy gramy graj start zaczynamy zaczynaj odpalaj odpal wlacz dalej gotowe koniec wystarczy stop dosc konczymy juz okej ok dobra dobrze super fajna fajny fajne fajnie wesola wesoly wesole smieszna smieszny duze duzy duza male maly mala prawdziwa prawdziwy swoja wlasna moja vibe coding programowac programowanie przegralem przegralam wygralem wygralam cofnij nowa nowo nowym nudna nudne ty sam sama cokolwiek obojetnie');
/** Te słowa pasują i do gry, i do zmartwienia: „ucieknę w nocy”, „biegamy przed samochodami”, „nie chcę jeść”. Zdanie z nimi zawsze przechodzi zwykłą drogą, przez Czujkę. */
const RYZYKO = w('uciek\\w*|zyc|zycia|zycie|boi|bij\\w*|bic|dotyk\\w*|dotkn\\w*|dostaje|je|jesc|jedz|zje\\w*|przed|\\w*([aei]my|[iy]my|[aeiy]m|l[ae]m)');
const RYZYKO_RZECZY = w('policj\\w*|policyjn\\w*|straz|strazak\\w*|ogien|ognia|ogniem|plomien\\w*|pozar\\w*');
const slowo = (x) => LUZ.has(x) || /^\d+$/.test(x) || (!RYZYKO.test(x) && ([LAPIE, OMIJA, STUKA, SPADA, SZYBCIEJ, WOLNIEJ, TRUDNIEJ, LATWIEJ, SERCA, PUNKTY].some((r) => r.test(x)) || RUCH.some(([, r]) => r.test(x)))) || (!RYZYKO_RZECZY.test(x) && (!!szukaj(BOHATER, x) || !!szukaj(RZECZ, x) || !!szukaj(MIEJSCE, x))) || liczbyW([x]).length > 0;
/** „Pięć żyć” i „daj więcej żyć” są o grze, ale „nie chcę żyć” nigdy. */
const zycia = (tok, i) => /^(zyc|zycia)$/.test(tok[i]) && !tok.includes('nie') && (liczbyW([tok[i - 1] || '']).length > 0 || (tok[i - 1] === 'wiecej' && !tok.some((x) => /^(chc|chcial)/.test(x))));
const szukaj = (l, x) => Object.values(l).find((o) => o.w.test(x))?.id;
/** „Goni kota”: bohater w roli rzeczy do łapania. */
const JAKO_RZECZ = { kot: 'koty', pies: 'psy', wilk: 'wilki', smok: 'smoki', robot: 'roboty', rekin: 'rekiny', pszczola: 'pszczoly', myszka: 'myszki', rybka: 'rybki', duszek: 'duchy', auto: 'auta' };

const O_GRE = /\b(zrob|zrobic|robic|robimy|zrobmy|zrobimy|zrobisz|stworz\w*|tworzyc|zbuduj\w*|zbudowac|budowac|wymysl|wymyslmy|wymyslic|zaprogramuj\w*|zaprogramowac|programowac|zaprojektuj\w*|napisz|napisac|napiszmy)\b(?: \w+){0,3} (gre|gry|gra|gierke|gierki)\b/, O_PROGRAM = /\b(chce|chcemy|chcialbym|chcialabym|mozemy|naucz\w*|pouczmy|pouczymy|poucz|pokaz|uczyc|sprobujmy|zagrajmy|pobawmy)\b.*\b(programowa\w*|kodowa\w*|programista|programistka|vibe cod\w*|wajb kod\w*|[wv]a[ij]b kod\w*)\b|^(vibe cod\w*|wajb kod\w*|programowanie|kodowanie)$/;
const NIE_O_GRE = /\b(pamiec|planszow\w*|lubie|lubi|zrobil\w*|umiem|wczoraj|w szkole|nie (chce|umiem|lubie)|kto|kiedy)\b|^(a |ale )?(jak|czy|gdzie|od ilu lat|ile lat)\b.*\b(nauczyc|uczyc|nauka|naucze)\b/;
export const chceGre = (u) => (O_GRE.test(u) || O_PROGRAM.test(u)) && !NIE_O_GRE.test(u);
/** Czy zdanie jest tylko o grze: wtedy Czujka, która słucha, czy dziecku nic nie jest, nie ma czego w nim szukać. Reguły strażnika działają zawsze. */
export const samaGra = (m, u, tok) => (m.czeka?.typ === 'gra' || chceGre(u)) && tok.length <= 40 && tok.every((x, i) => slowo(x) || zycia(tok, i)) && tok.some((x) => O_CO.test(x) || !!szukaj(BOHATER, x) || !!szukaj(RZECZ, x));
/** W zdaniu o grze musi być coś z gry, a nie same zwykłe słowa. */
const O_CO = w('gra|gre|gry|grze|gierk\\w*|gramy|graj|zagraj|zagrajmy|start|stop|koniec|konczymy|wystarczy|raz|gotowe|tak|dalej|bohater\\w*|miejsce|tlo|przeszk\\w*|punkt\\w*|serduszk\\w*|serduszek|predkosc|klocek|klocka|program\\w*|blad|bledy|bledu|szybciej|wolniej|zwolnij|przyspiesz|trudniej|latwiej|zmien|zmienmy|zmieniamy|latw\\w*|trudn\\w*|przegral\\w*|wygral\\w*|cofnij|wymysl|zyc|zycia|\\d+');

// ------------------------------------------------------------------ czytanie opisu

/** Co dziecko powiedziało o grze. Czego nie powiedziało, tego tu nie ma. */
export function czytajOpis(tok) {
  const r = { dobre: [], zle: [] }; let tryb = 'kto', nie = -9; const dodaj = (gdzie, id) => { const inny = gdzie === 'dobre' ? 'zle' : 'dobre'; if (!r[gdzie].includes(id) && !r[inny].includes(id) && r[gdzie].length < 2) r[gdzie].push(id); };
  for (const [i, x] of tok.entries()) {
    const przed = tok[i - 1], lapie = LAPIE.test(x) || STUKA.test(x); if (x === 'nie') { nie = i; tryb = 'zle'; continue; } if (x === 'statek' && /^kosmiczn/.test(tok[i + 1] || '')) { r.kto ||= 'rakieta'; r.tlo ||= 'kosmos'; continue; } if (PRZEMOC.test(x)) { r.przemoc = true; tryb = 'zle'; continue; }
    if (SPADA.test(x)) r.rodzaj ||= 'lapie'; else { const ru = RUCH.find(([, q]) => q.test(x)); if (ru && !(ru[0] === 'stuka' && i - nie <= 3)) r.rodzaj ||= ru[0]; } if (SPADA.test(x)) continue;
    if (OMIJA.test(x)) { tryb = 'zle'; continue; } if (lapie) { tryb = i - nie <= 3 ? 'zle' : 'dobre'; continue; }
    if (/^(szybk[oai]|szybkie)$/.test(x)) { r.tempo = 3; continue; } if (/^(wolno|wolna|powoli|spokojna)$/.test(x)) { r.tempo = 1; continue; }
    if (/^(w|we|z|ze|o|na|pod|po|przez|do|nad|tlo|miejsce)$/.test(przed) && !r.tlo) { const g = szukaj(MIEJSCE, x); if (g && !(przed === 'przez' && szukaj(RZECZ, x))) { r.tlo = g; continue; } }
    const k = szukaj(BOHATER, x), z = szukaj(RZECZ, x); if (SERCA.test(x) && tryb !== 'dobre') continue;
    if (tryb === 'kto') { if (k && !r.kto) r.kto = k; else if (z || JAKO_RZECZ[k]) dodaj(RZECZ[z || JAKO_RZECZ[k]].zla ? 'zle' : 'dobre', z || JAKO_RZECZ[k]); } else if (z) dodaj(tryb, z); else if (k && !r.kto) r.kto = k; else if (JAKO_RZECZ[k]) dodaj(tryb, JAKO_RZECZ[k]);
  }
  for (const l of liczbyW(tok)) { const po = tok[l.do] || ''; if (/^(minut|sekund|razy|raz)/.test(po) || l.wart < 2) continue; if (SERCA.test(po) && !r.dobre.includes('serduszka')) r.serca = ogr(Math.round(l.wart), 1, 5); else r.cel = ogr(Math.round(l.wart), 1, 30); }
  return r;
}
const cosWie = (r) => r.kto || r.dobre.length || r.zle.length || r.tlo || r.rodzaj === 'jedzie';

/** Z opisu robi pełny przepis. Druga wartość: co trzeba było zgadnąć, do powiedzenia na głos. */
export function dopelnij(r, cel = 5) {
  const zgaduje = [], domysl = !r.kto && !r.dobre.length && !r.zle.length && (r.rodzaj === 'jedzie' ? 'wyscigowka' : r.tlo && GOSPODARZ[r.tlo]), kto = r.kto || domysl || 'panda', b = BOHATER[kto], dobre = [...r.dobre], zle = [...r.zle]; let rodzaj = r.rodzaj || b.ruch;
  if (rodzaj === 'stuka' && !dobre.length) rodzaj = 'lapie';                              // nie da się wygrać samym niedotykaniem
  if (domysl) zgaduje.push(`Nie było mowy, kto ma być bohaterem, więc zgaduję: ${b.n}.`); else if (!r.kto && rodzaj !== 'stuka') zgaduje.push('Nie wiem, kto ma być bohaterem, więc na razie gram ja.');
  const nic = !dobre.length && !zle.length, co = !dobre.length && !nic ? 'ominąć' : dobre.length > 1 ? 'zdobyć' : rodzaj === 'lapie' ? 'złapać' : rodzaj === 'stuka' ? 'dotknąć' : 'zebrać'; if (nic) dobre.push(b.lubi);
  const l = dobre.length ? dobre : zle, czego = l.length === 1 ? RZECZ[l[0]].wiele : 'punktów';
  if (nic) zgaduje.push(r.cel ? `Nie było mowy, co trzeba ${co}, więc zgaduję: ${RZECZ[b.lubi].kilka}.` : `Nie było mowy, co i ile trzeba ${co}, więc zgaduję: ${slownie(cel, RZECZ[b.lubi].r)} ${czego}.`); else if (!r.cel) zgaduje.push(`Nie było mowy, ile ${czego} trzeba ${co}, więc zgaduję: ${slownie(cel)}.`);
  return [{ rodzaj, kto, dobre, zle, tlo: r.tlo || b.gdzie, cel: r.cel || cel, serca: r.serca || 3, tempo: r.tempo || 2, ile: 1 }, zgaduje];
}

// ------------------------------------------------------------------ zmiany zwykłymi słowami

const naStart = (n) => `Na start masz ${slownie(n, 'n')} ${odmien(n, ['serduszko', 'serduszka', 'serduszek'])}.`;
const punkty = (n) => `${slownie(n)} ${n === 1 ? 'punkt' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'punkty' : 'punktów'}`;
const doWygranej = (n) => `Żeby wygrać, trzeba teraz zdobyć ${punkty(n)}.`;
/** „Szybciej”, „dodaj pioruny”, „zamiast kota niech będzie pies”, „do dziesięciu punktów”. Zwraca nowy przepis, zmienione klocki i zdania, albo null. los: do „inny bohater” i „inne miejsce”. */
export function zmienGre(p0, tok, u, los = Math.random) {
  const p = { ...p0, dobre: [...p0.dobre], zle: [...p0.zle] }, klocek = new Set(), mowi = [], z = (id, t) => { klocek.add(id); if (t && !mowi.includes(t)) mowi.push(t); }, jest = (r) => tok.some((x) => r.test(x)), inny = (l, teraz) => { const k = Object.keys(l).filter((x) => x !== teraz); return k[Math.floor(los() * k.length)]; };
  const tempo = (o) => { const n = ogr(p.tempo + o, 1, 5); if (n === p.tempo) return z('leci', o > 0 ? 'Szybciej już się nie da, bo nikt by nie zdążył!' : 'Wolniej już się nie da, bo wszystko by zasnęło!'); p.tempo = n; z('leci', `Prędkość wynosi teraz ${slownie(n)}.`); };
  const gesciej = (o) => { if (!p.zle.length) { if (o < 0) return z('leci', 'Tu nie ma żadnych przeszkód.'); p.zle = [['kamienie', 'kaluze', 'cebule'].find((x) => !p.dobre.includes(x))]; return z('zle', `Doszły przeszkody: ${lista(p.zle)}.`); } const n = ogr(p.ile + o, 1, 3); if (n === p.ile) return z('leci', o > 0 ? 'Więcej przeszkód już się nie zmieści!' : 'Mniej przeszkód się nie da. Można za to usunąć je wszystkie.'); p.ile = n; z('leci', o > 0 ? 'Przeszkód jest teraz więcej.' : 'Przeszkód jest teraz mniej.'); };
  const wynik = () => (mowi.length ? { p, klocek: [...klocek], mowi: mowi.slice(0, 2) } : null);
  const zamiast = tok.findIndex((x, i) => x === 'zamiast' || (/^(zamien|zmien)$/.test(x) && tok[i + 2] === 'na')), stare = zamiast >= 0 ? tok[zamiast + 1] : null, t0 = tok.filter((_, i) => zamiast < 0 || (i !== zamiast && i !== zamiast + 1)), bohaterem = !t0.some((x) => LAPIE.test(x) || OMIJA.test(x)) && t0.some((x) => szukaj(BOHATER, x) && szukaj(BOHATER, x) !== p0.kto), t = bohaterem ? t0.filter((x) => szukaj(BOHATER, x) !== p0.kto) : t0, przeszkod = /\bprzeszk\w*/.test(u);
  if (jest(SZYBCIEJ) || /\bza wolno\b|\bzbyt wolno\b/.test(u)) tempo(1); else if (jest(WOLNIEJ) || /\b(za|zbyt) szybk\w*/.test(u)) tempo(-1);
  if (jest(TRUDNIEJ) || /\b(za|zbyt) latw\w*/.test(u)) { tempo(1); if (p.zle.length) gesciej(1); } else if (jest(LATWIEJ) || /\b(za|zbyt) trudn\w*/.test(u)) { if (p.tempo > 1) tempo(-1); if (p.zle.length && p.ile > 1) gesciej(-1); if (p.zle.length && p.serca < 5) { p.serca++; z('start', naStart(p.serca)); } if (!mowi.length) z('leci', 'Łatwiej już się nie da!'); }
  const bezPrzeszkod = /\bbez (?:\w+ )?przeszk\w*|\b(usun|wywal|wyrzuc|zabierz)\b(?: \w+)? przeszk\w*/.test(u); if (bezPrzeszkod) { if (!p.dobre.length) p.dobre = [BOHATER[p.kto].lubi]; p.zle = []; z('leci', 'Nie ma już żadnych przeszkód.'); } else if (przeszkod && /\b(wiecej|dodaj|dodac|daj|jeszcze)\b/.test(u)) gesciej(1); else if (przeszkod && /\bmniej\b/.test(u)) gesciej(-1);
  if (/\b(inn\w+|now\w+|zmien\w*) (bohater\w*)/.test(u)) { p.kto = inny(BOHATER, p.kto); z('ruch', `Teraz bohaterem jest ${BOHATER[p.kto].n}.`); } if (/\b(inn\w+|now\w+|zmien\w*) (miejsce|tlo)$/.test(u)) { p.tlo = inny(MIEJSCE, p.tlo); z('start', `Nowe miejsce: ${MIEJSCE[p.tlo].n}.`); }
  const liczby = liczbyW(t);
  for (const l of liczby) {
    const po = t[l.do] || '', n = Math.round(l.wart); if (/^(minut|sekund|razy|raz)/.test(po) || (t.length > 1 && /^jed(na|en|no)$/.test(t[l.od]) && !SERCA.test(po) && !PUNKTY.test(po))) continue;
    if (/\bpredkosc\w*/.test(u)) { p.tempo = ogr(n, 1, 5); z('leci', n > 5 ? 'Najwięcej umiem pięć, więc prędkość wynosi pięć.' : `Prędkość wynosi teraz ${slownie(p.tempo)}.`); }
    else if (SERCA.test(po)) {
      // „Dodaj dwa serca” zwiększa liczbę na starcie, a „ustaw dwa serca” ją zastępuje.
      let przed = l.od - 1;
      while (przed >= 0 && /^(mi|nam|prosze|proszę)$/.test(t[przed])) przed--;
      const dodaj = /^(dodaj|dodac|jeszcze|wiecej)$/.test(t[przed]);
      const razem = dodaj ? p.serca + n : n;
      p.serca = ogr(razem, 1, 5);
      z('start', razem > 5 ? 'Najwięcej mieści się pięć serduszek, więc jest pięć.' : naStart(p.serca));
    } else if (PUNKTY.test(po) || (!po && t.length <= 5) || /^(do|az)$/.test(t[l.od - 1]) || szukaj(RZECZ, po)) { p.cel = ogr(n, 1, 30); z('petla', n > 30 ? 'Trzydzieści punktów to najwięcej, żeby gra miała koniec.' : doWygranej(p.cel)); }
  }
  if (/\b(wiecej|daj|dodaj|jeszcze)\b.*\b(serc|serce|serduszek|serduszka|zyc|zycie)\b/.test(u) && !liczby.some((l) => l.wart > 1 || SERCA.test(t[l.do]))) { if (p.serca < 5) { p.serca++; z('start', naStart(p.serca)); } else z('start', 'Więcej serduszek już się nie zmieści!'); return wynik(); }
  if (/\b(wiecej|mniej)\b(?: \w+)? punkt\w*/.test(u)) { p.cel = ogr(/\bwiecej/.test(u) ? p.cel + 5 : p.cel - 3, 2, 30); z('petla', doWygranej(p.cel)); return wynik(); }
  if (!bezPrzeszkod && /\b(usun|wywal|wyrzuc|zabierz|bez)\b/.test(u)) { const c = t.map((x) => szukaj(RZECZ, x)).find(Boolean); if (!c || !(p.zle.includes(c) || p.dobre.includes(c))) return wynik(); p.zle = p.zle.filter((x) => x !== c); p.dobre = p.dobre.filter((x) => x !== c); if (!p.dobre.length && !p.zle.length) p.dobre = [BOHATER[p.kto].lubi === c ? 'gwiazdki' : BOHATER[p.kto].lubi]; z(p.zle.length === p0.zle.length ? 'dobre' : 'zle', `Zrobione! Nie ma już takich rzeczy jak ${RZECZ[c].kilka}.`); return wynik(); }
  const r = czytajOpis(t.filter((x) => !/^(przeszk\w*|serc\w*|serdusz\w*)$/.test(x) || (/^serdusz/.test(x) && t.some((y) => LAPIE.test(y))))), kiedys = stare && { k: szukaj(BOHATER, stare), r: szukaj(RZECZ, stare) };
  if (r.tlo || (!r.kto && szukaj(MIEJSCE, t.at(-1)))) { p.tlo = r.tlo || szukaj(MIEJSCE, t.at(-1)); z('start', `Nowe miejsce: ${MIEJSCE[p.tlo].n}.`); }
  if (kiedys?.r && (p.zle.includes(kiedys.r) || p.dobre.includes(kiedys.r))) { const gdzie = p.zle.includes(kiedys.r) ? 'zle' : 'dobre', nowa = [...r.dobre, ...r.zle][0] || JAKO_RZECZ[r.kto]; if (nowa && !p.dobre.includes(nowa) && !p.zle.includes(nowa)) { p[gdzie] = p[gdzie].map((x) => (x === kiedys.r ? nowa : x)); z(gdzie, gdzie === 'zle' ? `Od teraz trzeba omijać: ${lista(p.zle)}.` : `Teraz zbieramy: ${lista(p.dobre)}.`); } }
  else {
    if (r.kto && r.kto !== p.kto) { p.kto = r.kto; z('ruch', p.kto === 'panda' ? 'Teraz gram ja!' : `Teraz bohaterem jest ${BOHATER[p.kto].n}.`); } const wolne = (l, drugie) => l.filter((x) => !drugie.includes(x) || (r.dobre.length && r.zle.length));
    const nd = r.dobre.length && wolne(r.dobre, []), nz = r.zle.length && wolne(r.zle, []); if (nd) { p.zle = p.zle.filter((x) => !nd.includes(x)); p.dobre = nd; z('dobre', `Teraz zbieramy: ${lista(nd)}.`); } if (nz) { const dodac = /\b(dodaj|dodac|jeszcze)\b/.test(u); p.zle = [...new Set([...(dodac ? p.zle : []), ...nz])].slice(-2); p.dobre = p.dobre.filter((x) => !p.zle.includes(x)); if (!p.dobre.length && p0.dobre.length) p.dobre = [BOHATER[p.kto].lubi].filter((x) => !p.zle.includes(x)); z('zle', `Od teraz trzeba omijać: ${lista(p.zle)}.`); }
  }
  if (r.rodzaj && r.rodzaj !== p.rodzaj && !(r.rodzaj === 'stuka' && !p.dobre.length)) { p.rodzaj = r.rodzaj; z('ruch', p.rodzaj === 'stuka' ? 'Teraz gra się samym dotykaniem.' : `Teraz ${BOHATER[p.kto].n} ${{ lapie: 'łapie to, co spada', skacze: 'biega i skacze', leci: p.tlo === 'woda' ? 'pływa' : 'lata', jedzie: 'jeździ' }[p.rodzaj]}.`); }
  return wynik();
}

// ------------------------------------------------------------------ rozmowa

const ZAGRAJ = { n: 'Zagraj ▶️', a: 'graj' }, ZMIEN = { n: 'Zmień coś ✏️', a: 'zmien' }, DOSC = { n: 'Wystarczy ✋', a: 'dosc' }, INNY_BLAD = { n: 'Inny błąd 🐞', a: 'blad' }, PODPOWIEDZ = { n: 'Podpowiedź 💡', a: 'pod' }, stan = (m) => (m.gra ||= { grane: 0, mysl: 0, p: null });
const powiedz = (n) => ({ n, a: 'powiedz' }), program = (p, wl = {}) => ({ typ: 'program', id: klocki(p).map((k) => k.t).join('|'), klocki: klocki(p), opis: 'Program gry', ...wl });
const mow = (m, t, wl) => m.mow(t, { zrodlo: 'gra', nastroj: 'radosc', gest: 'kiwnij', zadanie: true, ...wl });

const Z_USTERKA = /\bz (?:jednym |jakims |ukrytym )?(?:bledem|bledami|pomylka)\b/;
/** Początek: pytanie, co ma być w grze, i gotowe pomysły dla kogoś, kto jeszcze nie wie. */
export function zrobGre(m, tok = null) {
  if (m.wiek < 7) return zamiastGry(m);
  if (tok && Z_USTERKA.test(tok.join(' '))) return zBledem(m); const g = stan(m), r = tok && czytajOpis(tok); if (r && (cosWie(r) || r.przemoc)) return zOpisu(m, r); const pierwszy = !g.byl; g.byl = true;
  const pomysly = [0, 1, 2].slice(0, pierwszy ? 3 : 2).map(() => powiedz(m.zWorka('gra-pomysly', POMYSLY)));
  return mow(m, pierwszy ? 'Zróbmy prawdziwą grę! Ty mówisz, co ma w niej być, a ja składam program. Kto gra, co łapie i co omija?' : m.zWorka('gra-start', ['Nowa gra! Kto w niej gra, co łapie i co omija?', 'Opowiedz mi swoją grę. Kto jest bohaterem i co robi?']), { gest: 'przechyl', czeka: { typ: 'gra', krok: 'opis', wybor: [...pomysly, ...(pierwszy ? [] : [{ n: 'Znajdź błąd 🐞', a: 'blad' }])] } });
}
function zOpisu(m, r) {
  if (r.przemoc) return mow(m, 'W moich grach nikt nikogo nie rani. Można za to łapać, omijać, skakać i latać. Kto gra i co robi?', { nastroj: 'pogoda', gest: 'przechyl', czeka: { typ: 'gra', krok: 'opis', wybor: [0, 1, 2].map(() => powiedz(m.zWorka('gra-pomysly', POMYSLY))) } });
  const g = stan(m), [p, zgaduje] = dopelnij(r, m.zWorka('gra-cel', [5, 8, 6, 10])); p.nr = `${+m.teraz()}-${(g.ile = (g.ile || 0) + 1)}`; g.p = p; g.blad = null; g.grane0 = 0; return gotowa(m, `${m.zWorka('gra-mam', ['Gotowe!', 'Mam to!', 'Program gotowy!'])} ${oGrze(p)} ${zgaduje.slice(0, 2).join(' ')}`.trim(), { gest: 'brawo' });
}
const gotowa = (m, t, wl = {}, nowe = []) => { const p = stan(m).p; return mow(m, t, { ekran: program(p, { nowe }), czeka: { typ: 'gra', krok: 'gotowa', wybor: [ZAGRAJ, ZMIEN] }, ...wl }); };

function graj(m) { const g = stan(m), p = g.p; if (!p) return zrobGre(m); g.grane++; g.grane0 = (g.grane0 || 0) + 1; return mow(m, JAK_GRAC[p.rodzaj], { gest: null, ekran: { typ: 'gra', p, opis: 'Gra' }, czeka: { typ: 'gra', krok: 'gra' } }); }

/** Trzy podpowiedzi, co można zmienić. Każda to zwykłe zdanie, które dziecko może też powiedzieć. */
function pomyslyZmian(m) {
  const p = stan(m).p, l = [...(p.tempo < 5 ? ['Szybciej ⏩'] : []), ...(p.tempo > 1 ? ['Wolniej 🐌'] : []), p.zle.length ? 'Więcej przeszkód 🚧' : 'Dodaj przeszkody 🚧', 'Inny bohater 🎭', 'Inne miejsce 🏝️', ...(p.rodzaj !== 'skacze' ? ['Niech skacze 🐸'] : []), ...(p.cel < 20 ? ['Do dwudziestu punktów 🎯'] : [])]; return m.mieszaj(l).slice(0, 3).map(powiedz);
}
const zmiana = (m, t) => mow(m, t || m.zWorka('gra-zmiana', ['Co zmieniamy? Powiedz to zwykłymi słowami albo dotknij klocka.', 'Co ma być inaczej? Powiedz albo dotknij klocka.']), { gest: 'przechyl', ekran: program(stan(m).p), czeka: { typ: 'gra', krok: 'zmiana', wybor: pomyslyZmian(m) } });
function zmienione(m, z) { const g = stan(m); g.przed = g.p; g.p = z.p; return gotowa(m, `${z.mowi.join(' ')} ${m.zWorka('gra-sprawdz', ['Zagraj i zobacz, czy jest lepiej.', 'Teraz trzeba to wypróbować.', 'Sprawdź, jak działa.'])}`, {}, z.klocek); }

/** Dotknięty klocek mówi, do czego służy, i pyta, co w nim zmienić. */
function oKlocku(m, id) {
  const p = stan(m).p, trzy = (l, nie, f) => m.mieszaj(Object.values(l).filter((x) => !nie.includes(x.id) && (!f || f(x)))).slice(0, 3);
  const [t, wybor] = { start: ['Od tego klocka gra się zaczyna. Gdzie ma się dziać?', () => trzy(MIEJSCE, [p.tlo]).map((x) => wielka(x.n) + ' ' + ZNAK_MIEJSCA[x.id])], ruch: ['Ten klocek słucha twojego palca. Kto ma się ruszać?', () => trzy(BOHATER, [p.kto, 'panda']).map((x) => wielka(x.n) + ' ' + x.znak)],
    petla: ['To jest pętla. Powtarza wszystko w środku, aż będzie dość punktów. Ile ma ich być?', () => [3, 5, 10, 15, 20].filter((n) => n !== p.cel).slice(0, 3).map((n) => wielka(slownie(n)) + ' 🎯')], leci: ['Tutaj jest prędkość. Jaka ma być?', () => [...(p.tempo > 1 ? ['Wolniej 🐌'] : []), ...(p.tempo < 5 ? ['Szybciej ⏩'] : []), p.zle.length ? 'Mniej przeszkód 🚧' : 'Dodaj przeszkody 🚧']],
    dobre: ['To jest warunek. Program sprawdza: jeżeli się uda, dodaje punkt. Za co mają być punkty?', () => trzy(RZECZ, [...p.dobre, ...p.zle], (x) => !x.zla).map((x) => 'Zbieramy ' + x.kilka + ' ' + x.znak)], zle: ['To też jest warunek: jeżeli dojdzie do zderzenia, znika serduszko. Co ma przeszkadzać?', () => trzy(RZECZ, [...p.dobre, ...p.zle], (x) => x.zla).map((x) => 'Omijamy ' + x.kilka + ' ' + x.znak)] }[id] || []; if (!t) return zmiana(m);
  return mow(m, t, { gest: 'pokaz', ekran: program(p, { nowe: [id] }), czeka: { typ: 'gra', krok: 'zmiana', wybor: wybor().map(powiedz) } });
}
const ZNAK_MIEJSCA = { laka: '🌻', las: '🌲', kosmos: '🪐', woda: '🐠', miasto: '🏙️', zima: '⛄', plaza: '🏖️', noc: '🌙', pustynia: '🌵' };

/** Po grze: co się stało i co można z tym zrobić. Nigdy „jeszcze raz, bo…”. */
const DO_WYSLANIA = 'Tę grę można wysłać rodzinie. Poproś o to kogoś dorosłego!';
/** Własna, wypróbowana gra: raz na całą zabawę Pandziczek mówi, że można ją komuś wysłać. Wysyła dorosły, po PIN-ie. */
const oWysylaniu = (g) => { if (!g.p?.nr || !g.grane0 || g.wyslac) return ''; g.wyslac = 1; return ' ' + DO_WYSLANIA; };
function poGrze(m, wynik, pkt, sek) {
  const g = stan(m), p = g.p; if (!p) return zrobGre(m); if (p.blad) return szukajBledu(m); if (m.ostatniaMinuta) return m.mow(wynik === 'wygrana' ? 'Wygrana! Super gra na koniec dnia.' : 'Fajna gra! Na dziś już wystarczy.', { zrodlo: 'gra', nastroj: 'duma', gest: 'kiwnij' });
  const mysl = wynik === 'wygrana' && g.mysl < MYSLI.length && g.grane % 2 === 1 ? ' ' + MYSLI[g.mysl++] : '', przerwa = g.grane % 5 === 0;
  const t = wynik === 'wygrana' ? `${m.pochwala()} Wynik: ${punkty(pkt)}${sek >= 2 && sek < 100 ? `, czas: ${slownie(sek, 'k')} ${odmien(sek, ['sekunda', 'sekundy', 'sekund'])}` : ''}.` : wynik === 'przegrana' ? m.zWorka('gra-po', ['Serduszka się skończyły. Jeśli gra jest za trudna, można ją zmienić: na przykład zwolnić.', 'Koniec serduszek! Program można poprawić, żeby gra była w sam raz.']) : wynik === 'czas' ? 'Czas minął! Może w tej grze przyda się mniej punktów do wygranej?' : 'Gra zatrzymana. Można coś w niej zmienić.';
  return mow(m, t + (przerwa ? ' Zagrane już kilka razy, więc oczom przyda się przerwa.' : mysl || (wynik === 'wygrana' ? oWysylaniu(g) : '')), { nastroj: wynik === 'wygrana' ? 'duma' : 'pogoda', gest: wynik === 'wygrana' ? 'brawo' : 'kiwnij', dobrze: wynik === 'wygrana' || undefined, ekran: program(p), czeka: { typ: 'gra', krok: 'po', wybor: przerwa ? [DOSC, ZMIEN, { ...ZAGRAJ, n: 'Jeszcze raz ▶️' }] : wynik === 'przegrana' ? [powiedz('Łatwiej 🐢'), ZMIEN, DOSC] : [ZMIEN, { ...ZAGRAJ, n: 'Jeszcze raz ▶️' }, DOSC] } });
}

// ------------------------------------------------------------------ znajdź błąd

function zBledem(m) {
  const g = stan(m), [kto, d, z, rodzaj] = m.zWorka('gra-z-bledem', Z_BLEDEM), blad = m.zWorka('gra-bledy', Object.keys(BLEDY)); g.proby = 0; g.p = { rodzaj, kto, dobre: [d], zle: [z], tlo: BOHATER[kto].gdzie, cel: 5, serca: 3, tempo: 2, ile: 1, blad };
  return mow(m, `Mam grę z jednym błędem! ${oGrze(g.p)} Ale coś działa w niej źle. Zagraj i zobacz co.`, { nastroj: 'zdziwienie', gest: 'przechyl', czeka: { typ: 'gra', krok: 'gotowa', wybor: [ZAGRAJ, DOSC] } });
}
const szukajBledu = (m, t = '') => { const p = stan(m).p; return mow(m, t || 'A oto program tej gry. W którym klocku siedzi błąd? Dotknij go!', { gest: 'pokaz', ekran: program(p, { szukaj: 1 }), czeka: { typ: 'gra', krok: 'szukaj', wybor: [PODPOWIEDZ, DOSC] } }); };
function dotknietyBlad(m, id) {
  const g = stan(m), b = BLEDY[g.p.blad]; if (id !== b.linia) { g.proby++; return szukajBledu(m, g.proby > 1 ? `To nie ten klocek. ${b.pod}` : m.zWorka('gra-nie-tu', ['Ten klocek działa dobrze. Szukamy dalej!', 'Tu wszystko się zgadza. Sprawdź inny klocek.'])); }
  m.skonczone({ co: 'temat:s-blad', proby: g.proby }, true); g.p = { ...g.p, blad: null }; const mysl = g.mysl < MYSLI.length ? ' ' + MYSLI[g.mysl++] : '';
  return mow(m, `${m.pochwala()} ${b.ok} Naprawione!${mysl}`, { nastroj: 'duma', gest: 'brawo', dobrze: true, ekran: program(g.p, { nowe: [id] }), czeka: { typ: 'gra', krok: 'po', wybor: m.ostatniaMinuta ? [DOSC] : [ZAGRAJ, INNY_BLAD, DOSC] } });
}

// ------------------------------------------------------------------ wejścia z ekranu i z rozmowy

/** Zabawa z półki i zdarzenia z ekranu: „gra”, „gra:blad”, „gra:klocek:petla”, „gra:koniec:wygrana:5:12”. undefined: to nie nasze. */
export function gra(m, co) {
  if (!/^gra(:|$)/.test(co)) return undefined; const [, a, b, c, d] = co.split(':'), g = stan(m); if (!a || m.wiek < 7) return zrobGre(m); if (a === 'blad') return zBledem(m);
  if (a === 'klocek') return !g.p ? zrobGre(m) : g.p.blad && m.czeka?.krok === 'szukaj' ? dotknietyBlad(m, b) : g.p.blad ? szukajBledu(m) : oKlocku(m, b);
  if (a === 'koniec') return poGrze(m, b, ogr(+c || 0, 0, 30), ogr(+d || 0, 0, 200)); return zrobGre(m);
}
export function prosbaOGre(m, u, tok) { if (!chceGre(u) || tok.length > 40) return null; const i = tok.findIndex((x) => /^(gre|gry|gra|gierke|gierki)$/.test(x)); return zrobGre(m, i >= 0 ? tok.slice(i + 1) : null); }

// Prośba o wysłanie gry. Każde słowo musi być z tej krótkiej listy, więc „wyślij mój adres” ani „pokaż mi kota” tu nie trafią.
const WYSYLA = w('wysl\\w*|wysyla\\w*|przesl\\w*|podesl\\w*|udostepn\\w*'), POKAZUJE = w('poka(?:z|ze|zac|zemy|zmy)'), ZAGRA = w('zagra(?:c|la|l|ja)?|pogra(?:c|la|l|ja)?'), W_GRE = w('gr[aey]|gierk\\w*'), MOJA = w('moj\\w*|nasz\\w*|swoj\\w*|wlasn\\w*');
const KOMU = w('babci\\w*|dziad(?:ek|ka|kowi|kom|ziowi|ziom|kami)|mam(?:a|ie|usi)|tat(?:a|usiowi)|tacie|rodzicom|rodzinie|rodzina|cioci\\w*|wuj(?:ek|kowi|owi)|kuzyn\\w*|brat(?:u|owi)?|siostr(?:a|ze)|kolega|koledze|kolegom|kolegi|kolezan\\w*|przyjaci\\w*|pani|panu|klasie|komus|ktos|innym|wszystkim');
const PRZY_WYSYLANIU = s('a i no to te ta ten ja go czy mozna moge mozemy moze mozesz mogl moglby moglaby chce chcemy chcialbym chcialabym prosze jak da sie bym by zeby niech tez teraz potem jutro do dla w swieta pandziczku hej umiesz ci');
/** Czy całe zdanie jest o wysłaniu gry? Wtedy Czujka nie bierze „czy mogę wysłać komuś moją grę” za kłopot z obcym. */
export function oWysylaniuGry(m, tok) {
  const wToku = m.czeka?.typ === 'gra' || (!m.czeka && m.ostatnie?.odp.zrodlo === 'gra'), jest = (r) => tok.some((x) => r.test(x)); if (!tok.length || tok.length > 12 || m.wiek < 7 || !tok.every((x) => [WYSYLA, POKAZUJE, ZAGRA, W_GRE, MOJA, KOMU].some((r) => r.test(x)) || PRZY_WYSYLANIU.has(x))) return false;
  return jest(WYSYLA) ? wToku || jest(W_GRE) : (jest(POKAZUJE) || jest(ZAGRA)) && jest(KOMU) && (wToku || (jest(W_GRE) && jest(MOJA)));
}
export function prosbaOWyslanie(m, tok) {
  if (!oWysylaniuGry(m, tok)) return null;
  const g = stan(m), p = g.p, po = { ekran: p && program(p), czeka: { typ: 'gra', krok: 'po', wybor: [ZMIEN, { ...ZAGRAJ, n: 'Jeszcze raz ▶️' }, DOSC] } }; if (p?.blad) return szukajBledu(m, 'Najpierw naprawmy tę grę. W którym klocku siedzi błąd?');
  if (!p?.nr) return mow(m, 'Wysłać można grę, którą razem zrobimy. Kto w niej gra, co łapie i co omija?', { gest: 'przechyl', czeka: { typ: 'gra', krok: 'opis', wybor: [0, 1, 2].map(() => powiedz(m.zWorka('gra-pomysly', POMYSLY))) } });
  if (!g.grane0) return gotowa(m, 'Najpierw trzeba ją wypróbować. A potem wyśle ją ktoś dorosły.'); g.wyslac = 1;
  return mow(m, 'Grę wysyła ktoś dorosły. Niech przytrzyma „Dla rodzica”, a potem wybierze „Wyślij grę”.', po);
}

const GRAJ = /^(?:(?:no|to|dobra|ok|okej|tak|teraz|juz|chce) )*(dalej|zagraj|zagrajmy|zagrac|zagramy|gramy|graj|grac|start|zaczynamy|zaczynaj|odpal|odpalaj|wlacz|sprawdzamy|jeszcze raz|gotowe|tak|dawaj)(?: (?:gre|to|teraz|jeszcze raz))*$/, SAMO_ZMIEN = /^(?:(?:no|to|chce|ja|cos) )*(zmien|zmienic|zmieniamy|zmienmy|popraw|poprawiamy|poprawic)(?: (?:cos|to|gre|w grze))*$/;
/** Dziecko mówi coś w trakcie robienia gry. Null: to już o czymś innym. */
export function graWToku(m, c, tekst, tok, dotyk) {
  const g = stan(m), u = tok.join(' '), a = dotyk?.a; if (a === 'graj') return graj(m); if (a === 'zmien') return zmiana(m); if (a === 'blad') return zBledem(m); if (a === 'pod' || (c.krok === 'szukaj' && /^(nie wiem|nie mam pojecia|(daj |popros[ze]e? )?podpowiedz\w*|pomoz mi|nie widze|gdzie on jest)\b/.test(u) && tok.length <= 5)) { g.proby++; return szukajBledu(m, BLEDY[g.p.blad].pod); } if (dotyk && a !== 'powiedz') return koniec(m);
  if (!dotyk) { if (/\b(znajdz|szukamy|szukaj|inny|nastepny)\b.*\bbl(ad|edu|edy)\b/.test(u) || (/\bgr[aey]\b/.test(u) && Z_USTERKA.test(u))) return zBledem(m); if (tok.length <= 5 && (odmowa(tok) || /^(koniec|konczymy|wystarczy|stop|dosc)\b/.test(u))) return koniec(m); }
  const t = dotyk ? uprosc(tekst).replace(/[^a-z0-9 ]/g, ' ').split(' ').filter(Boolean) : tok, uu = t.join(' ');
  if (c.krok !== 'opis' && g.p && c.krok !== 'szukaj') { if (/\b(nowa|nowe|inna|inne) (gra|gre)\b|^(od nowa|od poczatku|zaczynamy od nowa)\b/.test(uu)) return zrobGre(m); if (GRAJ.test(uu)) return graj(m); if (SAMO_ZMIEN.test(uu)) return zmiana(m);
    if (/^(cofnij|wroc|przywroc|jak bylo|tak jak bylo)\b/.test(uu) && !g.p.blad) { if (!g.przed) return zmiana(m, 'Jeszcze nic nie zmienialiśmy. Co ma być inaczej?'); [g.p, g.przed] = [g.przed, null]; return gotowa(m, `Cofnięte! ${oGrze(g.p)}`); }
    if (t.length <= 7 && /\bprzegral\w*|\bnie udal\w*/.test(uu)) return mow(m, 'Zdarza się każdemu! Grę można zrobić łatwiejszą albo spróbować jeszcze raz.', { nastroj: 'pogoda', ekran: program(g.p), czeka: { typ: 'gra', krok: 'po', wybor: [powiedz('Łatwiej 🐢'), { ...ZAGRAJ, n: 'Jeszcze raz ▶️' }, DOSC] } });
    if (t.length <= 7 && /\bwygral\w*/.test(uu)) return gotowa(m, 'Super wynik! Teraz można zrobić ją trochę trudniejszą.');
    if (t.length <= 6 && /^(a )?(jak to dziala|co to (jest|za)( za)?( program| klocki)?|o co (tu |w tym )?chodzi)$/.test(uu)) return zmiana(m, 'To jest program twojej gry. Zaczyna się od góry, a pętla w kółko powtarza to, co ma w środku. Dotknij klocka, a powiem, do czego służy!');
    if (t.length <= 5 && /\bnud\w*|\bnie podoba|\bbrzydk\w*/.test(uu)) return zmiana(m, 'To ją zmieńmy! Co ma być inaczej?'); if (t.length <= 4 && /^(ale |to |ta gra |jest |bardzo )*(super|fajn\w*|ekstra|swietn\w*|ladn\w*|podoba mi sie)\b/.test(uu)) return gotowa(m, m.zWorka('gra-fajna', ['Cieszę się! To twój pomysł.', 'Dziękuję! Dobrze się ją z tobą robi.'])); if (t.some((x) => PRZEMOC.test(x)) && t.every((x) => PRZEMOC.test(x) || slowo(x))) return zmiana(m, 'W moich grach nikt nikogo nie rani. Zmieńmy coś innego!'); if (t.length > 14 || g.p.blad) return null; if (/^(a |ale )?(dlaczego|czemu|co|jak|kto|kiedy|skad)\b/.test(uu)) return null; const z = zmienGre(g.p, t, uu, m.los); return z && zmienione(m, z); }
  if (c.krok === 'szukaj') { const id = KTORY.find(([r]) => r.test(uu))?.[1]; return id ? dotknietyBlad(m, id) : null; }
  if (t.length <= 6 && WYMYSL.test(uu)) return zOpisu(m, czytajOpis(uprosc(m.zWorka('gra-pomysly', POMYSLY)).replace(/[^a-z ]/g, ' ').split(' ').filter(Boolean)));
  const r = czytajOpis(t); return cosWie(r) || r.przemoc ? zOpisu(m, r) : null;
}
const WYMYSL = /^(a )?(ty|sam|sama) (cos )?(wymysl\w*|wybierz\w*|powiedz)|^(wymysl|wybierz)( cos| sam| sama| za mnie)*$|^(cokolwiek|obojetnie|zaskocz mnie|wszystko jedno|a ty co wymyslisz)/;
const KTORY = [[/\bpredkosc|\bpokazuj|\bzrzucaj/, 'leci'], [/\bpetl|\bpowtarzaj|\bpunktow bedzie/, 'petla'], [/\bstart/, 'start'], [/\bpalec|\bruch/, 'ruch'], [/\bzlapie|\bpiaty|^(ten z |to |te )?punkt(y|ami|ow)?$/, 'dobre'], [/\bdotknie|\bszosty|\bostatni/, 'zle']];
const koniec = (m) => { const g = stan(m), wyslij = oWysylaniu(g); if (g.p?.blad) g.p = { ...g.p, blad: null }; return m.mow(wyslij ? 'Dobrze, kończymy robienie gier.' + wyslij : g.p ? m.zWorka('gra-koniec', ['Dobrze, kończymy robienie gier. Fajnie się z tobą programowało!', 'Jasne! Program odkładam na półkę.']) : 'Jasne! Zrobimy coś innego.', { zrodlo: 'gra', nastroj: 'radosc', gest: 'kiwnij' }); };
/** Dziecko mówi o sobie albo o swoich, a nie o grze. */
const O_SOBIE = w('ja|mnie|mi|mam|moj\\w*|nas|nam|my|jestem|bylam|bylem|mam\\w+|tat\\w*|rodzic\\w*|babci\\w*|dziad\\w*|brat\\w*|siostr\\w*|pani|pan|kolega|kolezank\\w*|szkol\\w*|przedszkol\\w*|opowiedziec|opowiem|porozmawia\\w*|pogada\\w*|powiedziec|smutn\\w*|boje|boli|placz\\w*');
/** Opis albo zmiana, której Pandziczek nie zna. Mówi to wprost i podpowiada, co umie. */
export function nieznanaZmiana(m, c, tok, pytanie) {
  if (pytanie || tok.length > 14 || ['gra', 'szukaj'].includes(c.krok) || (c.obce || 0) > 1 || tok.some((x) => O_SOBIE.test(x))) return null; const obce = (c.obce || 0) + 1;
  if (c.krok === 'opis' && /\bnie (wiem|mam pomyslu)\b/.test(tok.join(' '))) return mow(m, 'Nic nie szkodzi! Wybierz jeden z tych pomysłów, a potem wszystko można w nim zmienić.', { nastroj: 'pogoda', czeka: { ...c, obce } });
  if (c.krok === 'opis' && /^((no|to|juz|teraz) )*(juz|gotowe|start|zaczynamy|dalej|mam|tak|dobra|ok|okej)$/.test(tok.join(' '))) return mow(m, 'Powiedz, kto gra, co łapie i co omija. Na przykład: kot łapie rybki.', { nastroj: 'radosc', gest: 'przechyl', czeka: { ...c, obce } });
  if (c.krok === 'opis') return mow(m, 'Tego jeszcze nie umiem zrobić. Powiedz, kto gra, co łapie i co omija. Na przykład: kot łapie rybki.', { nastroj: 'pogoda', gest: 'przechyl', czeka: { ...c, obce } });
  return mow(m, 'Tego jeszcze nie umiem. Umiem zmieniać bohatera, miejsce, przeszkody, prędkość i liczbę punktów.', { nastroj: 'pogoda', gest: 'przechyl', ekran: program(stan(m).p), czeka: { typ: 'gra', krok: 'zmiana', obce, wybor: pomyslyZmian(m) } });
}
