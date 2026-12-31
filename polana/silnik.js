// Tylko matematyka sceny pochodzi z Three.js (MIT, plik mat.js).
// Jedna geometria dla nieruchomej wyspy, po jednej dla każdej ruchomej części.
import { Matrix4, Matrix3, Euler, Quaternion, Vector3, Object3D } from './mat.js';
const wierzcholek = `
attribute vec3 p, n, c;
attribute float efekt;
uniform mat4 obiekt, kamera;
uniform mat3 normalna;
varying vec3 N, P, barwa, lokalna;
varying float co;
void main(){
  vec4 w = obiekt * vec4(p,1.);
  N=normalize(normalna*n); P=w.xyz; lokalna=p; barwa=c; co=efekt;
  gl_Position=kamera*w;
}`;
const piksel = `
precision highp float;
varying vec3 N, P, barwa, lokalna;
varying float co;
uniform vec3 oko;
uniform float czas, wieczor;
// Stałe współrzędne obiektu. Włókna obracają się razem z głową.
float wlos(vec3 p) {
  vec3 f=fract(floor(p)*vec3(.1031,.1030,.0973));
  f+=dot(f,f.yzx+33.33);
  return fract((f.x+f.y)*f.z);
}
uniform sampler2D trawaCien;
void main(){
  vec3 n=normalize(N), v=normalize(oko-P), l=normalize(vec3(-.62,.92,.45));
  float d=distance(oko,P);
  vec3 c=barwa;
  if (co > 9.5) {
    // Poświata na skrzydłach, bez tekstur.
    float r=length(lokalna);
    gl_FragColor=vec4(c, .45*pow(max(0.,1.-r),2.));return;
  }
  if (co > 8.5) {
    float r=length(lokalna.xz);
    gl_FragColor=vec4(c, (1.-smoothstep(.0,1.,r))*.46);return;
  }
  if (co > 7.5) {
    float r=length(lokalna.xz);
    gl_FragColor=vec4(c, smoothstep(.68,.87,r)*(1.-smoothstep(.9,1.,r))*.94);return;
  }
  if (co > 6.5) {
    float h=clamp(-v.y*2.7+.23,.0,1.);
    c=mix(vec3(1.,.844,.63),vec3(.39,.77,.94),h);
    c+=vec3(.25,.17,.08)*pow(max(0.,dot(-v,normalize(vec3(-.32,.19,-1.)))),15.);
    vec3 zmrok=mix(vec3(.94,.44,.49),vec3(.17,.13,.42),smoothstep(.0,.68,h));
    zmrok=mix(zmrok,vec3(.057,.062,.28),smoothstep(.66,1.,h));
    c=mix(c,zmrok,wieczor);
    gl_FragColor=vec4(c,1.);return;
  }
  float pod=clamp(dot(n,l)*.57+.54,0.,1.);
  float blik=max(0.,dot(normalize(v+l),n));
  float rim=pow(1.-clamp(dot(n,v),.0,1.),3.);
  vec3 cien=vec3(.57,.60,.69)+n.y*.109;
  vec3 jasny=vec3(1.11,1.055,.95);
  if(co>5.5) {
    // Trawa i piaszczysta ścieżka w przestrzeni świata.
    vec2 a=P.xz;
    float fala=.042*sin(a.y*12.+a.x*2.)+.033*sin(a.x*8.-a.y*6.);
    float sciezka=abs(a.x-1.42*sin((a.y+2.9)*.81)-.36)+fala;
    float dom=distance(a,vec2(0.,-7.9));
    float plac=min(sciezka-.91,dom-1.59);
    float swiatlo=.42+.17*sin(a.x*1.1+a.y*.91)+.17*cos(a.y*1.6)+.06*sin(a.x*4.+a.y*2.)+.13*cos(a.x*.72-a.y*1.6);
    vec3 trawa=mix(vec3(.30,.66,.48),vec3(.81,.88,.405),swiatlo);
    vec3 piasek=mix(vec3(.99,.835,.556),vec3(.875,.62,.39),.37+.13*sin(a.y*3.)+.28*smoothstep(-.4,.02,plac));
    c=mix(piasek,trawa,smoothstep(-.03,.12,plac));
    c*=1.-.23*smoothstep(7.7,10.,length(a)); c+=.07*fala;
    float cienTrawy=texture2D(trawaCien,a/21.+.5).r;
    c*=mix(vec3(.39,.51,.61),vec3(1.),cienTrawy);
  } else if(co>4.5) {
    float q=sin(P.x*5.-czas*1.2+sin(P.z*2.))+sin(P.z*12.+czas);
    c=mix(vec3(.14,.66,.73),vec3(.62,.91,.92),smoothstep(.9,1.1,q)*.42+.3);
    c=mix(c,vec3(.96,1.,1.),1.-smoothstep(.0,.28,abs(length(P.xz)-10.52+q*.07)));
  } else if(co>3.5) {
    c=c+vec3(.12,.08,.04);
  } else {
    float luz=co>2.5? .23 : (co>1.5 ? .055 : .09);
    if(co>1.5 && co<2.5) {
      // Kierunek włosków na policzkach i na brzuszku. Kierunek światła
      // zależy także od kamery, żeby profil nie tonął w cieniu po obrocie.
      vec3 klucz=normalize(v*.54+vec3(.67,.87,.018));
      float swiatlo=smoothstep(-.67,1.,dot(n,klucz));
      vec3 kolor=mix(vec3(.54,.52,.56),vec3(1.035,.989,.94),swiatlo);
      vec3 w=lokalna*vec3(259.,96.,263.);
      if(co<2.05) w.xy=vec2(w.x*.48,w.y*2.7+.31*abs(w.x));
      w.y+=sin(w.x*.074+w.z*.06)*1.5;
      float f=wlos(w)*.68+wlos(w*.51)*.32;
      vec3 meszek=vec3(1.,.79,.60)*smoothstep(.06,.97,rim+.17*f);
      c*=kolor;
      c+=(f-.5)*.043+meszek*(.14+.15*swiatlo);
      c+=.038*pow(max(0.,dot(normalize(v+klucz),n)),12.);
      c*=.93+.068*max(0.,dot(n,v));
    } else {
      c*=mix(cien,jasny,pod);
      if(co>2.6&&co<2.72){
        vec3 h=normalize(v+normalize(vec3(.48,1.,.51)));
        float pasek=pow(max(0.,dot(n,h)),114.);
        c+=vec3(.63,.48,.39)*pasek+.034*pow(blik,10.);
      } else if(co>2.74&&co<2.86) {
        float powieka=smoothstep(.011,.05,lokalna.y);
        c*=1.-.33*powieka;
        c+=.072*pow(blik,22.);
      } else if(co>3.18&&co<3.42){
        // Tęczówkę oświetla pojedynczy blik na powierzchni rogówki.
        c*=.88;
      } else {
        c+=luz*pow(blik,co>2.5?56.:13.)+vec3(1.,.85,.56)*rim*.17*max(.12,n.y+.24);
      }
    }
  }
  // Zmierzch przygasa głównie w tle. Klosze, świetliki i haft pozostają jasne.
  float ciemno=wieczor*smoothstep(.18,1.,smoothstep(2.,14.,d)+.53);
  float lampa=1.-smoothstep(.1,2.95,distance(P,vec3(0.,1.24,-7.76)));
  if(co<1.5||co>4.5){
    c=mix(c,c*vec3(.235,.33,.57)+vec3(.053,.028,.13),ciemno*.95);
    c+=wieczor*lampa*vec3(.52,.263,.061)*(.4+.6*max(0.,n.y));
  } else if(co<3.5) {
    c+=wieczor*vec3(.052,.031,.023)*pod;
  }
  vec3 nebel=mix(vec3(.88,.884,.787),vec3(.28,.195,.51),wieczor);
  c=mix(c,nebel,smoothstep(10.,34.,d)*.81);
  gl_FragColor=vec4(c,1.);
}`;
export function silnik(canvas) {
  const gl=canvas.getContext('webgl', { alpha:false, antialias:true, powerPreference:'low-power' });
  if (!gl) throw Error('WebGL');
  const program=gl.createProgram();
  for(const [typ,kod] of [[gl.VERTEX_SHADER,wierzcholek],[gl.FRAGMENT_SHADER,piksel]]) {
    const s=gl.createShader(typ);
    gl.shaderSource(s,kod); gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(program,s); gl.deleteShader(s);
  }
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const a=['p','n','c','efekt'].map(n=>gl.getAttribLocation(program,n));
  for (const i of a) gl.enableVertexAttribArray(i);
  const [obj,cam,nor,eye,time,evening]=['obiekt','kamera','normalna','oko','czas','wieczor'].map(n=>gl.getUniformLocation(program,n));
  // Jedna mała mapa cieni roślin zamiast setek dodatkowych wywołań WebGL.
  const mapa=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,mapa);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  function cienie(rysunek) {
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,rysunek);
  }
  const bufory=[], norm=new Matrix3(), m=new Matrix4();
  const model=(dane)=>{
    const bufor=gl.createBuffer(); bufory.push(bufor);
    gl.bindBuffer(gl.ARRAY_BUFFER,bufor);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(dane),gl.STATIC_DRAW);
    return {bufor,ile:dane.length/10};
  };
  gl.enable(gl.DEPTH_TEST);
  gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  function rysuj(kamera, sceneria, t, wieczor=0) {
    gl.viewport(0,0,canvas.width,canvas.height);
    gl.depthMask(true); gl.disable(gl.BLEND); gl.enable(gl.CULL_FACE);
    gl.clearColor(.74,.87,1,1); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    kamera.updateMatrixWorld(); sceneria.updateMatrixWorld();
    gl.uniformMatrix4fv(cam,false,m.multiplyMatrices(kamera.projectionMatrix,kamera.matrixWorldInverse).elements);
    gl.uniform3fv(eye,kamera.position.toArray()); gl.uniform1f(time,t); gl.uniform1f(evening,wieczor);
    function maluj(o) {
      if(!o.ksztalt) return;
      const {bufor,ile}=o.ksztalt;
      gl.uniformMatrix4fv(obj,false,o.matrixWorld.elements);
      gl.uniformMatrix3fv(nor,false,norm.getNormalMatrix(o.matrixWorld).elements);
      gl.bindBuffer(gl.ARRAY_BUFFER,bufor);
      for(let j=0;j<a.length;j++) gl.vertexAttribPointer(a[j],j===3?1:3,gl.FLOAT,false,40,j*12);
      gl.drawArrays(gl.TRIANGLES,0,ile);
    }
    const dodatkowe=[];
    sceneria.traverseVisible(o=>{ if(o.przezroczysty) dodatkowe.push(o); else maluj(o); });
    gl.enable(gl.BLEND); gl.depthMask(false); gl.disable(gl.CULL_FACE); dodatkowe.forEach(maluj);
  }
  return {model,rysuj,cienie, usun(){ gl.deleteTexture(mapa); for(const b of bufory) gl.deleteBuffer(b); gl.deleteProgram(program); }};
}

