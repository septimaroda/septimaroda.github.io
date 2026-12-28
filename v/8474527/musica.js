'use strict';
/* La música manda. Un ciclo del berimbau tiene ocho pulsos; el juego entero se mide en ciclos.
   Todo lo que suena son instrumentos grabados de verdad con sus toques: el gunga parte solo y la batería se suma según el axé.
   En Angola toca la batería completa; en la Regional, un berimbau y dos pandeiros, con palmas y coro. */
const TOQUES={ // x = tch (moneda apenas apoyada), D = dom (cuerda suelta), I = dim (moneda apretada), c = caxixi solo
  angola:{n:'Angola',di:'tch, tch, dom, dim',g:['xxD.I.c.','xxD.I.c.','xxD.I.c.','xxD.I.xD'],m:['xxI.D.c.'],v:['xxI.D.D.','xxIDDxID']},
  pequeno:{n:'São Bento Pequeno',di:'tch, tch, dim, dom',g:['xxI.D.c.','xxI.D.c.','xxI.D.c.','xxI.D.xI'],m:['xxD.I.c.'],v:['xxI.D.D.','xxIDDxID']},
  grande:{n:'São Bento Grande',di:'tch, tch, dim, dom, dom',g:['xxI.D.D.','xxI.D.D.','xxI.D.D.','xxIxDID.'],m:['xxI.D.c.'],v:['xxI.D.D.','xxI.D.D.','xxI.D.D.','xxIDDxID']},
  benguela:{n:'Benguela',di:'tch, tch, dom, dim, dim',g:['xxD.I.I.','xxD.I.I.','xxD.I.I.','xxDxI.I.'],m:['xxI.D.D.'],v:['xxD.I.I.','xxDDIxI.']},
  /* el de Mestre Bimba dura dos ciclos */
  regional:{n:'São Bento Grande de Regional',b:2,di:'tch, tch, dom, tch, tch, dim. Tch, tch, dom, dom, dim',g:['xxD.xxI.','xxD.D.I.'],m:['xxI.xxD.','xxI.I.D.'],v:['xxD.xxI.','xxDIxDI.']}};
