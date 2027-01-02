'use strict';
/* La roda: atacas o te defiendes cuando quieras y tu compañero hace lo mismo, según su grado.
   El berimbau manda: lo que cae justo en el dom vale más. Las patadas pasan a centímetros; con la rasteira y la tesoura cualquiera se va al suelo. */
/* qué responde el compañero después de esquivar cada golpe */
const RESP={frente:['rasteira','compasso','bencao'],queixada:['rasteira','armada','chapa'],armada:['compasso','rasteira','martelo'],compasso:['rasteira','bencao','frente'],martelo:['rasteira','bencao','queixada'],rodado:['rasteira','compasso','gancho'],gancho:['rasteira','bencao','armada'],solta:['rasteira','bencao','martelo'],chapa:['queixada','gancho','armada'],bencao:['rasteira','queixada','gancho'],costas:['rasteira','frente','compasso'],rasteira:['martelo','frente','queixada'],tesoura:['bencao','martelo','frente']},
 RESPA={frente:['rasteira','compasso'],compasso:['rasteira','bencao','costas'],rasteira:['frente','compasso'],bencao:['rasteira','compasso'],costas:['rasteira','frente'],tesoura:['compasso','bencao']},
 COMBOA=[['frente','compasso','aufe'],['bencao','costas','role'],['compasso','rasteira','rins'],['frente','costas','banan'],['rasteira','compasso','tesoura']];
let combn_=null;const combinaciones=()=>{if(!combn_){combn_=[];for(const k in COMBOS)COMBOS[k].forEach((c,i)=>combn_.push([c.join(),k,i]))}return combn_};
const nomMov=g=>J.angola&&NOMBRE_A[g]||NOMBRE[g],vozMov=g=>J.angola&&VOZ_A[g]||VOZ[g],nomCorto=g=>J.angola&&CORTO_A[g]||CORTO[g]||NOMBRE[g];
const trucoAhora=()=>{const t=truco(yo.quien);return J.angola&&!ANGT.has(t)?'rins':t};
/* si la voz de ese idioma no llegó, habla en portugués */const v2=a=>M.son&&M.son[a+G.idi]?a+G.idi:a+(G.idi==='es'||a==='v_ini'&&G.idi!=='pt'?'es':'pt');
/* con la roda grabada el pulso es siempre el suyo. Lo que cambia de una ciudad a otra es cuánto avisa el compañero antes del golpe y cuánto descansa */
const holg=()=>M.ban&&M.ban.casa&&J.tk?lim(TEMPO[J.tk]/M.Tc,1,1.6):1,adel=()=>(J.tuto&&J.tuto.ad||.5*holg()*dif().ad*(1-.12*duro()))-.25,pausado=()=>lim(holg(),1,1.22);

/* ================= los mandos: esquivas a la izquierda, golpes y floreos a la derecha */
function armaMandos(){const o=$('#mov');if(!o.children.length){o.innerHTML=Array.from({length:10},(_,i)=>`<button data-i="${i}"><em><i></i></em><span></span></button>`).join('')+'<button id="esp"><em><i></i></em><span><b></b><small></small></span></button>';
    $$('#mov button').forEach(b=>{b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();tocaMov(b)});b.addEventListener('contextmenu',e=>e.preventDefault());b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)tocaMov(b)}})})}
  const L=J.mov=J.modo==='lec'?['frente','queixada','armada','bencao','martelo','au','role','macaco','mortal','raiz']:botonesDe(yo.quien,J.angola);
  $$('#mov button[data-i]').forEach((b,i)=>{const g=L[i];b.className=g?COLOR(g)?'mor':SALTOS[g]?'flo':'':'cand';b.disabled=!g;if(g){ponIcono(b.querySelector('i'),ICM[g]);b.lastElementChild.textContent=nomCorto(g);b.setAttribute('aria-label',nomMov(g))}else{b.lastElementChild.textContent='';b.setAttribute('aria-label',T('porAp'))}});
  $$('#pad button').forEach(b=>{ponIcono(b.querySelector('i'),ESQ[b.dataset.d]);b.setAttribute('aria-label',NOMBRE[{izq:'izq',abajo:'coc',arriba:'au',der:'der'}[b.dataset.d]])});Pocos.arma();pintaEsp()}
function pintaEsp(){const b=$('#esp');if(!b)return;Pocos.truco();const g=trucoAhora(),f=J.modo!=='lec'&&J.arco>=1;b.classList.toggle('lista',f);b.classList.toggle('nada',J.modo==='lec');b.style.setProperty('--p',J.modo==='lec'?0:J.arco.toFixed(3));ponIcono(b.querySelector('i'),ICM[g]);b.querySelector('b').textContent=nomMov(g);b.querySelector('small').textContent=T('esp');b.setAttribute('aria-label',T('esp')+': '+nomMov(g))}
function pulsa(b){b.classList.add('pulsa');setTimeout(()=>b.classList.remove('pulsa'),110)}
const corre=()=>!(J.pausa||J.ocupado||J.modo!=='roda'&&J.modo!=='lec');
function siguePulso(){const z=M.real;if(z&&z.fuera)z.corrige(M.ahora())}
function tocaMov(b){if(J.tuto&&!Tuto.deja(b.id==='esp'?'t':tipoDe(J.mov[+b.dataset.i])))return;pulsa(b);if(!corre())return;const c=M.ciclo()-J.desf,esp=b.id==='esp',g=esp?null:J.mov[+b.dataset.i];if(!esp&&!g)return;ataca(g,c,esp);siguePulso()}
function presiona(d){if(J.tuto){Tuto.toco('e');if(!Tuto.deja('e'))return}const b=$(`#pad [data-d=${d}]`);if(b)pulsa(b);if(!corre())return;const c=M.ciclo()-J.desf;defiende(d,c);siguePulso()}
/* la combinación para probar: se marca a medida que la vas tirando */
function nuevoReto(){/* se arma solo con lo que de verdad se puede tirar: quien eligió puros floreos igual tiene sus golpes en los botones grandes */const L=(pocos()&&J.modo!=='lec'?['g','r','f'].flatMap(t=>Pocos.lista(t)):J.mov||[]).filter(g=>g&&tipoDe(g)),ok=c=>c.every(g=>L.includes(g));if(!L.length){J.reto=null;pintaReto();return}let P;if(J.angola){P=COMBOA.filter(ok);if(!P.length)P=[]}else{P=(J.libre||J.lin?Object.values(COMBOS).flat():COMBOS[RUTA[J.niv].k]).filter(ok);if(!P.length)P=Object.values(COMBOS).flat().filter(ok)}
  {/* cada tanto, la secuencia propia */const q=secuDe(yo.quien);if(ok(q)&&(!J.reto||J.reto.L!==q&&Math.random()<.34)){J.reto={L:q,p:0,c:-9};pintaReto();return}}
  if(!P.length){const g=L.filter(esGolpe),f=L.filter(m=>!esGolpe(m)),x=(a,b)=>{const z=a.length?a:b;return z[al(z.length)]};P=[[x(g,f),x(g,f),x(f,g)]]}
  let x;do x=P[al(P.length)];while(P.length>1&&J.reto&&x===J.reto.L);J.reto={L:x,p:0,c:-9};pintaReto()}
