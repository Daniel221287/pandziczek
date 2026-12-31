// Program nauczania dla dorosłego: co dziecko ma umieć, jak mu idzie, jak to wytłumaczyć i co teraz ćwiczyć.
// Ten sam ekran jest w oknie dorosłego na telefonie dziecka i w aplikacji rodzica. Przykładowe zadania układa ten sam program, co u dziecka.
import { ETAPY, etapWieku, PODSTAWA, PRZEDMIOTY, TEMAT, TEMATY, W_DRODZE, W_LEKCJI } from './tresci/program.js';
import { QUIZY } from './tresci/quizy.js';
import { SKAD, ZRODLA } from './tresci/zrodla.js';
import { ksztalt } from './tresci/pismo.js';
import { ekranZadania, przyklady } from './wspolne/nauka.js';
import { PULE } from './wspolne/uklada-palcem.js';
import { czystyPlan, dobrzeIdzie, MAKS_PLAN, trudnoIdzie } from './wspolne/poziom.js';
import { odmien } from './wspolne/tekst.js';
import { figura, wiersz } from './figury.js';
import { kartkaZTematow, maKartke } from './kartki.js';
import { naKartke, podsumowanie } from './wspolne/tydzien.js';
import { bezPamieci, oTygodniu, tydzienNauki } from './tydzien.js';
import { obrazek, ozdob } from './obrazki3d.js';

const el = (t, w = {}, ...d) => { const e = Object.assign(document.createElement(t), w); e.append(...d); return e; };
const p = (textContent, className = '') => el('p', { textContent, className }), guzik = (textContent, zrob, className = '') => { const b = el('button', { type: 'button', textContent, className }); b.addEventListener('click', zrob); return b; };
const link = (textContent, href) => el('a', { textContent, href, target: '_blank', rel: 'noopener noreferrer' });
const KOLOR = { mat: 'nauka', pol: 'glowa', swiat: 'swiat', zycie: 'zycie', inf: 'palcem', ang: 'dzien' }, tematow = (n) => `${n} ${odmien(n, ['temat', 'tematy', 'tematów'])}`, zadan = (n) => `${n} ${odmien(n, ['zadanie', 'zadania', 'zadań'])}`;

/** Zdanie z zadania tak, jak ma je przeczytać dorosły: słowo z dyktanda widać, a przy angielskim stoi, jak je powiedzieć. */
export const dlaDoroslego = (t) => String(t).replace(/\[\[[^|\]]+\|~([^\]]+)\]\]/g, '„$1”').replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, '$1 (czytaj: $2)');
/** Jak idzie temat: [klasa, napis]. */
export function jakIdzie(d, id) {
  const [ile = 0, s = ''] = d.tematy?.[id] || []; if (!ile) return [d.pamiec ? 'nowe' : '', d.pamiec ? 'Jeszcze nie ćwiczone' : ''];
  return trudnoIdzie(s) ? ['trudno', `Przyda się pomoc, ${zadan(ile)}`] : dobrzeIdzie(s, id) ? ['dobrze', `Dobrze idzie, ${zadan(ile)}`] : ['cwiczy', `W trakcie, ${zadan(ile)}`];
}
/** Skąd wiadomo, że zadania są dobre: [zdanie, strony]. */
export function skadZadania(id) {
  const q = QUIZY[id], str = [...new Map((q || []).flatMap((z) => z.s || []).flatMap((k) => SKAD[k] || []).filter((k) => ZRODLA[k]).map((k) => [ZRODLA[k][2], ZRODLA[k]])).values()];
  if (PULE[id]) return ['Dziecko jedzie palcem po śladzie, a program pilnuje, skąd zaczyna i w którą stronę jedzie. AI nie bierze w tym udziału.', str];
  if (!q) return [['mat', 'inf'].includes(TEMAT[id].przedmiot) && id !== 'p-kolejno' ? 'Zadania układa i liczy zwykły program. AI nie bierze w tym udziału.' : 'Zadania układa zwykły program z gotowej listy słów. AI nie bierze w tym udziału.', str];
  const bez = q.filter((z) => !z.s?.length).length;
  return [!bez ? 'Każde pytanie ma stronę, na której to potwierdziliśmy. AI nie bierze w tym udziału.' : bez === q.length ? 'To zasady i rzeczy z codziennego życia, napisane przez nas, a nie przez AI. Nie sprawdzał ich jeszcze specjalista.' : `Potwierdzone na stronach: ${zadan(q.length - bez)} z ${q.length}. Reszta to zasady i rzeczy z codziennego życia, napisane przez nas, a nie przez AI. Nie sprawdzał ich jeszcze specjalista.`, str];
}

