// Ożywiony Pandziczek: warstwy wycięte z oficjalnych filmików poruszane w WebGL2.
// Pyszczek, powieczki i tęczówki liczy shader na prawdziwych pikselach postaci,
// dzięki czemu bohater wygląda dokładnie tak jak w odcinkach.

import { WERSJA } from './wersja.js';
import { Plynnosc, WOLNO, LimitMowy } from './wspolne/plynnosc.js';

/** Jeden zgubiony plik na słabym internecie nie może zostawić dziecka z nieruchomym obrazkiem zamiast Pandziczka: próbujemy trzy razy. */
async function dajPlik(adres, jak = 'blob') {
  for (let i = 0; ; i++) try { const o = await fetch(adres); if (!o.ok) throw new Error(`${adres}: ${o.status}`); return await o[jak](); } catch (e) { if (i > 3) throw e; await new Promise((r) => setTimeout(r, 700 + i * 1600)); }
}

const POWIEKI = { barwa: [.092, .077, .073], blask: [.132, .112, .105], kreska: [.018, .014, .014], krycie: .97 };       // Pandziczek
const WARSTWY = ['tulow', 'lapka_dol', 'glowa', 'lapka_gora'];

const WIERZCHOLEK = `#version 300 es
precision highp float;
layout(location=0) in vec2 a_uv;
uniform vec4 u_prostokat;            // x, y, w, h warstwy w układzie postaci
uniform vec4 u_widok;                // skala, przesunięcie x, y, (wolne)
uniform vec2 u_ekran;                // rozmiar płótna
uniform int u_rodzaj;                // 0 tułów, 1 łapka w dole, 2 głowa, 3 łapka w górze
uniform vec4 u_cialo;                // os x, dół, przechył, rozciągnięcie
uniform float u_skok;
uniform vec4 u_brzuch;               // środek, promienie
uniform float u_oddech;
uniform vec2 u_szyja;
uniform vec4 u_glowa;                // obrót, dx, dy, skala
uniform vec2 u_obrot3d;              // w bok, góra-dół
uniform vec4 u_glowa_el;             // środek, promienie
uniform vec3 u_nos;                  // środek, marszczenie
uniform vec3 u_ucho[2];
uniform vec2 u_uszy;
uniform vec4 u_lapka;                // zawias x, y, kąt, długość
uniform vec2 u_lapka_przes;
out vec2 v_p;

mat2 obrot(float a){ float c=cos(a), s=sin(a); return mat2(c,s,-s,c); }

vec2 oddychaj(vec2 p){
  vec2 q=(p-u_brzuch.xy)/(u_brzuch.zw*1.25);
  float g=exp(-dot(q,q));
  p+=(p-u_brzuch.xy)*vec2(0.026,0.018)*u_oddech*g;
  return p;
}

void main(){
  vec2 p=u_prostokat.xy+a_uv*u_prostokat.zw;
  v_p=p;
  if(u_rodzaj==0){
    p=oddychaj(p);
    // barki lekko idą za głową, żeby szyja nie wyglądała na sztywną
    float w=smoothstep(u_brzuch.y-u_brzuch.w*.55, u_szyja.y-40., p.y);
    p.x+=(u_glowa.y*.35 - u_glowa.x*40.)*w;
    p.y+=u_glowa.z*.25*w - u_oddech*3.*w;
  } else if(u_rodzaj==2){
    for(int i=0;i<2;i++){
      vec2 d=p-u_ucho[i].xy;
      float w=exp(-dot(d,d)/(u_ucho[i].z*u_ucho[i].z*1.1));
      float a=(i==0?u_uszy.x:u_uszy.y)*w;
      vec2 zawias=u_ucho[i].xy+(u_glowa_el.xy-u_ucho[i].xy)*.35;
      p=zawias+obrot(a)*(p-zawias);
    }
    vec2 q=(p-u_glowa_el.xy)/u_glowa_el.zw;
    float z=exp(-dot(q,q)*1.05);
    vec2 n=(p-u_nos.xy)/vec2(130.,95.);
    z+=.42*exp(-dot(n,n));
    p+=u_obrot3d*vec2(46.,36.)*(z-.35);
    p.x=u_glowa_el.x+(p.x-u_glowa_el.x)*(1.-abs(u_obrot3d.x)*.03);
    p=u_szyja+obrot(u_glowa.x)*(p-u_szyja)*u_glowa.w;
    p+=u_glowa.yz;
    p.y-=u_oddech*4.;
  } else {
    vec2 d=p-u_lapka.xy;
    float t=clamp(length(d)/u_lapka.w,0.,1.);
    if(u_rodzaj==3) t=clamp(dot(d,normalize(vec2(-.32,-1.)))/u_lapka.w,0.,1.);
    float w=smoothstep(0.,.9,t);
    p=u_lapka.xy+obrot(u_lapka.z*mix(.35,1.,w))*d+u_lapka_przes*w;
    p.y-=u_oddech*3.;
    if(u_rodzaj==1) p.x-=u_oddech*4.;
  }
  // całe ciało: przechył, sprężynowanie, podskok
  float h=u_cialo.y-p.y;
  p.x=u_cialo.x+(p.x-u_cialo.x)*(1.-u_cialo.w*.55)+h*u_cialo.z;
  p.y=u_cialo.y-h*(1.+u_cialo.w)-u_skok;
  vec2 e=p*u_widok.x+u_widok.yz;
  gl_Position=vec4(e/u_ekran*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
}`;

const FRAGMENT_ZWYKLY = `#version 300 es
precision highp float;
in vec2 v_p; out vec4 wynik;
uniform sampler2D u_obraz;
uniform vec4 u_prostokat;
uniform float u_krycie;
void main(){
  vec4 c=texture(u_obraz,(v_p-u_prostokat.xy)/u_prostokat.zw);
  wynik=c*u_krycie;                      // alfa wymnożona przy wczytaniu
}`;

// Ruch całego ciała: krótki film z tym samym Pandziczkiem. Lewa połowa klatki to kolor, prawa to przezroczystość.
const WIERZCHOLEK_FILM = `#version 300 es
precision highp float;
layout(location=0) in vec2 a_uv;
uniform vec4 u_prostokat, u_widok; uniform vec2 u_ekran; out vec2 v_uv;
void main(){ v_uv=a_uv; vec2 p=(u_prostokat.xy+a_uv*u_prostokat.zw)*u_widok.x+u_widok.yz; gl_Position=vec4(p.x/u_ekran.x*2.-1., 1.-p.y/u_ekran.y*2., 0., 1.); }`;
const FRAGMENT_FILM = `#version 300 es
precision highp float;
in vec2 v_uv; out vec4 wynik;
uniform sampler2D u_obraz; uniform vec2 u_piksel;
void main(){
  float x=clamp(v_uv.x, u_piksel.x*2., 1.-u_piksel.x*2.)*.5;
  vec3 c=texture(u_obraz,vec2(x,v_uv.y)).rgb; float a=smoothstep(.04,.96,texture(u_obraz,vec2(x+.5,v_uv.y)).g);
  wynik=vec4(c*a,a);
}`;