function pintaReto(){Pocos.pinta();const o=$('#comb'),r=J.reto;if(!r||J.modo!=='roda'){o.classList.remove('on');$$('#mov .va').forEach(b=>b.classList.remove('va'));return}const k=r.L.join()+(J.angola?1:0);if(o.dataset.k!==k){o.dataset.k=k;o.innerHTML=r.L.map(g=>`<i class="${COLOR(g)?'mor':''}"><u></u><em></em></i>`).join('');[...o.children].forEach((e,i)=>ponIcono(e.firstChild,ICM[r.L[i]]))}
  o.classList.add('on');[...o.children].forEach((e,i)=>{e.classList.toggle('ok',i<r.p);e.classList.toggle('va',i===r.p)});const s=G.ayu?r.L[r.p]:null;$$('#mov button[data-i]').forEach((b,i)=>b.classList.toggle('va',!!s&&J.mov[i]===s))}
function guia(L){Pocos.guia(L);const p=$('#pad'),v=!!L;if(p.classList.contains('guia')!==v){p.classList.toggle('guia',v);$('#mov').classList.toggle('espera',v)}$$('#pad button').forEach(b=>b.classList.toggle('va',v&&L.includes(b.dataset.d)))}
function anillos(L,u){Pocos.anillo(L,u);$$('#pad button').forEach(b=>{const r=b.querySelector('u'),on=L&&L.includes(b.dataset.d)&&u>0&&u<1.12;r.style.opacity=on?(u<1?.25+.75*u:Math.max(0,1-(u-1)*9)):0;if(on)r.style.transform=`scale(${mez(1.95,1,Math.min(u,1))})`})}
/* el pulso a la vista: un anillo se cierra sobre la moneda y la toca justo en el dom */
function pintaDom(c){const o=pocos()?$('#poc'):$('#dom');if(!o||$('#hud').hidden)return;Pocos.cuadro(c-(J.desf||0));const u=((c-.25)%1+1)%1;const z=pocos()?'1':'';o.style.setProperty('--r'+z,(1+(z?.8:1.25)*(1-u)).toFixed(3));o.style.setProperty('--o'+z,(u<.35?0:(u-.35)/.65).toFixed(2));o.style.setProperty('--b',Math.exp(-u*7).toFixed(2))}

/* ================= tú atacas */
/* todo lo que llega o cae, cae en un pulso del berimbau */
const alPulso=c=>Math.round(c*8)/8;
/* qué tan cerca del dom: 3 justo, 2 bien, 1 fuera del pulso */
function calidad(c){const e=Math.abs((((c-.25+.5)%1+1)%1-.5)*M.Tc),m=don(yo.quien)==='oido'?.03:0,v=dif().ve*(1-.14*duro());return e<=.115*v+m?3:e<=.24*Math.max(v,.86)+m?2:1}
const abajo=q=>!!(q.act&&q.act.cae&&(q.act.u||0)<.84);
function libreYa(c,def){const a=yo.act;if(!a||yo.viaje)return!yo.viaje;if(a.cae)return(a.u||0)>.86;if(a.t==='golpe')return def?c<a.c0+.14||c>=a.ch+.05:c>=a.ch+.28;if(a.t==='salto'||a.t==='au')return(a.u||0)>.80;if(a.t==='pose')return def||c>=a.hasta-.12;return true}
function ataca(g,c,esp,q){if(J.quieto||J.modo==='lec')return;if(esp){if(J.arco<1){M.toca('ui1',M.ahora(),.3);return}g=trucoAhora()}
  if(abajo(el)&&esGolpe(g)){voz(T('espera'),'med');return}
  q=q||calidad(c);if(!libreYa(c)){J.cola={g,esp,q,t:c};return}J.cola=null;tira(g,c,q,esp)}