function tablica(z) {
  const e = ekranZadania(z); if (!e) return z.obr ? [el('p', { className: 'obrazki', textContent: z.obr })] : [];
  if (e.typ === 'figura') { const f = figura(e.figura, 'Figura z zadania'); return f ? [el('div', { className: 'tablica' }, f)] : []; }
  return [el('div', { className: 'tablica' }, ...e.wiersze.map(([styl, t]) => wiersz(styl, dlaDoroslego(t).replace(/(\d) (?=(?:cm|mm|dm|m|km|kg|dag|g|t|l|ml|zł|gr|°C|min|h|s)(?![\p{L}\d]))/gu, '$1\u00a0')))), ...(z.obr && z.obr.length > 3 ? [el('p', { className: 'obrazki', textContent: z.obr })] : [])];
}
/** Znak do napisania palcem: kreski, a przy każdej kropka tam, gdzie się zaczyna. */
function pismo(co) {
  const NS = 'http://www.w3.org/2000/svg', { kreski, ramka: [a, b, c, d] } = ksztalt(co), s = document.createElementNS(NS, 'svg'), daj = (n, at) => { const e = document.createElementNS(NS, n); for (const [k, v] of Object.entries(at)) e.setAttribute(k, v); s.append(e); };
  s.setAttribute('viewBox', [a - 14, b - 14, c - a + 28, d - b + 28].join(' ')); s.setAttribute('class', 'pismo'); s.setAttribute('role', 'img'); s.setAttribute('aria-label', 'Ślad do pisania palcem');
  for (const k of kreski) daj('polyline', { points: k.map((q) => q.map((x) => Math.round(x * 10) / 10).join()).join(' ') }); for (const k of kreski) daj('circle', { cx: k[0][0], cy: k[0][1], r: 5 }); return s;
}
function przyklad(z) {
  if (z.slad) return el('li', {}, p(dlaDoroslego(z.t), 'pytanie'), pismo(z.slad));
  const wynik = dlaDoroslego(z.d ?? String(z.w)), po = dlaDoroslego(z.po || '');
  return el('li', {}, p(dlaDoroslego(z.t), 'pytanie'), ...tablica(z), ...(z.d !== undefined ? [p('Do wyboru: ' + [z.d, ...z.zle].map(dlaDoroslego).sort((a, b) => a.localeCompare(b, 'pl', { numeric: true })).join(', ') + '.', 'wybor')] : []),
    el('details', {}, el('summary', { textContent: 'Pokaż rozwiązanie' }), p(wynik, 'wynik'), ...(po ? [p(po)] : []), ...(z.wierszePo ? tablica({ wiersze: z.wierszePo }) : [])));
}

/**
 * dziecko: { wiek, pamiec, tematy, plan }. zapisz(plan): zapamiętuje wybór dorosłego i może zwrócić obietnicę.
 * cwicz(id, zabawa): zaczyna od tego tematu, a z „droga:” od „Drogi Pandziczka” (tylko tam, gdzie dziecko jest obok). naGore(): przewija okno do początku. pod: co jeszcze pokazać pod spisem tematów. obraz: Pandziczek na kartkę do druku.
 */