const gama=t=>t<=.0031308?12.92*t:1.055*Math.pow(t,1/2.4)-.055;
export function obiekt(rodzic, ksztalt, x=0, y=0, z=0, przezroczysty=false) {
  const o=new Object3D(); o.ksztalt=ksztalt; o.position.set(x,y,z); o.przezroczysty=przezroczysty;
  if(rodzic) rodzic.add(o);
  return o;
}

// Eksport Blendera. Obsługujemy wyłącznie nasze lokalne trójkąty z normalnymi
// i materiałami w tym samym pliku GLB. Brak odwołań do zewnętrznych zasobów.
export function czytajGlb(dane, model) {
  const v=new DataView(dane);
  if(v.getUint32(0,true)!==0x46546c67 || v.getUint32(4,true)!==2) throw Error('GLB');
  const dl=v.getUint32(12,true), json=JSON.parse(new TextDecoder().decode(new Uint8Array(dane,20,dl)));
  const tab=i=>{
    const a=json.accessors[i], b=json.bufferViews[a.bufferView];
    const typ=({5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array})[a.componentType];
    const szer={SCALAR:1,VEC3:3,VEC4:4}[a.type];
    if(!typ || b.byteStride || b.buffer!==0 || !szer) throw Error('Dane modelu');
    return new typ(dane,28+dl+(b.byteOffset||0)+(a.byteOffset||0),a.count*szer);
  };
  const siatki=json.meshes.map(m=>{
    const t=[];
    for(const p of m.primitives) {
      const w=tab(p.attributes.POSITION), n=tab(p.attributes.NORMAL), indeksy=tab(p.indices);
      const material=json.materials[p.material],mat=material.pbrMetallicRoughness||{};
      const [r,g,b]=(mat.baseColorFactor||[1,1,1]).map(gama);
      // Cienie ze sceny Blendera trafiają do zwykłego koloru. Bez dodatkowej
      // tekstury i bez kolejnego przebiegu renderowania na telefonie.
      const id=p.attributes.COLOR_0, ao=id==null?null:tab(id);
      if(ao&&(!(ao instanceof Uint16Array)||!json.accessors[id].normalized||ao.length*3!==w.length*4)) throw Error('Kolor modelu');
      const nazwa=material.name;
      const efekt=/^Iskierki/.test(nazwa)?4:/^Tęczówka|^Źrenica/.test(nazwa)?3.3:
        /^Nos /.test(nazwa)?2.65:/^Białko|^Powieki/.test(nazwa)?2.8:
        /^Futerko|^Pyszczek|^Rumieniec/.test(nazwa)?(m.name==='Head'?1.8:2.2):3;
      for(const i of indeksy){
        const x=w[i*3],y=w[i*3+1],z=w[i*3+2];
        const cien=ao?gama(ao[i*4]/65535):1;
        let cr=r*cien, cg=g*cien, cb=b*cien;
        if(m.name==='Head'&&z>.25&&nazwa.startsWith('Futerko · brzeg')){
          // Miękkie zakończenie łat. Współrzędne siatki są względem osi szyi.
          const h=(y-.346)/.142, u=(Math.abs(x)-.183+.041*h)/(.134*(1-.11*h));
          const f=Math.min(1,Math.max(0,(Math.hypot(u,h)-.946)*7.6));
          cr=(.175+.76*f)*cien;cg=(.105+.78*f)*cien;cb=(.083+.73*f)*cien;
        }
        if(nazwa.startsWith('Tęczówka')){
          const jasnosc=Math.min(1.1,Math.max(.35,.72-12*y));
          cr*=jasnosc;cg*=jasnosc;cb*=jasnosc;
        }
        if(m.name==='Head'&&z>.18&&nazwa.startsWith('Futerko · grafit')){
          const dol=Math.max(0,Math.min(1,(.36-y)*6))**2;
          cr+=dol*.155;cg+=dol*.103;cb+=dol*.053;
        }
        t.push(x,y,z,n[i*3],n[i*3+1],n[i*3+2],cr,cg,cb,efekt);
      }
    }
    return model(t);
  });
  const czesci={};
  function dodaj(i, rod) {
    const wez=json.nodes[i], o=obiekt(rod,siatki[wez.mesh]);
    czesci[wez.name]=o;
    if(wez.matrix) o.applyMatrix4(new Matrix4().fromArray(wez.matrix));
    if(wez.translation) o.position.fromArray(wez.translation);
    if(wez.rotation) o.quaternion.fromArray(wez.rotation);
    if(wez.scale) o.scale.fromArray(wez.scale);
    for(const j of wez.children||[]) dodaj(j,o);
  }
  const grupa=obiekt();
  for(const i of json.scenes[json.scene||0].nodes) dodaj(i,grupa);
  return {grupa,czesci};
}

