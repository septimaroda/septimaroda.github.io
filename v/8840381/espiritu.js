'use strict';
/* El ancestro que acompaña a cada jugador: sale de su apodo y, si el apodo no dice nada, es un compañero inventado.
   El de Cicatriz es un weichafe, un guerrero mapuche antiguo. Lleva manta listada, trarilonko y lanza: nada que sea de un lonko, de una machi o de una ceremonia.
   Las esculturas son propias (build/ancestros); los que tienen cuerpo de persona parten de la base de MakeHuman, CC0. */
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
  cicatriz:["Weichafe, guerrero ancestral","Weichafe, guerreiro ancestral",[1,0.548,0.198]],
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
  talo:["Talos, gigante de bronce","Talos, gigante de bronze",[0.843,0.374,0.092]],
  bimba:["Guerrero del batuque","Guerreiro do batuque",[1,0.412,0.118]],
  pastinha:["Cebra del engolo","Zebra do engolo",[0.98,0.82,0.36]],
  ananias:["Gallo cantor","Galo cantador",[1,0.36,0.20]],
  besouro:["Escarabajo de oro","Besouro de ouro",[1,0.74,0.10]],
  mariafelipa:["Cangrejo de la marea","Caranguejo da maré",[0.18,0.60,1]],
  manduca:["Pez espada","Espadarte",[0.32,0.70,0.86]]};
