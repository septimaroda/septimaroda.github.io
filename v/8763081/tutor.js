'use strict';
/* La primera lección, jugando: el mismo compañero, los mismos botones y la misma cámara de la roda.
   Un globo corto dice qué hacer, una mano muestra dónde y los botones aparecen de a uno. La primera patada viene en cámara lenta
   y se detiene hasta que la persona toca. Si después se equivoca, la siguiente la vuelve a esperar: nadie se queda pegado. */
Object.assign(TXT.es,{tMira:'Te va a tirar una patada. Mira.',tAhora:'¡Ahora! Toca el botón azul.',tEso:'¡Eso! Ni te rozó.',tOtra:'Ahora más rápido. Toca cuando se cierre el anillo.',tPronto:'Muy pronto. Calma, ahora te espero.',tTarde:'Se te pasó. Otra vez, y ahora te espero.',tMuy:'¡Muy bien! Ahora atacas tú.',tToca:'Toca {0} cuando se cierre el anillo.',tLlego:'¡Justo! En el pulso pega más fuerte.',tLlego1:'Le llegó. Justo en el anillo pega más fuerte.',tBota:'Ahora, al suelo. Toca {0}.',tSuelo:'¡Al suelo! Eso vale doble.',tBajo:'Ahora por abajo. Toca {0}.',tHecho:'¡Bien hecho!',tLuce:'Luce tu juego. Toca {0}.',tCarga:'Cada acierto va cargando tu poder.',tPoder:'Está lleno. ¡Toca tu poder!',tFin:'Ya sabes jugar. ¡A la roda!',tIr:'Entrar a la roda',tDom:'Practica el pulso'});
Object.assign(TXT.pt,{tMira:'Vem um chute aí. Fica de olho.',tAhora:'Agora! Toque no botão azul.',tEso:'Isso! Nem encostou.',tOtra:'Agora mais rápido. Toque quando o anel fechar.',tPronto:'Cedo demais. Calma, agora eu espero.',tTarde:'Passou. De novo, e agora eu espero.',tMuy:'Muito bem! Agora é você que ataca.',tToca:'Toque em {0} quando o anel fechar.',tLlego:'Na hora! No pulso bate mais forte.',tLlego1:'Acertou. Bem no anel, bate mais forte.',tBota:'Agora, no chão. Toque em {0}.',tSuelo:'No chão! Isso vale em dobro.',tBajo:'Agora por baixo. Toque em {0}.',tHecho:'Muito bem!',tLuce:'Mostre o seu jogo. Toque em {0}.',tCarga:'Cada acerto vai carregando o seu poder.',tPoder:'Encheu. Toque no seu poder!',tFin:'Você já sabe jogar. À roda!',tIr:'Entrar na roda',tDom:'Pratique o pulso'});
const Tuto={
 PASOS:['mira','otra','golpe','bota','luce','poder'],
 /* ---------- lo que se ve */
 globo(k,...a){const s=J.tuto;s.k=[k,...a];const o=$('#tu');o.hidden=false;o.querySelector('b').textContent=T(k,...a.map(x=>T(x)));o.classList.remove('sale');void o.offsetWidth;o.classList.add('sale')},
 /* qué botones hay a la vista y cuál es el que toca */
 botones(l,aqui){const s=J.tuto,p=$('#poc');s.l=l;s.ok=aqui||null;const an=(p.dataset.tu||'').split(' ');p.dataset.tu=l.join(' ')||'-';for(const t of'egrft'){const b=Pocos.b[t].o;b.classList.toggle('aqui',t===aqui);b.classList.toggle('nace',l.includes(t)&&!an.includes(t))}},
 deja(t){const s=J.tuto;return!s||s.ok===t},
 /* arriba va una sola cosa a la vez: las barras de vida, o el berimbau cuando se carga el poder */
 puntos(i){$('#hud').classList.toggle('arco',i>3);$('#tup').innerHTML=this.PASOS.map((_,k)=>`<i class="${k<i?'ya':k===i?'hoy':''}"></i>`).join('')},
 /* si cambia el idioma a la mitad, se escribe todo de nuevo */
 pinta(){const s=J.tuto;if(!s)return;const q=quienEs(s.pr);$('#tu i').style.backgroundImage=`url(${fotoDe(s.pr)})`;$('#tu small').textContent=nom(q);$('#btir').textContent=T('tIr');$('#btrep').textContent=T('repetir');$('#bsalta').textContent=T('saltar');if(s.k)$('#tu b').textContent=T(s.k[0],...s.k.slice(1).map(x=>T(x)));if(s.l){const l=s.l;s.l=null;this.botones(l,s.ok)}},
 /* ---------- los pasos */
 entra(){J.tuto={ms:0,h:performance.now(),i:-1,n:0,pr:yo.quien==='jair'||el.quien==='jair'?'monark':'jair'};$('#tuf').hidden=true;$('#poc').dataset.tu='-';this.pinta();this.paso(0)},
 luego(ms,f){const s=J.tuto;s.sig={t:s.ms+ms,f}},
 paso(i){const s=J.tuto,k=this.PASOS[i];s.i=i;s.hecho=0;s.m0=J.marcados;s.c0=J.caidasN;s.f0=J.mort;J.hist=[];this.puntos(i);$('#hud').classList.toggle('limpio',i>5);
  if(k==='mira'){this.botones([]);this.globo('tMira');this.luego(1100,()=>{this.botones(['e'],'e');this.patada('frente',true,.55)})}
  else if(k==='otra'){s.n=0;this.botones(['e'],'e');this.globo('tOtra');this.luego(1500,()=>this.patada('bencao',false,.95))}
  else if(k==='golpe'){this.botones(['e','g'],'g');this.globo('tToca','pg')}
  else if(k==='bota'){this.botones(['e','g','r'],'r');this.globo(/* con los niños nadie cae */Contacto.vale(yo,el)?'tBota':'tBajo','pr')}
  else if(k==='luce'){this.botones(['e','g','r','f'],'f');this.globo('tLuce','pf')}
  else if(k==='poder'){llena(1);this.botones(['e','g','r','f','t'],'t');this.globo('tPoder')}
  else this.fin()},
 /* con «espera», viene lenta y se detiene justo antes de llegar */
 patada(g,espera,ad){const c=M.ciclo()-J.desf;J.tuto.ad=ad;let k=Math.ceil(c+ad-.15);/* con la pierna que se ve desde la cámara: si no toca en este paso, toca en el siguiente */for(let i=0;i<2;i++)if(piernaDe(el,g,k+i-ad+.25)===1){k+=i;break}J.ev=[{c:k,t:'golpe',g,esp:1,congela:espera}]},
 ahora(){this.globo('tAhora');$('#poc').classList.add('ya')},
 bien(k,ms){const s=J.tuto;s.hecho=1;this.botones(s.l);this.globo(k);M.toca('co0',M.ahora(),.34,'fx',{r:1+s.i*.08});this.puntos(s.i+1);this.luego(ms,()=>this.paso(s.i+1))},
 /* en cada cuadro: el tiempo no corre en la pausa */
 reloj(c){const s=J.tuto,h=performance.now(),k=this.PASOS[s.i],a=J.at;s.ms+=Math.min(h-s.h,60);s.h=h;if(s.sig&&s.ms>=s.sig.t){const f=s.sig.f;s.sig=null;f();if(!J.tuto)return}
  if(a){if(a.congela&&!a.res)J.lento=h+90;
   if(a.res&&!a.visto){a.visto=1;$('#poc').classList.remove('ya');if(a.res==='bien'){if(a.congela)J.lento=h+620;s.hecho=1;this.botones(s.l)}}
   if(a.res&&c>a.hit+.42){J.at=null;if(a.res==='bien')this.bien(k==='mira'?'tEso':'tMuy',1500);else{s.hecho=0;this.botones(['e'],'e');this.globo(s.antes>a.c0-1.6&&s.antes<a.c0+.05?'tPronto':'tTarde');this.luego(1700,()=>this.patada(a.g,true,.55))}}
   return}
  if(s.hecho||s.sig)return;
  if(k==='golpe'&&J.marcados>s.m0&&!J.resp)this.bien(s.q>1?'tLlego':'tLlego1',2000);
  else if(k==='bota'&&J.marcados>s.m0&&!J.resp)this.bien(J.caidasN>s.c0?'tSuelo':'tHecho',J.caidasN>s.c0?2100:1500);
  else if(k==='luce'&&J.mort>s.f0&&!J.caidas.length&&!(yo.act&&yo.act.t==='salto'&&(yo.act.u||0)<.9)){this.bien('tCarga',1900);llena(1)}
  else if(k==='poder'&&J.arco<1&&J.iris){s.hecho=1;$('#tu').hidden=true;/* solo el ancestro y la acrobacia */$('#hud').classList.add('limpio');$('#bsalta').hidden=true;this.botones(s.l);this.puntos(6);this.luego(3500,()=>this.paso(6))}},
 toco(t){const s=J.tuto;if(t==='e'&&(!J.at||J.at.res))s.antes=M.ciclo()-J.desf},
 fin(){const s=J.tuto;s.hecho=1;s.i=6;G.visto=true;guarda();this.botones([]);$('#ctl').style.visibility='hidden';$('#bsalta').hidden=true;this.globo('tFin');$('#tuf').hidden=false;const n=M.ahora();M.toca('ax0',n+.1,.8,'voz');M.toca('ap0',n+.25,.5,'voz');E.confeti([0,1.2,-.2],70,1.25)},
 sale(){J.tuto=null;const p=$('#poc');delete p.dataset.tu;p.classList.remove('ya');if(Pocos.b)for(const t of'egrft')Pocos.b[t].o.classList.remove('aqui','nace');$('#tu').hidden=$('#tuf').hidden=true;$('#bsalta').hidden=false;$('#ctl').style.visibility='';$('#hud').classList.remove('tut','arco','limpio')}
};
async function aprende(){if(J.ocupado)return;if(J.lin)J.lin.suelta();J.ocupado=true;try{await velo(async()=>{M.baja(.55,.2);
  /* un compañero adulto: con los niños no hay contacto, y aquí hay que ver para qué sirve cada cosa */const y=GENTE[G.jug].k,L=RUTA[0].q[0].filter(k=>k!==y&&!MENOR.has(k));await prepara(0,[L[al(L.length)]],0);cero();E.sinEspiritus();Object.assign(J,{modo:'roda',real:null,libre:false,lin:null,angola:false,L:RUTA[0],difMin:3});M.empieza('benguela','b',{sinCoro:true,espera:.4,axe:.45});
  const c=M.ciclo();cAnt=c;const[a,b]=metas(c);yo.pos=a.slice();el.pos=b.slice();yo.yaw=Math.atan2(b[0]-a[0],b[2]-a[2])/RAD;el.yaw=yo.yaw+180;hudGente();armaMandos();Tuto.entra();muestra('hud','lec');$('#lt').hidden=true;$('#ctl').style.visibility=''})}
 catch(e){console.warn(e);cero();J.modo='menu';pintaMenu();muestra('menu');M.tema()}finally{J.ocupado=false}}
