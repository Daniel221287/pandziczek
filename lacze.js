// Telefon dziecka rozmawia z telefonem rodzica (tylko aplikacja na Androida, android/…/Lacze.java). Bez serwera: w domu przez Wi-Fi, dalej przez Tailscale.
// Ten plik tłumaczy to, co dzieje się w zabawie, na wiadomości dla rodzica, i odwrotnie. Co wolno wysłać, pilnuje wspolne/lacze.js.
import { WERSJA } from './wersja.js';
import { czystyNumer, czystyPodpis, wazneZdalnie, zDziecka, zRodzica } from './wspolne/lacze.js';

const KLUCZ = 'pandziczek-rodzice', CO_ILE_S = 20, CO_ILE_ZNAK_MS = 120000;
const magazyn = { ram: {}, wez() { try { return JSON.parse(localStorage.getItem(KLUCZ) || 'null') || this.ram; } catch { return this.ram; } }, daj(d) { this.ram = d; try { localStorage.setItem(KLUCZ, JSON.stringify(d)); } catch { /* zostaje w pamięci */ } } };
export const laczeTelefonu = () => { try { const m = globalThis.PandziczekLacze; return m ? new Lacze(m) : null; } catch { return null; } };
const nowyId = () => 'o' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);

export class Lacze extends EventTarget {
  constructor(m) { super(); this.m = m; this.podpisy = magazyn.wez(); this.poczta = []; this.kod = ''; this.sam = null; this.prosi = 0; this.znakO = -Infinity; globalThis.__pandziczekLacze = (co, d) => this.#zdarzenie(co, d); this.#odswiez(); }
  #nadaj(n, d) { this.dispatchEvent(new CustomEvent(n, { detail: d })); }
  #odswiez() { try { this.s = JSON.parse(this.m.stan()); } catch { this.s = { rodzice: [], listy: [] }; } for (const l of this.s.listy || []) this.#list(l); }
  /** Sparowane telefony: [{ id, polaczony, od, numer }]. */
  get rodzice() { return (this.s.rodzice || []).map((r) => ({ ...r, od: this.podpisy[r.id]?.od || 'Rodzic', numer: this.podpisy[r.id]?.numer || '' })); }
  get polaczony() { return (this.s.rodzice || []).some((r) => r.polaczony); }
  od(id) { return this.rodzice.find((r) => r.id === id)?.od || 'Rodzic'; }
  /** Do kogo da się zadzwonić z tego urządzenia. */
  get dzwoni() { return this.s.dzwoni ? this.rodzice.filter((r) => r.numer) : []; }
  zadzwon(id) { const n = this.rodzice.find((r) => r.id === id)?.numer; return !!n && this.m.dzwon(n); }

  // ---- wysyłanie: każda wiadomość przechodzi przez ten sam filtr, który ma telefon rodzica
  #wszystkim(o) { const w = zDziecka(o); return w ? this.m.wyslij('', JSON.stringify(w)) : 0; }
  #list1(id, o) { const w = zDziecka(o); if (w) this.m.naPewno(id, JSON.stringify(w)); }
  odpisz(id, tekst, na = '') { this.#list1(id, { t: 'odpowiedz', na, tekst, kiedy: Date.now() }); }
  popros() { this.prosi = Date.now(); this.#wszystkim({ t: 'prosba' }); }
  niePros() { if (this.prosi) { this.prosi = 0; this.#wszystkim({ t: 'prosba-koniec' }); } }
  /** Pandziczek przeczytał wiadomość na głos. */
  przeczytana(w) { this.poczta = this.poczta.filter((x) => x !== w); this.m.odebrane(String(w.nr)); this.#list1(w.rodzic, { t: 'przeczytane', id: w.id }); this.#nadaj('zmiana'); }

  // ---- parowanie: tylko z okna dorosłego, po PIN-ie
  szukaj(tak) { this.kod = ''; this.m.szukaj(tak); }
  paruj(adres) { this.kod = ''; return this.m.paruj(adres); }
  zgoda(tak) { this.m.zgoda(tak); }
  /** Drugi telefon dowiaduje się o tym od razu, jeśli jest połączony. */
  odlacz(id) { this.m.wyslij(id, JSON.stringify({ t: 'odlaczony' })); this.#zapomnij(id); }
  #zapomnij(id) { this.m.odlacz(id); delete this.podpisy[id]; magazyn.daj(this.podpisy); this.poczta = this.poczta.filter((x) => x.rodzic !== id); this.#odswiez(); this.#poOdlaczeniu(); this.#nadaj('zmiana'); }
  /** Bez żadnego telefonu rodzica zgodę na odpowiedzi AI znowu daje dorosły tutaj. */
  #poOdlaczeniu() { if (!this.s.rodzice?.length && this.sam?.stan.ust.zgoda === 'rodzic') this.sam.ustaw({ zgoda: 'tu' }); }

  #list({ nr, id, tekst }) {
    const o = zRodzica(tekst); if (o?.t === 'wiadomosc') { if (!this.poczta.some((x) => x.nr === nr)) { this.poczta.push({ nr, rodzic: id, id: o.id, tekst: o.tekst, kiedy: o.kiedy }); this.#nadaj('poczta'); } return; }
    if (o?.t === 'kto') { this.podpisy = { ...this.podpisy, [id]: { od: czystyPodpis(o.od) || 'Rodzic', numer: czystyNumer(o.numer) } }; magazyn.daj(this.podpisy); this.#nadaj('zmiana'); }
    else if (o?.t === 'limit') { if (!this.sam) return; this.sam.ustaw({ dziennieMin: o.min }); } else if (o?.t === 'plan') { if (!this.sam) return; if (this.sam.dzieci.zmien(o.dla, { plan: o.plan }).ok) this.#stan(); } this.m.odebrane(String(nr));          // reszta listów jest dla nas niezrozumiała albo już zrobiona
  }
  #zdarzenie(co, d) {
    if (co === 'list') return this.#list(d); if (co === 'wiadomosc') { const o = zRodzica(d.tekst); return o && void this.#polecenie(o, d.id); }
    if (co === 'polaczenie') { this.#odswiez(); if (d.jest) { this.#stan(); this.#przypomnij(d.id); } else if (!this.polaczony) this.prosi = 0; return this.#nadaj('zmiana'); }
    if (co === 'sparowany') { this.#odswiez(); this.sam?.ustaw({ zgoda: 'rodzic' }); for (const r of this.rodzice) if (r.id !== d.id) this.#list1(r.id, { t: 'nowy', ile: this.rodzice.length, kiedy: Date.now() }); this.#nadaj('zmiana'); } if (co === 'kod') this.kod = d.kod; this.#nadaj('parowanie', { co, ...d });
  }

  /** Telefon rodzica po zerwaniu nie pamięta pytań. Dziecko nadal czeka, więc pytamy jeszcze raz. */
  #przypomnij(id) { const z = this.sam?.zgoda, w = z && zDziecka({ t: 'zgoda', id: z.id, pytanie: z.z.tekst, odpowiedz: z.tekst, fakty: z.z.fakty }); if (w) this.m.wyslij(id, JSON.stringify(w)); if (this.prosi) this.m.wyslij(id, JSON.stringify({ t: 'prosba' })); }

  // ---- połączenie z zabawą
  /** sam: zabawa w tym telefonie (polaczenie.js). */
  podepnij(sam) {
    this.sam = sam; sam.lacze = this; sam.addEventListener('stan', () => this.#stan()); sam.addEventListener('zgoda', ({ detail: z }) => this.#wszystkim(z ? { t: 'zgoda', ...z } : { t: 'zgoda-koniec' }));
    sam.addEventListener('wazne', ({ detail: w }) => { const t = performance.now(); if (!this.rodzice.length || t - this.znakO < CO_ILE_ZNAK_MS) return; this.znakO = t;      // dalszy ciąg tej samej sprawy: rodzic już wie, a treść znaku jest zawsze taka sama
      for (const r of this.rodzice) this.#list1(r.id, { t: 'wazne', tekst: wazneZdalnie(w.o), kiedy: Date.now() }); });
    sam.addEventListener('czyste', ({ detail: { zapomnianyPin } }) => { for (const r of this.rodzice) if (zapomnianyPin) this.#list1(r.id, { t: 'pin', kiedy: Date.now() }); else this.odlacz(r.id); });
    setInterval(() => { if (this.polaczony && sam.stan.stan === 'aktywna') this.#stan(); }, CO_ILE_S * 1000); this.#poOdlaczeniu(); this.#odswiez(); this.#stan();
  }
  #stan() {
    const s = this.sam; if (!s || !this.polaczony) return; const d = s.dzieci.teraz(), bawi = s.stan.stan === 'aktywna';
    this.#wszystkim({ t: 'stan', imie: d?.imie, znak: d?.znak, bawi, zostaloS: s.zostaloS(), dlugoscS: bawi ? s.stan.dlugoscS : 0, dzisMin: s.minutyDzis(), dzienMin: s.stan.ust.dziennieMin, ai: !s.rozum?.gotowy ? 'brak' : s.stan.ust.ai ? 'tak' : 'nie', zgodaTu: s.stan.ust.zgoda !== 'rodzic', postep: d, wersja: WERSJA });
  }
  async #polecenie(o, id) {
    if (o.t === 'odlaczony') return this.#zapomnij(id); const s = this.sam, od = this.od(id), trwa = s?.stan.stan === 'aktywna'; if (!s) return;
    try {
      if (o.t === 'start' || o.t === 'wiecej') { this.prosi = 0; await s.sesja(trwa ? 'przedluz' : 'start', o.min, { ponadLimit: true }); this.#nadaj('polecenie', { co: trwa ? 'wiecej' : 'start', od, min: o.min }); }
      else if (o.t === 'koniec') { if (trwa) await s.sesja('koniec'); } else if (o.t === 'nie-teraz') { this.niePros(); this.#nadaj('polecenie', { co: 'nie-teraz', od }); } else if (o.t === 'decyzja') await s.decyzja(o.id, o.co);
    } catch { /* pytanie już nieaktualne albo zabawa właśnie się skończyła: rodzic zobaczy to w stanie */ } this.#stan();
  }
  nowyId() { return nowyId(); }
}
