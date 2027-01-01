'use strict';
/* La guardia. Si el teléfono cierra la página a la mitad, la próxima vez se abre más liviana en vez de repetir lo mismo.
   Anota en el propio teléfono por qué paso va; no manda nada a ninguna parte.
   n: cuántas veces seguidas se cerró sola. 1: modo liviano. 2 o más: además se pasa directo al inicio, sin la historia */
const GUAR=(()=>{const K='septima-roda-guardia',lee=()=>{try{return JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){return{}}},GEN=3,z0=lee(),/* las caídas de una versión anterior no cuentan: la imagen y lo que pesa cambiaron */a=z0.g===GEN?z0:{},dia=Math.floor(Date.now()/864e5);
  /* cada pestaña tiene su nombre: tener el juego abierto en dos no es una caída */
  let yo_='';try{yo_=sessionStorage.getItem(K)||'';if(!yo_){yo_=Math.random().toString(36).slice(2,9);sessionStorage.setItem(K,yo_)}}catch(e){}
  const cayo=!!(a.h&&a.h.length&&!a.ok&&(a.i===yo_||!a.i||Date.now()-(a.t||0)>16000));
  let n=cayo?Math.min(4,(a.n||0)+1):a.n||0;/* a las dos semanas se prueba de nuevo como un teléfono sano */if(!cayo&&n&&a.d&&dia-a.d>14)n=0;
  const t0=performance.now(),q={g:GEN,n,i:yo_,h:[],ok:0,t:0,d:cayo||!a.d?dia:a.d},antes=(a.h||[]).slice(-7),pon=()=>{q.t=Date.now();try{localStorage.setItem(K,JSON.stringify(q))}catch(e){}};
  const paso=p=>{q.h.push(p+' '+((performance.now()-t0)/1000).toFixed(1));if(q.h.length>9)q.h.shift();if(!document.hidden||q.h.length<2)pon()},fuera=v=>{q.ok=v;pon()};
  /* salir a propósito, o que el teléfono la cierre mientras miras otra cosa, no cuenta como caída */
  addEventListener('pagehide',()=>fuera(1));addEventListener('pageshow',e=>{if(e.persisted)fuera(0)});document.addEventListener('visibilitychange',()=>fuera(document.hidden?2:0));setInterval(()=>{if(!document.hidden&&!q.ok)pon()},5000);
  /* en qué lámina de la historia iba, para seguir desde ahí y no contarla de nuevo */
  const KS=K+'-lam';let sigo=0,gl=false;try{const z=sessionStorage.getItem(KS);gl=z!==null;sigo=+z||0;sessionStorage.removeItem(KS)}catch(e){}if(cayo&&!sigo)for(const p of a.h){const m=/^h(\d+) /.exec(p);if(m)sigo=+m[1];else if(/^(hfin|menu) /.test(p))sigo=0}
  paso('abre');
  return{get n(){return q.n},cayo:cayo||gl,antes,sigo,paso,/* el sistema le quitó los gráficos a la página: con ellos se va también el sonido. Se abre de nuevo, más liviana, y sigue donde iba */rota(i){if(q.n>3)return;q.n++;q.d=dia;fuera(1);try{sessionStorage.setItem(KS,i||0)}catch(e){}const va=()=>document.hidden?setTimeout(va,800):location.reload();setTimeout(va,700)},/* jugar un buen rato sin problemas borra la cuenta de caídas seguidas, pero deja el modo liviano */bien(){if(q.n>1){q.n=1;pon()}}}})();
