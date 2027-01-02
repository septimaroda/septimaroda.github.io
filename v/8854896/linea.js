'use strict';
/* En línea: dos teléfonos y una sola roda. Cada uno manda lo que hace con la hora del berimbau, y cada uno decide en su propio
   teléfono si alcanzó a esquivar. Lo que llega de afuera se trata como texto ajeno: se revisa y nunca se escribe como código.
   Nada queda guardado: al cerrar la página, la sala se olvida. */
const TXN={
es:{linea:'Jugar en línea',apodo:'Tu nombre en la sala',va:'Entrando a la sala',sin:'No pude entrar a la sala',sinD:'Abre el juego con tu cuenta de Claude, desde la invitación que te llegó, y prueba otra vez.',otra:'Probar otra vez',solo:'Todavía no hay nadie más',soloD:'Deja esta pantalla abierta. Tu amigo aparece aquí apenas entre.',hay:'En la sala',tu:'Tú, en otro teléfono',invitar:'Invitar',espera:'Esperando a {0}',cancela:'Cancelar',ocupado:'Jugando',libre:'Libre',
  teInvita:'{0} te invita a una roda',pideRev:'{0} quiere la revancha',jugar:'Jugar',noAhora:'Ahora no',noPuede:'{0} no puede jugar ahora',seFue:'{0} salió de la sala',revancha:'Revancha',sala:'Volver a la sala',ganaste:'¡Ganaste la roda!',ganaO:'Ganó {0}',empate:'¡Empate!',buen:'¡Buen juego!',tiempo:'Se acabó el tiempo',salio:'{0} salió de la roda',corto:'Se cortó la conexión con {0}',sigo:'Se cortó la señal. Esperando a {0}',salirP:'¿Salir de la roda con {0}?',salir:'Salir',seguir:'Seguir',cruce:'¡Se cruzaron!',tarde:'Llegó primero',puntos:'Tus puntos',puntosO:'Puntos de {0}',
  como:'Cómo jugar con un amigo',comoL:['El dueño del juego toca Compartir e invita a su amigo por correo.','El amigo acepta la invitación desde ese correo, con su cuenta de Claude. La gratuita sirve.','Los dos tocan «En línea» a la misma hora, y uno invita al otro.','Toca Chat para escribirse, también en plena roda.'],ve:'En la sala se ven tu nombre, tu jugador, lo que escribas en el chat y el lugar que elijas. Nunca tu ubicación exacta.',lugar:'¿Desde dónde juegas?',soloP:'{0}, solo el país',oculto:'No mostrar',otrosP:'Otros países',entro:'{0} entró a la sala desde {1}',entroS:'{0} entró a la sala',losdos:'Los dos en el mismo lugar'},
pt:{linea:'Jogar on-line',apodo:'Seu nome na sala',va:'Entrando na sala',sin:'Não consegui entrar na sala',sinD:'Abra o jogo com a sua conta do Claude, pelo convite que você recebeu, e tente de novo.',otra:'Tentar de novo',solo:'Ainda não tem mais ninguém',soloD:'Deixe esta tela aberta. Seu amigo aparece aqui assim que entrar.',hay:'Na sala',tu:'Você, em outro telefone',invitar:'Convidar',espera:'Esperando {0}',cancela:'Cancelar',ocupado:'Jogando',libre:'Livre',
  teInvita:'{0} convida você para uma roda',pideRev:'{0} quer a revanche',jugar:'Jogar',noAhora:'Agora não',noPuede:'{0} não pode jogar agora',seFue:'{0} saiu da sala',revancha:'Revanche',sala:'Voltar à sala',ganaste:'Você ganhou a roda!',ganaO:'{0} ganhou',empate:'Empate!',buen:'Bom jogo!',tiempo:'Acabou o tempo',salio:'{0} saiu da roda',corto:'Caiu a conexão com {0}',sigo:'Caiu o sinal. Esperando {0}',salirP:'Sair da roda com {0}?',salir:'Sair',seguir:'Continuar',cruce:'Se cruzaram!',tarde:'Chegou primeiro',puntos:'Seus pontos',puntosO:'Pontos de {0}',
  como:'Como jogar com um amigo',comoL:['O dono do jogo toca em Compartilhar e convida o amigo por e-mail.','O amigo aceita o convite por esse e-mail, com a conta dele do Claude. A gratuita serve.','Os dois tocam em “On-line” na mesma hora, e um convida o outro.','Toque em Chat para conversar, também durante a roda.'],ve:'Na sala aparecem o seu nome, o seu jogador, o que você escrever no chat e o lugar que você escolher. Nunca a sua localização exata.',lugar:'De onde você joga?',soloP:'{0}, só o país',oculto:'Não mostrar',otrosP:'Outros países',entro:'{0} entrou na sala, de {1}',entroS:'{0} entrou na sala',losdos:'Os dois no mesmo lugar'}};
