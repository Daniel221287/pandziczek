// Trójwymiarowe obrazki zamiast systemowych emotek: na każdym telefonie wyglądają tak samo i pasują do Pandziczka.
// Zabawy w menu mają własne obrazki (referencje/menu, wygenerowane w Higgsfield 25.12.2026 w stylu filmików).
// Reszta: Fluent Emoji, © Microsoft Corporation, licencja MIT (obrazki/LICENCJA.txt). Plik składa narzedzia/obrazki.mjs.
export const ZNAK = /(?:[0-9#*]\uFE0F\u20E3|\p{Extended_Pictographic}|\p{Regional_Indicator}{2})(?:\uFE0F|\u200D\p{Extended_Pictographic}|\p{Emoji_Modifier})*/gu;
const PLIK = new URL('obrazki/obrazki.bin', import.meta.url);
let spis = null, dane = null, proba = null; const adresy = new Map(), czeka = new Set();

/** Rozkłada plik na spis i dane. */
export function rozloz(b) { const n = new DataView(b).getUint32(0, true); return { spis: JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), od: 4 + n }; }
/** Wczytuje obrazki raz. Póki ich nie ma albo gdy się nie uda, zostają zwykłe znaki. */
export function wczytajObrazki(plik = PLIK) {
  return (proba ||= fetch(plik).then((o) => (o.ok ? o.arrayBuffer() : Promise.reject(new Error('brak')))).then((b) => { const r = rozloz(b); dane = new Uint8Array(b, r.od); spis = r.spis; for (const k of czeka) if (k.isConnected) ozdob(k); czeka.clear(); }).catch(() => { proba = null; }));
}
function adres(z) {
  const p = spis?.[z] || spis?.[z.replace(/\uFE0F/g, '')] || spis?.[z + '\uFE0F']; if (!p) return null;
  if (!adresy.has(z)) adresy.set(z, URL.createObjectURL(new Blob([dane.subarray(p[0], p[0] + p[1])], { type: 'image/webp' }))); return adresy.get(z);
}
/** Adres samego obrazka, do narysowania w grze; null, gdy obrazki się nie wczytały. */
export const adresObrazka = (z) => (z ? adres(z) : null);
/** `wlasny` to nazwa obrazka zrobionego dla Pandziczka (np. „zabawa-bajka”); gdyby go zabrakło, zostaje zwykły. */
export function obrazek(z, klasa = '', wlasny = '') {
  const a = (wlasny && spis?.[wlasny] && adres(wlasny)) || adres(z); if (!a) { const s = document.createElement('span'); s.textContent = z; s.className = klasa; s.dataset.wlasny = wlasny; czeka.add(s); return s; }
  const i = document.createElement('img'); i.src = a; i.alt = z; i.className = ('zn ' + klasa).trim(); i.draggable = false; i.decoding = 'sync'; return i;
}
/** Zamienia znaki w tekście elementu na obrazki. Układ słów zostaje bez zmian. */
export function ozdob(k) {
  if (!spis) { czeka.add(k); return k; }
  if (k.dataset?.wlasny) { const i = obrazek(k.textContent, k.className, k.dataset.wlasny); k.replaceWith(i); return i; }
  const w = document.createTreeWalker(k, NodeFilter.SHOW_TEXT), t = []; while (w.nextNode()) if (w.currentNode.data.search(ZNAK) >= 0) t.push(w.currentNode);
  for (const n of t) { const c = document.createDocumentFragment(); let od = 0; for (const m of n.data.matchAll(ZNAK)) { if (!adres(m[0])) continue; c.append(n.data.slice(od, m.index), obrazek(m[0])); od = m.index + m[0].length; } c.append(n.data.slice(od)); n.replaceWith(c); }
  return k;
}
