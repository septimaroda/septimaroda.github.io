'use strict';
/* La despensa. Todo lo que se baja pasa por aquí.
   Para empezar se pide solo lo justo; lo demás va llegando en orden mientras la persona mira la introducción, y queda guardado sin abrir.
   Quien necesita algo lo saca: si ya llegó, está; si viene en camino, se espera; si nadie lo había pedido, se pide altiro. Si se corta internet, se intenta de nuevo. */
const Despensa={m:new Map(),q:[],va:0,urg:0,sola:0,MAX:4,vis:new Map(),meta:null,lista:false,
 _nuevo(u){const d={u,n:0,t:0,ok:false,esp:0,c:null,fuera:false};this.m.set(u,d);this.vis.set(u,d);d.p=this._baja(d).then(b=>{d.ok=true;return b},e=>{if(this.m.get(u)===d)this.m.delete(u);if(this.vis.get(u)===d)this.vis.delete(u);throw e});d.p.catch(()=>{});return d},
 async _baja(d){for(let i=0;;i++){const c=d.c=window.AbortController?new AbortController():null;let r=null,L=null,t=0,corta=null,cor=false;const nada=new Promise((_,x)=>corta=x);nada.catch(()=>{});/* si no llega nada en veinte segundos, esa bajada se da por perdida */const vivo=()=>{clearTimeout(t);t=setTimeout(()=>{cor=true;if(c)c.abort();if(L)L.cancel().catch(()=>{});corta(new Error('network '+d.u))},20000)};
   try{vivo();const y=window.YA&&window.YA[d.u];if(y)delete window.YA[d.u];r=await Promise.race([y||fetch(d.u,c?{signal:c.signal}:undefined),nada]);
    if(!r.ok)throw Object.assign(new Error(d.u+' '+r.status),{no:r.status>=400&&r.status<500&&r.status!==408&&r.status!==429});
    const ti=r.headers.get('content-type')||'';d.t=+r.headers.get('content-length')||0;d.n=0;if(!r.body||!r.body.getReader){const b=await Promise.race([r.blob(),nada]);d.n=b.size;return b}
    L=r.body.getReader();const P=[];for(;;){const{done,value}=await Promise.race([L.read(),nada]);if(cor)throw new Error('network '+d.u);if(done)break;P.push(value);d.n+=value.length;vivo()}/* llegó cortado */if(d.t&&d.n<d.t&&!r.headers.get('content-encoding'))throw new Error('network '+d.u);return new Blob(P,{type:ti})}
   catch(e){if(e.no||d.fuera||i>=4)throw e;await new Promise(z=>{const s=setTimeout(z,500*(i+1)*(i+1));addEventListener('online',()=>{clearTimeout(s);z()},{once:true})})}
   finally{clearTimeout(t)}}},
 /* lo que se necesita ahora: no hace fila */
 async saca(u){let d=this.m.get(u);if(!d)d=this._nuevo(u);this.urg++;d.esp++;try{const b=await d.p;this._suelta(d);return new Response(b,{headers:b.type?{'Content-Type':b.type}:{}})}finally{this.urg--;d.esp--;this._sigue()}},
 /* ya se usó: aquí solo queda anotado que llegó */
 _suelta(d){if(this.m.get(d.u)===d)this.m.delete(d.u);if(d.ok)d.p=null},
 /* lo que va a hacer falta después, en orden. «suelta»: solo pasa por la memoria del navegador, no se guarda aquí (es para las imágenes que usa la página) */
 encola(L,o={}){for(const u of L)if(u&&!this.vis.has(u)&&!this.q.some(x=>x.u===u))this.q.push({u,...o});this._sigue()},
 /* esperar algo sin apurarlo: que llegue cuando le toque */
 async turno(u){if(!this.vis.has(u)){this.encola([u]);while(!this.vis.has(u)&&this.q.some(x=>x.u===u))await new Promise(r=>setTimeout(r,250))}const d=this.m.get(u);if(d&&d.p)await d.p},
 /* lo primero de la fila */
 antes(L){const s=new Set(L);this.q=[...L.filter(u=>!this.vis.has(u)).map(u=>this.q.find(x=>x.u===u)||{u}),...this.q.filter(x=>!s.has(x.u))];this._sigue()},
 /* deja de traer lo que ya no hace falta, también si venía a medio camino y nadie lo espera */
 quita(f,igual){this.q=this.q.filter(x=>!f(x.u));for(const d of[...this.m.values()])if(f(d.u))this._corta(d,igual)},
 _corta(d,igual){if(d.ok||d.esp&&!igual||!d.c)return false;d.fuera=true;if(this.m.get(d.u)===d)this.m.delete(d.u);if(this.vis.get(d.u)===d)this.vis.delete(d.u);d.c.abort();return true},
 /* toda la conexión para lo que se necesita ahora: lo demás espera, y después sigue donde iba la fila */
 despeja(L){this.sola++;const s=new Set(L),v=[];for(const d of[...this.m.values()])if(!s.has(d.u)&&!(d.t&&d.t-d.n<60000)&&this._corta(d))v.push({u:d.u});this.q=[...v,...this.q]},
 /* todo junto, sin hacer fila */
 altiro(L){for(const u of L)if(!this.m.has(u)&&!(this.vis.get(u)||{}).ok)this._nuevo(u)},
 /* ¿ya llegó, o le falta poco? */
 casi(u){const d=this.vis.get(u);return!!d&&(d.ok||d.t>0&&d.t-d.n<90000)},
 sigue(){this.sola=Math.max(0,this.sola-1);this._sigue()},
 _sigue(){while(!this.sola&&this.q.length&&this.va<(this.urg?1:this.MAX)){const x=this.q.shift();if(this.vis.has(x.u))continue;const d=this._nuevo(x.u),p=d.p;this.va++;const fin=()=>{this.va--;if(x.suelta)this._suelta(d);this._sigue()};p.then(fin,fin)}},
 /* cuánto falta para lo que se está armando: de 0 a 1 */
 mide(L){this.meta=L&&L.length?[...new Set(L)]:null},
 KB:[[/img\/gente_/,500],[/img\/c_/,350],[/img\/[fs]_/,150],[/^(cuerpos|ancestros)\//,170],[/^real\//,130],[/movimientos/,520],[/^audio\/(base|historia2)/,660],[/^audio\/coro/,590],[/^audio\/roda/,1300],[/^audio\//,110],[/historia\/g_/,140],[/./,25]],
 avance(){if(!this.meta)return 1;let a=0,b=0;for(const u of this.meta){const d=this.vis.get(u),k=this.KB.find(x=>x[0].test(u))[1];b+=k;a+=k*(!d?0:d.ok?1:d.t?Math.min(.97,d.n/d.t):Math.min(.9,d.n/1024/k))}return b?a/b:1}
};
const baja=u=>Despensa.saca(u);

/* ---------- cómo vienen guardados los cuerpos y los ancestros: comprimidos, y los números en diferencias */
async function infla(b){if(window.DecompressionStream&&b.stream)try{return new Uint8Array(await new Response(b.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())}catch(e){}return inflaJS(new Uint8Array(await new Response(b).arrayBuffer()))}
/* para los teléfonos que no saben abrirlo por su cuenta (iPhone antes de iOS 16.4) */
function inflaJS(s){let p=10;const f=s[3];if(f&4)p+=2+(s[p]|s[p+1]<<8);if(f&8)while(s[p++]);if(f&16)while(s[p++]);if(f&2)p+=2;const N=s.length,out=new Uint8Array((s[N-4]|s[N-3]<<8|s[N-2]<<16|s[N-1]<<24)>>>0);let o=0,bb=0,bn=0;
 const bits=k=>{while(bn<k){bb|=(s[p++]||0)<<bn;bn+=8}const v=bb&(1<<k)-1;bb>>>=k;bn-=k;return v},
  tabla=l=>{let L=1;for(const x of l)if(x>L)L=x;const c=new Uint16Array(17),nx=new Uint32Array(17),t=new Uint16Array(1<<L);for(const x of l)if(x)c[x]++;let k=0;for(let i=1;i<=L;i++){k=k+c[i-1]<<1;nx[i]=k}for(let y=0;y<l.length;y++){const x=l[y];if(!x)continue;let q=nx[x]++,r=0;for(let i=0;i<x;i++){r=r<<1|q&1;q>>=1}for(let i=r;i<1<<L;i+=1<<x)t[i]=y<<4|x}return{t,L,m:(1<<L)-1}},
  lee=T=>{while(bn<T.L){bb|=(s[p++]||0)<<bn;bn+=8}const e=T.t[bb&T.m],l=e&15;bb>>>=l;bn-=l;return e>>4},
  LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LE=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],DE=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],OR=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];
 for(let fin=0;!fin;){fin=bits(1);const ti=bits(2);if(!ti){bb=0;bn=0;const n=s[p]|s[p+1]<<8;p+=4;out.set(s.subarray(p,p+n),o);p+=n;o+=n;continue}let A,B;
  if(ti===1){const l=new Uint8Array(288);l.fill(8,0,144);l.fill(9,144,256);l.fill(7,256,280);l.fill(8,280);A=tabla(l);B=tabla(new Uint8Array(30).fill(5))}
  else{const a=bits(5)+257,b=bits(5)+1,c=bits(4)+4,l=new Uint8Array(19);for(let i=0;i<c;i++)l[OR[i]]=bits(3);const T=tabla(l),z=new Uint8Array(a+b);for(let i=0;i<a+b;){const y=lee(T);if(y<16)z[i++]=y;else{const v=y===16?z[i-1]:0,n=y===16?3+bits(2):y===17?3+bits(3):11+bits(7);z.fill(v,i,i+n);i+=n}}A=tabla(z.subarray(0,a));B=tabla(z.subarray(a))}
  for(;;){const y=lee(A);if(y<256)out[o++]=y;else if(y===256)break;else{const n=LB[y-257]+bits(LE[y-257]),k=lee(B),d=DB[k]+bits(DE[k]);for(let i=0;i<n;i++,o++)out[o]=out[o-d]}}}
 return out}
