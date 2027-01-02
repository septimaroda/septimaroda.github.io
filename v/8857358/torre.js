'use strict';
/* La dificultad, la hora del día y la torre.
   La torre: diez rodas, una sobre otra. Se sube de a un piso y cada uno es en otro lugar: los seis del Maule, Santiago, Bahía o Río, la Praça da República, que es la más dura, y de vuelta a casa para la gran final, que es la Séptima Roda.
   Queda guardado en qué piso vas y con qué dificultad la terminaste. */
Object.assign(TXT.es,{difT:'Dificultad',luzT:'Luz',luz0:'Automática',luz1:'Día',luz2:'Noche',torT:'La torre',torB:'Torre',torN:'Jugar el piso {0}',piso:'Piso {0}',torG:'¡Piso {0} superado!',torU:'Subir al piso {0}',torF:'¡Llegaste a lo más alto!',torFD:'Terminaste la torre en {0}',torP:'Te ganó {0}',torPD:'La torre te espera en este mismo piso.',torV:'Ver la torre',torO:'Empezar otra torre',torD:'Partes en el Maule, vas a Santiago y a Brasil y vuelves a casa: la gran final es la Séptima Roda, con {0}.',torH:'¡Torre completa! La próxima trae otros jugadores.',gana:'Gana {0}',intoc:'¡Intocable!',bajaD:'Bajar a {0}',otraV:'Otra vez',enD:'en {0}',larT:'Duración',lar0:'Corta',lar1:'Normal',lar2:'Larga'});
Object.assign(TXT.pt,{difT:'Dificuldade',luzT:'Luz',luz0:'Automática',luz1:'Dia',luz2:'Noite',torT:'A torre',torB:'Torre',torN:'Jogar o andar {0}',piso:'Andar {0}',torG:'Andar {0} vencido!',torU:'Subir ao andar {0}',torF:'Você chegou ao topo!',torFD:'Você terminou a torre no {0}',torP:'{0} ganhou de você',torPD:'A torre espera você neste mesmo andar.',torV:'Ver a torre',torO:'Começar outra torre',torD:'Você sai do Maule, vai a Santiago e ao Brasil e volta para casa: a grande final é a Séptima Roda, com {0}.',torH:'Torre completa! A próxima traz outros jogadores.',gana:'{0} ganha',intoc:'Intocável!',bajaD:'Baixar para {0}',otraV:'De novo',enD:'no {0}',larT:'Duração',lar0:'Curta',lar1:'Normal',lar2:'Longa'});

