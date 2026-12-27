// Ostatnie siedem dni nauki dla rodzica: liczby i tematy, które Pandziczek i tak pamięta. Bez słów dziecka, bez ocen i bez porównywania z innymi.
import { etapWieku, TEMAT } from '../tresci/program.js';
import { czystyPlan, dobrzeIdzie, kluczDnia, LICZONE, trudnoIdzie } from './poziom.js';
import { poKolei } from './nauka.js';
import { MIES_DOP } from './kalendarz.js';

const DNI = ['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'], SKROT = ['nd.', 'pon.', 'wt.', 'śr.', 'czw.', 'pt.', 'sob.'];
/**
 * dziecko: { wiek, plan, tematy, cwiczyl }. Zwraca { dni: [{ klucz, nazwa, skrot, ile, dobrze }], ile, dobrze, zZabawa, dzialy, daty, idzie, trakcie, pomoc, pomysl, zPomocy }.
 * pomysl to temat, z którego jest zabawa bez ekranu: najpierw to, co sprawia kłopot, potem to, co w trakcie, plan dorosłego, a na końcu temat na ten wiek.
 */
export function podsumowanie({ wiek = 6, plan = [], tematy = {}, cwiczyl = {} }, teraz = new Date()) {
  const dni = Array.from({ length: 7 }, (_, i) => { const d = new Date(teraz.getFullYear(), teraz.getMonth(), teraz.getDate() - 6 + i), klucz = kluczDnia(d), x = Object.values(cwiczyl[klucz] || {}); return { klucz, nazwa: DNI[d.getDay()], skrot: SKROT[d.getDay()], ile: x.reduce((a, [n]) => a + n, 0), dobrze: x.reduce((a, [, n]) => a + n, 0), d }; }), od = dni[0].klucz, dzis = dni[6].klucz;
  const dzialy = Object.fromEntries(LICZONE.map((k) => [k, dni.reduce((a, x) => a + (cwiczyl[x.klucz]?.[k]?.[0] || 0), 0)]).filter(([, n]) => n)), a = dni[0].d, b = dni[6].d, dzien = (x) => `${x.getDate()} ${MIES_DOP[x.getMonth()]}`;
  const wTym = Object.entries(tematy).filter(([id, w]) => TEMAT[id] && w[2] >= od && w[2] <= dzis).sort((x, y) => (x[1][2] < y[1][2] ? 1 : x[1][2] > y[1][2] ? -1 : y[1][0] - x[1][0])), pomoc = wTym.filter(([, w]) => trudnoIdzie(w[1])).map(([id]) => id), idzie = wTym.filter(([id, w]) => dobrzeIdzie(w[1], id) && !pomoc.includes(id)).map(([id]) => id), trakcie = wTym.map(([id]) => id).filter((id) => !pomoc.includes(id) && !idzie.includes(id));
  const etap = etapWieku(wiek), naWiek = ['mat', 'pol', 'swiat'].flatMap((p) => poKolei(wiek, p).slice(0, 4)).filter((id) => id[0] === etap), tydzien = Math.floor((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) / 864e5 + 3) / 7);
  return { dni: dni.map(({ d, ...x }) => x), ile: dni.reduce((s, x) => s + x.ile, 0), dobrze: dni.reduce((s, x) => s + x.dobrze, 0), zZabawa: dni.filter((x) => x.ile).length, dzialy, daty: a.getMonth() === b.getMonth() ? `${a.getDate()}–${dzien(b)}` : `${dzien(a)} – ${dzien(b)}`, idzie, trakcie, pomoc, pomysl: [...pomoc, ...trakcie, ...czystyPlan(plan).filter((id) => TEMAT[id]), naWiek[tydzien % naWiek.length]][0], zPomocy: pomoc.length > 0 };
}
/** Tematy na kartkę po takim tygodniu: kłopot, w trakcie, a dopiero potem to, co już wychodzi. Najwyżej pięć. */
export const naKartke = (t, plan = []) => [...new Set([...t.pomoc, ...t.trakcie, ...czystyPlan(plan).filter((id) => TEMAT[id]), ...t.idzie])].slice(0, 5);
