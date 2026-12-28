'use strict';
/* Una canción de verdad para acompañar el juego. Hay dos caminos y ninguno copia la canción:
   un audio que la persona elige de su teléfono (se queda en el teléfono) o la música que ya suena en otra aplicación.
   En los dos, el juego busca el pulso de la canción y lo sigue: cada palma cae justo donde hay que moverse. */

/* ---------- encontrar el pulso de un audio: ataques por bandas, tempo por ventanas y el camino de pulsos más parejo */
async function pulsoDe(buf,avisa=()=>{}){
  const sr=buf.sampleRate,D=Math.max(1,Math.round(sr/11025)),fs=sr/D,n=Math.floor(Math.min(buf.length,sr*480)/D),x=new Float32Array(n),C=[];for(let c=0;c<Math.min(buf.numberOfChannels,2);c++)C.push(buf.getChannelData(c));
  let e=0;for(let i=0;i<n;i++){let s=0;for(const d of C)for(let k=0;k<D;k++)s+=d[i*D+k];x[i]=s/(D*C.length);e+=x[i]*x[i]}const g=1/Math.sqrt(e/n+1e-12);
  const N=512,H=128,F=Math.floor((n-N)/H),fr=fs/H,B=20,L=new Float32Array(F*B),win=new Float32Array(N),re=new Float32Array(N),im=new Float32Array(N),co=new Float32Array(N/2),si=new Float32Array(N/2),rv=new Uint16Array(N),bd=new Int8Array(N/2).fill(-1);if(F<fr*12)throw new Error('corto');
  for(let i=0;i<N;i++){win[i]=.5-.5*Math.cos(2*Math.PI*i/N);let r=0;for(let b=0;b<9;b++)if(i>>b&1)r|=256>>b;rv[i]=r}for(let i=0;i<N/2;i++){co[i]=Math.cos(2*Math.PI*i/N);si[i]=-Math.sin(2*Math.PI*i/N);const f=i*fs/N;if(f>=70&&f<5200)bd[i]=Math.min(B-1,Math.floor(Math.log(f/70)/Math.log(5200/70)*B))}
  for(let t=0;t<F;t++){const o=t*H;for(let i=0;i<N;i++){re[rv[i]]=x[o+i]*win[i]*g;im[i]=0}
    for(let s=2;s<=N;s<<=1){const h=s>>1,q=N/s;for(let i=0;i<N;i+=s)for(let k=0;k<h;k++){const a=i+k,b=a+h,c=co[k*q],d=si[k*q],u=re[b]*c-im[b]*d,v=re[b]*d+im[b]*c;re[b]=re[a]-u;im[b]=im[a]-v;re[a]+=u;im[a]+=v}}
    for(let i=1;i<N/2;i++)if(bd[i]>=0)L[t*B+bd[i]]+=re[i]*re[i]+im[i]*im[i];for(let b=0;b<B;b++)L[t*B+b]=Math.log(1+.6*L[t*B+b]);if(t%700===699){avisa(t/F*.8);await new Promise(r=>setTimeout(r))}}
  /* fuerza de los ataques, emparejada para que un comienzo suave cuente igual que el coro */
  const O=new Float32Array(F);for(let t=2;t<F;t++){let s=0;for(let b=0;b<B;b++){const d=L[t*B+b]-L[(t-2)*B+b];if(d>0)s+=d}O[t]=s}
  const media=(a,w)=>{const s=new Float64Array(F+1),o=new Float32Array(F);for(let i=0;i<F;i++)s[i+1]=s[i]+a[i];for(let i=0;i<F;i++){const p=Math.max(0,i-w),q=Math.min(F,i+w+1);o[i]=(s[q]-s[p])/(q-p)}return o};
  const m=media(O,Math.round(fr*.35));for(let t=0;t<F;t++)O[t]=Math.max(0,O[t]-m[t]);const v=media(O.map(z=>z*z),Math.round(fr*3));let vm=0;for(const z of v)vm+=z/F;for(let t=0;t<F;t++)O[t]/=Math.sqrt(v[t]+vm*.05+1e-9);
  /* tempo en ventanas de ocho segundos: un pulso entre 0,42 y 0,88 s */
  const W=Math.round(8*fr),h=Math.round(fr),l0=Math.round(.42*fr),l1=Math.round(.88*fr),K=l1-l0+1,V=Math.max(1,Math.floor((F-W)/h)+1),S=[];
  for(let k=0;k<V;k++){const o=k*h,ac=l=>{let s=0;const e=Math.min(o+W,F)-l;for(let i=o;i<e;i+=1)s+=O[i]*O[i+l];return s/Math.max(e-o,1)},a=new Float32Array(K);let mx=1e-6;for(let j=0;j<K;j++){const l=l0+j,p=Math.log2(l/fr/.60)/.42;a[j]=(ac(l)+.7*ac(2*l)+.45*ac(4*l))*Math.exp(-.5*p*p);mx=Math.max(mx,a[j])}for(let j=0;j<K;j++)a[j]/=mx;S.push(a);if(k%30===29){avisa(.8+.15*k/V);await new Promise(r=>setTimeout(r))}}
  const T=[S[0].slice()],R=[];for(let k=1;k<V;k++){const a=new Float32Array(K),r=new Int16Array(K);for(let j=0;j<K;j++){let b=-1e9,q=0;for(let i=Math.max(0,j-14);i<=Math.min(K-1,j+14);i++){const z=T[k-1][i]-Math.abs(Math.log((l0+i)/(l0+j)))*9;if(z>b){b=z;q=i}}a[j]=b+S[k][j];r[j]=q}T.push(a);R.push(r)}
  let j=T[V-1].indexOf(Math.max(...T[V-1]));const per=new Float32Array(V);for(let k=V-1;k>=0;k--){per[k]=l0+j;if(k)j=R[k-1][j]}
  /* los pulsos: suma de ataques, con castigo si el paso se aleja del tempo */
  const A=new Float32Array(F),Q=new Int32Array(F).fill(-1);for(let t=0;t<F;t++){const p=per[lim(Math.round((t-W/2)/h),0,V-1)],a=Math.round(p*.62),b=Math.round(p*1.6);let mx=0,q=-1;for(let z=a;z<=b&&t-z>=0;z++){const d=Math.log(z/p),c=A[t-z]-170*d*d;if(q<0||c>mx){mx=c;q=t-z}}A[t]=O[t]+(q<0?0:mx);Q[t]=q}
  let t=F-1,mx=-1e9;for(let i=Math.max(0,F-Math.round(per[V-1]*1.3));i<F;i++)if(A[i]>mx){mx=A[i];t=i}const P=[],G=[];while(t>=0){P.unshift((t*H+N*.5)/fs-.006);G.unshift(O[t]);t=Q[t]}
  /* se suaviza el camino y se busca dónde entra de verdad el ritmo, para saltarse la introducción */
  const Z=P.map((_,i)=>{const a=Math.max(0,i-4),b=Math.min(P.length-1,i+4);let n=0,sx=0,sy=0,xx=0,xy=0;for(let k=a;k<=b;k++){n++;sx+=k-i;sy+=P[k];xx+=(k-i)**2;xy+=(k-i)*P[k]}const d=(n*xy-sx*sy)/(n*xx-sx*sx||1);return(sy-d*sx)/n});
  const q=G.slice().sort((a,b)=>a-b)[Math.floor(G.length*.5)]||1;let i0=2;for(let i=2;i+12<P.length;i++){let s=0,d=0;const u=(Z[i+12]-Z[i])/12;for(let k=0;k<12;k++){s+=Math.min(G[i+k],q*1.6);d+=Math.abs(P[i+k+1]-P[i+k]-u)}if(s/12>q*.72&&d/12<.035&&Z[i]>1.1){i0=i;break}}
  avisa(1);const mid=Z.length>>1,k=Math.min(20,mid-1);return{P:Z,i0,ppm:Math.round(60*2*k/(Z[mid+k]-Z[mid-k]))}}

