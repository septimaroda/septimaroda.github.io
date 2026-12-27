'use strict';
/* El cuerpo. Una pose son 40 números (pelvis, tronco, cabeza, manos, codos, pies, rodillas, puntas).
   Los brazos y las piernas se resuelven con cinemática inversa, así cualquier mezcla de poses conserva el largo de los huesos.
   Suelo: +z hacia el compañero, +x a la izquierda del jugador. Medidas en metros para un adulto de 1,76 m. */
const RAD=Math.PI/180;
const PO={pel:0,prot:3,crot:6,hrot:9,hl:12,hr:15,el:18,er:21,fl:24,fr:27,kl:30,kr:33,tl:36,tr:38},NV=40;
const lim=(x,a,b)=>x<a?a:x>b?b:x, mez=(a,b,t)=>a+(b-a)*t, sua=(a,b,x)=>{x=lim((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const sum=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]], res=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]], esc=(a,k)=>[a[0]*k,a[1]*k,a[2]*k], pun=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cru=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], lar=a=>Math.hypot(a[0],a[1],a[2]), uni=a=>{const l=lar(a)||1e-9;return[a[0]/l,a[1]/l,a[2]/l]};
/* matrices 3x3 por filas */
const Ry=d=>{const c=Math.cos(d*RAD),s=Math.sin(d*RAD);return[c,0,s,0,1,0,-s,0,c]}, Rx=d=>{const c=Math.cos(d*RAD),s=Math.sin(d*RAD);return[1,0,0,0,c,-s,0,s,c]}, Rz=d=>{const c=Math.cos(d*RAD),s=Math.sin(d*RAD);return[c,-s,0,s,c,0,0,0,1]};
const mm=(a,b)=>{const o=new Array(9);for(let i=0;i<3;i++)for(let j=0;j<3;j++)o[i*3+j]=a[i*3]*b[j]+a[i*3+1]*b[3+j]+a[i*3+2]*b[6+j];return o};
const mv=(m,v)=>[m[0]*v[0]+m[1]*v[1]+m[2]*v[2],m[3]*v[0]+m[4]*v[1]+m[5]*v[2],m[6]*v[0]+m[7]*v[1]+m[8]*v[2]], tra=m=>[m[0],m[3],m[6],m[1],m[4],m[7],m[2],m[5],m[8]];
const col3=(a,b,c)=>[a[0],b[0],c[0],a[1],b[1],c[1],a[2],b[2],c[2]], Reul=(v,i)=>mm(mm(Ry(v[i]),Rx(v[i+1])),Rz(v[i+2]));
/* cuaterniones [x,y,z,w] */
const qDe=m=>{const t=m[0]+m[4]+m[8];let s,q;if(t>0){s=Math.sqrt(t+1)*2;q=[(m[7]-m[5])/s,(m[2]-m[6])/s,(m[3]-m[1])/s,s/4]}else if(m[0]>m[4]&&m[0]>m[8]){s=Math.sqrt(1+m[0]-m[4]-m[8])*2;q=[s/4,(m[1]+m[3])/s,(m[2]+m[6])/s,(m[7]-m[5])/s]}else if(m[4]>m[8]){s=Math.sqrt(1+m[4]-m[0]-m[8])*2;q=[(m[1]+m[3])/s,s/4,(m[5]+m[7])/s,(m[2]-m[6])/s]}else{s=Math.sqrt(1+m[8]-m[0]-m[4])*2;q=[(m[2]+m[6])/s,(m[5]+m[7])/s,s/4,(m[3]-m[1])/s]}return q};
const qUni=q=>{const l=Math.hypot(q[0],q[1],q[2],q[3])||1;return[q[0]/l,q[1]/l,q[2]/l,q[3]/l]};
const qPor=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]];
const qMat=q=>{const[x,y,z,w]=q;return[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w),2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w),2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]};
const qArco=(a,b)=>{const d=pun(a,b);if(d<-.9995){let e=cru(a,[0,0,1]);if(lar(e)<.01)e=cru(a,[1,0,0]);e=uni(e);return[e[0],e[1],e[2],0]}const c=cru(a,b);return qUni([c[0],c[1],c[2],1+d])};
const qMez=(a,b,t)=>{const s=a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3]<0?-1:1;return qUni([mez(a[0],b[0]*s,t),mez(a[1],b[1]*s,t),mez(a[2],b[2]*s,t),mez(a[3],b[3]*s,t)])};
/* pista de poses: Catmull-Rom con tangentes limitadas */
class Pista{
  constructor(k){this.t=k.map(a=>a[0]);this.v=k.map(a=>a[1]);const n=this.t.length;this.m=this.v.map(v=>new Array(v.length).fill(0));
    for(let i=1;i<n-1;i++){const h0=this.t[i]-this.t[i-1],h1=this.t[i+1]-this.t[i],w=h1/(h0+h1);for(let j=0;j<this.v[i].length;j++){const a=(this.v[i][j]-this.v[i-1][j])/h0,b=(this.v[i+1][j]-this.v[i][j])/h1,m=a*w+b*(1-w);this.m[i][j]=a*b<=0?m*.25:m}}}
  en(t){const T=this.t,n=T.length;if(t<=T[0])return this.v[0].slice();if(t>=T[n-1])return this.v[n-1].slice();let i=0;while(T[i+1]<=t)i++;const h=T[i+1]-T[i],u=(t-T[i])/h,a=u*u,b=a*u,A=2*b-3*a+1,B=(b-2*a+u)*h,C=3*a-2*b,D=(b-a)*h,p=this.v[i],q=this.v[i+1],m=this.m[i],r=this.m[i+1],o=new Array(p.length);for(let j=0;j<p.length;j++)o[j]=A*p[j]+B*m[j]+C*q[j]+D*r[j];return o}
}
function espejo(v){const o=v.slice(),c=(a,b,s)=>{for(let k=0;k<3;k++){o[a+k]=v[b+k]*s[k]}};const X=[-1,1,1],R=[-1,1,-1];
  for(const[a,b]of[['hl','hr'],['el','er'],['fl','fr'],['kl','kr']]){c(PO[a],PO[b],X);c(PO[b],PO[a],X)}
  o[36]=-v[38];o[37]=v[39];o[38]=-v[36];o[39]=v[37];c(0,0,X);for(const k of[3,6,9])c(k,k,R);return o}
