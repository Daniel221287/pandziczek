import { Bryly, obiekt } from './silnik.js';

// Zajączek z półki Pandziczka. Oś +Z wskazuje nosek, punkt zerowy jest pod stopami.
export function zajaczek(model, scena) {
  const { sin, cos, max, abs } = Math;
  const grupa = obiekt(scena), tulow = obiekt(grupa);
  const krem = 0xffefd7, wanilia = 0xfff8e9, roz = 0xfa9598, nitka = 0x6a393a;
  const uszyj = (rodzic, bryly, ...p) => obiekt(rodzic, model(bryly.t), ...p);
  const plusz = (b, x, y, z, rx, ry, rz, kolor = krem, kat = 0, n = 14) =>
    b.bryla(x, y, z, rx, ry, rz, kolor, kat, 2, n);

  const brzuszek = new Bryly();
  plusz(brzuszek, 0, .282, -.017, .227, .243, .2, 0xf9dfc1, 0, 20);
  plusz(brzuszek, 0, .263, .075, .178, .185, .129, wanilia, 0, 18);
  // Aplikacja z filcu, jak dwa płatki serca zszyte na piersi.
  for (const s of [-1, 1]) plusz(brzuszek, s*.021, .314, .197, .029, .054, .012, 0xe75d69, -s*.63, 12);
  for (const s of [-1, 1]) {
    plusz(brzuszek,s*.033,.332,.208,.0022,.008,.0022,0xffc7ba,-s*.85,7);
    plusz(brzuszek,s*.035,.309,.208,.0022,.007,.0022,0xffc7ba,s*.65,7);
  }
  // Puszysty pompon nad piętami.
  plusz(brzuszek, 0, .21, -.238, .107, .107, .106, wanilia, 0, 17);
  for (let k = 0; k < 6; k++) plusz(brzuszek, .049*sin(k*1.047), .21+.049*cos(k*1.047), -.25, .063, .063, .07, wanilia, 0, 9);
  uszyj(tulow, brzuszek);

  const pyszczek = new Bryly();
  // Nieco szersze policzki, cieplejszy cień pod brodą i rumieńce w samym materiale.
  const profil = [[-1,0],[-.96,.36],[-.86,.62],[-.71,.79],[-.53,.92],[-.35,.98],[-.18,1],[0,.995],[.24,.947],[.47,.85],[.67,.716],[.82,.555],[.937,.34],[1,0]];
  pyszczek.bryla(0,0,0,.331,.267,.277,krem,0,2,36,profil);
  for (let i=0; i<pyszczek.t.length; i+=10) {
    const a=pyszczek.t, x=(abs(a[i])-.19)/.063, y=(a[i+1]+.057)/.042;
    const rumieniec = a[i+2] > 0 ? Math.exp(-x*x-y*y) : 0;
    a[i+7]-=.35*rumieniec; a[i+8]-=.22*rumieniec;
  }
  plusz(pyszczek,0,-.058,.253,.099,.071,.044,wanilia,0,20);
  pyszczek.bryla(0,-.039,.296,.031,.021,.017,0x994c4e,0,2,18,[[-1,0],[-.71,.52],[.27,1],[.76,.88],[1,0]]);
  plusz(pyszczek,0,-.064,.297,.004,.014,.004,nitka,0,8);
  for(const s of [-1,1]) {
    plusz(pyszczek,.009*s,-.078,.294,.014,.004,.004,nitka,-.48*s,8);
    plusz(pyszczek,.028*s,-.079,.291,.013,.004,.004,nitka,.47*s,8);
  }
  const glowa = uszyj(tulow, pyszczek, 0,.689,.022);
  const koraliki = new Bryly();
  for (const s of [-1, 1]) {
    koraliki.bryla(.125*s,0,0,.043,.049,.027,0x301b22,0,3,18,null,0,s*.31);
    koraliki.bryla(.125*s-.009,.017,.026+.003*s,.011,.012,.007,0xffffff,0,4,9);
    koraliki.bryla(.125*s+.011,-.014,.026-.003*s,.005,.005,.004,0xffdaba,0,4,7);
  }
  const oczy = uszyj(glowa, koraliki,0,.003,.251);

  // Zamknięte oczy to dwa wyszyte łuki. Przy mrugnięciu znika połysk koralików.
  const luki = new Bryly();
  for (const s of [-1, 1]) {
    for(let j=-1; j<=1; j++) {
      const x=.125*s+.019*j;
      const z=.275*Math.sqrt(1-(x/.33)**2);
      luki.bryla(x,.005-.006*j*j,z,.016,.0055,.006,0x492c30,-.52*j,2,8,null,.24,s*.31);
    }
  }
  const powieki = uszyj(glowa,luki);
  // Zaginamy każdą obręcz uszka po łuku razem z normalnymi. Bez szwu na zgięciu.
  function ucho(opada) {
    const b = new Bryly(), kat = opada ? .33 : -.17, luk = opada ? 3.08 : -.086;
    const r = (opada ? .461 : .398)/luk;
    const ksztalt = [[0,0],[.055,.46],[.12,.58],[.18,.68],[.25,.75],[.32,.81],[.4,.87],[.48,.91],[.54,.95],[.61,.98],[.69,1],[.75,.997],[.81,.958],[.86,.89],[.9,.8],[.94,.665],[.97,.485],[.99,.29],[1,0]];
    b.bryla(0,0,0,.084,1,.053,krem,0,2,24,ksztalt);
    for(let i=0; i<b.t.length; i+=10) {
      const w=b.t, x=w[i], t=w[i+1], a=kat+luk*t, nx=w[i+3], ny=w[i+4];
      w[i]=r*(cos(kat)-cos(a))+x*cos(a);
      w[i+1]=r*(sin(a)-sin(kat))-x*sin(a);
      w[i+3]=nx*cos(a)+ny*sin(a);
      w[i+4]=ny*cos(a)-nx*sin(a);
      // Owalne wnętrze ucha okala pasek jasnego pluszu.
      if(w[i+2]>.01) {
        const d=(x/.055)**2+((t-.55)/.35)**2, f=Math.min(1,max(0,(1.21-d)*3));
        w[i+7]-=.34*f; w[i+8]-=.21*f;
      }
    }
    return uszyj(glowa,b,opada ? .123 : -.126,.167,-.027);
  }
  const lewe=ucho(false), prawe=ucho(true);
  const lapki=[], stopy=[];
  for(const s of [-1,1]) {
    const reka = new Bryly();
    plusz(reka,0,-.098,0,.082,.153,.081,krem,0,16);
    plusz(reka,0,-.17,.063,.039,.043,.012,roz,0,14);
    lapki.push(uszyj(tulow,reka,s*.192,.402,.043));
    const noga=new Bryly();
    plusz(noga,0,0,0,.113,.106,.157,krem,0,18);
    for(let i=0; i<noga.t.length; i+=10) {
      if(noga.t[i+1]<-.081) { noga.t[i+7]-=.36; noga.t[i+8]-=.23; }
    }
    for(const j of [-1,1]) plusz(noga,j*.026,.022,.149,.003,.021,.004,0xeac2a0,j*.15,8);
    stopy.push(uszyj(grupa,noga,s*.119,.106,.064));
  }

  function ruch(t,bieg=0,hej=0,spokoj=false,spi=false) {
    if(spi) { bieg=0; hej=0; }
    const fala=spokoj || spi ? 0 : sin(2.6*t), faza=11*t;
    const oddech=spi && !spokoj ? sin(t*1.52) : 0;
    const trucht=spokoj ? 0 : bieg, macha=spokoj ? 0 : hej;
    const lot=max(0,sin(faza))*trucht;
    tulow.position.y=.006*fala+.119*lot-.026*max(0,-sin(faza))*trucht+.015*macha*(1+sin(t*7));
    tulow.scale.set(1+.006*oddech,1+.012*oddech,1+.021*oddech);
    tulow.rotation.x=.14*trucht;
    glowa.rotation.set(-.224+.034*fala-.113*hej-.06*lot,.056*fala,.045+.034*fala+.117*hej);
    lewe.rotation.z=.06*fala-.14*hej+trucht*.13*sin(faza-.8);
    prawe.rotation.z=.026*fala+.095*hej+trucht*.124*sin(faza-1.1);
    lewe.rotation.x=-.048-trucht*.27*sin(faza-.47);
    prawe.rotation.x=.065+trucht*.18*sin(faza-.93);
    const mrug = spokoj ? 0 : max(0,1-abs((t+.1)%4.2-2.1)*9.4);
    if(spi) {
      glowa.rotation.set(-.035+.011*oddech,.072,-.136);
      lewe.rotation.z=.31;
      prawe.rotation.z=-.12;
    }
    oczy.visible=!spi && mrug<.68;
    powieki.rotation.z=spi ? Math.PI : 0;
    powieki.visible=!oczy.visible;
    oczy.scale.y=1-.92*mrug;
    for(let i=0; i<2; i++) {
      const s=2*i-1, gest=i===0 ? hej : 0;
      const powitanie=1.96*gest+.305*macha*(1-i)*sin(t*10);
      lapki[i].rotation.set(-.38-.26*lot+.37*gest,.48*gest,s*(.29+.05*fala+.24*lot+powitanie));
      lapki[i].position.set(s*(.192+.027*gest),.402+.032*gest,.043+.041*gest);
      if(spi) lapki[i].rotation.set(-1.06,0,-s*.596);
      const stopa=stopy[i];
      stopa.position.y=.106+.105*lot;
      stopa.position.z=.064-.057*trucht*cos(faza);
      stopa.rotation.set(.38*lot*cos(faza),s*.17,0);
    }
  }
  ruch(0);
  return { grupa, ruch };
}
