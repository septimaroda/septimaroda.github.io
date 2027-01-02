'use strict';
/* El contacto: el golpe busca su blanco en el cuerpo del otro y el otro lo siente donde le llegó.
   Cada técnica tiene su zona, la parte del pie que toca y para qué sirve. Quien es niño juega sin contacto. */
const TOCA={frente:['cab','canto'],queixada:['cab','canto'],armada:['cab','canto'],compasso:['cab','talon'],solta:['cab','talon'],gancho:['cab','talon'],martelo:['cos','empeine'],rodado:['cab','empeine'],bencao:['tor','planta'],chapa:['tor','planta'],costas:['tor','talon'],rasteira:['pie','empeine'],banda:['pie','talon'],joelhada:['tor','rodilla'],arco:['cab','empeine']};
const PARA={frente:['Barre la cara de afuera hacia adentro','Varre o rosto de fora para dentro'],queixada:['Entra de lado con el borde del pie','Entra de lado com a borda do pé'],armada:['Gira y entra por el otro lado','Gira e entra pelo outro lado'],compasso:['Talón a la cabeza, con el cuerpo a salvo abajo','Calcanhar na cabeça, com o corpo protegido embaixo'],solta:['Talón a la cabeza sin apoyar las manos','Calcanhar na cabeça sem apoiar as mãos'],gancho:['El talón vuelve y engancha','O calcanhar volta e engancha'],
 martelo:['Empeine a las costillas','Peito do pé nas costelas'],rodado:['El giro le da fuerza al empeine','O giro dá força ao peito do pé'],bencao:['Empuja el pecho y saca de distancia','Empurra o peito e tira da distância'],chapa:['Planta del pie: frena y aleja','Sola do pé: freia e afasta'],costas:['Corta la entrada con el talón','Corta a entrada com o calcanhar'],rasteira:['Se lleva el pie de apoyo','Leva o pé de apoio'],tesoura:['Cierra las piernas y lo bota','Fecha as pernas e derruba'],banda:['La pierna por detrás, la espalda adelante, y se cae','A perna por trás, as costas na frente, e ele cai'],joelhada:['Rodilla al cuerpo cuando está encima','Joelho no corpo quando está perto'],arco:['Saltando: el empeine barre arriba de lado a lado','Saltando: o peito do pé varre em cima de lado a lado']};