const FRAGMENT_GLOWA = `#version 300 es
precision highp float;
in vec2 v_p; out vec4 wynik;
uniform sampler2D u_obraz, u_teczowki, u_wnetrze;
uniform vec4 u_prostokat;
uniform float u_krycie;
uniform vec4 u_oko[2];                  // środek, promienie
uniform vec3 u_teczowka[2];             // środek, promień
uniform vec4 u_powieki;                 // górna L, górna P, dolna L, dolna P  (0 otwarte, 1 zamknięte)
uniform float u_luk;                    // wygięcie zamkniętych powiek (dodatnie = uśmiech)
uniform vec2 u_wzrok; uniform float u_oczy_skala;
uniform float u_kat;
uniform vec3 u_usta;                    // środek, połowa szerokości
uniform float u_usta_kat;
uniform float u_warga[33];
uniform vec4 u_mowa;                    // otwarcie px, szerokość, okrągłość, uśmiech
uniform vec3 u_nos;                     // środek, marszczenie
uniform float u_rumieniec;
uniform float u_dol;                    // 1: dolna warga to równy łuk, choć uśmiech ma kształt „w” (zajączek)
uniform float u_kryciePowiek; uniform vec3 u_barwaPowiek, u_barwaKreski, u_blaskPowiek;   // jasny Zajączek nie może mieć czarnych powiek pandy

vec2 g_x, g_y;                          // pochodne liczone raz, przed nieciągłościami
vec4 obraz(vec2 p){ return textureGrad(u_obraz,(p-u_prostokat.xy)/u_prostokat.zw,g_x/u_prostokat.zw,g_y/u_prostokat.zw); }
mat2 obrot(float a){ float c=cos(a), s=sin(a); return mat2(c,s,-s,c); }
float warga(float s){
  float x=(clamp(s,-1.,1.)*.5+.5)*32.; int i=int(min(floor(x),31.));
  return mix(u_warga[i],u_warga[i+1],x-float(i));
}

void main(){
  vec2 p=v_p;
  g_x=dFdx(v_p); g_y=dFdy(v_p);
  float px=max(length(g_x),length(g_y));      // rozmiar piksela ekranu w układzie postaci

  // nosek: marszczenie i węszenie
  vec2 dn=p-u_nos.xy;
  p.y+=u_nos.z*7.*exp(-dot(dn,dn)/(75.*75.));

  // ------------------------------------------------------------ pyszczek
  float wn=0., rabek=0.; vec3 wnetrze=vec3(0.);
  vec2 l=obrot(-u_usta_kat)*(p-u_usta.xy);
  float H=u_usta.z, s=l.x/H;
  if(abs(s)<2.2 && l.y>-120. && l.y<320.){
    float yw0=warga(s);
    // uśmiech unosi kąciki, okrągłe „o/u” zbliża je do siebie
    float blisko=exp(-pow((l.y-yw0)/62.,2.));
    l.y+=u_mowa.w*15.*min(s*s,1.6)*exp(-pow(max(abs(s)-1.,0.)*2.2,2.))*blisko;
    float f=1.-.27*u_mowa.z;
    s=s+(s/f-s)*exp(-pow(abs(s)/1.28,4.))*exp(-pow((l.y-yw0)/95.,2.));
    float G0=u_mowa.x; vec2 l0=vec2(s*H,l.y);
    if(G0>.4){
      float u=abs(s)/max(u_mowa.y,.08), okr=u_mowa.z;
      float yw=mix(warga(s),warga(0.)+1.5,okr*mix(.75,1.,u_dol)*smoothstep(1.7,.9,u));
      float G=u<1.?G0*mix(pow(1.-pow(u,2.4),.75),sqrt(1.-u*u),okr):0.;
      float gora=mix(.10,.36,u_mowa.z), dol=1.-gora;
      float yu=yw-gora*G, yl=yw+dol*G+u_dol*(1.-okr)*smoothstep(2.,26.,G)*max(0.,H*.40*(1.-s*s)-warga(s));
      if(l.y<yu){ l.y+=gora*G*(1.-smoothstep(0.,1.,(yu-l.y)/52.)); }
      else if(l.y>yl){
        float d=l.y-yl;
        float szczeka=mix(G,G0*exp(-pow(s/1.12,2.)),smoothstep(0.,62.,d));
        l.y-=dol*szczeka*pow(1.-clamp(d/210.,0.,1.),1.7);
        rabek=exp(-pow((d-1.5)/(3.+G*.045),2.))*smoothstep(3.,16.,G)*.80;
      } else {
        float t=(l.y-yu)/max(yl-yu,1.);
        wn=smoothstep(0.,1.6*px+.8,l.y-yu)*smoothstep(0.,1.6*px+.8,yl-l.y);
        vec2 q=vec2(.5+.5*s/max(u_mowa.y,.08),t*.88+.03);
        wnetrze=textureLod(u_wnetrze,q,0.).rgb;
        wnetrze*=mix(mix(.50,.86,u_dol),1.,smoothstep(0.,.42,t));
        wnetrze=mix(wnetrze,vec3(.085,.026,.03),okr*.80*(1.-smoothstep(.62,1.05,t)));
        rabek=exp(-pow((yl-l.y)/(3.2+G*.05),2.))*.9*smoothstep(4.,16.,G);
      }
      if(okr>.05){
        vec2 pol=vec2(max(u_mowa.y,.08)*H,max(G0*.5,3.));
        float sro=mix(warga(0.)+1.5,warga(s),.25)+(dol-gora)*.5*G0;
        float dalej=(length(vec2(l0.x,l0.y-sro)/pol)-1.)*min(pol.x,pol.y);
        rabek=max(rabek*(1.-okr),smoothstep(8.5,3.,dalej)*smoothstep(-3.5,-.5,dalej)*okr*smoothstep(3.,14.,G0));
      }
    }
    l.x=s*H;
    p=u_usta.xy+obrot(u_usta_kat)*l;
  }

  // ------------------------------------------------------------ oczka
  float powieka=0., kreska=0., polysk=0., cienOka=0.; int ktore=-1; vec2 pOko=p; float wOku=0.;
  for(int i=0;i<2;i++){
    vec2 r=u_oko[i].zw*vec2(1.045,1.06);
    vec2 d=p-u_oko[i].xy;
    float odl=dot(d/(r*2.3),d/(r*2.3));
    if(odl<1.){
      d/=mix(1.,u_oczy_skala,(1.-smoothstep(.12,1.,odl)));     // większe oczka przy zdziwieniu
      vec2 e=obrot(-u_kat)*d, e0=e;
      float u=e.x/r.x;
      if(abs(u)<1.){
        float n=sqrt(1.-u*u)*r.y;
        float g=i==0?u_powieki.x:u_powieki.y, b=i==0?u_powieki.z:u_powieki.w;
        float yc=-n*u_luk*.5+ (1.-u_luk)*n*.10;
        float yU=mix(-n,yc,clamp(g,0.,1.)), yL=mix(n,yc,clamp(b,0.,1.));
        float D1=r.y*.62, D2=r.y*.50;
        if(e.y<yU && e.y>-n-D1){
          float k=D1/(D1+yU+n);
          e.y=-n-D1+(e.y+n+D1)*k;
        } else if(e.y>yL && e.y<n+D2){
          float k=D2/(D2+n-yL);
          e.y=n+D2-(n+D2-e.y)*k;
        } else {
          ktore=i; pOko=u_oko[i].xy+obrot(u_kat)*e;
          float brzeg=(n-abs(e.y))/max(px,.6);
          wOku=smoothstep(.3,2.2,brzeg);
          cienOka=exp(-max(e.y-yU,0.)/(r.y*.20))*.42*smoothstep(-.2,.35,g+.25);
        }
        float zamk=smoothstep(.82,1.,min(g,b));
        kreska=max(kreska,zamk*exp(-pow((e0.y-yc)/((1.0+2.5*(1.-u*u))*max(1.,r.y/45.)),2.))*(1.-smoothstep(.78,.99,abs(u))));
      }
      // światło na powiece: górna wypukła, dolna delikatna poduszeczka
      float zg=clamp(i==0?u_powieki.x:u_powieki.y,0.,1.), zd=clamp(i==0?u_powieki.z:u_powieki.w,0.,1.);
      vec2 w=e0/r; float nad=smoothstep(.10,-.06,w.y+.12*u_luk*(1.-w.x*w.x));
      float gw=exp(-(w.x*w.x*1.5+(w.y+.52)*(w.y+.52)*4.6)), dw=exp(-(w.x*w.x*1.9+(w.y-.42)*(w.y-.42)*8.5));
      polysk=max(polysk,zg*zg*gw*nad+zd*zd*.62*dw*(1.-nad));
      powieka=max(powieka,min(zg,zd)*smoothstep(1.50,.92,length(w*vec2(1.,.92))));
      p=u_oko[i].xy+obrot(u_kat)*e;
    }
  }

  vec4 c=obraz(p);
  float a=max(c.a,.0001);
  vec3 k=c.rgb/a;

  if(ktore>=0){
    vec2 q=(pOko-u_teczowka[ktore].xy-u_wzrok)/(u_teczowka[ktore].z*1.12);
    if(dot(q,q)<1.35){
      float sk=1./(u_teczowka[ktore].z*2.24);
      vec4 t=textureGrad(u_teczowki,vec2((clamp(q.x,-.99,.99)*.5+.5+float(ktore))*.5,clamp(q.y,-.99,.99)*.5+.5),g_x*sk*vec2(.5,1.),g_y*sk*vec2(.5,1.));
      float ta=t.a*wOku*step(abs(q.x),1.)*step(abs(q.y),1.);
      k=mix(k,t.rgb/max(t.a,.0001),ta);
    }
    k*=1.-cienOka*wOku;
  }
  // powieczki: gładkie, ciemne, z miękkim światłem jak w odcinku z prezentami
  k=mix(k,u_barwaPowiek,powieka*u_kryciePowiek);
  k+=u_blaskPowiek*polysk;
  k=mix(k,u_barwaKreski,kreska*.96);

  k=mix(k,wnetrze,wn);
  k=mix(k,vec3(.80,.42,.44),clamp(rabek,0.,1.)*.85);

  if(u_rumieniec>.01){
    for(int i=0;i<2;i++){
      vec2 m=u_usta.xy+obrot(u_usta_kat)*vec2((i==0?-1.62:1.66)*H,-6.);
      vec2 d=(v_p-m)/vec2(H*.52,H*.40);
      float w=exp(-dot(d,d)*1.4)*u_rumieniec*smoothstep(.42,.72,dot(k,vec3(.333)));
      k=mix(k,k*vec3(1.02,.76,.77),w);
    }
  }
  wynik=vec4(k*c.a,c.a)*u_krycie;
}`;