const TEMPO={z:2.60,y:2.0,a:1.50,b:1.40,c:1.30,d:1.24,e:1.20,f:1.12,g:1.04};   // segundos por ciclo
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const st=n=>Math.pow(2,n/12);
/* ---------- una canción en marcha: su reloj, sus pistas y el nivel de cada capa */
class Banda{
  constructor(M,o){this.M=M;this.tema=!!o.tema;this.T=TOQUES[o.toque||'grande'];this.tk=o.tk;this.Tc=TEMPO[o.tk];this.t0=o.t0;this.n=o.n||0;this.solo=!!o.solo;this.sinCoro=!!o.sinCoro;this.pura=o.pura===undefined?o.toque==='angola':!!o.pura;this.ins=o.ins||null;this.canto=-1;this.axe=o.axe===undefined?.45:o.axe;this.arco=0;this.niv={};this.ult={};this.vol=o.vol===undefined?1:o.vol;this.sordo=!!o.sordo;this.corre=true;this.golpes=[];this.base=!!o.base;this.eco=false;this.vueltaA=o.vueltaA===undefined?8:o.vueltaA;this.fin=null}
  nodos(){const x=this.M.ax;if(this.g||!x)return;const g=this.g=x.createGain(),f=this.f=x.createBiquadFilter();f.type='lowpass';f.frequency.value=this.sordo?750:20000;f.Q.value=.4;g.gain.value=0;g.gain.setTargetAtTime(this.vol,x.currentTime,this.sordo?.12:.02);f.connect(g);g.connect(this.M.mus);this.bus={};
    for(const[k,v,s]of BUSES){const a=x.createGain();a.gain.value=v;a.connect(f);if(s){const e=x.createGain();e.gain.value=s;a.connect(e);e.connect(this.M.rev)}this.bus[k]=a}}
  apaga(s=.25){this.corre=false;const g=this.g;if(!g)return;try{const t=g.context.currentTime;g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,s/3)}catch(e){}setTimeout(()=>{try{g.disconnect();this.f.disconnect();for(const k in this.bus)this.bus[k].disconnect()}catch(e){}},s*1000+2600)}
  volumen(v,s=.1){this.vol=v;const g=this.g;if(g)try{g.gain.setTargetAtTime(v,g.context.currentTime,s)}catch(e){}}
  toca(k,t,g,bus,o={}){if(!this.g||g<.012)return null;return this.M.suena(k,t,g,this.bus[bus],o)}
  capa(k,v){const a=this.niv[k]===undefined?v:this.niv[k];return this.niv[k]=a+(v-a)*.35}
  /* corta la nota anterior de la misma voz, como en el alambre */
  mono(k,v,t){const u=this.ult[k],x=this.M.ax;if(u&&x&&this.M.des!==undefined&&u.context===x)u.gain.setTargetAtTime(0,Math.max(t-this.M.des,x.currentTime),.007);this.ult[k]=v}
  pulso(n,t){if(n<0||!this.M.ax)return;if(!this.g)this.nodos();if(!this.g)return;if(n%2)t+=this.Tc*.014;this.tema?this.pTema(n,t):this.pRoda(n,t)}
  berimbau(b,L,c,p,t,g,pan){if(this.base){L=L.slice(0,this.T.b||1);if(this.eco&&Math.floor(c/(this.T.b||1))%2&&!this.ins){if(p%4===0)this.toca('cX0',t,.34,'per',{p:pan});return}}const k=L[c%L.length][p],h=()=>(Math.random()-.5)*.006;if(k==='.'||g<.02)return;if(k==='c'){this.toca('cX0',t+h(),.42*g,'per',{p:pan});return}const x=t+h(),f=k==='x'?{g:3,m:2,v:2}[b]:b==='g'?2:1,v=this.toca(b+k+Math.floor(Math.random()*f),x,g*{D:1,I:.92,x:.52}[k]*(.95+Math.random()*.1),'ber',{p:pan,r:1+(Math.random()-.5)*.006});this.mono(b,v,x);this.toca('cx'+Math.floor(Math.random()*3),x+.003,.20*g,'per',{p:pan+.1});return{t:x,k}}
  coro(n,t,g){const c=Math.floor(n/8);if(n%8||g<.05)return;const k={0:'s0',2:'c0',4:'s1',6:'c1'}[c%8];if(k)this.toca(k+this.tk,t-.055,(k[0]==='s'?.72:1)*g,'coro',{p:k[0]==='s'?-.15:0})}
  /* la roda: el gunga siempre se oye primero */
  pRoda(n,t){if(this.base&&this.ins){const c=Math.floor(n/8),p=n%8,I=this.ins,k=I.pat[p],g=this.berimbau('g',this.T.g,c,p,t,.30,-.25);if(g)this.golpes.push({...g,n});if(k!=='.'&&!(this.eco&&c%2))this.toca(I.sm[k],t,1.15*I.g,'tam');return}if(this.base){const g=this.berimbau('g',this.T.g,Math.floor(n/8),n%8,t,1.1,0);if(g)this.golpes.push({...g,n});return}const c=Math.floor(n/8),p=n%8,T=this.T,s=this.solo?0:1,ax=this.axe,q=u=>s*lim((ax-u)/.12,0,1),R=(a=.05)=>1+(Math.random()-.5)*2*a,I=this.capa('ar',this.arco),An=this.pura;
    const g=this.berimbau('g',T.g,c,p,t,1,-.12);if(g)this.golpes.push(g);this.berimbau('m',T.m,c,p,t,.52*this.capa('m',q(An?.16:.36)),.34);this.berimbau('v',T.v,c,p,t,.36*this.capa('v',q(An?.30:.52)),-.42);
    const gk=T.g[c%T.g.length][p];if((gk==='D'||gk==='I')&&(s||c>=1)){const v=this.toca('B'+gk+n%2,t,.52*(gk==='D'?1:.85),'gra',{p:.05});this.mono('b',v,t)}
    this.bateria(n,t,An,{p:q(An?.20:.16),a:q(An?.24:.40),g:q(An?.44:.74),r:q(.36),k:q(.26)},I);
    const C=this.capa('c',q(.52)),L_=c<this.canto;if(!this.sinCoro||L_)this.coro(n,t,L_?1.15:C)}
  /* pandeiros, atabaque, agogô, reco-reco y palmas. An: batería de Angola, sin palmas; si no, las tres palmas de Mestre Bimba */
  bateria(n,t,An,q,I){const c=Math.floor(n/8),p=n%8,R=(a=.06)=>1+(Math.random()-.5)*2*a,A=this.capa('a',q.a),P=this.capa('p',q.p),G=this.capa('gg',q.g),X=An?this.capa('rr',q.r):0,K=An?0:this.capa('k',q.k),h=.004+Math.random()*.012;
    const at=An?{0:['aG',.80],2:['aO',.34],4:['aG',.62],7:['aG',.40]}:c%4===3?{0:['aG',.92],2:['aO',.42],3:['aO',.50],4:['aG',.70],5:['aS',.40],6:['aO',.52],7:['aO',.46]}:{0:['aG',.92],3:['aO',.50],4:['aG',.66],6:['aS',.46],7:['aO',.42]};if(at[p])this.toca(at[p][0]+(at[p][0]==='aG'?(n%16>7?1:0):0),t,at[p][1]*A*R(),'tam',{p:.12});
    const uno=An?[['pg0',.80],,['pp0',.50],['pq0',.20],['pg0',.62],,['pp0',.54],['pp1',.40]]:[['pg0',.88],['pq0',.26],['pp0',.54],['pp1',.46],['pg0',.70],['pq0',.26],['pp0',.60],['pp1',.46]],dos=An?[['pg0',.46],['pq0',.18],['pp1',.40],,['pg0',.40],['pq0',.18],['pp1',.44],]:[['pg0',.60],,['pp1',.50],['pq0',.26],['pp0',.42],['pg0',.46],['pp1',.52],['pq0',.26]];if(uno[p])this.toca(uno[p][0],t,uno[p][1]*P*.8*R(),'per',{p:.40});if(dos[p])this.toca(dos[p][0],t+h,dos[p][1]*P*.72*R(),'per',{p:-.40,r:.94});
    const ag=An?(c%2?{0:['gl0',.9],2:['gh0',.8],4:['gl0',.8],6:['gh0',.6]}:{0:['gl0',.9],2:['gh0',.8],3:['gh0',.6],4:['gl0',.8]}):{0:['gh0',1],2:['gh0',.8],3:['gl0',1],5:['gl0',.8],6:['gl0',.8]};if(ag[p])this.toca(ag[p][0],t,ag[p][1]*G*(An?.26:.32)*R(),'per',{p:-.50});
    if(X>.02){const rr={0:['rr0',1],2:['rr1',.7],4:['rr0',.9],6:['rr1',.55],7:['rr1',.45]}[p];if(rr)this.toca(rr[0],t,rr[1]*X*.42*R(.1),'per',{p:.62})}
    if(K>.02&&p%4===0){const b=(c*2+p/4)%4;if(b!==3||I>.5)this.toca('pa'+n%3,t+(Math.random()-.5)*.01,(.55+.45*this.axe+.2*I)*K*R(.1),'pal')}}
  /* el fondo del menú: un berimbau grave solo, con el caxixi; cada cuatro ciclos se suma alguien, llega el coro y vuelve a quedar el berimbau */
  pTema(n,t){let c=Math.floor(n/8);const p=n%8,V=this.vueltaA;if(c>=32)c=V+(c-32)%(32-V);const m=c*8+p,e=(a,b=99)=>c>=a&&c<b?1:0,solo=c<4||c>=24&&c<28,fin=c===31;
    const F=['D..D.xD.','D.xD..I.','D..D.xD.','DxxD.DI.'][c%4],k=F[p];if(k!=='.'){const v=this.toca(k==='x'?'Bx0':'B'+k+n%2,t,{D:1.05,I:.92,x:.42}[k]*(solo?1:.74),'gra',{p:-.05});this.mono('b',v,t);this.toca('cx'+n%3,t+.003,.26,'per',{p:-.02})}else if(p===2||p===6)this.toca('cX0',t,.26,'per',{p:-.02});
    const g=this.berimbau('g',TOQUES.grande.g,c,p,t,.20+.42*e(4),-.16);if(g)this.golpes.push(g);this.berimbau('m',TOQUES.grande.m,c,p,t,.40*e(8)*(solo?0:1),.34);this.berimbau('v',TOQUES.grande.v,c,p,t,.32*(e(12,24)+e(25)),-.42);
    this.axe=.7;this.bateria(m,t,false,{p:e(4)*(solo?.35:1),a:e(8)*(solo?0:1),g:e(14,24)*.8+e(28)*.8,k:e(12)*(fin?0:1)},0);if((c===16||c===28)&&p===0)this.toca('im0',t,.30,'mod');
    if(c>=16&&c<24)this.coro(m,t,1.05)}
}
const BUSES=[['ber',.80,.28],['gra',.66,.18],['tam',.62,.22],['per',.56,.22],['pal',.46,.40],['coro',.54,.50],['mod',.40,.30]],BUS=Object.fromEntries(BUSES.map(b=>[b[0],b[1]]));

