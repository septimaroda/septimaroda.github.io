'use strict';
/* El repertorio de cada jugador: con qué parte según su grado, qué aprende al ganar, su truco especial y su don.
   El grado no cambia nunca dentro del juego: ese se lo entrega su mestre. Lo que crece son los movimientos y la práctica. */
const GB=['martelo','bencao','chapa','frente','queixada','armada','rasteira','compasso','banda','gancho','rodado','costas','solta','tesoura','arco'],
 FB=['au','role','macaco','mortal','raiz','banan','sdobrado','batido','rins','semmao','macalat','piao','seca','aufe','aucostas','dupla','mariposa','troca','lua','parafuso','bandeira','moinho','relogio','helico','piaocab','pirueta'],
 /* el juego de Angola: bajo, con las manos en el suelo y sin mortales */
 GA=['frente','compasso','rasteira','bencao','costas','tesoura','banda'],FA=['aufe','role','rins','banan'],ANG=[...GA,...FA],
 PREG=['martelo','armada','rasteira','rodado','compasso','gancho','queixada','solta','chapa','frente','bencao','arco','tesoura','banda','costas'],
 PREF=['mortal','raiz','parafuso','dupla','seca','sdobrado','mariposa','batido','lua','macaco','bandeira','semmao','helico','piao','pirueta','macalat','piaocab','relogio','moinho','aucostas','au','banan','rins','troca','role','aufe'];
const RANGO={n:1,N:1,a:2,s:2,v:2,t:2,d:3,u:3,D:3,e:3,o:4,f:4,i:5,I:5,w:5,p:6,P:6,c:7,m:8,L:8},/* los golpes de la base los saben todos: martelo, bênção, chapa, las medias lunas, queixada, armada y rasteira */BASE_N=[,[7,3],[8,5],[9,6],[10,8],[12,10],[13,13],[15,16],[15,20]];
const esGolpe=g=>!!GOLPES[g],rango=k=>{const g=quienEs(k);return g&&g.g?RANGO[g.g]:1},maestria=k=>(rango(k)-1)/7;
const esA=k=>{const g=quienEs(k);return!!(g&&g.e==='a')};
/* con qué movimientos parte cada uno */
function base(k){const[a,b]=BASE_N[rango(k)],o=(x,y)=>esA(k)?[...x,...y.filter(q=>!x.includes(q))]:y;/* la rasteira la aprenden todos al empezar */return[...new Set([...o(GA,GB).slice(0,a),'rasteira',...o(FA,FB).slice(0,b)])]}
const ficha=k=>{const P=G.per||(G.per={}),f=P[k]||(P[k]={});f.ap=f.ap||[];f.u=f.u||{};f.gan=f.gan||0;return f};
const truco=k=>{const f=G.per&&G.per[k];return f&&f.esp||(quienEs(k)||{}).t||'macaco'},don=k=>(quienEs(k)||{}).h||'oido';
function sabe(k){const s=new Set([...base(k),truco(k),...secuDe(k),...ficha(k).ap]);return[...GB,...FB].filter(m=>s.has(m))}
const faltan=k=>{const s=sabe(k);return[...GB,...FB].filter(m=>!s.includes(m))};
const orden=L=>[...L.filter(esGolpe),...L.filter(m=>!esGolpe(m))];
/* los diez botones de tu turno: los que elegiste, o una mano armada según lo que sabe el jugador */
function botonesDe(k,angola){if(angola)return[...GA.slice(0,6),...faDe(k)];const s=sabe(k),m=(ficha(k).mios||[]).filter(x=>s.includes(x));if(m.length>=4)return orden(m).slice(0,10);
  /* primero su secuencia, después lo que le gusta a su manera de jugar */const t=truco(k),z=familia(k),q=secuDe(k),arma=(P,n,gu)=>{const L=[...new Set([...q.filter(x=>P.includes(x)),...gu,...P])].filter(x=>s.includes(x)&&P.includes(x)),r=L.slice(0,n);if(P.includes(t)&&!r.includes(t))r[Math.min(r.length,n)-1]=t;return r};const g=arma(PREG,5,GUSTA[z]),f=arma(PREF,5,GUSTAF[z]);
  for(const x of s)if(g.length+f.length<10&&!g.includes(x)&&!f.includes(x))(esGolpe(x)?g:f).push(x);return[...g,...f]}
