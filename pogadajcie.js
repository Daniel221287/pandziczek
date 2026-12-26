// „Pogadajcie”: gotowe scenariusze rozmów dla dorosłego i umowa na lodówkę. Ten sam ekran jest w oknie dorosłego i w aplikacji rodzica.
import { ETAPY, etapWieku } from './tresci/program.js';
import { POMOC, ROZMOWA, ROZMOWY, STRONY } from './tresci/pogadajcie.js';
import { adresObrazka, ozdob } from './obrazki3d.js';

const el = (t, w = {}, ...d) => { const e = Object.assign(document.createElement(t), w); e.append(...d); return e; };
const p = (textContent, className = '') => el('p', { textContent, className }), guzik = (textContent, zrob, className = '') => { const b = el('button', { type: 'button', textContent, className }); b.addEventListener('click', zrob); return b; };
const link = (textContent, href) => el('a', { textContent, href, target: '_blank', rel: 'noopener noreferrer' }), pas = (klasa, ...x) => el('section', { className: 'pasek ' + klasa }, ...x), KTORY = { p: 0, m: 1, s: 2 };

/** Rozmowa w dymkach. l: [kto, tekst], a kto to „ty”, „dziecko” albo „pandziczek”. Kto mówi, stoi też słowem, nie samym kolorem. */
export const PODPIS = { ty: 'Ty', dziecko: 'Dziecko', pandziczek: 'Pandziczek' };
export const dymki = (l) => el('ul', { className: 'rozmowa' }, ...l.map(([kto, t]) => el('li', { className: kto }, el('small', { textContent: PODPIS[kto] }), el('p', { textContent: t }))));
/** Rozmowy, które mają sens w tym wieku. */
export const naWiek = (etap) => ROZMOWY.filter((r) => r.zacznij[KTORY[etap]]);
/** Podpowiedź na ten tydzień: ta sama przez siedem dni, bez liczenia i bez przypominania. */
export const naTenTydzien = (etap, teraz = new Date()) => { const l = naWiek(etap), dni = Math.floor((Date.UTC(teraz.getFullYear(), teraz.getMonth(), teraz.getDate()) / 864e5 + 3) / 7); return l[dni % l.length]; };

const A4 = [1240, 1754], wczytaj = async (adres) => { if (!adres) return null; const o = new Image(); o.src = adres; return o.decode().then(() => o, () => null); };
/** Kartka A4 na lodówkę: zasady wybrane przez dorosłego i dziecko, przy każdej obrazek (dla tych, co jeszcze nie czytają), miejsce na podpisy i Pandziczek. Powstaje w telefonie i nigdzie nie idzie. zasady: [{ o, t }]. */
export async function kartka(zasady, obraz) {
  const c = el('canvas', { width: A4[0], height: A4[1] }), x = c.getContext('2d'), [w, h] = A4, pismo = (ile, px) => { x.font = `${ile} ${px}px "Baloo 2", system-ui, sans-serif`; };
  const lam = (t, szer) => { const l = ['']; for (const s of t.replace(/ ([aiouwz]) /gi, ' $1\u00a0').split(' ')) { const n = (l.at(-1) + ' ' + s).trim(); if (l.at(-1) && x.measureText(n).width > szer) l.push(s); else l[l.length - 1] = n; } return l; };
  await Promise.all(['800 90px "Baloo 2"', '600 46px "Baloo 2"'].map((f) => document.fonts?.load(f, 'ąęłźżń').catch(() => {}))); const [panda, ...znaki] = await Promise.all([wczytaj(obraz), ...zasady.map((z) => wczytaj(adresObrazka(z.o)))]);
  x.fillStyle = '#fffdf9'; x.fillRect(0, 0, w, h); x.fillStyle = '#cfe3d0'; x.beginPath(); x.ellipse(w / 2, h + 70, w * .78, 250, 0, 0, Math.PI * 2); x.fill();       // trawnik, na którym stoi Pandziczek
  x.fillStyle = '#2b2320'; x.textBaseline = 'alphabetic'; pismo(800, 128); x.fillText('Nasza umowa', 90, 196);
  const rowno = (t, szer) => { let l = lam(t, szer); for (let s = szer - 20; s > szer * .5; s -= 20) { const m = lam(t, s); if (m.length > l.length) break; l = m; } return l; };       // równe wiersze, bez jednego słowa w ostatnim
  const n = zasady.length, px = n > 4 ? 50 : 56, wys = px * 1.2, od = 290, dol = h - 510, rog = n > 4 ? 124 : 140; pismo(600, px); const l = zasady.map((z) => rowno(z.t, w - 90 - rog - 40 - 90)), blok = l.map((z) => Math.max(rog, z.length * wys)), odstep = Math.min(80, Math.max(12, (dol - od - blok.reduce((a, b) => a + b, 0)) / Math.max(1, n - 1))); let y = od;
  l.forEach((z, i) => { const b = blok[i], o = znaki[i]; if (o) x.drawImage(o, 90, y + (b - rog) / 2, rog, rog); else { pismo(600, rog * .8); x.fillText(zasady[i].o, 90, y + b / 2 + rog * .28); pismo(600, px); } z.forEach((t, k) => x.fillText(t, 90 + rog + 40, y + (b - z.length * wys) / 2 + wys * (k + .76))); y += b + odstep; });
  if (panda) { const ph = 470, pw = ph * panda.naturalWidth / panda.naturalHeight; x.drawImage(panda, w - pw - 110, h - ph, pw, ph); }
  pismo(700, 42); x.fillText('Podpisujemy wszyscy, duzi i mali:', 90, h - 400); x.lineWidth = 4; x.lineCap = 'round'; x.strokeStyle = '#6d625b'; for (const k of [0, 1]) { x.beginPath(); x.moveTo(90, h - 270 + k * 125); x.lineTo(690, h - 270 + k * 125); x.stroke(); }
  return c;
}

