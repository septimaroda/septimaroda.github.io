'use strict';
/* Pocos botones y grandes: a la izquierda esquivas; a la derecha golpe, rasteira y floreo. El truco aparece recién cuando está cargado.
   Un toque tira lo que muestra el botón, y el botón pasa al siguiente movimiento. Si se deja apretado, se abren todos los de ese tipo para elegir.
   Quien prefiera los diez botones de siempre los vuelve a poner en la pausa. */
Object.assign(TXT.es,{pe:'Esquiva',pg:'Golpe',pr:'Rasteira',pf:'Floreo',pt:'¡Poder!',cad:'Combinación',tip:'Deja apretado un botón y elige qué tirar',botones:'Botones',bp:'Pocos',bt:'Todos'});
Object.assign(TXT.pt,{pe:'Esquiva',pg:'Golpe',pr:'Rasteira',pf:'Floreio',pt:'Poder!',cad:'Combinação',tip:'Segure um botão e escolha o que lançar',botones:'Botões',bp:'Poucos',bt:'Todos'});
const pocos=()=>G.bot!=='t'||!!(J&&J.tuto),tipoDe=g=>SALTOS[g]?'f':!GOLPES[g]?'':GOLPES[g].tipo==='barrida'?'r':'g';
const ponGrande=(e,i)=>{const p=(i%9)*12.5+'% '+Math.floor(i/9)*20+'%';if(e.style.backgroundPosition!==p)e.style.backgroundPosition=p};
const NOMESQ={izq:'izq',der:'der',abajo:'coc',arriba:'au'};
const Pocos={b:null,i:{g:0,r:0,f:0},q:new Map(),fan:null,
 /* ---------- armar */
 arma(){const o=$('#poc');if(!this.b){this.b={};o.innerHTML='<div id="cad" aria-hidden="true"><small></small><div></div></div><div id="viene" aria-live="polite"></div>'+['e','g','r','f','t'].map(t=>`<button data-p="${t}"><em><i></i><u></u></em><b></b></button>`).join('')+'<div id="fan" hidden></div>';
   for(const x of $$('#poc>button')){const t=x.dataset.p;this.b[t]={o:x,i:x.querySelector('i'),u:x.querySelector('u'),b:x.querySelector('b')};
     x.addEventListener('pointerdown',e=>this.baja(t,e));x.addEventListener('pointermove',e=>this.mueve(e));for(const n of['pointerup','pointercancel'])x.addEventListener(n,e=>this.sube(t,e));x.addEventListener('contextmenu',e=>e.preventDefault());x.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();if(!e.repeat)this.tecla(t)}})}
   $('#fan').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const b=e.target.closest('button');if(b)this.elige(b.dataset.g)});
   document.addEventListener('pointerdown',e=>{if(this.fan&&!e.target.closest('#fan,#poc'))this.cierra()},true)}
  $('#ctl').classList.toggle('po',pocos());this.q.clear();this.cierra();this.i={g:0,r:0,f:0};for(const t of'egrft')this.b[t].b.textContent=T('p'+t);$('#cad small').textContent=T('cad');this.gv=undefined;this.guia(null);this.muestra(J.modo==='lec'?'e':'');this.pinta();this.truco();if(J.tuto)Tuto.pinta()},
 /* de cada tipo, los que elegiste en «Mis movimientos»; si no hay ninguno, los que sabe tu jugador */
 lista(t){const L=(J.mov||[]).filter(g=>g&&tipoDe(g)===t);if(L.length)return L;return(J.angola?ANG:sabe(yo.quien)).filter(g=>tipoDe(g)===t)},
 /* lo que saldrá: primero lo que pide la combinación, después van rotando */
 sigue(t){const L=this.lista(t);if(!L.length)return null;const r=J.reto,s=r&&J.modo==='roda'?r.L[r.p]:null;if(s&&tipoDe(s)===t)return s;const H=J.hist||[],u=H.length?H[H.length-1].g:null;let k=this.i[t]%L.length;if(L[k]===u&&L.length>1)k=(k+1)%L.length;return L[k]},
 pasa(t,g){const L=this.lista(t),k=L.indexOf(g);if(k>=0)this.i[t]=k+1},
 /* ---------- pintar */
 pinta(){if(!this.b||!pocos())return;const r=J.reto,en=J.modo==='roda'&&r,s=en&&G.ayu?tipoDe(r.L[r.p]):null;for(const t of'grf'){const b=this.b[t],g=this.sigue(t);b.o.classList.toggle('no',!g);b.o.classList.toggle('va',s===t);b.o.classList.toggle('dom',(s||'g')===t);if(!g)continue;ponGrande(b.i,ICM[g]);b.o.setAttribute('aria-label',T('p'+t)+': '+nomMov(g))}
  const c=$('#cad');c.classList.toggle('on',!!en);if(en){const h=r.L.map((g,i)=>`<i class="${tipoDe(g)}${i<r.p?' ok':i===r.p?' va':''}"></i>`).join('');if(c.dataset.h!==h){c.dataset.h=h;c.lastElementChild.innerHTML=h}}},
 truco(){if(!this.b)return;const f=J.modo!=='lec'&&J.arco>=1,b=this.b.t,g=trucoAhora();ponGrande(b.i,ICM[g]);b.o.classList.toggle('lista',f);b.o.setAttribute('aria-label',T('esp')+': '+nomMov(g))},
 /* cuando viene un golpe, el botón muestra con qué se esquiva */
 guia(L){if(!this.b)return;const v=!!L,d=v?L[0]:'abajo',b=this.b.e;if(this.gv===v&&this.gd===d)return;this.gv=v;this.gd=d;$('#poc').classList.toggle('guia',v);b.o.classList.toggle('va',v);ponGrande(b.i,ESQ[d]);b.b.textContent=v?NOMBRE[NOMESQ[d]]:T('pe');b.o.setAttribute('aria-label',b.b.textContent)},
 /* el nombre del golpe que viene, justo sobre el botón con que se esquiva */
 viene(g,es){const o=$('#viene');if(!o)return;o.textContent=nomMov(g);o.className='on'+(es?' es':'');this.vi=performance.now()},
 anillo(L,u){if(!this.b)return;const r=this.b.e.u,on=L&&u>0&&u<1.12;r.style.opacity=on?(u<1?.25+.75*u:Math.max(0,1-(u-1)*9)):0;if(on)r.style.transform=`scale(${mez(1.75,1,Math.min(u,1))})`},
 /* ---------- tocar */
 baja(t,e){e.preventDefault();e.stopPropagation();if(J.tuto){Tuto.toco(t);if(!Tuto.deja(t))return}const b=this.b[t].o;b.classList.add('pulsa');if(t==='e'){this.esquiva();return}if(this.fan)this.cierra();if(!corre())return;if(t==='t'){ataca(null,M.ciclo()-J.desf,true);siguePulso();return}
  const q={t,c:M.ciclo()-J.desf,k:setTimeout(()=>{if(this.q.get(e.pointerId)===q)this.abre(t)},270)};this.q.set(e.pointerId,q);try{b.setPointerCapture(e.pointerId)}catch(x){}},
 mueve(e){if(!this.fan||!this.q.has(e.pointerId))return;const b=this.bajo(e);$$('#fan button').forEach(x=>x.classList.toggle('va',x===b))},
 sube(t,e){const q=this.q.get(e.pointerId);this.b[t].o.classList.remove('pulsa');if(!q)return;this.q.delete(e.pointerId);clearTimeout(q.k);if(e.type==='pointercancel')return;if(this.fan===t){const b=this.bajo(e);if(b)this.elige(b.dataset.g);return}this.tira(t,q.c)},
 bajo(e){const x=document.elementFromPoint(e.clientX,e.clientY);return x&&x.closest('#fan button')},
 tecla(t){if(J.tuto){Tuto.toco(t);if(!Tuto.deja(t))return}const b=this.b[t].o;b.classList.add('pulsa');setTimeout(()=>b.classList.remove('pulsa'),110);if(t==='e')this.esquiva();else if(corre()){if(t==='t'){ataca(null,M.ciclo()-J.desf,true);siguePulso()}else this.tira(t,M.ciclo()-J.desf)}},
 /* el pulso se mide cuando el dedo toca, no cuando se levanta */
 tira(t,c0){if(!corre())return;const g=this.sigue(t);if(!g)return;this.pasa(t,g);const c=M.ciclo()-J.desf;ataca(g,c,false,calidad(c-c0<.6?c0:c));siguePulso();this.pinta()},
 esquiva(){if(!corre())return;const a=J.at;presiona(a&&!a.res?a.mejor[al(a.mejor.length)]:['abajo','izq','der'][al(3)])},
 /* ---------- elegir uno */
 abre(t){const L=this.lista(t);if(L.length<2||!corre()||J.tuto)return;this.fan=t;const o=$('#fan'),s=this.sigue(t);o.innerHTML=L.map(g=>`<button data-g="${g}" class="${g===s?'hoy':''}"><em><i></i></em><span>${nomCorto(g)}</span></button>`).join('');$$('#fan button').forEach(b=>ponGrande(b.querySelector('i'),ICM[b.dataset.g]));o.className=t+(L.length>6?' mu':'');o.hidden=false;M.toca('ui0',M.ahora(),.3);clearTimeout(this.kf);this.kf=setTimeout(()=>this.cierra(),6500);if(!(G.tip>2)){G.tip=3;guarda()}},
 cierra(){if(!this.fan)return;this.fan=null;clearTimeout(this.kf);$('#fan').hidden=true},
 elige(g){const t=tipoDe(g);this.cierra();if(!corre())return;this.pasa(t,g);ataca(g,M.ciclo()-J.desf,false);siguePulso();this.pinta()},
 /* ---------- en cada cuadro */
 cuadro(c){if(!this.b||!pocos())return;if(this.vi){const h=performance.now()-this.vi;if(h>2200||h>420&&(!J.at||J.at.res)){this.vi=0;$('#viene').classList.remove('on')}}const q=!!J.quieto;if(q!==this.qu){this.qu=q;$('#poc').classList.toggle('qu',q);if(q)this.cierra()}const r=J.reto;if(r&&r.p>0&&c-r.c>plazo()){r.p=0;this.pinta()}
  /* las primeras veces, un recordatorio de que se puede elegir */if(J.modo==='roda'&&!J.tuto&&!J.lin&&!(G.tip>1)&&c>9&&!this.di&&!J.at){this.di=1;G.tip=(G.tip||0)+1;guarda();$('#paraq').classList.remove('on');aviso(T('tip'))}},
 muestra(l){$('#poc').dataset.l=l||''}
};
/* cuánto espera la combinación entre un movimiento y otro */
const plazo=()=>pocos()?6.5:4.2;
function ponBotones(){G.bot=pocos()?'t':'p';guarda();pintaMenu();if(J.equipo&&!$('#hud').hidden){armaMandos();pintaReto()}}