function tira(g,c,q,esp){const n=M.ahora(),mo=!!SALTOS[g],yk=yo.quien,s=mae(el.quien),at=J.at&&!J.at.res&&!J.at.finta&&c<J.at.hit?J.at:null,H=J.hist,pide=x=>!!x&&(x===g||pocos()&&!J.tuto&&tipoDe(x)===tipoDe(g)),/* con pocos botones la combinación se cuenta por color */rep=!esp&&H.length>1&&H[H.length-1].g===g&&H[H.length-2].g===g&&c-H[H.length-1].c<4,lej=Mando.lejos();
  J.segui=H.length&&c-H[H.length-1].c<1.7?J.segui+1:1;H.push({g,c});if(H.length>8)H.shift();J.tot++;if(J.modo==='roda'&&!J.tuto){const p=G.pul=G.pul||[0,0];p[1]++;if(q>1)p[0]++}practica(g,q);if(!esp)nombre(g,1,COLOR(g));M.toca(vozMov(g),n+.03,mo?.85:.55,'voz');
  /* ¿sigue la combinación para probar? */
  let comb=null;const r=J.reto;if(r){if(c-r.c>plazo())r.p=0;if(pide(r.L[r.p])){r.p++;r.c=c}else{r.p=pide(r.L[0])?1:0;r.c=c}if(r.p>=r.L.length){comb=r.L;r.p=0}}
  if(!comb&&H.length>2)for(let k=5;k>=3&&!comb;k--){const z=H.slice(-k);if(z.length===k&&c-z[0].c<4.2*k){const j=z.map(x=>x.g).join(),x=j===secuDe(yk).join()||combinaciones().find(w=>w[0]===j);if(x)comb=j.split(',')}}
  if(comb){J.ncomb++;const x=combinaciones().find(w=>w[0]===comb.join());J.combT=comb.join()===secuDe(yk).join()?T('secuDe',deQuien(yk)):x?x[1]==='li'&&x[2]===2?T('bimba'):T('combiDe',RUTA.find(R=>R.k===x[1]).n):T('combi');setTimeout(()=>{if(J.modo==='roda'){voz(J.combT,'med riri');M.dice(v2('v_combo'),1)}},M.Tc*620);setTimeout(()=>{if(J.modo==='roda')nuevoReto()},M.Tc*1500)}
  pintaReto();
  if(esp){J.arco=0;J.iris=true;J.irisFin=c+3.4*holg();pintaEsp();E.espiritu(yo.m,yo.quien,3.4,J.tuto?{tam:3.2,alto:.15}:{});cine(1250,1);despega(yo);J.sigue={q:yo,h:performance.now(),T:1500,w:esGolpe(g)?0:.42};cartel(nomMov(g),T('esp')+(nomEsp(yo.quien)?'\n'+nomEsp(yo.quien):''),1.5,true);M.dice(v2('v_esp'),1,n+.02);M.toca('im0',n,.6);M.toca('br0',n,.45)}
  const fu=(J.iris?1.35:1)*(1+.07*marcas(yk,g))*(don(yk)===(mo?'vuelo':'fuerza')?1.25:1),t0=performance.now()/1000,pts=[0,30,60,100][q]*(J.iris?1.6:mo?1.3:1)*(1+Math.min(J.combo,20)*.05)*(rep?.3:1);
  if(q===3){J.just++;J.zoom=.03}axe([0,.012,.035,.055][q]);llena([0,.02,.05,.09][q]*(rep?.3:1));M.toca(q===3?'pf0':'ok0',n,q===3?.30:.16);
  if(mo){J.mort++;const d=(esp?.26:rep?.004:[0,.010,.022,.038][q])*fu+(comb?.08:0);salta(yo,g,c,{caida:{dano:d}});if(J.lin)J.lin.vuelo(g,c,d,esp);el.cara(1,1.3);puntos(pts,yo);
    if(at&&evade(g,GOLPES[at.g].tipo)){if(at.g==='tesoura'&&el.act&&el.act.g===at.g)el.act.cc=c;at.res='bien';at.floreo=1;if(J.lin)J.lin.res(at,'f',q);acierto(q);voz(T('floreo'),J.iris?'riri':'oro')}else if(!at&&!comb)voz(T(q===3?'axe':q===2?'bien':'fuera'),q===3?'oro':q===1?'med':'');
    if(!at){acierto(q,1);J.sig=Math.max(J.sig,c+.95);if(Math.random()<.32+.25*s)J.dice='floreo'}
    if(esp||comb)agendaLenta({g,t0:t0-.1,t1:t0+Math.min(SALTOS[g].d,M.Tc)+.18,tp:t0+.5*SALTOS[g].d,q:yo},esp?2:1);return}
  const e=J.ladoG=piernaDe(yo,g,c),ch=alPulso(c+(J.lin?J.lin.W():.46*pausado()));yo.lanza({t:'golpe',g,esp:e,c0:c-.02,ch,c1:ch+(g==='tesoura'?.70:g==='arco'||g==='banda'?.62:.48)*pausado()},c,.24/M.Tc);M.toca(g==='compasso'||g==='solta'||g==='costas'?'wh2':'wh1',n+.30*M.Tc,.55);
  if(J.lin){yo.act.da=.6;J.lin.golpe({g,e,c,ch,q,esp,comb,rep,at,fu,pts,t0});return}
  let marca=false,cruce=false;const tp=GOLPES[g].tipo,aire=el.act&&el.act.t==='salto'&&!el.act.cae;
  if(at){/* los dos atacan a la vez: llega primero el que salió antes */if(ch<=at.hit+.03&&Math.random()<.40+.17*(q-1)-.20*s+(tp==='barrida'&&GOLPES[at.g].tipo==='redondo'?.30:0)+(esp?.45:0)){marca=cruce=true;at.res='cortado';guia(null);anillos(null)}else{J.resp=null;return}}
  /* llegan más golpes que antes y cada uno gasta menos: así se ve el contacto y el juego dura */else marca=Math.random()<(esp?.97:q===3?.90-.28*s:q===2?.66-.30*s:.34-.26*s)+(comb?.18:0)-(rep?.26:0)+(aire?.22:0)-.10*Math.max(0,J.segui-3);
  if(tp==='barrida'&&!marca&&don(yk)==='malicia'&&q>=2)marca=Math.random()<.5;if(J.tuto){marca=true;J.tuto.q=q}/* desde lejos no alcanza */if(lej&&!esp){marca=cruce=false;voz(T('acerca'),'med')}else if(rep&&!marca&&!((G.ya|0)>3)){G.ya=(G.ya|0)+1;letrero(nomMov(g),T('yala'))}
  let cae=null;if(marca&&Contacto.vale(yo,el))cae=g==='tesoura'||esp?'tirab':g==='rasteira'||g==='banda'?'sentada':comb?(tp==='recto'?'volta':'tirab'):q===3&&tp==='recto'&&Math.random()<.55?'volta':q===3&&(cruce||Math.random()<.34)?'tirab':null;
  /* la tijera necesita que el otro esté parado: lo espera al centro; si no llega, avanza menos */
  if(g==='tesoura'||g==='banda'){if(!marca){if(g==='tesoura')yo.act.cc=c+.05}else if(!el.act)el.lanza({t:'pose',p:MO.poses.base,hasta:ch+.1},c,.32/M.Tc)}
  const dano=marca?((cae?.20:[0,.08,.115,.15][q])+(esp?.10:0)+(comb?.07:0))*fu*(cruce?1.3:1)*(rep?.5:1):0;
  yo.act.da=marca?1:0;J.resp={c:cae==='volta'?ch-.09:cae?ch-.02:ch-.34,h:ch+.15,golpe:ch,v:-lado(g,e),marca,cae,cruce,dano,g,esp:e,q,pts,t0,espec:esp,comb}}
