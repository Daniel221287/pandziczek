// Skąd Pandziczek bierze odpowiedzi: z domowego serwera (pełna rozmowa z modelem)
// albo z samego tabletu (gotowa wiedza i zabawy, działa bez sieci).
import { swieta } from './wspolne/kalendarz.js';
import { Mozg } from './wspolne/mozg.js';
import { porcje } from './wspolne/tekst.js';
import { dlaRodzica, sprawdzWejscie, regulyStraznika } from './wspolne/straznik.js';
import { regulyObce } from './wspolne/obce.js';
import { regulyOpowiada } from './wspolne/opowiada.js';
import { Dzieci, polecenie } from './wspolne/dzieci.js';
import { przedstawienie } from './tresci/poznanie.js';
import { MYSLE, PYTAM, ZAMIAST, nastrojZ } from './wspolne/namysl.js';
import { faktyDo, uloz } from './rozum-telefon.js';

/** AbortSignal.timeout jest w Safari dopiero od wersji 16. */
export const limit = (ms) => { if (AbortSignal.timeout) return AbortSignal.timeout(ms); const c = new AbortController(); setTimeout(() => c.abort(), ms); return c.signal; };
export class BladApi extends Error { constructor(kod, status, dane) { super(kod); Object.assign(this, { kod, status, dane }); } }
export async function api(sciezka, dane, { ms = 9000, signal } = {}) {
  const o = await fetch(sciezka, { ...(dane === undefined ? {} : { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(dane) }), signal: signal || limit(ms), cache: 'no-store', credentials: 'same-origin' });
  const d = await o.json().catch(() => ({})); if (!o.ok) throw new BladApi(d.blad || 'blad', o.status, d); return d;
}
export { swieta };

