'use strict';
/* Cuerpos realistas: malla humana con 35 huesos, ropa con pliegues, piel, ojos y pelo por capas.
   La base anatómica es la de MakeHuman (CC0); la ropa, la piel y el pelo son propios. */
const NHR=36;
const GLSL_HR=`
attribute vec4 aB,aW,aN,aC;attribute vec2 aU;attribute vec3 aM1,aM2,aM3;uniform vec4 B[${NHR*3}];uniform vec3 uG;uniform float uBo;
vec3 gT;
vec3 mueve(vec3 p,out vec3 n){int a=int(aB.x+.5)*3,b=int(aB.y+.5)*3,c=int(aB.z+.5)*3,d=int(aB.w+.5)*3;
 vec4 r0=B[a]*aW.x+B[b]*aW.y+B[c]*aW.z+B[d]*aW.w,r1=B[a+1]*aW.x+B[b+1]*aW.y+B[c+1]*aW.z+B[d+1]*aW.w,r2=B[a+2]*aW.x+B[b+2]*aW.y+B[c+2]*aW.z+B[d+2]*aW.w;
 gT=vec3(dot(r0.xyz,aM1),dot(r1.xyz,aM1),dot(r2.xyz,aM1));vec4 q=vec4(p*2.+GESTO,1.);n=vec3(dot(r0.xyz,aN.xyz),dot(r1.xyz,aN.xyz),dot(r2.xyz,aN.xyz));return vec3(dot(r0,q),dot(r1,q),dot(r2,q));}
`;
/* aM1: arriba de la nariz es el parpadeo; abajo, la boca que se abre recién con la sonrisa grande */
const GESTO_=`(aM1*(p.y*2.<uBo?max(0.,uG.y*1.45-.45):uG.x)+aM2*uG.y+aM3*uG.z)*.025`;
const GLSL_LUGAR=`uniform vec3 uSH[9];
/* la luz que llega de todo el lugar, medida en el centro de la roda */
vec3 lugar(vec3 n){return max(uSH[0]*.282095+uSH[1]*.488603*n.y+uSH[2]*.488603*n.z+uSH[3]*.488603*n.x+uSH[4]*1.092548*n.x*n.y+uSH[5]*1.092548*n.y*n.z+uSH[6]*.315392*(3.*n.z*n.z-1.)+uSH[7]*1.092548*n.x*n.z+uSH[8]*.546274*(n.x*n.x-n.y*n.y),0.);}
`;
/* luz de los cuerpos: sol con sombra, la luz de todo el lugar, contraluz y brillo */
const GLSL_CUERPO=`
varying vec3 vN,vW,vR,vP;varying vec4 vC;varying vec2 vU;varying float vE;uniform float uLuz;uniform vec3 uAura,uContra,uFrente,uGf;
vec3 bajada(vec3 c,vec3 e){float t=length(e);c=tono(c);return mix(c,uFog,uFogK*(1.-exp(-max(t-uFog0,0.)/uFog1)));}
/* cerca del borde entre luz y sombra manda la forma, no el mapa: así no quedan parches */
float somb(vec3 N){float n=dot(N,uL),k=smoothstep(-.02,.26,n);return k>0.?mix(.48,sombra(vW+N*.018,1.6),k):.48;}
${GLSL_LUGAR}vec3 ambiente(vec3 N){float f=dot(N,normalize(cameraPosition+vec3(0.,.9,0.)-vW));return lugar(N)+uFrente*clamp(f*.75+.25,0.,1.);}
vec3 bordes(vec3 N,vec3 rd,float sh,float ao,float k){float nv=max(dot(N,-rd),0.),fr=1.-nv;float f3=fr*fr*fr*fr,bk=clamp(.60+.65*dot(rd,uL),0.,1.),sd=clamp(dot(N,uL)*.6+.55,0.,1.);
 vec3 r=uRim*f3*bk*sd*(.35+.65*sh)*ao*k;vec3 cl=normalize(vec3(-uL.x,.35,-uL.z));r+=uContra*pow(fr,2.6)*clamp(dot(N,cl)*.9+.25,0.,1.)*ao;r+=vec3(1.,.72,.30)*uLuz*(.10+f3*.9)+uAura*(.012+fr*fr*fr*.85);return r;}
/* marco del mapa de pliegues sin guardar tangentes */
vec3 relieve(vec3 N,vec2 uv,vec2 m){vec3 p1=dFdx(vW),p2=dFdy(vW);vec2 u1=dFdx(uv),u2=dFdy(uv);vec3 a=cross(p2,N),b=cross(N,p1),T=a*u1.x+b*u2.x,Q=a*u1.y+b*u2.y;float k=inversesqrt(max(max(dot(T,T),dot(Q,Q)),1e-20));return normalize((T*m.x+Q*m.y)*k*sign(dot(cross(p1,p2),N)+1e-20)+N*sqrt(max(1.-dot(m,m),.05)));}
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float hash3(vec3 p){p=fract(p*.3183099+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
`;
/* cuánto se marcan los brazos de cada uno: sale de la contextura con que se armó su cuerpo */
const BRAZO={jair:.73,juarez:.64,levi:.5,dadinho:.46,frademola:.73,formiga:.9,moica:1.15,xevy:.95,binho:.9,remo:1.02,casca:.85,evelyn:.3,repique:.95,monark:1.15,fierro:.95,cesar:.25,hammer:.6,onca:1,cicatriz:.6,vale:.3,baguira:.9,gunga:.95,rasta:.6,tamiris:.35,jucy:.3,robert:.8,rosinha:.3,cabelinho:.12,pompinha:.25,bailarina:.3,gato:.45,estrela:.22,scorpiao:.85,pigmeo:0,zegrande:1.05,joaozinho:.4,alegria:.25,nega:.3,mosquito:.4,p1:.3,p2:.85,p3:.3,talo:.1},brazoDe=(k,d)=>d&&d.kid?0:BRAZO[k]??(d&&d.sex==='f'?.3:.65);
const F_PIEL=`
uniform vec4 uTatu;uniform float uTaE;uniform float uDes;uniform vec3 uCue;
/* relieve de los músculos (m), sobre un cuerpo de escala 1: pecho, abdomen, costados y espalda */
float tra(vec2 p,vec2 a,vec2 b){vec2 d=b-a,q=p-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
float surco(float d,float w){return exp(-d*d/(w*w));}
float musc(vec3 p){float x=abs(p.x),y=p.y,h=0.;
 if(p.z>.0){float pe=1.268-.030*smoothstep(.0,.075,x)+.052*smoothstep(.070,.150,x);h-=.0060*surco(y-pe,.0110)*smoothstep(.170,.135,x)*smoothstep(.0,.020,x+.012);h+=.0040*surco(y-pe-.040,.038)*surco(x-.080,.060);h-=.0045*surco(x,.0075)*smoothstep(1.02,1.05,y)*smoothstep(1.43,1.36,y);
  float ab=smoothstep(1.250,1.225,y)*smoothstep(1.00,1.03,y);h-=.0042*surco(x-.072-.012*smoothstep(1.05,1.20,y),.0100)*ab;for(int i=0;i<3;i++){float yy=1.092+.050*float(i);h-=.0040*surco(y-yy-.006*x/.07,.0062)*smoothstep(.080,.062,x)*smoothstep(.004,.014,x)*ab;}
  for(int i=0;i<4;i++){float u=y-(1.225-.034*float(i))-.42*(x-.125);h-=.0030*surco(u,.0070)*smoothstep(.095,.112,x)*smoothstep(.160,.140,x);}h-=.0036*surco(y-1.030-1.05*(x-.060),.0100)*smoothstep(.050,.070,x)*smoothstep(.150,.120,x);}
 else{h-=.0060*surco(x,.0110)*smoothstep(1.02,1.06,y)*smoothstep(1.47,1.40,y);h+=.0045*surco(x-.040,.022)*smoothstep(1.03,1.08,y)*smoothstep(1.30,1.20,y);float es=1.285+.55*(x-.060);h-=.0045*surco(y-es,.0120)*smoothstep(.045,.070,x)*smoothstep(.165,.140,x);h-=.0038*surco(x-.066-.10*(1.40-y),.0120)*smoothstep(1.27,1.31,y)*smoothstep(1.45,1.40,y);h-=.0032*surco(y-1.115-.95*(x-.050),.0140)*smoothstep(.055,.080,x)*smoothstep(.170,.140,x);}
 return h;}
uniform vec3 uHL[3],uHR[3];uniform float uBra;
/* brazos marcados. a: 0 por dentro, 1.57 adelante, 3.14 por fuera, -1.57 atrás; t: de hombro a codo y de codo a muñeca */
float wa(float a){return mod(a+3.14159,6.28318)-3.14159;}
float gau(float x,float y){return exp(-x*x-y*y);}
float musb(float t,float a){float l=wa(a-3.14159),L=abs(l),h=0.,w=1.50*pow(max(1.-t/.50,0.),.62);
 h+=.0046*smoothstep(w+.12,w-.40,L)*smoothstep(.54,.40,t)*smoothstep(-.1,.15,t);h-=.0034*surco(L-w-.06,.18)*smoothstep(.56,.46,t)*smoothstep(.0,.10,t);h-=.0008*(surco(l+.42*(1.-t/.5),.12)+surco(l-.46*(1.-t/.5),.12))*smoothstep(.40,.25,t)*smoothstep(.02,.12,t);
 float b=wa(a-1.55);h+=.0062*gau((t-.62)/.21,b/.66);h-=.0036*surco(b-.96+.22*smoothstep(.6,.95,t),.17)*smoothstep(.36,.52,t)*smoothstep(1.,.84,t);h-=.0032*surco(b+.90-.20*smoothstep(.6,.95,t),.18)*smoothstep(.22,.44,t)*smoothstep(1.,.84,t);
 float r=wa(a+1.50);h+=.0050*gau((t-.42)/.19,(r+.72)/.45)+.0048*gau((t-.46)/.22,(r-.62)/.45);h-=.0026*surco(abs(r)-.06-.55*smoothstep(.46,.74,t),.15)*smoothstep(.34,.52,t)*smoothstep(.99,.84,t);h+=.0030*gau((t-1.)/.065,r/.32);
 h+=.0009*max(uBra-.6,0.)*surco(b-.52-.13*sin(t*10.),.060)*smoothstep(.40,.55,t)*smoothstep(1.04,.92,t);return h;}
float musf(float t,float a){float h=.0046*gau((t-.12)/.20,wa(a-2.25)/.48)+.0038*gau((t-.28)/.22,wa(a-.30)/.62)+.0036*gau((t-.28)/.22,wa(a+2.35)/.58);
 h-=.0024*surco(wa(a-1.45-.30*t),.20)*smoothstep(-.02,.12,t)*smoothstep(.80,.5,t);h-=.0018*surco(wa(a-2.92+.10*t),.16)*smoothstep(.02,.16,t)*smoothstep(.72,.45,t);h-=.0011*surco(wa(a+2.35),.13)*smoothstep(.12,.26,t)*smoothstep(.80,.55,t);h-=.0020*surco(wa(a+1.32),.17)*smoothstep(.05,.18,t)*smoothstep(.92,.7,t);
 h+=.0010*(surco(wa(a-1.02),.085)+surco(wa(a-1.38),.075))*smoothstep(.68,.82,t)*smoothstep(1.02,.94,t);h+=.0010*max(uBra-.6,0.)*surco(wa(a-1.95-.42*sin(t*5.2)),.065)*smoothstep(.05,.18,t)*smoothstep(.86,.70,t);return h;}
void main(){vec3 N=normalize(vN),e=vW-cameraPosition,rd=normalize(e);if(dot(N,rd)>.2)N=normalize(N-rd*dot(N,rd));float ao=vC.a;
#ifdef CARA
 vec3 t=texture2D(tCara,vU).rgb,al=t*t;float l=dot(t,vec3(.33));vec2 g=vec2(dFdx(l),dFdy(l));vec3 p1=dFdx(vW),p2=dFdy(vW);float dt=dot(p1,cross(p2,N));vec3 gr=sign(dt)*(g.x*cross(p2,N)+g.y*cross(N,p1));N=normalize(abs(dt)*N-gr*.0006);
#else
 vec3 al=vC.rgb*vC.rgb;if(vU.x>.6){/* dientes: s va a lo largo del arco y h desde el filo, en milímetros */float s=abs(vU.x-2.)*50.,h=abs(vU.y)*20.;al*=mix(.07,1.,smoothstep(.10,.60,max(uGf.y*1.45-.45,uGf.z*.8)*1.7));/* con la boca cerrada no asoman */vec3 k=vU.y>0.?vec3(8.6,15.2,22.8):vec3(5.4,11.3,18.);float d=min(min(s,abs(s-k.x)),min(min(abs(s-k.y),abs(s-k.z)),abs(s-k.z-7.5))),w=.22+.55*smoothstep(1.8,0.,h);al*=1.-.55*exp(-d*d/(w*w));al*=mix(.80,1.,smoothstep(26.,9.,s));al=mix(al,vec3(.36,.10,.09),smoothstep(9.2,10.4,h+1.2*exp(-d*d*.8)));}{vec3 z=vP*150.,i=floor(z),u=fract(z);u=u*u*(3.-2.*u);float n=mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),u.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),u.x),u.y),mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),u.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),u.x),u.y),u.z)-.5;al*=1.+n*vec3(.10,.15,.15);}
 /* tatuajes: tinta oscura entre dos alturas de cada brazo (0 hombro, 1 codo, 2 muñeca) */
 vec2 tz=vP.x>0.?uTatu.xy:uTatu.zw;if(tz.y>0.&&abs(vP.x)>(uTaE>1.5?.085:.15)&&vP.y>.7){vec3 h0=vP.x>0.?uHL[0]:uHR[0],h1=vP.x>0.?uHL[1]:uHR[1],h2=vP.x>0.?uHL[2]:uHR[2],a=h1-h0,b=h2-h1;float t=dot(vP-h0,a)/dot(a,a),t2=dot(vP-h1,b)/dot(b,b);t=t2>0.&&t>.85?1.+t2:min(t,1.);
  vec3 e_=normalize(t>1.?b:a),r_=vP-(t>1.?h1:h0);r_-=e_*dot(r_,e_);float an=atan(r_.z,dot(r_,cross(e_,vec3(0.,0.,1.))));vec2 q=vec2(t*9.5,an*2.2);float n=sin(q.x+1.3*sin(q.y*1.1))+sin(q.y*1.9+1.9*sin(q.x*.8))+sin((q.x-q.y)*1.4),f=smoothstep(.06,.24,abs(fract(n*.62)-.5)),m=smoothstep(.35,.75,.5+.5*sin(q.x*.9+q.y*1.7));float bo=smoothstep(tz.x-.03,tz.x+.03,t+.03*n)*smoothstep(tz.y+.03,tz.y-.03,t+.03*n);if(uTaE<.5)al=mix(al,al*.24+vec3(.010,.015,.020),bo*mix(f*.80,.55,m*.6));
  else if(uTaE>1.5){/* brazo entero: nubes en espiral sobre fondo de viento, y trazos de pincel en el antebrazo */
   float ds=distance(vP,h0),ra=length(r_),bra=max(smoothstep(.098,.080,ra),step(1.,t)),to=1.-bra;vec2 z=mix(vec2(t*4.1,an*1.02),(vP.xy-h0.xy)*vec2(sign(vP.x)*13.,13.)+9.,step(.5,to));float li=0.,fo=1.,de=0.;
   for(int e=0;e<2;e++){float es_=e==0?.85:1.75;vec2 y=z*es_+float(e)*5.3;for(int k=0;k<9;k++){vec2 g=vec2(float(k-3*(k/3))-1.,float(k/3)-1.),c=floor(y)+g;float h_=hash(c+float(e)*17.+1.7);if(h_<(e==0?.30:.42))continue;vec2 o=c+.5+.40*vec2(hash(c+3.1)*2.-1.,hash(c+7.7)*2.-1.),d=y-o;float r=length(d),R=.36+.26*h_,w=min(fwidth(r),.030)+.012;if(r<R&&(e==0||de<.5)){float sg=hash(c+4.)>.5?1.:-1.,es=r/R*(1.6+1.6*h_)+atan(d.y,d.x)/6.283*sg;li=smoothstep(.13+w*2.2,.05,abs(fract(es)-.5))*smoothstep(0.,.10,r)*smoothstep(R,R*.86,r)*.85;li=max(li,smoothstep(w*2.4,w*.4,abs(r-R+w*1.4)));fo=.18+.55*smoothstep(.1,1.,r/R)*(.5+.5*sin(atan(d.y,d.x)+h_*6.));de=1.;}}}
   if(de<.5){li=smoothstep(.62,.80,.5+.5*sin(z.x*7.+2.6*sin(z.y*1.6+z.x*.7)))*.55;fo=.92;}
   {vec2 q=vec2(t*4.2,an*.98+.4),c=floor(q),f=fract(q);float hh=hash(c+11.);if(hh>.55&&t>1.02&&t<1.84){f=vec2(f.y,1.-f.x);f=(f-.5)*1.25+.5;float w=min(fwidth(f.x)+fwidth(f.y),.06)*.6,k=hash(c+2.),g=9.;
    /* 大, 天 o 木: caracteres comunes, a trazos */g=min(g,tra(f,vec2(.14,.66),vec2(.86,.69)));g=min(g,tra(f,vec2(.50,k<.33?.90:.98),vec2(.50,k>.66?.02:.60)));g=min(g,tra(f,vec2(.49,.62),vec2(.12,.08))+.012);g=min(g,tra(f,vec2(.51,.62),vec2(.90,.08))+.004);if(k<.66&&k>.33)g=min(g,tra(f,vec2(.22,.93),vec2(.78,.95)));li=smoothstep(.058+w,.036,g);fo=.06;}}
   float bo=smoothstep(.086,.150,abs(vP.x)+.014*sin(vP.y*62.+vP.z*40.))*smoothstep(tz.y+.02,tz.y-.03,t+.02*sin(an*5.))*max(bra,smoothstep(.190,.150,ds+.016*sin(vP.y*60.+vP.x*35.)));al=mix(al,al*vec3(.40,.42,.45),bo*fo*.80);al=mix(al,al*.12+vec3(.008,.011,.015),bo*li*.88);}
  else{/* llamas rojas, naranjas y amarillas con trazos negros */vec2 z=vec2(t*6.2,an*1.25);z+=.55*vec2(sin(z.y*2.3+.7),sin(z.x*1.9));float a1=sin(z.x*2.1+2.3*sin(z.y*1.5+.6*z.x)),b1=sin(z.y*2.6-1.7*sin(z.x*1.4)),ne=smoothstep(.50,.72,sin(z.x*1.6-z.y*2.2+1.5*sin(z.y*2.6+z.x)))*smoothstep(-.7,.1,b1);vec3 fu=mix(vec3(.42,.030,.018),vec3(.80,.20,.020),smoothstep(-.55,.35,a1));fu=mix(fu,vec3(.88,.52,.060),smoothstep(.30,.85,a1*.7+b1*.45));fu=mix(fu,vec3(.030,.034,.040),ne*.92);float be=smoothstep(tz.x-.05,tz.x+.05,t+.05*a1)*smoothstep(tz.y+.05,tz.y-.09,t+.07*b1+.03*a1)*smoothstep(2.75,2.2,abs(an));al=mix(al,fu*(.62+.6*dot(al,vec3(.33))),be*mix(.80,.90,ne));}}
  if(uTaE>1.5){vec2 cu=vec2(atan(vP.x,vP.z-uCue.y),(vP.y-uCue.x)/uCue.z);if(abs(cu.y)<1.25&&abs(vP.x)<.085){vec2 q=vec2(cu.x*5.4+20.,cu.y*.5+.5);float c=floor(q.x),h=hash(vec2(c,3.)),h2=hash(vec2(c,9.)),g=9.;vec2 f=vec2(fract(q.x),q.y);
   g=min(g,tra(f,vec2(.24,.10),vec2(.24+.05*h,.92)));g=min(g,h<.6?tra(f,vec2(.70,.08),vec2(.70,h2<.4?.62:.94)):9.);g=min(g,h2<.55?tra(f,vec2(.24,h2<.25?.90:.12),vec2(.72,h2<.25?.62:.30)):tra(f,vec2(.26,.50),vec2(.74,.66)));g=min(g,h>.45?tra(f,vec2(.12,.06),vec2(.44,.02)):tra(f,vec2(.52,.98),vec2(.86,.90)));g=min(g,h>.7?tra(f,vec2(.30,.16),vec2(.86,.06)):9.);
   float w=min(fwidth(f.y)+.5*min(fwidth(q.x),.3),.10);al=mix(al,al*.20+vec3(.010,.014,.018),smoothstep(.085+w,.045,g)*.80*smoothstep(1.9,1.35,abs(cu.x)));}}
#endif
 #ifndef CARA
 if(uBra>.02&&abs(vP.x)>.13&&vP.y>.62&&vU.x<.6){float sg=vP.x>0.?1.:-1.;vec3 h0=vP.x>0.?uHL[0]:uHR[0],h1=vP.x>0.?uHL[1]:uHR[1],h2=vP.x>0.?uHL[2]:uHR[2],a=h1-h0,b=h2-h1,q0=vP-h0,q1=vP-h1;float t=dot(q0,a)/dot(a,a),t2=dot(q1,b)/dot(b,b);vec3 ea=normalize(a),eb=normalize(b),r0=q0-ea*dot(q0,ea),r1=q1-eb*dot(q1,eb);
  float w=smoothstep(-.10,.10,t2),k_=uBra*smoothstep(-.12,.06,t)*smoothstep(1.06,.96,t2),mu=0.;vec3 g=vec3(0.),z=vec3(0.,0.,1.);
  /* la pendiente se saca sobre el cuerpo en reposo y viaja con la piel: así el relieve queda liso */
  if(w<.999){vec3 c=cross(ea,z)*sg;float an=atan(r0.z,dot(r0,c)),m0=musb(t,an),r=max(length(r0),.012);g+=(1.-w)*(ea*(musb(t+.012,an)-m0)/(.012*length(a))+normalize(cross(ea,r0))*-sg*(musb(t,an+.03)-m0)/(.03*r));mu+=(1.-w)*m0;}
  if(w>.001){vec3 c=cross(eb,z)*sg;float an=atan(r1.z,dot(r1,c)),m0=musf(t2,an),r=max(length(r1),.012);g+=w*(eb*(musf(t2+.012,an)-m0)/(.012*length(b))+normalize(cross(eb,r1))*-sg*(musf(t2,an+.03)-m0)/(.03*r));mu+=w*m0;}
  g*=k_;mu*=k_;vec3 px=dFdx(vW),py=dFdy(vW),k1=cross(py,N),k2=cross(N,px);float dt=dot(px,k1);N=normalize(abs(dt)*N-sign(dt)*(dot(g,dFdx(vP))*k1+dot(g,dFdy(vP))*k2));ao*=clamp(1.+mu*52.,.60,1.08);}
 if(uDes>.5&&vP.y>.95&&abs(vP.x)<.24){float mu=musc(vP/uDes);vec3 px=dFdx(vW),py=dFdy(vW),r1=cross(py,N),r2=cross(N,px);float dt=dot(px,r1);N=normalize(abs(dt)*N-sign(dt)*(dFdx(mu)*r1+dFdy(mu)*r2));ao*=clamp(1.+mu*42.,.62,1.08);}
 #endif
 float nl=dot(N,uL),sh=somb(normalize(vN));float lu=dot(al,vec3(.3,.59,.11)),osc=smoothstep(.34,.06,lu);
 vec3 w=vec3(.66,.34,.22);vec3 d=clamp((nl+w)/(1.+w),0.,1.);d*=d*(1.4-.4*d);vec3 s3=mix(vec3(pow(sh,.62),sh,pow(sh,1.12)),vec3(sh),osc*.6);
 vec3 c=al*(uSun*d*s3*1.06+ambiente(N)*mix(vec3(1.),vec3(1.08,.94,.90),1.-ao)*ao);
 float cuero=0.;
#ifdef CARA
 cuero=smoothstep(.05,.02,lu)*step(vU.x,.66);cuero=max(cuero,smoothstep(.14,.06,lu)*step(abs(vU.x-.525),.035)*step(abs(vU.y-.507),.105)*.85);
#endif
 vec3 h=normalize(uL-rd);float nh=max(dot(N,h),0.),vh=max(dot(-rd,h),0.),F=.028+.20*pow(1.-vh,5.);float s1=pow(nh,26.)*2.2,s2=pow(nh,95.)*5.5;c+=uSun*F*(s1*1.5+s2*uSudor)*sh*step(0.,nl)*ao*(1.+.5*osc)*(1.-.85*cuero);
 vec3 R=reflect(rd,N);float nv=max(dot(N,-rd),0.),fz=.028+.17*pow(1.-nv,5.);c+=mix(uGnd,uSky,smoothstep(-.3,.6,R.y))*fz*ao*ao*(.6+.7*uSudor)*(1.-.85*cuero);
 c+=bordes(N,rd,sh,ao*ao,.20)*mix(1.,.25,cuero)*mix(vec3(1.),al*2.2+.12,.55);gl_FragColor=vec4(bajada(c,e),1.);}`;
