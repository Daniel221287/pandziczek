// Stół do lekcji: co na nim leży i co się zmienia, gdy ktoś dotknie. Same liczby i reguły, bez ekranu (../lekcja.js) i bez rozmowy (tlumaczy.js).
// Rzeczy na stole nie oszukują: wynik wychodzi zawsze z tego, co naprawdę na nim leży.

const calk = (x, od, doo) => Number.isInteger(x) && x >= od && x <= doo;
/** Rodzaje stołów. poprawny: czy taki stół może istnieć, ruch: nowy stół po dotknięciu albo null, gdy nic się nie stało, opis: dla czytnika ekranu. */
export const STOLY = {
  /** Gromadka i miska: w = ile już w misce. cofaj: odejmowanie, czyli rzeczy znikają z miski. */
  miska: { poprawny: (s) => calk(s.n, 1, 20) && calk(s.w, 0, s.n), ruch: (s, r) => (r === 'p' && s.w < s.n ? { ...s, w: s.w + 1 } : r === 'z' && s.w > 0 ? { ...s, w: s.w - 1 } : null), opis: (s) => `Na stole: ${s.n - s.w}. W misce: ${s.w}.` },
  /** Dwie ramki po dziesięć pól. m = ile już przeszło z drugiej do pierwszej, zab = ile zabrano. */
  ramki: { poprawny: (s) => calk(s.a, 0, 10) && calk(s.b, 0, 10) && calk(s.m || 0, 0, s.a), ruch: (s, r) => (r === 'p' && s.b > 0 && s.a < 10 ? { ...s, a: s.a + 1, b: s.b - 1, m: (s.m || 0) + 1 } : r === 'w' && s.m > 0 ? { ...s, a: s.a - 1, b: s.b + 1, m: s.m - 1 } : null), opis: (s) => `Pierwsza ramka: ${s.a} z dziesięciu. Druga ramka: ${s.b} z dziesięciu.` },
  /** Rzędy: w rzędów po k rzeczy. obr: tacka obrócona. */
  rzedy: { poprawny: (s) => calk(s.w, 0, 10) && calk(s.k, 1, 10), ruch: (s, r) => (r === '+' && s.w < (s.naj || 10) ? { ...s, w: s.w + 1 } : r === '-' && s.w > 0 ? { ...s, w: s.w - 1 } : r === 'o' ? { ...s, w: s.k, k: s.w, obr: s.obr ? 0 : 1 } : null), opis: (s) => `Rzędów: ${s.w}, w każdym ${s.k}.` },
  /** Rozdawanie po równo: kupka i talerze. */
  talerze: { poprawny: (s) => calk(s.kupka, 0, 40) && Array.isArray(s.t) && calk(s.t.length, 2, 6) && s.t.every((x) => calk(x, 0, 12)), ruch: (s, r) => { const c = r[0] === 'c', i = +r.slice(c ? 1 : 0); return !calk(i, 0, s.t.length - 1) || (c ? !s.t[i] : !s.kupka || s.t[i] >= 12) ? null : { ...s, kupka: s.kupka + (c ? 1 : -1), t: s.t.map((x, j) => (j === i ? x + (c ? -1 : 1) : x)) }; }, opis: (s) => `Na kupce: ${s.kupka}. Na talerzach: ${s.t.join(', ')}.` },
  /** Ułamki: każda rzecz pokrojona na n równych części, c = pomalowane. kolo: pizza zamiast tabliczki. */
  czesci: { poprawny: (s) => Array.isArray(s.l) && calk(s.l.length, 1, 3) && s.l.every((x) => calk(x.n, 1, 12) && x.c.every((i) => calk(i, 0, x.n - 1)) && new Set(x.c).size === x.c.length), ruch: (s, r) => { const [i, j] = r.split('.').map(Number), x = s.l[i]; return !x || !calk(j, 0, x.n - 1) || x.stoi ? null : { ...s, l: s.l.map((y, a) => (a === i ? { ...y, c: y.c.includes(j) ? y.c.filter((q) => q !== j) : [...y.c, j].sort((p, q) => p - q) } : y)) }; }, opis: (s) => s.l.map((x) => `Części: ${x.n}, pomalowane: ${x.c.length}.`).join(' ') },
  /** Zegar: h od jeden do dwunastu, m co pięć minut. */
  zegar: { poprawny: (s) => calk(s.h, 1, 12) && calk(s.m, 0, 55) && s.m % 5 === 0, ruch: (s, r) => { const x = { '+m': 5, '-m': -5, '+h': 60, '-h': -60 }[r]; if (!x) return null; const t = ((s.h % 12) * 60 + s.m + x + 720) % 720; return { ...s, h: Math.floor(t / 60) || 12, m: t % 60 }; }, opis: (s) => `Krótka wskazówka przy ${s.h}, długa pokazuje ${s.m} minut.` },
  /** Oś liczbowa: x to miejsce Pandziczka, slad to skąd ruszył. */
  os: { poprawny: (s) => Number.isInteger(s.od) && Number.isInteger(s.do) && s.do - s.od >= 4 && s.do - s.od <= 20 && calk(s.x, s.od, s.do), ruch: (s, r) => { const x = s.x + (r === 'P' ? 1 : r === 'L' ? -1 : 0); return x === s.x || x < s.od || x > s.do ? null : { ...s, x, skad: s.skad ?? s.x }; }, opis: (s) => `Oś od ${s.od} do ${s.do}. Pandziczek stoi na ${s.x}.` },
  /** Waga: po lewej pudełko z niewiadomą i l klocków, po prawej p klocków. w pudełku siedzi naprawdę x klocków. */
  waga: { poprawny: (s) => calk(s.x, 1, 12) && calk(s.l, 0, 12) && calk(s.p, 0, 20), ruch: (s, r) => (r === 'l' && s.l > 0 ? { ...s, l: s.l - 1 } : r === 'p' && s.p > 0 ? { ...s, p: s.p - 1 } : null), opis: (s) => `Po lewej pudełko i klocki: ${s.l}. Po prawej klocki: ${s.p}. ${s.x + s.l === s.p ? 'Waga stoi równo.' : 'Waga się przechyla.'}` },
  /** Pociąg z liter albo części słowa: ok = ile wagonów już jedzie razem, swiec = który świeci. */
  pociag: { poprawny: (s) => Array.isArray(s.w) && calk(s.w.length, 1, 8) && calk(s.ok, 0, s.w.length), ruch: (s, r) => (r === 'z' && s.ok < s.w.length ? { ...s, ok: s.ok + 1 } : null), opis: (s) => `Wagony: ${s.w.join(', ')}. Połączone: ${s.ok}.` },
};
export const poprawny = (s) => !!STOLY[s?.r]?.poprawny(s);
export const ruch = (s, co) => { const n = STOLY[s.r].ruch(s, String(co)); return n && poprawny(n) ? n : null; };
export const opiszStol = (s) => STOLY[s.r].opis(s);
/** Czy na stole jest to, o co chodziło. rowno: wszystkie talerze tak samo i kupka pusta, wspolnie: waga stoi równo. */
export function spelnia(s, cel) {
  return Object.entries(cel).every(([k, v]) => (k === 'rowno' ? !s.kupka && s.t.every((x) => x === s.t[0]) : k === 'wspolnie' ? s.x + s.l === s.p : k === 'ile' ? s.l.every((x, i) => v[i] === null || x.c.length === v[i]) : s[k] === v));
}
/** Ruchy z ekranu jako krótki tekst, np. „3x0,2x1”: ile razy co. Przychodzą same ruchy, a nie stół, więc wynik zawsze liczy się tutaj. */
export const RUCH = /^(?:(\d{1,2})x)?([pzwloPL+-]|c?\d|\d\.\d{1,2}|[+-][mh])$/;
export function odtworz(s, zapis) { for (const r of zapis ? zapis.split(',').slice(0, 24) : []) { const [, n = 1, co] = RUCH.exec(r) || []; if (!co) return null; for (let i = 0; i < Math.min(40, n); i++) s = ruch(s, co) || s; } return s; }