/* mezcla de poses; los giros completos se acercan antes de mezclar */
function mezcla(a,b,t){if(t<=0)return a;if(t>=1)return b;const o=new Array(NV);for(let i=0;i<NV;i++)o[i]=a[i]+(b[i]-a[i])*t;return o}
function acerca(v,r){const q=i=>Math.round((r[i]-v[i])/360)*360,a=q(3),b=q(4),c=q(5);if(!a&&!b&&!c)return v;const o=v.slice();o[3]+=a;o[36]+=a;o[38]+=a;o[4]+=b;o[5]+=c;return o}
/* codos y rodillas giran, no saltan: cada uno recuerda hacia dónde apuntaba, medido desde el tronco, y llega a lo nuevo con una velocidad posible */
function sigueme(mem,k,R,dt){if(!mem)return null;return(p,u)=>{const t=tra(R),n=mv(t,p),a=mem[k];if(a&&dt>0&&dt<.2){const w=mv(t,u);let q=res(a,esc(w,pun(a,w)));const l=lar(q);if(l>.2){q=esc(q,1/l);const m=cru(w,q),d=Math.atan2(pun(n,m),pun(n,q)),z=lim(d*(1-Math.exp(-dt*26)),-15*dt,15*dt);if(Math.abs(d-z)>1e-4){const o=uni(sum(esc(q,Math.cos(z)),esc(m,Math.sin(z))));mem[k]=o;return mv(R,o)}}}mem[k]=n;return p}}
function ik(S,T,a,b,polo,g){let D=res(T,S),L=lar(D),u=esc(D,1/Math.max(L,1e-6));const mx=(a+b)*.9985,mn=Math.abs(a-b)+.02;if(L>mx){L=mx;T=sum(S,esc(u,L))}else if(L<mn){L=mn;T=sum(S,esc(u,L))}
  const x=(a*a-b*b+L*L)/(2*L),h=Math.sqrt(Math.max(a*a-x*x,0));let p=res(polo,esc(u,pun(polo,u)));if(lar(p)<1e-4)p=cru(u,[0,0,1]);p=uni(p);if(g)p=g(p,u);return[sum(sum(S,esc(u,x)),esc(p,h)),T]}