/* los triángulos, en el código corto de meshoptimizer: Copyright (c) 2016-2026 Arseny Kapoulkine, licencia MIT (fuentes/LICENCIA-meshoptimizer.txt) */
function triangulos(s,n){const I=new Uint16Array(n*3),E_=new Uint32Array(32),V_=new Uint32Array(16),aux=s.length-16;let eo=0,vo=0,c0=1,d0=1+n,nx=0,la=0,o=0;
 const e=k=>E_[eo-1-k&31],v=k=>V_[vo-1-k&15],pe=x=>{E_[eo]=x;eo=eo+1&31},pv=x=>{V_[vo]=x;vo=vo+1&15},leb=()=>{let r=0;for(let i=0;;i+=7){const b=s[d0++];r|=(b&127)<<i;if(b<128)return r}},ix=()=>{const z=leb();return la+=z>>>1^-(z&1)};
 for(let i=0;i<n;i++){const k=s[c0++],b0=k>>>4,b1=k&15;let a,b,c;if(b0<15){a=e(b0*2);b=e(b0*2+1);if(!b1)pv(c=nx++);else if(b1<13)c=v(b1);else if(b1===13)pv(c=--la);else if(b1===14)pv(c=++la);else pv(c=ix());pe(b);pe(c);pe(c);pe(a)}
  else{const q=b1<14?s[aux+b1]:s[d0++],z=q>>>4,w=q&15,x=b1>=14;if(x&&!q)nx=0;a=b1===15?ix():nx++;b=!z?nx++:x&&z===15?ix():v(z-1);c=!w?nx++:x&&w===15?ix():v(w-1);pv(a);if(!z||x&&z===15)pv(b);if(!w||x&&w===15)pv(c);pe(a);pe(b);pe(b);pe(c);pe(c);pe(a)}
  I[o++]=a;I[o++]=b;I[o++]=c}return I}
/* la ficha dice dónde está cada lista; aquí se vuelven a armar, iguales a como eran */
function desarma(u8){const L=u8[0]|u8[1]<<8|u8[2]<<16,T={b:Int8Array,B:Uint8Array,h:Int16Array,H:Uint16Array};
 return JSON.parse(new TextDecoder().decode(u8.subarray(4,4+L)),(k,v)=>{if(!Array.isArray(v)||v[0]!=='$')return v;const[,t,c,n,m,d,x]=v,o=4+L+d;if(m==='t')return triangulos(u8.subarray(o,o+x),n);const N=n*c,A=new T[t](N),dos=A.BYTES_PER_ELEMENT===2;
  for(let j=0;j<c;j++){let a=0;for(let i=j,p=o+j*n,f=p+n;p<f;p++,i+=c){const z=dos?u8[p]|u8[p+N]<<8:u8[p];a+=z>>>1^-(z&1);A[i]=a}}
  if(m==='f'){const F=new Float32Array(N);for(let i=0;i<N;i++)F[i]=A[i]/x;return F}return A})}