const FRAGMENT_TLO = `#version 300 es
precision highp float;
in vec2 v_uv; out vec4 wynik;
uniform sampler2D u_obraz; uniform vec4 u_kadr; uniform float u_czas, u_migot, u_ciemno;
float los(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
float m(vec2 p){ float f=los(p); return sin(u_czas*(1.1+f*1.7)+f*6.28); }
void main(){
  vec2 uv=u_kadr.xy+v_uv*u_kadr.zw;
  vec3 c=texture(u_obraz,uv).rgb;
  if(u_migot>0.){                       // lampeczki migoczą na przemian
    float j=smoothstep(.86,.99,max(c.r,c.g))*smoothstep(.06,.24,c.r-c.b);
    vec2 q=uv*vec2(17.,30.), i=floor(q), f=q-i; f=f*f*(3.-2.*f);
    float a=mix(mix(m(i),m(i+vec2(1,0)),f.x),mix(m(i+vec2(0,1)),m(i+vec2(1,1)),f.x),f.y);
    c*=1.+j*u_migot*(.20*a-.04);
  }
  float w=length((v_uv-vec2(.5,.45))*vec2(.9,.8));
  c*=1.-.20*smoothstep(.42,.95,w);
  c=mix(c,c*vec3(.34,.38,.62),u_ciemno);
  wynik=vec4(c,1.);
}`;
const WIERZCHOLEK_TLO = `#version 300 es
layout(location=0) in vec2 a_uv; out vec2 v_uv;
void main(){ v_uv=a_uv; gl_Position=vec4(a_uv*vec2(2.,-2.)+vec2(-1.,1.),0.,1.); }`;

// Kształt pyszczka dla głosek: [otwarcie 0-1, szerokość 0-1, okrągłość 0-1]
export const KSZTALTY = {
  cisza: [0, .90, 0], a: [1, .92, 0], o: [.70, .56, .70], u: [.42, .40, .92], e: [.62, .96, 0], i: [.32, 1, 0],
  y: [.42, .86, 0], m: [0, .9, 0], f: [.14, .82, 0], l: [.40, .84, 0], s: [.22, .92, 0], sz: [.34, .50, .55],
  k: [.36, .86, 0], r: [.36, .80, 0],
};

const sprezyna = (o, cel, k, c, dt) => {              // tłumiona sprężyna: naturalne dobieganie i lekkie bujnięcie
  const a = k * (cel - o.x) - c * o.v;
  o.v += a * dt; o.x += o.v * dt; if (!Number.isFinite(o.x + o.v)) { o.x = Number.isFinite(cel) ? cel : 0; o.v = 0; }
  return o.x;
};
const wGranicach = (v, max) => (Number.isFinite(v) ? Math.max(-max, Math.min(max, v)) : 0);
const S = (x = 0) => ({ x, v: 0 });
const gladko = (a, b, t) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); };
const los = (a, b) => a + Math.random() * (b - a);

export class Pandziczek {
  constructor(plotno, { baza = 'postac/', wariant = 'zwykly', spokojnie = false } = {}) {
    this.plotno = plotno; this.baza = baza; this.nazwaWariantu = wariant; this.spokojnie = spokojnie;
    this.rezerwa = { gora: 0, dol: 0, lewo: 0, prawo: 0 };
    this.czas = 0; this.dziala = false; this.obrazy = new Map(); this.wariantyGL = {};
    this.stanNazwa = 'czeka'; this.mina = 'pogoda'; this.gesty = []; this.glosnosc = 0;
    this.celPyszczka = [...KSZTALTY.cisza]; this.pysk = [0, .9, 0];
    this.sp = {
      obrot: S(), gx: S(), gy: S(), bok: S(), pion: S(), przechyl: S(), rozc: S(), wzrokX: S(), wzrokY: S(),
      lapka: S(), rumien: S(), uszL: S(), uszP: S(), oczy: S(1), usmiech: S(), dolna: S(), gorna: S(), nos: S(),
    };
    this.skok = { y: 0, v: 0 }; this.oddalenie = 0;
    this.mrug = { t: 2, faza: 0, podwojne: false };
    this.wzrok = { x: 0, y: 0, t: 0 }; this.patrzNa = null;
    this.ciemno = 0; this.zleFilmy = 0; this.film = null; this.skalaRenderu = 1; this.pilnuje = new Plynnosc(); this.limitMowy = new LimitMowy(); this.nasluch = new Set();
  }

  /** Dla testera: ile klatek na sekundę i z jaką ostrością (sama się obniża na słabszym telefonie). */
  plynnosc() { return { klatek: this.pilnuje.klatkaS ? Math.round(1 / this.pilnuje.klatkaS) : 0, film: this.film?.v?.videoHeight || 0, plotno: `${this.plotno.width}×${this.plotno.height}`, ostrosc: Math.round(this.skalaRenderu * 100), limitMowy: this.limitMowy.skala, obnizeniaMowy: this.limitMowy.zmiany }; }