/* la rodilla dobla hacia donde puede doblar: se mide cuánto rota la cadera respecto de su posición natural y, si la pose pide más de lo que da el cuerpo, vuelve de a poco */
function rodilla(Rp,Hp,An,pk,lado){const t=tra(Rp),b=uni(mv(t,res(An,Hp))),q=uni(mv(t,pk)),k=1/Math.max(1-b[1],.05),n=uni([-b[0]*b[2]*k,b[2],1-b[2]*b[2]*k]),m=cru(b,n),x=pun(q,n),y=pun(q,m)*lado,l=Math.hypot(x,y),g=Math.atan2(y,x)/RAD,f=(g>=0?(g<=80?g:.8*(180-g)):(g>=-50?g:-50*(180+g)/130))*sua(.08,.70,l)*sua(.10,.55,lar(pk))*RAD;return mv(Rp,sum(esc(n,Math.cos(f)),esc(m,Math.sin(f)*lado)))}
/* el codo: cuelga hacia atrás y un poco afuera. Cuando el brazo pasa por la línea de su propia guía manda esa posición natural, y así no salta de lado */
function codo(Rc,Sh,Tg,pk,g){const t=tra(Rc),u=uni(mv(t,res(Tg,Sh))),q=uni(mv(t,pk)),l=pun(q,u),X=g*.28,Z=-.96,s=u[0]*X+u[2]*Z,k=1/Math.max(1-u[1],.05),o=sua(.45,.92,u[1]);let n=[X-u[0]*s*k,s,Z-u[2]*s*k];if(o>0){const f=uni(res([g,0,-.25],esc(u,g*u[0]-.25*u[2])));n=uni(sum(esc(n,1-o),esc(f,o)))}return mv(Rc,sum(res(q,esc(u,l)),esc(n,.20+1.1*sua(.35,.95,Math.abs(l)))))}
/* la mano no atraviesa el hombro: si el camino pasa muy cerca, se va por delante */
function mano(Rc,Sh,Tg,g,S){const r=lar(res(Tg,Sh)),d=.33*S-r;return d>0?sum(Tg,mv(Rc,[g*.62*d,-.42*d,.88*d])):Tg}
function articula(b,v,pos,yaw,mem,dt){const S=b.s,Rw=Ry(yaw),o=pos,W=i=>sum(o,mv(Rw,[v[i]*S,v[i+1]*S,v[i+2]*S])),D=i=>mv(Rw,[v[i],v[i+1],v[i+2]]),J={},crudo=mem==='bind';if(crudo)mem=null;
  const Rp=mm(Rw,Reul(v,3)),Rc=mm(Rp,Reul(v,6)),Rh=mm(Rc,Reul(v,9)),P=W(0);
  const Wa=sum(P,mv(Rp,[0,.13*S,0])),C=sum(Wa,mv(Rc,[0,.20*S,0])),N=sum(C,mv(Rc,[0,.165*S,-.012*S])),H=sum(sum(N,mv(Rc,[0,.045*S,.006*S])),mv(Rh,[0,.095*b.hs,.012*b.hs]));
  Object.assign(J,{Rp,Rc,Rh,P,W:Wa,C,N,H});const sw=b.sw||(b.sex!=='f'||b.kid?.178:.161)*b.wd,hw=b.hw||.092*b.wd;
  for(const[q,g]of[['L',1],['R',-1]]){const l=q==='L';let Sh=sum(C,mv(Rc,[g*sw,.105*S,-.008*S]));const Hp=sum(P,mv(Rp,[g*hw,-.03*S,0])),Tg=crudo?W(l?12:15):mano(Rc,Sh,W(l?12:15),g,S),r=res(Tg,Sh),k=.56*S;
    Sh=[Sh[0]+lim(r[0]/k,-1,1)*.028*S,Sh[1]+lim(r[1]/k,-1,1)*.028*S,Sh[2]+lim(r[2]/k,-1,1)*.028*S];
    const[E,Wr]=ik(Sh,Tg,.285*S,.262*S,crudo?D(l?18:21):codo(Rc,Sh,Tg,D(l?18:21),g),sigueme(mem,'E'+q,Rc,dt)),Tf=W(l?24:27),pk=crudo?D(l?30:33):rodilla(Rp,Hp,Tf,D(l?30:33),-g),[Kn,An]=ik(Hp,Tf,.435*S,.425*S,pk,sigueme(mem,'K'+q,Rp,dt));
    J['S'+q]=Sh;J['E'+q]=E;J['H'+q]=Wr;J['T'+q]=Hp;J['K'+q]=Kn;J['A'+q]=An;
    const ti=l?36:38,Rf=mm(mm(Rw,Ry(v[ti])),Rx(v[ti+1])),up=sua(.16,.42,(An[1]-o[1])/S);let fw=mv(Rf,[0,0,1]),dn=mv(Rf,[0,-1,0]);
    if(up>0){const sh=uni(res(An,Kn)),kp=uni(res(An,Hp));let fr=res(Kn,sum(Hp,esc(kp,pun(res(Kn,Hp),kp))));if(lar(fr)<=.015)fr=pk;fr=uni(res(fr,esc(sh,pun(fr,sh))));const f2=uni(sum(esc(fr,.8),esc(sh,.6))),d2=uni(res(esc(sh,.8),esc(fr,.6)));fw=uni(sum(esc(fw,1-up),esc(f2,up)));dn=uni(sum(esc(dn,1-up),esc(d2,up)));dn=uni(res(dn,esc(fw,pun(dn,fw))))}
    J['F'+q]=[fw,dn]}
  return J}