/** wiek: wiek dziecka albo nic. cwicz(id): zaczyna zabawę od tematu (tylko obok dziecka). obraz: Pandziczek na kartkę. naGore(): przewija okno do początku. */
export function pogadajcie({ wiek = 7, cwicz = null, naGore = () => {}, obraz }) {
  const k = el('div', { className: 'program' }), wybrane = new Set(); let etap = etapWieku(wiek); const wstaw = (...x) => { k.replaceChildren(...x); ozdob(k); };
  const wiersz = (r, opis = '') => { const b = guzik('', () => rozmowa(r.id), 'temat'); b.dataset.temat = r.id; b.append(el('b', { className: 'zeznakiem' }, el('span', { className: 'znak', textContent: r.o }), el('span', { textContent: r.n })), ...(opis ? [el('small', { textContent: opis })] : [])); return b; };
  const wroc = (id, t = 'Wszystkie rozmowy') => guzik(t, () => lista(id), 'wroc');

  function lista(wrocDo = '') {
    const l = naWiek(etap), dzis = naTenTydzien(etap);
    const etapy = el('fieldset', { className: 'etapy' }, el('legend', { textContent: 'Ile lat ma dziecko?' }), ...Object.entries(ETAPY).map(([e, x]) => { const i = el('input', { type: 'radio', name: 'etap-rozmowy', value: e, checked: e === etap }); i.addEventListener('change', () => { etap = e; lista('etap'); }); return el('label', {}, i, el('span', {}, el('b', { textContent: x.lata }))); }));
    wstaw(pas('zycie', el('h3', { textContent: 'Na ten tydzień' }), wiersz(dzis, dzis.po)), pas('wybor-etapu', etapy, ...l.filter((r) => r !== dzis).map((r) => wiersz(r))),
      pas('glowa', el('h3', { textContent: 'Umowa na lodówkę' }), p('Wybierzcie razem kilka zasad. Pandziczek zrobi z nich kartkę do podpisania.'), guzik('Zróbcie umowę', () => umowa(), 'inne')), pomoc());
    if (wrocDo === 'etap') k.querySelector('.etapy input:checked')?.focus(); else if (wrocDo) { const b = k.querySelector(`[data-temat="${wrocDo}"]`) || k.querySelector('.inne'); b?.scrollIntoView({ block: 'center' }); b?.focus({ preventScroll: true }); }
  }
  const pomoc = () => el('p', { className: 'stopka' }, 'Coś Cię niepokoi? ', link(POMOC.numer, 'tel:' + POMOC.numer.replace(/ /g, '')), ` to ${POMOC.opis}. `, link('Strona i godziny', POMOC.adres), '. Rozmowy ułożyliśmy na podstawie podanych stron. Nie czytał ich jeszcze psycholog.');

  function rozmowa(id) {
    const r = ROZMOWA[id], i = KTORY[etap], temat = cwicz && r.cwicz?.[i], w = wroc(id);
    wstaw(pas('opis zycie', w, el('h3', { textContent: r.n }), p(r.po)), pas('jak', el('h3', { textContent: 'Zacznij tak' }), dymki([['ty', r.zacznij[i]]])), pas('zadania', el('h3', { textContent: 'Gdy usłyszysz…' }), ...r.gdy.map(([d, ty]) => dymki([['dziecko', d], ['ty', ty]]))),
      pas('razem', el('h3', { textContent: 'Warto wiedzieć' }), p(r.wiedz[i]), el('h3', { textContent: 'Umówcie się' }), p(r.umowa), ...(temat ? [guzik('Niech poćwiczy to z Pandziczkiem', () => cwicz(temat), 'inne')] : [])),
      pas('skad', el('h3', { textContent: 'Skąd to wiemy' }), el('ul', {}, ...r.strony.map((s) => el('li', {}, link(STRONY[s][1], STRONY[s][2]), ` (${STRONY[s][0]})`)))));
    naGore(); w.focus({ preventScroll: true });
  }

  function umowa() {
    const l = naWiek(etap), w = wroc('umowa'), blad = el('p', { className: 'wiesc', role: 'status' }), miejsce = el('div', { className: 'umowa' }), zrob = guzik('Zrób kartkę', gotowa, 'glowny');
    const pola = l.map((r) => { const i = el('input', { type: 'checkbox', checked: wybrane.has(r.id) }); i.addEventListener('change', () => { i.checked ? wybrane.add(r.id) : wybrane.delete(r.id); blad.textContent = ''; miejsce.replaceChildren(); }); return el('label', { className: 'zasada' }, i, el('span', { textContent: r.umowa })); });
    async function gotowa() {
      const z = l.filter((r) => wybrane.has(r.id)).map((r) => ({ o: r.o, t: r.umowa })); if (!z.length) { blad.textContent = 'Zaznaczcie chociaż jedną zasadę.'; return; } if (z.length > 5) { blad.textContent = 'Zaznaczcie najwyżej pięć. Kilka zasad łatwiej dotrzymać niż długą listę.'; return; }
      zrob.disabled = true; const c = await kartka(z, obraz), plik = await new Promise((ok) => c.toBlob(ok, 'image/png')); zrob.disabled = false; if (!plik) { blad.textContent = 'Ten telefon nie umie zrobić obrazka.'; return; }
      const adres = URL.createObjectURL(plik), o = el('img', { src: adres, alt: 'Nasza umowa: ' + z.map((x) => x.t).join(' ') }), f = globalThis.File ? new File([plik], 'nasza-umowa.png', { type: 'image/png' }) : null, sciagnij = el('a', { href: adres, download: 'nasza-umowa.png', textContent: 'Zapisz obrazek', className: 'inne' }), moze = f && navigator.canShare?.({ files: [f] });
      miejsce.replaceChildren(o, ...(globalThis.PandziczekTelefon || globalThis.PandziczekRodzic ? [p('Zrób zrzut ekranu i wydrukuj go. Możecie też przepisać zasady ręcznie i dorysować obrazki.')] : [el('div', { className: 'rzad' }, sciagnij, ...(moze ? [guzik('Udostępnij', () => navigator.share({ files: [f] }).catch(() => {}), 'inne')] : []))])); o.decode?.().catch(() => {}).then(() => o.scrollIntoView({ block: 'nearest' }));
    }
    wstaw(pas('opis glowa', w, el('h3', { textContent: 'Umowa na lodówkę' }), p('Usiądźcie do tego razem, na spokojnie. Dziecko chętniej pilnuje zasad, które samo pomogło ułożyć. Na początek wystarczą dwie albo trzy, najwyżej pięć.')), pas('jak', ...pola, blad, el('div', { className: 'rzad' }, zrob), miejsce), pas('skad', el('h3', { textContent: 'Skąd to wiemy' }), el('ul', {}, ...['umowa', 'konsekwentnie'].map((s) => el('li', {}, link(STRONY[s][1], STRONY[s][2]), ` (${STRONY[s][0]})`)))));
    naGore(); w.focus({ preventScroll: true });
  }
  lista(); return k;
}
