/* Borde claro que queda alrededor de un diseño sin fondo: casi no se nota en pantalla, pero sí sobre una prenda de color.
   Lo usan la tienda y Borrerix Fiesta: un arreglo aquí sirve para las dos. */
window.BordeFino=(()=>{
const lienzo=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
// Para cada píxel del contorno (hasta R px hacia adentro) busca el color que tiene el diseño justo detrás. Las líneas delgadas no tienen "detrás" y no se tocan.
function mapa(d,w,h,R){const N=w*h,di=new Uint8Array(N),de=new Int32Array(N).fill(-1);let cola=[];
 const op=p=>d[p*4+3]>16,cada=(p,f)=>{const a=p%w;if(a)f(p-1);if(a<w-1)f(p+1);if(p>=w)f(p-w);if(p<N-w)f(p+w)};
 for(let p=0;p<N;p++)if(op(p)){let b=false;cada(p,q=>{if(!op(q))b=true});if(b){di[p]=1;cola.push(p)}}
 const capas=[cola];for(let k=2;k<=R+1;k++){const s=[];for(const p of capas[k-2])cada(p,q=>{if(op(q)&&!di[q]){di[q]=k;s.push(q)}});capas.push(s)}
 for(const p of capas[R])de[p]=p;for(let k=R;k>0;k--)for(const p of capas[k-1])cada(p,q=>{if(de[p]<0&&di[q]===k+1&&de[q]>=0)de[p]=de[q]});
 // esquinas: toman el dato de un vecino de la misma capa
 for(let k=R;k>0;k--)for(let v=0;v<R;v++)for(const p of capas[k-1])if(de[p]<0)cada(p,q=>{if(de[p]<0&&di[q]===k&&de[q]>=0)de[p]=de[q]});
 return{capas,de}}
// Cuánto del color del fondo f se mezcló en el píxel p, comparado con el diseño de atrás (0 nada, 1 todo).
function mezcla(d,p,q,f){let a=0,b=0;for(let k=0;k<3;k++){const i=d[q*4+k],u=f[k]-i;a+=(d[p*4+k]-i)*u;b+=u*u}return b<9000?0:Math.max(0,Math.min(1,a/b))}
const radio=(w,h)=>Math.max(2,Math.round(Math.max(w,h)/400)),BL=[255,255,255];
return{
 // Parte del contorno (0 a 1) con borde claro.
 mide(cv){const m=Math.min(1,1600/Math.max(cv.width,cv.height)),c=lienzo(cv.width*m,cv.height*m),x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(cv,0,0,c.width,c.height);const w=c.width,h=c.height,d=x.getImageData(0,0,w,h).data,{capas,de}=mapa(d,w,h,radio(w,h));let n=0,s=0;
  for(const p of capas[1]){if(de[p]<0)continue;n++;if(mezcla(d,p,de[p],BL)>.35)s++}return n>40?s/n:0},
 // Cambia el borde manchado por el color del diseño y recorta lo que era casi puro fondo. Trabaja sobre la imagen ya leída.
 limpiaDatos(d,w,h,f=BL){const{capas,de}=mapa(d,w,h,radio(w,h)),R=capas.length-1,nu=[];for(let k=0;k<R;k++)for(const p of capas[k]){const q=de[p];if(q<0)continue;const t=mezcla(d,p,q,f);if(t>.12)nu.push(p,q,Math.max(0,Math.min(1,(.5-t)*3+.5)))}
  for(let i=0;i<nu.length;i+=3){const p=nu[i]*4,q=nu[i+1]*4;d[p]=d[q];d[p+1]=d[q+1];d[p+2]=d[q+2];d[p+3]=Math.round(d[p+3]*nu[i+2])}},
 limpia(cv,f=BL){const c=lienzo(cv.width,cv.height),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(cv,0,0);const im=x.getImageData(0,0,c.width,c.height);this.limpiaDatos(im.data,c.width,c.height,f);x.putImageData(im,0,0);return c}}})();