/* la práctica: cada movimiento hecho justo en el pulso cuenta; con diez, treinta y ochenta gana una marca y quita un poco más de vida */
const MARCAS=[10,30,80],marcas=(k,g)=>{const n=ficha(k).u[g]||0;return MARCAS.filter(x=>n>=x).length};
function practica(g,q){if(q<3||J.modo!=='roda')return;const f=ficha(yo.quien),a=marcas(yo.quien,g);f.u[g]=(f.u[g]||0)+1;const b=marcas(yo.quien,g);if(b>a)(J.nuevas=J.nuevas||[]).push([g,b])}
/* tres opciones para aprender: el golpe que sigue, el floreo que sigue y uno al azar */
function opciones(k){const L=faltan(k),r=[],pon=x=>{if(x&&!r.includes(x))r.push(x)};pon(L.find(esGolpe));pon(L.find(m=>!esGolpe(m)));const o=L.filter(m=>!r.includes(m));while(r.length<3&&o.length)pon(o.splice(al(o.length),1)[0]);return r}
function aprende1(k,g){const f=ficha(k);if(!f.ap.includes(g))f.ap.push(g);if(f.mios&&f.mios.length<10)f.mios.push(g);guarda();if(window.Nube)Nube.guarda()}
const DON={fuerza:[['Fuerza','Força'],['Sus golpes quitan más vida','Seus golpes tiram mais vida']],aguante:[['Aguante','Fôlego'],['Pierde menos vida','Perde menos vida']],axe:[['Axé','Axé'],['Su truco especial se carga antes','Seu golpe especial carrega antes']],oido:[['Oído','Ouvido'],['El pulso le perdona más','O pulso perdoa mais']],malicia:[['Malicia','Malícia'],['Su rasteira bota con más facilidad','Sua rasteira derruba com mais facilidade']],vuelo:[['Vuelo','Voo'],['Sus floreos valen más','Seus floreios valem mais']]};
const nomDon=k=>tl(DON[don(k)][0]);

/* ================= la pantalla de tus movimientos */
const MI={esp:false};
function pideMios(){pintaMios();muestra('mios');$('#mios').scrollTop=0}
function pintaMios(){const g=GENTE[G.jug],k=g.k,s=sabe(k),A=G.jue==='a',L=botonesDe(k,A),o=$('#mios'),f=ficha(k),fal=faltan(k).length;
  o.querySelector('h2').textContent=T('mios');o.querySelector('.fic i').style.backgroundImage=`url(${fotoDe(k)})`;o.querySelector('.fic b').textContent=nom(g);o.querySelector('.fic p').textContent=comoJuega(k)+'.';o.querySelector('.fic small').textContent=nomDon(k)+': '+minus(tl(DON[don(k)][1]))+'.';{const Q=$('#msec');Q.querySelector('b').textContent=T('suSec');Q.querySelector('div').innerHTML=secuDe(k).map(m=>`<i class="${COLOR(m)?'mor':''}"><u></u><em></em></i>`).join('');[...Q.querySelectorAll('i')].forEach((e,i)=>{const m=secuDe(k)[i];ponIcono(e.firstChild,ICM[m]);e.lastChild.textContent=NOMBRE[m]})}$('#msabe').textContent=fal?T('sabeN',s.length,s.length+fal):T('sabeT');
  o.querySelector('.juem').innerHTML=JUES();const e=$('#bestr');ponIcono(e.querySelector('i'),ICM[truco(k)]);e.querySelector('b').textContent=T('esp');e.querySelector('span span').textContent=MI.esp?T('espToca'):(A&&NOMBRE_A[truco(k)]||NOMBRE[truco(k)]);e.setAttribute('aria-pressed',MI.esp);
  o.querySelector('.nota').textContent=A?T('miosA'):T('miosD',L.length)+(pocos()&&!L.some(esGolpe)?' '+T('sinGol'):pocos()&&L.every(esGolpe)?' '+T('sinFlo'):'');
  const cel=m=>{const sb=s.includes(m),n=marcas(k,m);return`<button data-g="${m}" class="${COLOR(m)?'mor':''}${sb?'':' cand'}" aria-pressed="${L.includes(m)}" ${sb?'':'disabled'}><em><i></i></em><span>${A&&NOMBRE_A[m]||NOMBRE[m]}</span><small>${[1,2,3].map(x=>`<u class="${x<=n?'on':''}"></u>`).join('')}</small></button>`};
  const F=A?[[T('golpes'),GA],[T('floreos'),faDe(k)]]:[[T('golpes'),GB],[T('floreos'),FB]];$('#lmios').innerHTML=F.map(([t,l])=>`<h3>${t}</h3><div>${l.map(cel).join('')}</div>`).join('');$$('#lmios button').forEach(b=>ponIcono(b.querySelector('i'),ICM[b.dataset.g]))}
