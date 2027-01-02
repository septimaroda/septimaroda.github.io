'use strict';
/* Pocos botones y grandes: a la izquierda, moverse y esquivar; a la derecha golpe, rasteira y floreo. El truco aparece recién cuando está cargado.
   Un toque tira siempre lo que dice el botón. Al deslizar el dedo desde ahí se abre la rueda: cada movimiento tiene su lado, siempre el mismo, y el que se elige queda puesto en el botón.
   Quien prefiera los diez botones de siempre los vuelve a poner en la pausa. */
Object.assign(TXT.es,{pe:'Esquiva',pg:'Golpe',pr:'Rasteira',pf:'Floreo',pt:'¡Poder!',cad:'Combinación',tipT:'Elige la patada',tip:'Desliza el dedo desde el botón y se abre la rueda',tipMT:'Camina',tipM:'Arrastra el botón azul. Con un toque, esquivas',elig:'Elige',nose:'Todavía no la aprende',otros:'Ver otros',lejos:'¡Lejos!',acerca:'Muy lejos: acércate',yala:'Ya la conoce: cambia de patada',botones:'Botones',bp:'Pocos',bt:'Todos'});
Object.assign(TXT.pt,{pe:'Esquiva',pg:'Golpe',pr:'Rasteira',pf:'Floreio',pt:'Poder!',cad:'Combinação',tipT:'Escolha o golpe',tip:'Deslize o dedo a partir do botão e a roda se abre',tipMT:'Caminhe',tipM:'Arraste o botão azul. Com um toque, você esquiva',elig:'Escolha',nose:'Ainda não aprendeu',otros:'Ver outros',lejos:'Longe!',acerca:'Muito longe: chegue perto',yala:'Ele já conhece: mude o golpe',botones:'Botões',bp:'Poucos',bt:'Todos'});
const pocos=()=>G.bot!=='t'||!!(J&&J.tuto),tipoDe=g=>SALTOS[g]?'f':!GOLPES[g]?'':GOLPES[g].tipo==='barrida'?'r':'g';
const ponGrande=(e,i)=>{const p=(i%9)*12.5+'% '+Math.floor(i/9)*20+'%';if(e.style.backgroundPosition!==p)e.style.backgroundPosition=p};
/* la rueda, desde arriba y en el sentido del reloj: los martelos, los giros, los rectos y las medias lunas van juntos. En los floreos hay dos o tres por lado */
const RUEDA={g:['martelo','rodado','arco','gancho','solta','compasso','costas','bencao','chapa','frente','queixada','armada'],r:['tesoura','banda','rasteira'],
 f:[['mortal','pirueta'],['parafuso','dupla'],['seca','helico'],['mariposa','lua'],['raiz','sdobrado'],['batido','semmao'],['role','troca'],['rins','relogio','piaocab'],['piao','moinho','banan'],['au','aufe'],['macaco','macalat'],['bandeira','aucostas']]},
 PARTE={g:'martelo',r:'rasteira',f:'macaco'};