const F_ROPA=`
#ifdef TINTE
/* polera teñida a mano: manchas suaves de dos tonos que se abren en vetas */
#define MANGA al
uniform vec3 uTi1,uTi2;
float ru3(vec3 z){vec3 i=floor(z),u=fract(z);u=u*u*(3.-2.*u);return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),u.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),u.x),u.y),mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),u.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),u.x),u.y),u.z);}
vec3 tenir(vec3 c,vec3 p){vec3 q=p*vec3(17.,14.,17.)+7.;q+=1.5*vec3(ru3(q*.9+3.1),ru3(q*.9+11.7),0.);float v=.75+.5*ru3(q*3.7),a=smoothstep(.46,.72,ru3(q)*v+.08),b=smoothstep(.50,.78,ru3(q*.83+21.3)*v+.05);c=mix(c,uTi2*uTi2,b*.80);return mix(c,uTi1*uTi1,a*.85);}
#else
#define MANGA uManga
#endif
uniform sampler2D tRopa,tLogo;uniform vec4 uLogo;uniform vec3 uManga,uPol;uniform float uMangaD,uMoj;
float nu3(vec3 z){vec3 i=floor(z),u=fract(z);u=u*u*(3.-2.*u);return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),u.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),u.x),u.y),mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),u.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),u.x),u.y),u.z);}
void main(){vec3 N=normalize(vN),e=vW-cameraPosition,rd=normalize(e);float cara=gl_FrontFacing?1.:-1.;N*=cara;vec3 N0=N;float ao=vC.a,dentro=step(cara,0.);
 /* en la entrepierna las dos piernas del abadá se cruzan: ahí el revés se pinta como el derecho y no se ven rajas */dentro*=1.-step(vR.x,-.4)*step(.45,vP.y);
 vec3 al=vC.rgb*vC.rgb;float canto=step(.5,vE);
#ifdef TINTE
 if(vR.z>.5)al=tenir(al,vP);
#endif
 {float w=max(fwidth(vR.x),.004);if(uMangaD>0.){float d=vR.y+.5-uMangaD/2.2,z=max(fwidth(vR.y),.0015);al=mix(al,uManga,smoothstep(-z,z,d));al*=1.-.42*smoothstep(z*1.5+.004,0.,abs(d-.002));}else al=mix(al,MANGA,smoothstep(-w,w,vR.x));al*=1.-.16*smoothstep(.018,.004,abs(vR.x));}
 if(vE>1.5){float s=.5+.5*sin(vU.x*1900.);al*=.80+.20*s;ao*=1.-.35*smoothstep(.10,0.,vU.y);}
 else{vec3 m=texture2D(tRopa,vU).rgb;vec2 q=(m.rg*2.-1.)*(1.-canto);
  /* trama del tejido */vec2 w=vU*vec2(560.);float lod=clamp(1.5-length(fwidth(w))*1.2,0.,1.);q*=1.30;q/=sqrt(1.+dot(q,q)*.62);q+=vec2(sin(w.x*6.283),sin(w.y*6.283))*.030*lod;
  N=relieve(N,vU,clamp(q,-.93,.93));ao*=mix(1.,mix(1.,smoothstep(.02,1.,m.b),.86),1.-canto);
  if(canto<.5&&dentro<.5){vec2 a=(vU-uLogo.xy)/uLogo.zw,z=clamp(a,0.,1.);vec4 k=texture2D(tLogo,z);if(z==a&&uLogo.x<5.&&k.a>.004){vec3 q=k.rgb/k.a;al=mix(al,q*q,k.a*.96);}}}
 /* la tierra de la roda se pega abajo, en las rodillas y atrás: nadie juega con el abadá recién lavado */{float n=nu3(vP*vec3(11.,7.,11.))*.62+nu3(vP*31.)*.38,ba=smoothstep(.60,.03,vP.y),ro=exp(-pow((vP.y-.47)*9.,2.))*smoothstep(-.01,.06,vP.z),at=exp(-pow((vP.y-.84)*8.,2.))*smoothstep(.0,-.08,vP.z)*.7,s=clamp(ba*.95+ro*.45+at*.40,0.,1.)*smoothstep(.22,.74,n+.34*ba);al=mix(al,uPol*uPol*.62,s*.50);}
 /* el sudor: con la roda se van mojando la espalda, el pecho y bajo los brazos, y la tela mojada se oscurece y se pega */
 float moj=0.;if(uMoj>.01&&vP.y>.96&&canto<.5){float x=abs(vP.x),n=nu3(vP*vec3(23.,15.,23.))*.6+nu3(vP*vec3(60.,42.,60.))*.4,es=exp(-pow(vP.x*8.5,2.))*smoothstep(1.00,1.30,vP.y)*smoothstep(.0,-.05,vP.z),pe=exp(-pow(vP.x*10.,2.))*smoothstep(1.12,1.32,vP.y)*smoothstep(.03,.08,vP.z)*.85,ax=exp(-pow((x-.185)*15.,2.)-pow((vP.y-1.29)*10.,2.))*1.05;moj=smoothstep(.34,.66,max(max(es,pe),ax)*(.55+.75*n)*(.45+.75*uMoj))*smoothstep(0.,.25,uMoj);al*=mix(vec3(1.),vec3(.74,.728,.70),moj);}
 /* por dentro la tela también se ve: más oscura, pero no un hoyo negro */al*=mix(1.,.56,dentro);ao*=mix(1.,.66,dentro);
 float nl=dot(N,uL),sh=somb(N);float d=clamp((nl+.16)/1.16,0.,1.);d=mix(d,d*d*(3.-2.*d),.25);vec3 c=al*(uSun*d*sh+ambiente(N)*ao*mix(vec3(1.),vec3(1.05,.97,.92),1.-ao));
 /* luz que atraviesa el género */c+=al*al*uSun*max(-nl,0.)*sh*.10*(1.-dentro);
 vec3 h=normalize(uL-rd);c+=uSun*(.022*pow(max(dot(N,h),0.),12.)+moj*.050*pow(max(dot(N,h),0.),34.))*sh*step(0.,nl);float fr=1.-max(dot(N,-rd),0.);c+=al*(uSky*.45+uSun*.05*sh)*pow(fr,3.)*ao;
 c+=bordes(normalize(N0*.8+N*.2),rd,sh,ao,.55)*mix(vec3(1.),al*1.6,.6);gl_FragColor=vec4(bajada(c,e),1.);}`;
