'use strict';
/* El chat de la sala. Lo lee quien esté conectado en ese momento, juegue o no, y no se guarda en ninguna parte.
   Cada teléfono lleva sus últimos mensajes junto a su nombre: así quien va llegando alcanza a leerlos por unos minutos.
   La sala es abierta y también juegan niños: aquí no pasan enlaces, correos, teléfonos ni cuentas, las groserías se tapan, nadie puede
   inundar la sala y a cualquiera se le silencia con dos toques. Lo ajeno se revisa y entra siempre como texto. */
Object.assign(TXT.es,{hb:'Chat',ht:'Chat de la sala',hn:'{0} en la sala',hn1:'Por ahora solo tú',hp:'Escribe a la sala',he:'Enviar',hc:'Cerrar el chat',hap:'Apagar',hen:'Encender el chat',hoff:'El chat está apagado: no te llegan mensajes.',hinf:'Es un chat público: lo lee toda la sala y no se guarda. Cualquiera puede usar cualquier nombre, así que no des tu teléfono ni tu dirección. Si alguien molesta, toca su nombre y siléncialo.',hvac:'Nadie ha escrito todavía. Saluda a la sala.',hvac1:'Todavía no hay nadie más. Quien entre en los próximos 10 minutos leerá lo que escribas.',hsil:'Silenciar a {0}',hsi:'Silenciaste a {0}.',hdes:'Deshacer',hmin:'hace {0} min',hesc:'{0} está escribiendo',hesc2:'{0} están escribiendo',hy:' y ',hno:'Por seguridad, aquí no van enlaces, correos, teléfonos ni cuentas.',hesp:'Espera un momento antes de escribir otra vez.',hsin:'Sin conexión: el mensaje no salió.'});
Object.assign(TXT.pt,{hb:'Chat',ht:'Chat da sala',hn:'{0} na sala',hn1:'Por enquanto só você',hp:'Escreva para a sala',he:'Enviar',hc:'Fechar o chat',hap:'Desligar',hen:'Ligar o chat',hoff:'O chat está desligado: você não recebe mensagens.',hinf:'É um chat público: toda a sala lê e nada fica guardado. Qualquer um pode usar qualquer nome, então não passe seu telefone nem seu endereço. Se alguém incomodar, toque no nome e silencie.',hvac:'Ninguém escreveu ainda. Dê um oi para a sala.',hvac1:'Ainda não tem mais ninguém. Quem entrar nos próximos 10 minutos vai ler o que você escrever.',hsil:'Silenciar {0}',hsi:'Você silenciou {0}.',hdes:'Desfazer',hmin:'há {0} min',hesc:'{0} está escrevendo',hesc2:'{0} estão escrevendo',hy:' e ',hno:'Por segurança, aqui não entram links, e-mails, telefones nem contas.',hesp:'Espere um momento antes de escrever de novo.',hsin:'Sem conexão: a mensagem não saiu.'});
/* las frases viajan como un número: cada uno las lee en su idioma. Se agregan siempre al final, para no cambiarle el sentido a las de antes */
const FRASES=[['¡Axé!','Axé!'],['¡Buen juego!','Bom jogo!'],['¡Qué golpe!','Que golpe!'],['¡Buena esquiva!','Boa esquiva!'],['¡Dale, dale!','Vai, vai!'],['¡Uy, casi!','Quase!'],['Jajaja','Kkkkk'],['¿La revancha?','Revanche?'],['Hola, galera','Fala, galera!'],['¿Quién juega?','Quem joga?'],['Te invito','Te convido'],['Ya vuelvo','Já volto'],['Juguemos Angola','Vamos de Angola'],['Juguemos Regional','Vamos de Regional'],['Me tengo que ir','Tenho que ir'],['Espérame un poco','Espera um pouco']];
const FRA={sala:[8,9,13,12,10,15,11,1,6,0,14],roda:[0,2,3,5,4,6,1,7],fin:[1,7,6,0,15,11,14]};
const CHAT={dura:600000,largo:120,caben:5,guarda:60};   // cuánto se leen los míos, largo de un mensaje, cuántos llevo conmigo, cuántos se ven
/* del mismo largo que el original, para tapar la palabra justa */
const llano=s=>s.replace(/[^\x00-\x7f]/g,c=>c.normalize('NFD')[0]).replace(/[01345@$]/g,c=>({0:'o',1:'i',3:'e',4:'a',5:'s','@':'a',$:'s'})[c]).toLowerCase();
const SUCIO=/\bp[u*]t[ao]s?\b|jueput|\bconch(?:as?|e)\b|\bconch(?:et|es)u|\b(?:re)?culi(?:a|ao|ado|ada)s?\b|\bmaric(?:a|on|ona|one|ao)s?\b|\bculos?\b|\bmierd|\bpenes?\b|\bpico\b|\bvergas?\b|\bzorras?\b|\bcaralh|\bporra\b|\bbucet|\bviad[oa]s?\b|\bfod[aei]|\bmerdas?\b|\bcuz[a]?o\b|\bhitler|\bnazis?\b|\bfuck|\bshit|\bbitch|\bnigg|\bcunt|\bporno?\b|\bsexo?\b|\bsexy\b|\bnudes?\b|\bdesnud|\bc[ts]m\b|\bhdp\b|\bfdp\b|\bvsf\b|\bvtnc\b|\bkrl\b|\bq(?:l|lo|la|liao)\b/g;
const tapa=s=>{const p=llano(s);let r=s,m;SUCIO.lastIndex=0;while((m=SUCIO.exec(p))){const a=m.index;let b=a+m[0].length;while(b<p.length&&/\w/.test(p[b]))b++;r=r.slice(0,a+1)+'*'.repeat(b-a-1)+r.slice(b);SUCIO.lastIndex=b}return r};
const CONTACTO=/https?:|www\.|[^\s@]+@[^\s@]+\.[a-z]|(?:^|[\s(])@[\w.]{2,}|\b[\w-]{2,}\.(?:com|net|org|cl|br|io|me|ly|gg|tv|app|xyz|info|link|site|online|club|live)\b|(?:\d[\s.()-]{0,2}){8,}/i;
const limpioC=s=>typeof s==='string'?limpio(s.slice(0,400).normalize('NFC').replace(/[\u0300-\u036f\u0483-\u0489\u1ab0-\u1aff\u1dc0-\u1dff\u20d0-\u20f0\ufe20-\ufe2f]/g,''),CHAT.largo).replace(/[\ud800-\udbff]$/,''):'';

const Charla={
  log:[],vis:new Map(),lleg:new Map(),mud:new Map(),mios:[],ult:[],des:new Map(),sin:0,en:'',ab:false,sel:'',esc:false,tl:0,avT:0,
  on:()=>G.chat!=='n',dice:m=>typeof m.x==='number'?FRASES[m.x][lg()]:m.x,
  /* ---------- lo que escriben los demás. Llega repetido, por la sala y por la conexión directa: se cuenta una vez */
  oye(p,L){let v=this.vis.get(p.id);const pri=!v;if(pri){this.vis.set(p.id,v=new Set());if(this.vis.size>300)this.vis.delete(this.vis.keys().next().value)}if(!Array.isArray(L))return;
    for(const e of L.slice(-CHAT.caben)){if(!Array.isArray(e)||!num(e[0])||v.has(e[0]))continue;v.add(e[0]);if(v.size>50)v.delete(v.values().next().value);
      let x=e[1];if(typeof x==='string'){x=limpioC(x);if(!x||CONTACTO.test(x))continue;x=tapa(x)}else if(!Number.isInteger(x)||!FRASES[x])continue;
      if(!this.on()||this.mud.has(p.id))continue;
      const n=Date.now(),q=this.lleg.get(p.id)||[];this.lleg.set(p.id,q);while(q.length&&n-q[0]>12000)q.shift();if(q.length>7)continue;q.push(n);
      /* lo que ya estaba escrito cuando entré se lee, pero no salta en la pantalla */const viejo=!(LIN.con&&LIN.desde&&H()-LIN.desde>4000)||pri&&n-e[0]>45000;
      this.entra({id:p.id,n:p.n,j:p.j,x,h:viejo?Math.min(e[0],n):n,viejo})}},
  entra(m){const L=this.log;let k=L.length;while(m.viejo&&k&&L[k-1].h>m.h)k--;L.splice(k,0,m);if(L.length>CHAT.guarda)L.shift();
    const hoja=this.ab&&this.en!=='roda';if(hoja)this.pinta(m.yo);if(!m.yo&&!hoja&&(m.viejo||this.en!=='roda'&&this.en!=='fin'))this.sin++;this.insignia();if(m.viejo)return;
    if(!hoja)this.globo(m);if(!this.en&&!m.yo&&J.modo==='menu'&&!$('#menu').hidden&&$('#linq').hidden)aviso(m.n+': '+this.dice(m),4200);
    if(!m.yo&&!this.en&&J.modo!=='menu')return;M.toca('ui0',M.ahora(),m.yo?.26:.30,'fx',{r:m.yo?1.2:1.6});if(m.x===0)M.toca('ax0',M.ahora()+.06,.7,'voz')},
  /* ---------- lo que escribo yo */
  di(x){if(typeof x==='string'){x=limpioC(x);if(!x)return false;if(CONTACTO.test(x)){this.nota(T('hno'));return false}x=tapa(x)}
    if(LIN.est!=='ok'){this.nota(T('hsin'));return false}const n=Date.now(),u=this.ult;while(u.length&&n-u[0]>15000)u.shift();if(u.length>5||u.length&&n-u[u.length-1]<500){this.nota(T('hesp'));return false}u.push(n);
    this.ni=Math.max(n,(this.ni||0)+1);this.mios.push([this.ni,x]);this.saca();this.entra({id:'',yo:true,n:apodo(),j:GENTE[G.jug].k,x,h:n});return true},
  saca(){const n=Date.now();this.mios=this.mios.filter(e=>n-e[0]<CHAT.dura).slice(-CHAT.caben);manda({t:this.mios.slice()});if(LIN.m&&LIN.m.fase!=='carga')publica()},
  /* durante la roda lo recién escrito va también por la conexión directa */
  fresco(){const n=Date.now(),L=this.mios.filter(e=>n-e[0]<9000);return L.length?L:undefined},
  escribe(v){clearTimeout(this.eT);if(v)this.eT=setTimeout(()=>this.escribe(false),7000);if(!!v===this.esc)return;this.esc=!!v;if(LIN.R)manda({y:v?1:0})},
  /* ---------- dónde estoy: en la sala, en plena roda o al terminar */
  sitio(){if(LIN.est!=='ok')return'';if(!$('#lin').hidden)return LIN.con||this.en==='sala'?'sala':'';if(J.lin&&LIN.m){if(J.modo==='roda'&&!$('#hud').hidden)return'roda';if(J.modo==='fin'&&!$('#fin').hidden)return'fin'}return''},
  cambia(s){const i=$('#chi'),c=$('#charla');this.en=s;$('#chbot').className=$('#chglo').className=s;$('#chglo').textContent='';if(this.ab){if(s&&s!=='roda'&&document.activeElement===i){c.className=s;this.arma();this.pinta(true);this.mide()}else this.cierra()}this.insignia()},
  late(){const s=this.sitio();if(s!==this.en)this.cambia(s);const n=Date.now();if(n-this.tl<500)return;this.tl=n;if(this.mios.length&&n-this.mios[0][0]>CHAT.dura)this.saca();this.quien()},
  /* quién está escribiendo: en la hoja con su nombre; en la roda, tres puntos junto a su retrato */
  quien(){const n=Date.now(),L=[];for(const p of LIN.P){if(!p.y||p.mia||!this.on()||this.mud.has(p.id)){this.des.delete(p.id);continue}if(!this.des.has(p.id))this.des.set(p.id,n);if(n-this.des.get(p.id)<25000)L.push(p)}
    const e=$('#chesc'),N=L.slice(0,3).map(p=>p.n),t=N.length>1?T('hesc2',N.slice(0,-1).join(', ')+T('hy')+N[N.length-1]):N.length?T('hesc',N[0]):'';if(!this.avT&&e.textContent!==t)e.textContent=t;
    const g=$('#chglo'),d=g.querySelector('.esc'),q=this.en==='roda'&&!this.ab&&LIN.m&&L.find(p=>p.id===LIN.m.otro);if(q&&!d)g.append(this.haz(q,true));else if(!q&&d)d.remove()},
  /* ---------- globos */
  haz(m,esc){const riv=LIN.m&&m.id===LIN.m.otro&&this.en!=='sala',d=nodo('div',m.yo?'yo':esc?'esc':''),i=nodo('i'),s=nodo('span');i.style.backgroundImage=`url(${fotoDe(m.j)})`;if(esc)for(let k=0;k<3;k++)s.append(nodo('u'));else{if(!m.yo&&!riv)s.append(nodo('b','',m.n+': '));s.append(this.dice(m))}d.append(i,s);return d},
  globo(m){if(!this.en||m.yo&&this.en==='sala')return;const g=$('#chglo'),d=this.haz(m),e=g.querySelector('.esc');if(e&&LIN.m&&m.id===LIN.m.otro)e.remove();g.append(d);while(g.children.length>(this.en==='roda'?2:3))g.firstChild.remove();setTimeout(()=>{d.classList.add('va');setTimeout(()=>d.remove(),260)},m.yo?2400:5200+Math.min(2400,30*String(this.dice(m)).length))},
  insignia(){const b=$('#chbot'),n=$('#chbot>b'),k=this.on()?this.sin:0;b.hidden=!this.en||this.ab||this.en==='roda'&&!this.on();b.classList.toggle('no',!this.on());b.querySelector('span').textContent=T('hb');b.setAttribute('aria-label',T('ht')+(k?' ('+k+')':''));n.textContent=k>99?'99+':k;n.hidden=!k||this.en==='roda';const l=$('#blin');if(k)l.dataset.m=k>99?'99+':k;else delete l.dataset.m},
  /* ---------- la hoja. En plena roda es chica y queda arriba, para seguir viendo los botones */
  abre(){if(!this.en||this.ab)return;clic();this.ab=true;this.sin=0;this.sel='';const c=$('#charla');c.className=this.en;c.hidden=false;$('#chglo').textContent='';this.arma();this.insignia();this.mide();this.pinta(true);if(matchMedia('(hover:hover) and (pointer:fine)').matches)$('#chi').focus()},
  cierra(){if(!this.ab)return;this.ab=false;this.sin=0;const i=$('#chi');if(document.activeElement===i)i.blur();$('#charla').hidden=true;$('#chglo').style.top='';this.escribe(false);this.insignia()},
  arma(){const c=$('#charla'),on=this.on(),o=$('#chfra');c.classList.toggle('no',!on);$('#chtit').textContent=T('ht');$('#chx').setAttribute('aria-label',T('hc'));$('#chno').textContent=T('hap');$('#chi').placeholder=T('hp');$('#chi').setAttribute('aria-label',T('hp'));$('#chf button').setAttribute('aria-label',T('he'));o.textContent='';o.scrollLeft=0;for(const k of FRA[this.en]||[]){const b=nodo('button','',FRASES[k][lg()]);b.type='button';b.onclick=()=>{if(this.di(k)&&this.en==='roda')this.cierra()};o.append(b)}},
  pinta(fin){if(!this.ab)return;const c=$('#chlog'),ab=c.scrollHeight-c.scrollTop-c.clientHeight<70,n=Date.now(),k=LIN.P.filter(p=>!p.mia).length;$('#charla header small').textContent=k?T('hn',k+1):T('hn1');if(this.en==='roda')return;c.textContent='';
    if(!this.on()){c.append(nodo('p','inf',T('hoff')));const b=nodo('button','pri',T('hen'));b.onclick=()=>this.prende(true);c.append(b);return}
    c.append(nodo('p','inf',T('hinf')));if(!this.log.length)c.append(nodo('p','inf vac',T(k?'hvac':'hvac1')));let u=null;
    for(const m of this.log){if(m.sis){const p=nodo('p','inf sis',T('hsi',m.n)+' '),b=nodo('button','',T('hdes'));b.onclick=()=>this.calla(m.de,m.n,false);p.append(b);c.append(p);u=null;continue}
      const ju=u&&u.id===m.id&&u.n===m.n&&m.h-u.h<180000,f=nodo('div','ms'+(m.yo?' yo':'')+(ju?' ju':'')),s=nodo('div');if(!m.yo){const i=nodo('i');if(!ju)i.style.backgroundImage=`url(${fotoDe(m.j)})`;f.append(i)}
      const v=Math.floor((n-m.h)/60000);if(!ju&&(!m.yo||v>1)){const b=nodo(m.yo?'small':'button','no',(m.yo?'':m.n)+(v>1?(m.yo?'':' · ')+T('hmin',v):''));if(!m.yo){b.onclick=()=>{clic();this.sel=this.sel===m.id?'':m.id;this.pinta()};b.setAttribute('aria-expanded',this.sel===m.id)}s.append(b);if(!m.yo&&this.sel===m.id){const q=nodo('button','sil',T('hsil',m.n));q.onclick=()=>this.calla(m.id,m.n,true);s.append(q)}}
      s.append(nodo('span','',this.dice(m)));f.append(s);c.append(f);u=m}
    if(fin||ab)c.scrollTop=c.scrollHeight},
  /* silenciar: no se leen sus mensajes ni llegan sus invitaciones */
  calla(id,n,si){clic(si?'ui0':'ui1');this.sel='';this.log=this.log.filter(m=>m.id!==id&&!(m.sis&&m.de===id));if(si){this.mud.set(id,n);LIN.mudo[id]=Infinity;this.log.push({sis:true,id:'-',de:id,n,h:Date.now()})}else{this.mud.delete(id);delete LIN.mudo[id]}this.pinta(true)},
  prende(v){clic(v?'ui0':'ui1');G.chat=v?'s':'n';guarda();if(!v){this.log=[];this.sin=0;this.escribe(false)}this.arma();this.pinta(true);this.insignia();this.mide()},
  nota(t){const e=$('#chesc');clearTimeout(this.avT);e.textContent=t;e.className='mal';this.avT=setTimeout(()=>{this.avT=0;e.className='';e.textContent='';this.quien()},3800);if(!this.ab)aviso(t)},
  /* con el teclado abierto la hoja ocupa solo lo que queda a la vista */
  mide(){if(!this.ab)return;const v=window.visualViewport,c=$('#charla'),a=v?v.height:innerHeight,t=v?Math.max(0,v.offsetTop):0,k=a<innerHeight-110&&(!v||v.scale<1.05);c.classList.toggle('tec',k);if(this.en==='roda'){c.style.height='';c.style.top='';if(k){const r=c.getBoundingClientRect();c.style.top=t+Math.max(6,Math.min(r.top,a-r.height-8))+'px'}}else if(k){c.style.top=t+'px';c.style.height=a+'px'}else c.style.top=c.style.height='';if(this.en!=='roda'){const l=$('#chlog');l.scrollTop=l.scrollHeight}else $('#chglo').style.top=c.getBoundingClientRect().bottom+8+'px'}
};
(()=>{const i=$('#chi');$('#chbot').onclick=()=>Charla.abre();$('#chglo').onclick=()=>Charla.abre();$('#chx').onclick=()=>{clic('ui1');Charla.cierra()};$('#chno').onclick=()=>Charla.prende(false);
  $('#chf').onsubmit=e=>{e.preventDefault();const t=i.value;if(!t.trim()){i.focus();return}if(!Charla.di(t))return;i.value='';Charla.escribe(false);if(Charla.en==='roda')Charla.cierra()};
  /* tocar enviar no esconde el teclado: se puede seguir escribiendo */$('#chf button').addEventListener('pointerdown',e=>e.preventDefault());
  i.oninput=()=>Charla.escribe(!!i.value.trim());i.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape')Charla.cierra()};i.onkeyup=e=>e.stopPropagation();
  i.onfocus=()=>{setTimeout(()=>Charla.mide(),80);setTimeout(()=>Charla.mide(),420)};i.onblur=()=>{Charla.escribe(false);scrollTo(0,0);setTimeout(()=>Charla.mide(),80);setTimeout(()=>Charla.mide(),420)};
  if(window.visualViewport)for(const n of['resize','scroll'])visualViewport.addEventListener(n,()=>Charla.mide());
  $('#c').addEventListener('pointerdown',()=>{if(Charla.ab&&Charla.en==='roda')Charla.cierra()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)Charla.escribe(false)});
  addEventListener('keydown',e=>{if(e.key.toLowerCase()==='c'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!Charla.ab&&Charla.en&&Charla.on()&&!/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement&&document.activeElement.tagName)){e.preventDefault();Charla.abre()}})})();