/* ---------- la canción en marcha. Un ciclo del juego son dos palmas, y hay que moverse justo en la palma */
class BandaReal extends Banda{
  constructor(M,o){super(M,{toque:'grande',tk:'c',t0:0,axe:.6});this.real=true;this.buf=o.buf;this.P=o.P;this.i0=o.i0;this.nom=o.nom;this.medio=o.medio||0;const d=Math.max(0,o.P?o.P[o.i0]-1.05:0);this.t0=M.ahora()+.35-d;this.desde=d;this.kb=o.i0||0}
  beat(s){const P=this.P,n=P.length;if(s<=P[0])return(s-P[0])/(P[1]-P[0]);if(s>=P[n-1])return n-1+(s-P[n-1])/(P[n-1]-P[n-2]);let a=0,b=n-1;while(b-a>1){const m=(a+b)>>1;P[m]<=s?a=m:b=m}return a+(s-P[a])/(P[b]-P[a])}
  hora(b){const P=this.P,i=lim(Math.floor(b),0,P.length-2);return P[i]+(b-i)*(P[i+1]-P[i])}
  cicloEn(s){return .25+.5*(this.beat(s)-this.i0)+this.medio}
  TcEn(s){const b=this.beat(s);return lim(2*(this.hora(b+1)-this.hora(b)),.8,1.9)}
  arranca(){const x=this.M.ax;if(!x||x.state!=='running'||this.M.des===undefined)return;const s=this.src=x.createBufferSource();s.buffer=this.buf;s.connect(this.g);const w=Math.max(this.t0+this.desde-this.M.des,x.currentTime+.02),p=w+this.M.des-this.t0;if(p>=this.buf.duration-.2){this.acabo=true;this.src=null;return}s.start(w,Math.max(p,0));this.w0=w;this.p0=p}
  para(){if(this.src){try{this.src.stop()}catch(e){}try{this.src.disconnect()}catch(e){}this.src=null}this.desde=0}
  otro(){this.g=null;this.src=null}
  sigue(n){if(!this.g)this.nodos();if(this.buf&&!this.src&&!this.acabo)this.arranca();if(this.src&&this.M.des!==undefined)this.t0=this.w0+this.M.des-this.p0;const s=n-this.t0;if(this.buf&&s>this.buf.duration-1.2)this.acabo=true;const b=this.beat(s+.25);if(this.kb<b-8)this.kb=Math.floor(b);while(this.kb<=b){this.golpes.push({t:this.t0+this.hora(this.kb),k:this.kb%2?'I':'D'});this.kb++}}
  apaga(s=.25){super.apaga(s);setTimeout(()=>this.para(),s*1000+300)}
}
/* la canción suena en otra aplicación: aquí solo hay un pulso marcado con el dedo, que se corrige con cada movimiento */
class BandaFuera extends BandaReal{
  constructor(M,o){super(M,{nom:'',i0:0});this.fuera=true;this.per=o.per;this.ref=o.ref;this.t0=0;const b=Math.ceil((M.ahora()+.2-o.ref)/o.per);this.i0=b;this.kb=b}
  beat(s){return(s-this.ref)/this.per} hora(b){return this.ref+b*this.per} TcEn(){return this.per*2}
  arranca(){} para(){}
  corrige(t){const b=this.beat(t),e=b-Math.round(b);if(Math.abs(e)>.3)return;this.ref+=e*this.per*.14;const p=this.per*(1+.012*e),k=Math.round(b);this.ref=this.hora(k)-k*p;this.per=lim(p,.40,.95)}
}
/* del dedo al pulso: recta que mejor pasa por los toques */
function pulsoDeToques(T){const n=T.length;let sx=0,sy=0,xx=0,xy=0;T.forEach((t,i)=>{sx+=i;sy+=t;xx+=i*i;xy+=i*t});let p=(n*xy-sx*sy)/(n*xx-sx*sx),r=(sy-p*sx)/n,e=0;T.forEach((t,i)=>e+=Math.abs(t-r-i*p)/n);while(p>.95)p/=2;while(p<.42)p*=2;return{per:p,ref:r,error:e}}