$('#btir').onclick=()=>{clic();Tuto.sale();J.modo='lec';J.paso=-1;const n=RUTA.findIndex(r=>!G.mon[r.k]);Mapa.viaja(n<0?0:n,null)};
$('#btrep').onclick=()=>{clic();aprende()};

/* ================= el pulso del berimbau: se practica desde su página en la Escuela, y de paso se mide cuánto tarda el sonido en este teléfono */
async function lecPulso(){if(J.ocupado)return;J.ocupado=true;try{await velo(async()=>{M.baja(.55,.2);const L=RUTA[0].q[0].filter(k=>k!==GENTE[G.jug].k);await prepara(0,[L[al(L.length)]],0);cero();E.sinEspiritus();J.modo='lec';J.libre=false;J.lin=null;J.angola=false;J.L=RUTA[0];armaMandos();M.empieza('angola','a',{sinCoro:true,espera:.5,axe:.36});const c=M.ciclo();cAnt=c;const[a,b]=metas(c);yo.pos=a.slice();el.pos=b.slice();muestra('hud','lec');$('#pts').hidden=true;$('#lug b').textContent=T('tDom');$('#lug span').textContent=T('con',nom(quienEs(el.quien)));$('#ctl').style.visibility='hidden';$('#bsalta').textContent=T('salir');pasoPulso(0)})}catch(e){console.warn(e);cero();J.modo='menu';pintaMenu();muestra('menu');M.tema()}finally{J.ocupado=false}}
function pasoPulso(i){J.paso=i;const L=T('lp')[i],t=$('#lt');t.hidden=false;t.children[0].textContent=L[0];t.children[1].textContent=L[1];t.children[2].hidden=!i;t.children[3].textContent=i?'○ ○ ○ ○':T('sigue');if(i){J.taps=[];J.toca=tic}else{J.toca=()=>pasoPulso(1);M.dice('n_ginga',1,M.ahora()+.5)}}
/* cuatro toques en el dom */
function tic(){const c=M.ciclo(),e=(((c-.25+.5)%1+1)%1-.5)*M.Tc,t=J.taps;t.push(e);M.toca(Math.abs(e)<.13?'pf0':'ok0',M.ahora(),.3);$('#lt').children[3].textContent=[0,1,2,3].map(i=>i<t.length?'●':'○').join(' ');if(t.length<4){J.toca=tic;return}const s=t.slice().sort((a,b)=>a-b),m=(s[1]+s[2])/2;if(s[3]-s[0]<.30&&M.suenaYa){M.cal=lim(M.cal+(m>.07?m-.045:m<-.05?m+.03:0),-.05,.24);G.cal=M.cal;guarda()}
 $('#lt').children[1].textContent=T(s[3]-s[0]<.30?'tEso2':'tEso3');setTimeout(()=>{if(J.modo==='lec'&&J.paso===1){J.toca=()=>pasoPulso(1);$('#lt').children[3].textContent=T('otra')}},900)}
Object.assign(TXT.es,{tEso2:'Ahí está: ese es el pulso de la roda. Con él, todo sale mejor.',tEso3:'Casi. Escucha el dom y tócalo siempre igual.'});
Object.assign(TXT.pt,{tEso2:'É esse o pulso da roda. Com ele, tudo sai melhor.',tEso3:'Quase. Escute o dom e toque sempre igual.'});