const ESPIK=Object.keys(ESPIRITU),nomEsp=k=>ESPIRITU[k]?tl(ESPIRITU[k]):'';
/* cada ancestro es una escultura de verdad (anc/<quién>.json): se mueve, gira y ruge. Solo se cargan los de quienes están jugando */
const RUIDO_E=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.,1.)),f.x),f.y);}
float vp(vec2 p,float m){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mod(i.x,m),b=mod(i.x+1.,m);return mix(mix(h2(vec2(a,i.y)),h2(vec2(b,i.y)),f.x),mix(h2(vec2(a,i.y+1.)),h2(vec2(b,i.y+1.)),f.x),f.y);}
float fb(vec2 p){return vn(p)*.55+vn(p*2.1+3.7)*.29+vn(p*4.3+9.1)*.16;}`;
const V_ANC=`attribute vec4 aN,aA,aB,aU;uniform vec3 uC;uniform vec4 uD;uniform vec4 uMan,uAla,uCab,uBrz;uniform vec3 uBrE;uniform float uT,uInf,uOnd;varying vec3 vN,vV,vP;varying vec4 vA;varying vec2 vU;varying float vI;
${RUIDO_E}
void gx(inout vec3 p,inout vec3 n,vec2 o,float a){float c=cos(a),s=sin(a);p.yz-=o;p.yz=vec2(c*p.y-s*p.z,s*p.y+c*p.z)+o;n.yz=vec2(c*n.y-s*n.z,s*n.y+c*n.z);}
void gy(inout vec3 p,inout vec3 n,vec2 o,float a){float c=cos(a),s=sin(a);p.xz-=o;p.xz=vec2(c*p.x+s*p.z,-s*p.x+c*p.z)+o;n.xz=vec2(c*n.x+s*n.z,-s*n.x+c*n.z);}
void gz(inout vec3 p,inout vec3 n,vec2 o,float a){float c=cos(a),s=sin(a);p.xy-=o;p.xy=vec2(c*p.x-s*p.y,s*p.x+c*p.y)+o;n.xy=vec2(c*n.x-s*n.y,s*n.x+c*n.y);}
vec3 rot(vec3 v,vec3 e,float a){float c=cos(a),s=sin(a);return v*c+cross(e,v)*s+e*dot(e,v)*(1.-c);}
void main(){vec3 p=position,n=aN.xyz;vP=p;vA=aA;vU=aU.xy;
 if(aB.x>.004)gx(p,n,uMan.xy,-uMan.z*aB.x);
 if(aB.z>.004){float a=uBrz.w*aB.z;p=rot(p-uBrz.xyz,uBrE,a)+uBrz.xyz;n=rot(n,uBrE,a);}
 if(uAla.y>0.){float l=smoothstep(uAla.x,uAla.y,abs(p.x)),g=p.x>0.?1.:-1.;gz(p,n,vec2(g*uAla.x,uAla.z),g*uAla.w*(.35+.65*l)*l);p.z-=l*l*abs(uAla.w)*.10;}
 if(uCab.y>0.){float k=smoothstep(uCab.x,uCab.y,p.y)*(1.-aB.z);gx(p,n,vec2(uCab.x,0.),uCab.w*k);gy(p,n,vec2(0.),uCab.z*k);}
 {float o=aB.y*uOnd;p.x+=o*.030*sin(uT*2.3+p.y*7.+p.z*4.);p.z+=o*.036*sin(uT*1.9+p.y*6.+p.x*8.);}
 p+=n*.004*sin(uT*2.1+p.y*3.);
 gy(p,n,vec2(0.),uD.y);
 if(uInf>0.){float f=vn(p.xy*6.+vec2(0.,-uT*2.2)),f2=vn(p.xy*13.+vec2(3.,-uT*3.4));p+=n*uInf*(-.30+1.1*f*f+.35*f2);p.y+=uInf*2.2*f*f*smoothstep(-.2,.9,n.y+.4);}vI=uInf;
 vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);r=normalize(vec3(r.x,0.,r.z));vec3 z=vec3(-r.z,0.,r.x);vec3 w=uC+(r*p.x+vec3(0.,1.,0.)*p.y+z*p.z)*uD.x;vN=n;vec3 v=cameraPosition-w;vV=vec3(dot(v,r),v.y,dot(v,z));
 /* de lejos se ve igual, pero en profundidad va más plano: así ni la lanza ni una garra se meten delante del jugador */
 vec4 m=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*m;float z0=(viewMatrix*vec4(uC+vec3(0.,p.y*uD.x,0.),1.)).z,zz=z0+(m.z-z0)*.40;gl_Position.z=(projectionMatrix[2][2]*zz+projectionMatrix[3][2])/(-zz)*gl_Position.w;}`;
const F_ANC=`precision highp float;uniform vec3 uCol,uCo2,uNar;uniform float uP,uF,uT,uLl,uOs,uDi;uniform vec4 uTx;varying vec3 vN,vV,vP;varying vec4 vA;varying vec2 vU;varying float vI;
${RUIDO_E}
/* pelo que nace en la nariz y se peina hacia atrás */
float hebra(vec3 q,float N_){float a=atan(q.x,q.y*.86-q.z*.5)*.15915+.5,s=length(q);return vp(vec2(a*N_,s*9.),N_)*.62+vp(vec2(a*N_*2.,s*17.+3.),N_*2.)*.38;}
void main(){vec3 N=normalize(vN),V=normalize(vV);if(dot(N,V)<0.)N=-N;float y=vP.y,n=.66*vn(vP.xy*vec2(5.2,4.2)+vec2(vP.z*3.,-uT*.75))+.34*vn(vP.xy*vec2(11.6,9.4)+vec2(3.7+vP.z*6.,-uT*1.7)),sube=smoothstep(-.10,.10,uP*1.45-y-(n-.5)*.42),pie=smoothstep(uTx.w,uTx.w+.30,y+(n-.5)*.26);
 if(vI>0.){/* la llama que rodea la figura */float f=abs(dot(N,V)),k=pow(f,1.25)*smoothstep(.24,.72,.62*vn(vP.xy*vec2(7.,3.6)+vec2(vP.z*2.,-uT*1.5))+.38*vn(vP.xy*vec2(16.,8.)+vec2(5.,-uT*3.2)))*sube*smoothstep(uTx.w,uTx.w+.45,y);gl_FragColor=vec4(pow((uCol*.75+uCo2*.12)*k,vec3(.4545))*uF*k*.62*uLl,0.);return;}
 float lu=vA.y,oj=vA.z,tx=vA.w,ao=oj>.5&&lu>.05?1.:vA.x,pf=(1.-abs(tx-.5)*2.)*max(uTx.x,0.),te=(1.-abs(tx-.5)*2.)*step(abs(uTx.x),.5),pe=clamp(tx*2.-1.,0.,1.)*uTx.y;float br=0.;
 if(pf>.02){vec3 q=vP-uNar;float w=length(fwidth(q))*220.,d=clamp(1.5-w*.9,0.,1.)*pf,h0=hebra(q,220.),h1=hebra(q+normalize(cross(N,vec3(.0,.3,-.95))+1e-4)*.0035,220.);N=normalize(N+normalize(cross(N,vec3(0.,.3,-.95))+1e-4)*(h0-h1)*1.5*d);br=(h0-.5)*d;}
 if(pe>.02){/* hebras a lo largo del mechón, o barbas que salen en diagonal del cañón de la pluma */float x=(vU.y-.5)*2.,t=vU.x*2.-.5,g=length(fwidth(vec2(x,t*2.)))/max(length(fwidth(vP)),1e-5),w=smoothstep(130.,55.,g)*clamp(1.6-length(fwidth(vP))*260.,0.,1.);vec2 z=uTx.x<0.?vec2((t*1.6-abs(x)*.42)*26.,x*1.3+t*3.):vec2(x*5.5,t*3.2);float b=vn(z),c=vn(z+vec2(.5,0.));vec3 d=normalize(cross(N,vec3(0.,1.,.1))+1e-4);N=normalize(N+(uTx.x<0.?vec3(0.,1.,0.):d)*(b-c)*.75*pe*w);br+=(b-.5)*.8*pe*w;}
 float pl=pe*step(0.,uTx.x)*step(abs(uTx.x),.5);float nv=max(dot(N,V),0.),fr=pow(1.-nv,mix(3.,1.9,te))*mix(1.,.62,max(te,pl)),k1=max(dot(N,normalize(vec3(-.55,.70,.48))),0.),k2=max(dot(N,normalize(vec3(.85,.10,-.15))),0.);vec3 H=normalize(normalize(vec3(-.55,.70,.48))+V);float sp=pow(max(dot(N,H),0.),uTx.z);
 vec3 u2=uCol*uCol,hon=u2*uCol*.022+vec3(.0035,.003,.007),med=uOs*(uCol*.055+u2*.31)*(1.-.62*pl)*(1.-.30*te),cla=mix(uCol,vec3(1.,.96,.88),.30);
 vec3 c=mix(hon,med,pow(k1,1.9)*(.90+1.1*br)*ao)*(.22+.78*ao);c+=cla*pow(k1,5.)*.24*ao*ao*(1.+1.4*br);c+=cla*sp*.45*ao;c+=mix(uCol,uCo2,.22)*(fr*1.75*mix(.5,1.,uOs)+k2*k2*k2*.26)*(.22+.78*ao)*(1.+.9*br);
 /* luz propia que nace del centro del pecho */{vec2 z=(vP.xy-vec2(0.,.52))*vec2(1.5,1.25);c+=(uCol*.55+u2*.35)*exp(-dot(z,z)*7.)*(.05+.26*(1.-nv))*(.5+.5*ao)*(.9+.1*sin(uT*4.));}
 float pu=.86+.14*sin(uT*3.1-y*5.);if(oj<.5||lu<.05){c=mix(c,c*.25+(uCol*1.55+uCo2*.55)*pu,lu);c+=vec3(1.,.95,.86)*lu*lu*.32;}
 if(oj>.5&&lu>.05){/* ojo de animal: iris que brilla, pupila según el animal (raja, redonda, ancha, grande) y párpados con su ceño; ao trae el ceño */vec2 q=vec2((vU.x*2.-1.)*3.4,(vU.y*2.-1.)*1.7);float r=length(q),e_=length(fwidth(q))*.7+.02,ce=vA.x,d=lu<.38?length(q/vec2(.17,.80)):lu<.62?length(q)/.37:lu<.88?length(q/vec2(.56,.25)):length(q)/.60,pa=smoothstep(-e_,e_,.98-.50*ce+(.10+.42*ce)*q.x-q.y)*smoothstep(-e_,e_,q.y+.86-.20*ce-.12*q.x),pp=smoothstep(1.-e_*3.,1.+e_*3.,d),b=smoothstep(1.35,.30,r);
  vec3 ir=mix(uCol*.55+u2*.35,uCol*1.15+vec3(.95,.88,.74),b*b)*(.88+.16*sin(atan(q.y,q.x)*19.+r*6.))*mix(1.,.42,smoothstep(.95,1.25,r))*(.92+.12*sin(uT*2.3));ir*=mix(.55,1.,smoothstep(.02,.40,.98-.50*ce+(.10+.42*ce)*q.x-q.y));vec3 pi=mix(vec3(.010,.008,.014),ir,pp);pi+=vec3(1.1,1.05,.95)*smoothstep(.17,.09,length(q-vec2(-.27,.24)));
  if(lu<.18){/* ojo de insecto: facetas */vec2 w=vec2(1.,1.732),z=q*6.5,g1=mod(z,w)-.5*w,g2=mod(z-.5*w,w)-.5*w,g=abs(dot(g1,g1)<dot(g2,g2)?g1:g2);float h=max(dot(g,vec2(.5,.866)),g.x);pa=1.;pi=mix(uCol*1.2+vec3(.62,.58,.50),uCol*.42+u2*.2,smoothstep(.30-e_*3.,.50,h))*(.30+.95*pow(max(dot(N,normalize(vec3(-.35,.62,.70))),0.),1.6))+vec3(1.,.96,.86)*pow(max(dot(N,H),0.),30.)*.9;}
  vec3 pl_=mix(hon,med,pow(k1,1.6)*.55)*.75+uCol*fr*.35;c=mix(pl_,pi*1.35,pa);oj=pa*.9;lu=0.;}
 else{c=mix(c,vec3(1.25,1.16,.98)+uCol*.9,smoothstep(.25,.85,oj));c+=uCol*oj*.35;}
 float bo=smoothstep(.0,.35,sube)*(1.-smoothstep(.5,1.,sube));c+=(uCol*2.4+uCo2)*bo;float al=clamp(sube*1.15,0.,1.)*pie*mix(.80,1.,clamp(fr*1.6+lu+oj+(1.-ao)*.5,0.,1.));
 /* a pleno sol no son estatuas: se les ve el cielo por dentro y el borde se enciende, como hechos de luz y de polvo */if(uDi>.01){float bo2=clamp(fr*1.9+lu*1.15+oj*1.2+(1.-ao)*.34+sp*.45,0.,1.),vet=.5+.5*vn(vP.xy*vec2(2.6,2.1)+vec2(uT*.13,-uT*.31));al*=mix(1.,((.22+.32*vet)*(1.-bo2)+bo2)*.90,uDi);c=mix(c,c*.92+mix(uCol,uCo2,.45)*(.13+.85*fr),uDi);}
 c=c/(1.+c*.30);c=pow(max(c,0.),vec3(.4545));gl_FragColor=vec4(c*al*uF,al*uF);}`;
/* humo y resplandor detrás de la figura */
const V_ESP=`uniform vec3 uC;uniform vec4 uD;varying vec2 vU;void main(){vU=uv*1.6-.3;vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);vec3 p=uC+r*(uv.x-.5)*uD.x*1.75+vec3(0.,1.,0.)*(uv.y*1.6-.30)*uD.x*1.08-normalize(vec3(cameraPosition.x-uC.x,0.,cameraPosition.z-uC.z))*.32*uD.x;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
const F_ESP=`precision highp float;uniform vec3 uCol,uCo2;uniform float uP,uF,uT;varying vec2 vU;
${RUIDO_E}
void main(){vec2 q=(vU-vec2(.5,.52))*vec2(1.65,1.45);float n=fb(vU*vec2(3.2,2.6)+vec2(0.,-uT*.85)),n2=fb(vU*vec2(5.,3.8)+vec2(5.3,-uT*1.35)+n),r=dot(q,q),ha=exp(-r*2.9),hm=smoothstep(.34,.80,n*.6+n2*.62)*exp(-r*2.3),pie=smoothstep(.0,.34,vU.y+(n-.5)*.42),s=smoothstep(.0,.5,uP);
 float a=atan(q.x,q.y+.10),ra=pow(vn(vec2(a*5.5,uT*.22)),3.)*exp(-r*1.7)*.55;vec3 c=uCol*(ha*.30+ra*.55+hm*.30)+uCo2*(ha*ha*.16+hm*hm*.10);float al=(hm*.40+ha*.30)*pie*s;c=pow(max(c*pie*s,0.),vec3(.4545));gl_FragColor=vec4(c*uF*clamp(al+ha*.55+ra,0.,1.),al*uF);}`;
