'use strict';
/* La guardia. Si el teléfono cierra la página a la mitad, la próxima vez se abre más liviana en vez de repetir lo mismo.
   Anota en el propio teléfono por qué paso va; no manda nada a ninguna parte.
   n: cuántas veces seguidas se cerró sola. 1: modo liviano. 2 o más: además se pasa directo al inicio, sin la historia */
const GUAR=(()=>{const K='septima-roda-guardia',lee=()=>{try{return JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){return{}}},a=lee(),cayo=!!(a.h&&a.h.length&&!a.ok),dia=Math.floor(Date.now()/864e5);
  let n=cayo?Math.min(4,(a.n||0)+1):a.n||0;/* a las dos semanas se prueba de nuevo como un teléfono sano */if(!cayo&&n&&a.d&&dia-a.d>14)n=0;
  const t0=performance.now(),q={n,h:[],ok:0,d:cayo||!a.d?dia:a.d},antes=cayo?a.h.slice(-7):null,pon=()=>{try{localStorage.setItem(K,JSON.stringify(q))}catch(e){}};
  const paso=p=>{q.h.push(p+' '+((performance.now()-t0)/1000).toFixed(1));if(q.h.length>9)q.h.shift();pon()},fuera=v=>{q.ok=v;pon()};
  /* salir a propósito, o que el teléfono la cierre mientras miras otra cosa, no cuenta como caída */
  addEventListener('pagehide',()=>fuera(1));addEventListener('pageshow',e=>{if(e.persisted)fuera(0)});document.addEventListener('visibilitychange',()=>fuera(document.hidden?2:0));
  paso('abre');
  return{get n(){return q.n},cayo,antes,paso,/* jugar un buen rato sin problemas borra la cuenta de caídas seguidas, pero deja el modo liviano */bien(){if(q.n>1){q.n=1;pon()}},sube(){q.n=Math.min(4,q.n+1);q.d=dia;pon()},deja(){fuera(1)}}})();