/* un floreo también saca del camino de algunos golpes */
const evade=(g,tp)=>tp==='barrida'?!['role','rins','troca','relogio','moinho','piaocab'].includes(g):tp==='recto'?['au','aufe','role','semmao','macaco','sdobrado','macalat','bandeira','aucostas'].includes(g):['role','rins','aufe','piao','troca','relogio','moinho'].includes(g);
/* cuando tu golpe llega: esquiva, queda marcado o cae */
const suEsquiva=(tp,v)=>{const P=MO.poses,x=Math.random();if(tp==='recto')return al(2)?P.lat:P.latD;if(x<(J.angola?.55:.20))return v>0?P.negI:P.neg;return x<.72?(v>0?P.cocI:P.coc):(v>0?P.lat:P.latD)};
function llega(r,c){J.resp=null;const s=mae(el.quien),J1=E.jug[yo.m]&&E.jug[yo.m].J,q=r.esp?'L':'R',f=J1?sum(J1['A'+q],esc(J1['F'+q][0],.14)):[0,1.2,0];
  if(r.marca){J.marcados++;J.ok++;J.combo++;combo();quita(1,r.dano);puntos(r.pts*(r.cae?2:1),yo);llena(.05);
    const pu=Contacto.llega(yo,el,r.g,r.cae?1:.55+.15*r.q,!!r.cae);if(r.cae)tumba(el,r.cae,c,r);else{voz(T(r.cruce?'contra':'marcaste'),'oro');el.cara(2,.5)}
    if(!pu){M.toca('mk0',M.ahora(),.62);E.chispas(f,16,J.iris?'iris':[1,.82,.36],.9)}if(!(J.cinA&&J.cinV>.15))paraQue(r.g);J.golpeCam=pu?.026:.014;J.zoom=.035;J.sig=Math.max(J.sig,c+(r.cae?.2:.7)-.4*s)}
  else{puntos(r.pts*.35,yo);if(r.q===3)voz(T('porpoco'),'med');
    /* esquivó: ¿te responde enseguida? */if(!J.lin&&!J.ev.length){if(Math.random()<(.42+.36*s+.06*Math.max(0,J.segui-2))*caracter(el.quien).co){J.dice='golpe';J.tras=r.g;J.sig=c;piensa(c,true)}else J.sig=Math.max(J.sig,c+.75)}}}
/* una caída de las buenas: rueda, se levanta y vale doble */
function tumba(q,g,c,r){cine(620);const D=CAIDAS[g].d;J.sigue={q,h:performance.now(),T:D*1000+200};const l=D/M.Tc,n=M.ahora(),t0=performance.now()/1000;q.cola=null;q.viaje=null;q.lanza({t:'salto',cae:1,g,esp:al(2),c0:c,c1:c+l,yaw:q.yaw,k:g==='volta'?.72:1},c,.07/M.Tc);J.piso=c+l*.9;J.caidas.push({q,c:c+.50*l,g,suave:1});M.toca(g==='tirab'?'mo2':'mo0',n+.02,.55);M.toca('uo'+al(2),n+.12,.6,'voz');
  if(q===el){J.caidasN++;voz(T('caeN')[g],'oro');setTimeout(()=>{if(J.modo==='roda'){flota('x2',[q.pos[0],1.5,q.pos[2]],'riri');M.dice(v2(al(3)?'v_caida':'v_doble'),1)}},420)}else{voz(T('teCaiste'),'mal');M.toca('ap0',n+.7,.25,'voz')}
  q.cara(2,.5);setTimeout(()=>q.cara(1,1.6),700);agendaLenta({g,cae:1,t0:t0-.42,t1:t0+D*.80,tp:t0+D*.26,q},3)}

/* ================= tú te defiendes */
function defiende(d,c){if(J.quieto)return;const a=J.at;if(!libreYa(c,true)){J.colaD={d,t:c};return}J.colaD=null;if(a&&!a.res&&c>=a.c0+.03){responde(d,c);return}if(J.modo==='lec')return;esquiva(d,c,null);if(J.lin)J.lin.mueve(d)}
function esquiva(d,c,a){const Tc=M.Tc,falta=Math.max((a?a.hit-c:.3)*Tc,.05),l=lim(falta*.85,.10,.27)/Tc,h=(a?a.hit:c+.3)+.16;
  if(d==='arriba'){if(a&&J.combo>=5&&J.modo==='roda'&&!J.angola){J.mort++;salta(yo,'semmao',c);nombre('semmao',1,1)}else{const s=J.lado>0,dur=Math.max(.62,.90/Tc);yo.lanza({t:'au',g:J.angola?'aufe':'au',esp:s,c0:c,c1:c+dur,yaw:yo.yaw,k:.74},c,.10/Tc);J.lado*=-1;M.toca('wh0',M.ahora(),.4)}}
  else{const v=a&&a.g?lado(a.g,a.esp):1,p=d==='abajo'?(v>0?MO.poses.cocI:MO.poses.coc):d==='izq'?MO.poses.lat:MO.poses.latD;yo.lanza({t:'pose',p,hasta:Math.max(h,c+.22)},c,l);M.toca('wh0',M.ahora(),.26,'fx',{r:1.2});M.toca('pi0',M.ahora()+l*Tc,.2)}}
function responde(d,c){const a=J.at,e=(c-a.ideal)*M.Tc,om=don(yo.quien)==='oido'?.03:0,ve=dif().ve*(1-.14*duro());
  if(a.finta){a.res='cayo';esquiva(d,c,null);voz(T('finta'),'med');axe(-.04);quita(0,.06);fallo();if(J.lin)J.lin.res(a,'mal',1);return}
  if(!a.vale.includes(d)){a.res='mal';voz(T('porahi'),'mal');marcado(c,a,a.w||.15);return}
  a.res='bien';if(a.g==='tesoura'&&el.act&&el.act.g===a.g)el.act.cc=c;esquiva(d,c,a);const m=Math.abs(e),L=J.tuto&&a.congela;let q;if(L||m<=.115*ve+om){q=3;voz(T('axe'),'oro')}else if(m<=.24*Math.max(ve,.86)+om){q=2;voz(T('bien'))}else{q=1;voz(T(e<0?'temprano':'limite'),'med')}
  J.tot++;J.esq++;J.ok++;if(q===3)J.just++;J.segui=0;acierto(q);axe([0,.028,.05,.075][q]);llena([0,.04,.09,.13][q]);puntos([0,40,70,100][q]*(1+Math.min(J.combo,20)*.05),yo);M.toca(q===3?'pf0':'ok0',M.ahora(),q===3?.40:.26);if(J.lin)J.lin.res(a,d,q);
  if(q===3){const p=esc(sum(yo.pos,el.pos),.5);E.chispas([p[0],1.15,p[2]],16,J.arco>=1?'iris':[1,.78,.32]);E.aro(yo.pos[0],yo.pos[2],1.05,false,.42);J.zoom=.035;if(J.combo&&J.combo%6===0)M.toca('bo0',M.ahora()+.05,.5,'voz')}el.cara(1,1.1)}
