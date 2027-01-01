'use strict';
/* Cada quien juega a su manera. Tres cosas hacen distinto a un jugador: cómo ginga, qué hace entre un golpe y otro, y su propia secuencia.
   La forma de jugar de cada personaje es una invención del juego; el grado y el apodo son los suyos. */
/* cada quien ginga a su manera: h alto, w ancho, d paso atrás, b rebote, t tronco, g giro, r vaivén, a brazos, m guardia, o apertura, l atraso, p pausa atrás, n manos sueltas, c cabeza, q quiebre */
const GINGAS={ang:{h:-.085,w:1.12,d:.92,b:.010,t:10,g:1.15,r:8,a:1.15,m:-.11,o:1.16,l:.07,p:.42,n:.055,c:7,q:1},pes:{h:-.014,w:1.24,d:.88,b:.003,t:3,g:.78,r:2,a:.84,m:0,o:1.06,l:.02,p:.28,n:0,c:0,q:0},vue:{h:.030,w:.95,d:1.12,b:.030,t:2,g:1.28,r:2,a:1.16,m:.02,o:1.05,l:0,p:-.35,n:.008,c:2,q:0},
 mal:{h:-.050,w:1.05,d:1.02,b:.012,t:8,g:1.25,r:7,a:1.10,m:-.06,o:1.12,l:.06,p:.30,n:.034,c:9,q:0},reg:{h:-.026,w:1.0,d:1.06,b:.006,t:5,g:1.0,r:1,a:.92,m:.050,o:.92,l:0,p:0,n:0,c:0,q:0},ale:{h:.010,w:1.02,d:.96,b:.024,t:1,g:1.10,r:4,a:1.22,m:-.02,o:1.10,l:.03,p:-.10,n:.024,c:6,q:0},
 fel:{h:-.125,w:1.16,d:1.18,b:.002,t:14,g:.95,r:3,a:.80,m:-.09,o:1.0,l:.04,p:.46,n:.010,c:2,q:0},rey:{h:.024,w:1.06,d:.92,b:.004,t:-6,g:1.06,r:2,a:1.12,m:-.04,o:1.30,l:.02,p:.34,n:.010,c:1,q:0},dan:{h:-.018,w:1.08,d:1.08,b:.014,t:4,g:1.55,r:7,a:1.42,m:-.03,o:1.14,l:.06,p:.05,n:.030,c:5,q:0},
 sal:{h:.020,w:.92,d:.96,b:.046,t:1,g:1.05,r:2,a:1.05,m:.03,o:1.0,l:0,p:-.45,n:.012,c:3,q:0},ser:{h:-.012,w:.98,d:.78,b:.002,t:3,g:.70,r:1.5,a:.70,m:-.07,o:1.0,l:.02,p:.20,n:0,c:1.5,q:0},nin:{h:-.020,w:1.10,d:.88,b:.036,t:3,g:1.30,r:5,a:1.30,m:0,o:1.20,l:.01,p:-.30,n:.030,c:9,q:0}};
