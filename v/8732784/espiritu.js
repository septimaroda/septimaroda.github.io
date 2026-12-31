'use strict';
/* El espíritu que acompaña a cada jugador: sale de su apodo y, si el apodo no dice nada, es un compañero inventado.
   Figuras en estilo de grabado de cordel. Algunas siluetas: game-icons.net (Lorc, Delapouite y colaboradores), CC BY 3.0, modificadas. */
const ESPIRITU={
  jair:["Ballena de la isla","Baleia da ilha",[0.058,0.517,0.875]],
  juarez:["Búho de la noche","Coruja da noite",[0.28,0.465,1]],
  levi:["Cobra del cañaveral","Cobra do canavial",[0.28,0.752,0.101]],
  dadinho:["Señor de la suerte","Senhor da sorte",[1,0.666,0.06]],
  frademola:["Fraile caminante","Frade andarilho",[0.752,0.379,0.139]],
  mironga:["Guardián del secreto","Guardião do segredo",[0.494,0.259,1]],
  formiga:["Hormiga gigante","Formiga gigante",[1,0.173,0.06]],
  moica:["Águila harpía","Harpia",[1,0.752,0.259]],
  xevy:["Caballo del viento","Cavalo do vento",[0.354,0.797,1]],
  ariel:["Espíritu del aire","Espírito do ar",[0.53,0.828,1]],
  binho:["Delfín de la bahía","Golfinho da baía",[0.046,0.632,0.752]],
  remo:["Remero del río","Remador do rio",[0.096,0.488,0.694]],
  seba:["Baobab antiguo","Baobá antigo",[0.334,0.68,0.111]],
  malandro:["Zorro de la noche","Raposa da noite",[1,0.298,0.066]],
  casca:["Rinoceronte","Rinoceronte",[0.694,0.632,0.5]],
  evelyn:["Garza blanca","Garça-branca",[0.859,0.941,1]],
  coke:["Elefante sabio","Elefante sábio",[0.505,0.405,1]],
  tartaruga:["Tortuga marina","Tartaruga-marinha",[0.056,0.715,0.389]],
  repique:["Señor de los tambores","Senhor dos tambores",[1,0.369,0.056]],
  benya:["Lobo","Lobo",[0.405,0.56,1]],
  anjo:["Ángel guardián","Anjo da guarda",[1,0.875,0.442]],
  israel:["Palanca negra","Palanca-negra",[0.828,0.442,0.106]],
  monark:["Rey","Rei",[1,0.592,0.029]],
  acaraje:["Bola de fuego","Bola de fogo",[1,0.145,0.019]],
  fierro:["Coloso de hierro","Colosso de ferro",[0.405,0.523,0.666]],
  cesar:["Emperador del canto","Imperador do canto",[1,0.687,0.145]],
  hammer:["Gigante del martillo","Gigante do martelo",[1,0.235,0.133]],
  dragao:["Dragón","Dragão",[1,0.066,0.033]],
  onca:["Jaguar","Onça-pintada",[1,0.47,0.032]],
  cicatriz:["Pangui, puma del alba","Pangui, puma da alvorada",[1,0.548,0.198]],
  cona:["Kona, joven guerrero","Kona, jovem guerreiro",[1,0.198,0.148]],
  robinho:["Petirrojo","Pintarroxo",[1,0.18,0.082]],
  vale:["Cóndor del valle","Condor do vale",[0.619,0.68,1]],
  baguira:["Pantera negra","Pantera-negra",[0.33,0.201,1]],
  maiguel:["Oso","Urso",[0.73,0.359,0.145]],
  gunga:["Gran berimbau","Grande berimbau",[1,0.482,0.111]],
  rasta:["León","Leão",[1,0.652,0.046]],
  muzimba:["Búfalo","Búfalo",[0.389,0.687,0.33]],
  tamiris:["Reina guerrera","Rainha guerreira",[1,0.243,0.612]],
  jucy:["Luna","Lua",[0.745,0.797,1]],
  jesus:["Ciervo blanco","Cervo-branco",[1,1,1]],
  robert:["Halcón de la luna","Falcão da lua",[0.344,0.488,1]],
  rosinha:["Rosa silvestre","Rosa silvestre",[1,0.208,0.082]],
  cabelinho:["Carnero valiente","Carneiro valente",[1,0.673,0.267]],
  pompinha:["Paloma de la paz","Pomba da paz",[0.797,0.891,1]],
  bailarina:["Flamenco andino","Flamingo andino",[1,0.16,0.289]],
  gato:["Gato montés","Gato-do-mato",[1,0.701,0.399]],
  estrela:["Estrella del alba","Estrela-d’alva",[1,0.56,0.723]],
  scorpiao:["Escorpión de la noche","Escorpião da noite",[0.076,0.797,0.56]],
  mohicano:["Puercoespín","Porco-espinho",[0.379,0.752,0.205]],
  pigmeo:["Ranita de Darwin","Rãzinha-de-Darwin",[0.16,0.752,0.259]],
  zegrande:["Mamut","Mamute",[0.797,0.536,0.259]],
  joaozinho:["Ave João-de-barro","João-de-barro",[1,0.33,0.125]],
  alegria:["Sol de la mañana","Sol da manhã",[1,0.759,0.072]],
  nega:["Cisne de cuello negro","Cisne-de-pescoço-preto",[0.701,0.586,1]],
  mosquito:["Mosquito veloz","Mosquito veloz",[0.488,0.916,0.145]],
  p0:["Colibrí","Beija-flor",[0.114,0.752,0.28]],
  p1:["Mariposa","Borboleta",[1,0.33,0.673]],
  p2:["Toro","Touro",[1,0.259,0.082]],
  p3:["Golondrina","Andorinha",[0.259,0.639,1]],
  p4:["Gato","Gato",[0.632,0.369,1]],
  p5:["Raya","Arraia",[0.133,0.639,0.586]],
  boris:["Leopardo de las nieves","Leopardo-das-neves",[0.465,0.966,0.812]],
  talo:["Talos, gigante de bronce","Talos, gigante de bronze",[0.843,0.374,0.092]]};