/* en la página propia la sala es abierta: sin cuenta y sin invitación */
const ABIERTA=!!window.SalaAbierta;
if(ABIERTA){Object.assign(TXN.es,{sinD:'Revisa tu conexión a internet y prueba otra vez.',solo:'Todavía no hay nadie en la sala',soloD:'Comparte el enlace y deja esta pantalla abierta: quien entre aparece aquí.',como:'Cómo jugar en línea',comoL:['Comparte el enlace. Nadie necesita cuenta ni invitación.','Quien toque «Jugar en línea» aparece en esta lista.','Toca Invitar y empieza la roda.','Toca Chat para escribirse, también en plena roda.'],ve:'En la sala se ven tu nombre, tu jugador, lo que escribas en el chat y el lugar que elijas; si no eliges, solo tu país. Nunca tu ubicación exacta. Durante la roda, los dos teléfonos se conectan entre sí.',comp:'Compartir el enlace',compT:'Juguemos capoeira en línea en la Séptima Roda. Entra, toca «Jugar en línea» y nos vemos en la sala:',copiado:'Enlace copiado'});
 Object.assign(TXN.pt,{sinD:'Verifique sua conexão com a internet e tente de novo.',solo:'Ainda não tem ninguém na sala',soloD:'Compartilhe o link e deixe esta tela aberta: quem entrar aparece aqui.',como:'Como jogar on-line',comoL:['Compartilhe o link. Ninguém precisa de conta nem convite.','Quem tocar em “Jogar on-line” aparece nesta lista.','Toque em Convidar e a roda começa.','Toque em Chat para conversar, também durante a roda.'],ve:'Na sala aparecem o seu nome, o seu jogador, o que você escrever no chat e o lugar que você escolher; se não escolher, só o seu país. Nunca a sua localização exata. Durante a roda, os dois telefones se conectam entre si.',comp:'Compartilhar o link',compT:'Vamos jogar capoeira on-line na Séptima Roda. Entre, toque em “Jogar on-line” e a gente se vê na sala:',copiado:'Link copiado'})}
for(const l in TXN)Object.assign(TXT[l],Object.fromEntries(Object.entries(TXN[l]).map(([k,v])=>['n_'+k,v])));
const Tn=(k,...a)=>{let s=ti(TXN)[k];a.forEach((x,i)=>s=s.split('{'+i+'}').join(x));return s};

const LIN={R:null,est:'no',con:false,P:[],yo:null,a:null,aT:0,aN:'',m:null,vistas:new Set(),mudo:{},preg:null,e:'',hue:''};
const DURA=()=>LIN.m&&LIN.m.cs?126:100,ESPERA=30000;   // cuánto dura una roda en línea, en ciclos del berimbau; cuánto se espera una respuesta
const H=()=>performance.now(),r3=x=>Math.round(x*1000)/1000,num=x=>typeof x==='number'&&isFinite(x);
const limpio=(s,n)=>typeof s==='string'?s.replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u200b-\u200f\u2028-\u202f\u2060-\u206f\ufeff]/g,'').replace(/\s+/g,' ').trim().slice(0,n):'';
/* los apodos feos no se muestran: sale el nombre del jugador elegido */
const FEO=/\bp[u*]t[ao]s?\b|\bhij[oa] de|conchetu|\bconch[ae]\b|culia|\bweon|maric[o]n|\bculos?\b|mierd|\bcaga|\bpenes?\b|\bvergas?\b|\bzorras?\b|caralh|\bporra\b|bucet|\bviad[oa]|\bfod[aei]|\bmerda|piranha|\bcuz[a]?o|hitler|\bnazi|\bfuck|\bshit|\bbitch|\bnigg|\bcunt|\bporn|\bsex[oy]?\b/i,decente=(n,j)=>n&&!FEO.test(n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/0/g,'o').replace(/1/g,'i').replace(/3/g,'e').replace(/4/g,'a'))?n:typeof j==='string'&&quienEs(j)?deQuien(j):'?';
const apodo=()=>limpio(G.nick||'',14)||GENTE[G.jug].n||T(GENTE[G.jug].a?'alumnaC':'alumnoC'),deQuien=k=>{const g=quienEs(k);return g.n||T(g.a?'alumnaC':'alumnoC')};
const manda=o=>{const p=LIN.R&&LIN.R.presence(o);if(p&&p.catch)p.catch(e=>{if(e&&e.code==='invalid_argument')console.warn(e.message)})};
const miEstado=()=>LIN.m&&LIN.m.fase!=='fin'||J.ocupado||Mapa.va?'o':J.modo==='menu'?'l':J.modo==='fin'?'f':'o';

/* ================= la sala */
async function conecta(){if(LIN.est==='ok'||LIN.est==='va')return;LIN.est='va';LIN.tarda=false;LIN.t0=H();setTimeout(()=>{if((LIN.est==='va'||LIN.est==='ok')&&!LIN.con){LIN.tarda=true;pintaLinea()}},18000);pintaLinea();let R=null;try{R=ABIERTA?new SalaAbierta(window.SALA_OP||{}):window.claude&&window.claude.use?await window.claude.use('room'):null}catch(e){console.warn(e)}
  if(!R){LIN.est='sin';pintaLinea();return}LIN.R=R;const mal=()=>{if(LIN.est==='sin')return;LIN.est='sin';LIN.R=null;LIN.P=[];if(LIN.m&&LIN.m.fase!=='fin')seFue('corto');pintaLinea()};
  LIN.est='ok';G.lin=1;guarda();Mundo.carga().then(()=>{LIN.hue='';Mundo.llena();pintaLinea()}).catch(()=>{});R.onPeers(oyeSala,mal);R.onConnection(v=>{if(v&&!LIN.con)LIN.desde=H();LIN.con=v;if(v)LIN.tarda=false;pintaLinea()},mal);presenta();if(Charla.mios.length)Charla.saca();if(!LIN.reloj)LIN.reloj=setInterval(late,125);pintaLinea()}