const F_OJO=`
uniform vec2 uMira;uniform vec3 uIriC;uniform vec3 uOjo;
void main(){vec3 N=normalize(vN),e=vW-cameraPosition,rd=normalize(e);vec2 d=(vU-.5)*2.,q=d-uMira;float r=length(q),R=uOjo.x,fa=vC.a;vec3 es=mix(vec3(.835,.795,.76),vec3(.755,.715,.680),step(uOjo.y,5.))*(1.-.10*smoothstep(.55,.95,abs(d.x)));es=mix(es,vec3(.86,.60,.54),smoothstep(.66,.98,abs(d.x))*.35);
 float a=atan(q.y,q.x),f=.80+.20*sin(a*27.+sin(a*9.)*2.)*smoothstep(.15,.45,r);vec3 ir=uIriC*f*(.42+1.35*smoothstep(.14,-.42,q.y+.2*q.x));ir=mix(ir,uIriC*.12,smoothstep(R*.78,R*.98,r));vec3 al=mix(ir,vec3(.004),smoothstep(R*.462,R*.378,r));al=mix(al,es*es,smoothstep(R-.02,R+.03,r));if(fa<.5)al=vec3(.30,.10,.08);
 float ao=mix(.34,1.,smoothstep(1.0,.10,d.y+.30*uCie));/* sombra del párpado sobre el globo */if(uOjo.y<5.)ao*=mix(.42,1.,smoothstep(-.03,.24,uOjo.y-.30*uCie-d.y))*mix(.74,1.,smoothstep(-.03,.13,d.y-uOjo.z));float nl=dot(N,uL),sh=somb(N);vec3 c=al*(uSun*clamp((nl+.4)/1.4,0.,1.)*mix(.45,1.,sh)*ao+ambiente(N)*ao*1.25);
 /* dos brillos: el de la luz y el que rebota abajo */vec3 k=normalize(vec3(rd.x*-.6+.25,.75,-rd.z)),h2=normalize(k-rd);c+=vec3(1.,.96,.88)*smoothstep(.990,.9965,dot(N,h2))*.5*step(.5,fa);{vec2 g=d-mix(uMira*.5+vec2(-.17,.20),uMira+vec2(-.13,.12),step(uOjo.y,5.));c+=vec3(1.,.97,.92)*smoothstep(.115,.080,length(g*vec2(1.,1.12)))*mix(.55,1.,sh)*step(.5,fa);}c+=vec3(1.,.86,.66)*smoothstep(.10,.03,length(d-uMira-vec2(.20,-.22)))*.30*step(.5,fa)*step(5.,uOjo.y);
 float fr=1.-max(dot(N,-rd),0.);c+=uSky*(.02+.25*pow(fr,4.))*ao;c+=vec3(1.,.72,.30)*uLuz*.1;gl_FragColor=vec4(bajada(c,e),1.);}`;