const Contacto={fr:null,
  vale(a,b){const x=E.jug[a.m],y=E.jug[b.m];return!!(x&&y)&&!MENOR.has(a.quien)&&!MENOR.has(b.quien)},
  /* punto que golpea: canto, talón, empeine, planta o rodilla */
  punto(J,k,q){const A=J['A'+q],[f,d]=J['F'+q];return k==='rodilla'?J['K'+q]:k==='talon'?sum(A,sum(esc(f,-.030),esc(d,.045))):k==='planta'?sum(A,sum(esc(f,.060),esc(d,.060))):k==='empeine'?sum(A,sum(esc(f,.070),esc(d,-.005))):sum(A,sum(esc(f,.095),esc(d,.025)))},
  /* hacia dónde viaja el pie al llegar, en el sentido del que golpea */
  _dir:{},dir(g,esp){const k=g+esp;if(this._dir[k])return this._dir[k];const h=GOLPES[g].h,b=E.jug[yo.m].b,q=esp?'L':'R',P=u=>{const p=CL[g].en(u);return this.punto(articula(b,esp?espejo(p):p,[0,0,0],0),TOCA[g][1],q)};return this._dir[k]=uni(res(P(h+.03),P(h-.03)))},
  /* dónde debe tocar */
  blanco(J,z,d,s,S){if(z==='cab')return sum(J.H,[-d[0]*.112*s,-.012,-d[2]*.112*s]);if(z==='tor')return sum(sum(esc(J.C,.80),esc(J.N,.20)),[-d[0]*.165*s,-.02,-d[2]*.165*s]);if(z==='cos')return sum(sum(esc(J.W,.40),esc(J.C,.60)),[-d[0]*.185*s,.02,-d[2]*.185*s]);
    const q=lar(res(J.AL,S))<lar(res(J.AR,S))?J.AL:J.AR;return[q[0]-d[0]*.075,S[1],q[2]-d[2]*.075]},
  /* corre un poco el cuerpo y el pie del que golpea para que llegue justo */
  busca(A,B,p,dt){const a=A.act,Z=TOCA[a.g],o=E.jug[B.m],b=E.jug[A.m].b;if(!Z||!o||!o.J||!this.vale(A,B))return null;const h=GOLPES[a.g].h,u=a.u||0,q=a.esp?'L':'R',ix=a.esp?24:27,S=b.s;
    let si=a.da||0;if(A===el&&J.at&&J.at.g===a.g)si=!J.at.finta&&/* si ya te saliste, la patada no te persigue */!Mando.lejos()&&(J.at.res===null||J.at.res==='mal'||J.at.res==='marcado')?1:0;a.kk=a.kk===undefined?+si:a.kk+(si-a.kk)*(1-Math.exp(-dt*16));if(a.kk<.01)return null;
    const w=sua(h-.46,h-.05,u)*(1-sua(h+.07,h+.44,u));
    /* el pie sigue pegado al cuerpo mientras lo empuja, y recién después se va */if(u<h+.055||!a.e){const dl=this.dir(a.g,a.esp),d=mv(Ry(A.yaw),dl),dh=uni([d[0],0,d[2]]),P0=CL[a.g].en(h);let P=(a.esp?espejo(P0):P0).slice(),dy=0,e=[0,0,0];for(let k=0;k<3;k++){const Q=P.slice();Q[ix+1]+=dy;const Jh=articula(b,Q,sum(A.pos,[e[0],0,e[2]]),A.yaw),s=this.punto(Jh,Z[1],q),t=this.blanco(o.J,Z[0],dh,o.b.s,s),r=res(t,s);e=[e[0]+r[0],0,e[2]+r[2]];dy+=r[1]/S*(k?.7:1)}
      const l=Math.hypot(e[0],e[2]),m=.95;if(l>m)e=esc(e,m/l);a.e=e;a.dy=lim(dy,-.75,.55);a.dh=dh}
    const k=w*a.kk;p=p.slice();p[ix+1]+=a.dy*k;return{p,o:[a.e[0]*k,a.e[2]*k]}},
  /* quién recibe: zona, dirección y fuerza */
  llega(A,B,g,f,cae,tarde){const Z=TOCA[g];if(!Z||!this.vale(A,B))return false;const a=A.act,d=a&&a.dh?a.dh:uni(res(B.pos,A.pos)),o=E.jug[A.m],q=a&&a.esp?'L':'R',oB=E.jug[B.m];let s=o&&o.J?this.punto(o.J,Z[1],q):sum(B.pos,[0,1.2,0]);if(tarde&&oB&&oB.J)s=this.blanco(oB.J,Z[0],d,oB.b.s,s);
    B.im={t:performance.now()/1000,d:[d[0],d[2]],z:Z[0],f,cae,y0:B.yaw,m:0,pie:Z[0]==='pie'?(o&&E.jug[B.m].J&&lar(res(E.jug[B.m].J.AL,s))<lar(res(E.jug[B.m].J.AR,s))?24:27):0};this.fr={c:M.ciclo()-J.desf,T:cae?.20:.10+.06*lim(f,0,1),p:s.slice(),z:cae?.24:.09+.08*lim(f,0,1)};E.impacto(s,f,[d[0],d[2]]);golpazo(s,f,cae,B,[d[0],d[2]]);
    const n=M.ahora();M.toca('BD0',n,.55*f+.2,'fx',{r:1.5});M.toca('mk0',n,.55+.25*f);return s},
  /* un instante detenido: el ojo alcanza a ver dónde llegó. Después todo sigue a media marcha un momento, y de a poco alcanza a la música */
  freno(c){const f=this.fr;if(!f)return 0;const x=(c-f.c)*M.Tc,S=.24;if(x<0||x>1.6)return 0;return(x<f.T?x:x<f.T+S?f.T+.55*(x-f.T):(f.T+.55*S)*Math.exp(-(x-f.T-S)*4.2))/M.Tc},
  /* que nadie pierda la cabeza: si una se sale por un lado, la cámara se corre para allá */
  cuida(v,dt){let e=0;if(J.modo==='roda'&&E.w<E.h*1.1&&dt>0)for(const q of[yo,el]){const j=E.jug[q.m],H=j&&j.J&&j.J.H;if(!H)continue;const x=E.aPantalla(H)[0],m=E.w*.085;if(x<m)e+=(m-x)/E.w;else if(x>E.w-m)e-=(x-E.w+m)/E.w}
    this.fuera=Math.abs(e)>.002;this.co=lim((this.co||0)+(this.fuera?e*2.1*(1-Math.exp(-dt*12)):-(this.co||0)*(1-Math.exp(-dt*1.5))),-.55,.55);if(Math.abs(this.co)>.001){v.x-=this.co;v.tx-=this.co}},
  /* la cámara mira ese punto: se acerca de golpe, espera y vuelve sola */
  mira(v,dt){const f=this.fr;let t=0;if(f&&f.p&&!quieto&&J.modo==='roda'&&!J.pausa){const x=(M.ciclo()-J.desf-f.c)*M.Tc;if(x>=0&&x<f.T+.20)t=this.fuera?.2:1}this.w=(this.w||0)+(t-(this.w||0))*(1-Math.exp(-dt*(t?26:3.8)));if(!f||!f.p||this.w<.004){if(!t)this.w=0;return}const w=this.w,p=f.p;v.zoom+=w*f.z;v.x=mez(v.x,p[0],w*.06);v.tx=mez(v.tx,p[0],w*.10);v.ty=mez(v.ty,p[1],w*.18)},
  /* el cuerpo que recibe: gira la cara, se dobla o retrocede dando pasos */
  siente(B,p,dt){const im=B.im,r=performance.now()/1000-im.t,t=r-(this.fr?this.fr.T:.07);if(t>1.25){B.im=null;return null}const s=E.jug[B.m].b.s,c=Math.cos(B.yaw*RAD),n=Math.sin(B.yaw*RAD),x=im.d[0]*c-im.d[1]*n,z=im.d[0]*n+im.d[1]*c,f=im.f,/* mientras el pie está puesto, el cuerpo ya cede un poco; cuando se suelta, se va */a=(t<0?.30*sua(0,.05,r):t<.10?.30+.70*sua(0,.10,t):Math.exp(-(t-.10)*(im.cae?7:3.6))*(1-.22*Math.sin((t-.10)*9)))*f;p=p.slice();
    if(im.z==='cab'){p[9]+=x*58*a;p[10]+=z*30*a;p[11]-=x*26*a;p[6]+=x*26*a;p[8]-=x*15*a;p[7]+=z*16*a;p[0]+=x*.075*a;p[2]+=z*.075*a;p[1]-=.030*a;for(const i of[12,15]){p[i]+=x*.13*a;p[i+1]+=.03*a;p[i+2]+=z*.05*a}}
    else if(im.z==='tor'){p[7]+=30*a;p[4]+=9*a;p[10]+=12*a;p[2]-=.15*a;p[1]-=.055*a;for(const i of[12,15]){p[i]*=1-.18*a;p[i+1]-=.10*a;p[i+2]+=.17*a}}
    else if(im.z==='cos'){p[8]+=x*26*a;p[5]+=x*8*a;p[11]+=x*12*a;p[6]-=x*12*a;p[0]+=x*.11*a;p[1]-=.045*a;const i=x>0?15:12;p[i+1]-=.24*a;p[i]*=1-.30*a;p[i+2]-=.05*a}
    else if(im.pie){const g=a*.42;p[im.pie]+=x*g;p[im.pie+2]+=z*g;p[im.pie+1]+=.10*a;p[5]-=x*14*a;p[8]-=x*10*a}
    /* retrocede con pasos: un pie y después el otro */
    if(!im.cae&&im.z!=='pie'){const D=(im.z==='tor'?.80:im.z==='cos'?.40:.32)*f,m=D*(1-Math.exp(-Math.max(t-.02,0)*8)),d=m-im.m;im.m=m;B.pos[0]+=im.d[0]*d;B.pos[2]+=im.d[1]*d;const pr=[im.d[0],im.d[1]],L1=sua(.03,.19,t),L2=sua(.15,.33,t),at=(1-sua(.45,1.1,t));[[24,z<0?L1:L2],[27,z<0?L2:L1]].forEach(([i,k])=>{const r=-m*(1-k)*at/s;p[i]+=(pr[0]*c-pr[1]*n)*r;p[i+2]+=(pr[0]*n+pr[1]*c)*r;p[i+1]+=.095*Math.sin(Math.PI*k)*(D>.3?1:.6)})}
    return{p,o:[0,0]}},
  /* lo que se ve en pantalla este cuadro */
  ajusta(A,B,p,dt){let o=[0,0];if(J.modo==='esc'||J.modo==='lec')return{p,o};const a=A.act;if(a&&a.t==='golpe'&&B){const r=this.busca(A,B,p,dt);if(r){p=r.p;o=r.o}}if(A.im){const r=this.siente(A,p,dt);if(r)p=r.p}return{p,o}},
  texto(g){const t=PARA[g];return t?tl(t):''}
};
/* el golpe que llega: salta polvo de la ropa, vuelan gotas de sudor y el aire se abre en un aro apenas visible */
Object.assign(Escena.prototype,{
  impacto(p,f=1,d=null){if(!this.golpes){this.golpes=[];const g=new THREE.PlaneBufferGeometry(1,1);for(let i=0;i<3;i++){const u={uT:{value:1},uS:{value:0},uC:{value:new THREE.Vector3()},uF:{value:1}},m=new THREE.ShaderMaterial({uniforms:u,vertexShader:`uniform vec3 uC;uniform float uT,uF;varying vec2 vU;void main(){vU=uv*2.-1.;vec4 q=viewMatrix*vec4(uC,1.);q.xy+=position.xy*(.55+.95*uT)*uF;q.z+=.22;gl_Position=projectionMatrix*q;}`,fragmentShader:`precision highp float;varying vec2 vU;uniform float uT,uS;void main(){float r=length(vU),a=atan(vU.y,vU.x),k=1.-uT,w=.80+.20*sin(a*3.+uS)*sin(a*5.-uS*2.);/* el centro queda limpio para que se vea el contacto: alrededor saltan unas rayas cortas y se abre el aro */float nu=exp(-r*r*(30.+60.*uT))*pow(k,7.)*.45+pow(max(0.,cos(a*6.5+uS)),26.)*smoothstep(.20,.34,r)*smoothstep(1.,.55,r)*pow(k,2.4)*.85,x=(r-(.26+.66*uT))/(.05+.07*uT),ar=exp(-x*x)*.34*k*k*w;gl_FragColor=vec4(vec3(1.,.96,.90)*(nu+ar),1.);}`,transparent:true,depthWrite:false,depthTest:true,blending:THREE.AdditiveBlending}),o=new THREE.Mesh(g,m);o.frustumCulled=false;o.visible=false;o.renderOrder=6;this.S.add(o);this.golpes.push({o,u,t:1})}}
    const q=this.golpes.reduce((a,b)=>b.t>a.t?b:a);q.t=0;q.u.uS.value=Math.random()*50;q.u.uC.value.set(p[0],p[1],p[2]);q.u.uF.value=.50+.34*f;q.o.visible=true;
    const a=Math.random,D=d||[0,0],n=this.lento?4:8;for(let i=0;i<n;i++){const g=a()*6.283,v=.5+a()*1.5;this.tierra([p[0]+Math.cos(g)*.05,p[1]+(a()-.5)*.10,p[2]+Math.sin(g)*.05],[0,0,0],1);const q=this.tv[(this.tk+this.nt-1)%this.nt];q.v=[Math.cos(g)*v*.7+D[0]*1.9*f,(a()-.35)*1.5,Math.sin(g)*v*.5+D[1]*1.9*f];q.z=.34+a()*.34*(.6+f);q.o=1.05;q.T=.42+a()*.38;q.cla=1}
    this.chispas([p[0],p[1]+.02,p[2]],this.lento?8:20,[.74,.84,1.],1.15+.5*f,{t:.030,d:D})},
  _pasoGolpes(dt){if(this.golpes)for(const q of this.golpes)if(q.o.visible){q.t+=dt/.26;q.u.uT.value=Math.min(q.t,1);if(q.t>=1)q.o.visible=false}}
});