function presenta(){if(!LIN.R)return;LIN.e=miEstado();manda({v:1,w:2,n:apodo(),j:GENTE[G.jug].k,g:G.jue,e:LIN.e,a:LIN.a,u:miLugar()})}
/* lo que dice otro teléfono, revisado campo por campo */
function lee(p){const x=p.presence||{},a=x.a&&typeof x.a==='object'?x.a:null;return{id:String(p.peer),mia:!!p.isMe,n:decente(limpio(x.n,14),x.j),j:typeof x.j==='string'&&quienEs(x.j)?x.j:'p0',g:x.g==='a'?'a':'r',u:typeof x.u==='string'&&RELU.test(x.u)?x.u:'',e:['l','f'].includes(x.e)?x.e:'o',a:a?{p:String(a.p||''),id:limpio(a.id,16),s:['pide','ok','no'].includes(a.s)?a.s:'',g:a.g==='a'?'a':'r',l:lim(Math.floor(+a.l)||0,0,5),r:!!a.r,d:a.d===1?1:0}:null,w:x.w>=2?2:1,y:x.y===1,x}}
function oyeSala(){const R=LIN.R;if(!R)return;const L=R.peers(),y=L.find(p=>p.sameTab);LIN.yo=y?String(y.peer):LIN.yo;LIN.P=L.filter(p=>!p.sameTab&&p.kind==='viewer'&&p.presence&&p.presence.v===1).slice(0,40).map(lee);
  /* quien va llegando: el mapa vuela hasta su lugar */const ya=LIN.ya||(LIN.ya=new Set()),nuevo=LIN.con&&LIN.desde&&H()-LIN.desde>4000;for(const p of LIN.P){if(ya.has(p.id)||p.mia)continue;ya.add(p.id);if(!nuevo||p.e==='o')continue;const l=Mundo.lugar(p.u);if(l)Mundo.llega(p);if($('#lin').hidden&&J.modo==='menu')aviso(l?Tn('entro',p.n,Mundo.texto(l)):Tn('entroS',p.n))}
  for(const p of LIN.P)Charla.oye(p,p.x.t);
  const m=LIN.m;if(m){const o=LIN.P.find(p=>p.id===m.otro);if(o){m.falta=0;leeOtro(o.x);if(o.x.m)Charla.oye(o,o.x.m.h)}else if(!m.falta)m.falta=H()}
  invitaciones();pintaLinea()}
/* invitar, aceptar y decir que no: todo va en lo que cada uno muestra de sí mismo */
function invita(o,rev){if(LIN.a&&LIN.a.s==='pide')return;const id=Math.random().toString(36).slice(2,10);LIN.a={p:o.id,id,s:'pide',g:rev&&LIN.m?LIN.m.g:G.jue,l:al(6),r:rev?1:0,d:o.w>=2?1:0};LIN.aT=H();LIN.aN=o.n;presenta();pintaLinea()}
function sinInvitar(){LIN.a=null;presenta();pintaLinea()}
function invitaciones(){const a=LIN.a,yo_=LIN.yo;if(a&&a.s==='pide'){const o=LIN.P.find(p=>p.id===a.p);if(!o){if(H()-LIN.aT>1500){aviso(Tn('seFue',LIN.aN));sinInvitar()}return}
    const b=o.a;if(b&&b.id===a.id&&b.s==='ok'){partida(o,a,true);return}if(b&&b.id===a.id&&b.s==='no'){aviso(Tn('noPuede',o.n));sinInvitar();return}
    /* los dos se invitaron a la vez: vale la de uno solo */if(b&&b.s==='pide'&&b.p===yo_&&o.id<yo_){acepta(o);return}return}
  if(LIN.preg){const o=LIN.P.find(p=>p.id===LIN.preg.id);if(!o||!o.a||o.a.id!==LIN.preg.a.id||o.a.s!=='pide')cierraPreg()}
  if(!LIN.preg&&['l','f'].includes(miEstado())){const o=LIN.P.find(p=>p.a&&p.a.p===yo_&&p.a.s==='pide'&&p.a.id&&!LIN.vistas.has(p.a.id)&&!(LIN.mudo[p.id]>H()));if(o){LIN.preg=o;const g=o.a.g==='a'||esA(o.j)||esA(GENTE[G.jug].k)?'a':'r';/* si uno de los dos es de Angola, se juega Angola */pregunta(Tn(o.a.r?'pideRev':'teInvita',o.n),T('jue'+g)+': '+minus(T('jue'+g+'D')),Tn('jugar'),Tn('noAhora'),()=>acepta(o),()=>{LIN.vistas.add(o.a.id);if(ABIERTA)LIN.mudo[o.id]=H()+90000;LIN.a={p:o.id,id:o.a.id,s:'no'};presenta()});M.toca('co0',M.ahora(),.5);M.toca('ri0',M.ahora()+.12,.12)}}}