/* 29 huesos: los de media vuelta en cada articulación evitan que codos, rodillas y caderas se aplasten */
function huesos(b,J,out,suelo){const B=b.bind,put=(i,q,a,p)=>{const m=qMat(q),k=i*12;for(let r=0;r<3;r++){out[k+r*4]=m[r*3];out[k+r*4+1]=m[r*3+1];out[k+r*4+2]=m[r*3+2];out[k+r*4+3]=p[r]-(m[r*3]*a[0]+m[r*3+1]*a[1]+m[r*3+2]*a[2])}};
  const Dp=qDe(mm(J.Rp,tra(B.Rp))),Dc=qDe(mm(J.Rc,tra(B.Rc))),Dh=qDe(mm(J.Rh,tra(B.Rh))),sig=(D,a,c)=>qUni(qPor(D,qArco(uni(a),uni(mv(tra(qMat(D)),c)))));
  put(0,Dp,B.P,J.P);put(1,qMez(Dp,Dc,.5),B.W,J.W);put(2,Dc,B.C,J.C);put(3,qMez(Dc,Dh,.5),B.N,J.N);put(4,Dh,B.H,J.H);
  for(const[q,a,l]of[['L',5,17],['R',11,23]]){
    const Du=sig(Dc,res(B['E'+q],B['S'+q]),res(J['E'+q],J['S'+q])),f=res(J['H'+q],J['E'+q]),Df=sig(Du,res(B['H'+q],B['E'+q]),f);let Dm=Df;
    const w=sua(.24*b.s,.10*b.s,J['H'+q][1]-suelo);if(w>0){let h=[f[0],0,f[2]];if(lar(h)<.05){h=mv(J.Rc,[0,1,0]);h[1]=0}h=uni(h);h=uni([h[0],-.12,h[2]]);const n=uni(res([0,-1,0],esc(h,-h[1])));Dm=qMez(Df,qDe(mm(col3(cru(h,n),h,n),tra(B['M'+q]))),w)}
    put(a,qMez(Dc,Du,.5),B['S'+q],J['S'+q]);put(a+1,Du,B['S'+q],J['S'+q]);put(a+2,qMez(Du,Df,.5),B['E'+q],J['E'+q]);put(a+3,Df,B['E'+q],J['E'+q]);put(a+4,qMez(Df,Dm,.5),B['H'+q],J['H'+q]);put(a+5,Dm,B['H'+q],J['H'+q]);
    const Dt=sig(Dp,res(B['K'+q],B['T'+q]),res(J['K'+q],J['T'+q])),Ds=sig(Dt,res(B['A'+q],B['K'+q]),res(J['A'+q],J['K'+q])),G=B['F'+q],Q=J['F'+q],Dg=qDe(mm(col3(cru(Q[1],Q[0]),Q[1],Q[0]),tra(col3(cru(G[1],G[0]),G[1],G[0]))));
    put(l,qMez(Dp,Dt,.5),B['T'+q],J['T'+q]);put(l+1,Dt,B['T'+q],J['T'+q]);put(l+2,qMez(Dt,Ds,.5),B['K'+q],J['K'+q]);put(l+3,Ds,B['K'+q],J['K'+q]);put(l+4,qMez(Ds,Dg,.5),B['A'+q],J['A'+q]);put(l+5,Dg,B['A'+q],J['A'+q])}
}
function preparaCuerpo(d){const b={s:d.s,hs:d.hs,wd:d.wd,sex:d.sex,kid:d.kid,sinC:d.cord===false};b.bind=articula(b,d.bind,[0,0,0],0,'bind');for(const[q,g]of[['L',-1],['R',1]]){const h=uni(res(b.bind['H'+q],b.bind['E'+q]));let n=mv(b.bind.Rc,[g,0,.2]);n=uni(res(n,esc(h,pun(n,h))));b.bind['M'+q]=col3(cru(h,n),h,n)}return b}