const F_CORDEL=`
uniform vec3 uC1,uC2;uniform float uLisoC;
void main(){vec3 N=normalize(vN),e=vW-cameraPosition,rd=normalize(e);float s=vU.x*118.+vU.y*6.283,k=uLisoC>.5?.6:sin(s),k2=sin(s*3.+vU.y*25.);vec3 al=mix(uC2*uC2*.62,uC1*uC1,smoothstep(-.75,.45,k))*(.88+.12*k2);
 vec3 T=normalize(cross(vec3(0.,1.,0.),N)+vec3(1e-4));N=normalize(N+T*cos(s)*.55*(1.-uLisoC));float nl=dot(N,uL),sh=somb(N),ao=.55+.45*smoothstep(-.9,.1,k);vec3 c=al*(uSun*clamp((nl+.2)/1.2,0.,1.)*sh+ambiente(N)*ao);c+=bordes(N,rd,sh,ao,.8);gl_FragColor=vec4(bajada(c,e),1.);}`;
/* pelo: cada capa deja pasar menos hebras; de cerca se ven hebras y de lejos una masa suave */
const F_PELO=`
uniform float uDens,uEsc,uRiz;
void main(){float a=vE,gr=uRiz>.7?uEsc:235.,ma=smoothstep(.02,.74,vR.x);vec2 p=vU*(uRiz>.7?.42:uEsc);vec2 g0=floor(p*.17);p+=(uRiz*a*2.2+.35)*(vec2(hash(g0),hash(g0+7.3))-.5)*2.;vec2 g=floor(p),f=p-g;float m=0.,b=0.;
 for(int i=0;i<9;i++){vec2 o=vec2(mod(float(i),3.),floor(float(i)/3.))-1.;float h=hash(g+o),h2=hash(g+o+31.7);vec2 q=o+.5+(vec2(h,h2)-.5)*.95-f;float l=fract(h*17.31+h2*5.7),r=.80*(1.-a*(.50+.45*l));float c=smoothstep(r,r*.40,length(q))*step(a,.40+.65*l);if(c>m){m=c;b=l;}}
 if(uRiz>.7){float n=0.,q=1.;vec3 z=mat3(.80,.36,.48,-.60,.48,.64,0.,-.80,.60)*vP*gr;for(int o=0;o<2;o++){vec3 i=floor(z),u=fract(z);u=u*u*(3.-2.*u);float e=mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),u.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),u.x),u.y),mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),u.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),u.x),u.y),u.z);n+=e*q;q*=.60;z=mat3(.80,.36,.48,-.60,.48,.64,0.,-.80,.60)*z*2.1+5.;}n/=1.60;float t=smoothstep(.55,1.,a);m=smoothstep(.08+.50*t,.26+.46*t,n);b=n;}
 float w=max(length(dFdx(p)),length(dFdy(p)))*step(uRiz,.7),me=clamp(1.10-a*.95,0.,1.);float k=mix(m,me*.95,uRiz>.7?smoothstep(.40,1.3,w):max(.38,smoothstep(.40,1.3,w)));k*=(uRiz>.7?smoothstep(.10,.42,vR.x):ma*ma)*uDens;
 vec3 N=normalize(vN),e=vW-cameraPosition,rd=normalize(e);float fi=smoothstep(.02,.35,abs(dot(N,rd)));k*=mix(1.,fi,.55*a);if(k<(uRiz>.7?.30:.06))discard;if(uRiz>.7)k=min(1.,k*1.5);
 vec3 al=(vC.rgb*vC.rgb+vec3(.0125,.0082,.0058))*(.30+1.05*a)*(.40+1.25*b);float nl=dot(N,uL),sh=somb(N),ao=(.35+.65*a)*vC.a;vec3 T=normalize(vec3(0.,-.55,-.85)-N*dot(vec3(0.,-.55,-.85),N)+N*(b-.5)*.5);
 vec3 h=normalize(uL-rd);float th=dot(T,h),s1=pow(sqrt(max(1.-th*th,0.)),46.),s2=pow(sqrt(max(1.-(th+.12)*(th+.12),0.)),16.);vec3 c=al*(uSun*clamp((nl+.38)/1.38,0.,1.)*sh+ambiente(N)*ao*1.1);c+=uSun*sh*clamp(nl+.3,0.,1.)*(s1*.050*(1.-uRiz)*(.25+1.5*b)+al*s2*1.5)*ao;c+=uSky*(.012+.05*pow(1.-max(dot(N,-rd),0.),3.))*(.4+1.2*b)*ao;c+=bordes(N,rd,sh,ao,.40)*mix(vec3(.16),al*2.2,.6);gl_FragColor=vec4(bajada(c,e),k);}`;
