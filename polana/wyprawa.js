import { rytmNagrania } from '../prozodia.js';

// Zamknięty scenariusz. Także samodzielny plik przechodzi kontrolę treści przy pakowaniu.
export const kwestie = {
  brawo: 'Właśnie! Brakuje jednego. Gdzie się schował?',
  wiecej: 'Spójrz, tu jest miejsce tylko na jednego.',
  uszy2: 'Zajączek wskazuje drogę uszkiem!',
  lapka: 'Piątka! A teraz twoja kolej.',
  ucho: 'Trafisz w moje różowe słuchawki?',
  sprobuj: 'Najpierw ja, potem ty. Przybij mi piątkę!',
  dobre: 'Dwa i jeden. Razem trzy świetliki!',
  wzor: 'Teraz twoja kolej. Powtórz cztery skoki.',
  gwiazdki: 'Popatrz! Gwiazdki wracają na kocyk.',
  pokaz: 'Zobacz, podświetlę ci następny grzybek.',
  psik: 'Apsik! Zdmuchnąłem gwiazdki z kocyka Zajączka!',
  szukaj: 'Świetliki pomogą nam je znaleźć. Dotknij świetlika!',
  raz: 'Jeden! Łaskocze mnie w nos.',
  dwa: 'Są dwa. Ilu brakuje do trzech?',
  trzy: 'Jeszcze jeden i mamy trzy!',
  uszy: 'Zajączku, ale ci uszko podskakuje!',
  skok: 'Hop! Prawie dotknąłem chmur!',
  slady: 'Patrz na Zajączka. Zapamiętaj, jak skacze!',
  teraz: 'Teraz my! Dotknij grzybków w tej samej kolejności.',
  dobrze: 'Tak! Co dalej?',
  pomoc: 'Oj, pomyliłem łapki. Zajączku, pokaż nam jeszcze raz!',
  dalej: 'A gdyby tak powtórzyć ten wzór? Co będzie dalej?',
  gwiazda: 'Wyskoczyła gwiazdka! Zanieśmy ją do domku.',
  dom: 'Dotknij drzwi. Tam czeka kocyk!',
  wybor: 'Co wyszyjemy na kocyku? Serce czy księżyc?',
  serce: 'Serduszko! Zobacz, jak pięknie świeci!',
  ksiezyc: 'Księżyc! Wygląda jak złoty rogalik.',
  koniec: 'Zajączek już śpi. Dobranoc, Zajączku.',
  baw: 'A w domu możesz wystukać nasz wzór palcami.',
  licz: 'Policzmy świetliki razem!',
  kocyk: 'Teraz gwiazdki ogrzeją Zajączka.',
};

// Dwa różne znaki, trzy w dowolnej kolejności, wreszcie samodzielne
// znalezienie następnego elementu powtarzającego się motywu.
export class Wyprawa {
  constructor(wiek, wariant=0) {
    this.wiek=wiek;
    this.etap='szukaj';
    this.czas=0;
    this.krok=0;
    this.pomylki=0;
    this.wybor=null;
    this.pole=-1;
    this.skad=-1;
    this.skok=0;
    const k=wariant%3, a=k, b=(k+2)%3, c=(k+1)%3;
    this.wzor=wiek<=5?[a,b]:wiek<=8?[b,a,c]:[a,c,c,b,a,c,c,b];
    this.odpowiedz=wiek>=9?[a,c,c,b]:this.wzor;
  }
  get zagadka(){return this.etap==='pokaz'||this.etap==='powtorz';}
  get scena(){return this.etap==='liczenie'||this.zagadka||this.etap==='wybor'||this.etap==='sen';}
  zmien(etap) {
    this.etap=etap;
    this.czas=0;
    this.pole=this.skad=-1;
    this.skok=0;
  }
  pokaz() {
    this.zmien('pokaz');
    this.krok=0;
    this.indeks=0;
  }
  rusz(dt) {
    this.czas+=dt;
    this.skok=Math.max(0,this.skok-dt);
    if(this.etap!=='pokaz'||this.czas<.95+this.indeks*(this.wiek<=5?1.12:.84)) return;
    if(this.indeks===this.wzor.length) {
      this.zmien('powtorz');
      return 'teraz';
    }
    this.skad=this.pole;
    this.pole=this.wzor[this.indeks++];
    this.skok=.57;
    return 'hop';
  }
  dotknij(n) {
    if(this.etap!=='powtorz'||this.skok>0) return;
    if(n!==this.odpowiedz[this.krok]) {
      this.pomylki++;
      this.pokaz();
      return 'pomoc';
    }
    this.skad=this.pole;
    this.pole=n;
    this.krok++;
    this.skok=.52;
    if(this.krok===this.odpowiedz.length) {
      this.etap='gwiazda';
      this.czas=0;
      return 'gwiazda';
    }
    return 'dobrze';
  }
  get wskazowka() {
    if(this.etap!=='powtorz') return -1;
    return this.pomylki>0||this.wiek<=5 ? this.odpowiedz[this.krok] : -1;
  }
  uzupelnij(n) {
    if(this.etap!=='liczenie') return;
    if(n===1) {this.zmien('szukaj');return 'brawo';}
    this.podpowiedz=true;
    return 'wiecej';
  }
  wyszyj(znak) {
    if(this.etap!=='wybor'||!['serce','ksiezyc'].includes(znak)) return false;
    this.wybor=znak;
    this.zmien('sen');
    return true;
  }
}