const ESPIK=Object.keys(ESPIRITU),nomEsp=k=>ESPIRITU[k]?tl(ESPIRITU[k]):'';
const V_ESP=`uniform vec3 uC;uniform vec4 uD;varying vec2 vU;void main(){vU=uv*1.44-.22;vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);vec3 p=uC+r*(uv.x-.5)*uD.x*1.44*uD.z+vec3(0.,1.,0.)*(uv.y-.5)*uD.x*1.44;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
const F_ESP=`precision highp float;uniform sampler2D tE;uniform vec4 uCel;uniform vec3 uCol;uniform float uP,uF,uT;varying vec2 vU;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.,1.)),f.x),f.y);}
float fb(vec2 p){return vn(p)*.55+vn(p*2.1+3.7)*.29+vn(p*4.3+9.1)*.16;}
vec2 lee(vec2 u){vec2 d=abs(u-.5);float o=max(d.x,d.y);vec2 t=texture2D(tE,uCel.xy+clamp(u,.008,.992)*uCel.zw).rg;return o>.5?vec2(max(0.,t.x*(1.-(o-.5)*9.)),0.):t;}
void main(){float y=vU.y,n=fb(vU*vec2(3.2,2.6)+vec2(0.,-uT*.85)),n2=fb(vU*vec2(3.,2.8)+vec2(5.3,-uT*1.15));float hu=(1.-uP)*.16+.13*smoothstep(.46,.04,y);vec2 q=vU+(vec2(n,n2)-.5)*(hu+.004);q.y-=(n2-.5)*hu*.7;
 vec2 t=lee(q);float d=t.x*2.-1.,a=smoothstep(-.10,.12,d);float e=1.6/256.;vec2 g=vec2(lee(q+vec2(e,0.)).y-lee(q-vec2(e,0.)).y,lee(q+vec2(0.,e)).y-lee(q-vec2(0.,e)).y);vec3 N=normalize(vec3(-g*7.,1.));
 float lu=max(dot(N,normalize(vec3(-.45,.62,.55))),0.),bo=1.-N.z,ln=exp(-abs(d)*6.5)*smoothstep(-1.,-.55,d);
 float fr=fb(vU*vec2(7.,3.)+vec2(0.,-uT*.5));vec3 cu=mix(uCol*.035+vec3(.004,.003,.010),uCol*.62+.03,pow(lu,3.4)*(.45+.75*fr));cu+=uCol*bo*bo*.75;
 float hm=smoothstep(.36,.80,n*1.15+.10)*exp(-dot((vU-vec2(.5,.46))*vec2(1.75,1.5),(vU-vec2(.5,.46))*vec2(1.75,1.5))*2.1);float ha=exp(-dot((vU-vec2(.5,.5))*vec2(1.9,1.7),(vU-vec2(.5,.5))*vec2(1.9,1.7))*2.6);
 float sube=smoothstep(-.16,.12,uP*1.62-y-(n-.5)*.5),pie=smoothstep(.02,.46,y+(n-.5)*.42);
 vec3 lz=uCol*(ln*1.55)+vec3(1.,.95,.86)*ln*ln*.55;float fi=smoothstep(.0,.16,sube)*(1.-smoothstep(.55,1.,sube));lz+=uCol*fi*2.2*(a+.35*hm);
 float al=a*.86*sube*pie+hm*.34*pie*uP;vec3 c=(cu*a*.86*sube+lz*sube)*pie+uCol*(hm*.20+ha*.13)*pie*uP;
 c=c/(1.+c*.35);c=pow(max(c,0.),vec3(.4545));/* c va premultiplicado */gl_FragColor=vec4(c*uF*clamp(al+dot(lz,vec3(.4))+hm*.4+ha*.25,0.,1.),al*uF);}`;
Object.assign(Escena.prototype,{
  /* i: en qué cuerpo; k: quién; s: cuántos segundos */
  espiritu(i,k,s=2.6,o={}){const n=ESPIK.indexOf(k);if(n<0||!this.jug[i])return;const L=this.esp||(this.esp=[]);let e=L[i];if(!e){const u={tE:{value:null},uC:{value:new THREE.Vector3()},uD:{value:new THREE.Vector4(2.7,0,1,0)},uCel:{value:new THREE.Vector4()},uCol:{value:new THREE.Vector3()},uP:{value:0},uF:{value:0},uT:{value:0}},m=new THREE.ShaderMaterial({uniforms:u,vertexShader:V_ESP,fragmentShader:F_ESP,transparent:true,depthWrite:false,depthTest:true,premultipliedAlpha:true,side:THREE.DoubleSide});e=L[i]={o:new THREE.Mesh(new THREE.PlaneGeometry(1,1),m),u,t:0,s:0};e.o.frustumCulled=false;e.o.renderOrder=-2;e.o.visible=false;this.S.add(e.o);}
    /* de la lámina con los 64 espíritus se saca solo el que aparece */if(e.kt!==k){e.kt=k;e.ya=false;this._celdaE(n).then(t=>{if(e.kt!==k){t.dispose();return}if(e.u.tE.value)e.u.tE.value.dispose();e.u.tE.value=t;e.ya=true}).catch(()=>{if(e.kt===k)e.kt=null})}
    e.u.uCel.value.set(0,1,1,-1);e.u.uCol.value.set(...ESPIRITU[k][2]);e.t=0;e.s=s;e.k=k;e.i=i;e.dx=o.dx||0;e.al=o.al||0;e.tam=(o.tam||2.95)*(this.jug[i].b.s||1)/.9886;e.c=null;e.o.visible=true;return e},
  _celdaE(n){this.lamE=this.lamE||new Promise((ok,mal)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>{this.lamE=null;mal(new Error('espiritus'))};i.src='img/espiritus.webp'});return this.lamE.then(i=>{const C=8,F=Math.ceil(ESPIK.length/C),w=i.naturalWidth/C,h=i.naturalHeight/F,k=document.createElement('canvas');k.width=w;k.height=h;const x=k.getContext('2d',{willReadFrequently:true});x.drawImage(i,n%C*w,Math.floor(n/C)*h,w,h,0,0,w,h);const t=new THREE.DataTexture(new Uint8Array(x.getImageData(0,0,w,h).data.buffer),w,h,THREE.RGBAFormat);t.minFilter=t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;k.width=k.height=1;return t})},
  sinEspiritus(){for(const e of this.esp||[])if(e){e.o.visible=false;e.s=0}},
  _espiritus(dt){for(const e of this.esp||[]){if(!e||!e.o.visible)continue;const q=this.jug[e.i];if(!e.ya)continue;e.t+=dt;if(!q||!q.J||!q.ve||e.t>e.s){e.o.visible=false;continue}
    const J=q.J,c=this.cam.position,h=[J.P[0],0,J.P[2]],dx=h[0]-c.x,dz=h[2]-c.z,l=Math.hypot(dx,dz)||1,L=this.jug.reduce((m,o)=>o&&o.ve&&o.J?Math.max(m,Math.hypot(o.J.P[0]-c.x,o.J.P[2]-c.z)):m,l)+.62,z=[c.x+dx/l*L-dz/l*e.dx,c.z+dz/l*L+dx/l*e.dx],r=1-Math.exp(-dt*5),pr=1+.45*(L/l-1);e.c=e.c?[e.c[0]+(z[0]-e.c[0])*r,e.c[1]+(z[1]-e.c[1])*r]:z;const a=lim(e.t/.85,0,1),f=lim((e.s-e.t)/.75,0,1),k=e.tam*(1+.05*Math.sin(e.t*1.7)+.10*(1-f));e.u.uP.value=1-Math.pow(1-a,2.2);e.u.uF.value=f*f*(3-2*f)*lim(e.t/.12,0,1);e.u.uT.value+=dt;e.u.uD.value.set(k*pr,0,1,0);e.u.uC.value.set(e.c[0],e.tam*pr*.50+.22+e.al+.35*(1-f)-.45*Math.pow(1-a,3),e.c[1])}}
});