/* mechones: cintas con hebras que se abren en la punta */
const F_MECHON=`
void main(){float u=vU.x*9.,i=floor(u),f=fract(u)-.5,h=hash(vec2(i,floor(vU.x)+3.)),h2=hash(vec2(i+9.,floor(vU.x)));float ca=fract(vU.x),v=vU.y;float bo=smoothstep(0.,.10,ca)*smoothstep(1.,.90,ca),li=vE,lar=mix(.74,.90,li)+.30*h*(1.-.6*li);float w=fwidth(u);float k=smoothstep(.52,.20+.2*v,abs(f+(h2-.5)*.5));k=mix(k,.82,smoothstep(.5,1.4,w));k*=bo*smoothstep(lar,lar-.10,v)*smoothstep(0.,.03,v);k=mix(k,1.,smoothstep(.97,mix(.52,.84,li),v)*bo);k*=smoothstep(h2*.045,h2*.045+.03,v+(1.-li));if(k<.30)discard;k=min(1.,k*1.5);
 vec3 N=normalize(vN),e=vW-cameraPosition,rd=normalize(e);if(!gl_FrontFacing)N=-N;vec3 T=normalize(vR+N*(h-.5)*.35);vec3 al=(vC.rgb*vC.rgb+vec3(.0085,.0056,.0040))*(.58+.84*h)*(.78+.34*v);float nl=dot(N,uL),sh=somb(N),ao=mix(.50,1.,smoothstep(0.,.35,v))*vC.a;
 vec3 q=normalize(uL-rd);float a1=dot(T,q)+.06,a2=a1+.16,s1=pow(sqrt(max(1.-a1*a1,0.)),70.),s2=pow(sqrt(max(1.-a2*a2,0.)),18.);vec3 c=al*(uSun*clamp((nl+.40)/1.40,0.,1.)*sh+ambiente(N)*ao*1.05);c+=uSun*sh*clamp(nl+.35,0.,1.)*(s1*.052*(.4+1.2*h)+al*s2*1.5)*ao;float b1=dot(T,normalize(vec3(0.,1.,0.)-rd))+.05;c+=uSky*pow(sqrt(max(1.-b1*b1,0.)),50.)*.035*ao;c+=bordes(N,rd,sh,ao,.35)*mix(vec3(.16),al*2.2,.6);gl_FragColor=vec4(bajada(c,e),k);}`;
/* rastas y rulos largos */
const F_TRENZA=`
void main(){vec3 N=normalize(vN),e=vW-cameraPosition,rd=normalize(e);float a=vU.x*6.283,v=vU.y;float ri=step(.5,vE),r=mix(sin(v*75.+a*2.+vC.r*40.)*.5+.5,.72,ri),n=mix(hash(floor(vec2(vU.x*9.,v*70.))),.5,ri);vec3 al=(vC.rgb*vC.rgb*1.35+.0035)*(.50+.62*r)*(.74+.52*n);vec3 N0=N;N=normalize(N+vec3(n-.5,(r-.5)*1.3,hash(floor(vec2(v*70.,vU.x*9.)))-.5)*.40*(1.-ri));float nl=dot(N,uL),sh=somb(N),ao=mix(.45,1.,smoothstep(0.,.3,v))*(.55+.45*r)*vC.a;vec3 c=al*(uSun*clamp((nl+.3)/1.3,0.,1.)*sh+ambiente(N)*ao);vec3 h=normalize(uL-rd);c+=uSun*mix(.016,.030,ri)*pow(max(dot(N,h),0.),mix(12.,26.,ri))*sh*ao;c+=bordes(N0,rd,sh,ao,.12)*(al*3.+.10);/* el pelo guarda su color aunque la luna sea azul */{vec3 tn=al/max(dot(al,vec3(.3333)),1e-4);c=mix(c,dot(c,vec3(.3333))*mix(vec3(1.),tn,.8),.62);}gl_FragColor=vec4(bajada(c,e),1.);}`;
/* sombrero, gorra, pañuelo */
const F_LISO=`
void main(){vec3 N=normalize(vN),e=vW-cameraPosition,rd=normalize(e);if(!gl_FrontFacing)N=-N;vec3 al=vC.rgb*vC.rgb;float br=.05,fw=max(length(fwidth(vU*vec2(90.,60.))),.001),l=clamp(1.6-fw,0.,1.);
 if(vE>7.5&&vE<8.5){/* calcetas negras con manchas rojas */vec2 q=vU*vec2(5.,13.),c=floor(q),f=fract(q)-.5;float h_=hash(c+3.1);vec2 o=f-(vec2(h_,hash(c+9.7))-.5)*.30;float r=length(o*vec2(1.,1.35)+.07*sin(o.yx*15.+h_*6.)),w=fwidth(r)+.012,p=step(.30,h_);al=mix(al,vec3(.55,.48,.44),smoothstep(.31+w,.31-w,r)*p);al=mix(al,vec3(.36,.010,.016),smoothstep(.255+w,.255-w,r)*p);al*=.90+.10*sin(vU.x*900.);}
 else if(vE>9.5){/* visera del jockey: tela con costuras paralelas al borde */float w=fwidth(vU.y)*5.+.02;al*=1.-.35*smoothstep(w,0.,abs(fract(vU.y*2.2+.1)-.5))*step(.35,vU.y);}
 else if(vE>8.5){/* copa del jockey: seis paños, ojales y un bordado blanco adelante, solo trazos */float x=(vU.x-.5)*6.2832,y=vU.y,pa=abs(fract(vU.x*6.+.5)-.5),w=fwidth(vU.x*6.)+.004;al*=1.-.45*smoothstep(.012+w,.004,pa);{vec2 o=vec2((fract(vU.x*6.)-.5)*.95,(y-.60)*2.2);al*=1.-.7*smoothstep(.085,.055,length(o));}
  vec2 q=vec2(x*.088,y*.105);q.y-=q.x*.10;if(abs(q.x)<.027&&q.y>.020&&q.y<.046){float h=(q.y-.020)/.026,u=(q.x+.027)/.0085,i=floor(u),f=fract(u)-.5,a=hash(vec2(i,3.)),b=hash(vec2(i,7.)),fw=fwidth(u)*1.2+.02;float d=min(abs(f-.30*sin(h*6.28*(.55+.5*a)+a*6.)),abs(f+.24*cos(h*6.28*(.5+.6*b)+b*5.)));float k=smoothstep(.12+fw,.06,d)*smoothstep(.02,.10,h)*smoothstep(.98-.25*b,.86-.25*b,h);k=max(k,smoothstep(.055+fw*.1,.035,abs(h-.10-.05*sin(u*1.3)))*.9);al=mix(al,vec3(.60,.59,.57),k*clamp(1.35-fw*2.,0.,1.));}}
 else if(vE>6.5){/* tul: pliegues finos y lentejuelas */float pl=.5+.5*sin(vU.x*289.+2.2*sin(vU.y*4.+vU.x*37.));al*=(.52+.62*pl)*mix(1.18,.86,vU.y);vec2 q=vU*vec2(170.,24.),c=floor(q),f=fract(q)-.5;float h_=hash(c),k=smoothstep(.34,.12,length(f))*step(.88,h_)*clamp(1.7-length(fwidth(q)),0.,1.);al=mix(al,vec3(.95,.78,.62),k);br=.05+.8*k;if(vU.y>.90&&hash(floor(vU*vec2(360.,70.)))<(vU.y-.90)*6.)discard;}
 else if(vE>5.5&&vE<6.5){/* trarilonko: rombos amarillos con su centro, sobre negro, y la orilla roja */float fx=fract(vU.x*17.)-.5,fy=vU.y-.5,w=fwidth(vU.x*17.)+fwidth(vU.y)*.6+.006,r=abs(fx)+abs(fy)*1.12,g=abs(abs(fx)-.5)+abs(fy)*1.12;vec3 am=vec3(.60,.38,.050),ro=vec3(.30,.014,.018);al=mix(al,am,smoothstep(.43+w,.43-w,r)*smoothstep(.31-w,.31+w,r));al=mix(al,am,smoothstep(.13+w,.13-w,r));al=mix(al,ro,smoothstep(.20+w,.20-w,g));al=mix(al,ro,smoothstep(.395-w,.395+w,abs(fy)));al*=.84+.16*sin(vU.x*2400.)*l;}
 else if(vE>.5&&vE<1.5){vec2 q=vU*vec2(88.,62.);float a=sin(q.x*6.283),b=sin(q.y*6.283),t=step(0.,a*b);al*=.86+.22*mix(.5,t,l);N=normalize(N+vec3(a,b,a*b)*.10*l);br=.10;}
 else if(vE>1.5&&vE<2.5){vec2 q=vU*vec2(13.,3.4);q+=.55*vec2(sin(q.y*2.1+1.3*sin(q.x*1.3)),cos(q.x*1.7+sin(q.y*2.3)));q+=.24*vec2(sin(q.y*4.3+2.),cos(q.x*3.9));float a=.5+.5*sin(q.x*2.1+q.y*1.6),b=.5+.5*sin(q.x*1.2-q.y*2.7+2.);vec3 k=mix(vec3(.028,.070,.27),vec3(.11,.035,.18),smoothstep(.46,.56,a));k=mix(k,vec3(.02,.22,.28),smoothstep(.47,.57,a*b));k=mix(k,vec3(.010,.012,.040),smoothstep(.055,.020,abs(b-.645))*.8);k=mix(k,vec3(.60,.20,.045),smoothstep(.63,.69,b));k=mix(k,vec3(.90,.50,.18),smoothstep(.86,.93,b));k=mix(k,vec3(.045,.13,.42),smoothstep(.16,.12,vU.y)*.9);al=k*(.94+.10*sin(vU.x*1900.)*l);}
 else if(vE>2.5&&vE<3.5){vec2 q=vU*vec2(30.,10.5),c=floor(q),f=fract(q);float par=mod(c.x+c.y,2.),r=par>.5?f.y:f.x,ray=smoothstep(.30,.42,abs(fract(r*3.)-.5)),m=mix(.52,ray,clamp(1.3-length(fwidth(q))*3.,0.,1.));al=mix(al,vec3(.030,.029,.034),m*.92);}
 else if(vE>4.5&&vE<5.5)br=.55;
 else if(vE>3.5){float s=abs(fract(vU.x*6.)-.5);al*=.80+.20*smoothstep(.0,.02,s);}
 float nl=dot(N,uL),sh=somb(N),ao=vC.a;vec3 c=al*(uSun*clamp((nl+.14)/1.14,0.,1.)*sh+ambiente(N)*ao);vec3 h=normalize(uL-rd);c+=uSun*br*pow(max(dot(N,h),0.),abs(vE-5.)<.5?90.:20.)*sh*step(0.,nl);if(abs(vE-5.)<.5){vec3 R=reflect(rd,N);c+=mix(uGnd,uSky,smoothstep(-.1,.7,R.y))*(.05+.45*pow(1.-max(dot(N,-rd),0.),4.));}c+=bordes(N,rd,sh,ao,.55)*(vE>8.5?.22:1.);gl_FragColor=vec4(bajada(c,e),1.);}`;
