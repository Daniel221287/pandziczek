import { Bryly, obiekt } from './silnik.js';
import { Quaternion } from './mat.js';
import { zajaczek } from './zajaczek.js';
import { ogranicz, kat } from './spacer.js';

// Wszystkie rekwizyty stoją na tej samej wyspie. Dwa zbliżenia pozwalają
// małym palcom trafić w kapelusze i zobaczyć, co powstało na kocyku.
export const pola = [-1.23,0,1.23];
// Ten sam układ barku i łokcia co w portrecie z Blendera.
// Obrót łokcia odbywa się w przestrzeni ramienia.
const bark = new Quaternion(-.5415,.3592,-.3228,.6881).normalize();
const lokiec = new Quaternion(-.1557,.1928,-.61,.7526).normalize();
function powitaj(p,ile,wychylenie) {
  if(!p.PawR)return;
  p.ArmR.quaternion.slerp(bark,ile);
  p.PawR.quaternion.identity().slerp(lokiec,ile);
  if(ile>0)p.PawR.rotateZ(wychylenie*ile);
}

// Drobny obrót wokół środka oka, bez przesuwania całej powieki.
function spojrz(p,x,y) {
  for(const strona of ['L','R']) {
    const oko=p['Eye'+strona], teczowka=p['Iris'+strona];
    if(!teczowka)continue;
    oko.visible=oko.scale.y>.13;
    teczowka.rotation.set(-y,x,0);
    teczowka.position.z=(strona==='L'?-1:1)*.018*x-.004*y;
  }
}