/* ================= la dificultad */
/* s: lo que sabe el rival; de: cuánto descansa; ad: cuánto avisa; yo: lo que me duele; el: lo que le duele; ve: cuánto perdona el pulso; pt: puntos */
const DIF=[{n:['Fácil','Fácil'],s:-.22,de:1.40,ad:1.20,yo:.55,el:1.22,ve:1.38,pt:.7},{n:['Normal','Normal'],s:0,de:1,ad:1,yo:1,el:1,ve:1,pt:1},{n:['Difícil','Difícil'],s:.20,de:.80,ad:.92,yo:1.22,el:.90,ve:.86,pt:1.4},{n:['Experto','Expert'],s:.38,de:.62,ad:.85,yo:1.45,el:.80,ve:.74,pt:2}];
/* cuánto dura un juego: cuánto gasta cada golpe, a los dos por igual. Corta es como era antes; en Normal dura más del doble y en Larga, cerca del triple y medio. En línea va en Normal, si los dos teléfonos lo entienden */
const GASTO=[1,.33,.2],larG=()=>G.lar===undefined||G.lar===null?1:lim(G.lar|0,0,2),gasto=()=>J.tuto?1:J.lin?LIN.m&&LIN.m.d?GASTO[1]:1:GASTO[larG()];
/* en línea y en la clase nadie tiene ventaja: siempre normal */
const difG=()=>G.dif===undefined||G.dif===null?1:lim(G.dif|0,0,3),difN=()=>J.lin||J.tuto||J.modo==='lec'?1:difG(),dif=()=>DIF[difN()],nomDif=i=>tl(DIF[i].n);
/* el rival se despierta cuando vas ganando y afloja un poco cuando vas perdiendo: así la roda queda peleada hasta el final. En Fácil solo afloja; en línea, nunca */
const aprieta=()=>{if(J.modo!=='roda'||J.lin||!J.vida)return 0;const d=J.vida[0]-J.vida[1],b=difN();return b?lim(d*.44+(J.venc||0)*.07,-.24,.36)*(b===1?1:.7):Math.min(0,d*.30)};
/* las rodas de afuera aprietan más: pegan más fuerte, descansan menos y avisan con menos tiempo. En línea nunca */
const duro=()=>J.modo==='roda'&&!J.lin&&J.L&&J.L.du||0;
const mae=k=>lim(maestria(k)+dif().s+aprieta()+.14*duro(),0,1);
/* qué tan adentro vas: la ciudad, o el piso de la torre. De 0 a 5 */
const etapa=()=>J.torre>=0?Math.min(5,Math.floor(J.torre*.6)):lim(J.niv,0,5);
function ponDif(i,mudo){G.dif=lim(i,0,3);J.difMin=Math.min(J.difMin===undefined?3:J.difMin,G.dif);if(!mudo)clic();guarda();pintaDif()}
const DIFS=()=>DIF.map((d,i)=>`<button data-dif="${i}" aria-pressed="${difG()===i}">${tl(d.n)}</button>`).join('');
function pintaDif(){$$('.difs').forEach(o=>o.innerHTML=DIFS());$('#bdif b').textContent=nomDif(difG());$('#bluz b').textContent=T('luz'+(G.luz|0));$('#blar b').textContent=T('lar'+larG())}

/* ================= la hora */
/* el viaje parte de día en Linares, en Talca se está poniendo el sol y de San Javier en adelante es de noche. En Opciones se puede dejar siempre de día o siempre de noche */
/* de día en todas partes; de noche solo si la persona lo elige */const luzDe=k=>G.luz===2?1:0,luzMenu=()=>G.luz===2?1:0;
let luzV=null;const luzA=v=>{luzV=v};

/* ================= el momento grande */
/* el fondo se apaga y manda quien juega: en los trucos, en las caídas y en lo que cierra la roda */
/* a: cuánto se acerca y rodea la cámara; el lado lo pone quién está delante */
function cine(ms,a=0){J.cinH=Math.max(J.cinH||0,performance.now()+ms);if(a||!(J.cinV>.3))J.cinA=a;if(a)J.cinS=yo.pos[0]>el.pos[0]?-1:1}
function cineCuadro(dt){const h=performance.now(),v=h<(J.cinH||0)&&(J.modo==='roda'||J.modo==='fin')?1:0;J.cinV=(J.cinV||0)+(v-(J.cinV||0))*(1-Math.exp(-dt*(v?13:3.6)));if(J.cinV<.004)J.cinV=0;E.U.uCin.value=J.cinV*(.46+.54*(E.noc||0));
  if(luzV!==null&&E.L_&&E.L_.casa)luzV=null;/* adentro no cambia la hora */if(luzV!==null){const n=E.noc+(luzV-E.noc)*(1-Math.exp(-dt*4.5));if(Math.abs(n-luzV)<.004){E.noche(luzV);luzV=null}else E.noche(n)}}