const F_PESTANA=`
void main(){float s=fract(vU.x*4.),k=smoothstep(.5,.15,abs(s-.5))*smoothstep(1.02,.55,vU.y)*.95+.55*smoothstep(.35,0.,vU.y);if(k<.12)discard;gl_FragColor=vec4(tono(vC.rgb*vC.rgb*(uSky+uGnd)*.5),k);}`;
/* si ya viene armado, tal cual */function deB64(s,T){if(ArrayBuffer.isView(s))return s;const b=atob(s),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return new T(a.buffer)}
/* huesos del cuerpo realista: los 29 de siempre, los dedos y el vuelo de la basta del abadá */
function huesosR(b,J,out,suelo,dt,q){huesos(b,J,out,suelo);const S=b.s,pon=(i,R,c,p)=>{const k=i*12;for(let r=0;r<3;r++){out[k+r*4]=R[r*3];out[k+r*4+1]=R[r*3+1];out[k+r*4+2]=R[r*3+2];out[k+r*4+3]=p[r]-(R[r*3]*c[0]+R[r*3+1]*c[1]+R[r*3+2]*c[2])}},lee=i=>{const k=i*12;return[[out[k],out[k+1],out[k+2],out[k+4],out[k+5],out[k+6],out[k+8],out[k+9],out[k+10]],[out[k+3],out[k+7],out[k+11]]]},ap=(M,p)=>sum(mv(M[0],p),M[1]);
  [['L',10,29],['R',16,31]].forEach(([s,h,f],n)=>{const M=lee(h),[p1,p2,ax]=b.dedos[n],cerca=sua(.26*S,.09*S,J['H'+s][1]-suelo),pu=b.puno?b.puno[n]:0,c=(mez(12,-13,cerca)+pu*52)*RAD*b.dobla[n],c2=(mez(10,-20,cerca)+pu*70)*RAD*b.dobla[n],rot=(a,t)=>qMat([a[0]*Math.sin(t/2),a[1]*Math.sin(t/2),a[2]*Math.sin(t/2),Math.cos(t/2)]);
    const R1=mm(M[0],rot(ax,c)),q1=ap(M,p1),R2=mm(R1,rot(ax,c2)),q2=sum(q1,mv(R1,res(p2,p1)));pon(f,R1,p1,q1);pon(f+1,R2,p2,q2)});
  /* el pelo suelto cae hacia el suelo y se mece con el movimiento */
  {const M=lee(4),re=mv(M[0],[0,-1,0]);let v=q&&q.melena;if(!v||!(dt>0)){v={d:re.slice(),w:[0,0,0]};if(q)q.melena=v}else{const T=Math.min(dt,.04),m=Math.max(1,Math.ceil(T/.010)),h_=T/m;for(let i=0;i<m;i++){const F=sum(sum(esc(res(re,v.d),46),esc(v.w,-6.5)),[0,-34,0]);v.w=sum(v.w,esc(F,h_));v.d=uni(sum(v.d,esc(v.w,h_)))}}let d=v.d;const co=pun(re,d),mx=Math.cos(62*RAD);if(co<mx){const e=uni(res(d,esc(re,co)));d=sum(esc(re,mx),esc(e,Math.sqrt(1-mx*mx)))}pon(35,mm(qMat(qArco(re,d)),M[0]),b.bind.H,J.H)}
  /* la basta cuelga y se atrasa un poco respecto de la canilla */
  [['L',20,33],['R',26,34]].forEach(([s,h,f],n)=>{const M=lee(h),K=J['K'+s],a0=uni(res(J['A'+s],K)),fw=J['F'+s][0],fl=pun(fw,a0),pe=res(fw,esc(a0,fl)),a=uni(res(a0,esc(pe,.15*sua(.10,.80,fl))));let v=q&&q.vuelo&&q.vuelo[n];if(!v||!(dt>0)){v={d:a.slice(),w:[0,0,0]};if(q)(q.vuelo=q.vuelo||[])[n]=v}else{const T=Math.min(dt,.04),m=Math.max(1,Math.ceil(T/.009)),h_=T/m;for(let i=0;i<m;i++){const F=sum(sum(esc(res(a,v.d),210),esc(v.w,-13)),[0,-13,0]);v.w=sum(v.w,esc(F,h_));v.d=uni(sum(v.d,esc(v.w,h_)))}}
    const co=pun(a,v.d);let d=v.d;const mx=Math.cos(12*RAD);if(co<mx){const e=uni(res(v.d,esc(a,co)));d=sum(esc(a,mx),esc(e,Math.sqrt(1-mx*mx)));v.d=d.slice()}pon(f,mm(qMat(qArco(a0,d)),M[0]),b.bind['K'+s],K)})}
function preparaReal(d){const b=preparaCuerpo(d);b.sw=d.sw;b.hw=d.hw;b.bind=articula(b,d.bind,[0,0,0],0,'bind');['L','R'].forEach((q,i)=>{const h=uni(res(b.bind['H'+q],b.bind['E'+q]));let n=d.palma[i];n=uni(res(n,esc(h,pun(n,h))));b.bind['M'+q]=col3(cru(h,n),h,n)});
  b.dedos=d.dedos;b.dobla=d.dedos.map(([p1,p2,ax],i)=>pun(cru(ax,uni(res(p2,p1))),d.palma[i])>0?1:-1);b.nudo=d.nudo;b.real=true;return b}
Object.assign(Escena.prototype,{
  saca(i,q){const z=this.jug[i];if(!z)return;this.S.remove(z.a,z.cuerda.o);this.SS.remove(z.s);z.a.geometry.dispose();if(z.s.geometry!==z.a.geometry)z.s.geometry.dispose();/* los programas de dibujo sirven para todos: se guardan, o cada cambio de persona los arma de nuevo y el teléfono se queda pegado */const gu=m=>{const p=this.R.properties.get(m).programs;if(p)p.forEach(q=>{if(!q.fijo){q.fijo=true;q.usedTimes++}});m.dispose()};for(const m of[].concat(z.a.material))gu(m);gu(z.s.material);if(z.cuerda.o.material)gu(z.cuerda.o.material);z.cuerda.o.geometry.dispose();/* su cara y la tela de su molde se sueltan, salvo que alguien más las use */for(const u of[z.caraU,z.ropaU])if(u&&this.tex[u]&&!(this.esperan&&this.esperan.get(u))&&![q,...this.jug].some(o=>o&&o!==z&&(o.caraU===u||o.ropaU===u))){const p=this.tex[u];delete this.tex[u];p.then(t=>t.dispose()).catch(()=>{})}},
  /* teléfono lento: el pelo se dibuja con la mitad de las capas */
  aligera(q){if(!q||q.li||!q.pelos)return;q.li=true;const g=q.a.geometry,I=g.index.array;for(const p of q.pelos){const n=p.n;let w=0;for(let k=1;k<p.k;k+=2){I.copyWithin(p.a+w*n,p.a+k*n,p.a+(k+1)*n);w++}if(!w)continue;g.groups[p.g].count=w*n;p.m.uniforms.uDens.value*=1.12}g.index.needsUpdate=true},
  /* pone los huesos de un jugador, del cuerpo que sea */
  huesosDe(q,J,out,dt){if(q.real)huesosR(q.b,J,out,0,dt,dt>0?q:null);else huesos(q.b,J,out,0);const n=q.B.length;for(let k=0;k<n;k++)q.B[k].set(out[k*4],out[k*4+1],out[k*4+2],out[k*4+3])}
});