export const kolory = (h) => [((h>>16)&255)/255,((h>>8)&255)/255,(h&255)/255];
const punkt=new Vector3(), normalna=new Vector3(), rot=new Quaternion(), obrot=new Euler();
// Bryły obrotowe z podanym profilem [wysokość,promień] albo gładkie elipsoidy.
export class Bryly {
  constructor() { this.t=[]; }
  bryla(x,y,z,rx,ry,rz,barwa,rzut=0,efekt=1,ile=10,profil=null,pochyl=0,kierunek=0) {
    const rgb=kolory(barwa);
    rot.setFromEuler(obrot.set(pochyl,kierunek,rzut,'YXZ'));
    const l=profil ? profil.length-1 : Math.max(3,Math.floor(ile*.57));
    let poprzedni;
    for(let i=0;i<=l;i++) {
      const kat=(i/l-.5)*Math.PI;
      const [h,r]=profil?profil[i]:[Math.sin(kat),Math.cos(kat)];
      const a=profil?.[Math.max(i-1,0)], b=profil?.[Math.min(i+1,l)];
      const nx=profil?b[0]-a[0]:r, ny=profil?a[1]-b[1]:h;
      const rzad=[];
      for(let j=0;j<=ile;j++) {
        const k=j/ile*2*Math.PI, ux=Math.cos(k), uz=Math.sin(k);
        punkt.set(rx*r*ux,h*ry,rz*r*uz).applyQuaternion(rot);
        normalna.set(nx*ux/rx,ny/ry,nx*uz/rz).normalize().applyQuaternion(rot);
        const w=[x+punkt.x,y+punkt.y,z+punkt.z,normalna.x,normalna.y,normalna.z,...rgb,efekt];
        rzad.push(w);
        if(i && j) {
          if(Math.abs(r)>1e-6) this.t.push(...poprzedni[j-1],...rzad[j-1],...w);
          if(profil ? profil[i-1][1]!==0 : i>1) this.t.push(...poprzedni[j-1],...w,...poprzedni[j]);
        }
      }
      poprzedni=rzad;
    }
    return this;
  }
  dysk(kolor,efekt,ile=32) { return this.bryla(0,0,0,1,1,1,kolor,0,efekt,ile,[[0,0],[0,1]]); }
}