/* no llegaste: te marca, y si te barre, al suelo */
/* para qué sirve cada golpe: se enseña las dos primeras veces y de a uno. Después ya se sabe y solo estorba */
const paraQue=g=>{const t=Contacto.texto(g),o=$('#paraq'),h=performance.now(),v=G.pq=G.pq||{};if(!t||!o||$('#aviso').classList.contains('on')||(v[g]||0)>1||h-(J.pqT||-1e5)<7000)return;v[g]=(v[g]||0)+1;J.pqT=h;guarda();o.children[0].textContent=nomMov(g);o.children[1].textContent=t;if(innerWidth>innerHeight||pocos())o.style.bottom='';else{const q=$('#comb').getBoundingClientRect();if(q.height)o.style.bottom=innerHeight-(q.bottom+4)+'px'}o.classList.remove('on','lar');/* primero se mira el golpe; el letrero sale cuando el pie ya se fue */setTimeout(()=>{if(J.modo==='roda'){void o.offsetWidth;o.classList.add('on')}},420)};
function marcado(c,a,d){const b=Contacto.vale(el,yo)&&(a.cae!==undefined?a.cae:GOLPES[a.g].tipo==='barrida'&&J.modo==='roda'||a.truco);J.tot++;if(J.modo==='roda'&&!J.tuto){const t=GOLPES[a.g].tipo;G.err=G.err||{};G.err[t]=(G.err[t]||0)+1}axe(-.10);quita(0,b?d+.05:d);fallo();J.segui=0;J.cola=J.colaD=null;M.toca('no0',M.ahora(),.8);const da=()=>{const pu=Contacto.llega(el,yo,a.g,b?1:.75,!!b);paraQue(a.g);if(pu)J.golpeCam=.026;if(b)tumba(yo,a.cae||(a.g==='rasteira'||a.g==='banda'?'sentada':'tirab'),M.ciclo()-J.desf);else if(!pu)yo.lanza({t:'pose',p:MO.poses.marcado,hasta:Math.max(a.hit,c)+.38},c,.12/M.Tc)};if(c<a.hit-.04&&TOCA[a.g]&&Contacto.vale(el,yo))J.golpesP.push({c:a.hit-.005,f:da});else da();if(J.lin)J.lin.res(a,b?'cae':'marco',0)}
function falla(c){const a=J.at;a.res='marcado';voz(T('marco'),'mal');M.toca('mk0',M.ahora(),.5);marcado(c,a,a.w||.17)}

/* ================= el compañero */
function empiezaGolpe(e,c){const g=GOLPES[e.g],k=e.c;if(J.modo==='roda'&&!J.lin&&!J.tuto&&!el.act)e.esp=piernaDe(el,e.g,c);const a={g:e.g,esp:e.esp,k,ideal:k+(e.congela?Math.min(.36,g.en-.14):.25),hit:k+g.en,c0:k-adel(),finta:e.finta,res:null,congela:e.congela,truco:e.truco,id:e.id};a.vale=valen(e.g,e.esp);a.mejor=mejor(e.g,e.esp);J.at=a;
  if(e.finta)el.lanza({t:'finta',g:e.g,esp:e.esp,c0:a.c0,c1:k+.42},c,.2);else el.lanza({t:'golpe',g:e.g,esp:e.esp,c0:Math.min(a.c0,c),ch:a.hit,c1:k+g.en+((e.g==='tesoura'?1.2:e.g==='banda'?1.1:.95)-g.en)*pausado()},c,.2);
  if(J.modo!=='lec'){pocos()?Pocos.viene(e.g,e.truco):nombre(e.g,1.1,e.truco||COLOR(e.g),e.resp);if(e.truco){E.espiritu(el.m,el.quien,3.);cine(1100);despega(el);cartel(nomMov(e.g),T('esp')+(nomEsp(el.quien)?'\n'+nomEsp(el.quien):''),1.4,true);M.dice(v2('v_esp'),.8)}}else M.dice(VOZ[e.g],1,M.ahora()+.05);const t=M.ahora()+Math.max((a.hit-c-.16)*M.Tc,0);if(!e.finta&&!e.congela)M.toca(e.g==='compasso'||e.g==='rasteira'||e.g==='solta'?'wh2':'wh1',t,.55,'fx',{r:.9+.3*Math.random()})}