/* lo que se vio en su propio video: Moica juega abajo, abre los brazos y se mete por debajo del golpe */
const PROPIA={moica:{h:-.040,w:1.10,d:1.08,b:.012,t:6,g:1.25,r:6,a:1.28,m:-.01,o:1.16,l:.05,p:.12,n:.03,c:5,q:0}},PROPIOC={moica:{ge:['moica'],sue:['moica','piso','moica']}};
/* lo que hace cada familia: at cuánto ataca, fl cuánto florea, ca cuánto encadena, co cuánto contesta; ge su gesto entre golpe y golpe; sue lo que hace cuando tiene tiempo */
const CARACTER={ang:{at:.80,fl:1.0,ca:.9,co:1.3,ge:['neg','coc'],sue:['role','giro','piso','piso'],en:['aufe','aufe']},pes:{at:1.05,fl:.55,ca:.8,co:.9,ge:['planta','vaiven'],sue:['vaiven'],en:['au']},vue:{at:.95,fl:1.8,ca:1.0,co:.8,ge:['salto','abre','vaiven'],sue:['vaiven','moica'],en:['au','semmao']},
 mal:{at:.90,fl:.8,ca:.9,co:1.5,ge:['finta','neg','moica'],sue:['role','piso','moica'],en:['macalat']},reg:{at:1.20,fl:.7,ca:1.3,co:1.0,ge:['lat','vaiven'],sue:['giro','vaiven'],en:['au','au']},ale:{at:.95,fl:1.3,ca:1.0,co:.9,ge:['abre','lat','vaiven'],sue:['giro','vaiven'],en:['au','au']},
 fel:{at:.88,fl:.8,ca:1.4,co:1.4,ge:['neg','finta','moica'],sue:['role','piso'],en:['macalat','au']},rey:{at:1.0,fl:.9,ca:1.15,co:1.1,ge:['abre','vaiven'],sue:['giro','vaiven'],en:['au','semmao']},dan:{at:1.0,fl:1.35,ca:1.45,co:.8,ge:['lat','abre','vaiven'],sue:['giro','role','vaiven'],en:['bandeira']},
 sal:{at:1.1,fl:1.45,ca:1.1,co:.8,ge:['salto'],sue:['vaiven'],en:['semmao','au']},ser:{at:.74,fl:.7,ca:.8,co:1.5,ge:['mira','coc'],sue:['role','vaiven'],en:['au']},nin:{at:1.15,fl:1.2,ca:.9,co:.9,ge:['coc','salto'],sue:['role','moica'],en:['au','au']}};
/* con qué prefiere entrar cada familia */
const GUSTA={ang:['compasso','rasteira','costas','tesoura'],pes:['martelo','bencao','chapa','rodado'],vue:['armada','rodado','solta','arco'],mal:['rasteira','compasso','gancho','tesoura'],reg:['martelo','queixada','armada','bencao'],ale:['frente','queixada','bencao','armada'],fel:['rasteira','compasso','gancho','queixada'],rey:['armada','martelo','compasso','arco'],dan:['queixada','armada','compasso','solta'],sal:['martelo','armada','rodado','arco'],ser:['bencao','chapa','gancho','frente'],nin:['frente','bencao','queixada']},
 GUSTAF={ang:['aufe','role','troca','banan','relogio'],pes:['macaco','au','sdobrado','raiz'],vue:['mortal','parafuso','dupla','lua','pirueta'],mal:['role','macalat','piao','raiz','sdobrado'],reg:['au','macaco','mortal','batido','dupla'],ale:['au','semmao','macaco','aucostas','mariposa'],fel:['macalat','raiz','macaco','sdobrado','role'],rey:['raiz','mortal','bandeira','macaco'],dan:['mariposa','bandeira','aucostas','semmao','raiz'],sal:['mortal','semmao','batido','macaco','seca'],ser:['au','role','rins','banan','macaco'],nin:['role','au','macaco','batido']};
const COMO={ang:['Juega abajo y sin apuro, con el engaño listo','Joga embaixo e sem pressa, com o engano pronto'],pes:['Firme en el suelo, golpes con peso','Firme no chão, golpes com peso'],vue:['Alto y en el aire','Alto e no ar'],mal:['Engaña con el cuerpo y entra cuando te confías','Engana com o corpo e entra quando você se descuida'],reg:['Guardia arriba y golpes marcados','Guarda alta e golpes marcados'],ale:['Brazos sueltos y buen humor','Braços soltos e bom humor'],
 fel:['Agazapado: acecha y salta','Agachado: espreita e salta'],rey:['Pecho arriba y pasos seguros','Peito erguido e passos firmes'],dan:['Gira y encadena, casi no se detiene','Gira e encadeia, quase não para'],sal:['Liviano: rebota y sale volando','Leve: quica e sai voando'],ser:['Se mueve poco y todo le cae justo','Mexe pouco e tudo cai no ponto'],nin:['Chico, rápido y difícil de pillar','Pequeno, rápido e difícil de pegar']};