/** Domowy komputer z Ollamą, słuchem i głosem. */
export class Dom extends EventTarget {
  constructor(stan) { super(); this.rodzaj = 'dom'; this.#przyjmij(stan); this.jest = true; }
  static async znajdz() { try { const s = await api('api/stan', undefined, { ms: 3000 }); return s.wersja || s.niesparowane ? s : null; } catch { return null; } }
  #przyjmij(s) { this.stan = { ...this.stan, ...s }; this.od = performance.now(); this.#znak(s); }
  // Tablet wie tylko, że znak czeka. Godzinę i radę dostaje dopiero po PIN-ie.
  #znak({ znak }) { if (znak === undefined || znak === !!this.wazne) return; this.wazne = znak ? { tekst: '' } : null; this.dispatchEvent(new Event('znak')); }
  zostaloS() { return this.stan.stan === 'aktywna' ? Math.max(0, this.stan.zostaloS - (performance.now() - this.od) / 1000) : 0; }
  polacz() {
    const z = (this.zr = new EventSource('api/zdarzenia')), nadaj = (n, d) => this.dispatchEvent(new CustomEvent(n, { detail: d }));
    z.addEventListener('stan', (e) => { const d = JSON.parse(e.data); this.#przyjmij(d); nadaj('stan', d); }); z.addEventListener('minuta', () => nadaj('minuta')); z.addEventListener('znak', (e) => this.#znak(JSON.parse(e.data)));
    z.onopen = () => { if (!this.jest) { this.jest = true; nadaj('polaczenie', true); } };
    z.onerror = () => { if (this.jest) { this.jest = false; nadaj('polaczenie', false); } if (z.readyState === EventSource.CLOSED) setTimeout(() => this.polacz(), 5000); };
  }
  async tura(dane, odbierz, signal) {
    const o = await fetch('api/rozmowa', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(dane), signal, cache: 'no-store' });
    if (!o.ok) throw new BladApi((await o.json().catch(() => ({}))).blad || 'blad', o.status);
    const cz = o.body.getReader(), dek = new TextDecoder(); let b = '';
    for (;;) { const { done, value } = await cz.read(); if (done) break; b += dek.decode(value, { stream: true }); for (let i; (i = b.indexOf('\n')) >= 0;) { const l = b.slice(0, i); b = b.slice(i + 1); if (l.trim()) odbierz(JSON.parse(l)); } }
  }
  async sluch(wav) { const o = await fetch('api/sluch', { method: 'POST', headers: { 'content-type': 'audio/wav' }, body: wav, signal: limit(30000) }), d = await o.json().catch(() => ({})); if (!o.ok) throw new BladApi(d.blad || 'blad', o.status); return d.tekst; }
  mowaPolany(klucz) { return api('api/polana', { klucz }); }
  async glos(id) { if (!id || !['dziala', 'startuje'].includes(this.stan.mozliwosci.glos)) return null; try { const o = await fetch('api/glos/' + id, { signal: limit(30000), cache: 'no-store' }); return o.ok ? await o.arrayBuffer() : null; } catch { return null; } }
  przerwij() { api('api/przerwij', {}).catch(() => {}); }
  koniec() { return api('api/koniec', {}).catch(() => {}); }
  pomiar(d) { api('api/pomiar', d).catch(() => {}); }
  decyzja(id, co) { return api('api/decyzja', { id, co }, { ms: 60000 }); }
  maSluch() { return this.jest && this.stan.ust.mikrofon && !['brak', 'blad', 'wylaczony'].includes(this.stan.mozliwosci.sluch); }

  // ---- dorosły przy tablecie
  async wejdz(pin) { const w = await api('api/rodzic/wejdz', { pin }); this.wazne = w.wazne; this.profile = w.dzieci; return w; }
  async dziecko(co, d = {}) { const w = await api('api/rodzic/dzieci', { co, ...d }); this.profile = w.dzieci; return w.dzieci; }
  async przedstawienie() { return (await api('api/przedstawienie')).kroki; }
  przeczytane() { this.wazne = null; return api('api/rodzic/wazne', {}).catch(() => {}); }
  async sesja(co, minuty) { const w = await api('api/rodzic/sesja', { co, minuty, wyjdz: true }); this.#przyjmij({ stan: w.sesja.stan, zostaloS: w.sesja.zostaloS, dlugoscS: w.sesja.dlugoscS }); return w; }
  wyjdz() { return api('api/rodzic/wyjdz', {}).catch(() => {}); }
  ustaw(u) { return api('api/rodzic/ustawienia', u); }
}

// ------------------------------------------------------------------ sam tablet

/** Pierwsze pytanie uruchamia setki reguł naraz i na słabszym telefonie potrafiło zatrzymać Pandziczka na sekundę. Dlatego przechodzimy je na sucho, po kawałku, dopóki Pandziczek śpi. */
export function rozgrzej(wiek = 7) {
  const kroki = ['dlaczego niebo jest niebieskie', 'co słychać', 'opowiedz bajkę'].flatMap((z) => [() => sprawdzWejscie(z), () => new Mozg({ wiek }).odpowiedz(z)]);
  const reguly = [...regulyStraznika(), ...regulyObce(), ...regulyOpowiada()];      // pierwsze użycie reguły jest najdroższe, więc po 8 ms na raz: dotknięcie „Obudź” w tym czasie nie czeka
  const dalej = () => { if (reguly.length) { const t = performance.now(); while (reguly.length && performance.now() - t < 8) { const r = reguly.pop(); r.test('dlaczego niebo jest niebieskie'); r.lastIndex = 0; } return void setTimeout(dalej, 16); } const k = kroki.shift(); if (!k) return; try { k(); } catch { /* to tylko rozgrzewka */ } setTimeout(dalej, 250); }; dalej();
}

/** Co dziecko może teraz powiedzieć: napisy z przycisków, a przy pytaniu „tak czy nie” także same „Tak” i „Nie”. null: czekamy na coś własnego (imię, notatkę, żart), tam niczego nie podpowiadamy. */
export function coTeraz(c) {
  if (['imie', 'kal', 'twoja'].includes(c?.typ)) return null; const w = c?.wybor || [], l = w.map((x) => x.n), ma = (s) => l.some((n) => n.startsWith(s));
  return [...(w.some((x) => x.tak) && !ma('Tak') ? ['Tak'] : []), ...(w.some((x) => x.nie) && !ma('Nie') ? ['Nie'] : []), ...l];
}

const magazyn = { ram: {}, wez() { try { return JSON.parse(localStorage.getItem('pandziczek') || 'null') || this.ram; } catch { return this.ram; } }, daj(d) { this.ram = d; try { localStorage.setItem('pandziczek', JSON.stringify(d)); } catch { /* okno prywatne: zostaje w pamięci */ } }, czysc() { this.ram = {}; try { localStorage.removeItem('pandziczek'); } catch { /* nic */ } } };
async function skrotPinu(pin, sol) {
  const b = new TextEncoder(); if (!globalThis.crypto?.subtle) return null;
  const k = await crypto.subtle.importKey('raw', b.encode(pin), 'PBKDF2', false, ['deriveBits']), w = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: b.encode(sol), iterations: 210000 }, k, 256);
  return [...new Uint8Array(w)].map((x) => x.toString(16).padStart(2, '0')).join('');
}
const losowaSol = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (x) => x.toString(16).padStart(2, '0')).join('');
const USTAWIENIA = { wiek: 6, jezyk: 'pl', limitMin: 10, dziennieMin: 30, wariant: 'auto', napisy: true, spokojnie: false, mikrofon: false, sluchaDalej: false, ton: 1.16, tempo: 1, ai: false, zgoda: 'tu' };      // zgoda: gdzie dorosły zatwierdza odpowiedzi AI, 'tu' albo 'rodzic' (tylko na telefonie rodzica, lacze.js)
const CZEKAM_NA_DOROSLEGO_S = 90;
export class Sam extends EventTarget {
  /** wolnoBezPinu: tylko strona testowa z linku, gdzie dorosły może świadomie pominąć PIN. ucho: słuch w samym telefonie (ucho.js), tylko w wydaniu dla rodzin. glos i rozum: własny głos i AI w aplikacji na Androida (glos-telefon.js, rozum-telefon.js). */
  constructor({ wolnoBezPinu = false, ucho = null, glos = null, rozum = null } = {}) {
    super(); this.rodzaj = 'sam'; this.wolnoBezPinu = wolnoBezPinu; this.jest = true; this.z = magazyn.wez(); this.koniecO = 0; this.pinNaChwile = ''; this.wlasny = glos; this.rozum = rozum; this.zgoda = null; this.nrZgody = 0; this.rozmawiali = null; this.wazne = this.z.wazne || null;
    this.dzieci = new Dzieci(this.z.dzieci, (d) => { this.z = { ...this.z, dzieci: d }; magazyn.daj(this.z); });
    globalThis.addEventListener?.('storage', (e) => { if (e.key !== 'pandziczek') return; this.z = magazyn.ram = JSON.parse(e.newValue || '{}'); if (+this.wazne?.kiedy !== +this.z.wazne?.kiedy) { this.wazne = this.z.wazne || null; this.#nadaj('znak'); } const d = new Dzieci(this.z.dzieci); this.dzieci.lista = d.lista; this.dzieci.ktory = d.ktory; this.stan.ust = { ...USTAWIENIA, ...this.z.ust, ...this.#zProfilu() }; Object.assign(this.stan, { maPin: !!this.z.pin, dzieci: d.lista.length }); });      // to samo w karcie i w ikonce: kto zapisał ostatni, ten nie kasuje drugiemu
    const u = { ...USTAWIENIA, ...this.z.ust, ...this.#zProfilu() };
    this.stan = { stan: 'spi', zostaloS: 0, dlugoscS: 0, wariant: this.#wariant(u), maPin: !!this.z.pin, dzieci: this.dzieci.lista.length, znaDom: !!this.z.dom, ust: u, mozliwosci: { sluch: 'brak', glos: 'tablet', model: false } };
    setInterval(() => this.#tik(), 1000); if (glos) glos.imiona = () => this.dzieci.lista.flatMap((d) => [d.wolacz, d.imie]); this.ucho = ucho; ucho?.addEventListener('zmiana', () => { this.stan.mozliwosci.sluch = ucho.stan; this.#nadaj('ucho', ucho.stan); }); ucho?.sprawdz().catch(() => {});
  }
  #wariant(u) { return u.wariant === 'auto' ? (swieta() ? 'swiateczny' : 'zwykly') : u.wariant; }
  #zProfilu() { const d = this.dzieci.teraz(); return d ? { wiek: d.wiek, jezyk: d.jezyk } : { jezyk: 'pl' }; }
  get profile() { return this.dzieci.json(); }
  async dziecko(co, d = {}) { const w = polecenie(this.dzieci, { co, ...d }); if (!w.ok) throw new BladApi(w.blad, 400); this.stan.dzieci = this.dzieci.lista.length; Object.assign(this.stan.ust, this.#zProfilu()); this.#nadaj('stan', { ...this.stan }); return this.profile; }
  /** Zdanie spoza mózgu Pandziczka (na przykład wiadomość od rodzica) powiedziane tym samym głosem. */
  mowa(o) { return this.#porcje(o); }
  /** Słowa, które dziecko dyktuje do rodzica, też mogą być wołaniem o pomoc. Wtedy pomaga ta sama ochrona co w rozmowie. null: zwykła wiadomość. */
  powazneSlowa(tekst) { const o = sprawdzWejscie(tekst); if (!o?.powazne) return null; this.#znak(dlaRodzica(o)); return this.#porcje(o); }
  /** Znak dla dorosłego zostaje w telefonie, dopóki dorosły go nie przeczyta, także po zamknięciu strony. Jest w nim tylko dzień i godzina, bez słów dziecka. */
  #znak(w) { this.wazne = w; this.#zapisz({ wazne: w || undefined }); if (w) this.#nadaj('wazne', w); this.#nadaj('znak'); }
  async przedstawienie() { return przedstawienie(true, (o) => this.#porcje(o)); }
  #dzis() { return new Date().toDateString(); }
  #zuzyte() { return this.z.dzien === this.#dzis() ? this.z.sekundy || 0 : 0; }
  /** Ile sekund zabawy zostało na dziś. Rodzic może ze swojego telefonu dołożyć coś ponad limit, tylko na ten jeden dzień. */
  #naDzis() { const { dziennieMin: d } = this.stan.ust, e = this.z.ekstra; return d ? d * 60 + (e?.dzien === this.#dzis() ? e.s : 0) - this.#zuzyte() : Infinity; }
  #doloz(ile) { const e = this.z.ekstra; if (ile > 0 && Number.isFinite(ile)) this.#zapisz({ ekstra: { dzien: this.#dzis(), s: (e?.dzien === this.#dzis() ? e.s : 0) + Math.ceil(ile) } }); }
  #nadaj(n, d) { this.dispatchEvent(new CustomEvent(n, { detail: d })); }
  polacz() { /* nie ma z czym: wszystko jest na tablecie */ }
  zostaloS() { return this.stan.stan === 'aktywna' ? Math.max(0, (this.koniecO - performance.now()) / 1000) : 0; }
  #tik() {
    if (this.stan.stan !== 'aktywna') return; this.z = { ...this.z, dzien: this.#dzis(), sekundy: this.#zuzyte() + 1 }; if (this.z.sekundy % 15 === 0) magazyn.daj(this.z);
    const s = this.zostaloS(); if (s <= 0) return this.#usnij('czas'); if (s <= 60 && !this.ostrzezone && this.stan.dlugoscS >= 120) { this.ostrzezone = true; this.mozg.ostatniaMinuta = true; this.#nadaj('minuta'); }
  }
  #usnij(powod) { if (this.stan.stan !== 'aktywna') return; const p = powod === 'pozegnanie' ? null : this.mozg.pozegnanie(); this.stan.stan = 'spi'; this.mozg = null; this.#rozstrzygnij({ co: 'przerwane' }); this.rozmawiali = null; this.#drzemka(); magazyn.daj(this.z); this.#nadaj('stan', { ...this.stan, powod, ...(p ? { odp: this.#porcje(p) } : {}) }); }
  /** Gdy nikt się nie bawi, słuch i AI po chwili oddają pamięć telefonu. */
  #drzemka() { if (!this.ucho && !this.rozum) return; clearTimeout(this.drzemie); this.drzemie = setTimeout(() => { if (this.stan.stan !== 'aktywna') { this.ucho?.uspij(); this.rozum?.uspij(); } }, 20000); }
  /** Cała wypowiedź jednym głosem: własnym tylko wtedy, gdy umie on powiedzieć każde jej zdanie. Dwa głosy na zmianę brzmiałyby jak dwie osoby. */
  #mow(l, jezyk = '') { const moj = !!this.wlasny && l.every((t) => this.wlasny.ma(t, jezyk)); return l.map((t) => (moj ? { t, g: { t, jezyk } } : { t })); }
  #porcje(o) { if (!o) return o; const obcy = o.powazne && o.tlum ? this.#mow(porcje(o.tlum.t), o.tlum.j) : []; return { ...o, porcje: this.#mow(porcje(o.tekst)), ...(o.ekran?.mow ? { ekran: { ...o.ekran, mow: this.#mow(o.ekran.mow) } } : {}), ...(obcy[0]?.g ? { tlum: { ...o.tlum, porcje: obcy } } : {}), ...(o.potem ? { potem: this.#porcje(o.potem) } : {}) }; }
  async tura(d, odbierz, signal = null) {
    if (this.stan.stan !== 'aktywna') return odbierz({ typ: 'spi' }); const m = this.mozg, moze = d.tekst ? this.moze : null, t0 = performance.now(); this.moze = null; m.zatwierdza = this.maAI(); m.maModel = m.zatwierdza && this.poAI; this.poAI = false;       // „A dlaczego?” zaraz po odpowiedzi AI też należy do AI
    let o = d.co === 'start' ? m.przywitanie(d.nazwa) : d.co === 'zabawa' ? m.zacznij(d.nazwa) : d.co === 'cisza' ? m.nieSlysze() : d.co === 'minuta' ? m.zarazKoniec() : Number.isInteger(d.wybor) ? m.wybierz(d.wybor) : m.odpowiedz(d.tekst || '', moze, d.nazwa) || m.awaryjnie(d.tekst || '');
    if (o.ogolna && d.tekst && this.maAI() && !(o = await this.#zAI(d.tekst, o, odbierz, signal))) return odbierz({ typ: 'przerwane' });
    m.maModel = false; m.powiedziane(o); this.poAI = o.zrodlo === 'model'; const w = dlaRodzica(o); if (w) this.#znak(w); odbierz({ typ: 'odpowiedz', odp: this.#porcje(o), czasy: { razemMs: performance.now() - t0 } }); if (o.koniec) this.#usnij('pozegnanie');
    this.rozmawiali = d.tekst && !o.prywatne && !o.powazne && !o.czyscKontekst && !m.byloPowazne ? [d.tekst.slice(0, 200), o.tekst.replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, '$1').slice(0, 200)] : null;
  }

  // ---- AI w samym telefonie: odzywa się tylko tam, gdzie Pandziczek nie ma nic gotowego, a każdą odpowiedź najpierw widzi dorosły
  maAI() { return !!this.rozum?.gotowy && this.stan.ust.ai && this.stan.ust.jezyk !== 'de' && (this.stan.ust.zgoda !== 'rodzic' || !!this.lacze?.polaczony); }       // gdy zatwierdza tylko telefon rodzica, bez niego AI milczy
  /** Zwraca odpowiedź do powiedzenia; zapas, gdy AI zawiodło; null, gdy dziecko w tym czasie zajęło się czymś innym. */
  async #zAI(tekst, zapas, odbierz, signal) {
    const m = this.mozg, zywa = () => !signal?.aborted && this.mozg === m && this.stan.stan === 'aktywna', stop = () => { this.rozum.przerwij(); this.#rozstrzygnij({ co: 'przerwane' }); }; signal?.addEventListener('abort', stop, { once: true });
    const { wiek } = this.stan.ust, fakty = faktyDo(tekst, wiek), z = { tekst, fakty, poprzednio: this.rozmawiali, wiek, pytania: m.wolnoPytac() };
    try {
      odbierz({ typ: 'mysli', odp: this.#porcje({ tekst: MYSLE[this.nrZgody % MYSLE.length], nastroj: 'pogoda' }) }); let w = null; try { w = await uloz(this.rozum, z); } catch { /* AI zawiodło: zostaje gotowa odpowiedź */ }
      if (!zywa()) return null; if (!w) return zapas;
      const d = await new Promise((ok) => {
        const id = 'ai' + ++this.nrZgody, t = setTimeout(() => this.#rozstrzygnij({ co: 'brak' }), CZEKAM_NA_DOROSLEGO_S * 1000); this.zgoda = { id, tekst: w.tekst, z, proba: 1, ok: (x) => { clearTimeout(t); ok(x); } };
        this.#nadaj('zgoda', { id, pytanie: tekst, odpowiedz: w.tekst, fakty });
        odbierz({ typ: 'czeka-na-rodzica', id, tutaj: this.stan.ust.zgoda !== 'rodzic', pytanie: tekst, odpowiedz: w.tekst, fakty, odp: this.#porcje({ tekst: PYTAM, nastroj: 'pogoda' }) });
      });
      if (!zywa()) return null; m.czeka = null; m.echo = null; m.pytanPodRzad = 0;
      if (d.co !== 'powiedz') return { tekst: ZAMIAST[d.co] || ZAMIAST.pomin, nastroj: 'pogoda', gest: 'glowka', zrodlo: 'rodzic' };
      const [nastroj, gest] = nastrojZ(d.tekst); m.pytanPodRzad = /\?$/.test(d.tekst) ? 1 : 0; return { tekst: d.tekst, nastroj, gest, zrodlo: 'model' };
    } finally { signal?.removeEventListener('abort', stop); }
  }
  #rozstrzygnij(d) { const o = this.zgoda; this.zgoda = null; if (o) { o.ok(d); this.#nadaj('zgoda', null); } }
  /** Dorosły zdecydował: powiedz, inaczej albo pomin. */
  async decyzja(id, co) {
    const o = this.zgoda; if (!o || o.id !== id) throw new BladApi('juz-po-wszystkim', 409);
    if (co === 'powiedz') this.#rozstrzygnij({ co, tekst: o.tekst }); else if (co === 'pomin') this.#rozstrzygnij({ co });
    else { const w = await uloz(this.rozum, { ...o.z, proba: o.proba }).catch(() => null); o.proba += 2; if (this.zgoda === o) { if (w) { o.tekst = w.tekst; o.id = 'ai' + ++this.nrZgody; } this.#nadaj('zgoda', { id: o.id, pytanie: o.z.tekst, odpowiedz: o.tekst, fakty: o.z.fakty }); } return { ok: !!w, id: o.id, odpowiedz: o.tekst }; }
    return { ok: true };
  }
  /** Dzisiejszy czas zabawy na tym urządzeniu, w minutach. */
  minutyDzis() { return Math.round(this.#zuzyte() / 60); }
  /** Zapas, gdy w środku zabawy zniknie domowy komputer: ta sama zabawa, ten sam czas do końca. */
  przejmij(stan, sekundy) { this.zapas = true; this.z = { ...magazyn.wez(), ...this.z, ...((({ pin, sol }) => (pin ? { pin, sol } : {}))(magazyn.wez())) }; this.stan.maPin = !!this.z.pin; Object.assign(this.stan, { ...stan, stan: 'aktywna', dlugoscS: stan.dlugoscS }); this.koniecO = performance.now() + sekundy * 1000; this.mozg ||= new Mozg({ wiek: stan.ust.wiek, wariant: stan.wariant, jezyk: stan.ust.jezyk }); }
  /** Nagranie zostaje w telefonie: słucha go nasz własny program w osobnym wątku. moze: zdanie, o które trzeba dopytać („Dobrze słyszę…?”). */
  async sluch(wav) { this.moze = null; if (!this.maSluch()) return ''; const c = this.mozg?.czeka, w = await this.ucho.rozpoznaj(wav, { drugi: this.stan.ust.jezyk === 'de' ? 'de' : '', teraz: coTeraz(c) }); this.moze = w.moze || null; return w.tekst.slice(0, 400); }
  maSluch() { return !!this.ucho?.gotowe && this.stan.ust.mikrofon; }
  async glos(g) { return (g && this.wlasny?.daj(g.t, { jezyk: g.jezyk, tempo: this.stan.ust.tempo })) || null; } cisza() { this.wlasny?.przerwij(); } przerwij() { this.#rozstrzygnij({ co: 'przerwane' }); } async koniec() { this.#usnij('dziecko'); } pomiar() {}

  async wejdz(pin) {
    const t = Date.now(), { bledy = 0, blokada = 0 } = this.z, czekaj = (doo) => { throw new BladApi('pin-czekaj', 403, { czekajS: Math.ceil((doo - t) / 1000) }); }; if (t < blokada) czekaj(blokada);
    if (!this.z.pin && !this.pinNaChwile) throw new BladApi('brak-pinu', 403);
    if (this.z.pin ? (await skrotPinu(pin, this.z.sol)) === this.z.pin : pin === this.pinNaChwile) { if (bledy) this.#zapisz({ bledy: 0, blokada: 0 }); return { ok: true }; }
    const n = bledy + 1, doo = n >= 5 ? t + 60e3 * Math.min(15, 2 ** (n - 5)) : 0; this.#zapisz({ bledy: n, blokada: doo });                     // licznik przeżywa odświeżenie strony
    if (doo) czekaj(doo); throw new BladApi('pin-zly', 403, { zostalo: 5 - n });
  }
  /** PIN sprawdzony przez domowy komputer obowiązuje też bez sieci: dziecko nie ustawi sobie własnego. Zostaje tylko skrót z solą. */
  static async tenSamPin(pin) { const sol = losowaSol(), s = await skrotPinu(pin, sol).catch(() => null); if (!s) return false; magazyn.daj({ ...magazyn.wez(), sol, pin: s, dom: true }); return true; }
  /** Zapisujemy tylko skrót z solą. Gdy przeglądarka nie umie go policzyć, PIN zostaje w pamięci do zamknięcia strony i nigdzie się nie zapisuje. */
  async nowyPin(pin) { const sol = losowaSol(), s = await skrotPinu(pin, sol).catch(() => null); this.stan.maPin = true; if (!s) { this.pinNaChwile = pin; return; } this.#zapisz({ sol, pin: s, bezPinu: false }); }
  #zapisz(d) { this.z = { ...this.z, ...d }; magazyn.daj(this.z); }
  /** Zapamiętuje numer wersji. Prawda, gdy od ostatniego razu weszła nowa: wtedy dorosły dowie się, co się zmieniło. */
  nowaWersja(w) { const byla = this.z.wersja, ktosBywal = Object.keys(this.z).length > 0; if (byla === w) return false; this.#zapisz({ wersja: w }); return ktosBywal; }
  get bezPinu() { return this.wolnoBezPinu && !!this.z.bezPinu && !this.stan.maPin; }
  pominPin() { if (this.wolnoBezPinu && !this.stan.maPin) this.#zapisz({ bezPinu: true }); }
  /** ponadLimit: rodzic zdecydował o tych minutach na swoim telefonie, więc dzisiejszy limit rośnie, jeśli trzeba. */
  async sesja(co, minuty, { ponadLimit = false } = {}) {
    if (co === 'koniec') { this.#usnij('rodzic'); return { ok: true }; } if (ponadLimit) this.#doloz(this.zostaloS() + minuty * 60 - this.#naDzis()); const dzien = this.#naDzis();
    if (co === 'przedluz') {
      if (this.stan.stan !== 'aktywna') throw new BladApi('brak-sesji', 409); const wiecej = Math.min(minuty * 60, dzien - this.zostaloS()); if (wiecej < 30) throw new BladApi('limit-dzienny', 409);
      this.koniecO += wiecej * 1000; this.stan = { ...this.stan, zostaloS: this.zostaloS(), dlugoscS: this.stan.dlugoscS + wiecej }; this.ostrzezone = false; this.mozg.ostatniaMinuta = false; this.#nadaj('stan', { ...this.stan, powod: 'przedluzona' }); return { ok: true, sekundy: wiecej };
    }
    if (dzien < 60) throw new BladApi('limit-dzienny', 409);
    const s = Math.min(dzien, minuty * 60); this.stan = { ...this.stan, stan: 'aktywna', zostaloS: s, dlugoscS: s, wariant: this.#wariant(this.stan.ust) }; this.koniecO = performance.now() + s * 1000; this.ostrzezone = false; if (this.maSluch()) this.ucho.obudz().catch(() => {}); if (this.maAI()) this.rozum.obudz();       // uszka i AI budzą się w czasie powitania
    this.mozg = new Mozg({ wiek: this.stan.ust.wiek, wariant: this.stan.wariant, dzieci: this.dzieci }); this.#nadaj('stan', { ...this.stan, powod: 'start' }); return { ok: true, sekundy: s };
  }
  wyjdz() { this.#drzemka(); } przeczytane() { this.#znak(null); } async ustaw(u) { const d = this.dzieci.teraz(); if (d && 'wiek' in u) this.dzieci.zmien(d.id, { wiek: u.wiek }); this.stan.ust = { ...this.stan.ust, ...u }; this.stan.wariant = this.#wariant(this.stan.ust); this.z = { ...this.z, ust: { ...this.z.ust, ...u } }; magazyn.daj(this.z); this.#nadaj('stan', { ...this.stan }); }
  /** Usuwa PIN, profile, ważne dni i ustawienia. Przy zapomnianym PIN-ie zostaje dzisiejszy czas, żeby nie dało się tak obejść limitu. */
  wyczysc({ zostawCzas = false } = {}) {
    this.#nadaj('czyste', { zapomnianyPin: zostawCzas }); const { dzien, sekundy } = this.z; this.dzieci.wyczysc(); magazyn.czysc(); this.z = {}; this.pinNaChwile = ''; const { wazne } = this; this.wazne = null; if (zostawCzas) { if (dzien) this.#zapisz({ dzien, sekundy }); if (wazne) this.#znak(wazne); } this.#nadaj('znak');
    this.mozg = null; const ust = { ...USTAWIENIA }; this.stan = { ...this.stan, stan: 'spi', zostaloS: 0, dlugoscS: 0, maPin: false, dzieci: 0, znaDom: false, ust, wariant: this.#wariant(ust) }; this.#nadaj('stan', { ...this.stan });
  }
}