  static obslugiwane() {
    try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; }
  }

  async wczytaj() {
    this.opis = await dajPlik(this.baza + 'postac.json', 'json');
    const gl = this.plotno.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' });
    if (!gl) throw new Error('Brak WebGL2');
    this.gl = gl;
    this.plotno.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.utracony = true; });
    this.plotno.addEventListener('webglcontextrestored', () => { this.zbudujGL().then(() => { this.utracony = false; }, () => {}); });
    await this.zbudujGL();
    return this;
  }

  async zbudujGL() {
    const gl = this.gl;
    this.obrazy.clear(); this.wariantyGL = {}; this.film?.koniec(false); this.film = null;
    this.prog = {
      tlo: this.program(WIERZCHOLEK_TLO, FRAGMENT_TLO), zwykly: this.program(WIERZCHOLEK, FRAGMENT_ZWYKLY),
      glowa: this.program(WIERZCHOLEK, FRAGMENT_GLOWA), film: this.program(WIERZCHOLEK_FILM, FRAGMENT_FILM),
    };
    this.siatka = this.zbudujSiatke(36, 44);
    this.kwadrat = this.zbudujSiatke(1, 1);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    await this.przygotuj(this.nazwaWariantu);
  }

  program(w, f) {
    const gl = this.gl, p = gl.createProgram();
    for (const [typ, kod] of [[gl.VERTEX_SHADER, w], [gl.FRAGMENT_SHADER, f]]) {
      const s = gl.createShader(typ);
      gl.shaderSource(s, kod); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(p));
    const u = {};
    for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0; i < n; i++) {
      const nazwa = gl.getActiveUniform(p, i).name.replace('[0]', '');
      u[nazwa] = gl.getUniformLocation(p, nazwa);
    }
    return { p, u };
  }

  zbudujSiatke(kx, ky) {
    const gl = this.gl, w = [], i = [];
    for (let y = 0; y <= ky; y++) for (let x = 0; x <= kx; x++) w.push(x / kx, y / ky);
    for (let y = 0; y < ky; y++) for (let x = 0; x < kx; x++) {
      const a = y * (kx + 1) + x, b = a + 1, c = a + kx + 1, d = c + 1;
      i.push(a, c, b, b, c, d);
    }
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(w), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(i), gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    return { vao, n: i.length };
  }

  async tekstura(plik) {
    if (this.obrazy.has(plik)) return this.obrazy.get(plik);
    const gl = this.gl;
    const obietnica = (async () => {
      const dane = await dajPlik(this.baza + plik);
      const obraz = await createImageBitmap(dane, { premultiplyAlpha: 'premultiply', colorSpaceConversion: 'none' });
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, obraz);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      obraz.close?.();
      return t;
    })();
    this.obrazy.set(plik, obietnica); obietnica.catch(() => this.obrazy.delete(plik));
    return obietnica;
  }

  async przygotuj(nazwa) {
    if (this.wariantyGL[nazwa]) return;
    const w = this.opis.warianty[nazwa];
    const t = {};
    await Promise.all([
      ...WARSTWY.map(async (k) => { t[k] = await this.tekstura(w.warstwy[k].plik); }),
      (async () => { t.teczowki = await this.tekstura(w.teczowki); })(),
      (async () => { t.wnetrze = await this.tekstura(w.wnetrze || this.opis.wnetrze); })(),
      (async () => { t.tlo = await this.tekstura(this.opis.tla[w.tlo]); })(),
    ]);
    this.wariantyGL[nazwa] = t;
  }

  async wariant(nazwa) {
    if (!this.opis.warianty[nazwa]) return; if (nazwa !== this.nazwaWariantu) this.stopRuch();
    await this.przygotuj(nazwa);
    this.nazwaWariantu = nazwa;
    this.dopasuj();
  }

  // --------------------------------------------------------------- układ na ekranie

  uklad(rezerwa) { Object.assign(this.rezerwa, rezerwa); this.dopasuj(); }

  dopasuj() {
    const w = this.plotno.clientWidth || 1, h = this.plotno.clientHeight || 1;
    this.cssW = w; this.cssH = h;
    if (!this.opis) return;
    const o = this.opis.warianty[this.nazwaWariantu], sw = this.nazwaWariantu === 'swiateczny';
    // „kadr bohatera” sprowadza oba warianty do tej samej wielkości na ekranie
    const k = o.kadr ? { ...o.kadr, dol: o.dol } : sw ? { os: 572, gora: 530, dol: o.dol, szer: 965 } : { os: 548, gora: 424, dol: o.dol, szer: 1160 };
    const r = this.rezerwa, wolneW = Math.max(120, w - r.lewo - r.prawo), wolneH = Math.max(160, h - r.gora - r.dol);
    const poziom = wolneW / wolneH > .98;
    // w poziomie kadrujemy niżej (do połowy ud), w pionie pokazujemy całego
    const przyciecie = poziom ? .115 : .0;
    const dol = k.dol - (k.dol - k.gora) * przyciecie;
    const s = Math.min(wolneW / (k.szer * (poziom ? 1.02 : .985)), wolneH / (dol - k.gora + 10));
    this.widok = { s, x: r.lewo + wolneW / 2 - k.os * s, y: h - r.dol - dol * s }; this.widok.czubek = this.widok.y + k.gora * s; this.widok.bezPodlogi = w > h;
    const dpr = Math.min(window.devicePixelRatio || 1, 3) * this.skalaRenderu;
    const pw = Math.round(w * dpr), ph = Math.round(h * dpr);
    const nowe = this.plotno.width !== pw || this.plotno.height !== ph; if (nowe) { this.plotno.width = pw; this.plotno.height = ph; }
    this.dpr = pw / w; if (nowe) this.rysuj();                               // zmiana rozmiaru czyści płótno na czarno, więc rysujemy od razu, a nie dopiero w następnej klatce
    for (const f of this.nasluch) f(this.brzuszek());
    return nowe;
  }

  /** Położenie brzuszka na ekranie (CSS px), żeby przycisk rozmowy leżał dokładnie na nim. */
  brzuszek() {
    const o = this.opis?.warianty[this.nazwaWariantu]; if (!o || !this.widok) return null;
    const { s, x, y } = this.widok, [cx, cy] = o.brzuszek.c, [rx, ry] = o.brzuszek.r;
    return { x: cx * s + x, y: cy * s + y, rx: rx * s, ry: ry * s, s };
  }
  glowaEkran() {
    const o = this.opis?.warianty[this.nazwaWariantu]; if (!o || !this.widok) return null;
    const { s, x, y } = this.widok;
    return { x: o.glowa.c[0] * s + x, y: o.glowa.c[1] * s + y, gora: this.widok.czubek, r: o.glowa.r[0] * s };
  }
  naUklad(f) { this.nasluch.add(f); const b = this.brzuszek(); if (b) f(b); }

  // --------------------------------------------------------------- sterowanie z aplikacji

  stan(nazwa) {
    if (nazwa !== 'czeka' && !(nazwa === 'mysli' && this.film?.nazwa === 'mysli')) this.stopRuch(); if (nazwa === this.stanNazwa) return;
    this.limitMowy.poprzednia = false; this.stanNazwa = nazwa; this.stanOd = this.czas;
    if (nazwa !== 'mowi') this.celPyszczka = KSZTALTY.cisza;
  }
  nastroj(nazwa) { this.mina = nazwa; }
  /** Spójrz w to miejsce ekranu (CSS px, jak w zdarzeniu dotknięcia). Do ruchu idzie sam kierunek od -1 do 1: piksele wykręcały głowę w smugę. */
  patrz(x, y) {
    const g = this.glowaEkran(); if (x == null || !g) { this.patrzNa = null; return; }
    this.patrzNa = { x: wGranicach((x - g.x) / (g.r * 1.6), 1), y: wGranicach((y - g.y) / (g.r * 1.6), 1), do: this.czas + 2.4 };
  }
  usta(ksztalt, sila = 1) { this.celPyszczka = typeof ksztalt === 'string' ? KSZTALTY[ksztalt] || KSZTALTY.cisza : ksztalt; this.glosnosc = sila; }
  /** Ćwiczenie oddechu: -1 wydech, 1 pełny wdech; null oddaje oddech naturze. */
  oddychaj(v) { this.oddechReczny = v; }

  gest(nazwa) {
    if (this.spokojnie && nazwa === 'podskok') nazwa = 'kiwnij';
    if (this.gesty.some((g) => g.nazwa === nazwa)) return;
    const czasy = { uslyszal: .76, pomachaj: 2.6, sluchawki: 2.4, glowka: 2.8, podskok: 1.1, kiwnij: 1.0, chichot: 1.5, wech: .7, przechyl: 1.8, brawo: 1.4 };
    const lapkowe = ['pomachaj', 'sluchawki', 'glowka'];
    if (lapkowe.includes(nazwa)) this.gesty = this.gesty.filter((g) => !lapkowe.includes(g.nazwa));
    this.gesty.push({ nazwa, t: 0, T: czasy[nazwa] || 1.2 });
    if (nazwa === 'podskok') this.skok.v = 760;
    if (nazwa === 'brawo') this.skok.v = 420;
    // Po dotknięciu słuchawki sprężynuje właśnie to uszko, którego dotknęło dziecko.
    if (nazwa === 'sluchawki' && this.patrzNa && !this.spokojnie && !this.film && this.mina !== 'troska') {
      if (this.patrzNa.x < 0) this.sp.uszL.v = 2.6; else this.sp.uszP.v = -2.6;
    }
  }

  /** Czy w tym wariancie i przy tych ustawieniach jest taki ruch całego ciała. */
  maRuch(nazwa) { return !this.spokojnie && !this.utracony && !!this.prog && !!this.opis?.ruchy?.[this.nazwaWariantu]?.[nazwa] && !this.bezFilmow; }
  /** Czy brać mniejsze filmy: gdy ekran i tak nie pokaże pełnych, dekoder ich nie udźwignie albo film gubił klatki. */
  async #maleFilmy(o) {
    if (o.maly && (this.limitMowy.skala < 1 || navigator.onLine === false)) return true;
    // Po otwarciu z pamięci navigator.onLine może wskazywać sieć mimo braku serwera.
    // Wybieramy ruch dostępny w tej wersji aplikacji. Nie pobieramy na próbę dużego filmu.
    if (o.maly && navigator.serviceWorker?.controller && globalThis.caches && !this.filmy?.has(o.plik)) {
      try {
        const w = { cacheName: 'pandziczek-' + WERSJA };
        if (!(await caches.match(this.baza + o.plik, w)) && await caches.match(this.baza + o.maly, w)) return true;
      } catch { /* pamięć niedostępna, zostaje zwykły wybór dekodera */ }
    }
    if (this.maly !== undefined) return this.maly; const [w, h] = o.film || [0, 0], gestosc = this.widok ? this.widok.s * this.dpr : 1; if (!o.maly || !w) return false;
    if (gestosc < .7 || navigator.connection?.saveData || w > (this.gl?.getParameter(this.gl.MAX_TEXTURE_SIZE) || 0)) return true;                      // okienko może jeszcze urosnąć, więc tego nie zapamiętujemy
    let m = false; try { const i = await Promise.race([navigator.mediaCapabilities.decodingInfo({ type: 'file', video: { contentType: 'video/mp4; codecs="avc1.640032"', width: w, height: h, bitrate: 5e6, framerate: 28 } }), new Promise((r) => setTimeout(r, 1200, null))]); m = !!i && (!i.supported || !i.smooth); } catch { /* przeglądarka nie umie odpowiedzieć: próbujemy pełnego */ }
    return (this.maly ??= m);
  }
  /** Pobiera film wcześniej, żeby ruch zaczął się bez czekania. Trzyma same dane: dekoder rusza dopiero na czas ruchu. */
  async #daneFilmu(nazwa) {
    const o = this.opis.ruchy[this.nazwaWariantu][nazwa], plik = (await this.#maleFilmy(o)) ? o.maly : o.plik, stare = (this.filmy ||= new Map()).get(plik); if (stare) return stare;
    return this.#pobierzFilm(plik);
  }
  #pobierzFilm(plik) {
    const d = (async () => { const r = await fetch(this.baza + plik); if (!r.ok) throw new Error('brak ruchu'); return { plik, url: URL.createObjectURL(new Blob([await r.arrayBuffer()], { type: 'video/mp4' })) }; })();
    this.filmy.set(plik, d); d.catch(() => this.filmy.delete(plik)); return d;
  }
  /** Pełny film, a gdy na wolnym internecie jeszcze jedzie, tym razem mniejszy. Pełny dochodzi w tle i jest na następny raz. */
  async #daneNaCzas(nazwa) {
    const o = this.opis.ruchy[this.nazwaWariantu][nazwa], pelny = this.#daneFilmu(nazwa); if (!o.maly) return pelny; const d = await Promise.race([pelny, new Promise((r) => setTimeout(r, 700, null))]); if (d) return d;
    if (!this.filmy.has(o.maly)) this.#pobierzFilm(o.maly); return Promise.any([pelny, this.filmy.get(o.maly)]);
  }
  async #filmDoRuchu(nazwa) {
    try {
      const d = await this.#daneNaCzas(nazwa), v = Object.assign(document.createElement('video'), { muted: true, playsInline: true, preload: 'auto' }); v.setAttribute('playsinline', ''); v.setAttribute('muted', '');
      v.src = d.url; await new Promise((tak, nie) => { v.onloadeddata = tak; v.onerror = () => nie(new Error('film')); setTimeout(() => nie(new Error('film za wolno')), 8000); v.load(); }).catch((e) => { this.#zwolnij(v); throw e; }); return v;
    } catch (e) { if (this.maly || !this.opis.ruchy[this.nazwaWariantu]?.[nazwa]?.maly) throw e; this.maly = true; return this.#filmDoRuchu(nazwa); }   // pełny się nie udał: od teraz mniejsze
  }
  #zwolnij(v) { v.onloadeddata = v.onerror = null; v.pause(); v.removeAttribute('src'); v.load(); }
  /** Pobiera z wyprzedzeniem ruchy, które przydadzą się za chwilę. */
  async wczytajRuchy(...nazwy) { for (const n of nazwy) if (this.maRuch(n)) await this.#daneFilmu(n).catch(() => {}); }
  /** Ruch całego ciała (chodzenie, taniec…) albo kilka jeden po drugim. Zwraca true, gdy wybrzmiał do końca; false, gdy go nie ma, za długo się wczytuje albo ktoś przerwał. */
  async ruch(nazwy, { czekaj = 4000 } = {}) {
    const l = [nazwy].flat(); if (!l.length || !l.every((n) => this.maRuch(n)) || this.film) return false; const nr = (this.nrRuchu = (this.nrRuchu || 0) + 1), war = this.nazwaWariantu; let w;
    const wszystkie = Promise.all(l.map((n) => this.#filmDoRuchu(n))); try { w = await Promise.race([wszystkie, new Promise((r) => setTimeout(r, czekaj, null))]); } catch { if (++this.zleFilmy > 1) this.bezFilmow = true; return false; }
    if (!w) wszystkie.then((x) => x.forEach((v) => this.#zwolnij(v)), () => {});                                                      // spóźnione filmy nie zajmują dekoderów
    if (!w || nr !== this.nrRuchu || war !== this.nazwaWariantu || !l.every((n) => this.maRuch(n)) || this.film || !this.dziala) { w?.forEach((v) => this.#zwolnij(v)); return false; }
    return new Promise((r) => {
      const kolejka = l.map((n, i) => ({ v: w[i], o: this.opis.ruchy[war][n], nazwa: n })), f = { ...kolejka.shift(), kolejka, t: 0, gra: false, wyjscie: false, koniec: (ok) => { if (f.byl) return; f.byl = true; for (const v of w) { const q = v.getVideoPlaybackQuality?.(); if (q?.totalVideoFrames > 40 && q.droppedVideoFrames > .2 * q.totalVideoFrames) this.maly = true; this.#zwolnij(v); } r(ok); } };
      // Każdy element video jest nowy i ma już pierwszą klatkę. Ponowne szukanie zera ją unieważnia.
      this.gesty = []; this.patrzNa = null; this.film = f;
    });
  }
  stopRuch() { this.nrRuchu = (this.nrRuchu || 0) + 1; if (this.film) this.film.wyjscie = true; }
  #graj(f) { f.gra = true; f.t = 0; f.v.play().catch((e) => { f.wyjscie = true; if (e?.name !== 'AbortError') this.bezFilmow = true; }); }
  #krokFilmu(dt) {
    const f = this.film, v = f.v, dl = v.duration || 5; f.t += dt;
    if (!f.gra && !f.wyjscie) {
      // Lalka przyjmuje pozę z pierwszej klatki. Przed spacerem odsuwa się od kamery.
      if (f.o.zDaleka) this.oddalenie = Math.min(1, f.t / .3);
      if (f.t < .3) return;
      this.#graj(f);
    }
    if (f.t > dl + 6) f.wyjscie = true;
    if (f.wyjscie) { this.film = null; return f.koniec(false); }
    // Po przerwaniu spaceru lalka wraca z miejsca, do którego zdążyła dojść.
    const droga = v.currentTime / dl;
    this.oddalenie = f.o.zDaleka ? 1 - droga : f.nazwa === 'odchodzi' ? droga : 0;
    if (!v.ended && dl - v.currentTime > .015) return;
    if (!f.kolejka.length) { this.film = null; return f.koniec(true); }
    v.pause(); Object.assign(f, f.kolejka.shift()); this.#graj(f);
  }
  #rysujFilm(W, H) {
    const gl = this.gl, f = this.film, v = f.v, { p, u } = this.prog.film;
    const gotowy = v.readyState >= 2 && !v.seeking;
    if (!gotowy && f.obraz !== v) return false;
    if (!this.teksturaFilmu || this.teksturaGL !== gl || !gl.isTexture(this.teksturaFilmu)) { this.teksturaGL = gl; this.teksturaFilmu = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.teksturaFilmu); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); }
    gl.useProgram(p); gl.bindVertexArray(this.kwadrat.vao); this.podepnij(0, this.teksturaFilmu, u.u_obraz);
    if (gotowy && (f.obraz !== v || f.pozycja !== v.currentTime)) try {
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, v);
      f.obraz = v; f.pozycja = v.currentTime;
    } catch { this.bezFilmow = true; f.wyjscie = true; return false; } finally { gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); }
    // w poziomie nie widać podłogi, więc z daleka Pandziczek stoi niżej i nóżki chowają się za krawędzią ekranu, zamiast wisieć w powietrzu
    const cz = Math.min(1, v.currentTime / (v.duration || 5)), e = this.widok.bezPodlogi && /chodzi$/.test(f.nazwa) ? Math.min(1, Math.max(0, ((f.o.zDaleka ? 1 - cz : cz) - .05) / .45)) : 0, [fx, fy, fw, fh] = f.o.gdzie;
    gl.uniform4f(u.u_prostokat, fx, fy + 330 * e * e * (3 - 2 * e), fw, fh); gl.uniform4f(u.u_widok, this.widok.s * this.dpr, this.widok.x * this.dpr, this.widok.y * this.dpr, 0); gl.uniform2f(u.u_ekran, W, H); gl.uniform2f(u.u_piksel, 2 / v.videoWidth, 1 / v.videoHeight);
    gl.drawElements(gl.TRIANGLES, this.kwadrat.n, gl.UNSIGNED_SHORT, 0); return true;
  }

  start() {
    if (this.dziala) return;
    this.dziala = true; this.ost = performance.now();
    const petla = (t) => {
      if (!this.dziala) return;
      this.raf = requestAnimationFrame(petla);
      const dt = (t - this.ost) / 1000;
      const spoczynek = this.stanNazwa === 'spi' || this.stanNazwa === 'czeka';
      if (spoczynek && !this.gesty.length && !this.film && dt < 1 / 32) return;            // oszczędzanie baterii w spoczynku
      this.ost = t;
      for (let zost = Math.min(dt, .25); zost > 1e-4; zost -= 1 / 60) this.krok(Math.min(zost, 1 / 60));   // małe kroki: na wolnym sprzęcie sprężyny nie wariują
      if (!this.pilnujPlynnosci(dt)) this.rysuj();
    };
    this.raf = requestAnimationFrame(petla);
  }
  stop() { this.limitMowy.poprzednia = false; this.dziala = false; this.oddalenie = 0; cancelAnimationFrame(this.raf); if (this.film) { this.film.koniec(false); this.film = null; } }

  pilnujPlynnosci(dt) {
    const p = this.pilnuje;
    p.klatka(dt);
    if (!p.okno.length && p.klatkaS > WOLNO && this.film?.gra) this.maly = true;
    this.limitMowy.klatka(dt, this.stanNazwa === 'mowi', !globalThis.document?.hidden && !this.utracony);
    const skala = Math.min(p.skala, this.limitMowy.skala);
    if (skala === this.skalaRenderu) return false;
    this.skalaRenderu = skala;
    return this.dopasuj(); // przy zmianie rozmiaru płótno zostało już narysowane
  }

  krok(dt) {
    this.czas += dt;
    const t = this.czas, sp = this.sp, stan = this.stanNazwa, cicho = this.spokojnie ? .45 : 1;
    // --- cele bazowe wg stanu
    let obrot = Math.sin(t * .55) * .012, gx = Math.sin(t * .43) * 3, gy = Math.sin(t * .9) * 2;
    let bok = Math.sin(t * .37) * .10, pion = Math.sin(t * .51 + 1) * .08, przechyl = Math.sin(t * .31) * .004;
    let gorna = 0, dolna = 0, luk = .5, oczy = 1, usmiech = .15, rumien = .0, uszy = 0, rozc = 0, nos = 0, lapka = 0;
    let lapkaKat = 0, lapkaPrzes = [0, 0], spojrz = 0, uwaga = 0;

    if (stan === 'slucha') {
      obrot += .075 + Math.sin(t * 1.3) * .012; gx += 6; bok += .16; pion -= .10; oczy = 1.05; usmiech = .35; uszy = .10 + Math.sin(t * 7) * .02;
      if (Math.sin(t * .8) > .93) pion += .35;                                 // przytakuje
    } else if (stan === 'mysli') {
      const f = Math.sin(t * .8);
      obrot += -.06 + f * .02; pion -= .52; bok += .22 * f; oczy = 1.03; usmiech = -.05; gorna = .06; nos = Math.max(0, Math.sin(t * 2.1)) * .35;
    } else if (stan === 'mowi') {
      const g = this.glosnosc;
      obrot += Math.sin(t * 1.7) * .020; gy += -g * 5 + Math.sin(t * 3.1) * 2.2; bok += Math.sin(t * 1.1) * .18; pion += Math.sin(t * 2.3) * .10 - g * .06;
      usmiech = .30; rumien = .10; dolna = .06; przechyl += Math.sin(t * 1.2) * .006;
    } else if (stan === 'spi') {
      obrot += .10; gy += 16 + Math.sin(t * 1.1) * 5; pion += .30; gorna = 1; dolna = 1; luk = .1; usmiech = .1;
    }
    // --- nastroje
    const n = this.mina;
    if (n === 'radosc') { dolna += .30; usmiech += .45; rumien += .40; uszy += .08; }
    else if (n === 'smiech') { gorna = 1; dolna = 1; luk = 1; usmiech += .6; rumien += .55; gy += Math.sin(t * 17) * 5 * cicho; rozc += Math.sin(t * 17) * .006 * cicho; }
    else if (n === 'zdziwienie') { oczy = 1.13; usmiech -= .15; pion -= .12; uszy += .16; }
    else if (n === 'troska') { gorna = Math.max(gorna, .16); usmiech -= 1.3; rumien *= .2; obrot += .05; pion += .06; uszy -= .10; }      // przy poważnej sprawie Pandziczek się nie szczerzy
    else if (n === 'duma') { usmiech += .35; pion -= .20; rumien += .25; }

    // --- gesty
    for (const g of this.gesty) {
      g.t += dt; const u = g.t / g.T, obw = gladko(0, .16, u) * (1 - gladko(.82, 1, u));
      if (g.nazwa === 'pomachaj') { lapka = Math.max(lapka, obw); if (this.nazwaWariantu === 'swiateczny') lapkaPrzes = [34 * obw, 0]; lapkaKat += Math.sin(g.t * 10.5) * .17 * obw; obrot -= .035 * obw; usmiech += .25 * obw; }
      else if (g.nazwa === 'sluchawki') { lapka = Math.max(lapka, obw); lapkaPrzes = this.nazwaWariantu === 'swiateczny' ? [92 * obw, 34 * obw] : [40 * obw, 10 * obw]; lapkaKat += .05 * obw + Math.sin(g.t * 13) * .035 * obw; obrot -= .075 * obw; gx += Math.sin(g.t * 13) * 3 * obw; }
      else if (g.nazwa === 'glowka') { lapka = Math.max(lapka, obw); { const c = this.nazwaWariantu === 'swiateczny' ? [246, -168] : [168, -214]; lapkaPrzes = [c[0] * obw, (c[1] + Math.sin(g.t * 15) * 13) * obw]; } lapkaKat += .16 * obw; obrot -= .085 * obw; pion -= .10 * obw; }
      else if (g.nazwa === 'kiwnij') { pion += Math.sin(u * Math.PI * 4) * .55 * (1 - u); gy += Math.sin(u * Math.PI * 4) * 9 * (1 - u); }
      else if (g.nazwa === 'uslyszal' && !this.spokojnie && !this.film && n !== 'troska' && stan !== 'spi') {
        // Krótkie spojrzenie w stronę dziecka po jego wypowiedzi. Tylko sygnał, bez treści rozmowy.
        uwaga = obw; uszy += .15 * obw; obrot += .045 * obw;
      }
      else if (g.nazwa === 'pokaz' && !this.spokojnie && !this.film) {
        // Najpierw oczy, potem głowa. Na telefonie obrazek jest u góry, w poziomie z prawej.
        spojrz = obw;
        if (this.cssW > this.cssH * 1.04) { bok += .28 * obw; } else { pion -= .34 * obw; gy -= 5 * obw; }
      }
      else if (g.nazwa === 'przechyl') { obrot += .13 * obw; oczy += .05 * obw; }
      else if (g.nazwa === 'chichot') { gorna = Math.max(gorna, obw); dolna = Math.max(dolna, obw); luk = 1; gy += Math.sin(g.t * 24) * 6 * obw * cicho; rozc += Math.sin(g.t * 24) * .008 * obw * cicho; usmiech += .6 * obw; rumien += .5 * obw; }
      else if (g.nazwa === 'wech') { nos = Math.max(nos, Math.abs(Math.sin(u * Math.PI * 3))); }
      else if (g.nazwa === 'brawo') { usmiech += .5 * obw; dolna = Math.max(dolna, .45 * obw); rumien += .5 * obw; }
    }
    this.gesty = this.gesty.filter((g) => g.t < g.T);

    // --- ruch całego ciała: lalka stoi w tej samej pozie, w której film się zaczyna i kończy
    if (this.film) {
      obrot = gx = gy = bok = pion = przechyl = rozc = lapkaKat = uszy = nos = 0;
      gorna = 0; dolna = .3; usmiech = .6; rumien = .4; oczy = 1; luk = .5;
      this.wzrok.t = .4; this.wzrok.x = this.wzrok.y = 0; this.mrug.t = Math.max(this.mrug.t, .5);
      // Spacer zaczyna się i kończy machaniem. Łapka ma czas dojść do słuchawek przed zmianą ujęcia.
      lapka = (this.film.o.zDaleka && !this.film.gra) || (this.film.nazwa === 'odchodzi' && this.oddalenie > .9) ? 1 : 0;
      if (lapka && this.nazwaWariantu === 'swiateczny') lapkaPrzes = [34, 0];
      this.#krokFilmu(dt);
    } else this.oddalenie = Math.max(0, this.oddalenie - dt / .36);

    // --- mruganie (czasem podwójne, jak u żywego misia)
    const m = this.mrug; let blik = 0;
    if (stan !== 'spi' && n !== 'smiech') {
      m.t -= dt;
      if (m.t <= 0) { m.faza += dt / .19; if (m.faza >= 1) { m.faza = 0; m.t = m.podwojne ? los(2.2, 5.2) : .10; m.podwojne = m.podwojne ? false : Math.random() < .22; if (!m.podwojne && m.t < .2) m.t = los(2.2, 5.2); } }
      blik = m.faza > 0 ? Math.sin(Math.min(1, m.faza) * Math.PI) ** .7 : 0;
    }

    // --- wzrok: drobne przeskoki, uwaga na dziecko, przy myśleniu w górę
    const w = this.wzrok; w.t -= dt;
    if (w.t <= 0) {
      w.t = stan === 'mysli' ? los(.6, 1.4) : los(.9, 2.8);
      if (stan === 'mysli') { w.x = los(-.8, .8); w.y = los(-1, -.7); }
      else if (stan === 'slucha') { w.x = los(-.15, .15); w.y = los(-.05, .12); }
      else { w.x = los(-.5, .5) * (Math.random() < .6 ? .3 : 1); w.y = los(-.25, .3); }
    }
    let wx = w.x * (1 - uwaga), wy = w.y * (1 - uwaga);
    if (spojrz) { if (this.cssW > this.cssH * 1.04) wx = .85 * spojrz; else wy = -.8 * spojrz; }
    if (this.patrzNa) { if (t > this.patrzNa.do) this.patrzNa = null; else { wx = this.patrzNa.x; wy = this.patrzNa.y; bok += wx * .22; pion += wy * .16; } }

    // --- podskok
    const sk = this.skok;
    if (sk.y > 0 || sk.v > 0) { sk.v -= 2600 * dt; sk.y += sk.v * dt; if (sk.y <= 0) { sp.rozc.v -= Math.min(1.4, Math.abs(sk.v) / 700); sk.y = 0; sk.v = 0; } }

    // --- sprężyny (szyja ma swoje granice, cokolwiek przyjdzie z zewnątrz)
    bok = wGranicach(bok, .8); pion = wGranicach(pion, 1.1); obrot = wGranicach(obrot, .3);
    sprezyna(sp.obrot, obrot, 70, 11, dt); sprezyna(sp.gx, gx, 80, 12, dt); sprezyna(sp.gy, gy, 120, 14, dt);
    sprezyna(sp.bok, bok, 60, 11, dt); sprezyna(sp.pion, pion, 70, 11, dt); sprezyna(sp.przechyl, przechyl, 30, 8, dt);
    sprezyna(sp.rozc, rozc, 260, 13, dt); sprezyna(sp.wzrokX, wx, 420, 34, dt); sprezyna(sp.wzrokY, wy, 420, 34, dt);
    sprezyna(sp.lapka, lapka, 95, 15, dt); sprezyna(sp.rumien, rumien, 26, 10, dt); sprezyna(sp.oczy, oczy, 170, 18, dt);
    sprezyna(sp.usmiech, usmiech, 90, 15, dt); sprezyna(sp.gorna, gorna, 260, 30, dt); sprezyna(sp.dolna, dolna, 220, 28, dt);
    sprezyna(sp.uszL, uszy, 150, 9, dt); sprezyna(sp.uszP, -uszy, 140, 8, dt); sprezyna(sp.nos, nos, 260, 22, dt);
    this.lapkaKat = lapkaKat; this.lapkaPrzes = lapkaPrzes; this.luk = this.luk == null ? luk : this.luk + (luk - this.luk) * Math.min(1, dt * 9);
    this.blik = blik; this.oddech = this.oddechReczny != null ? this.oddechReczny * 3.4 : Math.sin(t * (stan === 'spi' ? 1.1 : 1.75)) * (stan === 'spi' ? 1.5 : 1);
    this.ciemno += ((stan === 'spi' ? .52 : 0) - this.ciemno) * Math.min(1, dt * 1.6);

    // --- pyszczek: szybkie otwieranie, odrobinę wolniejsze domykanie
    for (let i = 0; i < 3; i++) {
      const cel = i === 0 ? this.celPyszczka[0] * (.35 + .65 * Math.min(1, this.glosnosc)) : this.celPyszczka[i];
      const tempo = i === 0 ? (cel > this.pysk[0] ? 26 : 19) : 16;
      this.pysk[i] += (cel - this.pysk[i]) * (1 - Math.exp(-tempo * dt));
    }
  }

  rysuj() {
    const gl = this.gl; if (!gl || this.utracony || !this.widok) return;
    const naz = this.nazwaWariantu, T = this.wariantyGL[naz]; if (!T) return;
    const o = this.opis.warianty[naz], W = this.plotno.width, H = this.plotno.height, sp = this.sp, d = this.dpr;
    gl.viewport(0, 0, W, H);

    // tło: kadr „cover” z lekką paralaksą
    let { p, u } = this.prog.tlo;
    gl.useProgram(p); gl.bindVertexArray(this.kwadrat.vao);
    const [bw, bh] = this.opis.uklad, ekr = W / H, obr = bw / bh, zap = 1.05;
    let kw = 1, kh = 1;
    if (ekr > obr) kh = obr / ekr; else kw = ekr / obr;
    kw /= zap; kh /= zap;
    const srodekY = ekr > obr ? .40 : .5;
    const kx = Math.min(1 - kw, Math.max(0, .5 - kw / 2 - sp.bok.x * .008)), ky = Math.min(1 - kh, Math.max(0, srodekY - kh / 2 - sp.pion.x * .004));
    gl.uniform4f(u.u_kadr, kx, ky, kw, kh);
    gl.uniform1f(u.u_czas, this.czas); gl.uniform1f(u.u_migot, naz === 'swiateczny' ? 1 : 0); gl.uniform1f(u.u_ciemno, this.ciemno);
    this.podepnij(0, T.tlo, u.u_obraz);
    gl.drawElements(gl.TRIANGLES, this.kwadrat.n, gl.UNSIGNED_SHORT, 0);

    // Klatki filmu mają ruchomą maskę. Narysowanie pod nią lalki daje drugą parę oczu i łap.
    if (this.film?.gra && this.#rysujFilm(W, H)) { gl.bindVertexArray(null); return; }
    const lap = Math.min(1, Math.max(0, sp.lapka.x));
    const krycie = { tulow: 1, glowa: 1, lapka_dol: 1 - gladko(.42, .62, lap), lapka_gora: gladko(.40, .60, lap) };
    // Położenie oczu na początku „przychodzi” i na końcu „odchodzi”, w jednostkach postaci.
    const dal = gladko(0, 1, this.oddalenie), { s, x, y, bezPodlogi } = this.widok;
    const [cx, cy] = o.glowa.c, stosunek = 1 - .25 * dal;
    const px = x + s * (cx * (1 - stosunek) + (naz === 'swiateczny' ? 78 : 0) * dal);
    const py = y + s * (cy * (1 - stosunek) + (bezPodlogi ? 330 : 0) * dal);
    gl.bindVertexArray(this.siatka.vao);
    for (const nazwa of WARSTWY) {
      if (krycie[nazwa] < .004) continue;
      const w = o.warstwy[nazwa];
      ({ p, u } = nazwa === 'glowa' ? this.prog.glowa : this.prog.zwykly);
      gl.useProgram(p);
      gl.uniform4f(u.u_prostokat, w.x, w.y, w.w, w.h);
      gl.uniform4f(u.u_widok, s * stosunek * d, px * d, py * d, 0);
      gl.uniform2f(u.u_ekran, W, H);
      gl.uniform1i(u.u_rodzaj, { tulow: 0, lapka_dol: 1, glowa: 2, lapka_gora: 3 }[nazwa]);
      gl.uniform4f(u.u_cialo, o.brzuszek.c[0], o.dol, sp.przechyl.x, sp.rozc.x);
      gl.uniform1f(u.u_skok, this.skok.y);
      gl.uniform4f(u.u_brzuch, ...o.brzuszek.c, ...o.brzuszek.r);
      gl.uniform1f(u.u_oddech, this.oddech);
      gl.uniform2f(u.u_szyja, ...o.szyja);
      gl.uniform4f(u.u_glowa, sp.obrot.x, sp.gx.x, sp.gy.x, 1);
      gl.uniform2f(u.u_obrot3d, sp.bok.x, sp.pion.x);
      gl.uniform4f(u.u_glowa_el, ...o.glowa.c, ...o.glowa.r);
      gl.uniform3f(u.u_nos, ...o.nosek, -sp.nos.x);
      gl.uniform3fv(u.u_ucho, o.uszy.flatMap((x) => [...x.c, x.r]));
      gl.uniform2f(u.u_uszy, sp.uszL.x, naz === 'swiateczny' ? sp.uszP.x * .25 : sp.uszP.x);
      if (nazwa === 'lapka_gora') {
        gl.uniform4f(u.u_lapka, ...o.bark, this.lapkaKat - (1 - lap) * 1.15, naz === 'zwykly' ? 420 : 420);
        gl.uniform2f(u.u_lapka_przes, ...this.lapkaPrzes);
      } else if (nazwa === 'lapka_dol') {
        gl.uniform4f(u.u_lapka, ...o.bark_dol, lap * 1.25 + sp.przechyl.x * 1.6 + this.oddech * .006, 460);
        gl.uniform2f(u.u_lapka_przes, 0, 0);
      }
      gl.uniform1f(u.u_krycie, krycie[nazwa]);
      this.podepnij(0, T[nazwa], u.u_obraz);
      if (nazwa === 'glowa') this.uniformyTwarzy(u, o, T);
      gl.drawElements(gl.TRIANGLES, this.siatka.n, gl.UNSIGNED_SHORT, 0);
    }
    gl.bindVertexArray(null);
  }

  uniformyTwarzy(u, o, T) {
    const gl = this.gl, sp = this.sp, k = o.pyszczek, z = o.oczka[0].r[0] / 46;
    this.podepnij(1, T.teczowki, u.u_teczowki); this.podepnij(2, T.wnetrze, u.u_wnetrze);
    gl.uniform4fv(u.u_oko, o.oczka.flatMap((x) => [...x.c, ...x.r]));
    gl.uniform3fv(u.u_teczowka, o.oczka.flatMap((x) => [...x.t, x.rt]));
    const g = Math.max(sp.gorna.x, this.blik), b = Math.max(sp.dolna.x, this.blik);
    gl.uniform4f(u.u_powieki, g, g, b, b);
    gl.uniform1f(u.u_luk, this.luk);
    const oko = (v) => Math.max(-1.3, Math.min(1.3, v)); gl.uniform2f(u.u_wzrok, (oko(sp.wzrokX.x) * 12 - 3) * z, oko(sp.wzrokY.x) * 10 * z);
    gl.uniform1f(u.u_oczy_skala, sp.oczy.x);
    gl.uniform1f(u.u_kat, o.kat);
    gl.uniform3f(u.u_usta, ...k.srodek, k.pol); gl.uniform1f(u.u_usta_kat, k.kat);
    gl.uniform1fv(u.u_warga, k.warga); gl.uniform1f(u.u_dol, k.dol || 0);
    // Bez głosu śmieją się oczy i policzki. Rozwarcie pyszczka prowadzi wyłącznie mowa.
    gl.uniform4f(u.u_mowa, this.pysk[0] * k.pol * .64, Math.max(.2, this.pysk[1]), this.pysk[2], sp.usmiech.x);
    const pw = o.powieki || POWIEKI; gl.uniform3f(u.u_barwaPowiek, ...pw.barwa); gl.uniform1f(u.u_kryciePowiek, pw.krycie); gl.uniform3f(u.u_blaskPowiek, ...pw.blask); gl.uniform3f(u.u_barwaKreski, ...pw.kreska);
    gl.uniform1f(u.u_rumieniec, Math.max(0, sp.rumien.x) * (this.nazwaWariantu === 'zwykly' ? 1 : .45));
  }

  podepnij(i, t, lok) { const gl = this.gl; gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(lok, i); }
}