/* la secuencia de cada uno, tres movimientos seguidos */
const SECU={jair:'compasso,rasteira,helico',levi:'compasso,rasteira,troca',juarez:'queixada,gancho,solta',dadinho:'chapa,gancho,au',frademola:'frente,compasso,sdobrado',mironga:'rasteira,armada,piao',formiga:'gancho,rasteira,raiz',moica:'bencao,compasso,mariposa',xevy:'armada,rodado,parafuso',ariel:'queixada,armada,dupla',binho:'gancho,au,macaco',remo:'bencao,tesoura,role',seba:'bencao,costas,troca',malandro:'gancho,bencao,rasteira',casca:'martelo,bencao,macaco',
 evelyn:'frente,queixada,semmao',coke:'frente,compasso,costas',tartaruga:'martelo,rasteira,moinho',repique:'martelo,queixada,armada',benya:'chapa,martelo,tesoura',anjo:'armada,gancho,mortal',israel:'compasso,bencao,banan',monark:'martelo,armada,arco',acaraje:'bencao,frente,batido',cesar:'frente,armada,queixada',fierro:'martelo,gancho,chapa',robert:'rodado,compasso,lua',scorpiao:'rasteira,compasso,gancho',estrela:'queixada,armada,semmao',hammer:'bencao,rodado,martelo',dragao:'queixada,solta,pirueta',onca:'rasteira,gancho,macaco',
 cicatriz:'bencao,queixada,rodado',cona:'chapa,compasso,relogio',robinho:'frente,gancho,seca',vale:'queixada,compasso,armada',baguira:'rasteira,compasso,macalat',maiguel:'bencao,armada,gancho',gunga:'frente,martelo,solta',rasta:'compasso,role,piaocab',muzimba:'chapa,armada,compasso',tamiris:'armada,frente,queixada',jucy:'queixada,au,aucostas',jesus:'martelo,bencao,frente',rosinha:'queixada,frente,mariposa',cabelinho:'frente,au,macaco',pompinha:'frente,role,aufe',mohicano:'martelo,frente,armada',pigmeo:'frente,bencao,role',bailarina:'queixada,armada,bandeira',zegrande:'bencao,chapa,costas',joaozinho:'gancho,rasteira,rins',alegria:'queixada,frente,batido',nega:'armada,queixada,raiz',mosquito:'armada,martelo,parafuso',gato:'armada,rasteira,sdobrado',boris:'compasso,martelo,dupla',talo:'bencao,martelo,mortal',
 bimba:'martelo,queixada,bencao',pastinha:'compasso,rasteira,tesoura',ananias:'compasso,gancho,rasteira',besouro:'rasteira,armada,pirueta',mariafelipa:'frente,compasso,solta',manduca:'rodado,gancho,chapa',
 p0:'queixada,frente,macaco',p1:'bencao,queixada,au',p2:'frente,bencao,rodado',p3:'armada,frente,semmao',p4:'queixada,rasteira,role',p5:'martelo,bencao,compasso'};
for(const k in SECU)SECU[k]=SECU[k].split(',');
const familia=k=>{const g=quienEs(k);return g&&GINGAS[g.z]?g.z:'reg'},caracter=k=>PROPIOC[k]?Object.assign({},CARACTER[familia(k)],PROPIOC[k]):CARACTER[familia(k)],secuDe=k=>SECU[k]||SECU.p0,comoJuega=k=>tl(COMO[familia(k)]);
/* en Angola también cada uno lleva lo suyo: los diez botones cambian según quién juega */
const RINA=['rins','banan','troca','relogio','aucostas','piaocab'],ANGT=new Set([...GA,'aufe','role',...RINA]),FAJ={levi:['troca','banan'],seba:['troca','relogio'],coke:['rins','aucostas'],israel:['banan','piaocab'],pastinha:['rins','relogio']};
const huella=k=>{let x=7;for(const ch of k||'')x=(x*31+ch.charCodeAt(0))%9973;return x};
const faDe=k=>{if(FAJ[k])return['aufe','role',...FAJ[k]];const x=huella(k),a=x%3,b=3+(x>>3)%3;return['aufe','role',RINA[a],RINA[b]]};

