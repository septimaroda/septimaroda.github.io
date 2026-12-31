'use strict';
/* El lente: lo último por lo que pasa la imagen. Los fuegos, los arcoíris y los espíritus desbordan luz, el detalle queda más nítido
   y los colores se ordenan como en una película. Son unas pocas pasadas chicas; si el teléfono se atrasa, es lo primero que se apaga */
const LENTE={on:G.len!=='n'&&!IOS&&!GUAR.n};
Object.assign(Escena.prototype,{
  _armaLente(){const R=this.R,g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));const V='varying vec2 vU;void main(){vU=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',P='precision highp float;varying vec2 vU;';
    const m=(f,u)=>new THREE.ShaderMaterial({uniforms:u,vertexShader:V,fragmentShader:P+f,depthTest:false,depthWrite:false}),v=()=>({value:null}),p=()=>({value:new THREE.Vector2()});
    const L=this.le={S:new THREE.Scene(),c0:new THREE.Vector2(0,0)};
    /* qué desborda: lo muy claro un poco, y lo claro con color, mucho */
    L.br=m(`uniform sampler2D t;uniform vec2 d;void main(){vec3 c=vec3(0.);float w=0.;for(int i=0;i<4;i++){vec2 o=vec2(mod(float(i),2.),floor(float(i)*.5))*2.-1.;vec3 q=texture2D(t,vU+o*d).rgb;float k=1./(1.+max(q.r,max(q.g,q.b))*.6);c+=q*k;w+=k;}c/=w;float a=max(c.r,max(c.g,c.b)),b=min(c.r,min(c.g,c.b)),s=(a-b)/max(a,.001);float e=smoothstep(.90,1.,a)*.34+smoothstep(.30,.80,s)*smoothstep(.50,.98,a);gl_FragColor=vec4(c*c*e,1.);}`,{t:v(),d:p()});
    L.bl=m(`uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,vU).rgb*.2270;c+=(texture2D(t,vU+d*1.3846).rgb+texture2D(t,vU-d*1.3846).rgb)*.3162;c+=(texture2D(t,vU+d*3.2308).rgb+texture2D(t,vU-d*3.2308).rgb)*.0703;gl_FragColor=vec4(c,1.);}`,{t:v(),d:p()});
    L.fi=m(`uniform sampler2D t,a,b;uniform vec2 d;uniform float uT,uN;void main(){vec3 c=texture2D(t,vU).rgb,m=(texture2D(t,vU+vec2(d.x,0.)).rgb+texture2D(t,vU-vec2(d.x,0.)).rgb+texture2D(t,vU+vec2(0.,d.y)).rgb+texture2D(t,vU-vec2(0.,d.y)).rgb)*.25;
      /* nitidez, sin halos */vec3 q=c-m;c+=clamp(q*.55,-.06,.06);
      /* contraste y color: la sombra un poco fría, la luz un poco tibia */float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.09);vec3 s=clamp(c,0.,1.);c=mix(s,s*s*(3.-2.*s),mix(.22,.10,uN));c+=mix(vec3(-.006,.002,.012),vec3(.012,.004,-.010),smoothstep(.12,.78,l));
      vec3 g=texture2D(a,vU).rgb*mix(.62,.95,uN)+texture2D(b,vU).rgb*mix(.70,1.65,uN);g=g/(1.+g*.35);c=1.-(1.-clamp(c,0.,1.))*(1.-min(g,.92));
      c+=(fract(sin(dot(gl_FragCoord.xy+uT*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.018;gl_FragColor=vec4(c,1.);}`,{t:v(),a:v(),b:v(),d:p(),uT:{value:0},uN:{value:0}});
    L.q=new THREE.Mesh(g,L.br);L.q.frustumCulled=false;L.S.add(L.q);const rt=()=>new THREE.WebGLRenderTarget(4,4,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,depthBuffer:false,stencilBuffer:false});L.r=[rt(),rt(),rt(),rt(),rt()]},
  _lente(t){const R=this.R,D=R.getPixelRatio(),w=Math.floor(this.w*D),h=Math.floor(this.h*D);if(!this.le)this._armaLente();const L=this.le,r=L.r;
    if(L.w!==w||L.h!==h){L.w=w;L.h=h;if(L.t)L.t.dispose();const x=L.t=new THREE.DataTexture(null,w,h,THREE.RGBFormat);x.minFilter=x.magFilter=THREE.LinearFilter;x.generateMipmaps=false;const a=[4,8,8,16,16];r.forEach((q,i)=>q.setSize(Math.max(2,Math.round(w/a[i])),Math.max(2,Math.round(h/a[i]))))}
    const gl=R.getContext(),pr=!L.ok;if(pr)for(let i=0;i<6&&gl.getError();i++);R.copyFramebufferToTexture(L.c0,L.t);if(pr){if(gl.getError()){LENTE.on=false;return}L.ok=true}
    const pasa=(m,o,f)=>{L.q.material=m;f(m.uniforms);R.setRenderTarget(o);R.render(L.S,this.cam)};
    pasa(L.br,r[0],u=>{u.t.value=L.t;u.d.value.set(1/w,1/h)});pasa(L.bl,r[1],u=>{u.t.value=r[0].texture;u.d.value.set(1/r[0].width,0)});pasa(L.bl,r[2],u=>{u.t.value=r[1].texture;u.d.value.set(0,1/r[1].height)});pasa(L.bl,r[3],u=>{u.t.value=r[2].texture;u.d.value.set(1/r[2].width,0)});pasa(L.bl,r[4],u=>{u.t.value=r[3].texture;u.d.value.set(0,1/r[3].height)});
    pasa(L.fi,null,u=>{u.t.value=L.t;u.a.value=r[2].texture;u.b.value=r[4].texture;u.d.value.set(1/w,1/h);u.uT.value=quieto?0:t%7;u.uN.value=this.noc})}
});