export function program({ dziecko: d, zapisz, cwicz = null, naGore = () => {}, pod = [], obraz = '' }) {
  const k = el('div', { className: 'program' }), otwarte = new Set(); let plan = czystyPlan(d.plan).filter((id) => TEMAT[id]), etap = etapWieku(d.wiek);
  const wstaw = (...x) => { k.replaceChildren(...x); ozdob(k); };
  async function zmien(nowy, potem) { const przed = plan; plan = czystyPlan(nowy); try { await zapisz(plan); potem(); } catch { plan = przed; potem('Nie udało się zapisać. Spróbuj jeszcze raz.'); } }
  const wiersz = (id, zPlanem = true) => { const [klasa, opis] = jakIdzie(d, id), b = guzik('', () => temat(id), 'temat ' + klasa); b.dataset.temat = id; b.append(el('b', { textContent: TEMAT[id].n }), el('small', { textContent: [zPlanem && plan.includes(id) ? 'W planie' : '', opis].filter(Boolean).join('. ') })); return b; };

  function lista(wrocDo = '') {
    const trudne = Object.keys(d.tematy || {}).filter((id) => TEMAT[id] && trudnoIdzie(d.tematy[id][1]) && !plan.includes(id)).slice(0, 4);
    const pas = (klasa, ...x) => el('section', { className: 'pasek ' + klasa }, ...x);
    const etapy = el('fieldset', { className: 'etapy' }, el('legend', { textContent: 'Program nauczania' }), ...Object.entries(ETAPY).map(([e, x]) => { const i = el('input', { type: 'radio', name: 'etap-nauki', value: e, checked: e === etap }); i.addEventListener('change', () => { etap = e; lista('etap'); }); return el('label', {}, i, el('span', {}, el('b', { textContent: x.lata }), el('small', { textContent: x.n }))); }));
    const t = podsumowanie({ ...d, plan });
    wstaw(pas('tydzien', el('h3', { textContent: 'Ostatni tydzień' }), ...(d.pamiec ? oTygodniu(t, !Object.keys({ ...d.cwiczyl, ...d.tematy }).length) : [p(bezPamieci)]), guzik('Podsumowanie tygodnia', tydzien, 'inne')), pas('plan', el('h3', { textContent: plan.length ? 'Teraz ćwiczymy' : 'Pandziczek sam wybiera tematy' }), p(plan.length ? '„Moja nauka” w menu Pandziczka prowadzi teraz tylko przez te tematy.' : `Dobiera je do wieku i do tego, co już wychodzi. Dziecko zaczyna od „Moja nauka” w menu. Możesz też wybrać tematy na ten tydzień, najwięcej ${MAKS_PLAN}.`), ...plan.map((id) => wiersz(id, false)), ...(plan.length ? [guzik('Niech znowu wybiera sam', () => zmien([], () => lista()), 'link')] : [])),
      ...(trudne.length ? [pas('klopot', el('h3', { textContent: 'Tu przyda się twoja pomoc' }), p('W środku jest proste wytłumaczenie i zabawa do zrobienia razem.'), ...trudne.map((id) => wiersz(id)))] : []),
      pas('wybor-etapu', etapy),
      ...Object.entries(PRZEDMIOTY).map(([x, [znak, nazwa]]) => {
        const l = TEMATY.filter((t) => t.e === etap && t.przedmiot === x), dobrze = l.filter((t) => dobrzeIdzie(d.tematy?.[t.id]?.[1], t.id)).length, w = el('details', { className: 'pasek ' + KOLOR[x], open: otwarte.has(x) }, el('summary', {}, el('span', { className: 'przedmiot', textContent: znak }), el('span', {}, el('b', { textContent: nazwa }), el('small', { textContent: tematow(l.length) + (dobrze ? `, dobrze idzie: ${dobrze}` : '') }))), ...l.map((t) => wiersz(t.id)));
        w.addEventListener('toggle', () => (w.open ? otwarte.add(x) : otwarte.delete(x))); return w;
      }),
      el('p', { className: 'stopka' }, 'Tematy i punkty: ', link(PODSTAWA.nazwa, PODSTAWA.adres), '. Klasy, które uczą się jeszcze według starszej podstawy, mogą mieć coś w innej kolejności. ', d.pamiec ? 'Zapisujemy tylko, ile było zadań i ile udało się od razu. Słów dziecka nie zapisujemy.' : 'Żeby widzieć, jak idzie, włącz pamięć w profilu dziecka.'), ...pod);
    if (wrocDo === 'etap') k.querySelector('.etapy input:checked')?.focus(); else if (wrocDo === 'tydzien') { naGore(); k.querySelector('.tydzien .inne').focus({ preventScroll: true }); } else if (wrocDo) { const b = [...k.querySelectorAll(`[data-temat="${wrocDo}"]`)].at(-1); b?.scrollIntoView({ block: 'center' }); b?.focus({ preventScroll: true }); }
  }

  /** Przycisk, który pod sobą robi kartkę do druku z podanych tematów. */
  function kartka(tematy, napis) { const m = el('div', { className: 'gotowe' }), b = guzik(napis, () => { b.hidden = true; m.replaceChildren(kartkaZTematow({ dziecko: { ...d, plan }, tematy, obraz })); }, 'inne'); return [b, m]; }
  function tydzien() {
    const t = podsumowanie({ ...d, plan }), wroc = guzik('Wszystkie tematy', () => lista('tydzien'), 'wroc'), tematy = naKartke(t, plan).filter(maKartke);
    wstaw(...tydzienNauki(t, { imie: d.imie || '', pamiec: d.pamiec, wiersz: (id) => wiersz(id), kartka: el('div', {}, ...kartka(tematy.length ? tematy : null, 'Zrób kartkę')), wroc })); naGore(); wroc.focus({ preventScroll: true });
  }

  function temat(id, blad = '') {
    const t = TEMAT[id], [klasa, opis] = jakIdzie(d, id), jest = plan.includes(id), pelny = !jest && plan.length >= MAKS_PLAN, [zdanie, strony] = skadZadania(id), zadania = el('ol', { className: 'przyklady' });
    const losuj = () => { zadania.replaceChildren(...przyklady(id).map(przyklad)); ozdob(zadania); }, wroc = guzik('Wszystkie tematy', () => lista(id), 'wroc'); losuj(); otwarte.add(t.przedmiot);
    wstaw(el('section', { className: 'pasek opis ' + KOLOR[t.przedmiot] }, wroc, el('h3', { textContent: t.n }), ...(opis ? [p(opis + '.', 'stan ' + klasa)] : []), p(t.umie),
      el('div', { className: 'rzad' }, ...(cwicz ? [guzik('Ćwicz teraz', () => cwicz(id), 'glowny')] : []), guzik(jest ? 'Usuń z planu' : 'Dodaj do planu', () => (pelny ? temat(id, `W planie jest już ${tematow(plan.length)}. Najpierw usuń któryś.`) : zmien(jest ? plan.filter((x) => x !== id) : [...plan, id], (zle) => temat(id, zle || (jest ? 'Usunięte z planu.' : 'Dodane. Pandziczek poćwiczy to w zabawie „Moja nauka”.')))), cwicz ? '' : 'glowny')), el('p', { className: 'wiesc', textContent: blad, role: 'status' })),
      ...(W_DRODZE.includes(id) ? [el('section', { className: 'pasek strzalki' }, el('h3', {}, obrazek('🐾', 'przedmiot', 'zabawa-droga'), el('span', { textContent: 'Zabawa „Droga Pandziczka”' })), p('Dziecko układa strzałki, a Pandziczek idzie dokładnie tak, jak mu każą. Gdy stanie nie tam, gdzie trzeba, zmienia się jedną strzałkę i próbuje jeszcze raz. Tak samo pracują programiści.'), p(`Na półce z zabawami to „${d.wiek >= 9 ? 'Algorytmy' : 'Kodujemy'}”. Wyniki liczą się do tego tematu.`), ...(cwicz ? [guzik('Zagrajcie teraz', () => cwicz(id, 'droga:'), 'inne')] : []))] : []),
      ...(W_LEKCJI.includes(id) ? [el('section', { className: 'pasek stolik' }, el('h3', {}, obrazek('🎓', 'przedmiot', 'zabawa-nauka'), el('span', { textContent: 'Lekcja „Pandziczek tłumaczy”' })), p('Pandziczek siada za stołem i pokazuje, o co chodzi. Potem robią to razem, dziecko próbuje samo, a na końcu Pandziczek się myli i to dziecko uczy jego. Trwa około pięciu minut.'), p('Rachunki liczy program, a nie AI. Do wyników tematu liczą się tylko pytania, na które dziecko odpowiada samo.'), ...(cwicz ? [guzik('Zacznijcie lekcję', () => cwicz(id, 'lekcja:'), 'inne')] : []))] : []),
      el('section', { className: 'pasek jak' }, el('h3', { textContent: 'Jak to wytłumaczyć' }), p(t.jak)), el('section', { className: 'pasek razem' }, el('h3', { textContent: 'Razem, bez ekranu' }), p(t.razem)),
      el('section', { className: 'pasek zadania' }, el('h3', { textContent: 'Takie zadania daje Pandziczek' }), p('Od łatwiejszego do trudniejszego.'), zadania, guzik('Pokaż inne', () => { losuj(); zadania.firstElementChild.scrollIntoView({ block: 'nearest' }); }, 'inne'), ...(maKartke(id) ? kartka([id], 'Kartka z tego tematu') : [])),
      el('section', { className: 'pasek skad' }, el('h3', { textContent: 'Skąd to wiemy' }), p(zdanie), ...(strony.length ? [el('ul', {}, ...strony.map(([kto, tytul, adres]) => el('li', {}, link(tytul, adres), ` (${kto})`)))] : []), el('p', {}, t.punkt + '. ', link('Otwórz rozporządzenie', PODSTAWA.adres))));
    if (blad) [...k.querySelectorAll('.opis .rzad button')].at(-1).focus({ preventScroll: true }); else { naGore(); wroc.focus({ preventScroll: true }); }
  }
  lista(); return k;
}