const gEst={};let GMed=null;
function estiloDe(k){if(gEst[k])return gEst[k];const B=PROPIA[k]||GINGAS[familia(k)];let x=huella(k);const R=()=>(x=(x*4931+13)%9973,x/9973*2-1);const j={h:.018,w:.06,d:.07,b:.006,t:2.5,g:.12,r:1.6,a:.10,m:.025,o:.05,l:.012,p:.12,n:.008,c:2,q:0},o={};for(const q in B)o[q]=B[q]+j[q]*R();o.l=Math.max(0,o.l);o.b=Math.max(0,o.b);const G_=caracter(k).ge;o.ge=G_[Math.floor((R()+1)/2*G_.length)%G_.length];o.gT=6.5+2.5*R();o.gO=(R()+1)*5;return gEst[k]=o}
/* los gestos: cada tanto baja, amaga, abre los brazos o salta en el lugar. No detienen el juego: son parte de la ginga */
const deVideo=(n,p,z,i)=>{const q=CL[n].en(z);return mezcla(p,i?espejo(q):q,sua(0,.14,z)*(1-sua(.84,1,z)))};
const GES={neg:(S,p,w,z,i)=>mezcla(p,i?MO.poses.negI:MO.poses.neg,w*.60),coc:(S,p,w,z,i)=>mezcla(p,i?MO.poses.cocI:MO.poses.coc,w*.58),lat:(S,p,w,z,i)=>mezcla(p,i?MO.poses.latD:MO.poses.lat,w*.62),
 finta:(S,p,w,z,i)=>{const q=CL.frente.en(.33*Math.sin(Math.PI*Math.min(z*1.1,1)));return mezcla(p,i?espejo(q):q,w*.92)},
 abre:(S,p,w)=>{p[12]+=.30*w;p[13]+=.13*w;p[14]-=.12*w;p[15]-=.30*w;p[16]+=.13*w;p[17]-=.12*w;p[7]-=9*w;p[10]-=5*w;return p},
 salto:(S,p,w,z)=>{const h=Math.abs(Math.sin(2*Math.PI*z))*.115;p[1]+=h;p[25]+=h;p[28]+=h;p[13]+=h*.6;p[16]+=h*.6;return p},
 planta:(S,p,w)=>{p[1]-=.075*w;p[24]+=.07*w;p[27]-=.07*w;p[13]-=.10*w;p[16]-=.10*w;p[4]+=5*w;return p},
 /* estos dos salen de videos de verdad: una esquiva baja y un vaivén */
 moica:(S,p,w,z,i)=>deVideo('moica',p,z,i),vaiven:(S,p,w,z,i)=>deVideo('vaiven',p,z,i),
 mira:(S,p,w,z)=>{p[13]-=.24*w;p[16]-=.24*w;p[12]+=.10*w;p[15]-=.10*w;p[9]+=30*w*Math.sin(2*Math.PI*z);p[1]+=.015*w;return p}},LARGO={moica:1.35,vaiven:1.85,neg:1.7,coc:1.5,lat:1.25,finta:1.0,abre:1.8,salto:.95,planta:1.3,mira:1.9};