function acepta(o){LIN.vistas.add(o.a.id);LIN.a={p:o.id,id:o.a.id,s:'ok'};presenta();partida(o,o.a,false)}
function pregunta(t,sub,si,no,f,g){const q=$('#linq');q.querySelector('p').textContent=t;q.querySelector('small').textContent=sub;const[a,b]=q.querySelectorAll('button');a.textContent=si;b.textContent=no;a.onclick=()=>{clic();cierraPreg();f()};b.onclick=()=>{clic('ui1');cierraPreg();g&&g()};q.hidden=false}
function cierraPreg(){LIN.preg=null;$('#linq').hidden=true}

/* ================= pintar la sala: los nombres ajenos entran siempre como texto */
const nodo=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
function insignia(){const n=LIN.P.filter(p=>!p.mia).length,b=$('#blin');b.textContent=T('linea')+(LIN.est==='ok'&&n?' ('+n+')':'')}
function pintaLinea(){insignia();const o=$('#lin');if(o.hidden)return;const g=GENTE[G.jug],ok=LIN.est==='ok'&&LIN.con;$('#linyo i').style.backgroundImage=`url(${fotoDe(g.k)})`;const inp=$('#linn');if(document.activeElement!==inp)inp.value=limpio(G.nick||'',14);inp.placeholder=g.n||T(g.a?'alumnaC':'alumnoC');
  const L=LIN.P.map(p=>[p.id,p.n,p.j,p.e,p.mia,p.g,p.u]),h=JSON.stringify([L,LIN.est,LIN.tarda,ok,LIN.a,G.idi,LIN.yo,G.lu,!!Mundo.d]);if(h===LIN.hue)return;LIN.hue=h;$('#linmapa').hidden=!(ok&&Mundo.d&&Mundo.gente().length);$('#linlu').hidden=!Mundo.d;const c=$('#linl');c.textContent='';
  if(LIN.est==='sin'||LIN.tarda&&!ok){c.append(nodo('h3','',Tn('sin')),nodo('p','',Tn('sinD')));const b=nodo('button','pri',Tn('otra'));b.onclick=()=>{clic();LIN.tarda=false;if(LIN.est==='sin')LIN.est='no';else setTimeout(()=>{if(!LIN.con){LIN.tarda=true;pintaLinea()}},9000);pintaLinea();conecta()};c.append(b);return}
  if(!ok){c.append(nodo('h3','va',Tn('va')));return}
  if(!LIN.P.length){c.append(nodo('h3','',Tn('solo')),nodo('p','',Tn('soloD')));return}
  c.append(nodo('h3','',Tn('hay')));for(const p of LIN.P){const f=nodo('div','fi'),i=nodo('i');i.style.backgroundImage=`url(${fotoDe(p.j)})`;const s=nodo('span');const l=p.mia?null:Mundo.lugar(p.u);s.append(nodo('b','',p.n),nodo('small','',p.mia?Tn('tu'):deQuien(p.j)));if(l)s.append(nodo('small','lu',Mundo.texto(l)));f.append(i,s);const mia=LIN.a&&LIN.a.s==='pide'&&LIN.a.p===p.id,b=nodo('button',mia?'esp':'',mia?Tn('cancela'):p.e==='o'?Tn('ocupado'):Tn('invitar'));b.disabled=!mia&&(p.e==='o'||!!(LIN.a&&LIN.a.s==='pide'));b.onclick=()=>{clic();mia?sinInvitar():invita(p)};f.append(b);c.append(f);if(mia)c.append(nodo('p','esp',Tn('espera',p.n)))}}
