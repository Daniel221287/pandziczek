// Wszystko, co trafia na papier: rysowanie po kartce A4, plik PDF i wydruk. Kartki powstają w tym urządzeniu i nigdzie nie idą, chyba że dorosły sam je udostępni.
import { adresObrazka, wczytajObrazki, ZNAK } from './obrazki3d.js';
import { pdf } from './wspolne/pdf.js';

const el = (t, w = {}, ...d) => { const e = Object.assign(document.createElement(t), w); e.append(...d); return e; };
/** A4 w 200 punktach na cal. */
export const A4 = [1654, 2339];
export const wczytaj = async (adres) => { if (!adres) return null; const o = new Image(); o.src = adres; return o.decode().then(() => o, () => null); };
export const czcionki = () => Promise.all(['800 90px "Baloo 2"', '600 46px "Baloo 2"'].map((f) => document.fonts?.load(f, 'ąęłźżń').catch(() => {})));

/** Pióro do pisania po kartce. Znaki z emotek rysuje jako te same obrazki co na ekranie. */
export function pioro(x, mapa = new Map()) {
  const krojem = (ile, px, kroj = '"Baloo 2", system-ui, sans-serif') => { x.font = `${ile} ${px}px ${kroj}`; x._px = px; };
  /** Tekst pocięty na słowa i obrazki. */
  const cz = (t) => { const w = []; let od = 0; for (const m of t.matchAll(ZNAK)) { if (!mapa.has(m[0])) continue; if (m.index > od) w.push(t.slice(od, m.index)); w.push(mapa.get(m[0])); od = m.index + m[0].length; } if (od < t.length) w.push(t.slice(od)); return w; };
  const szer = (t) => cz(t).reduce((s, c) => s + (typeof c === 'string' ? x.measureText(c).width : x._px * 1.16), 0);
  /** Jeden wiersz od lewej. Zwraca, gdzie się skończył. */
  const pisz = (t, X, Y) => { for (const c of cz(t)) if (typeof c === 'string') { x.fillText(c, X, Y); X += x.measureText(c).width; } else { const r = x._px * 1.1; x.drawImage(c, X + x._px * .03, Y - x._px * .86, r, r); X += x._px * 1.16; } return X; };
  const lam = (t, sz) => { const l = ['']; for (const s of t.replace(/ ([aiouwz]) /gi, ' $1\u00a0').split(' ')) { const n = (l.at(-1) + ' ' + s).trim(); if (l.at(-1) && szer(n) > sz) l.push(s); else l[l.length - 1] = n; } return l; };
  /** Równe wiersze, bez jednego słowa w ostatnim. */
  const rowno = (t, sz) => { let l = lam(t, sz); for (let s = sz - 20; s > sz * .5; s -= 20) { const m = lam(t, s); if (m.length > l.length) break; l = m; } return l; };
  return { krojem, szer, pisz, lam, rowno };
}
/** Obrazki dla wszystkich emotek w tekstach: mapa znak ➜ gotowy obrazek. */
export async function obrazkiZ(...teksty) {
  await wczytajObrazki(); const z = [...new Set(teksty.flat(9).filter(Boolean).flatMap((t) => String(t).match(ZNAK) || []))], o = await Promise.all(z.map((k) => wczytaj(adresObrazka(k)))); return new Map(z.map((k, i) => [k, o[i]]).filter(([, i]) => i));
}
export const czysta = () => { const c = el('canvas', { width: A4[0], height: A4[1] }), x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, ...A4); x.fillStyle = '#2b2320'; x.textBaseline = 'alphabetic'; x.lineCap = x.lineJoin = 'round'; return [c, x]; };

/** Płótno jako obrazek JPEG; płótno od razu oddaje pamięć, bo na telefonie jest jej mało. */
export async function naStrone(c) { const b = await new Promise((ok) => c.toBlob(ok, 'image/jpeg', .9)), w = { w: c.width, h: c.height }; c.width = c.height = 0; if (!b) throw new Error('bez obrazka'); return { ...w, plik: b, jpeg: new Uint8Array(await b.arrayBuffer()) }; }

const most = () => globalThis.PandziczekDruk, wApce = () => !!(globalThis.PandziczekTelefon || globalThis.PandziczekRodzic);
const naTekst = (b) => { let t = ''; for (let i = 0; i < b.length; i += 24576) t += btoa(String.fromCharCode(...b.subarray(i, i + 24576))); return t; };       // 24576 dzieli się przez 3, więc kawałki można skleić
/** Przeglądarka drukuje tylko te kartki, bez reszty strony. */
async function drukujStrone(adresy) {
  document.getElementById('wydruk')?.remove(); const k = el('div', { id: 'wydruk' }, ...adresy.map((src) => el('img', { src, alt: '' }))); document.body.append(k); document.body.classList.add('drukuje'); await Promise.all([...k.children].map((i) => i.decode?.().catch(() => {}))); print();       // zostaje do następnego razu: na ekranie tego nie widać, a iPhone rysuje podgląd dopiero po chwili
}
let stare = [];
/** Podgląd kartek i guziki: drukuj, zapisz, udostępnij. strony: z naStrone(). opisy: co jest na której kartce, dla czytnika ekranu. dodaj: jeszcze jakieś guziki. */
export function wydaj(strony, { nazwa, tytul, opisy = [], dodaj = [] }) {
  stare.forEach((a) => URL.revokeObjectURL(a)); const plik = new Blob([pdf(strony, tytul)], { type: 'application/pdf' }), doPliku = URL.createObjectURL(plik), adresy = strony.map((s) => URL.createObjectURL(s.plik)); stare = [doPliku, ...adresy]; const wiesc = el('p', { className: 'wiesc', role: 'status' }), guzik = (t, zrob, className = 'inne') => { const b = el('button', { type: 'button', textContent: t, className }); b.addEventListener('click', zrob); return b; };
  const f = globalThis.File ? new File([plik], nazwa + '.pdf', { type: 'application/pdf' }) : null, moze = f && !wApce() && navigator.canShare?.({ files: [f] }), drukuj = most() || !wApce();
  const naPapier = async () => { try { if (!most()) return await drukujStrone(adresy); if (!most().drukuj(naTekst(new Uint8Array(await plik.arrayBuffer())), nazwa)) throw new Error('odmowa'); } catch { wiesc.textContent = 'Nie udało się otworzyć drukowania. ' + (most() ? 'Sprawdź, czy w ustawieniach telefonu jest usługa drukowania.' : 'Zapisz PDF i wydrukuj go z pliku.'); } };
  const w = el('div', { className: 'arkusze' }, el('div', { className: 'stosik' }, ...adresy.map((src, i) => el('img', { src, alt: opisy[i] || tytul, width: 420, height: 594 }))),
    el('div', { className: 'rzad' }, ...(drukuj ? [guzik('Drukuj', naPapier, 'glowny')] : []), ...(wApce() ? [] : [el('a', { href: doPliku, download: nazwa + '.pdf', textContent: 'Zapisz PDF', className: 'inne' })]), ...(moze ? [guzik('Udostępnij', () => navigator.share({ files: [f] }).catch(() => {}))] : []), ...dodaj), wiesc,
    el('p', { className: 'drobne', textContent: wApce() ? 'Nie masz drukarki? W oknie drukowania wybierz „Zapisz jako PDF” i zabierz plik do punktu ksero.' : 'Nie masz drukarki? Zapisz PDF i wydrukuj go w punkcie ksero albo w bibliotece.' + (moze ? ' Gdy „Drukuj” nic nie robi, wybierz „Udostępnij”, a potem drukarkę.' : '') }));
  return w;
}
