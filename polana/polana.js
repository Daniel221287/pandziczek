import { Vector3, PerspectiveCamera, Object3D } from './mat.js';
import { silnik, czytajGlb } from './silnik.js';
import { wyspa, animuj } from './wyspa.js';
import { Spacer, ogranicz, kat } from './spacer.js';

import { Wyprawa, opowiadacz } from './wyprawa.js';
import { teatr, pola } from './teatr.js';

const ikony={
  serce:'<path d="M12 21C9 18 2 14 2 8a5.6 5.6 0 0 1 10-3 5.6 5.6 0 0 1 10 3c0 6-7 10-10 13Z" fill="#ff6388" stroke="#bc2951" stroke-width="1.5"/>',
  ksiezyc:'<path d="M14 2A10 10 0 1 0 22 15 9 9 0 0 1 14 2Z" fill="#ffcd52" stroke="#b26220" stroke-width="1.5"/>',
  powtorz:'<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>',
  gwiazda:'<path d="m12 2 3.1 6.4 7 1-5.1 5 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5.1-5 7-1Z" fill="#ffe057" stroke="#c66b20" stroke-width="1.4"/>',
  play:'<path d="M6 4v16l13-8Z" fill="currentColor"/>',
  pauza:'<path d="M9 6v12M16 6v12" stroke-width="4"/>',
  glos:'<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>',
  cisza:'<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
  skok:'<path d="M4 13 12 5l8 8m-8-7v13" stroke-width="4"/>',
  wroc:'<path d="M4 12h16M12 4l-8 8 8 8" stroke-width="3"/>',
  gdzie:'<path d="M12 3 21 21l-9-5-9 5z" fill="currentColor"/>',
  muszka:'<path d="M9 8 7 4m8 4 2-4" stroke="#67472f"/><path d="M7 16Q-2 12 2 7Q5 4 9 12M17 16Q26 12 22 7Q19 4 15 12" fill="#c6f4ff" stroke="#72bdce" stroke-width="1"/><circle cx="12" cy="14" r="7" fill="#ffcf40" stroke="#f5912b" stroke-width="1.6"/><path d="M10 13v.6m4-.6v.6" stroke="#4c3042"/><path d="M10.5 16q1.5 1.6 3 0" stroke="#4c3042" stroke-width="1"/>'
};
const ikona=n=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${ikony[n]}</svg>`;
const klawisz=(n,opis)=>`<button type="button" class="p3-${n}" aria-label="${opis}">${ikona(n)}</button>`;

function dzwieki() {
  let audio,wlaczony=true;
  const gotowe=()=>{
    if(!wlaczony) return;
    try {
      audio ||= new (window.AudioContext||window.webkitAudioContext)();
      if(audio.state==='suspended') audio.resume().catch(()=>{});
      return audio;
    } catch { /* Bez dźwięku także można grać. */ }
  };
  return {
    gotowe,
    zmien(){ wlaczony=!wlaczony; if(wlaczony) gotowe(); else audio?.suspend().catch(()=>{}); return wlaczony; },
    usun(){ audio?.close().catch(()=>{}); },
    efekt(n) {
      if(!audio||!wlaczony||document.hidden) return;
      const [f,koniec,t,szczyt]=({skok:[235,455,.14,.045],hop:[198,626,.26,.055],iskra:[890,1270,.32,.052],dom:[418,883,.69,.052]})[n];
      const o=audio.createOscillator(),g=audio.createGain(),p=audio.currentTime;
      o.frequency.setValueAtTime(f,p); o.frequency.exponentialRampToValueAtTime(koniec,p+t*.7);
      g.gain.setValueAtTime(0,p);g.gain.linearRampToValueAtTime(szczyt,p+.016);g.gain.exponentialRampToValueAtTime(.0001,p+t);
      o.connect(g);g.connect(audio.destination);o.start(p);o.stop(p+t+.01);
    }
  };
}

export function polana({wyjdz,bajty,telefon,nagrania,wiek=7,spokoj=matchMedia('(prefers-reduced-motion: reduce)').matches}={}) {
  const panel=document.createElement('dialog');
  panel.className='p3';panel.setAttribute('aria-label','Polana świetlików');
  panel.innerHTML=`
    <canvas aria-label="Polana świetlików. Dotknij trawy, żeby iść. Przesuń palcem, żeby się rozejrzeć. Na klawiaturze strzałki i spacja." tabindex="0"></canvas>
    <div class="p3-gora">
      ${wyjdz?klawisz('wroc','Wróć do zabaw'):klawisz('pauza','Pauza')}
      <button class="p3-cel" type="button" aria-label="Pokaż drogę"><span>${ikona('muszka')}</span><b></b><strong></strong></button>
      ${klawisz('glos','Wycisz')}
    </div>
    ${wyjdz?klawisz('pauza','Pauza'):''}
    <output class="p3-dymek" aria-live="polite">Budzi się polana…</output>
    <button class="p3-gdzie" hidden aria-label="Idź do najbliższego celu">${ikona('gdzie')}</button>
    <div class="p3-drążek" role="group" aria-label="Przeciągnij kółko, żeby iść">
      <i></i><i></i><i></i><i></i><span></span>
    </div>
    <button class="p3-skok" type="button">${ikona('skok')}Skok</button>
    <div class="p3-okladka" hidden>
      <header><span>Pandziczek i Zajączek</span><h1>Kocyk pełen<br><em>gwiazd</em></h1></header>
      <footer>
        <div>
          <button type="button" class="p3-agra">${ikona('play')}${nagrania?'Zagraj • próba głosu AI':'Zagraj'}</button>
        </div>
        <button type="button" class="p3-nagra">Same napisy</button>
      </footer>
    </div>
    <div class="p3-liczenie" hidden>
      <div class="p3-brak" aria-label="Dwa świetliki i puste miejsce">${ikona('muszka')}${ikona('muszka')}<i>?</i></div>
      <div class="p3-ile">
        ${[2,1,3].map(n=>'<button type="button" aria-label="'+['','Jeden','Dwa','Trzy'][n]+'" data-ile="'+n+'"><b>'+n+'</b><span>'+ikona('muszka').repeat(n)+'</span></button>').join('')}
      </div>
    </div>
    <div class="p3-znaki" hidden></div>
    <div class="p3-odpowiedz" hidden>
      ${klawisz('serce','Serce')}${klawisz('ksiezyc','Księżyc')}
    </div>
    ${klawisz('powtorz','Powtórz wskazówkę')}
    <div class="p3-oslona" hidden>
      <section>
        <div class="p3-znak">${ikona('muszka')}</div>
        <h2></h2><p></p>
        <button class="p3-dalej" type="button">Graj dalej</button>
        <button class="p3-zadanie" type="button">Skoki Zajączka</button>
        <button class="p3-tryb" type="button">Swobodny spacer</button>
        <button class="p3-jeszcze" type="button">Od początku</button>
        ${wyjdz?'<button class="p3-koniec" type="button">Wróć do zabaw</button>':''}
      </section>
    </div>`;
  const $=n=>panel.querySelector('.p3-'+n);
  const canvas=panel.querySelector('canvas'), przerwa=$('oslona'), ster=$('drążek'), gałka=ster.querySelector('span');
  const sluchacze=[], on=(el,n,fn)=>{ el.addEventListener(n,fn); sluchacze.push(()=>el.removeEventListener(n,fn)); };
  const audio=dzwieki(), pobieranie=new AbortController();
  const kamera=new PerspectiveCamera(49,1,.08,85), scena=new Object3D();
  let widok, panda, rysuj, rekwizyty, ramka, poprzedni=0, koniec=false, pauza=false, blad=false;
  let gra=new Spacer(), obrot=0, nachylenie=.398, zblizenie=1, klawisze=new Set(), joystick=null, przesuwanie=null;
  let kierX=0,kierZ=0,zmiana=0, szer=0,wys=0, limit=1.5,klatki=0,czasKlatek=0;
  let krok=0,dymekDo=0, h=new Wyprawa(wiek), wariant=0, okladka=!wyjdz;
  let skakal=false, zachod=okladka?.65:.32, blisko=1, koniecBajki=false;
  const mowa=opowiadacz({dzwiek:audio.gotowe,telefon,nagrania,napis:t=>dymek(t,Infinity)});
  function pierwszyRaz(){
    gra.brama=true;
    h.zmien('wstep');
    mowa.mow('psik','szukaj');
    widocznosc();
  }
  function widocznosc(){
    const akcja=!okladka&&!h?.scena&&h?.etap!=='gwiazda';
    $('okladka').hidden=!okladka;
    for(const n of ['skok','drążek']) $(n).hidden=!akcja;
    $('gora').hidden=okladka;
    $('powtorz').hidden=okladka||!h||!!h?.zagadka||h?.etap==='sen';
    $('liczenie').hidden=h?.etap!=='liczenie';
    $('liczenie').classList.toggle('pomoc',!!h?.podpowiedz);
    $('odpowiedz').hidden=h?.etap!=='wybor';
    if(!akcja) $('gdzie').hidden=true;
    panel.dataset.etap=okladka?'okladka':h?.etap||'spacer';
    licz();
    znaki();
  }
  function znaki() {
    const b=$('znaki');
    b.hidden=!h?.zagadka;
    if(b.hidden) return;
    const pokaz=h.etap==='pokaz', wynik=h.wiek>=9, pozycja=pokaz?h.indeks:h.krok;
    const wzor=wynik?h.wzor:h.odpowiedz;
    b.replaceChildren();
    wzor.forEach((v,i)=>{
      const pole=document.createElement('i');
      const odkryte=wynik||h.wiek<=5||h.pomylki||i<pozycja;
      if(odkryte&&(!pokaz||i<pozycja)) pole.dataset.kolor=v;
      if(!pokaz&&i===h.krok) pole.classList.add('tu');
      if(!pokaz&&!wynik&&i<h.krok) pole.classList.add('bylo');
      b.append(pole);
    });
  }
  function rozpocznij(zGlosem){
    if(!panda)return;
    okladka=false;
    if(nagrania)mowa.wybierz('proba');
    if(!zGlosem)przelacz();
    else telefon?.odblokuj?.();
    pierwszyRaz();canvas.focus({preventScroll:true});
  }
  function powtorka(){
    if(!h||okladka||pauza)return;
    if(h.zagadka){stop();h.pokaz();mowa.mow('slady');widocznosc();return;}
    if(h.etap==='sen'){mowa.dobranoc();return;}
    const wskazowki={liczenie:'dwa',wstep:'psik',szukaj:'szukaj',dom:'dom',wybor:'wybor',gwiazda:'gwiazda',zbior:'trzy'};
    mowa.mow(wskazowki[h.etap]);
    if(h.etap==='szukaj'||h.etap==='dom') wskaz(false);
  }
  document.body.append(panel);
  panel.showModal();
  function usun() {
    if(koniec) return;
    koniec=true; cancelAnimationFrame(ramka); pobieranie.abort();
    for(const f of sluchacze) f();
    mowa.usun();audio.usun(); widok?.usun(); panel.close(); panel.remove();
  }
  function zamknij() { usun(); wyjdz?.(); }
  function dymek(t,ile=3.1) { $('dymek').textContent=t; $('dymek').hidden=!t; dymekDo=gra.czas+ile; }
  function licz() {
    if(h&&(h.scena||h.etap==='gwiazda'||h.etap==='zbior')){
      $('cel').querySelector('span').innerHTML=ikona(h.zagadka?'powtorz':'gwiazda');
      $('cel').querySelector('b').textContent=({liczenie:'Ilu brakuje?',zbior:'Są trzy!',pokaz:'Patrz na uszka',powtorz:'Pokaż jeszcze raz',gwiazda:'Gwiazdka!',wybor:'Wybierz wzór',sen:'Dobranoc'})[h.etap];
      $('cel').querySelector('strong').textContent='';
      $('cel').setAttribute('aria-label',h.zagadka?'Powtórz skoki':'Powtórz wskazówkę');return;
    }
    $('cel').querySelector('span').innerHTML=ikona(gra.doDomu?'gwiazda':'muszka');
    $('cel').querySelector('b').textContent=gra.meta?'W domu!':gra.doDomu?'Do domku!':'Świetliki';
    $('cel').querySelector('strong').textContent=gra.razem+' / '+gra.muchy.length;
    $('cel').setAttribute('aria-label',gra.doDomu?'Pokaż drogę do domku':'Pokaż drogę do świetlika');
  }
  function rozmiar() {
    szer=panel.clientWidth; wys=panel.clientHeight;
    const px=Math.min(limit,window.devicePixelRatio||1,Math.sqrt(1500000/(szer*wys)));
    canvas.width=Math.max(1,Math.round(szer*px));canvas.height=Math.max(1,Math.round(wys*px));
    kamera.aspect=szer/wys; kamera.fov=kamera.aspect<.82?54:46;
    kamera.updateProjectionMatrix();
  }
  function stop() {
    klawisze.clear(); joystick=przesuwanie=null; kierX=kierZ=0; gałka.style.transform='';gra.cel=null;
  }
  function menu(typ) {
    stop();pauza=true;mowa.przerwa(true);
    const gotowe=typ==='dom', opowiesc=typ==='sen';koniecBajki=opowiesc;
    przerwa.hidden=false;
    const opis=blad?'Włącz grafikę WebGL w przeglądarce lub otwórz grę na innym urządzeniu.':opowiesc?'Możesz teraz wystukać nasz wzór palcami.':h?.zagadka?'Przyjrzyj się skokom Zajączka. Potem dotknij grzybków w tej samej kolejności.':gotowe?'Wszystkie świetliki są już w domku.':'Dotknij trawy albo przesuń kółko. Przeciągnij widok, żeby się rozejrzeć. Grzybek podbije Cię w górę!';
    przerwa.querySelector('h2').textContent=blad?'Nie widać polany':opowiesc?'Zajączek już śpi':gotowe?'Udało się!':'Chwila przerwy';
    przerwa.querySelector('p').textContent=opis;
    $('dalej').textContent=blad?(wyjdz?'Wróć do zabaw':'Spróbuj ponownie'):opowiesc?(wyjdz?'Wróć do zabaw':'Wróć na początek'):gotowe?'Kolejny spacer':'Graj dalej';
    $('jeszcze').hidden=blad||gotowe||opowiesc;
    $('tryb').hidden=blad||opowiesc||gotowe;
    $('tryb').textContent=h?'Swobodny spacer':'Kocyk pełen gwiazd';
    $('zadanie').hidden=blad||opowiesc||gotowe||!!wyjdz||!h;
    $('zadanie').textContent='Skoki · '+(wiek<=5?'dwa kroki':wiek<=8?'trzy kroki':'dokończ wzór');
    if(wyjdz) $('koniec').hidden=blad||opowiesc;
    $('dalej').focus({preventScroll:true});
  }
  function wznow(nowa=false) {
    if(blad) {
      if(wyjdz) zamknij(); else location.reload();
      return;
    }
    if(koniecBajki&&!nowa){
      if(wyjdz){zamknij();return;}
      okladka=true;nowa=true;
    }
    mowa.przerwa(false);
    if(nowa){
      mowa.usun();skakal=false;
      gra=new Spacer(h?0:gra.meta?gra.runda+1:gra.runda);
      obrot=0;nachylenie=.398;zblizenie=1;blisko=h?1:0;
      if(h){
        h=new Wyprawa(wiek,++wariant);
        if(okladka){if($('glos').getAttribute('aria-label')==='Włącz dźwięki')przelacz();dymek('');}
        else pierwszyRaz();
      }else dymek('Znajdź świetliki i zaprowadź je do domku.',4);
      widocznosc();
    }
    przerwa.hidden=true; pauza=false; poprzedni=0;
    canvas.focus({preventScroll:true});start();
  }
  function wskaz(idz) {
    if(pauza||okladka||gra.meta||h?.scena)return;
    const m=gra.najblizszy();
    if(idz) gra.idz(m.x,m.z);
    else {
      obrot=Math.atan2(gra.x-m.x,gra.z-m.z);nachylenie=.398;
      if(!h)dymek(gra.doDomu?'Idź do kwiatowego domku.':'Podejdź do świetlika!');
    }
  }
  function skok(){if(!pauza&&!okladka&&!gra.meta&&!h?.scena){audio.gotowe();gra.skocz();}}
  function efekt(n) {
    audio.efekt(n);
    if(h){
      if(n==='iskra'){
        licz();
        if(gra.razem===2){
          stop(); h.zmien('liczenie');widocznosc();
          gra.vx=gra.vz=gra.vy=gra.y=0;gra.kat=obrot;
          nachylenie=.398;zblizenie=1;
        }
        if(gra.razem===3){h.zmien('zbior');widocznosc();}
        mowa.liczenie(['','raz','dwa','dobre'][gra.razem]);
      }
      if(n==='dom'){h.zmien('wybor');stop();mowa.mow('wybor');widocznosc();}
      if(!skakal&&(n==='skok'||n==='hop')&&!mowa.zajety){
        mowa.mow('skok');skakal=true;
      }
      return;
    }
    if(n==='iskra') {
      licz(); if(!h)dymek(gra.doDomu?'Wszyscy są! Czas do domku.':'Lecę za Tobą!',2.25);
    }
    if(n==='dom') {licz();dymek('');}
  }
  const nacisk=(a,b)=>Number(klawisze.has(a)||klawisze.has(b));
  const ekran=new Vector3();
  function naEkran(m,y) {return ekran.set(m.x,y,m.z).project(kamera);}
  function rysujStrzalke() {
    const cel=gra.najblizszy(),p=naEkran(cel,1.15), b=$('gdzie');
    const x=(p.x+1)*szer/2, y=(1-p.y)*wys/2;
    b.hidden=gra.meta||(p.z<1&&p.z>0&&x>30&&x<szer-30&&y>88&&y<wys-100);
    if(!b.hidden){
      const a=Math.atan2(cel.x-gra.x,gra.z-cel.z)+obrot;
      const x=Math.sin(a),y=-Math.cos(a);
      const dx=Math.min((szer*.5-36)/Math.max(.001,Math.abs(x)),(wys*.5-90)/Math.max(.001,Math.abs(y)));
      b.style.left=(szer*.5+x*dx)+'px'; b.style.top=(wys*.5+y*dx)+'px';
      b.firstChild.style.transform='rotate('+a+'rad)';
    }
  }
  function traf(n) {
    if(!h||pauza)return;
    const efekt=h.dotknij(n);
    if(!efekt)return;
    if(efekt!=='pomoc')audio.efekt('hop');
    if(efekt==='gwiazda') mowa.mow('gwiazda');
    else if(efekt==='pomoc') mowa.mow('pomoc');
    else if(!mowa.zajety&&h.krok===1) mowa.mow('dobrze');
    widocznosc();
  }
  function zdarzenia(dt,x,z) {
    gra.usta=mowa.krok(dt);
    if(!h||okladka) return;
    const stan=h.etap;
    const zd=h.rusz(dt);
    if(stan==='szukaj'&&h.czas>12&&!mowa.zajety&&!h.podpowiedzDrogi){
      h.podpowiedzDrogi=true;
      mowa.mow(gra.razem===0?'licz':'uszy2');wskaz(false);
    }
    if(zd==='hop') {audio.efekt('hop');znaki();}
    if(zd==='teraz') {
      if(h.pomylki)mowa.dodaj('pokaz');
      else if(h.wiek>=9)mowa.dodaj('dalej','wzor');
      else mowa.dodaj('teraz');
      widocznosc();
    }
    if(stan==='wstep'&&(x||z||gra.cel||h.czas>3.7)){
      h.zmien('szukaj');widocznosc();
    }
    if(stan==='zbior'&&h.czas>1.3&&!mowa.zajety) {
      stop();h.pokaz();obrot=0;mowa.mow('slady');widocznosc();
    }
    if(stan==='gwiazda'&&h.czas>1.3&&!mowa.zajety) {
      h.zmien('dom');gra.brama=false;
      gra.x=0;gra.y=0;gra.z=-1.24;gra.vx=gra.vy=gra.vz=0;
      gra.kat=0;obrot=0;nachylenie=.398;zblizenie=1;
      mowa.mow('dom');widocznosc();
    }
    if(stan==='sen'&&h.czas>11&&!mowa.zajety) menu('sen');
  }
  function petla(ms) {
    ramka=0;
    if(koniec||pauza||document.hidden||!panda) return;
    const dt=poprzedni?ogranicz((ms-poprzedni)*.001,0,.12):0;poprzedni=ms;
    if(++klatki<20) czasKlatek+=dt;
    else if(klatki===20&&czasKlatek>.87) { limit=Math.min(1,Math.sqrt(480000/(szer*wys)));rozmiar(); }
    const x=kierX+nacisk('ArrowRight','KeyD')-nacisk('ArrowLeft','KeyA');
    const z=kierZ+nacisk('ArrowDown','KeyS')-nacisk('ArrowUp','KeyW');
    obrot=kat(obrot+dt*2.35*(nacisk('KeyQ','KeyQ')-nacisk('KeyE','KeyE')));
    const s=Math.sin(obrot),c=Math.cos(obrot);
    zdarzenia(dt,x,z);
    const scenaBlisko=h?.scena||h?.etap==='gwiazda';
    if(okladka||scenaBlisko){gra.czas+=dt; if(gra.meta)gra.finisz+=dt;}
    else gra.rusz(dt,c*x+s*z,c*z-s*x,efekt);
    if(gra.czas>dymekDo) $('dymek').hidden=true;
    // Na mecie pokaż wszystkie świetliki także w pionie, bez urywania ruchu kamery.
    const u=spokoj?0:ogranicz(gra.finisz/1.05,0,1), finisz=u*u*(3-2*u);
    const od=(kamera.aspect<.82?6.55:7.18)*(zblizenie*(1-finisz)+1.2*finisz);
    const celY=1.12+.31*gra.y+.24*finisz;
    const celX=gra.x*(1-finisz*.62);
    kamera.position.set(celX+s*od*Math.cos(nachylenie),celY+od*Math.sin(nachylenie),gra.z+c*od*Math.cos(nachylenie));
    kamera.lookAt(celX,celY,gra.z);
    const kadr=h?.zagadka||h?.etap==='gwiazda', sen=h?.etap==='sen', dom=h?.etap==='wybor'||sen;
    const przywitanie=okladka||h?.etap==='wstep';
    blisko=przywitanie?1:spokoj||gra.cel||x||z?0:Math.max(0,blisko-dt*1.35);
    const wsp=ogranicz(kamera.aspect/.56,.7,1);
    if(blisko) {
      const odleglosc=(kamera.aspect>.82?4.98:4.48/wsp);
      kamera.position.lerp(ekran.set(.66,1.53,5.85+odleglosc),blisko);
      kamera.lookAt(0,celY-.13*blisko,gra.z);
    }
    if(kadr||dom) {
      kamera.position.set(0,kadr?4.18:2.24,(kadr?0:-6.24)+(kadr?6.74/wsp:(sen?5.81:4.85)/wsp));
      kamera.lookAt(0,kadr?1.13:sen?1.72:1.04,kadr?0:-6.24);
    }
    gra.ukryj=!!(kadr||dom||blisko||h?.etap==='liczenie');
    gra.bezCienia=!!(kadr||dom);
    const zmrok=okladka?.65:dom?1:kadr?.72:.22+gra.razem*.15;
    zachod+=spokoj?zmrok-zachod:(zmrok-zachod)*(1-Math.exp(-dt*1.62));
    animuj(panda,gra,spokoj,obrot);
    rekwizyty(gra,h,panda,obrot,dt,spokoj,blisko,okladka);
    rysuj(gra,kamera,obrot,spokoj);
    widok.rysuj(kamera,scena,spokoj?0:gra.czas,zachod);
    if(!blisko&&!kadr&&!dom&&h?.etap!=='zbior'&&h?.etap!=='liczenie') rysujStrzalke();
    else $('gdzie').hidden=true;
    krok++;
    if(!h&&gra.finisz>2.65) menu('dom');
    else start();
  }
  function start(){if(!ramka&&panda&&!koniec&&!pauza&&!document.hidden) ramka=requestAnimationFrame(petla);}
  on(panel,'pointerdown',()=>audio.gotowe());
  on(panel,'cancel',e=>{ e.preventDefault(); if(okladka&&!blad)return;if(blad&&wyjdz) zamknij(); else if(pauza) wznow(!h&&gra.meta); else menu(); });
  on(panel,'contextmenu',e=>e.preventDefault());
  on($('pauza'),'click',()=>menu());
  on($('agra'),'click',()=>rozpocznij(true));
  on($('nagra'),'click',()=>rozpocznij(false));
  on($('powtorz'),'click',powtorka);
  on($('zadanie'),'click',()=>{
    wiek=wiek<=5?7:wiek<=8?10:4;
    const nowa=new Wyprawa(wiek,wariant);
    if(h.zagadka){
      h=nowa; h.pokaz();mowa.mow('slady');widocznosc();
    } else {
      h.wiek=wiek;h.wzor=nowa.wzor;h.odpowiedz=nowa.odpowiedz;
    }
    menu();
  });
  on($('tryb'),'click',()=>{h=h?null:new Wyprawa(wiek);wznow(true);});
  function policz(n) {
    if(pauza||!h)return;
    const wynik=h.uzupelnij(n);
    if(!wynik)return;
    if(wynik==='brawo'){audio.efekt('iskra');wskaz(false);gra.radosc=.68;}
    mowa.liczenie(wynik);widocznosc();
  }
  for(const b of $('ile').children) on(b,'click',()=>policz(Number(b.dataset.ile)));
  for(const n of ['serce','ksiezyc']) on($(n),'click',()=>{
    if(pauza||!h?.wyszyj(n))return;
    mowa.dobranoc(n);audio.efekt('dom');widocznosc();
  });
  function przelacz(){
    const gra=audio.zmien();$('glos').innerHTML=ikona(gra?'glos':'cisza');
    $('glos').setAttribute('aria-label',gra?'Wycisz':'Włącz dźwięki');
    if(gra)telefon?.odblokuj?.();
    mowa.wlacz(gra);
  }
  on($('glos'),'click',przelacz);
  if(wyjdz) for(const n of ['wroc','koniec']) on($(n),'click',zamknij);
  on($('dalej'),'click',()=>wznow(!h&&gra.meta));
  on($('jeszcze'),'click',()=>wznow(true));
  on($('cel'),'click',()=>h?.scena?powtorka():wskaz(false));
  on($('gdzie'),'click',()=>wskaz(true));
  on($('skok'),'pointerdown',e=>{e.preventDefault();skok();});
  on($('skok'),'click',e=>{if(!e.detail)skok();});
  const porusz=e=>{
    const r=ster.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dz=e.clientY-r.top-r.height/2;
    const max=r.width*.31,k=Math.max(max,Math.hypot(dx,dz));
    kierX=dx/k;kierZ=dz/k;
    gałka.style.transform='translate('+kierX*max+'px,'+kierZ*max+'px)';
    if(Math.hypot(kierX,kierZ)<.13) kierX=kierZ=0;
  };
  on(ster,'pointerdown',e=>{ if(joystick===null){joystick=e.pointerId;ster.setPointerCapture(joystick);porusz(e);} });
  on(ster,'pointermove',e=>{if(e.pointerId===joystick)porusz(e);});
  on(ster,'lostpointercapture',e=>{if(joystick===e.pointerId){joystick=null;kierX=kierZ=0;gałka.style.transform='';}});
  on(canvas,'pointerdown',e=>{
    if(przesuwanie||pauza||okladka||!panda) return;
    canvas.setPointerCapture(e.pointerId);
    przesuwanie={id:e.pointerId,x:e.clientX,y:e.clientY,k:obrot,a:nachylenie};
  });
  on(canvas,'pointermove',e=>{
    const p=przesuwanie;
    if(!p||e.pointerId!==p.id||h?.scena)return;
    const dx=e.clientX-p.x,dy=e.clientY-p.y;
    if(Math.hypot(dx,dy)>8||p.ruch) {
      p.ruch=true;
      obrot=p.k-dx*5/szer; nachylenie=ogranicz(p.a+dy*1.6/wys,.13,.98);
    }
  });
  on(canvas,'lostpointercapture',e=>{if(e.pointerId===przesuwanie?.id)przesuwanie=null;});
  on(canvas,'wheel',e=>{e.preventDefault();zblizenie=ogranicz(zblizenie+e.deltaY*.001,.74,1.44);});
  on(canvas,'pointerup',e=>{
    const p=przesuwanie;
    if(!p||p.id!==e.pointerId) return;
    przesuwanie=null;if(p.ruch||pauza||gra.meta)return;
    if(h?.scena){
      if(h.etap==='powtorz') {
        let d=Math.max(32,wys*.103), ktory;
        for(let i=0;i<3;i++){
          const q=naEkran({x:pola[i],z:.72},.38);
          const od=Math.hypot(e.clientX-szer*(1+q.x)/2,e.clientY-wys*(1-q.y)/2);
          if(od<d) {d=od;ktory=i;}
        }
        if(ktory!==undefined)traf(ktory);
      }
      return;
    }
    if(h?.etap==='wstep') {h.zmien('szukaj');blisko=0;widocznosc();return;}
    let trafiony=null, promien=Math.max(34,wys*.08);
    for(const m of [...gra.muchy.filter(x=>!x.zlapana),...gra.doDomu?[gra.najblizszy()]:[]]){
      const q=naEkran(m,1.13),od=Math.hypot(e.clientX-szer*(1+q.x)/2,e.clientY-wys*(1-q.y)/2);
      if(q.z<1&&od<promien){trafiony=m;promien=od;}
    }
    if(trafiony){gra.idz(trafiony.x,trafiony.z);return;}
    if(h&&gra.zajac&&!h.piatka){
      const q=naEkran(gra.zajac,gra.zajac.y);
      if(Math.hypot(e.clientX-szer*(1+q.x)/2,e.clientY-wys*(1-q.y)/2)<Math.max(26,wys*.056)){
        gra.radosc=1.1;mowa.mow('uszy2');wskaz(false);return;
      }
    }
    if(Math.hypot(e.clientX-szer/2,e.clientY-wys/2)<(h?.piatka?wys*.197:Math.min(szer*.14,wys*.106))) {
      if(h){
        if(h.piatka) {mowa.mow('lapka');h.piatka=false;audio.efekt('iskra');}
        else {mowa.mow('sprobuj');h.piatka=true;}
      }
      gra.radosc=h?.piatka?3.5:.8; gra.kat=obrot; gra.cel=null; return;
    }
    const promienKamery=new Vector3(2*e.clientX/szer-1,1-2*e.clientY/wys,.5).unproject(kamera).sub(kamera.position).normalize();
    if(promienKamery.y<-.01) {
      promienKamery.multiplyScalar(-kamera.position.y / promienKamery.y).add(kamera.position); gra.idz(promienKamery.x,promienKamery.z);
    } else wskaz(false);
  });
  on(window,'keydown',e=>{
    if(e.code==='Escape'||pauza||okladka||e.altKey||e.ctrlKey||e.metaKey)return;
    if(h?.scena){
      if(['Digit1','Digit2','Digit3'].includes(e.code)&&!e.repeat){
        const n=Number(e.code.slice(-1));
        if(h.etap==='liczenie')policz(n);
        else if(h.etap==='wybor'&&n<=2)$(n===1?'serce':'ksiezyc').click();
        else traf(n-1);
      }
      return;
    }
    if(['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','KeyA','KeyS','KeyD','KeyW','KeyQ','KeyE','Space'].includes(e.code)){
      if(e.code==='Space'&&document.activeElement?.tagName==='BUTTON'&&document.activeElement.matches(':focus-visible'))return;
      e.preventDefault();e.stopPropagation();klawisze.add(e.code);audio.gotowe();
      if(e.code==='Space'&&!e.repeat)skok();
    }
  });
  on(window,'keyup',e=>klawisze.delete(e.code));on(window,'blur',stop);
  on(window,'resize',rozmiar);
  on(document,'visibilitychange',()=>{stop();poprzedni=0;mowa.przerwa(document.hidden||pauza);if(!document.hidden)start();});
  function problem(){blad=true;$('okladka').hidden=true;dymek('');menu();}
  on(canvas,'webglcontextlost',problem);
  licz();rozmiar();
  async function wczytaj(){
    try {
      const dane=bajty||await fetch('./polana/panda.glb',{signal:pobieranie.signal}).then(o=>{if(!o.ok)throw Error('Model');return o.arrayBuffer();});
      if(koniec)return;
      widok=silnik(canvas); panda=czytajGlb(dane,widok.model);scena.add(panda.grupa);
      rysuj=wyspa(widok,scena);
      rekwizyty=teatr(widok.model,scena);
      dymek('');
      if(!okladka) pierwszyRaz();else widocznosc();
      if(!pauza) canvas.focus({preventScroll:true});
      start();
    }catch(e){if(!koniec){console.warn('Polana',e);problem();}}
  }
  wczytaj();
  return {usun, get gra(){return gra;}, get historia(){return h;}, get klatki(){return krok;}};
}