/* con qué ataca: en las primeras rodas, lo que trae el lugar; después, todo lo que sabe */
const pozo=()=>{if(J.angola)return GA;if(!J.libre&&etapa()<2)return J.L.g;const L=sabe(el.quien).filter(esGolpe);return L.length?L:J.L.g};
const nivel=()=>J.libre?Math.min(J.vuelta,5):etapa();
/* cuánto descansa antes de volver a atacar: esa es tu oportunidad */
const descanso=()=>Math.max((.8-.12*(difN()>1)*(difN()-1))*(1-.25*duro()),(2.7-1.25*mae(el.quien)-.13*nivel())*(.65+.7*Math.random())*dif().de*(1-.34*duro())/caracter(el.quien).at)*holg();
/* de lo que sabe, casi siempre elige lo que le gusta */
const escoge=P=>{const L=GUSTA[familia(el.quien)].filter(x=>P.includes(x));return L.length&&Math.random()<.58?L[al(L.length)]:P[al(P.length)]};
const escogeF=L=>{const Q=GUSTAF[familia(el.quien)].filter(x=>L.includes(x));return Q.length&&Math.random()<.55?Q[al(Q.length)]:L[al(L.length)]};
function piensa(c,ya){if(J.modo!=='roda'||J.lin||J.quieto||J.at&&!J.at.res||J.resp||J.ev.length||J.vida[1]<=0||c<J.sig)return;const a=el.act;if(a&&(a.cae&&(a.u||0)<.9||a.t==='golpe'&&c<a.c1-.12||a.t==='salto'&&(a.u||0)<.8||a.t==='clip'&&c<a.c1-.15)||el.viaje)return;if(abajo(yo)||yo.act&&yo.act.t==='salto'&&(yo.act.u||0)<.5){J.sig=c+.2;return}
  const s=mae(el.quien),n=nivel(),R=Math.random,P=pozo(),ev=[],K=caracter(el.quien),sal=J.angola?faDe(el.quien):sabe(el.quien).filter(m=>SALTOS[m]&&m!=='au');let k=ya?Math.ceil(c-.02):Math.ceil(c+.28);if(k-adel()<c-.06)k++;
  const tr=truco(el.quien);if(!J.suTruco&&J.vida[1]<.55&&!ya){J.suTruco=true;if(esGolpe(tr)&&(!J.angola||ANGT.has(tr)))ev.push({c:k,t:'golpe',g:tr,esp:al(2),truco:1});else ev.push({c:k-.25,t:'floreo',g:J.angola&&!ANGT.has(tr)?'banan':tr,truco:1});k+=2}
  /* su propia secuencia, de corrido */
  else if(!ya&&!J.angola&&!J.tras&&(n>0||J.libre)&&R()<(.13+.20*s)*K.ca){const q=secuDe(el.quien),sg=R()<.25+.5*s?1:2;for(const g of q){if(esGolpe(g)){ev.push({c:k,t:'golpe',g,esp:al(2)});k+=sg}else{ev.push({c:k-.25,t:'floreo',g});k+=2}}J.dice=J.tras=null;J.ev=ev;J.sig=k+descanso();return}
  else if(!ya&&(J.dice==='floreo'||R()<(.10+(don(el.quien)==='vuelo'?.08:0))*K.fl)&&sal.length){const g=escogeF(sal);ev.push({c:k-.25,t:'floreo',g});k+=SALTOS[g].d>1.5?2:1+(R()<.5?1:0)}
  const m=J.dice==='floreo'&&R()<.5?0:1+(R()<(.24+.36*s+.04*n)*K.ca?1:0)+(R()<(.34*(s-.25)+.05*(n-1))*K.ca?1:0),seg=etapa()<1&&!J.libre&&difN()<2?0:Math.min(.65,(J.L.seg||0)*.6+.32*s);let u='';
  for(let i=0;i<m;i++){let g;const L=i===0&&J.tras?(J.angola?RESPA:RESP)[J.tras]:null,B=L?L.filter(x=>P.includes(x)):[];if(B.length)g=B[Math.floor(R()*R()*B.length)];else do g=escoge(P);while(g===u&&P.length>1&&R()<.85);if(g==='tesoura'&&R()<.5)g='rasteira';u=g;ev.push({c:k,t:'golpe',g,esp:al(2),finta:i>0&&s>.5&&n>1&&R()<.10+.10*s,resp:i===0&&!!J.tras});k+=i<m-1?(R()<seg?1:2):1}
  J.dice=J.tras=null;J.ev=ev;const de=descanso();J.sig=k+de;
  /* si le sobra tiempo, da un giro o un rolê antes de volver */
  if(de>1.7&&K.sue.length&&R()<.46){const L=K.sue.filter(g=>(LCLIP[g]||1.35)/M.Tc<de-.45);if(L.length)ev.push({c:k+.35,t:'gesto',g:L[al(L.length)]})}}

/* ================= la segunda imagen, en cámara lenta */
/* chica y en la esquina: solo lo mejor, una cada tanto, y nunca justo cuando viene un golpe. En la pausa se puede apagar */
function agendaLenta(b,peso){const h=performance.now()/1000;if(J.tuto||G.rep==='n'||E.rep||J.luego&&J.luego.peso>=peso||h<(J.lentaOk||0))return;J.luego={t:b.t1+.04,b,peso}}
function lenta(b){const L=J.cinta.filter(q=>q.t>=b.t0&&q.t<=b.t1).map(q=>b.q===el?{t:q.t,a:q.b,b:q.a}:q),o=$('#lenta'),ro=$('#rotulo');if(L.length<6)return;J.lentaOk=performance.now()/1000+13;o.hidden=ro.hidden=false;ro.textContent=b.cae?T('caeN')[b.g].replace(/[¡!]/g,''):nomMov(b.g);const f=o.getBoundingClientRect();ro.style.top=f.bottom-ro.offsetHeight-5+'px';ro.style.left=f.left+7+'px';ro.style.maxWidth=f.width-14+'px';$('#hud').classList.add('conlenta');const caja=()=>{const z=o.getBoundingClientRect();return[z.left+3,z.top+3,z.width-6,z.height-6]};
  if(!E.repite({L,t0:L[0].t,t1:L[L.length-1].t,tp:b.tp,iris:!b.cae&&COLOR(b.g)?1:0,caja,fin:quitaLenta}))return quitaLenta();const n=M.ahora();M.toca('sl0',n,.26);M.toca((SALTOS[b.g]||{s:'mo0'}).s,n+.40,.24,'fx',{r:.5})}
function quitaLenta(){if(E)E.rep=null;$('#lenta').hidden=$('#rotulo').hidden=true;$('#hud').classList.remove('conlenta')}