/* brasas que suben alrededor */
const V_BRA=`attribute vec3 aS;uniform vec3 uC;uniform vec4 uD;uniform float uT,uP,uK;varying float vF;void main(){float v=.16+.30*aS.z,t=fract(aS.x*7.31+uT*v),a=aS.y*6.283+t*2.4,r=(.30+.42*aS.x)*(1.-.35*t);vec3 x=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);vec3 p=uC+(x*cos(a)*r+vec3(0.,1.,0.)*(t*1.25-.02+.03*sin(uT*3.+aS.y*40.))+vec3(-x.z,0.,x.x)*sin(a)*r*.5)*uD.x;vF=smoothstep(0.,.12,t)*smoothstep(1.,.55,t)*uP;vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=uK*(.4+.9*aS.z)*uD.x/max(-q.z,.3);}`;
const F_BRA=`precision mediump float;uniform vec3 uCol,uCo2;uniform float uF;varying float vF;void main(){float d=length(gl_PointCoord-.5)*2.,k=pow(max(1.-d,0.),2.2);gl_FragColor=vec4((uCol*.9+uCo2*.6*k)*k*vF*uF*1.4,0.);}`;
const ENC_ANC={monark:{dx:.17},hammer:{top:1.06,dx:.17},talo:{top:1.,dx:.20},jesus:{top:1.08,dx:.20},zegrande:{top:.96,dx:.24},vale:{top:.96},pompinha:{top:.94},p0:{top:.96},p3:{top:.98},mohicano:{dx:.18},mosquito:{top:1.}};   // cómo se encuadra cada uno: altura que queda arriba y cuánto se corre
const ANC={c:{},
  /* los datos vienen en diferencias para que pesen poco: aquí se vuelven a armar */
  lee(o){const ar=(o,e,ca)=>{const n=o.n,m=o.t*3,P=new Float32Array(n*3),I=o.i;e/=32767;for(let k=0;k<n*3;k++)P[k]=o.p[k]*e;
    const N=new Float32Array(n*3);for(let k=0;k<m;k+=3){const a=I[k]*3,b=I[k+1]*3,c=I[k+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;for(const i of[a,b,c]){N[i]+=nx;N[i+1]+=ny;N[i+2]+=nz}}
    const N8=new Int8Array(n*4),s=o.a,z=s.length/n,A=new Uint8Array(n*4),B=new Uint8Array(n*4),w=o.u||null,U=new Uint8Array(n*4),cu=ca?0:4;for(let k=0;k<n;k++){const l=Math.hypot(N[k*3],N[k*3+1],N[k*3+2])||1;for(let j=0;j<3;j++)N8[k*4+j]=Math.round(N[k*3+j]/l*127);for(let j=0;j<cu;j++)A[k*4+j]=s[k*z+j];for(let j=0;j<3;j++)B[k*4+j]=s[k*z+cu+j];if(w){U[k*4]=w[k*2];U[k*4+1]=w[k*2+1]}}
    const g=new THREE.BufferGeometry(),vac=function(){this.array=new this.array.constructor(0)},ib=(a,b)=>new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(a,4),b,0,true),at=(k,a,z,nm)=>g.setAttribute(k,new THREE.BufferAttribute(a,z,nm).onUpload(vac));at('position',P,3);at('aN',N8,4,true);at('aB',B,4,true);if(!ca){at('aA',A,4,true);at('aU',U,4,true)}g.setIndex(new THREE.BufferAttribute(I,1).onUpload(vac));g.setDrawRange(0,m);g.boundingSphere=new THREE.Sphere(new THREE.Vector3(),9);return g};return{g:ar(o,o.e),s:o.s?ar(o.s,o.e,1):null}},
  pide(k){const c=this.c;if(!ESPIRITU[k])return Promise.reject(new Error('ancestro'));const L=this.L=[k,...(this.L||[]).filter(x=>x!==k)];if(!c[k])c[k]=baja(RUTA_ANC(k)).then(r=>r.blob()).then(infla).then(desarma).then(o=>{const r=Object.assign(this.lee(o),{o});for(const q of['p','i','a','u','s'])delete o[q];return r}).catch(e=>{delete c[k];throw e});
    /* quedan en memoria los que se ven y los últimos pedidos */const usa=(typeof E!=='undefined'&&E&&E.esp||[]).flatMap(e=>e?[e.kt,e.kv]:[]);while(L.length>(Math.min(screen.width,screen.height)<700?3:4)){let j=L.length-1;while(j>1&&usa.includes(L[j]))j--;if(j<2)break;const x=L.splice(j,1)[0],p=c[x];delete c[x];if(p)p.then(a=>{a.g.dispose();a.s&&a.s.dispose()}).catch(()=>{})}return c[k]}
},RUTA_ANC=k=>`ancestros/${k}.bin`,modoAnc=()=>typeof J==='undefined'?'':J.modo;
Object.assign(Escena.prototype,{
  _figura(){const f=x=>({value:x}),v=()=>new THREE.Vector4(),u={uC:f(new THREE.Vector3()),uD:f(new THREE.Vector4(2.7,0,0,0)),uCol:f(new THREE.Vector3()),uCo2:f(new THREE.Vector3()),uNar:f(new THREE.Vector3(0,.66,.4)),uP:f(0),uF:f(0),uT:f(0),uTx:f(new THREE.Vector4(1,1,40,0)),uMan:f(v()),uAla:f(v()),uCab:f(v()),uBrz:f(v()),uBrE:f(new THREE.Vector3(0,0,1)),uOnd:f(1),uK:f(9),uLl:f(1),uOs:f(1),uDi:f(0)},m=(vs,fs,o,x)=>new THREE.ShaderMaterial({uniforms:Object.assign({},u,x||{}),vertexShader:vs,fragmentShader:fs,transparent:true,premultipliedAlpha:true,depthTest:true,...o}),der={extensions:{derivatives:true}},G=new THREE.Group(),vac=new THREE.BufferGeometry(),
      hum=new THREE.Mesh(new THREE.PlaneGeometry(1,1),m(V_ESP,F_ESP,{depthWrite:false,side:THREE.DoubleSide})),fon=new THREE.Mesh(vac,m(V_ANC,'void main(){gl_FragColor=vec4(0.);}',{colorWrite:false,depthWrite:true,side:THREE.DoubleSide},{uInf:f(0)})),fig=new THREE.Mesh(vac,m(V_ANC,F_ANC,{depthWrite:false,side:THREE.DoubleSide,...der},{uInf:f(0)})),lla=new THREE.Mesh(vac,m(V_ANC,F_ANC,{depthWrite:false,side:THREE.BackSide,blending:THREE.AdditiveBlending,...der},{uInf:f(.05)}));
    const S=new Float32Array(90*3).map(()=>Math.random()),bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(90*3),3));bg.setAttribute('aS',new THREE.BufferAttribute(S,3));const bra=new THREE.Points(bg,m(V_BRA,F_BRA,{depthWrite:false,blending:THREE.AdditiveBlending}));
    /* después de la gente de la roda: si van antes, su silueta la recorta */[hum,fon,lla,fig,bra].forEach((o,i)=>{o.frustumCulled=false;o.renderOrder=-4.95+i*.1;G.add(o)});return{G,u,fon,fig,lla,bra}},
  /* i: en qué cuerpo; k: quién; s: cuántos segundos */
  espiritu(i,k,s=2.6,o={}){if(!ESPIRITU[k]||!this.jug[i])return;const L=this.esp||(this.esp=[]);let e=L[i];if(!e){e=L[i]=Object.assign(this._figura(),{t:0,s:0});e.o=e.G;e.o.visible=false;this.S.add(e.o)}
    if(e.kt!==k){e.kt=k;e.ya=false;ANC.pide(k).then(a=>{if(e.kt!==k)return;this._viste(e,k,a);e.ya=true}).catch(()=>{if(e.kt===k)e.kt=null})}
    e.t=0;e.s=s;e.k=k;e.i=i;e.dx=o.dx||0;e.al=o.al||0;/* en la lección la pantalla queda limpia y puede ser más alto */e.alto=o.alto||0;e.tam=(o.tam||2.72)*(this.jug[i].b.s||1)/.9886;e.c=null;e.o.visible=true;return e},
  _viste(e,k,a){e.kv=k;const u=e.u,c=a.o,C=ESPIRITU[k];e.fon.geometry=e.fig.geometry=a.g;e.lla.geometry=a.s||a.g;const liviano=this.lento||typeof GUAR!=='undefined'&&GUAR.n;e.lla.visible=!!a.s&&c.ll!==0&&!liviano;e.bra.visible=!liviano;u.uLl.value=c.ll===undefined?1:c.ll;u.uOs.value=c.os||1;u.uCol.value.set(...C[2].map(x=>Math.pow(x,1.5)));u.uCo2.value.set(...(C[3]||[1,.95,.86]));u.uNar.value.set(...(c.nar||[0,.66,.4]));u.uTx.value.set(...(c.tx||[1,1,40,0]));e.d=ENC_ANC[k]?Object.assign({},c,ENC_ANC[k]):c},
  sinEspiritus(){for(const e of this.esp||[])if(e){e.o.visible=false;e.s=0}},
  /* cómo se mueve: sube, se planta mirando al rival, abre el hocico o las alas, y se deshace */
  _anima(e,t,s,g){const u=e.u,d=e.d||{},S=(a,b,x)=>{x=lim((x-a)/(b-a),0,1);return x*x*(3-2*x)},a=S(0,.75,t),fijo=s>60,ci=t%7.5,r=S(.45,.72,t)*(1-S(s-.75,s-.2,t))*(fijo&&t>2.4?.30+.70*S(0,.35,ci)*(1-S(1.5,2.2,ci)):1);const tem=r*Math.sin(t*38)*.022*S(.45,.6,t)*(1-S(1.1,1.7,t));
    if(d.man)u.uMan.value.set(d.man[0],d.man[1],-(d.man[2]||.42)*(1-r)+tem,0);else u.uMan.value.set(0,0,0,0);
    if(d.ala)u.uAla.value.set(d.ala[0],d.ala[1],d.ala[2],(d.ala[3]===undefined?.55:d.ala[3])*(1-S(.15,.70,t))*1.25+(d.ala[4]||.16)*Math.sin(t*(d.ala[5]||3.4)+.6)*S(.5,.9,t));else u.uAla.value.set(0,0,0,0);
    const cb=d.cab||[.35,.62];u.uCab.value.set(cb[0],cb[1],(g*(d.gy?-.18:.26)-(1-a)*g*.7+Math.sin(t*1.3)*.04)*(d.cg===undefined?1:d.cg),(.16*(1-a)-r*.05+Math.sin(t*1.7)*.02)*(d.cc===undefined?1:d.cc));
    if(d.bra){u.uBrz.value.set(d.bra[0],d.bra[1],d.bra[2],(d.bra[6]||-.9)*(1-S(.35,.85,t))+Math.sin(t*2.2)*.03);u.uBrE.value.set(d.bra[3],d.bra[4],d.bra[5])}else u.uBrz.value.set(0,0,0,0);
    u.uD.value.y=g*((d.gy||.30)+.55*(1-a)+(d.gy?Math.sin(t*1.1)*.06:0)+(fijo?.17*Math.sin(t*.55):0));u.uOnd.value=d.on===undefined?1:d.on},
  _espiritus(dt){for(const e of this.esp||[]){if(!e||!e.o.visible)continue;const q=this.jug[e.i];if(!e.ya){e.u.uF.value*=Math.exp(-dt*9);continue}e.t+=dt;if(!q||!q.J||!q.ve||e.t>e.s){e.o.visible=false;continue}
    const J=q.J,c=this.cam.position,d=e.d||{},h=[J.P[0],0,J.P[2]],dx=h[0]-c.x,dz=h[2]-c.z,l=Math.hypot(dx,dz)||1,L=this.jug.reduce((m,o)=>o&&o.ve&&o.J?Math.max(m,Math.hypot(o.J.P[0]-c.x,o.J.P[2]-c.z)):m,l)+1.05,r=1-Math.exp(-dt*5),a=lim(e.t/.85,0,1),f=lim((e.s-e.t)/.75,0,1);
    /* que se vea entero: la cabeza queda justo bajo los marcadores, y el ancho cabe en la pantalla */this.cam.updateMatrixWorld();const m=this._mE=(this._mE||new THREE.Matrix4()).multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse),M_=m.elements,ux=-dz/l,uz=dx/l,as=this.cam.aspect;let x=c.x+dx/l*L+ux*e.dx,z=c.z+dz/l*L+uz*e.dx;const me=modoAnc()==='menu',cw=()=>M_[3]*x+M_[7]*1.5+M_[11]*z+M_[15],px=()=>(M_[0]*x+M_[4]*1.5+M_[8]*z+M_[12])/cw(),pu=(M_[0]*ux+M_[8]*uz)/cw(),nx=px(),li=me?.9:as<1?.20:.42,ot2=(this.esp||[]).find(o=>o&&o!==e&&o.o.visible&&o.ya&&o.s-o.t>.6),nq=ot2&&!me?-(e.g||1)*(as<1?.36:.42):lim(nx,-li,li);if(Math.abs(nq-nx)>.004){const k=(nq-nx)/pu;x+=ux*k;z+=uz*k}
    const k=(me?(as<1?.84:.90):as<1?.60:.52)+(e.alto||0),yT=-(M_[1]*x+M_[9]*z+M_[13]-k*(M_[3]*x+M_[11]*z+M_[15]))/(M_[5]-k*M_[7]),W=2/Math.abs(pu),S0=Math.min(e.tam*(1+.45*(L/l-1)),W*(as<1?1.02:me?.50:.62)/(d.w||1.05)),S1=d.bot===undefined?S0:Math.min(S0,(yT-(me?.45:.15))/((d.top||1.05)-d.bot)),y0=Math.min(yT-(d.top||1.05)*S1+e.al,me?1.3:.9);
    /* mira hacia donde está el otro */const ot=this.jug.find((o,j)=>o&&j!==e.i&&o.ve&&o.J),g=e.g=e.g===undefined||e.t<dt*1.5?(ot?Math.sign(((ot.J.P[0]-h[0])*-dz+(ot.J.P[2]-h[2])*dx)/l)||1:1):e.g;
    /* a los que les tapaba la cara el jugador se corren un poco hacia donde miran */if(d.dx&&!e.dx){x+=ux*d.dx*g*S1;z+=uz*d.dx*g*S1}
    e.c=e.c&&e.t>dt*1.5?[e.c[0]+(x-e.c[0])*r,e.c[1]+(y0-e.c[1])*r,e.c[2]+(z-e.c[2])*r,e.c[3]+(S1-e.c[3])*r]:[x,y0,z,S1];const S=e.c[3]*(1+.02*Math.sin(e.t*1.7)+.10*(1-f));
    
    const u=e.u;u.uDi.value=1-(this.noc||0);u.uP.value=1-Math.pow(1-a,2.2);u.uF.value=f*f*(3-2*f)*lim(e.t/.12,0,1);u.uT.value+=dt;u.uD.value.x=S;u.uK.value=this.R.domElement.height*.012;u.uC.value.set(e.c[0],e.c[1]+.25*(1-f)-.60*Math.pow(1-a,3),e.c[2]);this._anima(e,e.t,e.s,g)}}
});