const NOMESQ={izq:'izq',der:'der',abajo:'coc',arriba:'au'};
/* un consejo corto, abajo a la izquierda, donde no tapa la jugada */
const letrero=(a,b)=>{const o=$('#paraq');o.style.bottom='';o.children[0].textContent=a;o.children[1].textContent=b;o.classList.remove('on','lar');void o.offsetWidth;o.classList.add('on','lar');J.pqT=performance.now()};
const Pocos={b:null,q:new Map(),fan:null,pag:0,
 /* ---------- armar */
 arma(){const o=$('#poc');if(!this.b){this.b={};o.innerHTML='<div id="cad" aria-hidden="true"><small></small><div></div></div><div id="viene" aria-live="polite"></div>'+['e','g','r','f','t'].map(t=>`<button data-p="${t}"><em><i></i><u></u></em><b></b></button>`).join('')+'<div id="fan" hidden></div>';
   for(const x of $$('#poc>button')){const t=x.dataset.p;this.b[t]={o:x,i:x.querySelector('i'),u:x.querySelector('u'),b:x.querySelector('b')};
     x.addEventListener('pointerdown',e=>this.baja(t,e));x.addEventListener('pointermove',e=>this.mueve(t,e));for(const n of['pointerup','pointercancel'])x.addEventListener(n,e=>this.sube(t,e));x.addEventListener('contextmenu',e=>e.preventDefault());x.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();if(!e.repeat)this.tecla(t)}})}
   $('#fan').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const b=e.target.closest('button');if(!b)return;if(b.dataset.o){clic();this.pag++;this.llena(this.fan);return}this.elige(b.dataset.g)});
   document.addEventListener('pointerdown',e=>{if(this.fan&&!e.target.closest('#fan,#poc'))this.cierra()},true)}
  $('#ctl').classList.toggle('po',pocos());this.q.clear();this.cierra();Mando.suelta();for(const t of'egrft')this.b[t].b.textContent=T('p'+t);$('#cad small').textContent=T('cad');this.gv=undefined;this.guia(null);this.muestra(J.modo==='lec'?'e':'');this.pinta();this.truco();if(J.tuto)Tuto.pinta()},
 /* de cada tipo, todos los que sabe tu jugador. En el juego de Angola, los de Angola */
 lista(t){const S=J.angola?[...ANG,...faDe(yo.quien)]:sabe(yo.quien);/* si el otro teléfono tiene el juego antiguo, no conoce la banda */const vi=J.lin&&LIN.m&&!LIN.m.d;return[...new Set(S)].filter(g=>tipoDe(g)===t&&!(vi&&g==='banda'))},
 /* lo que saldrá: siempre lo mismo, lo último que elegiste */
 sigue(t){const L=this.lista(t);if(!L.length)return null;const k=(G.bo||{})[t];return L.includes(k)?k:L.includes(PARTE[t])?PARTE[t]:L[0]},
 queda(t,g){(G.bo=G.bo||{})[t]=g;guarda()},
 /* ---------- pintar */
 pinta(){if(!this.b||!pocos())return;const r=J.reto,en=J.modo==='roda'&&r,s=en&&G.ayu?tipoDe(r.L[r.p]):null;for(const t of'grf'){const b=this.b[t],g=this.sigue(t);b.o.classList.toggle('no',!g);b.o.classList.toggle('va',s===t);b.o.classList.toggle('dom',(s||'g')===t);if(!g)continue;ponGrande(b.i,ICM[g]);/* en la lección se llama por su tipo, como dice el mestre */const n=J.tuto?T('p'+t):nomCorto(g);if(b.b.textContent!==n)b.b.textContent=n;b.o.setAttribute('aria-label',T('p'+t)+': '+nomMov(g))}
  const c=$('#cad');c.classList.toggle('on',!!en);if(en){const h=r.L.map((g,i)=>`<i class="${tipoDe(g)}${i<r.p?' ok':i===r.p?' va':''}"></i>`).join('');if(c.dataset.h!==h){c.dataset.h=h;c.lastElementChild.innerHTML=h}}},
 truco(){if(!this.b)return;const f=J.modo!=='lec'&&J.arco>=1,b=this.b.t,g=trucoAhora();ponGrande(b.i,ICM[g]);b.o.classList.toggle('lista',f);b.o.setAttribute('aria-label',T('esp')+': '+nomMov(g))},
 /* cuando viene un golpe, el botón muestra con qué se esquiva */
 guia(L){if(!this.b)return;const v=!!L,d=v?L[0]:'abajo',b=this.b.e;if(this.gv===v&&this.gd===d)return;this.gv=v;this.gd=d;$('#poc').classList.toggle('guia',v);b.o.classList.toggle('va',v);ponGrande(b.i,ESQ[d]);b.b.textContent=v?NOMBRE[NOMESQ[d]]:T('pe');b.o.setAttribute('aria-label',b.b.textContent)},
 /* el nombre del golpe que viene, justo sobre el botón con que se esquiva */
 viene(g,es){const o=$('#viene');if(!o)return;o.textContent=nomMov(g);o.className='on'+(es?' es':'');this.vi=performance.now()},
 anillo(L,u){if(!this.b)return;const r=this.b.e.u,on=L&&u>0&&u<1.12;r.style.opacity=on?(u<1?.25+.75*u:Math.max(0,1-(u-1)*9)):0;if(on)r.style.transform=`scale(${mez(1.75,1,Math.min(u,1))})`},
 /* ---------- tocar */
 baja(t,e){e.preventDefault();e.stopPropagation();if(J.tuto){Tuto.toco(t);if(!Tuto.deja(t))return}const b=this.b[t].o;b.classList.add('pulsa');const q={t,c:M.ciclo()-J.desf,x:e.clientX,y:e.clientY,g:null};
  /* si viene un golpe, el azul esquiva al tocarlo. Si no viene nada, se espera: puede ser un toque o que te quieras mover */
  if(t==='e'){if(J.at&&!J.at.res||!Mando.vale()||!corre()){this.esquiva();return}this.q.set(e.pointerId,q);try{b.setPointerCapture(e.pointerId)}catch(x){}return}
  if(this.fan)this.cierra();if(!corre())return;if(t==='t'){ataca(null,M.ciclo()-J.desf,true);siguePulso();return}
  q.k=setTimeout(()=>{if(this.q.get(e.pointerId)===q&&!this.fan)this.abre(t)},300);this.q.set(e.pointerId,q);try{b.setPointerCapture(e.pointerId)}catch(x){}},
 mueve(t,e){const q=this.q.get(e.pointerId);if(!q)return;const dx=e.clientX-q.x,dy=e.clientY-q.y,d=Math.hypot(dx,dy);
  if(t==='e'){if(d>11||q.m){q.m=1;Mando.pon(dx,dy)}return}
  if(!this.fan&&d>15)this.abre(t);if(this.fan===t){const L=this.ran,n=L.length,k=d>15?Math.round(Math.atan2(dx,-dy)/(2*Math.PI)*n+n)%n:-1;this.apunta(k);q.g=k<0?null:L[k]}},
 sube(t,e){const q=this.q.get(e.pointerId);this.b[t].o.classList.remove('pulsa');if(!q)return;this.q.delete(e.pointerId);clearTimeout(q.k);
  if(t==='e'){const m=q.m;Mando.suelta();if(!m&&e.type!=='pointercancel')this.esquiva();return}
  if(e.type==='pointercancel'){this.cierra();return}if(this.fan===t){if(q.g)this.elige(q.g.g,q.c);return}this.tira(t,q.c)},
 tecla(t){if(J.tuto){Tuto.toco(t);if(!Tuto.deja(t))return}const b=this.b[t].o;b.classList.add('pulsa');setTimeout(()=>b.classList.remove('pulsa'),110);if(t==='e')this.esquiva();else if(corre()){if(t==='t'){ataca(null,M.ciclo()-J.desf,true);siguePulso()}else this.tira(t,M.ciclo()-J.desf)}},
 /* el pulso se mide cuando el dedo toca, no cuando se levanta */
 tira(t,c0){if(!corre())return;const g=this.sigue(t);if(!g)return;const c=M.ciclo()-J.desf;ataca(g,c,false,calidad(c-c0<.6?c0:c));siguePulso();this.pinta()},
 esquiva(){if(!corre())return;const a=J.at;presiona(a&&!a.res?a.mejor[al(a.mejor.length)]:['abajo','izq','der'][al(3)])},
 /* ---------- la rueda */
 /* qué va en cada lado. Lo que todavía no sabe tu jugador se ve con candado; en los floreos, de los dos o tres de un lado sale el que más usas */
 ranuras(t){const S=new Set(this.lista(t)),mi=new Set((ficha(yo.quien).mios||[]));let L=RUEDA[t].map(x=>{const A=[].concat(x).filter(g=>!J.angola||S.has(g));if(!A.length)return null;const P=A.filter(g=>S.has(g)).sort((a,b)=>mi.has(b)-mi.has(a)),g=P.length?P[this.pag%P.length]:A[0];return{g,ok:S.has(g),n:P.length}});if(J.angola||t==='r')L=L.filter(x=>x);return L.map(x=>x||{g:null})},
 llena(t){const o=$('#fan'),L=this.ran=this.ranuras(t),n=L.length,s=this.sigue(t),R=n>6?41:36;o.className=t+(n>6?' mu':'');o.innerHTML=L.map((x,i)=>{if(!x.g)return'';const a=i/n*2*Math.PI;return`<button data-g="${x.g}" class="${x.g===s?'hoy':''}${x.ok?'':' falta'}" style="left:${(50+R*Math.sin(a)).toFixed(1)}%;top:${(50-R*Math.cos(a)).toFixed(1)}%"><em><i></i></em><span>${nomCorto(x.g)}</span></button>`}).join('')+`<div id="eje" aria-live="polite"><b></b><small></small>${L.some(x=>x.n>1)?`<button data-o="1">${T('otros')}</button>`:''}</div>`;$$('#fan [data-g]').forEach(b=>ponGrande(b.querySelector('i'),ICM[b.dataset.g]));this.ap=undefined;this.apunta(-1)},
 abre(t){if(!corre()||J.tuto||!this.lista(t).length)return;this.fan=t;this.fh=performance.now();this.llena(t);$('#fan').hidden=false;$('#poc').classList.add('elige');M.toca('ui0',M.ahora(),.3);clearTimeout(this.kf);this.kf=setTimeout(()=>this.cierra(),9000);if(!(G.tip>4)){G.tip=5;guarda()}},
 /* lo que está señalado: su nombre al medio y para qué sirve */
 apunta(k){if(k===this.ap)return;this.ap=k;const x=k>=0?this.ran[k]:null,g=x&&x.g,e=$('#eje');if(!e)return;$$('#fan [data-g]').forEach(b=>b.classList.toggle('va',b.dataset.g===g));e.children[0].textContent=g?nomMov(g):T('elig');e.children[1].textContent=g?(x.ok?Contacto.texto(g):T('porAp')):'';if(g)M.toca('ui0',M.ahora(),.16)},
 cierra(){if(!this.fan)return;this.fan=null;clearTimeout(this.kf);$('#fan').hidden=true;$('#poc').classList.remove('elige')},
 elige(g,c0){const t=tipoDe(g),ok=this.lista(t).includes(g);this.cierra();if(!ok){M.toca('ui1',M.ahora(),.3);letrero(nomMov(g),T('nose'));return}this.queda(t,g);if(!corre()){this.pinta();return}const c=M.ciclo()-J.desf;ataca(g,c,false,c0!==undefined&&c-c0<.6?calidad(c0):undefined);siguePulso();this.pinta()},
 /* ---------- en cada cuadro */
 cuadro(c){if(!this.b||!pocos())return;if(this.vi){const h=performance.now()-this.vi;if(h>2200||h>420&&(!J.at||J.at.res)){this.vi=0;$('#viene').classList.remove('on')}}const q=!!J.quieto;if(q!==this.qu){this.qu=q;$('#poc').classList.toggle('qu',q);if(q)this.cierra()}const r=J.reto;if(r&&r.p>0&&c-r.c>plazo()){r.p=0;this.pinta()}
  /* mientras se elige, todo va en cámara lenta. En línea no: el otro sigue jugando */if(this.fan){if(!J.lin&&performance.now()-this.fh>170)J.lento=Math.max(J.lento||0,performance.now()+70);if(J.quieto||J.modo!=='roda')this.cierra()}
  /* las primeras veces, dos recordatorios: que se puede elegir la patada y que se puede caminar */if(J.modo==='roda'&&!J.tuto&&!J.lin&&!J.quieto&&!J.at&&!J.resp&&!this.fan){const d=this.di|0;if(c>9&&d<1&&!(G.tip>4)){this.di=1;G.tip=Math.max(G.tip|0,2)+1;guarda();letrero(T('tipT'),T('tip'))}else if(c>19&&d<2&&!(G.tipM>2)){this.di=2;G.tipM=(G.tipM|0)+1;guarda();letrero(T('tipMT'),T('tipM'))}}},
 muestra(l){$('#poc').dataset.l=l||''}
};
/* ================= mover al personaje: el dedo lleva a tu jugador por la roda. Si te alejas a tiempo, el golpe no alcanza a llegar; el otro te sigue, así que no se puede arrancar para siempre.
   x, y: hacia dónde va el dedo, de -1 a 1; r: cuánto más lejos quedas que de costumbre; a: cuánto lo has rodeado; s: cuánto avanzó él */
