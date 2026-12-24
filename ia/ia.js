/* Mejora de resolución con IA, dentro del navegador del cliente: la imagen no se envía a ningún servicio.
   Modelo Real-ESRGAN general x4v3 (licencia BSD-3, ver LICENCIA-Real-ESRGAN.txt) y TensorFlow.js (Apache 2.0). Se carga solo cuando se usa. */
(()=>{
const BASE=new URL('.',document.currentScript.src).href,LADO=160,BORDE=16,PASO=LADO-2*BORDE;
const TOPE=16e6;                                   // px: límite del lienzo en iPhone
let listo=null,red=null;
const script=u=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=u;e.onload=ok;e.onerror=()=>{e.remove();no(new Error('descarga'))};document.head.append(e)});
const lienzo=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
const pausa=()=>new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>{c.port1.close();r()};c.port2.postMessage(0)});   // setTimeout se frena si el cliente cambia de pestaña
async function motor(){listo=listo||(async()=>{if(!window.tf)await script(BASE+'tf.min.js');tf.enableProdMode();if(matchMedia('(pointer:coarse)').matches||innerWidth<700)tf.env().set('WEBGL_DELETE_TEXTURE_THRESHOLD',0);   // teléfonos: soltar la memoria gráfica apenas se usa
 if(!await tf.setBackend('webgl').catch(()=>false))throw new Error('sin-gpu');await tf.ready()})();try{await listo}catch(e){listo=null;throw e}}
const f16=h=>{const e=h>>10&31,m=h&1023,g=h>>15?-1:1;return e?g*2**(e-15)*(1+m/1024):g*2**-14*m/1024};
// Red SRVGG: 34 convoluciones de 3×3 con PReLU; al final reordena los píxeles a 4× y suma la imagen original.
async function modelo(){await motor();red=red||(async()=>{const r=await fetch(BASE+'realesr-x4.bin');if(!r.ok)throw new Error('descarga');const w=Float32Array.from(new Uint16Array(await r.arrayBuffer()),f16);let p=0;
  const toma=f=>{const n=f.reduce((a,b)=>a*b);p+=n;return tf.tensor(w.subarray(p-n,p),f)},capas=[];
  for(let i=0;i<34;i++)capas.push({k:toma([3,3,i?64:3,i<33?64:48]),b:toma([i<33?64:48]),a:i<33?toma([64]):null});
  return t=>{let x=t;for(const c of capas){const y=tf.tidy(()=>{const z=tf.conv2d(x,c.k,1,'same').add(c.b);return c.a?tf.prelu(z,c.a):z});if(x!==t)x.dispose();x=y}   // cada capa se suelta apenas se usa: sin esto ocupaba 500 MB
   const g=[t.shape[1]*4,t.shape[2]*4];let y=tf.depthToSpace(x,4).add(tf.image.resizeNearestNeighbor(t,g));
   // Fidelidad: al reducir el resultado tiene que dar el diseño del cliente (mismos colores y texturas); se suma lo que falte.
   y=y.clipByValue(0,1);y=y.add(tf.image.resizeBilinear(t.sub(tf.avgPool(y,4,4,'valid')),g,false,true));
   return y}})();
 try{return await red}catch(e){red=null;throw e}}
// Los píxeles transparentes suelen venir en negro: se rellenan con el color vecino para que no aparezca un borde oscuro.
function relleno(c){const r=lienzo(c.width,c.height),x=r.getContext('2d',{willReadFrequently:true});x.fillStyle='#fff';x.fillRect(0,0,r.width,r.height);x.imageSmoothingQuality='high';
 for(const k of[64,16,4,2]){const p=lienzo(c.width/k,c.height/k),y=p.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(c,0,0,p.width,p.height);for(let i=0;i<3;i++)x.drawImage(p,0,0,r.width,r.height)}
 x.drawImage(c,0,0);return r}