/* ---------- el aparato de sonido */
class Musica{
  constructor(){this.casa=null;this.quiere=()=>true;this.ax=null;this.buf=null;this.son=null;this.ban=null;this.fon=null;this.silencio=false;this.des=undefined;this.cong=undefined;this.via=IOS?'s':'d';this.cal=0;this.largo=false;this.reloj=setInterval(()=>this.agenda(),40)}
  async carga(mp3,mapa){this.son=mapa;const r=await fetch(mp3);if(!r.ok)throw new Error(mp3);const ab=await r.arrayBuffer();const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!O)return;const o=new O(1,44100,44100);this.buf=await new Promise((ok,mal)=>{const p=o.decodeAudioData(ab,ok,mal);if(p&&p.then)p.then(ok,mal)});const d=this.buf.getChannelData(0);let i=0;while(i<30000&&Math.abs(d[i])<.4)i++;this.ini=i<30000?i/this.buf.sampleRate:0}
  /* los nombres de la gente llegan después, en su propio archivo */
  async cargaMas(mp3,mapa,n=1){const r=await fetch(mp3);if(!r.ok)throw new Error(mp3);const ab=await r.arrayBuffer(),O=window.OfflineAudioContext||window.webkitOfflineAudioContext,o=new O(1,44100,44100);const b=await new Promise((ok,mal)=>{const p=o.decodeAudioData(ab,ok,mal);if(p&&p.then)p.then(ok,mal)}),d=b.getChannelData(0);let i=0;while(i<30000&&Math.abs(d[i])<.4)i++;(this.bufs=this.bufs||[])[n]=[b,i<30000?i/b.sampleRate:0];for(const k in mapa)this.son[k]=[mapa[k][0],mapa[k][1],n]}
  _arma(){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;if(navigator.audioSession)try{navigator.audioSession.type='playback'}catch(e){}
    const x=this.ax=new A({latencyHint:'interactive'});this.con=null;this.des=undefined;this.sal=x.createGain();this.sal.gain.value=this.silencio?0:1;this.mus=x.createGain();this.mus.gain.value=1;this.mus.connect(this.sal);
    const c=x.createDynamicsCompressor();c.threshold.value=-13;c.knee.value=8;c.ratio.value=6;c.attack.value=.003;c.release.value=.13;const s=x.createWaveShaper(),N=1025,k=new Float32Array(N);for(let i=0;i<N;i++){const v=(i/(N-1)*2-1)*1.5;k[i]=Math.tanh(v*1.05)*.96}s.curve=k;const pre=x.createGain();pre.gain.value=1/1.5;this.fin=x.createGain();this.fin.gain.value=1;this.sal.connect(c);c.connect(pre);pre.connect(s);s.connect(this.fin);
    const n=Math.floor(x.sampleRate*1.1),b=x.createBuffer(2,n,x.sampleRate);for(let h=0;h<2;h++){const d=b.getChannelData(h);let lp=0;for(let i=0;i<n;i++){const t=i/x.sampleRate;lp+=((Math.random()*2-1)-lp)*.45;d[i]=lp*Math.exp(-t*5.2)*(t<.012?0:1)}}this.rev=x.createConvolver();this.rev.buffer=b;const rg=x.createGain();rg.gain.value=.28;this.rev.connect(rg);rg.connect(this.sal);
    this.bus={};for(const[q,g,e]of[['voz',1.05,.08],['fx',.62,.20]]){const a=x.createGain();a.gain.value=g;a.connect(this.sal);const r=x.createGain();r.gain.value=e;a.connect(r);r.connect(this.rev);this.bus[q]=a}
    for(const q of[this.ban,this.fon])if(q)q.otro?q.otro():q.g=null}
  /* por dónde sale: 'd' directo; 's' por un reproductor de la página, que en iPhone suena aunque esté en silencio;
     'm' directo, con un ambiente de fondo en un reproductor que mantiene abierta la salida de música */
  _conecta(){const x=this.ax,v=this.via;if(this.con!==v){try{this.fin.disconnect()}catch(e){}const a=$('#sal');if(v==='s'&&x.createMediaStreamDestination){this.str=x.createMediaStreamDestination();this.fin.connect(this.str);a.loop=false;a.removeAttribute('src');a.srcObject=this.str.stream}else{this.fin.connect(x.destination);if(v==='m'){a.srcObject=null;a.src='audio/ambiente.mp3';a.loop=true}else{a.pause();a.srcObject=null;a.removeAttribute('src')}}this.con=v;this.falla=0;if(navigator.mediaSession&&window.MediaMetadata)try{navigator.mediaSession.metadata=new MediaMetadata({title:'Séptima Roda, el juego',artist:'Séptima Roda'})}catch(e){}}
    if(v!=='d'){const a=$('#sal');if(a.paused){const p=a.play();if(p&&p.catch)p.then(()=>{this.falla=0}).catch(e=>{if(!this.gesto||e&&e.name==='AbortError')return;if(++this.falla>1){this.via=this.via==='s'?'m':'s';this.con=null}})}}}
  /* el sonido solo puede empezar con un toque del dedo. Si el teléfono lo cortó (una llamada, otro video, cambiar de aplicación) y no vuelve, queda anotado y el próximo toque arma uno nuevo: nunca se queda sin aparato a mitad de camino */
  despierta(ev){this.gesto=!!ev&&(ev.type==='click'||ev.type==='touchend'||ev.type==='keydown');try{const v=this.ax;if(!v||v.state==='closed'||this.mala&&this.gesto){this.mala=false;this._arma();if(v&&v!==this.ax&&v.state!=='closed'){const p=v.close();if(p&&p.catch)p.catch(()=>{})}}const x=this.ax;if(!x)return;if(x.state!=='running'){const p=x.resume();if(p&&p.catch)p.catch(()=>{});const b=x.createBufferSource();b.buffer=x.createBuffer(1,1,22050);b.connect(x.destination);b.start(0);clearTimeout(this.vig);this.vig=setTimeout(()=>{if(this.ax===x&&x.state!=='running'&&!document.hidden)this.mala=true},1800)}this._conecta()}catch(e){console.warn(e);this.mala=true}}
  /* mientras suena la música de otra aplicación, el juego suelta la salida de música y solo pone efectos, que se mezclan con ella */
  acompana(v){if(!!v===!!this.junto)return;this.junto=!!v;if(v){this.viaA=this.via;this.via='d'}else this.via=this.viaA||this.via;this.con=null;if(navigator.audioSession)try{navigator.audioSession.type=v?'ambient':'playback'}catch(e){}this.despierta({type:'click'})}
  cambiaVia(v){this.via=v;this.con=null;this.despierta({type:'click'})}
  descansa(){if(this.ax&&this.ax.state==='running'){const p=this.ax.suspend();if(p&&p.catch)p.catch(()=>{})}const a=$('#sal');if(this.via!=='d'&&!a.paused)a.pause()}
  mudo(v){this.silencio=v;if(this.ax)this.sal.gain.setTargetAtTime(v?0:1,this.ax.currentTime,.02)}
  get suenaYa(){return!!(this.ax&&this.ax.state==='running'&&this.buf)}
  /* todo se mide con el reloj del teléfono; 'des' lo une al reloj del audio, que en algunos equipos avanza a saltos */
  ahora(){return performance.now()/1000}
  une(){if(!this.ax||this.ax.state!=='running'){this.des=undefined;return}const o=this.ahora()-this.ax.currentTime;if(this.des===undefined||Math.abs(o-this.des)>.08)this.des=o;else this.des+=(o-this.des)*.04}
  lat(){return this.des===undefined||!this.ax?0:lim((this.ax.outputLatency||this.ax.baseLatency||0)+(this.con==='s'?.045:0)+this.cal,0,.42)}
  suena(k,t,g,dest,o={}){const m=this.son&&this.son[k];if(!m||!this.buf||!this.ax||this.ax.state!=='running')return null;const B=m[2]?(this.bufs||[])[m[2]]:[this.buf,this.ini];if(!B)return null;if(this.des===undefined)this.une();const x=this.ax,s=x.createBufferSource();s.buffer=B[0];const r=o.r||1;s.playbackRate.value=r;const v=x.createGain();v.gain.value=g;s.connect(v);let f=v;if(o.p&&x.createStereoPanner){const p=x.createStereoPanner();p.pan.value=lim(o.p,-1,1);v.connect(p);f=p}f.connect(dest);const w=Math.max(t===undefined?0:t-this.des,x.currentTime);s.start(w,B[1]+m[0],m[1]);if(o.d)v.gain.setTargetAtTime(0,w+o.d,.03);return v}
  toca(k,t,g=1,bus='fx',o={}){if(!this.bus)return null;return this.suena(k,t,g,this.bus[bus],o)}
  /* la música baja un poco cuando alguien habla */
  dice(k,g=1,t){if(this.junto)return;const m=this.son&&this.son[k];if(!m||!this.ax)return;const w=t===undefined?this.ahora():t;this.toca(k,w,g,'voz');if(this.des===undefined)return;const a=this.mus.gain,c=Math.max(w-this.des,this.ax.currentTime);a.cancelScheduledValues(c);a.setTargetAtTime(.60,c,.03);a.setTargetAtTime(1,c+m[1]*.82,.12)}
  /* ---- canciones */
  empieza(toque,tk,o={}){const v=this.ban,t0=this.ahora()+(o.espera||.25);this.quitaFondo();this.cong=undefined;this.ban=new Banda(this,{toque,tk,t0,solo:o.solo,sinCoro:o.sinCoro,axe:o.axe,pura:o.pura,ins:o.ins});this.ban.base=!!o.base;if(v){v.fin=t0;v.apaga(o.espera?Math.max(o.espera,.2):.12)}this.agenda()}
  /* la canción que trae la persona */
  empiezaReal(o){const v=this.ban;this.quitaFondo();this.cong=undefined;this.ban=o.buf?new BandaReal(this,o):new BandaFuera(this,o);if(v)v.apaga(.3);this.agenda();return this.ban}
  /* las rodas grabadas de la Séptima Roda: cada ciudad tiene la suya, y se trae solo la que va a sonar */
  traeCasa(k){if(this.casa&&this.casa.k===k)return Promise.resolve(this.casa);if(this.pc&&this.pc.k===k)return this.pc.p;const p=this.cargaCasa(`audio/roda${k}.mp3`,`datos/roda${k}.json`).then(R=>{R.k=k;if(this.pc&&this.pc.p===p)this.casa=R;return R});this.pc={k,p};p.catch(()=>{if(this.pc&&this.pc.p===p)this.pc=null});return p}
  async cargaCasa(mp3,mapa){const[r,q]=await Promise.all([fetch(mp3),fetch(mapa)]);if(!r.ok||!q.ok)throw new Error(mp3);const R=await q.json(),ab=await r.arrayBuffer(),O=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!O)return;const o=new O(1,44100,44100),b=await new Promise((ok,mal)=>{const p=o.decodeAudioData(ab,ok,mal);if(p&&p.then)p.then(ok,mal)}),d=b.getChannelData(0);let i=0;while(i<30000&&Math.abs(d[i])<.4)i++;R.buf=b;R.ini=i<30000?i/b.sampleRate:0;return R}
  empiezaCasa(o={}){const v=this.ban,n=o.intro||0;o={...o,k0:(o.k0===undefined?this.casa.i[0]:o.k0)-n};this.quitaFondo();this.cong=undefined;this.ban=new BandaCasa(this,{...o,t0:this.ahora()+(o.espera||.25)});if(v)v.apaga(o.espera?Math.max(o.espera,.2):.12);this.agenda();return this.ban}
  /* el cantador entra fuerte por n ciclos, desde donde empieza su verso */
  canta(n){const b=this.ban;if(b&&(!b.real||b.casa))b.canto=Math.floor(b.n/8)+n}
  get real(){return this.ban&&this.ban.real?this.ban:null}
  tema(o={}){const v=this.ban;if(this.junto)o={...o,vol:0};if(v&&v.tema&&v.corre&&!o.nuevo){v.volumen((o.vol===undefined?1:o.vol)*(v.casa?.78:1));return}this.quitaFondo();this.cong=undefined;if(this.casa&&this.quiere()){this.ban=new BandaCasa(this,{tema:true,vol:(o.vol===undefined?1:o.vol)*.78,espera:o.espera||.12,intro:o.desde===0?4:0,k0:this.casa.i[o.desde===0?0:1],sigue:v&&v.casa&&v.corre&&!o.espera?v:null});if(v)v.apaga(o.cruce||.5);this.agenda();return}const c=o.desde||0;this.ban=new Banda(this,{tema:true,tk:'e',t0:this.ahora()+(o.espera||.12)-c*TEMPO.e,n:c*8,vol:o.vol,axe:.6});if(v)v.apaga(o.cruce||.5);this.agenda()}
  baja(v,s=.15){if(this.ban)this.ban.volumen(v,s)}
  quitaFondo(){if(this.fon){this.fon.apaga(.3);this.fon=null}}
  get Tc(){const b=this.ban;return b?(b.real?b.TcEn(this.ahora()-b.t0):b.Tc):1.2} get T(){return this.ban?this.ban.T:TOQUES.angola} get golpes(){return this.ban?this.ban.golpes:[]} get corre(){return!!(this.ban&&this.ban.corre)}
  get axe(){return this.ban?this.ban.axe:.5} set axe(v){if(this.ban)this.ban.axe=v} get solo(){return!!(this.ban&&this.ban.solo)} set solo(v){if(this.ban)this.ban.solo=v} get arco(){return this.ban?this.ban.arco:0} set arco(v){if(this.ban)this.ban.arco=v}
  ciclo(){const b=this.ban;if(!b)return 0;const t=(this.cong!==undefined?this.cong:this.ahora())-b.t0-(b.fuera?0:this.lat());return b.real?b.cicloEn(t):t/b.Tc}
  /* en pausa el juego se detiene, pero la música sigue sonando de lejos */
  congela(){const b=this.ban;if(this.cong!==undefined||!b)return;this.cong=this.ahora();b.corre=false;b.volumen(0,.06);if(b.real)setTimeout(()=>{if(this.cong!==undefined)b.para()},200);if(b.casa){this.fon=new BandaCasa(this,{sigue:b,sordo:true,vol:this.junto?0:.62});return}this.fon=new Banda(this,{tema:true,tk:'e',t0:this.ahora()+.12-8*TEMPO.e,n:64,sordo:true,vol:this.junto?0:.62})}
  sigue(){const b=this.ban;if(this.cong===undefined)return;this.quitaFondo();if(b&&b.fuera){const p=Math.floor((this.ahora()-this.cong)/b.per);b.i0+=p;b.corre=true;b.kb=0}else if(b&&b.real){b.para();b.t0+=this.ahora()-this.cong+.30;b.desde=this.cong+.0-(b.t0-(this.ahora()-this.cong+.30));b.corre=true;b.volumen(1,.05)}else if(b){b.t0+=this.ahora()-this.cong+.05;b.corre=true;b.volumen(1,.03);b.n=Math.max(0,Math.ceil((this.ahora()-b.t0)/b.Tc*8));b.golpes=[]}this.cong=undefined;this.agenda()}
  agenda(){this.une();const n=this.ahora(),pre=this.largo?1.3:.30;for(const b of[this.ban,this.fon]){if(!b||!b.corre)continue;if(b.real){b.sigue(n);while(b.golpes.length&&b.golpes[0].t<n-1)b.golpes.shift();continue}const q=b.Tc/8;if(b.t0+b.n*q<n-.3)b.n=Math.ceil((n-b.t0)/q);while(b.t0+b.n*q<n+pre){b.pulso(b.n,b.t0+b.n*q);b.n++}while(b.golpes.length&&b.golpes[0].t<n-1)b.golpes.shift()}}
}