function tocaMio(m){const k=GENTE[G.jug].k,f=ficha(k),A=G.jue==='a';clic();
  if(MI.esp){f.esp=m;MI.esp=false;guarda();pintaMios();M.dice(A&&VOZ_A[m]||VOZ[m],1);return}
  if(A){M.dice(VOZ_A[m]||VOZ[m],1);return}
  const L=botonesDe(k,false).slice(),i=L.indexOf(m);if(i>=0){if(L.length<=4){aviso(T('minimo'));return}L.splice(i,1)}else{if(L.length>=10){aviso(T('lleno'));return}L.push(m);M.dice(VOZ[m],1)}f.mios=orden(L);guarda();const y=$('#mios').scrollTop;pintaMios();$('#mios').scrollTop=y;if(window.Nube)Nube.guarda()}
let tav;function aviso(t,ms=2600){const o=$('#aviso'),m=!$('#menu').hidden,v=innerHeight>innerWidth,q=m&&v?$('#mfic').getBoundingClientRect().top:0;/* en el inicio va sobre el nombre, o a un lado: que no tape los botones */o.style.bottom=q>120?innerHeight-q+8+'px':'';o.style.left=m&&!v?'27vw':'';o.textContent=t;o.classList.add('on');clearTimeout(tav);tav=setTimeout(()=>o.classList.remove('on'),ms)}

/* ================= al ganar una roda se aprende algo nuevo, a elección */
function ofrece(){const k=yo.quien,o=$('#apre'),L=opciones(k),f=ficha(k);f.gan++;guarda();if(window.Nube)Nube.guarda();o.hidden=!L.length;if(!L.length)return;o.classList.remove('ya');o.querySelector('b').textContent=T('aprendeE',quienEs(k).n||nom(quienEs(k)));
  o.querySelector('div').innerHTML=L.map(g=>`<button data-g="${g}" class="${COLOR(g)?'mor':''}"><em><i></i></em><span>${esA(k)&&NOMBRE_A[g]||NOMBRE[g]}</span></button>`).join('');o.querySelectorAll('button').forEach(b=>{ponIcono(b.querySelector('i'),ICM[b.dataset.g]);b.onclick=()=>eligeNuevo(b)})}
function eligeNuevo(b){const o=$('#apre');if(o.classList.contains('ya'))return;o.classList.add('ya');const g=b.dataset.g,k=yo.quien;b.classList.add('va');aprende1(k,g);o.querySelector('b').textContent=T('aprendio',NOMBRE[g]);M.dice(esA(k)&&VOZ_A[g]||VOZ[g],1,M.ahora()+.25);M.toca('lv0',M.ahora(),.4);M.toca('ri0',M.ahora(),.12);E.confeti([0,1.2,-.3],50,1.2);muestraTruco(yo,g)}
/* un jugador muestra un movimiento */
function muestraTruco(q,g){const c=M.ciclo()-(J.desf||0);J.saluda=null;if(SALTOS[g])salta(q,g,c);else q.lanza({t:'golpe',g,esp:0,c0:c,ch:c+GOLPES[g].h*1.5/M.Tc,c1:c+1.5/M.Tc},c,.14/M.Tc)}