/* ---- formato compacto: un molde compartido y, por jugador, solo su cuerpo, su pelo y su cara */
const MOLDES={};
/* la cuerda va amarrada al costado, como en la roda de verdad: a la izquierda de cada uno los formados y desde instructor hacia arriba, a la derecha los alumnos. El nudo recorre la vuelta de la cintura y toma el movimiento del lugar donde queda */
const ladoCuerda=k=>{const g=quienEs(k);return rango(k)>=5||g&&g.g==='f'?1:-1};
function alCostado(M,P,N,H,W,b,la){const c0=M.cl.indexOf(8),K=2/32767,S=b.s;if(c0<0||!b.nudo)return;const ce=i=>{const o=[0,0,0];for(let j=0;j<8;j++)for(let e=0;e<3;e++)o[e]+=P[(c0+i*9+j)*3+e]*K/8;return o},f=28+la*11.4,i=Math.floor(f),t=f-i,A=ce(28),p=ce(i),q=ce(i+1),B=p.map((x,e)=>x+(q[e]-x)*t),d=res(ce(i+2),ce(i-1)),T=uni([d[0],0,d[2]]),O=[-T[2],0,T[0]],va=(x,y,z)=>[T[0]*x+O[0]*z,y,T[2]*x+O[2]*z],r=c0+Math.round(f)*9;
  for(let v=c0+513;v<c0+744;v++){const l=[0,1,2].map(e=>P[v*3+e]*K-A[e]),m=sum(B,va(...l)),n=va(N[v*4],N[v*4+1],N[v*4+2]);for(let e=0;e<3;e++){P[v*3+e]=Math.round(m[e]/K);N[v*4+e]=n[e]}for(let e=0;e<4;e++){H[v*4+e]=H[r*4+e];W[v*4+e]=W[r*4+e]}}
  const l=[.004*S,0,.0084*S];b.nudo=sum(sum(b.nudo,res(B,A)),res(va(...l),l));b.nudoT=T;
  /* qué tan ancho es el pantalón por ese costado, para que las puntas caigan por fuera de la tela */
  const z=la>0?'L':'R',an=[[],[]];b.panta=[['T','K',9],['K','A',7]].map(([u,w,n],g)=>{const p=b.bind[u+z],e=res(b.bind[w+z],p),L2=pun(e,e),R=new Float32Array(n);for(let v=0;v<M.n;v++){if(M.cl[v]!==3||P[v*3]*la<0)continue;const x=[P[v*3]*K,P[v*3+1]*K,P[v*3+2]*K],h=pun(res(x,p),e)/L2;if(h<-.12||h>1.02)continue;const y=res(x,sum(p,esc(e,h))),l=lar(y);if(pun(y,O)<l*.62)continue;const k=Math.max(0,Math.round(h*(n-1)));if(l<.30*S)R[k]=Math.max(R[k],l)}for(let k=1;k<n;k++)if(!R[k])R[k]=R[k-1];return R})}
