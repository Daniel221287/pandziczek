// „Wyślij grę”: dorosły wysyła rodzinie grę, którą dziecko wymyśliło w „Zrób grę”. Wejście jest w panelu, za PIN-em, więc dziecko samo niczego nie wyśle.
// Cała gra mieści się w linku, po znaku #, dlatego nie leży na żadnym serwerze. Co dokładnie jest w linku: wspolne/przepis.js. Kto go dotknie, widzi gosc.js.
import { Gra } from './gra.js';
import { linkDoGry, STRONA, twarde, tytul, wiadomosc } from './wspolne/przepis.js';

const el = (t, w = {}, ...d) => { const e = Object.assign(document.createElement(t), w); e.append(...d); return e; }, rysownik = new Gra({ koniec() {} });
/** Obrazek gry: ta sama sceneria i te same rzeczy, które dziecko widziało w grze. */
export const obrazekGry = (p, szer, wys, o) => rysownik.plakat(p, szer, wys, o);

/** Strona w panelu. gry: S.gry, najnowsza pierwsza. Link prowadzi na tę samą stronę, z której korzysta rodzina, a z aplikacji na telefon i z domowego komputera na stronę publiczną. */
export function wyslijGre({ gry, wydanie = '' }) {
  const strona = wydanie === 'lekka' && !document.documentElement.dataset.apk ? location.origin + location.pathname : STRONA; let p = gry[0];
  const obraz = el('div', { className: 'gra-obraz' }), opis = el('h3'), stan = el('p', { className: 'wiesc' }), tresc = el('span'), link = el('a', { target: '_blank', rel: 'noopener' }), pole = el('textarea', { readOnly: true, tabIndex: -1, className: 'ukryte' }); stan.setAttribute('role', 'status'); pole.setAttribute('aria-hidden', 'true');
  const udostepnij = !!navigator.share && globalThis.top === globalThis.self, wyslij = el('button', { type: 'button', className: 'glowny', textContent: 'Wyślij' }), kopiuj = el('button', { type: 'button', className: udostepnij ? 'inne' : 'glowny', textContent: udostepnij ? 'Skopiuj' : 'Skopiuj wiadomość' });
  wyslij.addEventListener('click', async () => { stan.textContent = ''; try { await navigator.share({ text: wiadomosc(p), url: linkDoGry(p, strona) }); } catch (e) { if (e.name !== 'AbortError') stan.textContent = 'Nie udało się otworzyć wysyłania. Użyj „Skopiuj”.'; } });
  kopiuj.addEventListener('click', async () => {
    pole.value = `${wiadomosc(p)} ${linkDoGry(p, strona)}`; let ok = false; try { await navigator.clipboard.writeText(pole.value); ok = true; } catch { pole.focus({ preventScroll: true }); pole.setSelectionRange(0, pole.value.length); try { ok = document.execCommand('copy'); } catch { /* zostaje ręczne kopiowanie */ } kopiuj.focus({ preventScroll: true }); }
    stan.textContent = ok ? 'Skopiowane. Wklej do wiadomości dla rodziny.' : 'Nie udało się skopiować. Przytrzymaj wiadomość niżej i skopiuj ją ręcznie.';
  });
  const wybierz = (g) => { p = g; opis.textContent = twarde(tytul(p)); tresc.textContent = wiadomosc(p) + ' '; link.href = link.textContent = linkDoGry(p, strona); stan.textContent = ''; for (const b of inne.children) b.setAttribute('aria-pressed', String(b.gra === p)); const s = Math.min(480, obraz.clientWidth || 340), w = Math.round(s * .62); obrazekGry(p, s, w, { okno: 330 }).then((c) => { if (p === g) obraz.replaceChildren(c); }); };
  const inne = el('div', { className: 'gry' }, ...(gry.length > 1 ? gry.map((g) => { const b = el('button', { type: 'button' }); b.gra = g; b.setAttribute('aria-label', tytul(g)); b.addEventListener('click', () => wybierz(g)); obrazekGry(g, 92, 70, { okno: 190, maly: true }).then((c) => b.replaceChildren(c)); return b; }) : []));
  const k = el('div', { className: 'program wyslij-gre' }, el('section', { className: 'pasek ta-gra' }, obraz, el('div', { className: 'obok' }, opis, inne, el('div', { className: 'rzad' }, ...(udostepnij ? [wyslij, kopiuj] : [kopiuj])), stan, pole)),
    el('section', { className: 'pasek razem' }, el('h3', { textContent: 'Co dostanie rodzina' }), el('ol', { className: 'rozmowa' }, el('li', { className: 'ty' }, el('p', {}, tresc, link))), el('p', { textContent: 'Kto dotknie linku, od razu może grać. Niczego nie instaluje i\u00a0nie zakłada konta. Dotknij go tutaj, a\u00a0zobaczysz to samo.' })),
    el('section', { className: 'pasek jak' }, el('h3', { textContent: 'Co jest w tym linku' }), el('p', { textContent: 'Sam przepis na grę: kto w\u00a0niej gra, co łapie, co omija i\u00a0ile trzeba punktów. Nie ma w\u00a0nim imienia, wieku ani głosu dziecka, a\u00a0strona go nie zapisuje.' }), el('p', { textContent: 'Gry z dzisiejszej zabawy czekają tutaj do zamknięcia Pandziczka.' })));
  new ResizeObserver((_, o) => { if (!obraz.clientWidth) return; o.disconnect(); wybierz(p); }).observe(obraz); return k;
}
