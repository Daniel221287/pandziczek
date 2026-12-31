import { Bryly, obiekt } from './silnik.js';
import { grzyby, dom, ogranicz, kat } from './spacer.js';
const {sin,cos,PI}=Math;
const kreska=[[0,0],[0,1],[1,.96],[1,0]];
const kapelusz=[[0,0],[.01,.92],[.16,1],[.56,.86],[.91,.54],[1,0]];
const lisc=[[0,0],[.35,1],[1,0]];
function losuj() {
  let z=173;
  return ()=>((z=Math.imul(z,1664525)+1013904223>>>0)/4294967296);
}
export function wyspa({model, cienie: zapiszCienie}, scena) {
  const mapa=document.createElement('canvas');mapa.width=mapa.height=512;
  const pedzel=mapa.getContext('2d');
  pedzel.fillStyle='white';pedzel.fillRect(0,0,512,512);
  pedzel.translate(256,256);pedzel.scale(512/21,512/21);
  const plama=(x,z,r,gestosc)=>{
    const g=pedzel.createRadialGradient(x,z,0,x,z,r);
    g.addColorStop(0,'rgba(0,0,0,'+gestosc+')');g.addColorStop(1,'rgba(0,0,0,0)');
    pedzel.fillStyle=g;pedzel.fillRect(x-r,z-r,2*r,2*r);
  };
  const los=losuj(), ziele=[0x287a61,0x459959,0x65b95a,0x327e69,0x87bf47];
  const wybierz=t=>t[Math.floor(los()*t.length)];
  const stale=new Bryly();
  let cel=stale;
  const b=(...a)=>cel.bryla(...a), zaslony=[];
  function zamknij(x,z,r) {
    zaslony.push({x,z,r,o:obiekt(scena,model(cel.t))});
    cel=stale;
  }
  const niebo=obiekt(scena,model(new Bryly().bryla(0,0,0,65,65,65,0,0,7,30).t));
  niebo.scale.x=-1;
  const cien=model(new Bryly().dysk(0x302440,9).t);
  const ziemia=(x,z,r,dl=r*.64)=>{const o=obiekt(scena,cien,x,.019,z,true);o.scale.set(r,1,dl);return o;};
  b(0,-.38,0,55,1,55,0x56b6b5,0,5,50,[[0,1],[0,0]]);
  b(0,0,0,10.45,1,10.45,0xcf9453,0,1,72,[[-1,.99],[-.2,1],[-.06,.99],[0,.977]]);
  b(0,0,0,10.25,1,10.25,0,0,6,72,[[0,1],[0,0]]);
  // Góry, korony i chmury nad wodą.
  for(let i=0;i<32;i++) {
    const k=PI*2*i/32, x=sin(k),z=cos(k),od=21+los()*11, h=3+los()*8;
    b(od*x,-1,od*z,4+los()*4,h,5,wybierz([0x669995,0x649dab,0x71a4a8,0x8db6bc]),0,1,12);
    if(i%3===0) for(let j=0;j<4;j++) b(x*31+j*1.52-2,8+2*sin(3*k)+sin(j),z*31,2,1.3,1.64,0xffedcd,0,4,9);
    const r=15+los()*4;
    cel=new Bryly(); b(x*r,-1,z*r,3,2+los()*2,3,wybierz([0x427f75,0x398877,0x78a46c]),0,1,9); zamknij(x*r,z*r,3);
  }
  function arbol(x,z,r) {
    b(x,0,z,.32*r,2.7*r,.34*r,0xab6443,.05,1,8,[[0,1.65],[.28,.88],[1,.72]]);
    for(let i=-1;i<=1;i++) {
      if(i) b(x+.31*i*r,1.2*r,z,.16*r,1.5*r,.16*r,0x95513b,-i*.56,1,7,kreska);
      b(x+i*r*.84,(3.47-Math.abs(i)*.67)*r,z+cos(i*2)*.34,1.33*r,(1.93-.6*Math.abs(i))*r,1.4*r,wybierz(ziele),-i*.2,1,11);
      b(x+i*r*.8,(4.32-Math.abs(i)*.69)*r,z+.5,1.02*r,1.2*r,1.05*r,wybierz([0x6ebb52,0x98c84e,0x53af5f]),-i*.2,1,9);
    }
  }
  function bambus(x,z,h,k) {
    for(let j=0;j<4;j++) {
      const od=h*j/4,c=x-sin(k)*od,y=cos(k)*od;
      b(c,y,z,.11,h*.259,.11,0x5ca044,k,1,7,kreska);
      b(c,y,z,.128,.071,.128,0xc0d865,k,1,7,kreska);
      if(j>1) for(const d of [-1,1]) b(c+d*.25,y+.16,z,.125,.565,.064,d<0?0xa9d342:0x479c4b,-d*(.66+los()*.54),1,6);
    }
  }
  for(let i=0;i<26;i++) {
    const k=i*Math.PI/13,x=sin(k),z=cos(k);
    cel=new Bryly();
    if(i%2===0 && i!==12 && i!==14) arbol(11.9*x,11.9*z,.78+los()*.49);
    if(i%4===1) for(let j=-1;j<2;j++) bambus(10.3*x+j*.36,z*10.25,3+los()*2,-j*.12);
    for(let j=0;j<3;j++){
      const a=k+los()*.235,r=9.9+los()*.45,s=.45+los()*.63;
      b(r*sin(a),.04,r*cos(a),s,.4+los()*.46,s,wybierz(ziele),0,1,8);
    }
    zamknij(10.3*x,10.3*z,3.8); plama(9.92*x,9.92*z,1.67,.66);
    const a=12.3+los()*2.2;
    b(a*x,-.29,a*z,1,.54,.91,0x899692,.24,1,8);
  }
  // Piaszczyste przejście. Łodygi i kwiaty po bokach drogi.
  for(let i=0;i<238;i++) {
    const k=los()*2*PI,r=Math.sqrt(los())*9.78,x=r*cos(k),z=r*sin(k);
    if(Math.abs(x-1.42*sin((z+2.9)*.81)-.36)<1.17 || Math.hypot(x,z+7.9)<1.6){
      b(x,.012,z,.035+.13*los(),.014,.06+.05*los(),wybierz([0xffdf98,0xe0a362,0xedc389]),0,1,6);
      continue;
    }
    const n=los();
    plama(x+.065,z-.04,.32+n*.17,.58);
    if(i%4===0) plama(x+.29,z-.23,.36,.23);
    for(let j=-1;j<2;j++) b(x,.0,z,.078,.12+n*.26,.08,wybierz([0x66ac4b,0x78be47,0xadd849]),j*.64,1,5,lisc);
    if(i%4===0) {
      const h=.29+n*.2, c=wybierz([0xff7190,0xfff9d5,0xffad33,0xf6a3ea,0xfff5ec]);
      for(let j=0;j<5;j++) {
        const a=j*1.257;
        b(x+.105*cos(a),h+.09*sin(a),z-.045*sin(a),.099,.098,.065,c,0,1,6);
      }
      b(x,h,z+.055,.087,.08,.065,0xffb620,0,1,7);
    }
  }
  for(const g of grzyby) {
    const {x,z}=g; ziemia(x,z,1.42,1.22);
    b(x,0,z,.35,.33,.32,0xffe6b7,0,1,15,kreska);
    b(x,.19,z,.85,.36,.83,0xed4e54,0,1,24,kapelusz);
    for(let i=0;i<7;i++){
      const k=i*2*PI/7, r=i===0?0:.51;
      b(x+cos(k)*r,i===0?.54:.465,z+sin(k)*r,.115,.045,.112,0xfff6d8,0,1,9);
    }
  }
  // Dom świetlików — pień, ganek, okrągłe drzwi, kwiat zamiast dachu.
  const z=-9.78;
  cel=new Bryly(); ziemia(0,z,2.5,2);
  b(0,0,z,1.42,2.75,1.22,0xae6444,0,1,28,[[0,1.23],[.25,.93],[.8,1],[1,1.12]]);
  for(let i=0;i<22;i++){
    const a=PI*2*i/22;
    b(1.33*sin(a),1.27,z+1.14*cos(a),.21,1.43,.2,i%2?0xc8804b:0xc27342,0,1,8);
  }
  b(0,.84,z+1.31,.81,1.14,.28,0x673d40,0,1,23);
  b(0,.79,z+1.42,.66,1.04,.22,0x338e87,0,1,20);
  b(.39,.73,z+1.61,.12,.12,.09,0xffcc53,0,3);
  b(0,1.24,z+1.62,.29,.29,.07,0xffce65,0,4,18);
  for(const d of [-1,1]) {
    b(d,.75,z+1.17,.17,1.45,.17,0xfac870,0,1,10,kreska);
    b(d,1.57,z+1.17,.29,.33,.3,0xff9543,0,4);
  }
  b(0,2.32,z,2.22,1.19,1.94,0x21867d,0,1,27,kapelusz);
  for(let i=0;i<13;i++){
    const k=i*2*PI/13;
    b(1.19*sin(k),2.93,z+1.19*cos(k),.54,.35,1.18,i%2?0xff7c85:0xf95475,0,1,12,null,.46,k);
  }
  b(0,3.54,z,.94,.55,.94,0xffba39,0,1,16);
  b(0,4.05,z,.12,.76,.12,0x588f44,.33,1,8,kreska);
  b(.19,4.58,z,.71,.22,.33,0x7dcc49,.46);
  b(-.53,4.73,z,.52,.19,.3,0x5bb242,-.71);
  for(let i=0;i<6;i++) b(0,.06,z+1.6+i*.26,.98-i*.091,.056,.195,0xecac60,0,1,12);
  for(const s of [-1,1]) {
    const p=(u)=>[s*(1.22+u*5.2),2.71-.81*sin(u*Math.PI),-8.57+u*2.15];
    b(s*6.42,0,-6.42,.12,2.98,.12,0x985139,0,1,8,kreska);
    b(s*6.42,2.96,-6.42,.24,.24,.24,0xffca4e);
    for(let i=0;i<=28;i++) {
      const [x,y,z]=p(i/28);
      b(x,y,z,.136,.04,.055,0x954c39,-s*.44*cos(i*PI/28),1,6);
      if(i%4===2) b(x,y-.22,z,.215,.255,.19,wybierz([0xff9383,0xffd362,0xffed9a]),0,4,8);
    }
  }
  zamknij(0,z,2.5);
  zapiszCienie(mapa);
  obiekt(scena,model(stale.t));
  scena.remove(niebo); scena.add(niebo);
  const znacznik=obiekt(scena,model(new Bryly().dysk(0xfffaf0,8).t),0,.047,0,true);
  const krag=obiekt(scena,model(new Bryly().dysk(0xffed73,8).t),dom.x,.154,dom.z,true);
  const promien=model(new Bryly().dysk(0xffcf38,10).t);
  const korpus=new Bryly().bryla(0,0,0,.305,.315,.296,0xffbb19,0,4,16)
    .bryla(0,-.07,.08,.252,.252,.25,0xffe65c,0,4,14);
  for(const s of [-1,1]) {
    korpus.bryla(s*.09,.02,.317,.036,.053,.027,0x492439,0,1,8);
    korpus.bryla(s*.169,-.067,.272,.05,.024,.038,0xff9473,0,4,7);
    korpus.bryla(s*.104,.298,0,.019,.13,.019,0x863e2f,-.5*s,1,6);
    korpus.bryla(s*.167,.399,0,.048,.048,.048,0xffb740,0,4,8);
  }
  const owad=model(korpus.t);
  const skrzydlo=model(new Bryly().bryla(.32,0,0,.254,.127,.084,0xdafbff,0,4,10).t);
  const muchy=Array.from({length:5},()=>{
    const s=obiekt(scena,owad);
    const l=obiekt(s,skrzydlo,0,.11,-.05),p=obiekt(s,skrzydlo,0,.11,-.05);
    const aura=obiekt(s,promien,0,0,-.13,true);
    aura.scale.setScalar(1.26);
    const kolo=obiekt(scena,krag.ksztalt,0,.033,0,true);
    return {s,l,p,aura,kolo};
  });
  const lampki=[-1,0,1].map(x=>{
    const a=obiekt(scena,promien,x,x===0?1.24:1.55,-8.01,true);
    a.scale.setScalar(1.56);return a;
  });
  const gwiazda=model(new Bryly().bryla(0,0,0,.06,.12,.06,0xffef79,0,4,6).bryla(0,0,0,.13,.045,.05,0xfffbab,0,4,6).t);
  const pyl=Array.from({length:24},()=>obiekt(scena,gwiazda));
  const cienie=[ziemia(0,0,1.22,.84),ziemia(0,0,.76,.43)];
  function rysuj(g,kamera,k,spokoj) {
    const t=g.czas, ruch=spokoj?0:1;
    niebo.position.copy(kamera.position);
    // Nie stawiaj gałęzi między graczem a kamerą, także podczas obrotu nad brzegiem.
    for(const {x,z,r,o} of zaslony) {
      const bok=(x-g.x)*cos(k)-(z-g.z)*sin(k);
      const tyl=(x-g.x)*sin(k)+(z-g.z)*cos(k);
      o.visible=tyl<.25||Math.abs(bok)>r+1.35;
    }
    cienie.forEach((s,i)=>{ s.position.set(g.x+(i?0:.11),.033+i*.008,g.z);s.visible=!g.bezCienia&&(!i||g.y<.35); });
    znacznik.visible=!!g.cel;
    if(g.cel) { znacznik.position.set(g.cel.x,.051,g.cel.z); znacznik.scale.setScalar(.42); }
    krag.visible=g.doDomu&&!g.brama&&!g.meta; krag.scale.setScalar(1.3+ruch*.09*sin(5*t));
    lampki.forEach(o=>{o.visible=g.doDomu&&!g.brama&&zaslony[zaslony.length-1].o.visible; o.quaternion.copy(kamera.quaternion); o.rotateX(PI/2); });
    muchy.forEach(({s,l,p,aura,kolo},i)=>{
      const m=g.muchy[i]; s.visible=!!m&&!g.ukryj; kolo.visible=s.visible&&!m.zlapana;
      if(!m) return;
      const n=m.nr||0;
      const u=g.meta?1:m.zlapana?ogranicz((t-m.start)*2.6,0,1):0;
      const faza=2*PI*n/5+t*.97*ruch;
      // Towarzysze przelatują nad słuchawkami zamiast zasłaniać oczy.
      const wyzej=ogranicz((cos(faza-k)-.43)*2.34,0,1);
      const x=g.x+1.05*sin(faza), z=g.z+.94*cos(faza);
      const y=g.y+1.37+.08*n+wyzej*1.05;
      // Przy domku każdy ma własne miejsce w łuku. Nie wlatują w drzwi.
      const r=g.meta?(spokoj?1:ogranicz(g.finisz*1.65,0,1)):0;
      const miejsce=2*n/(g.muchy.length-1)-1;
      const szerokosc=ogranicz(kamera.aspect*2.7,.98,1.56);
      const bok=miejsce*szerokosc;
      const celX=g.x*(spokoj?1:.38)+cos(k)*bok-sin(k)*.32;
      const celZ=g.z-sin(k)*bok-cos(k)*.32;
      const celY=2.49+.43*(1-miejsce*miejsce);
      s.position.set(m.x*(1-u)+u*x+(celX-x)*r,
        (1-u)*1.15+y*u+.13*ruch*sin(t*3+i)+(celY-y)*r,
        m.z*(1-u)+u*z+(celZ-z)*r);
      s.rotation.set(-.19,k,0,'YXZ');
      s.scale.setScalar(m.zlapana ? .57+r*(Math.min(.94,3.8/g.muchy.length)-.57) : 1);
      l.rotation.z=.45+ruch*.38*sin(18*t+i); p.rotation.z=PI-l.rotation.z;
      aura.rotation.x=PI/2;
      kolo.position.set(m.x,.043,m.z); kolo.scale.setScalar(.53+ruch*.055*sin(t*3));
    });
    pyl.forEach((o,j)=>{
      const m=g.muchy[j%g.muchy.length],a=j*2.4+t*ruch;
      const r=g.meta?1.25+(j%8)*.21:.6+(j%4)*.085;
      const x=g.meta?0:m.x,z=g.meta?-7.41:m.z;
      o.visible=!spokoj&&!g.ukryj&&(g.meta||!m.zlapana||t-m.start<.52);
      o.position.set(x+sin(a)*r,(g.meta?2.36:1.37)+sin(j*3+t*2)*.66,z+cos(a)*r);
      o.scale.setScalar(.18+(1+cos(j+t*4))*(g.meta?.48:.24));
    });
  }
  return rysuj;
}