// ¿Tiene fondo transparente y bordes definidos? (menos de 8 % de píxeles a medias)
function bordes(c){const m=Math.min(1,1200/Math.max(c.width,c.height)),k=lienzo(c.width*m,c.height*m),x=k.getContext('2d',{willReadFrequently:true});x.drawImage(c,0,0,k.width,k.height);const d=x.getImageData(0,0,k.width,k.height).data;let a=0,s=0;for(let i=3;i<d.length;i+=4){if(d[i]>16)a++;if(d[i]>16&&d[i]<240)s++}return s>0&&s/a<.08}
/* cv: lienzo original; factor: cuánto debe crecer; avance(0..1). Devuelve un lienzo nuevo con la misma transparencia. */
/* sigue(): false cancela. maxSeg: si va a tardar más que eso, se detiene con el error «lento». */
window.mejoraIA=async(cv,factor,avance=()=>{},{sigue=()=>true,maxSeg=0,tope=TOPE}={})=>{
 const W=cv.width,H=cv.height,x=4,m=await modelo();
 const f=Math.min(factor,x,Math.max(1,Math.sqrt(tope/(W*H)))),out=lienzo(W*f,H*f),ox=out.getContext('2d',{willReadFrequently:true}),src=relleno(cv),sx=src.getContext('2d',{willReadFrequently:true});ox.imageSmoothingQuality='high';
 const nx=Math.ceil(W/PASO),ny=Math.ceil(H/PASO),t=lienzo(LADO,LADO),tx=t.getContext('2d',{willReadFrequently:true}),sal=lienzo(LADO*x,LADO*x),so=sal.getContext('2d');let n=0,t0=0;const tot=nx*ny;
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
  const px=i*PASO-BORDE,py=j*PASO-BORDE,ent=new Uint8ClampedArray(LADO*LADO*4);
  // El trozo que se sale de la imagen repite el borde.
  const gx=Math.max(0,px),gy=Math.max(0,py),gw=Math.min(W,px+LADO)-gx,gh=Math.min(H,py+LADO)-gy,d=sx.getImageData(gx,gy,gw,gh).data;
  for(let y=0;y<LADO;y++){const yy=Math.min(gh-1,Math.max(0,y+py-gy));for(let z=0;z<LADO;z++){const q=(yy*gw+Math.min(gw-1,Math.max(0,z+px-gx)))*4,o=(y*LADO+z)*4;ent[o]=d[q];ent[o+1]=d[q+1];ent[o+2]=d[q+2];ent[o+3]=255}}
  const r=tf.tidy(()=>m(tf.browser.fromPixels(new ImageData(ent,LADO,LADO)).toFloat().div(255).expandDims(0)).squeeze().mul(255).round().clipByValue(0,255)),v=await r.data();r.dispose();
  const im=so.createImageData(LADO*x,LADO*x),e=im.data;let a=0,b=0;
  for(let p=0,o=0;p<v.length;p+=3,o+=4){e[o]=v[p];e[o+1]=v[p+1];e[o+2]=v[p+2];e[o+3]=255;b+=e[o+1]}for(let o=1;o<ent.length;o+=4)a+=ent[o];
  if(!(Math.abs(a/(LADO*LADO)-b/(LADO*LADO*x*x))<25))throw new Error('resultado');     // algunas tarjetas gráficas devuelven basura: mejor no tocar el diseño
  so.putImageData(im,0,0);
  const w=Math.min(PASO,W-i*PASO),h=Math.min(PASO,H-j*PASO),dx=Math.round(i*PASO*f),dy=Math.round(j*PASO*f),dw=Math.round((i*PASO+w)*f)-dx,dh=Math.round((j*PASO+h)*f)-dy;
  ox.drawImage(sal,(dx/f-i*PASO+BORDE)*x,(dy/f-j*PASO+BORDE)*x,dw/f*x,dh/f*x,dx,dy,dw,dh);n++;if(n===1)t0=performance.now();else if(maxSeg&&n===4&&(performance.now()-t0)/3*tot/1000>maxSeg)throw new Error('lento');   // el primer trozo prepara la tarjeta gráfica y no cuenta
  avance(n/tot);await pausa();if(!sigue())throw new Error('cancelado')}
 const nit=bordes(cv);
 ox.globalCompositeOperation='destination-in';ox.drawImage(cv,0,0,out.width,out.height);ox.globalCompositeOperation='source-over';
 // Recorte limpio: el borde agrandado se vuelve a definir, salvo que el diseño tenga sombras o transparencias propias.
 if(nit)for(let y=0;y<out.height;y+=256){const im=ox.getImageData(0,y,out.width,Math.min(256,out.height-y)),d=im.data;for(let i=3;i<d.length;i+=4)if(d[i]&&d[i]<255)d[i]=(d[i]-128)*f+128;ox.putImageData(im,0,y)}
 return out};
})();