/* el golpe que cierra: un instante en cámara lenta */
function remate(i){const ult=!i||!J.libre&&J.turnoDe>=J.equipo.length-1;cine(ult?1500:800,ult?1:0);J.zoom=.05;if(ult&&!J.lin)J.lento=performance.now()+760}
const nomJ=i=>J.lin?J.lin.nombres()[i]:quienEs((i?el:yo).quien).n||T(quienEs((i?el:yo).quien).a?'alumnaC':'alumnoC');
/* quién ganó: primero se dan la mano; después da la cara, y el otro le aplaude. Los mestres con calma, los que empiezan con los dos brazos arriba */
const TRIUNFO=[[0,.925,0,0,1,0,0,-3,0,0,-7,0,.36,1.88,.12,-.36,1.90,.10,1,.10,.1,-1,.10,.1,.20,.08,.03,-.20,.08,-.02,.30,.1,1,-.30,.1,1,16,0,-16,0],
 [0,.925,0,-6,1,0,-4,-3,0,8,-7,0,.30,1.02,.05,-.30,1.93,.14,1,.05,-.5,-1,.15,.1,.21,.08,.06,-.19,.08,-.05,.30,.1,1,-.30,.1,1,20,0,-16,0],
 [0,.93,0,0,2,0,0,2,0,0,2,0,.075,1.27,.27,-.075,1.25,.29,1,-.35,-.1,-1,-.35,-.1,.15,.08,.01,-.15,.08,.01,.25,.1,1,-.25,.1,1,14,0,-14,0]],
 PUBLICO={pos:[0,0,9]},ganaMetas=()=>{const i=J.gana.i,l=(i?yo:el).pos[0]<0?-1:1,g=[-.10*l,0,.45],p=[l*1.22,0,-.80];return i?[p,g,false]:[g,p,false]};
function gana(i){const q=i?el:yo,o=i?yo:el,da=()=>{if(J.modo!=='fin'||!J.gana)return;const c=M.ciclo(),r=rango(q.quien),s=T('gana',nomJ(i));J.gana.va=true;J.gana.h=performance.now();J.cen=0;J.saluda=null;cine(2200);q.lanza({t:'triunfo',p:TRIUNFO[r>=6?2:r>=3?1:0]},c,.5/M.Tc);{const b=E.jug[q.m]&&E.jug[q.m].b;if(b){J.gana.b=b;J.gana.pu=b.puno;b.puno=r>=6?[.1,.1]:r>=3?[.35,1]:[1,1]}}q.cara(1,3);o.palmas=true;o.suelta(c,.4);o.cara(1,3);quitaLenta();J.luego=null;E.espiritu(q.m,q.quien,2.7,{tam:2.3,al:.02});$('#hud').classList.add('gana');cartel(s,!i&&!J.dano&&!J.lin?T('intoc'):'',2.5);$('#cartel').classList.toggle('largo',s.length>10);M.toca('lv0',M.ahora(),.35)};
  J.gana={i,h:performance.now(),va:false};if(i)da();else setTimeout(da,800)}
/* quien no quiere mirar, toca la pantalla */
function miraGana(ms){return Promise.race([espera(ms),new Promise(r=>{J.pasaya=r})])}
document.addEventListener('pointerdown',()=>{if(J.modo==='fin'&&J.gana&&J.gana.va&&performance.now()-J.gana.h>450&&J.pasaya)J.pasaya()},{passive:true});
function sinGana(mano){const g=J.gana;J.gana=null;$('#hud').classList.remove('gana');if(g&&g.b)g.b.puno=g.pu;if(!g||!g.va)return;const c=M.ciclo();for(const q of[yo,el]){q.palmas=false;q.suelta(c,.35)}}

