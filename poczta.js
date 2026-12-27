// Ekran dziecka i telefon rodzica: Pandziczek czyta wiadomości, dziecko odsyła serduszko, prosi o zabawę albo dzwoni.
// Wszystko dzieje się tylko wtedy, gdy Pandziczek jest na ekranie. Dziecko zawsze widzi, czy telefon rodzica jest połączony.
import { ozdob } from './obrazki3d.js';
import { doPrzeczytania } from './wspolne/lacze.js';

const CZEKA_NA_ZGODE_MS = 180000, ODPOCZYNEK_MS = 75000;
const $ = (id) => document.getElementById(id);

export function odRodzica({ S, el, glos, odegraj, nowaTura, pokazWybor, ustaw, zapytaj, zasnij, obudz, opisSnu, uloz, wstazka, pisanie, podswietl, maMikrofon, schowajPolke, czuwaj }) {
  const l = () => S.pol?.lacze || null, spi = () => S.stan === 'spi', zajete = () => S.poznaje || !!document.querySelector('dialog[open]'), mozg = () => S.pol.mozg;
  let sen = 0, gluche = 0, trwa = false;

  // ---- mówienie poza zabawą: Pandziczek budzi się tylko na chwilę, a czas zabawy stoi
  function naChwile() { if (S.chwila || !spi()) return; S.chwila = true; document.body.classList.add('chwila'); $('cisza').hidden = true; S.postac.stan('czeka'); czuwaj(true); }
  function doSnu() { clearTimeout(sen); if (S.chwila) sen = setTimeout(() => { if (S.chwila && S.stan === 'czeka') zasnij(); }, ODPOCZYNEK_MS); }
  async function mow(tekst, { nastroj = 'radosc', gest = 'glowka', wybor = null, klik = null } = {}) {
    naChwile(); schowajPolke(); const nr = nowaTura(); await odegraj(S.pol.mowa({ tekst, nastroj, gest }), nr); if (nr !== S.nr) { doSnu(); return false; }
    podswietl(-1); ustaw('czeka'); if (wybor) pokazWybor(wybor, klik); doSnu(); return true;
  }
  /** Po wiadomości: następna wiadomość, powrót do przerwanej zabawy albo sen. */
  async function dalej() {
    S.odpis = null; trwa = false; document.body.classList.remove('odpisuje'); if (l()?.poczta.length) return czytaj(); if (S.chwila) return zasnij(); if (S.pol.stan.stan !== 'aktywna') return;
    const w = S.wrocDo; S.wrocDo = false; if (w && mozg()?.ostatnie) return zapytaj({ tekst: 'powtórz' }); ustaw('czeka');
  }
  /** Dziecko właśnie nad czymś myśli? Wtedy koperta tylko mruga, a Pandziczek nie przerywa zagadki. */
  const wToku = () => !$('wybor').hidden || !!mozg()?.czeka || !$('pisanie').hidden || !$('polka').hidden;

  async function czytaj() {
    const w = l()?.poczta[0]; if (!w) return dalej(); if (!spi() && !S.chwila && !trwa) S.wrocDo = wToku(); trwa = true; w.proba = (w.proba || 0) + 1; const od = l().od(w.rodzic);
    if (!(await mow(doPrzeczytania(od, w.tekst), { nastroj: 'radosc', gest: 'sluchawki' }))) { trwa = false; return; } l().przeczytana(w);
    pokazWybor(['❤️ Serduszko', '📞 Zadzwoń do mnie', '✏️ Odpisz'], (i) => odpowiedz(w.rodzic, i, w.id)); doSnu();
  }
  const poszlo = (id) => (l().rodzice.some((r) => r.id === id && r.polaczony) ? `Już wysłane! ${l().od(id)} zaraz to zobaczy.` : 'Dobrze! Wyślę, gdy tylko telefony się połączą.');
  async function odpowiedz(id, i, na = '') {
    clearTimeout(sen); if (i === 2) return pisz(id, na); l().odpisz(id, i ? 'Zadzwoń do mnie 📞' : '❤️', na); if (await mow(poszlo(id), { gest: 'brawo' })) dalej();
  }
  /** Dziecko mówi albo pisze, a Pandziczek zanim wyśle, powtarza, co usłyszał. */
  async function pisz(id, na = '') {
    trwa = true; const glosem = maMikrofon(); if (!(await mow(glosem ? 'Dotknij brzuszka i powiedz, co mam napisać.' : 'Napisz, a ja to wyślę.', { nastroj: 'pogoda', gest: 'sluchawki' }))) { trwa = false; return; }
    S.odpis = { id, na }; document.body.classList.add('odpisuje'); if (!glosem) { pisanie(true); $('pole').focus(); } uloz(); doSnu();
  }
  async function uslyszane(tekst, { pewne = false } = {}) {
    const o = S.odpis; clearTimeout(sen); S.odpis = null; document.body.classList.remove('odpisuje'); if (!o) return false; if (pewne) return wyslij(o, tekst);
    await mow(`Mam wysłać tak: ${tekst}`, { nastroj: 'pogoda', wybor: ['✅ Wyślij', '🔁 Jeszcze raz', '✋ Nie wysyłaj'], klik: (i) => (i === 0 ? wyslij(o, tekst) : i === 1 ? pisz(o.id, o.na) : porzuc(tekst)) }); return true;
  }
  /** Poważne słowa dostają pomoc zawsze, także gdy dziecko rozmyśli się i niczego nie wyśle. */
  async function pomoc(tekst) { const o = S.pol.powazneSlowa(tekst); if (!o) return true; const nr = nowaTura(); S.powazne = true; await odegraj(o, nr); if (nr !== S.nr) return false; podswietl(-1); ustaw('czeka'); S.wrocDo = false; trwa = false; doSnu(); return false; }
  async function wyslij(o, tekst) { l().odpisz(o.id, tekst, o.na); if (!(await mow(poszlo(o.id), { gest: 'brawo' }))) return; if (await pomoc(tekst)) dalej(); }
  async function porzuc(tekst) { if (await pomoc(tekst)) dalej(); }

  // ---- koperta u góry: czy telefon rodzica jest połączony, nowe wiadomości i „chcę coś wysłać”
  async function koperta() {
    glos.odblokuj(); if (zajete() || !l()) return; if (S.stan === 'slucha' || S.stan === 'mysli') return; if (l().poczta.length) return czytaj();
    const r = l().rodzice; if (!spi() && !S.chwila) S.wrocDo = wToku(); trwa = true; if (r.length > 1) return void (await mow('Do kogo chcesz napisać?', { nastroj: 'pogoda', wybor: r.map((x) => x.od), klik: (i) => doKogo(r[i].id) })); doKogo(r[0].id);
  }
  async function doKogo(id) {
    const moze = l().dzwoni.some((r) => r.id === id); if (!(await mow(`${l().od(id)} to przeczyta. Co wysyłamy?`, { nastroj: 'pogoda' }))) return;
    pokazWybor(['❤️ Serduszko', moze ? '📞 Zadzwoń' : '📞 Zadzwoń do mnie', '✏️ Napisz'], (i) => (i === 1 && moze ? dzwon(id) : odpowiedz(id, i))); doSnu();
  }
  function dzwon(id) { if (!l().zadzwon(id)) return odpowiedz(id, 1); nowaTura(); if (S.chwila) zasnij(); else ustaw('czeka'); }

  // ---- ekran snu
  /** Zamiast wpisywania PIN-u dziecko może zapytać rodzica o zgodę. Dorosły obok nadal wchodzi przez „Dla rodzica”. */
  const pytanie = () => !!l()?.polaczony && S.pol.stan.stan !== 'aktywna' && !S.pol.bezPinu && S.pol.stan.dzieci > 0;
  function popros() { glos.odblokuj(); l().popros(); clearTimeout(gluche); gluche = setTimeout(() => { if (l()?.prosi) { l().niePros(); S.bezOdpowiedzi = true; opisSnu(); uloz(); } }, CZEKA_NA_ZGODE_MS); S.bezOdpowiedzi = false; opisSnu(); uloz(); }
  /** Zmienia przyciski na ekranie snu. Zwraca zdanie pod przyciskiem albo null, gdy zostaje zwykłe. */
  function naSen() {
    const x = l(), p = x?.poczta[0], b = $('spi-list'); b.hidden = !p; if (p) { b.replaceChildren(ozdob(el('span', { className: 'znak', textContent: '💌' })), el('span', { textContent: `${x.od(p.rodzic)} pisze!` })); }
    $('obudz').disabled = false; $('obudz').classList.toggle('drugi', !!p); if (!pytanie()) return null; const r = x.rodzice, kto = r.length > 1 ? 'Rodzice' : r[0].od;
    $('obudz').textContent = x.prosi ? 'Pytam…' : 'Zapytaj o zabawę'; $('obudz').disabled = !!x.prosi;
    return x.prosi ? 'Pytanie poleciało. Zaraz przyjdzie odpowiedź.' : S.bezOdpowiedzi ? 'Na razie nie ma odpowiedzi. Zapytaj za chwilę jeszcze raz.' : `${kto}: telefon połączony. Pandziczek to bajkowa postać AI.`;
  }
  function pokazKoperte() {
    const x = l(), r = x?.rodzice || [], k = $('koperta'); document.body.classList.toggle('z-rodzicem', !!r.length); k.hidden = !r.length; if (k.hidden) return;
    const ile = x.poczta.length, kto = r.length > 1 ? 'Rodzice' : r[0].od; k.classList.toggle('nowa', !!ile); k.classList.toggle('jest', x.polaczony);
    k.replaceChildren(ozdob(el('span', { className: 'znak', textContent: ile ? '💌' : '❤️' })), el('span', { className: 'kto', textContent: kto }), el('i', { className: 'kropka' }));
    k.setAttribute('aria-label', (ile ? `Nowa wiadomość, ${x.od(x.poczta[0].rodzic)}. ` : `Wyślij coś, ${kto}. `) + (x.polaczony ? 'Telefon rodzica jest połączony.' : 'Telefon rodzica jest teraz poza zasięgiem.'));
  }
  const odswiez = () => { pokazKoperte(); if (spi()) { opisSnu(); uloz(); } };

  function podlacz(lacze) {
    lacze.addEventListener('zmiana', odswiez);
    lacze.addEventListener('poczta', () => { odswiez(); if (spi()) { glos.plim(true); return; } if (S.stan === 'czeka' && !trwa && !zajete() && !S.powazne && !S.chwila && !wToku()) czytaj(); else mrugnij(); });
    lacze.addEventListener('polecenie', ({ detail: { co, od, min } }) => {
      clearTimeout(gluche); S.bezOdpowiedzi = false; if (co === 'wiecej') return wstazka(`${od} dokłada ${min} min zabawy!`, 6000);
      if (co === 'nie-teraz') { odswiez(); if (spi() && !zajete()) mow(`${od} mówi, że jeszcze nie teraz. Pobawimy się później!`, { nastroj: 'pogoda', gest: 'przechyl' }).then((ok) => { if (ok) dalej(); }); return; }
      if (co === 'start' && !zajete() && (spi() || S.chwila)) { S.chwila = false; document.body.classList.remove('chwila', 'odpisuje'); obudz(); wstazka(`${od} pozwala! Bawimy się ${min} min.`, 6000); }
    });
    odswiez();
  }
  function mrugnij() { if (!l()?.poczta.length || S.powazne) return; wstazka(`${l().od(l().poczta[0].rodzic)} pisze! Dotknij koperty u góry.`, 6000); }

  $('koperta').addEventListener('click', koperta); $('spi-list').addEventListener('click', () => { glos.odblokuj(); czytaj(); });
  return {
    podlacz, naSen, pokazKoperte, uslyszane, popros, pytanie,
    /** Po każdej turze: zaległa wiadomość, jeśli dziecko nie jest w środku zagadki. */
    poTurze() { const p = l()?.poczta[0]; if (!p || trwa || S.powazne || S.chwila || S.pol.stan.stan !== 'aktywna') return false; if (wToku() || p.proba >= 2) return false; czytaj(); return true; },
    koniec() { clearTimeout(sen); S.odpis = null; S.wrocDo = false; trwa = false; S.chwila = false; document.body.classList.remove('chwila', 'odpisuje'); },
    /** Dziecko zajęło się czymś innym: nie czekamy już na słowa do wysłania. */
    przerwane() { trwa = false; S.odpis = null; document.body.classList.remove('odpisuje'); },
    async cisza() { const o = S.odpis; await mow('Nic nie słyszę. Dotknij brzuszka i powiedz jeszcze raz.', { nastroj: 'zdziwienie', gest: 'sluchawki' }); S.odpis = o; document.body.classList.add('odpisuje'); uloz(); doSnu(); },
  };
}