export function animuj(panda,g,spokoj,k) {
  const {grupa,czesci:p}=panda, v=Math.min(1,Math.hypot(g.vx,g.vz)/3.2);
  const t=g.czas,ruch=spokoj?0:1,w=sin(g.krok)*v;
  const skok=Math.min(1,g.y*2), hej=g.meta?1:ogranicz(g.radosc*2,0,1);
  const podskok=g.meta?Math.abs(sin(g.finisz*5))*.22:Math.abs(w)*.089-.024*w**4;
  grupa.position.set(g.x,g.y+ruch*podskok,g.z);
  grupa.rotation.y=g.kat+(g.meta?kat(k-g.kat)*Math.min(1,g.finisz*2):0);
  p.Body.scale.y=1+.014*ruch*sin(t*2.9);
  p.Head.rotation.x=-.21+.09*v+.034*ruch*cos(t*2.4);
  p.Head.rotation.z=ruch*(-.056*w+.052*sin(t*1.82)*(1-v));
  p.Head.rotation.y=.11*sin(1.53*t)*ruch*(1-v);
  if(p.Mouth) {
    const a=ogranicz(g.usta||0,0,1);
    p.Mouth.visible=a>.03;
    p.Mouth.scale.y=Math.max(.02,a);
  }
  const blink=Math.max(.08,Math.min(1,Math.abs((t+1.15)%3.46-1.73)*13));
  p.EyeL.scale.y=p.EyeR.scale.y=spokoj?1:blink;
  for(const s of [-1,1]) {
    const l=s===1?'L':'R';
    p['Leg'+l].rotation.x=-s*(w*.56+skok*.46);
    // Po machaniu bark wraca do pełnej pozycji chodu, łącznie z osią Y.
    p['Arm'+l].rotation.set(s*w*.53-.41*skok-.28*hej,0,
      s*Math.min(1.79,.038+.14*v+skok*1.02+hej*(1.57+.26*ruch*sin(t*14))));
  }
}