export function teatr(model,scena) {
  const {sin,cos,PI}=Math;
  const pluszak=zajaczek(model,scena), z=pluszak.grupa;
  const cien=model(new Bryly().dysk(0x291937,9).t);
  const podZ=obiekt(scena,cien,0,.052,0,true), podP=obiekt(scena,cien,0,.049,0,true);
  const blask=model(new Bryly().dysk(0xffbf46,10).t);
  const kapelusze=pola.map((x,i)=>{
    const b=new Bryly();
    b.bryla(0,0,0,.255,.37,.24,0xf5c18b,0,1,16,[[0,1.04],[.58,.85],[1,1]]);
    b.bryla(0,.27,0,.575,.34,.565,[0xf53c69,0x04b8a7,0xa660e5][i],0,3,24,[[0,.25],[.03,.96],[.18,1],[.6,.89],[.91,.54],[1,0]]);
    for(let j=0;j<10;j++) {
      const k=.6283*j;
      b.bryla(.437*sin(k),.466,.437*cos(k),.051,.045,.054,0xffeed9,0,4,8);
    }
    // Takie same znaki są w śladzie skoków. Nie trzeba odróżniać kolorów.
    const znak=new Bryly();
    if(!i) znak.bryla(0,0,0,.158,.158,.022,0xfffcdd,0,4,16);
    else for(let j=0;j<4;j++) {
      const k=j*PI*.5+(i===2?PI*.25:0);
      znak.bryla(.115*sin(k),.115*cos(k),0,.136,.038,.024,0xfffcdd,-k,4,8);
    }
    const o=obiekt(scena,model(b.t),x,0,.72);
    obiekt(o,model(znak.t),0,.552,.443).rotation.x=-.83;
    const obr=obiekt(scena,model(new Bryly().dysk(0xffeb74,8).t),x,.072,.72,true);
    const pod=obiekt(scena,cien,x,.035,.72,true);
    const aura=obiekt(o,blask,0,.58,-.12,true);
    aura.scale.setScalar(1.38); aura.rotation.x=1.05;
    return {o,obr,pod,aura};
  });
  const zlota=new Bryly();
  // Wypukła, pięcioramienna gwiazdka z zaokrąglonymi końcówkami.
  for(let i=0;i<5;i++){
    const a=PI*.4*i;
    zlota.bryla(-sin(a)*.16,cos(a)*.16,0,.137,.24,.1,0xffca29,a,4,10);
  }
  zlota.bryla(0,0,0,.213,.222,.12,0xffed62,0,4,14);
  const wzorGwiazdy=model(zlota.t);
  const nagroda=obiekt(scena,wzorGwiazdy);
  const poswiata=obiekt(nagroda,blask,0,0,-.11,true);
  poswiata.rotation.x=PI/2;poswiata.scale.setScalar(1.3);
  const pled=new Bryly();
  // Poduszka, puchata lamówka, pikowane pola, złota nić.
  pled.bryla(0,.14,-.27,.77,.24,.7,0xf6d8cf,0,2,26);
  pled.bryla(0,.225,.245,.78,.28,.66,0x5050a9,0,2,30);
  for(let j=-3;j<=3;j++) {
    const x=j*.185;
    pled.bryla(x,.366-j*j*.012,.322,.228,.184,.546,j%2?0x6860d2:0x7364da,0,2,14,null,.29);
    pled.bryla(x,.538-j*j*.012,.159,.18,.072,.095,0xffd0a6,0,2,10);
    for(let i=0;i<5;i++) pled.bryla(x,.459-j*j*.012-i*.068,.62+i*.064,.021,.022,.021,0xffca84,0,4,6);
  }
  const koc=obiekt(scena,model(pled.t),.53,0,-6.14);
  const wzory=['serce','ksiezyc'].map(typ=>{
    const forma=new Bryly(), serce=typ==='serce';
    for(let j=0;j<44;j++){
      const a=2*PI*j/44;
      const x=serce?sin(a)**3*.97:(j<22?cos(-2.16+4.32*j/21)*-.89:.8*cos(2.16-4.32*(j-22)/21)*-.87+.33);
      const y=serce?(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))/17:sin(j<22?-2.16+4.32*j/21:2.16-4.32*(j-22)/21);
      forma.bryla(x,y,0,.073,.073,.065,serce?0xff8a94:0xffe677,0,4,7);
    }
    const haft=model(forma.t);
    const obj=obiekt(scena,haft,0,2.77,-6.28);
    const naszywka=obiekt(koc,haft,0,.375,.807);
    naszywka.rotation.x=-.58;naszywka.scale.setScalar(.141);
    return {obj,typ,naszywka};
  });
  const punkcik=model(new Bryly().bryla(0,0,0,.027,.093,.027,0xffef92,0,4,6).bryla(0,0,0,.082,.026,.026,0xffe4b7,0,4,6).t);
  const iskry=Array.from({length:34},(_,i)=>obiekt(scena,i%6===0?wzorGwiazdy:punkcik));
  const haft=Array.from({length:3},(_,i)=>obiekt(koc,wzorGwiazdy,(i-1)*.41,.462-Math.abs(i-1)*.049,.628));
  let xx,zz,kierunek=0,piatka=0;
  return (g,h,p,k,dt,spokoj,foto,otwarcie)=>{
    const t=g.czas, faza=spokoj?0:t;
    const sen=h?.etap==='sen', przed=h?.etap==='wybor', mata=h?.zagadka||h?.etap==='gwiazda';
    const meta=sen||przed, plener=mata||meta;
    const zblizenie=foto>0;
    let x=g.x+1.01*cos(k)-.22*sin(k), y=0, zl=g.z-1.01*sin(k)-.22*cos(k);
    let bieg=0, hej=Math.min(1,g.radosc*2), rot=k;
    podP.visible=plener; koc.visible=meta||zblizenie;
    const chcePiatke=h?.piatka&&h.etap==='szukaj'&&g.radosc>0&&Math.hypot(g.vx,g.vz)<.4;
    piatka=ogranicz(piatka+(chcePiatke?dt*3:-dt*3.7),0,1);
    let reka=h?.etap==='szukaj'?piatka:0, machanie=0;
    let wzrokX=0, wzrokY=0;
    if(zblizenie) {
      koc.position.set(.66,-.16,5.94);
      koc.scale.setScalar(.81);
      koc.visible=otwarcie||h?.etap==='wstep';
      if(!otwarcie&&!spokoj) koc.position.y-=ogranicz((h.czas-2.85)*1.5,0,1)*.86;
      p.grupa.position.x-=.4*foto;
      x=g.x+.718;zl=g.z+.02;
      rot=-.25;
      p.czesci.Head.rotation.x=-.043+.018*sin(faza*2);
      const zerka=spokoj?0:Math.exp(-(((t%6.8-3.85)/.64)**2));
      reka=otwarcie?1:ogranicz(1-h.czas*1.75,0,1);
      const odcinek=faza%6.8;
      machanie=.22*sin(odcinek*6.6)*ogranicz((2.3-odcinek)*2,0,1);
      wzrokX=.015+.123*zerka;
      wzrokY=.012-.14*zerka;
      p.czesci.Head.rotation.y=.085+.15*zerka+.018*sin(faza*1.7);
      p.czesci.Head.rotation.z=-.217+.021*cos(faza);
      p.grupa.rotation.y=.081;
      if(!spokoj&&h.etap==='wstep'&&h.czas<1.38){
        const kich=Math.exp(-(((h.czas-.6)*6)**2));
        p.czesci.Head.rotation.x+=kich*.43;
        p.czesci.EyeL.scale.y=p.czesci.EyeR.scale.y=Math.max(.08,1-kich);
      }
    }
    if(!plener&&!zblizenie){
      const o=Math.max(1,Math.hypot(x,zl)/9.31);
      x/=o;zl/=o;
      if(xx!==undefined){
        const od=Math.hypot(xx-x,zz-zl);
        bieg=Math.min(1,od*1.95);
        const a=1-Math.exp(-dt*5.7);
        if(od>.18) rot=Math.atan2(x-xx,zl-zz);
        x=xx+(x-xx)*a; zl=zz+(zl-zz)*a;
        y=spokoj?0:bieg*Math.abs(sin(t*8))*.27;
      }
    }
    if(mata) {
      const u=h.skok/(h.etap==='pokaz'?.57:.52),s=spokoj?0:Math.min(1,u);
      const gracz=h.etap!=='pokaz';
      const cel=pola[h.pole],zrodlo=pola[h.skad];
      const idzie=cel!==undefined;
      const a=gracz?-.58:.61;
      const bx=idzie?cel+((zrodlo??a)-cel)*s:a, bz=idzie?.72-(zrodlo===undefined?1.32*s:0):-.61;
      const by=idzie?.6+Math.sin(PI*s)*.76:0;
      p.grupa.position.set(gracz?bx:-.64,gracz?by:0,gracz?bz:-.55);
      p.grupa.rotation.y=0;
      p.grupa.scale.setScalar(.79);
      p.czesci.Head.rotation.x=-.26;
      wzrokX=spokoj?0:ogranicz((bx+.64)*.1,-.12,.12);
      wzrokY=spokoj?0:-.041;
      if(!gracz&&h.pole===0) p.grupa.position.x=.78;
      if(gracz&&s>0) for(const [j,l] of ['L','R'].entries()) p.czesci['Arm'+l].rotation.z=(j?-1:1)*1.16;
      x=gracz?(h.pole===2?-.96:.96):bx;
      y=gracz?0:by;zl=gracz?-.61:bz; rot=0;
      hej=gracz?.6:.16;
    } else p.grupa.scale.setScalar(1);
    kapelusze.forEach(({o,obr,pod,aura},i)=>{
      o.visible=pod.visible=!!mata;
      obr.visible=aura.visible=!!mata&&(i===h.pole||i===h.wskazowka);
      obr.scale.setScalar(.734+.063*sin(faza*5));
      pod.scale.setScalar(.84);
      o.scale.y=1-(obr.visible&&!spokoj?.12*Math.sin(h.skok*PI/.58):0);
    });
    if(h?.etap==='liczenie'){
      p.grupa.rotation.y=k;
      rot=k;
      p.czesci.Head.rotation.x=-.21;
    }
    if(meta){
      p.grupa.position.set(-.65,0,-6.26);
      p.grupa.rotation.y=.23;
      p.czesci.Head.rotation.x=-.07;
      p.czesci.Head.rotation.z=-.1;
      p.czesci.Head.rotation.y=.22;
      wzrokX=.112;wzrokY=-.092;
      p.czesci.ArmL.rotation.z=.38;
      p.czesci.ArmR.rotation.z=-.09;
      x=.56;zl=-6.17;rot=-.12;
      koc.position.set(.59,0,-6.22);koc.scale.setScalar(1);
    }
    if(!spokoj&&reka>0&&h?.etap==='szukaj')p.czesci.ArmL.rotation.z=.094;
    powitaj(p.czesci,spokoj&&!otwarcie?0:reka*reka*(3-2*reka),machanie);
    spojrz(p.czesci,wzrokX,wzrokY);
    haft.forEach((o,i)=>{
      const psik=h?.etap==='wstep';
      o.visible=otwarcie||sen||psik;
      if(psik&&!spokoj){
        const lot=ogranicz((h.czas-.49)*.84,0,1);
        o.visible=lot<1;
        o.position.set((i-1)*.41+lot*(i-1.6)*2.65,.462-Math.abs(i-1)*.049+lot*4.6,-lot*2.9+.628);
        o.rotation.set(-.78,lot*5.2,.15*i+lot*4.45);
        o.scale.setScalar(.314+lot*.28);
        return;
      } else if(psik&&h.czas>.55) o.visible=false;
      if(sen&&!spokoj) {
        const f=1-ogranicz(h.czas*1.24-.24*i,0,1);
        o.position.y=.462-Math.abs(i-1)*.049+f*2.7;
        o.position.x=(i-1)*.41+.36*sin(f*PI*2);
      } else o.position.set((i-1)*.41,.462-Math.abs(i-1)*.049,.628);
      o.rotation.set(-.78,0,.15*i);
      o.scale.setScalar(.314);
    });
    if(plener||zblizenie)xx=zz=undefined;
    else {xx=x; zz=zl;}
    kierunek+=kat(rot-kierunek)*(1-Math.exp(-dt*10));
    z.position.set(x,y,zl);
    g.zajac={x,z:zl,y:y+.64};
    z.rotation.set(sen?.19:0,plener||zblizenie?rot:kierunek,sen?-.22:.02,'YXZ');
    z.scale.setScalar(meta?1.08:1);
    pluszak.ruch(t,bieg,sen?0:hej,spokoj,!!sen);
    podZ.position.set(x,.04,zl);podZ.scale.set(.65,1,.42);
    podP.position.set(p.grupa.position.x,.049,p.grupa.position.z);podP.scale.set(.94,1,.56);
    nagroda.visible=h?.etap==='gwiazda'||h?.etap==='dom';
    if(nagroda.visible) {
      nagroda.position.set(mata?0:g.x,mata?2.36:g.y+2.52+.09*sin(faza*3),mata?-.78:g.z);
      nagroda.scale.setScalar(mata?1.07:.64);
      nagroda.rotation.set(-.23,k,.14*sin(faza*2),'YXZ');
    }
    wzory.forEach(({obj,typ,naszywka})=>{
      obj.visible=sen&&h.wybor===typ;
      naszywka.visible=obj.visible;
      if(!obj.visible) return;
      obj.scale.setScalar(.76*(spokoj?1:ogranicz(h.czas*1.55,0,1)));
      obj.rotation.x=-.16;
    });
    iskry.forEach((o,i)=>{
      const u=i*.618*PI*2+faza*.13, r=1.36+(i%7)*.29;
      const wybuch=h?.etap==='wstep'&&!spokoj?ogranicz(h.czas-.56,0,1):1;
      o.visible=!!(sen||zblizenie||mata||h?.etap==='dom');
      o.position.set((meta||mata?0:g.x)+cos(u)*r*wybuch,
        (meta?2.87:1.75)+sin(u*2+i)*1.28+.16*sin(faza*2+i),
        (meta?-6.5:mata?0:g.z)+sin(u)*r*.77);
      o.scale.setScalar((i%6===0?.34:.95)*(.72+.28*sin(i+faza*3)));
      if(zblizenie&&o.position.z>g.z-.4) o.position.z=g.z-.64;
      if(sen&&o.position.z>-6.7) o.position.z=-6.93;
      o.rotation.z=u;
    });
  };
}