function octa(a,n){const o=new Float32Array(n*3);for(let i=0;i<n;i++){let u=a[i*2]/127,v=a[i*2+1]/127;const z=1-Math.abs(u)-Math.abs(v);let x=u,y=v;if(z<0){x=(1-Math.abs(v))*(u>=0?1:-1);y=(1-Math.abs(u))*(v>=0?1:-1)}const l=Math.hypot(x,y,z)||1;o[i*3]=x/l;o[i*3+1]=y/l;o[i*3+2]=z/l}return o}
/* sobre qué molde está hecho cada uno; los que no salen aquí usan el mt */
const MOLDE_DE={fb:'bailarina',ft:'alegria estrela evelyn jucy nega p1 p3 pompinha rosinha tamiris vale',ml:'baguira gunga rasta repique robert scorpiao talo',mr:'casca hammer moica xevy'},moldeK=k=>{for(const m in MOLDE_DE)if(MOLDE_DE[m].split(' ').includes(k))return m;return'mt'};
const moldeDe=n=>MOLDES[n]||(MOLDES[n]=trae(`cuerpos/m_${n}.bin`).then(d=>({...d,uv:deB64(d.uv,Int16Array),hue:deB64(d.hue,Uint8Array),pes:deB64(d.pes,Uint8Array),cl:deB64(d.cl,Uint8Array),ms:deB64(d.ms,Uint8Array),ao:deB64(d.ao,Uint8Array),cap:deB64(d.cap,Uint8Array),mor:deB64(d.mor,Int8Array),ind:deB64(d.ind,Uint16Array)})).catch(e=>{delete MOLDES[n];throw e}));
Object.assign(Escena.prototype,{
  /* mientras alguien viene en camino, su cara y la tela de su molde quedan apartadas: si no, el que se va las suelta y el nuevo llega con la ropa gris */
  async jugador3(i,d,cara,o={}){const L=this.esperan=this.esperan||new Map(),us=[cara,`real/r_${d.molde}.jpg`];for(const u of us)L.set(u,(L.get(u)||0)+1);try{return await this._jugador3(i,d,cara,o)}finally{for(const u of us){const n=L.get(u)-1;if(n>0){L.set(u,n);continue}L.delete(u);if(!this.jug.some(q=>q&&(q.caraU===u||q.ropaU===u)))this.sueltaTex(u)}}},
  async _jugador3(i,d,cara,o={}){const M=await moldeDe(d.molde),cr=d.craneo,nc=cr?cr.n:0;let n=M.n+nc,t=M.ind.length+(cr?deB64(cr.ind,Uint16Array).length:0);const cap=d.capas.map(c=>({...c,I:deB64(c.ind,Uint16Array)})),pz=d.piezas.map(c=>({...c,I:deB64(c.ind,Uint16Array)}));for(const c of cap){n+=c.n*c.k;t+=c.I.length*c.k}for(const c of pz){n+=c.n;t+=c.I.length}
    const P=new Int16Array(n*3),N=new Float32Array(n*4),C=new Uint8Array(n*4),U=new Float32Array(n*2),H=new Float32Array(n*4),W=new Uint8Array(n*4),A1=new Float32Array(n*3),A2=new Float32Array(n*3),A3=new Float32Array(n*3),I=n>65535?new Uint32Array(t):new Uint16Array(t),g=new THREE.BufferGeometry(),li=[];
    const pw=c=>Math.round(Math.pow(lim(c,0,1),1.1)*255),pi=d.piel,NU=[.03,.12,.11],PA=[.878,.655,.557],UN=[.910,.725,.651],fijo={1:[.42,.165,.149],2:[.847,.804,.725],6:d.pelo.map(x=>x*.6),7:[1,1,1],8:[1,1,1],9:[.925,.91,.87]};
    /* 1) el molde */{P.set(deB64(d.pos,Int16Array));const q=octa(deB64(d.nor,Int8Array),M.n);for(let k=0;k<M.n;k++){N[k*4]=q[k*3];N[k*4+1]=q[k*3+1];N[k*4+2]=q[k*3+2];N[k*4+3]=M.cap[k];U[k*2]=M.uv[k*2]/32767*4;U[k*2+1]=M.uv[k*2+1]/32767*4;const c=M.cl[k],a=M.ms[k*3]/255,b=M.ms[k*3+1]/255,u=M.ms[k*3+2]/255;for(let j=0;j<3;j++){let x;if(c===0){x=pi[j]*(1-a*.8*NU[j]);x=x*(1-b*.55)+b*.55*(pi[j]*.45+PA[j]*.55);x=x*(1-.5*u)+.5*u*(pi[j]*.5+UN[j]*.5)}else if(c>2&&c<6)x=d.rib&&M.cap[k]===2?d.rib[j]:d.ropa[c>3?1:0][j]*(M.cap[k]===2?.97:1);else x=fijo[c][j];C[k*4+j]=pw(x)}if(c>2&&c<6){A1[k*3]=c===3?-.5:a-.5;A1[k*3+1]=c===3?-.5:b-.5;if(d.tinte&&c!==3)A1[k*3+2]=1}C[k*4+3]=M.ao[k]}
      H.set(M.hue);W.set(M.pes);for(let k=0;k<M.nm;k++)for(let j=0;j<3;j++){A1[k*3+j]=M.mor[k*9+j]/127;A2[k*3+j]=M.mor[k*9+3+j]/127;A3[k*3+j]=M.mor[k*9+6+j]/127}I.set(M.ind)}
    let v=M.n,x=M.ind.length;for(const[t_,a,c]of M.grupos){g.addGroup(a,c,li.length);li.push(t_)}
    const pone=(c,k,D,f)=>{const p=deB64(c.pos,Int16Array),q=octa(deB64(c.nor,Int8Array),c.n),h=deB64(c.hue||'',Uint8Array),w=deB64(c.pes||'',Uint8Array);for(let i=0;i<c.n;i++){for(let j=0;j<3;j++){P[(v+i)*3+j]=D?Math.round(p[i*3+j]+D[i*3+j]*.125*k):p[i*3+j];N[(v+i)*4+j]=q[i*3+j]}for(let j=0;j<4;j++){H[(v+i)*4+j]=c.hue?h[i*4+j]:(j?0:4);W[(v+i)*4+j]=c.pes?w[i*4+j]:(j?0:255)}f(v+i,i)}for(let i=0;i<c.I.length;i++)I[x+i]=c.I[i]+v;v+=c.n;x+=c.I.length};
    if(cr){cr.I=deB64(cr.ind,Uint16Array);const x0=x;pone(cr,0,null,(a)=>{for(let j=0;j<3;j++)C[a*4+j]=pw(pi[j]*.985);C[a*4+3]=255});g.addGroup(x0,x-x0,li.length);li.push(1)}
    for(const c of pz){const x0=x,uv=deB64(c.uv,Float32Array),co=deB64(c.col,Uint8Array),cp=deB64(c.cap,Uint8Array),ao=deB64(c.ao,Uint8Array),tg=c.tan?octa(deB64(c.tan,Int8Array),c.n):null;pone(c,0,null,(a,i)=>{U[a*2]=uv[i*2];U[a*2+1]=uv[i*2+1];for(let j=0;j<3;j++)C[a*4+j]=pw(co[i*3+j]/255);C[a*4+3]=ao[i];N[a*4+3]=cp[i];if(tg)for(let j=0;j<3;j++)A1[a*3+j]=tg[i*3+j]});g.addGroup(x0,x-x0,li.length);li.push(c.t)}
    const sinCapas=x+(cap.length?cap[0].I.length*Math.min(cap[0].k,2):0);
    cap.forEach((c,z)=>{const x0=x,D=deB64(c.dir,Int16Array),uv=deB64(c.uv,Uint16Array),ma=deB64(c.mas,Uint8Array),cc=c.col.map(pw);for(let k=0;k<c.k;k++){const a_=(k+.5)/c.k;pone(c,a_,D,(a,i)=>{U[a*2]=uv[i*2]/40;U[a*2+1]=uv[i*2+1]/40;for(let j=0;j<3;j++)C[a*4+j]=cc[j];C[a*4+3]=255;N[a*4+3]=a_;A1[a*3]=ma[i]/255})}g.addGroup(x0,x-x0,li.length);li.push(100+z)});
    const vac=function(){this.array=new this.array.constructor(0)},at=(k,T,s,nm)=>g.setAttribute(k,new THREE.BufferAttribute(T,s,nm).onUpload(vac));at('position',P,3,true);at('aN',N,4);at('aC',C,4,true);at('aU',U,2);at('aB',H,4);at('aW',W,4,true);at('aM1',A1,3);at('aM2',A2,3);at('aM3',A3,3);g.setIndex(new THREE.BufferAttribute(I,1));
    const b=preparaReal(d),B=[];if(d.cord)alCostado(M,P,N,H,W,b,ladoCuerda(((cara||'').match(/(\w+)\.jpg/)||[])[1]));for(let k=0;k<NHR*3;k++)B.push(new THREE.Vector4());const f=x=>({value:x}),v3=a=>({value:new THREE.Vector3(...a)}),v2=(x,y)=>({value:new THREE.Vector2(x,y)}),[tc,tr,tl]=await Promise.all([this.textura(cara,{mip:true}),this.textura(`real/r_${d.molde}.jpg`,{mip:true}),d.logo?this.textura(d.logo[0],{mip:true,pre:true}):null]);/* si mientras tanto se eligió a otro, este ya no entra */if(o.vale&&!o.vale()){g.dispose();return null}const pt=c=>c.map(x=>Math.pow(x,1.1));
    this.U.uContra=this.U.uContra||v3([.10,.16,.26]);this.U.uFrente=this.U.uFrente||v3([.10,.085,.075]);
    const gG=v3([0,.12,0]),u={B:{value:B},uG:gG,uGf:{value:gG.value},uBo:f(M.st?P[M.st[0]*3+1]/32767*2+.040*d.hs:-9),uLuz:f(0),uAura:v3([0,0,0]),tCara:f(tc),tRopa:f(tr),tLogo:f(tl),uLogo:{value:new THREE.Vector4(...(d.logo?d.logo.slice(1):[9,9,1,1]))},uMira:v2(...(d.ojo?d.ojo.slice(0,2):[0,0])),uOjo:v3(d.ojo?d.ojo.slice(2):[.53,9,-9]),uIriC:v3(d.iris),uCie:f(0),uSudor:f(.50),uMoj:f(0),uPol:this.nube.material.uniforms.uPol,uTatu:{value:new THREE.Vector4(...(d.tatu||[0,0,0,0]))},uTaE:f(d.tatuE||0),uCue:v3(d.cue||[9,0,.02]),uDes:f(d.desn?d.s:0),uBra:f(brazoDe((((cara||'').match(/(\w+)\.jpg/)||[])[1]),d)),uHL:{value:['SL','EL','HL'].map(k=>new THREE.Vector3(...b.bind[k]))},uHR:{value:['SR','ER','HR'].map(k=>new THREE.Vector3(...b.bind[k]))},uMangaD:f(d.mangaD||0),uManga:v3(d.ropa[2].map(x=>Math.pow(x,2.2))),uC1:v3(pt(d.cord2[0])),uC2:v3(pt(d.cord2[1])),uLisoC:f(d.cord?0:1),uCara:v2(0,0)};if(d.tinte){u.uTi1=v3(pt(d.tinte[0]));u.uTi2=v3(pt(d.tinte[1]))}
    const V=m=>GLSL_HR.replace('GESTO',m===1||m===3?'vec3(0.)':GESTO_)+`varying vec3 vN,vW,vR,vP;varying vec4 vC;varying vec2 vU;varying float vE;void main(){vP=position*2.;vec3 n;vec3 p=mueve(position,n);vN=n;vW=p;vC=aC;vU=aU;vE=aN.w;vR=${m===2?'gT':'aM1'};gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);${m===3?'/* la basta gana por poco al talón que se levanta */{float k=.050*smoothstep(.42,.26,vP.y)*min(1.,max(dot(normalize(n),normalize(cameraPosition-p)),0.)*2.5);vec4 a=viewMatrix*vec4(p,1.),z=projectionMatrix*vec4(a.xy,a.z+k,1.);gl_Position.z=z.z/z.w*gl_Position.w;}':''}}`;
    const Q=(fs,def,op,m,ex)=>{const z=this.mat(ex?Object.assign({},u,ex):u,V(m),(def||'')+'uniform float uSudor,uCie;uniform sampler2D tCara;'+GLSL_CUERPO+fs,op||{});z.extensions={derivatives:true};return z},D2={side:THREE.DoubleSide},TR={transparent:true,depthWrite:true},hz={0:()=>Q(F_PIEL,'#define CARA 1\n'),1:()=>Q(F_PIEL),2:()=>Q(F_ROPA,d.tinte?'#define TINTE 1\n':'',D2,3),3:()=>Q(F_OJO),5:()=>Q(F_PESTANA,'',{...TR,...D2}),6:()=>Q(F_CORDEL),7:()=>Q(F_MECHON,'',{...TR,...D2},2),8:()=>Q(F_TRENZA,'',{},1),9:()=>Q(F_LISO,'',D2,1)},he={};
    const mats=li.map(t=>{if(t>=100){const c=cap[t-100];return Q(F_PELO,'',{...TR},1,{uDens:f(c.dens),uEsc:f(c.esc),uRiz:f(c.riz)})}return he[t]||(he[t]=hz[t]())});
    const ms=new THREE.ShaderMaterial({uniforms:{B:u.B,uG:u.uG,uL:this.U.uL,uSR:this.U.uSR,uSU:this.U.uSU,uSC:this.U.uSC},vertexShader:GLSL_HR.replace('GESTO','vec3(0.)')+`uniform vec3 uL,uSR,uSU,uSC;varying float vD;void main(){vec3 n;vec3 p=mueve(position,n)-uSC;float d=dot(p,uL);vD=(d+3.)/6.;gl_Position=vec4(dot(p,uSR)/2.6,dot(p,uSU)/2.6,-d/3.,1.);}`,fragmentShader:`precision highp float;varying float vD;void main(){vec4 e=vec4(1.,255.,65025.,16581375.)*clamp(vD,0.,.9999);e=fract(e);e-=e.yzww*vec4(1./255.,1./255.,1./255.,0.);gl_FragColor=e;}`,side:THREE.DoubleSide});
    const gs=new THREE.BufferGeometry();for(const k in g.attributes)gs.setAttribute(k,g.attributes[k]);gs.setIndex(g.index);gs.setDrawRange(0,sinCapas);const a=new THREE.Mesh(g,mats),s=new THREE.Mesh(gs,ms);a.frustumCulled=s.frustumCulled=false;const q={b,B,a,s,u,out:new Float32Array(NHR*12),J:null,sinC:!d.cord,cuerda:new Cuerda(this,b,d.cord2),real:true,vuelo:null,pide:[0,.12,0]};q.reir=d.reir===undefined?.25:d.reir;q.caraU=cara;q.ropaU=`real/r_${d.molde}.jpg`;this.saca(i,q);this.jug[i]=q;this.S.add(a);this.SS.add(s);this.S.add(q.cuerda.o);this.muestra(i,i<2);q.tri=t/3;q.pelos=cap.map((c,z)=>{const gi=g.groups.length-cap.length+z;return{g:gi,a:g.groups[gi].start,n:c.I.length,k:c.k,m:mats[gi]}});if(this.lento)this.aligera(q);return q}
});