function gingaDe(k,c,fase){if(!GMed){GMed=new Array(40).fill(0);for(let i=0;i<32;i++)CL.ginga.en(i/32).forEach((v,j)=>GMed[j]+=v/32)}
  const S=estiloDe(k),PI=Math.PI,u=(((c+fase)/2)%1+1)%1,w=x=>{x=(x%1+1)%1;return(x+S.p*Math.sin(4*PI*x)/(4*PI)+1)%1},p=CL.ginga.en(w(u)).slice(),q=S.l>.004?CL.ginga.en(w(u-S.l)):p,G_=GMed,s1=Math.sin(2*PI*u),s2=Math.sin(4*PI*u),c2=Math.cos(4*PI*u);
  for(let i=12;i<24;i++)p[i]=q[i];for(const i of[12,13,14,15,16,17])p[i]=G_[i]+(p[i]-G_[i])*S.a;p[12]*=S.o;p[15]*=S.o;p[13]+=S.m+S.n*c2;p[16]+=S.m-S.n*c2;p[12]+=S.n*s2;p[15]+=S.n*s2;
  for(const i of[24,27])p[i]*=S.w;for(const i of[26,29])p[i]=.05+(p[i]-.05)*S.d;p[2]=G_[2]+(p[2]-G_[2])*S.d;p[1]+=S.h+S.b*Math.sin(8*PI*u);
  const y3=(p[3]-G_[3])*(S.g-1),y6=(p[6]-G_[6])*(S.g-1);p[3]+=y3;p[6]+=y6;p[9]-=(y3+y6)*.9;p[4]+=S.t*.45;p[7]+=S.t*.55;p[10]-=S.t*.85;p[5]+=S.r*s1*.5;p[8]+=S.r*s1*.6;p[11]-=S.r*s1*.7;p[11]+=S.c*Math.sin(2*PI*u+.9)*.7;
  if(S.q>.5){/* el quiebre del angolero: cada tanto baja, mira y sigue */const z=(((c+fase)/8)%1+1)%1,d=z>.76&&z<.98?Math.pow(Math.sin(PI*(z-.76)/.22),2):0;if(d){p[1]-=.11*d;p[4]+=9*d;p[5]+=9*d*Math.sign(s1||1);p[13]-=.10*d;p[16]+=.06*d;p[11]-=12*d}}
  if(S.ge&&c>3){const x=(c+S.gO)/S.gT,n=Math.floor(x),z=(x-n)*S.gT/LARGO[S.ge];if(z<1)return GES[S.ge](S,p,Math.pow(Math.sin(PI*z),2),z,n&1)}
  return p}

/* ================= con qué pierna sale: la que la ginga dejó atrás, para que el golpe nazca del balanceo */
const NACE={queixada:0,gancho:0,tesoura:0,armada:.78,compasso:.78,solta:.78,chapa:.78,costas:.78};
const faseG=(q,c)=>(((c+q.fase)/2)%1+1)%1;
function piernaDe(q,g,c){if(q.act&&q.act.t!=='pose')return J.ladoG?0:1;const n=NACE[g]===undefined?.15:NACE[g],u=((faseG(q,c)-n)%1+1.5)%1-.5;return Math.abs(u)<=.25?0:1}
/* si la pierna ya está atrás, el golpe parte desde ahí y no repite el paso */
function arranque(q,a,c){if(q.act||NACE[a.g]!==undefined||a.g==='rasteira')return 0;const h=(faseG(q,c)+(a.esp?.5:0))%1;return .16*sua(.02,.20,h)*(1-sua(.42,.52,h))}

/* ================= de un movimiento a otro sin frenar
   La diferencia entre lo que el cuerpo venía haciendo y lo que sigue se apaga en un instante, conservando la velocidad que traía. */
function apaga(x,v,T){if(Math.abs(x)<1e-5&&Math.abs(v)<1e-4)return null;const s=x<0?-1:1;x*=s;v*=s;if(v<0)T=Math.max(Math.min(T,-5*x/v),.03);const a=v<0?Math.max(0,(-8*v*T-20*x)/(T*T)):0,T2=T*T,T3=T2*T;return[-s*(a*T2+6*v*T+12*x)/(2*T3*T2),s*(3*a*T2+16*v*T+30*x)/(2*T2*T2),-s*(3*a*T2+12*v*T+20*x)/(2*T3),s*a/2,s*v,s*x,T]}
const queda=(o,t)=>!o||t>=o[6]?0:((((o[0]*t+o[1])*t+o[2])*t+o[3])*t+o[4])*t+o[5];
const TOPEV=new Array(40).fill(4);for(let i=3;i<12;i++)TOPEV[i]=700;for(let i=36;i<40;i++)TOPEV[i]=700;for(const i of[18,19,20,21,22,23,30,31,32,33,34,35])TOPEV[i]=9;