async function comparte(){clic();const u=location.href.split(/[?#]/)[0],t=Tn('compT');try{if(navigator.share){await navigator.share({title:'Séptima Roda',text:t,url:u});return}}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(t+' '+u);aviso(Tn('copiado'))}catch(e){aviso(u)}}
function abreLinea(){$('#linj').innerHTML=JUES();pintaMenu();muestra('lin');$('#lin').scrollTop=0;LIN.hue='';$('#lincomo ol').textContent='';for(const x of Tn('comoL'))$('#lincomo ol').append(nodo('li','',x));if(ABIERTA){let b=$('#lincomp');if(!b){b=nodo('button','pri');b.id='lincomp';b.onclick=comparte;$('#lincomo ol').after(b)}b.textContent=Tn('comp')}Mundo.llena();pintaLinea();conecta();if(LIN.R)presenta()}

/* ================= los dos relojes: cada teléfono manda su hora y el otro se la devuelve; vale la vuelta más corta */
function late(){const e=miEstado(),n=H();Charla.late();if(LIN.R&&e!==LIN.e){if(e==='o'&&LIN.preg){LIN.vistas.add(LIN.preg.a.id);cierraPreg()}presenta();invitaciones()}if(LIN.a&&LIN.a.s==='pide'&&n-LIN.aT>ESPERA){aviso(Tn('noPuede',LIN.aN));sinInvitar();if(J.lin)revancha()}
  const m=LIN.m;if(!m)return;if(m.fase==='fin'){if(J.lin&&m.pe!==J.pts){m.pe=J.pts;publica()}return}if(n-m.pT>(m.mu.length<8?200:900)){m.pT=n;m.pi++;publica()}
  if(m.fase==='carga'){if(m.host&&m.listo&&m.ol&&m.T0===null&&(m.mu.length>5||n-m.listoT>3500&&m.mu.length)){m.cs=m.tc&&m.otc;m.t0h=m.T0=Math.round(n+2400);publica()}if(n-m.vivo>22000)seFue('corto')}
  else{const s=n-m.vivo;if(s>14000||m.falta&&n-m.falta>9000)seFue(m.falta?'salio':'corto');else if(s>4200&&!m.av){m.av=1;aviso(Tn('sigo',m.n))}else if(s<1500)m.av=0;
    /* si los relojes se separan, el del invitado se corrige de a poco */
    if(!m.host&&m.ot0!==undefined&&M.ban&&!M.ban.tema){const d=(m.ot0-m.off)-m.T0;if(Math.abs(d)>22){const k=lim(d,-3,3);m.T0+=k;M.ban.t0+=k/1000}}}}
function publica(){const m=LIN.m;if(!m)return;const t=r3(H());manda({e:LIN.e,k:{i:m.pi,t},o:m.eco?{i:m.eco.i,t:m.eco.t,r:m.eco.r,s:t}:null,m:{id:m.id,l:m.listo?m.tc?2:1:0,c:m.cs?1:0,t0:m.t0h,v:r3(J.vida[0]),p:Math.round(J.pts||0),w:m.act,z:m.res,h:Charla.fresco()}})}
function leeOtro(x){const m=LIN.m,n=H(),k=x.k,o=x.o,y=x.m;if(!y||typeof y!=='object'||y.id!==m.id){if(m.vio&&m.fase!=='fin')seFue('salio');return}m.vio=true;
  if(k&&num(k.i)&&num(k.t)&&(!m.eco||k.i>m.eco.i)){m.eco={i:k.i,t:k.t,r:r3(n)};m.vivo=n;if(m.mu.length<8&&n-m.eT>90){m.eT=n;publica()}}
  if(o&&num(o.i)&&num(o.t)&&num(o.r)&&num(o.s)&&o.i>m.oi){m.oi=o.i;const d=(n-o.t)-(o.s-o.r);if(d>=0&&d<4000){m.mu.push([d,((o.r-o.t)+(o.s-n))/2]);if(m.mu.length>16)m.mu.shift();m.off=m.mu.reduce((a,b)=>b[0]<a[0]?b:a)[1]}}
  if(y.l){m.ol=true;m.otc=y.l===2}if(!m.host&&num(y.t0)&&m.mu.length>3){m.ot0=y.t0;if(m.T0===null){m.cs=!!y.c&&m.tc;m.T0=y.t0-m.off}}
  if(num(y.p))m.po=lim(Math.round(y.p),0,9999999);if(m.fase!=='juego')return;
  for(const a of Array.isArray(y.w)?y.w.slice(-8):[])if(a&&num(a.i)&&a.i>m.va&&a.i<m.va+60){m.va=a.i;recibe(a)}
  for(const r of Array.isArray(y.z)?y.z.slice(-8):[])if(r&&num(r.i)&&r.i>m.vr&&r.i<m.vr+60){m.vr=r.i;contesto(r)}
  if(num(y.v)){const v=lim(y.v,0,1);if(v!==J.vida[1]){const d=J.vida[1]-v;J.vida[1]=v;vidas();if(d>.03*gasto()){const e=$(LADOS[1]);e.classList.remove('toca');void e.offsetWidth;e.classList.add('toca');if(!v){M.toca('pf0',M.ahora(),.4);J.golpeCam=.02}}}}}

/* ================= la roda de a dos */
const hasta=async(f,ms)=>{const t=H();while(!f()){if(H()-t>ms)return false;await espera(60)}return true};
async function partida(o,a,host){if(J.ocupado||LIN.m&&LIN.m.id===a.id)return;const rec=GRABL[RUTA[a.l].k],qs=M.quiere()&&a.g!=='a'&&!esA(GENTE[G.jug].k)&&!esA(o.j);if(host)LIN.a={...a,s:'va'};cierraPreg();Charla.cierra();oir(0);if(Mapa.on)Mapa.cierra();const id=a.id,rv=!!J.lin;/* la roda grabada suena en los dos teléfonos o en ninguno. tc: ya la tengo; cs: la tenemos los dos */LIN.m={id,host,cs:false,tc:false,otc:false,otro:o.id,n:o.n,j:o.j,g:a.g,l:a.l,/* d: juego largo; solo si los dos tienen esta versión */d:a.d===1,fase:'carga',listo:false,listoT:0,ol:false,T0:null,t0h:null,ot0:undefined,off:0,mu:[],pi:0,pT:0,oi:0,eT:0,eco:null,vivo:H(),falta:0,vio:false,act:[],res:[],seq:0,rs:0,va:0,vr:0,mio:null,mios:[],po:0,av:0,gana:null,ido:''};
  const m=LIN.m;if(LIN.R&&LIN.R.enlaza)LIN.R.enlaza(o.id,host);J.ocupado=true;LIN.e='o';presenta();publica();let bien=false;try{
    /* mientras se arma la roda, el mapa va de tu lugar al suyo. Con la misma persona se ve una sola vez */M.baja(.55,.2);const arma=Promise.all([prepara(m.l,[m.j]),qs?Promise.race([M.traeCasa(rec).catch(()=>{}),espera(9000)]).then(()=>{m.tc=!!(M.casa&&M.casa.k===rec)}):0]);arma.catch(()=>{});if(o.u&&!Mundo.vistos.has(o.id)&&!rv){Mundo.vistos.add(o.id);if(!await Mundo.viaje(miLugar(),o.u,m.n))Mundo.vistos.delete(o.id)}
    await velo(async()=>{await arma;Mundo.fin();if(LIN.m!==m)return;m.listo=true;m.listoT=H();publica();if(!await hasta(()=>LIN.m!==m||m.fase==='fin'||m.T0!==null,24000)||LIN.m!==m||m.fase==='fin')return;
    cero();J.modo='roda';J.libre=false;J.lin=JUEGO;J.angola=J.anA=m.g==='a'||esA(yo.quien)||esA(m.j);J.L=RUTA[m.l];[J.tq,J.tk]=J.angola?['angola','b']:['grande','d'];muestra('hud');$('#pts').hidden=false;$('#ctl').style.visibility='';$('#lint').hidden=false;$('#lug b').textContent=T('jue'+(J.angola?'a':'r'));$('#lug span').textContent=T('con',m.n);
    const cs=m.cs&&M.casa&&M.casa.k===rec,z=cs?3:2,es_=(m.T0-H())/1000-M.lat();if(cs)M.empiezaCasa({espera:es_,axe:.45,intro:z,k0:M.casa.i[m.l%M.casa.i.length],R:M.casa,red:true});else M.empieza(J.tq,J.tk,{solo:true,espera:es_,axe:.45,pura:J.angola});J.quieto=true;E.sinEspiritus();J.ev=[{c:.35,t:'esp',q:0},{c:.40*z,t:'esp',q:1},{c:z+.3,t:'abre'}];m.fase='juego';m.vivo=H();LIN.a=host?null:LIN.a;hudGente();armaMandos();nuevoReto();const c=M.ciclo();cAnt=c;alPie(c,z);yo.pos=[-.586,0,-.75];el.pos=[.586,0,-.95];yo.yaw=100;el.yaw=-80;cartel(m.n,(cs?rodaDe():T('toque',M.T.n))+'\n'+T('jue'+(J.angola?'a':'r')),3);M.dice('g_'+m.j,1,M.ahora()+1.1);if(J.angola)M.dice(v2('v_angola'),1,M.ahora()+2.4);bien=true})}catch(e){}finally{J.ocupado=false}
  if(!bien){const x=m.ido||'corto';if(LIN.m===m){LIN.m=null;LIN.a=null;manda({m:null,k:null,o:null});if(LIN.R&&LIN.R.suelta)LIN.R.suelta()}Mundo.fin();aviso(Tn(x,m.n));if(rv&&J.modo==='fin'&&J.lin)J.lin=null;await menu();abreLinea()}}
/* se fue o se cortó: la roda termina ahí */
function seFue(q){const m=LIN.m;if(!m||m.fase==='fin')return;m.ido=q;const j=m.fase==='juego';m.fase='fin';if(!j)return;m.gana=J.vida[0]>=J.vida[1]?true:null;aviso(Tn(q,m.n));acaba()}
function acaba(){if(M.ban&&M.ban.casa)M.ban.remata();const c=M.ciclo()-J.desf,z=Math.ceil(Math.max(c+.4,J.piso||0));J.quieto=true;J.at=J.cola=J.colaD=null;guia(null);anillos(null);J.ev=[{c:z,t:'mano',gana:LIN.m&&LIN.m.gana===true},{c:z+2,t:'fin'}]}
/* lo que hago yo sale con su hora; van siempre las últimas ocho cosas, por si una se pierde */
function sale(o){const m=LIN.m;if(!m||m.fase!=='juego')return 0;o.i=++m.seq;m.act.push(o);if(m.act.length>8)m.act.shift();publica();return o.i}
const JUEGO={
  get jue(){return LIN.m?LIN.m.g:G.jue},nombres:()=>[apodo(),LIN.m?LIN.m.n:''],
  /* el golpe sale con más anticipación que contra la máquina: el aviso tiene que alcanzar a llegar al otro teléfono, y si la red es lenta, más */
  W:()=>{const m=LIN.m,d=m&&m.mu.length?Math.min(...m.mu.map(x=>x[0])):300;return Math.max(.62,(.84+lim(d/2000,.06,.55))/M.Tc)},
  golpe(o){const m=LIN.m;if(!m)return;const tp=GOLPES[o.g].tipo,s=r3(o.c),h=r3(o.ch);let x=0,z=0;
    if(o.at){/* lo tiro mientras viene el suyo: solo vale si llega antes, o si le barro el pie de apoyo a tiempo */const a=o.at;if(tp==='barrida'&&GOLPES[a.g].tipo!=='barrida'?o.q>1&&s<a.ideal+.1:h<=a.hit+.02){x=1;a.res='cortado';guia(null);anillos(null);JUEGO.res(a,'corta',0);voz(T('contra'),'oro')}else z=1}
    const cae=!Contacto.vale(yo,el)?'':o.esp||o.g==='tesoura'?'tirab':o.g==='rasteira'?'sentada':o.comb?(tp==='recto'?'volta':'tirab'):o.q===3&&tp==='recto'?'volta':'',w=r3(lim(((cae?.17:[0,.08,.115,.15][o.q])+(o.esp?.10:0)+(o.comb?.07:0))*o.fu*(x?1.25:1)*(o.rep?.5:1)*.56,.02,.22));
    m.mio={...o,s,h,x,z,cae,ya:!!z,i:sale({t:'g',g:o.g,e:o.e,s,h,q:o.q,w,k:cae,x,z,b:o.esp?1:0})};m.mios.push(m.mio);if(m.mios.length>4)m.mios.shift()},
  vuelo(g,c,d,esp){sale({t:'s',g,s:r3(c),w:r3(lim(d*.5,0,.16)),b:esp?1:0})},
  mueve(d){sale({t:'d',d,s:r3(M.ciclo()-J.desf)})},
  res(a,v,q){const m=LIN.m;if(!m||a.id===undefined)return;m.res.push({i:++m.rs,r:a.id,v,q});if(m.res.length>8)m.res.shift();publica()},
  floreo(w){const k=J.vida[0];quita(0,Math.min(w,Math.max(0,k-.02)))},   // con un floreo no se gana la roda: se gana con el juego
  reloj(c){const m=LIN.m;if(!m||m.fase!=='juego')return;const q=Math.max(0,Math.ceil((DURA()-c)*M.Tc)),t=Math.floor(q/60)+':'+String(q%60).padStart(2,'0');if(t!==m.t){m.t=t;$('#lint').textContent=t}
    if(c>=DURA()&&!m.corta){m.corta=c+1.6;J.quieto=true;J.cola=J.colaD=null;voz(Tn('tiempo'),'oro');if(!m.cs)M.toca('ie0',M.ahora(),.7,'voz')}else if(m.corta&&c>=m.corta){const a=r3(J.vida[0]),b=r3(J.vida[1]);JUEGO.fin(a>b?true:a<b?false:null)}},
  fin(g){const m=LIN.m;if(!m||m.fase!=='juego')return;m.gana=J.vida[0]<=0&&J.vida[1]<=0?null:g;publica();m.fase='fin';if(g)J.venc++;acaba()},
  menu(v){if(!v||document.hidden||J.quieto&&J.ev.length||!$('#linq').hidden)return;pregunta(Tn('salirP',LIN.m?LIN.m.n:''),'',Tn('salir'),Tn('seguir'),()=>JUEGO.vuelve())},
  /* los resultados, con la revancha a un toque */
  resultado(){const m=LIN.m;if(!m)return;cierraPreg();const f=$('#fin>div'),g=m.gana;f.children[0].textContent=m.ido?Tn(m.ido,m.n):g===true?Tn('ganaste'):g===false?Tn('ganaO',m.n):Tn('empate');f.children[1].textContent=m.ido?'':Tn('buen');f.children[2].hidden=true;
    const D=[[Tn('puntos'),J.pts.toLocaleString(locI())],[Tn('puntosO',m.n),(m.po||0).toLocaleString(locI())],[T('marcados'),String(J.marcados)],[T('esqs'),String(J.esq)],[T('caidasN'),String(J.caidasN)]];f.children[3].textContent='';for(const[a,b]of D){const d=nodo('div');d.append(nodo('dt','',a),nodo('dd','',b));f.children[3].append(d)}
    if(g===true&&!m.ido)ofrece();else $('#apre').hidden=true;$('#botra').hidden=$('#bper').hidden=true;$('#blug').style.gridColumn='1/-1';$('#bfin').onclick=()=>{clic();const o=LIN.P.find(p=>p.id===m.otro);if(o){invita(o,true);revancha()}};muestra('fin');revancha()},
  vuelve(){M.toca('ui1',M.ahora(),.34);menu().then(()=>abreLinea())},
  suelta(){J.lin=null;$('#lint').hidden=true;if(LIN.m)LIN.m.fase='fin';LIN.m=null;LIN.a=null;manda({m:null,k:null,o:null,a:null});if(LIN.R&&LIN.R.suelta)LIN.R.suelta();cierraPreg()}};
function revancha(){const m=LIN.m,b=$('#bfin');if(!m||!J.lin||J.modo!=='fin')return;const o=LIN.P.find(p=>p.id===m.otro),p=LIN.a&&LIN.a.s==='pide';b.textContent=p?Tn('espera',m.n):Tn('revancha');b.disabled=!o||p}

/* ================= lo que llega del otro teléfono */
function posEsq(d,c,a,h){const Tc=M.Tc;if(d==='arriba'){el.lanza({t:'au',g:J.angola?'aufe':'au',esp:al(2),c0:c,c1:c+Math.max(.62,.9/Tc),yaw:el.yaw,k:.66},c,.10/Tc);return}const v=a?lado(a.g,a.e):1;el.lanza({t:'pose',p:d==='abajo'?(v>0?MO.poses.cocI:MO.poses.coc):d==='izq'?MO.poses.lat:MO.poses.latD,hasta:h},c,.16/Tc)}
const LADO4=['izq','der','abajo','arriba'];
function recibe(a){const m=LIN.m,c=M.ciclo()-J.desf,g=String(a.g||''),esp=!!a.b;if(a.t==='d'){if(!el.act&&LADO4.includes(a.d))posEsq(a.d,c,null,c+.5);return}
  if(a.t==='s'){if(!SALTOS[g]||abajo(el))return;const w=lim(+a.w||0,0,.16);salta(el,g,c,{caida:w?{danoYo:w}:{}});nombre(g,1,COLOR(g));if(esp){E.espiritu(el.m,el.quien,3.);cartel(nomMov(g),T('esp')+(nomEsp(el.quien)?'\n'+nomEsp(el.quien):''),1.4,true);M.dice(v2('v_esp'),.8)}return}
  if(a.t!=='g'||!GOLPES[g]||!num(a.s)||!num(a.h))return;const s=lim(a.s,c-2.5,c+.2),h=lim(a.h,c-.4,c+1.6),e=a.e?1:0,y=m.mio,vuela_=!!(y&&!y.ya&&y.h>s-.02);
  /* solo se ve: no hay a quién responderle */
  const pasa=()=>{el.lanza({t:'golpe',g,esp:e,c0:Math.min(s,c),ch:Math.max(h,c+.05),c1:Math.max(h,c+.05)+.46},c,.2);nombre(g,1)};
  if(a.z){pasa();return}if(h<c+.02||abajo(yo)&&(yo.act.u||0)<.7){pasa();JUEGO.res({id:a.i},'nada',0);return}
  if(vuela_&&!a.x){if(Math.abs(y.s-a.s)<.3){pasa();y.ya=true;voz(Tn('cruce'),'med');return}if(y.s<a.s){pasa();return}}
  if(vuela_)y.ya=true;empiezaGolpe({g,esp:e,c:h-GOLPES[g].en,truco:esp?1:0,id:a.i},c);Object.assign(J.at,{w:lim(+a.w||.07,.02,.22),cae:Contacto.vale(el,yo)&&['sentada','tirab','volta'].includes(a.k)?a.k:''})}
/* qué pasó con mi golpe, según el teléfono del otro */
function contesto(r){const m=LIN.m,a=m.mios.find(x=>x.i===r.r),c=M.ciclo()-J.desf;if(!a||a.ya)return;a.ya=true;
  if(LADO4.includes(r.v)||r.v==='f'){if(r.v!=='f')posEsq(r.v,c,a,Math.max(a.h+.16,c+.28));puntos(a.pts*.35,yo);if(a.q===3)voz(T('porpoco'),'med');if(a.g==='tesoura'&&yo.act&&yo.act.g==='tesoura'&&yo.act.cc===undefined)yo.act.cc=c;return}
  if(r.v==='corta'){voz(Tn('tarde'),'med');return}if(r.v!=='marco'&&r.v!=='cae')return;
  J.marcados++;J.ok++;J.combo++;combo();puntos(a.pts*(r.v==='cae'?2:1),yo);llena(.05);const ca=r.v==='cae'&&Contacto.vale(yo,el),pu=Contacto.llega(yo,el,a.g,ca?1:.55+.15*(a.q||1),ca,true);if(ca)tumba(el,a.cae||'sentada',c);else{voz(T(a.x?'contra':'marcaste'),'oro');if(!pu)el.lanza({t:'pose',p:MO.poses.marcado,hasta:c+.42},c,.12/M.Tc);el.cara(2,.5)}paraQue(a.g);
  if(!pu){const J1=E.jug[yo.m]&&E.jug[yo.m].J,q=a.e?'L':'R';M.toca('mk0',M.ahora(),.62);E.chispas(J1?sum(J1['A'+q],esc(J1['F'+q][0],.14)):[0,1.2,0],16,J.iris?'iris':[1,.82,.36],.9)}J.golpeCam=.014;J.zoom=.035}

(()=>{$('#blin').onclick=()=>{clic();oir(0);abreLinea()};$('#blinv').onclick=()=>{clic('ui1');if(LIN.a&&LIN.a.s==='pide')sinInvitar();pintaMenu();muestra('menu')};
  const n=$('#linn');n.oninput=()=>{G.nick=limpio(n.value,14);guarda();clearTimeout(LIN.nT);LIN.nT=setTimeout(presenta,350)};n.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')n.blur()};n.onblur=()=>{pintaLinea();scrollTo(0,0)};$('#linu').onchange=e=>{const v=e.target.value;G.lu=v==='-'?'-':RELU.test(v)?v:'';guarda();clic();LIN.hue='';pintaLinea();presenta();const l=Mundo.lugar(miLugar());if(l&&l.ciu&&Mundo.sv){Mundo.mio=performance.now()}};
  $('#lin').addEventListener('click',e=>{if(e.target.closest('[data-jue]'))setTimeout(presenta,0)});insignia();
  /* quien ya jugó en línea vuelve a la sala apenas abre el juego */
  const t=setInterval(()=>{if(J.modo!=='menu')return;clearInterval(t);if(G.lin)conecta()},900)})();