// Jeden głos na całą rozgrywkę. Ten sam podział na zdania, tempo i oddechy
// co przy rozmowie. Nie zmieniamy lektora w środku wypowiedzi po błędzie pliku.
export function glosPolany({pol, glos, porcje, ustawUsta}) {
  const tryb=pol.stan.mozliwosci.glos;
  const dom=pol.rodzaj==='dom'&&['dziala','startuje'].includes(tryb);
  const wlasny=dom||!!pol.wlasny?.dziala;
  let tura=0;
  return {
    odblokuj(){if(tryb!=='wylaczony')glos.odblokuj();},
    dostepny:()=>tryb!=='wylaczony'&&(wlasny||glos.maTablet()),
    async mow(tekst,usta,klucz) {
      if(tryb==='wylaczony'||!Object.hasOwn(kwestie,klucz)||tekst!==kwestie[klucz])return;
      const nr=++tura;
      const trwa=()=>nr===tura&&pol.stan.stan==='aktywna';
      if(!trwa())return;
      const {ton,tempo}=pol.stan.ust;
      const zdania=porcje(tekst);
      const odpowiedz=dom ? await pol.mowaPolany(klucz) : wlasny ? pol.mowa({tekst}) : null;
      if(!trwa())return;
      const lista=odpowiedz?.porcje;
      if(wlasny && (lista?.length!==zdania.length||!zdania.every((t,i)=>lista[i]?.t===t&&lista[i].g)))return;
      ustawUsta(usta);
      try {
        for(const [i,t] of zdania.entries()) {
          const dane=wlasny ? await pol.glos(lista[i].g) : null;
          if(!trwa()||(wlasny&&!dane))return;
          const dalej=i+1<zdania.length;
          if(!await glos.powiedz(t,dane,{ton,tempo,dalej,tylkoNagranie:wlasny})||!trwa())return;
        }
      } finally {
        if(nr===tura)ustawUsta(null);
      }
    },
    stop(){
      tura++;
      ustawUsta(null);
      glos.stop();
      pol.cisza?.();
    }
  };
}

// W prywatnym pliku można osadzić nagrania. Po wybraniu takiego pliku
// brak danej kwestii oznacza napisy, bez zastępowania jej innym głosem.
export function opowiadacz({dzwiek, telefon, napis, nagrania}) {
  let numer=0, zrodlo, id, poczatek, czeka=[], bufor, sila=0, glos, czynny=true;
  let gotowe=0, teraz=0, gra=false, pauza=false, mowiono=false;
  function cisza() {
    numer++;
    if(zrodlo) {zrodlo.onended=null; zrodlo.stop(); zrodlo=null;}
    if(mowiono) telefon?.stop();
    mowiono=false;
    gra=false; bufor=null; sila=0;
  }
  function powiedz(klucz) {
    const n=++numer;
    const tekst=kwestie[klucz];
    id=klucz;
    napis(tekst);
    gotowe=teraz+Math.max(2.15,tekst.length/14+.48);
    const koniec=()=>{
      if(n!==numer) return;
      zrodlo=bufor=null;
      gra=mowiono=false; sila=0;
      gotowe=Math.max(gotowe,teraz+.34);
    };
    if(!czynny) return;
    const plik=nagrania?.[glos]?.[klucz], ctx=plik&&dzwiek();
    if(ctx) {
      gra=true;
      const bajty=Uint8Array.from(atob(plik),x=>x.charCodeAt(0));
      ctx.decodeAudioData(bajty.buffer).then(b=>{
        if(n!==numer) return;
        bufor=rytmNagrania(ctx,b,tekst);
        zrodlo=ctx.createBufferSource();
        zrodlo.buffer=bufor;
        zrodlo.connect(ctx.destination);
        zrodlo.onended=koniec;
        poczatek=ctx.currentTime;
        zrodlo.start();
      }).catch(koniec);
    } else if(!nagrania&&telefon?.dostepny()) {
      gra=mowiono=true;
      telefon.mow(tekst,s=>{if(n===numer) sila=s;},klucz).then(koniec,koniec);
    }
  }
  function mow(...lista) {
    cisza();
    czeka=lista;
    gotowe=0;
    if(!pauza&&czeka.length) powiedz(czeka.shift());
  }
  return {
    mow,
    liczenie(klucz){
      // Dokończ rozpoczęte liczenie. Jeśli odpowiedź już padła, nie zadawaj
      // czekającego pytania ani nie powtarzaj podpowiedzi po poprawce.
      if(gra&&(id==='raz'||id==='dwa'||id==='brawo')) czeka=[klucz];
      else mow(klucz);
    },
    dobranoc(haft){
      if(haft) mow(haft,'koniec');
      else if(!this.zajety) mow('koniec');
    },
    dodaj(...lista){czeka.push(...lista);},
    usun(){cisza();czeka=[];id=null;},
    wybierz(g){glos=g;},
    wlacz(tak){czynny=tak;if(!tak)cisza();else if(id&&!pauza)powiedz(id);},
    przerwa(tak){
      if(pauza===tak) return;
      pauza=tak;
      if(tak) {
        if(id&&gra) czeka.unshift(id);
        id=null;cisza();gotowe=0;
      }
    },
    get zajety(){return gra||czeka.length>0||gotowe>teraz;},
    get slowo(){return id;},
    krok(dt){
      if(pauza)return 0;
      teraz+=dt;
      if(!gra&&teraz>=gotowe) {
        if(czeka.length) powiedz(czeka.shift());
        else if(id) {id=null; napis('');}
      }
      if(bufor&&zrodlo){
        const a=bufor.getChannelData(0), i=Math.max(0,Math.floor((zrodlo.context.currentTime-poczatek)*bufor.sampleRate));
        let s=0;
        for(let j=i;j<Math.min(a.length,i+560);j+=4)s+=a[j]*a[j];
        sila=Math.min(1,Math.sqrt(s/140)*8.5);
      }
      return sila;
    }
  };
}