/* ================= quién entra, quién sale y cómo termina */
/* el juego que elegiste: cada uno con sus toques, del más lento al más rápido */
const TOQA=[['angola','a'],['angola','a'],['angola','b'],['pequeno','b'],['pequeno','c'],['grande','d']],TOQR=[['benguela','b'],['benguela','c'],['grande','d'],['regional','e'],['regional','f'],['regional','g']];
const juego=()=>J.lin?J.lin.jue:G.jue,toqueDe=()=>{const a=juego()==='a';return J.angola&&!a?TOQA[0]:(a?TOQA:TOQR)[J.libre?Math.min(J.vuelta+(a?0:1),5):etapa()]};
const vueltaDe=n=>({g:GB.slice(0,Math.min(5+n,GB.length)),seg:Math.min(.1*n,.6),finta:n>3?.14:0,dur:.85+Math.min(n*.06,.6)});
const esAngola=()=>juego()==='a'||esA(el.quien);
/* si entra alguien de Angola, el gunga baja el toque y todos juegan ese juego */
function ponToque(){const[tq,tk]=toqueDe(),cs=conCasa();if(M.real&&!M.real.casa||J.lin)return false;/* la grabación sigue sonando de una persona a otra: solo cambia el paso */if(cs&&M.ban.casa){J.tq=tq;J.tk=tk;return false}if(!cs&&!M.ban.casa&&tq===J.tq&&tk===J.tk)return false;J.tq=tq;J.tk=tk;const a=M.axe;if(cs)M.empiezaCasa({espera:.12,axe:a,intro:1});else M.empieza(tq,tk,{espera:.12,axe:a,solo:true,pura:J.angola});const z=M.ciclo();cAnt=z;yo.suelta(z,.3);el.suelta(z,.3);J.caidas=[];J.hist=[];J.piso=0;J.irisFin=0;J.iris=false;J.cola=J.colaD=null;J.sig=4;J.libreDesde=2.2;return true}
function vence(c){J.quieto=true;J.venc++;J.ev=[];J.at=null;J.cola=J.colaD=null;guia(null);anillos(null);const ult=!J.libre&&J.turnoDe>=J.equipo.length-1,z=Math.ceil(Math.max(c+.4,J.piso||0));J.ev=ult?[{c:z,t:'cierre'},{c:z+2,t:'fin'}]:[{c:z,t:'mano',gana:1},{c:z+2,t:'entra',i:J.libre?-1:J.turnoDe+1},{c:z+5,t:'sigue'}]}
/* al final los dos vuelan juntos */
function cierre(c){if(M.ban&&M.ban.casa)M.ban.remata();J.iris=true;J.lejos=true;J.irisFin=c+9;J.at=J.resp=null;const v=(k,o)=>esA(k)||J.angola&&esA(yo.quien)?['aufe','banan'][al(2)]:o,w=k=>truco(k) in SALTOS&&!SUAVE.has(truco(k))&&SALTOS[truco(k)].d<1.5?truco(k):['mortal','seca','lua'][al(3)];salta(yo,v(yo.quien,w(yo.quien)),c);salta(el,v(el.quien,w(el.quien)),c+.02);const n=M.ahora();M.toca('uo0',n,.65,'voz');M.toca('ri0',n,.12);setTimeout(()=>{if(J.modo==='roda')E.confeti([0,1.3,-.1],46,1.25)},M.Tc*760)}
function entra(i,c){const eq=J.equipo;if(!eq)return;if(i<0)i=(J.turnoDe+1)%eq.length;const s=eq[i];if(!s||!s.lista||!E.jug[s.m]||s.m===el.m){J.vida[1]=1;vidas();return}const viejo=eq.find(x=>x.m===el.m),L=Math.sign(el.pos[0])||1,o=new Actor(2),av=esA(el.quien)?['aufe','aufe']:['au','au'];Object.assign(o,{m:el.m,pos:el.pos.slice(),yaw:el.yaw,v:el.v,fase:1,quien:el.quien});otros=otros.filter(x=>x.m!==s.m);otros.forEach(x=>{x.casa[2]+=1.05});otros.push(o);const p0=E.puesto(s.k),mismo=p0&&p0[0]*L>.4;o.casa=mismo?[L*2.4,0,-.15]:[L*2.25,0,-1.35];o.va(o.casa,c,av,()=>{o.palmas=true});
  quitaLenta();J.luego=null;J.turnoDe=i;J.suTruco=false;J.vida[1]=1;J.vida[0]=Math.min(1,J.vida[0]+.30);el.m=s.m;el.quien=s.k;J.angola=esAngola();vidas();el.v=null;el.act=null;el.mz=null;el.palmas=false;E.limpiaCintas();const p=E.puesto(s.k);el.pos=p?[p[0]*.92,0,p[2]+.42]:[-L*2.55,0,-1.7];el.yaw=Math.atan2(yo.pos[0]-el.pos[0],yo.pos[2]-el.pos[2])/RAD;E.muestra(s.m,true);fuera();const d=metas(c)[1];el.va(d,c+(mismo?1.05:.7),caracter(s.k).en,cc=>{E.aro(el.pos[0],el.pos[2],1.5,true,.7);E.chispas([el.pos[0],.15,el.pos[2]],14,'iris',.9);M.toca('at0',M.ahora(),.5);el.cara(1,1.4)});
  const g=quienEs(s.k);cartel(nom(g),J.angola?T('angola')+'\n'+T('angolaD'):T('entra')+(deDonde(g)?'\n'+deDonde(g):'')+'\n'+(nomEsp(s.k)?T('espi')+': '+nomEsp(s.k):T('esp')+': '+NOMBRE[truco(s.k)]),2.8);setTimeout(()=>{if(J.modo==='roda'&&el.quien===s.k)E.espiritu(el.m,s.k,3.2)},M.Tc*900);M.dice('g_'+s.k,1.05,M.ahora()+.12);if(J.angola&&!J.anA)M.dice(v2('v_angola'),1,M.ahora()+1.5);J.anA=J.angola;M.toca('rv0',M.ahora(),.3);hudGente();armaMandos();nuevoReto();if(J.libre&&viejo)setTimeout(()=>otroMas(viejo),5200)}
/* en la roda libre, quien salió deja su lugar a alguien nuevo */
async function otroMas(e){if(J.modo!=='roda'||!J.libre||e.m===el.m)return;const ya=[yo.quien,...J.equipo.map(x=>x.k)],l=GENTE.filter(g=>g.n&&!ya.includes(g.k));if(!l.length)return;const k=l[al(l.length)].k;e.lista=false;otros=otros.filter(x=>x.m!==e.m);E.muestra(e.m,false);e.k=k;try{await cuerpoEn(e.m,k);e.lista=CASA[e.m]===k;if(J.modo==='roda')hudGente()}catch(x){}}