const Mando={x:0,y:0,r:0,a:0,s:0,sep:1.5,vivo:0,
 vale:()=>J.modo==='roda'&&!J.lin&&!J.tuto&&!J.quieto&&!J.pausa,
 pon(dx,dy){const d=Math.hypot(dx,dy),k=Math.min(d/40,1)/(d||1);this.x=dx*k;this.y=dy*k;const b=Pocos.b&&Pocos.b.e.o;if(b){b.classList.add('anda');b.style.setProperty('--mx',(this.x*17).toFixed(1)+'px');b.style.setProperty('--my',(this.y*17).toFixed(1)+'px')}},
 suelta(){this.x=this.y=0;const b=Pocos.b&&Pocos.b.e.o;if(b&&b.classList.contains('anda')){b.classList.remove('anda');b.style.removeProperty('--mx');b.style.removeProperty('--my')}},
 /* en cada cuadro, antes de ubicar a los dos */
 paso(dt,an){const on=this.vale(),x=on?this.x:0,y=on?this.y:0,t=yo.act&&yo.act.t,k=abajo(yo)||t==='salto'||t==='au'?0:t==='golpe'?.35:1;
  if((x||y)&&k){const A=an+this.a,u=[Math.sin(A),-Math.cos(A)],f=x*u[0]+y*u[1],l=-(x*Math.cos(A)+y*Math.sin(A));this.r=lim(this.r-f*1.45*k*dt,-.24,1.10);this.a=lim(this.a+l*1.0*k*dt,-.62,.56);this.vivo=1}
  else{this.r*=Math.exp(-dt*(on?.9:3));this.a*=Math.exp(-dt*(on?.45:3));this.vivo*=Math.exp(-dt*1.2)}
  this.s+=(lim(this.r-.30,0,.78)-this.s)*(1-Math.exp(-dt*(this.r>.3?.95:2.4)));if(!on&&Math.abs(this.r)+Math.abs(this.a)+this.s<.004)this.r=this.a=this.s=0},
 /* los dos puntos donde se paran, con lo que has caminado */
 aplica(m0,m1,an,sep){this.sep=sep;if(!this.r&&!this.a&&!this.s)return;const A=an+this.a,u=[Math.sin(A),-Math.cos(A)],D=sep+this.r,x=m1[0],z=m1[2];m0[0]=x-u[0]*D;m0[2]=z-u[1]*D;m1[0]=x-u[0]*this.s;m1[2]=z-u[1]*this.s;const h=Math.hypot(m0[0],m0[2]-.1),H=1.75;if(h>H){m0[0]*=H/h;m0[2]=.1+(m0[2]-.1)*H/h}},
 lejos(){return this.vale()&&this.r>.25&&Math.hypot(yo.pos[0]-el.pos[0],yo.pos[2]-el.pos[2])>this.sep+.40}
};
/* cuánto espera la combinación entre un movimiento y otro */
const plazo=()=>pocos()?6.5:4.2;
function ponBotones(){G.bot=pocos()?'t':'p';guarda();pintaMenu();if(J.equipo&&!$('#hud').hidden){armaMandos();pintaReto()}}