/* ================= la torre */
const SEP='Séptima Roda';
const Torre={
  RANGOS:[[1,2],[2,1],[3],[4],[5],[5],[6],[7],[8],[8]],/* cada pelea es en otro lugar: los seis del Maule, Santiago, una roda famosa según quién espera ahí, la Praça da República y, para terminar, de vuelta en Linares */donde(i){return i<7?i:i===7?RUTA.findIndex(r=>r.k===({besouro:'sv',bimba:'sv',pastinha:'sv',manduca:'cx',joaozinho:'ca',levi:'ca'}[this.t().L[7]]||'it')):i===8?RUTA.length-1:0},
  /* la gran final es la Séptima Roda: gente de tres ciudades del Maule, una después de otra, y al final un mestre */
  rivales(i){const t=this.t();if(i!==9)return[t.L[i]];const us=new Set([GENTE[G.jug].k,t.L[9]]),a=L=>{const k=L.find(k=>!us.has(k));us.add(k);return k};return[a(['onca','cesar','baguira']),a(['formiga','robert','acaraje']),t.L[9]]},
  /* en los tres de más arriba esperan los que son de ahí */DUROS:{7:['mariafelipa','joaozinho','besouro','bimba','pastinha','manduca','levi'],8:['ananias','bimba'],9:['jair','levi']},/* se parte de día y a medida que se sube va cayendo la tarde: a la última se llega de noche, con los fuegos prendidos */luz:i=>[0,0,0,0,0,0,0,.30,.62,1][i],
  otro(i,us){const r=this.RANGOS[i],D=this.DUROS[i]&&this.DUROS[i].filter(k=>!us.has(k));if(D&&D.length)return i>7?D[0]:D[al(D.length)];const C=GENTE.filter(g=>g.n&&!g.y&&!MENOR.has(g.k)&&!us.has(g.k)&&r.includes(rango(g.k)));return C[al(C.length)].k},
  elige(){const us=new Set([GENTE[G.jug].k]),L=[];for(const i of[9,8,7,0,1,2,3,4,5,6]){L[i]=this.otro(i,us);us.add(L[i])}return L},
  t(){let t=G.tor;if(!t||!Array.isArray(t.L)||t.L.length!==10||t.L.some(k=>!quienEs(k)||MENOR.has(k))||!(t.p>=0&&t.p<=10)){t=G.tor={p:0,d:3,L:this.elige(),gan:t&&t.gan||{}};guarda()}
    /* si ahora juegas con alguien que estaba en la torre, su piso lo toma otra persona */const mi=GENTE[G.jug].k;for(let z=t.p;z<10;z++)if(t.L[z]===mi){t.L[z]=this.otro(z,new Set([...t.L,mi]));guarda()}return t},
  nueva(){const g=this.t().gan;G.tor={p:0,d:3,L:this.elige(),gan:g};this.vista=false;guarda()},
  baja(o,suave){const h=o.querySelector('.hoy')||o.lastElementChild,r=h.getBoundingClientRect(),q=o.getBoundingClientRect(),top=Math.max(0,o.scrollTop+r.top-q.top-(q.height-r.height)*.55);if(suave)o.scrollTo({top,behavior:'smooth'});else o.scrollTop=top},
  abre(sube){const t=this.t(),o=$('#torp');pintaDif();muestra('torre');luzA(luzMenu());this.pinta(sube?t.p-1:t.p);
    /* la primera vez se ve entera desde arriba y baja hasta tu piso */if(!this.vista&&!sube){this.vista=true;o.scrollTop=0;setTimeout(()=>{if(!$('#torre').hidden)this.baja(o,true)},650)}else this.baja(o);
    if(sube)setTimeout(()=>{if($('#torre').hidden)return;this.pinta(t.p,true);M.toca('lv0',M.ahora(),.4);this.baja(o,true)},620)},
  pinta(p,sube){const t=this.t(),o=$('#torp'),mi=GENTE[G.jug].k;o.textContent='';for(let i=9;i>=0;i--){const g=quienEs(t.L[i]),f=nodo('div','pi'+(i<p?' ya':i===p?' hoy'+(sube?' sube':''):'')+(i===9?' fin':''));f.style.setProperty('--a',100-i*2.9+'%');const im=nodo('i');im.style.backgroundImage=`url(${fotoDe(g.k)})`;const s=nodo('span');s.append(nodo('small','',i===9?T('granF'):tl(GRADO[g.g])+' · '+RUTA[this.donde(i)].n.replace(/Praça da |Mestre /,'')),nodo('b','',i===9?SEP:g.n));f.append(nodo('em','',String(i+1)),im,s);if(i===p){const u=nodo('u');u.style.backgroundImage=`url(${fotoDe(mi)})`;f.append(u)}o.append(f)}
    $('#tord').textContent=p>9?T('torH'):T('torD',nom(quienEs(t.L[9])));$('#btor').textContent=p>9?T('torO'):T('torN',p+1);const m=$('#tormed');m.textContent='';for(let i=0;i<4;i++)if(t.gan[i])m.append(nodo('i','m'+i,nomDif(i)))},
  async juega(){if(J.ocupado)return;const t=this.t();if(t.p>9){this.nueva();clic();this.abre();return}clic();oir(0);const i=t.p,n=this.donde(i),riv=this.rivales(i),va=()=>roda(n,false,null,riv,{torre:i,luz:G.luz===1?0:G.luz===2?1:this.luz(i)});/* de una pelea a la siguiente se viaja en el mapa; si es la revancha, se entra al tiro */const de=i?RUTA[this.donde(i-1)].k:null;if(this.ya===i+'-'+n){if(!await va()&&J.modo==='menu')this.abre();return}this.ya=i+'-'+n;await Mapa.viaja(n,de,false,va,riv[0])},
  /* cada piso es una sola roda, más larga que las de las ciudades */
  lugar(i,L){/* la más dura es la República, en el noveno; la final son tres juegos seguidos, así que cada uno es un poco más corto */return{...vueltaDe(etapa()),k:L.k,n:L.n,dur:i===9?1.22:1.10+.045*i,du:[0,0,0,0,0,0,.15,.30,.85,.35][i]}},
  resultado(compra){const t=this.t(),i=J.torre,f=$('#fin>div'),ult=i===9,k=el.quien;if(!compra){t.d=Math.min(t.d,J.difMin);t.p=Math.max(t.p,i+1);if(ult)t.gan[t.d]=1;guarda()}
    f.children[0].textContent=compra?T('torP',nomJ(1)):ult?T('torF'):T('torG',i+1);f.children[1].textContent=compra?T('torPD'):ult?T('torFD',nomDif(t.d))+'. '+T('final'):T('puntos',J.pts.toLocaleString(locI()))+' '+T('enD',nomDif(J.difMin));f.children[2].hidden=true;
    f.children[3].textContent='';for(const[a,b]of[[T('marcados'),J.marcados],[T('esqs'),J.esq],[T('caidasN'),J.caidasN],[T('maxc'),'x'+J.maxc]]){const d=nodo('div');d.append(nodo('dt','',a),nodo('dd','',String(b)));f.children[3].append(d)}
    const b=$('#bfin');b.textContent=compra?T('otraV'):ult?T('torV'):T('torU',i+2);b.onclick=()=>{if(compra)this.juega();else{clic();this.abre(true)}};if(!compra)ofrece();else $('#apre').hidden=true;
    bajaD(compra);$('#bper').hidden=true;$('#blug').textContent=T(ult&&!compra?'salir':'torV');$('#blug').style.gridColumn='';$('#fin .tri').style.gridTemplateColumns=$('#botra').hidden?'1fr':'1.15fr 1fr';muestra('fin')}
};
/* si cuesta mucho, se ofrece bajar un punto la dificultad */
function bajaD(compra){const o=$('#botra'),v=compra&&difN()>0;o.hidden=!v;o.textContent=v?T('bajaD',nomDif(difN()-1)):T('otra');o.dataset.b=v?1:''}
(()=>{$('#btorre').onclick=()=>{if(J.ocupado)return;clic();oir(0);Torre.abre()};$('#btorv').onclick=()=>{if(J.ocupado)return;clic('ui1');if(J.modo==='menu'){pintaMenu();muestra('menu')}else menu()};$('#btor').onclick=()=>Torre.juega();
  document.addEventListener('click',e=>{const b=e.target.closest('[data-dif]');if(b)ponDif(+b.dataset.dif)});
  $('#bdif').onclick=()=>ponDif((difG()+1)%4);
  $('#blar').onclick=()=>{clic();G.lar=(larG()+1)%3;guarda();pintaDif()};
  $('#bluz').onclick=()=>{clic();G.luz=((G.luz|0)+1)%3;guarda();pintaDif();luzA(J.modo==='menu'?luzMenu():luzDe(RUTA[lim(J.niv,0,RUTA.length-1)].k))}})();