/* ================= qué pasa en cada momento */
function sucesos(c){while(J.ev.length){const e=J.ev[0];if(e.t==='golpe'){if(c<e.c-adel())break;if(J.at&&!J.at.res&&J.at.hit>c-.02)break;if(J.modo==='roda'&&!J.lin&&el.act&&(el.act.t==='salto'&&!el.act.cae&&(el.act.u||0)<.74||el.act.t==='clip'&&c<el.act.c1-.2)){J.ev.forEach(x=>x.c+=1);break}if(J.modo==='roda'&&!J.lin&&(abajo(yo)||abajo(el))){const d=Math.ceil(J.piso-c+.1);J.ev.forEach(x=>x.c+=Math.max(1,d));break}J.ev.shift();empiezaGolpe(e,c)}
   else{if(c<e.c)break;J.ev.shift();if(e.t==='salto'){const q=e.q?el:yo;if(!q.act)salta(q,e.g,c)}else if(e.t==='floreo'){if(!abajo(el)){salta(el,e.g,c);nombre(e.g,1,COLOR(e.g));if(e.truco){E.espiritu(el.m,el.quien,3.);cine(1100);despega(el);cartel(nomMov(e.g),T('esp')+(nomEsp(el.quien)?'\n'+nomEsp(el.quien):''),1.4,true);M.dice(v2('v_esp'),.8);quita(1,-.06)}}}else if(e.t==='gesto'){if(!el.act&&!J.at&&!J.resp&&!abajo(yo)){const D=LCLIP[e.g]||1.35;el.lanza({t:'clip',g:e.g,esp:al(2),c0:c,c1:c+D/M.Tc},c,.26/M.Tc)}}else if(e.t==='esp'){const q=e.q?el:yo;E.espiritu(q.m,q.quien,3.1,{tam:1.62,dx:e.q?-.06:.06})}else if(e.t==='abre'){J.quieto=false;J.sig=c+1.9;voz(T('dale'),'oro');M.toca('rv0',M.ahora(),.3)}else if(e.t==='entra')entra(e.i,c);else if(e.t==='sigue'){J.quieto=false;if(J.libre){J.vuelta++;J.L=vueltaDe(J.vuelta)}if(!ponToque())J.sig=c+1.4}else if(e.t==='mano'){alPie(c,c+1.7);if(e.gana){voz(T('buenj'),'oro');puntos(200+300*J.vida[0],yo);M.toca('ax0',M.ahora()+.1,.8,'voz');M.toca('ap0',M.ahora()+.2,.4,'voz')}}else if(e.t==='cierre')cierre(c);else if(e.t==='fin'){termina(false);return}else if(e.t==='demo')J.ev=demo(Math.ceil(e.c)+1)}
   if(J.modo==='fin')return}}
function juega(c,dc){const a=J.at,m=J.modo,h=performance.now()/1000;
  if(a){if(m==='menu'){if(!a.res&&c>=a.ideal+.02){a.res='bien';esquiva(a.mejor[al(a.mejor.length)],c,a);el.cara(1,.9)}}
    else{if(a.congela&&!a.res&&c>=a.ideal){if(!J.cong){J.cong=true;if(J.tuto)Tuto.ahora()}}else J.cong=false;const ver=(G.ayu||J.tuto)&&!a.finta;if(!a.res){if(ver){guia(c>a.c0+.04?a.mejor:null);anillos(a.mejor,(c-a.c0)/(a.ideal-a.c0))}else{guia(null);anillos(null)}if((a.g==='tesoura'||a.g==='banda')&&!a.finta&&!a.quedo&&c>a.hit-.30&&!yo.act){a.quedo=1;yo.lanza({t:'pose',p:MO.poses.base,hasta:a.hit+.1},c,.26/M.Tc)}if(c>a.hit-.05/M.Tc){if(a.finta){a.res='leida';J.ok++;J.tot++;J.combo++;combo();axe(.05);llena(.10);puntos(120,yo);voz(T('leiste'));el.cara(1,1.2);if(J.lin)J.lin.res(a,'leida',2)}else if(Mando.lejos()){/* te saliste a tiempo: pasa de largo */a.res='lejos';J.tot++;J.esq++;J.ok++;axe(.04);llena(.06);puntos(60,yo);voz(T('lejos'),'oro');M.toca('wh1',M.ahora(),.4)}else falla(c)}}else{guia(null);anillos(null)}}
    if(!J.tuto&&a.res&&(c>a.hit+.4||a.res==='cortado'))J.at=null}else if($('#pad').classList.contains('guia')){guia(null);anillos(null)}
  const r=J.resp;if(r){if(!r.ya&&c>=r.c){r.ya=1;const tp=GOLPES[r.g].tipo;if(!r.cae){if(tp==='barrida'&&!r.marca)el.lanza({t:'au',g:J.angola||esA(el.quien)?'aufe':'au',esp:al(2),c0:c,c1:c+Math.max(.62,.9/M.Tc),yaw:el.yaw,k:.62},c,.10/M.Tc);else if(!r.marca||!Contacto.vale(yo,el))el.lanza({t:'pose',p:r.marca?MO.poses.marcado:suEsquiva(tp,r.v),hasta:r.h+(r.marca?.22:0)},c,(r.marca?.19:.24)/M.Tc)}}if(c>=r.golpe)llega(r,c)}
  if(J.cola&&libreYa(c)){const k=J.cola;J.cola=null;if(c-k.t<1.1&&!(abajo(el)&&esGolpe(k.g))&&!(J.at&&!J.at.res&&c>J.at.c0+.1))tira(k.g,c,k.q,k.esp)}
  if(J.colaD&&libreYa(c,true)){const k=J.colaD;J.colaD=null;if(c-k.t<.7)defiende(k.d,c)}
  if(J.luego&&h>=J.luego.t&&!J.pausa){const L=J.luego;if(m==='roda'&&a&&!a.res){if(h>L.t+1.2)J.luego=null}else{J.luego=null;if(m==='roda')lenta(L.b)}}
  if(m!=='roda')return;if(J.iris&&c>J.irisFin)J.iris=false;if(J.tuto){Tuto.reloj(c);return}if(!J.lin&&J.turnoDe>=J.equipo.length-1&&!J.libre&&J.vida[1]<.4&&!J.empuje){J.empuje=1;llena(1)}
  if(J.lin)J.lin.reloj(c);if(J.vida[0]<=0){if(c>=(J.piso||0))J.lin?J.lin.fin(false):termina(true)}else if(J.vida[1]<=0&&!J.quieto&&!J.resp){if(J.lin)J.lin.fin(true);else vence(c)}else if(M.real&&M.real.acabo)termina(false);else piensa(c)}