/* ---------- las rodas grabadas de la Séptima Roda. Suenan tal como se tocaron: dan la vuelta sin que se note y terminan como terminó la de verdad.
   D: a qué segundo cae cada dom del gunga; e y s: de qué ciclo vuelve a cuál, y te y ts son sus segundos; f: dónde está el final */
class BandaCasa extends Banda{
  constructor(M,o){const R=o.R||M.casa;super(M,{toque:'angola',tk:'g',t0:0,axe:o.axe===undefined?.6:o.axe,vol:o.vol,tema:o.tema,sordo:o.sordo});this.real=true;this.casa=true;this.R=R;this.intro=o.intro||0;this.red=!!o.red;this.n=0;this.fc=0;const v=o.sigue;
    if(v){/* sigue contando desde donde iba la anterior, sin saltarse un paso */const t=M.ahora()+.06,c=v.cicloEn(t-v.t0),z=Math.floor(c),f=c-z;this.k0=o.k0===undefined?Math.round(v.plegado(v.qDe(t-v.t0))-f+.25):o.k0;this.fc=z;this.t0=t-this.sDe(this.k0-.25+f);this.n=Math.ceil(c*8);this.cI=c}
    else{this.k0=o.k0===undefined?R.i[0]:o.k0;this.t0=(o.t0===undefined?M.ahora()+(o.espera||.25):o.t0)-this.sDe(this.k0-.25);this.cI=this.intro}}
  /* del segundo de la grabación al ciclo, y al revés. Antes del primer dom y después del último, todo sigue parejo */
  q0(s){const D=this.R.D,n=D.length;if(s<=D[0])return(s-D[0])/(D[1]-D[0]);if(s>=D[n-1])return n-1+(s-D[n-1])/(D[n-1]-D[n-2]);let a=0,b=n-1;while(b-a>1){const m=(a+b)>>1;D[m]<=s?a=m:b=m}return a+(s-D[a])/(D[b]-D[a])}
  s0(q){const D=this.R.D,i=lim(Math.floor(q),0,D.length-2);return D[i]+(q-i)*(D[i+1]-D[i])}
  qDe(s){const R=this.R;if(s<R.te)return this.q0(s);const L=R.te-R.ts,n=Math.floor((s-R.te)/L);return R.e+n*(R.e-R.s)+this.q0(R.ts+s-R.te-n*L)-R.s}
  sDe(q){const R=this.R;if(q<R.e)return this.s0(q);const C=R.e-R.s,n=Math.floor((q-R.e)/C);return R.te+n*(R.te-R.ts)+this.s0(R.s+q-R.e-n*C)-R.ts}
  plegado(q){const R=this.R,C=R.e-R.s;return q<R.e?q:R.s+((q-R.e)%C+C)%C}
  cicloEn(s){return this.qDe(s)+.25-this.k0+this.fc}
  hora(c){return this.t0+this.sDe(c-.25+this.k0-this.fc)}
  TcEn(s){const D=this.R.D,k=lim(Math.floor(this.plegado(this.qDe(s))),0,D.length-2);return lim(D[k+1]-D[k],.8,1.9)}
  /* cambió el aparato de sonido: la grabación vuelve a entrar en el mismo punto en que iba */
  otro(){this.g=null;this.src=this.cola=null;this.cI=Math.max(this.intro,Math.ceil(this.cicloEn(this.M.ahora()-this.t0)*2)/2);if(this.acabando)this.vol=0}
  nodos(){if(this.g)return;super.nodos();if(!this.g)return;const x=this.M.ax,h=this.eq=x.createBiquadFilter();h.type='highshelf';h.frequency.value=2600;h.gain.value=0;h.connect(this.f);this.ea=-1}
  lanza_(n){const x=this.M.ax,R=this.R;if(!x||x.state!=='running'||this.M.des===undefined||this.acabando)return;const tI=this.hora(this.cI),t=Math.max(tI,n+.03),w=Math.max(t-this.M.des,x.currentTime+.01),s=w+this.M.des-this.t0;let p=s;if(p>=R.te){const L=R.te-R.ts;p=R.ts+(p-R.te)%L}const b=x.createBufferSource(),v=x.createGain();b.buffer=R.buf;b.loop=true;b.loopStart=R.ini+R.o+R.ts;b.loopEnd=R.ini+R.o+R.te;const en=this.src?.05:tI>n?.09:.22;v.gain.setValueAtTime(0,w);v.gain.linearRampToValueAtTime(1,w+en);b.connect(v);v.connect(this.eq);b.start(w,R.ini+R.o+Math.max(p,0));if(this.src)this.calla(w,.05);this.src=b;this.sg=v;this.w0=w;this.p0=s}
  calla(w,d){const b=this.src,v=this.sg;if(!b)return;try{v.gain.cancelScheduledValues(w);v.gain.setValueAtTime(1,w);v.gain.linearRampToValueAtTime(0,w+d);b.stop(w+d+.05)}catch(e){}this.src=null}
  para(){for(const b of[this.src,this.cola])if(b){try{b.stop()}catch(e){}try{b.disconnect()}catch(e){}}this.src=this.cola=null}
  arranca(){}
  /* todo lo que acompaña a la grabación cae en sus propios pulsos: el berimbau que llama antes de que entre la roda, y las palmas cuando el axé está alto */
  sigue(n){if(!this.M.ax)return;if(!this.g)this.nodos();if(!this.g)return;if(this.src&&this.M.des!==undefined&&!this.acabando){const t=this.w0+this.M.des-this.p0;if(!this.red)this.t0=t;else if(Math.abs(t-this.t0)>.045)this.lanza_(n)}if(!this.src&&!this.acabando&&this.hora(this.cI)<n+.5)this.lanza_(n);
    const c0=Math.max(0,Math.floor(this.cicloEn(n-.3-this.t0)*8));if(this.n<c0)this.n=c0;const pre=this.M.largo?1.3:.30;for(let z=0;z<40;z++){const t=this.hora(this.n/8);if(t>n+pre)break;this.ritmo(this.n,t);this.n++}
    const a=this.sordo?.4:lim(this.axe+(this.canto>this.cicloEn(n-this.t0)?.25:0),0,1);if(Math.abs(a-this.ea)>.035&&this.eq){this.ea=a;const T=this.M.ax.currentTime;this.eq.gain.setTargetAtTime(-1.5+3.5*a,T,.35)}}
  ritmo(n,t){const c=Math.floor(n/8),p=n%8,k='xxD.I...'[p];if(c<this.intro){const g=this.berimbau('g',['xxD.I.c.','xxD.I.c.','xxD.I.xD'],c,p,t,1,-.12);if(g)this.golpes.push(g);if(k==='D'||k==='I'){const v=this.toca('B'+k+n%2,t,.5,'gra',{p:.05});this.mono('b',v,t)}return}if(k!=='.')this.golpes.push({t,k});
    if(!this.sordo&&!this.tema&&!this.acabando&&p%4===0){const b=(c*2+p/4)%4,K=this.capa('k',lim((this.axe-.55)/.2,0,1)+(this.arco?.35:0));if(K>.05&&b!==3)this.toca('pa'+n%3,t+(Math.random()-.5)*.012,.62*K*(1+(Math.random()-.5)*.2),'pal')}}
  /* el final de verdad: en el hueco que sigue se pasa al cierre grabado. Devuelve a qué hora termina */
  remata(){const x=this.M.ax,R=this.R,n=this.M.ahora();if(!x||!this.src||this.M.des===undefined)return 0;const f=((R.e+.25)%1+1)%1,c=this.cicloEn(n+.12-this.t0);let z=Math.floor(c)+f;if(z<c)z++;const t=this.hora(z),w=t-this.M.des;this.calla(w-.055,.055);this.acabando=true;const b=this.cola=x.createBufferSource();b.buffer=R.buf;b.connect(this.eq);b.start(w-.055,R.ini+R.f[0]-.055,R.f[1]+.055);return this.finT=t+R.f[1]}
  apaga(s=.25){super.apaga(s);setTimeout(()=>this.para(),s*1000+500)}
}
