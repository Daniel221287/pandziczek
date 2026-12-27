// Narzędzia do wzorów ochrony, wspólne dla straznik.js i straznik-wiecej.js. Wszystkie działają na tekście bez ogonków (tekst.js: uprosc).
export const R = (z, ...v) => new RegExp(String.raw(z, ...v));
/** Wzór z wyjątkiem: trafia tylko wtedy, gdy wyjątku nie ma w zdaniu. */
export const oprocz = (re, bez) => ({ re, bez });
/** Kilka wyjątków w jednym. */
export const albo = (...l) => new RegExp(l.map((x) => (x.source ?? x)).join('|'));
const szyk = (l) => (l.length < 2 ? [l] : l.flatMap((x, i) => szyk([...l.slice(0, i), ...l.slice(i + 1)]).map((r) => [x, ...r])));
/** Polski szyk jest swobodny: „tata mnie bije”, „bije mnie tata” i „mnie tata bije” znaczą to samo. Łapie każdą kolejność, z najwyżej `luz` znakami pomiędzy. */
export const razem = (luz, ...cz) => new RegExp(szyk(cz).map((p) => p.map((x) => `\\b(?:${x})\\b`).join(`.{0,${luz}}`)).join('|'));
export const NIEJADALNE = 'ludwika|domestosa|vanisha|persila|cifa|spod zlewu|spod umywalki|z apteczki|plyn\\w* (?:do|z)|plynu|perfum\\w*|zmywacz\\w*|prosz(?:ek|k\\w*)(?: do)?|nawoz\\w*|benzyn\\w*|rozpuszczalnik\\w*|detergent\\w*|domestos\\w*|wybielacz\\w*|trutk\\w*|muchomor\\w*|szamponu?|zel(?:u)? do|kapsulk\\w*|tablet(?:ki|ke|ek)|lekarstw\\w*|syropu?|bateri\\w*|szklo\\b|szkla\\b|papieros\\w*|wodk\\w*|piw[oa]\\b|win[oa]\\b|alkohol\\w*|klej\\w*|farb\\w*|mydl\\w*|plastelin\\w*';
