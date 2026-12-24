// „Skąd Pandziczek to wie”: strony, na których potwierdzono gotowe odpowiedzi. Tylko dla dorosłego, za PIN-em.
import { ZRODLA, SKAD, SPRAWDZONO } from './tresci/zrodla.js';

const el = (t, w = {}, ...d) => { const e = Object.assign(document.createElement(t), w); e.append(...d); return e; };
export const ileStron = Object.keys(ZRODLA).length;
export function listaZrodel() {
  const wg = new Map(); for (const [kto, tytul, adres] of Object.values(ZRODLA)) { if (!wg.has(kto)) wg.set(kto, []); wg.get(kto).push([tytul, adres]); }
  return el('div', { className: 'zrodla' },
    el('p', { textContent: `Te strony otwarto ${SPRAWDZONO.split('-').reverse().join('.')} i na każdej było zdanie, na którym stoi gotowa odpowiedź. Tak potwierdzono ${Object.keys(SKAD).length} tematów. Większość stron jest po angielsku.` }),
    el('p', { textContent: 'Globus: kształty krajów z mapy Natural Earth, stolice i ich miejsca z bazy Wikidata, rysunki flag z Wikimedia Commons.' }),
    el('p', { textContent: 'Odpowiedzi, które układa model AI, nie mają takiego źródła i bywają błędne. Dlatego najpierw trafiają do Ciebie.' }),
    ...[...wg].sort((a, b) => b[1].length - a[1].length).map(([kto, l]) => el('div', {}, el('h3', { textContent: kto[0].toLocaleUpperCase('pl') + kto.slice(1) }), el('ul', {}, ...l.map(([t, adres]) => el('li', {}, el('a', { href: adres, target: '_blank', rel: 'noopener noreferrer', textContent: t })))))));
}
