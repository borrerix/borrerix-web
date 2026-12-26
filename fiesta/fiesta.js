{
const $=i=>document.getElementById(i),N=1024;
// Lo que cambia en cada fiesta. Se edita en Taller, "Preparar la fiesta". Los anchos de pecho (cm) de adulto son los de la tienda; los infantiles son supuestos.
const BASE={colores:[['Blanco','#ffffff'],['Gris','#9a9da2'],['Amarillo','#f7d23e'],['Rosado','#f4a7c8'],['Celeste','#9fd3f0'],['Rojo','#c62828'],['Azul marino','#1f2a55'],['Negro','#141414']],
 inf:[['2',30],['4',33],['6',35],['8',38],['10',41],['12',44],['14',46]],adu:[['S',46],['M',51],['L',56],['XL',61],['2XL',66]],usa:['inf','adu'],hoja:'a4',hv:1,qr:true,cod:'',op:false,opk:'',opn:{}};
const GRU={inf:'Infantil',adu:'Adultos'},HOJA={a4:{n:'A4',w:20,h:26},a3:{n:'A3',w:28,h:34}};
const VIEJO=[['Blanco','#ffffff'],['Gris claro','#dcdee3'],['Amarillo','#f9da4a'],['Rosado','#f6b3cf'],['Celeste','#a6d8f3'],['Rojo','#cf2b2b'],['Azul marino','#223064'],['Negro','#1d1d21']];
// Mismos mínimos de la tienda: por debajo de "min" se ve pixelado; desde "ok" se ve nítido.
const TEC={sub:{n:'Sublimación',d:'Solo para poleras blancas de poliéster. No se siente al tacto.',min:150,ok:200},dtf:{n:'DTF textil',d:'Para cualquier color y tela, también algodón oscuro. Necesita bordes definidos.',min:200,ok:300}};
const EST=['Por revisar','Aprobada','Imprimiendo','Planchando','Lista','Entregada'];
const PUB=['En la fila','Imprimiendo','Planchando','Lista'];
const PX=498,CX=512,quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lee=(k,d)=>{try{return localStorage.getItem('bxf-'+k)??d}catch(e){return d}},pon=(k,v)=>{try{localStorage.setItem('bxf-'+k,v)}catch(e){}};
// Teléfonos: menos memoria. Si aun así el teléfono cierra la página al abrir, la próxima vez abre sin 3D por un día.
const MOVIL=matchMedia('(pointer:coarse)').matches||innerWidth<700,desde=k=>Date.now()-(+lee(k,0)||0);
if(MOVIL&&desde('carga')<6e5)pon('ligero',Date.now());
const LIGERO=MOVIL&&desde('ligero')<864e5,abrio=()=>pon('carga',0);
if(MOVIL){pon('carga',Date.now());addEventListener('pagehide',abrio)}
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const lienzo=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const cmT=n=>n.toFixed(1).replace('.',',')+' cm';
const copia=o=>JSON.parse(JSON.stringify(o));let cfg=copia(BASE);const leeCfg=()=>{try{const c=JSON.parse(lee('cfg','null'));cfg=c&&Array.isArray(c.colores)&&c.colores.length?{...copia(BASE),...c}:copia(BASE);if(c&&!c.hv){cfg.hoja='a4';cfg.hv=1}   // la impresora del taller es A4
 if(JSON.stringify(cfg.adu)==='[["S",47],["M",50],["L",53],["XL",56],["XXL",59]]')cfg.adu=copia(BASE.adu);cfg.colores=cfg.colores.map(q=>q[0]==='Gris claro'&&/^#(d9dbe0|dcdee3)$/i.test(q[1])?[...BASE.colores[1]]:q)}catch(e){cfg=copia(BASE)}};leeCfg();
const codigo=()=>[...crypto.getRandomValues(new Uint8Array(8))].map(b=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[b%31]).join('');
let nube=null,nubeOk=false;                                    // solo en borrerix.com: envíos reales desde otros teléfonos
const clara=h=>{const[r,g,b]=hex(h);return(r*299+g*587+b*114)/1000>185};
const tallas=()=>cfg.usa.flatMap(g=>cfg[g].map(t=>[...t,g]));
let tT;const toast=t=>{const e=$('toast');e.textContent=t;e.className='on';clearTimeout(tT);tT=setTimeout(()=>e.className='',2600)};
const carga=s=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=FOTOS[s]||s});

/* ---------- datos: solo en este navegador ---------- */
let bd=null;const mem=new Map();let P=[];
const abre=()=>new Promise(ok=>{try{const r=indexedDB.open('borrerix-fiesta',2);r.onupgradeneeded=()=>{for(const s of['p','f','e','m'])if(!r.result.objectStoreNames.contains(s))r.result.createObjectStore(s,{keyPath:'id'})};r.onsuccess=()=>{bd=r.result;bd.onversionchange=()=>bd.close();ok()};r.onerror=r.onblocked=()=>ok()}catch(e){ok()}});
const tx=(m,f,s='p')=>new Promise((ok,no)=>{const t=bd.transaction(s,m),r=f(t.objectStore(s));t.oncomplete=()=>ok(r&&r.result);t.onerror=t.onabort=()=>no(t.error)});
// Cajas aparte: f = fotos de la cámara, e = envíos de invitados, m = portarretratos subidos.
const memo={f:new Map(),e:new Map(),m:new Map()};
const todos=async s=>bd?await tx('readonly',t=>t.getAll(),s):[...memo[s].values()];
const mete=async(s,o)=>{bd?await tx('readwrite',t=>t.put(o),s):memo[s].set(o.id,o)};
const saca=async(s,id)=>{bd?await tx('readwrite',t=>t.delete(id),s):(memo[s]||mem).delete(id)};
const nid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const guarda=async o=>{const{_a,...d}=o;bd?await tx('readwrite',s=>s.put(d)):mem.set(d.id,d);avisa()};
const borraTodo=async()=>{if(nubeOk)await nube.termina(cfg.cod);if(bd)for(const s of['p','f','e'])await tx('readwrite',t=>t.clear(),s);else{mem.clear();memo.f.clear();memo.e.clear()}pon('num',0);cfg.cod=codigo();cfg.op=false;cfg.opk='';guardaCfg();avisa()};
// En memoria queda una copia chica de cada diseño, para mostrarlo. El original (o.art) se abre solo al imprimir.
const artes=new Map();
const relee=async()=>{const l=bd?await tx('readonly',s=>s.getAll()):[...mem.values()];P=l.sort((a,b)=>a.num-b.num);for(const o of P){if(typeof o.color==='number')[o.colorN,o.color]=VIEJO[o.color]||VIEJO[0];if(!artes.has(o.id)){const i=await createImageBitmap(o.art);artes.set(o.id,copiaChica(i));i.close()}o._a=artes.get(o.id)}};
let canal=null;try{canal=new BroadcastChannel('borrerix-fiesta');canal.onmessage=()=>{leeCfg();vista==='pedido'?(opciones(),vPedido()):refresca()}}catch(e){}
const avisa=()=>{canal&&canal.postMessage(1)};
const refresca=async()=>{await relee();vista==='taller'&&vTaller();vista==='pantalla'&&vPantalla();vista==='fotos'&&vFotos()};

/* ---------- polera: foto en blanco teñida, y el estampado sigue sus pliegues ---------- */
const base={},telas={};
const prepara=async k=>{const i=await carga(k+'.webp'),c=lienzo(N,N),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,N,N);const d=x.getImageData(0,0,N,N).data,g=new Float32Array(N*N),a=new Uint8Array(N*N);
 for(let p=0;p<N*N;p++){g[p]=d[p*4];a[p]=d[p*4+3]}
 const s=lienzo(128,128),y=s.getContext('2d',{willReadFrequently:true});y.drawImage(i,0,0,128,128);const z=lienzo(N,N),w=z.getContext('2d',{willReadFrequently:true});w.imageSmoothingQuality='high';w.drawImage(s,0,0,N,N);const e=w.getImageData(0,0,N,N).data,b=new Float32Array(N*N);for(let p=0;p<N*N;p++)b[p]=e[p*4];
 base[k]={g,a,b}};
const tela=(k,col)=>{const id=k+col;if(telas[id])return telas[id];const{g,a}=base[k],c=lienzo(N,N),x=c.getContext('2d'),m=x.createImageData(N,N),d=m.data,[r,v,z]=hex(col),osc=(r+v+z)/3<140,pot=col==='#ffffff'?.5:1.7;
 for(let p=0,i=0;p<N*N;p++,i+=4){const s=Math.pow(g[p]/238,pot),h=osc?Math.max(-14,(g[p]-228)*1.5):0;d[i]=r*s+h;d[i+1]=v*s+h;d[i+2]=z*s+h;d[i+3]=a[p]}
 x.putImageData(m,0,0);return telas[id]=c};
const ancho=o=>o.an||(tallas().find(q=>q[0]===o.talla)||[0,38])[1];
const caja=(o,w,h)=>{const e=PX/ancho(o),pw=o.cm*e,ph=pw*h/w;return{x:CX+o.x-pw/2,y:o.y-ph/2,w:pw,h:ph}};
// Misma regla de la tienda: el diseño (42,5 % del pecho) y su distancia al cuello (12 %) crecen con la talla. "cm" es el máximo y "rec" el tamaño con que parte.
// CUELLO: costura de abajo del cuello, en píxeles de la foto.
const CUELLO={frente:213,espalda:156},BAJA=.12;
const zona=(o,w,h)=>{const a=ancho(o),H=HOJA[cfg.hoja],r=w/h,m=o.zona==='pecho'?a*.2*Math.min(1,r):Math.min(a*.5,a*.6*r),t=Math.min(H.w,H.h*r);return{cm:Math.min(t,m),rec:Math.min(t,m*.85),...(o.zona==='pecho'?{x:108,y:CUELLO.frente+.22*PX}:{x:0,arriba:CUELLO[o.lado]+BAJA*PX})}};
const delCuello=o=>Math.max(0,(caja(o,o.aw,o.ah).y-CUELLO[o.lado])*ancho(o)/PX);
function dibuja(cv,o,art,rev=1){const S=cv.width,x=cv.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,S,S);x.imageSmoothingQuality='high';const real=foto3(o,art,rev,S);if(real){x.drawImage(real,0,0,S,S);return}x.drawImage(tela(o.lado,o.color),0,0,S,S);if(!art||rev<=0)return;
 const q=caja(o,art.width,art.height),x0=Math.max(4,Math.floor(q.x)-6),y0=Math.max(4,Math.floor(q.y)-6),x1=Math.min(N-4,Math.ceil(q.x+q.w)+6),y1=Math.min(N-4,Math.ceil(q.y+q.h)+6),w=x1-x0,h=y1-y0;if(w<2||h<2)return;
 const c=lienzo(w,h),y=c.getContext('2d',{willReadFrequently:true});y.imageSmoothingQuality='high';y.drawImage(art,q.x-x0,q.y-y0,q.w,q.h);
 const src=y.getImageData(0,0,w,h),sd=src.data,out=y.createImageData(w,h),d=out.data,{g,a,b}=base[o.lado],[r,v,z]=o.tec==='sub'?hex(o.color):[255,255,255],lim=q.y+q.h*rev-y0;
 for(let j=0;j<h;j++){if(j>lim)break;for(let i=0;i<w;i++){const p=(j+y0)*N+i+x0,al=a[p];if(!al)continue;
  const sx=Math.max(0,Math.min(w-1,i+Math.round((b[p+3]-b[p-3])*.5))),sy=Math.max(0,Math.min(h-1,j+Math.round((b[p+3*N>=N*N?p:p+3*N]-b[p-3*N<0?p:p-3*N])*.5))),s=(sy*w+sx)*4,A=sd[s+3];if(!A)continue;
  const t=(j*w+i)*4,l=Math.pow(g[p]/236,2);d[t]=sd[s]*l*r/255;d[t+1]=sd[s+1]*l*v/255;d[t+2]=sd[s+2]*l*z/255;d[t+3]=A*al/255*.98}}
 y.putImageData(out,0,0);x.drawImage(c,x0*S/N,y0*S/N,w*S/N,h*S/N);
 if(rev<1){x.fillStyle='#5b34dc';x.fillRect((q.x-14)*S/N,(q.y+q.h*rev)*S/N,(q.w+28)*S/N,5*S/N)}}

/* ---------- 3D: malla propia (polera3d.js); el molde se dibuja en cm ---------- */
const KP=PX/50,Y0=135,chicas=new WeakMap();      // píxeles de la foto por cm del molde, y altura del hombro
const copiaChica=a=>{const k=Math.min(1,1100/Math.max(a.width,a.height)),c=lienzo(a.width*k,a.height*k),x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(a,0,0,c.width,c.height);return c};
const chica=a=>{if(Math.max(a.width,a.height)<=1100)return a;if(!chicas.has(a))chicas.set(a,copiaChica(a));return chicas.get(a)};
const dib3=(o,art,rev=1)=>(l,x)=>{if(!art||l!==o.lado||rev<=0)return;const q=caja(o,art.width,art.height),X=(q.x-CX)/KP,Y=(q.y-Y0)/KP,w=q.w/KP,h=q.h/KP;x.save();x.imageSmoothingQuality='high';if(rev<1){x.beginPath();x.rect(X-2,Y,w+4,h*rev);x.clip()}
 x.globalCompositeOperation=o.tec==='sub'?'multiply':'source-over';x.drawImage(chica(art),X,Y,w,h);x.restore();if(rev<1){x.fillStyle='#5b34dc';x.fillRect(X-1.2,Y+h*rev,w+2.4,.5)}};
const foto3=(o,a,r,S)=>{try{return!LIGERO&&window.Prenda3D&&Prenda3D.hay('polera')?Prenda3D.foto(o.lado,o.color,dib3(o,a,r),S):null}catch(e){return null}};
const crea3=cv=>{if(LIGERO)return null;try{return window.Prenda3D&&Prenda3D.hay('polera')&&Prenda3D.crea(cv,MOVIL?{px:1024}:{})||window.Polera3D&&Polera3D.crea(cv)||null}catch(e){return null}},ANG={frente:0,espalda:Math.PI};

/* ---------- la imagen ---------- */
let origIa=null,IA=null,orig=null,arte=null,resol=0,origen=null,nomArch='',solido=false;
const W={talla:'8',an:38,color:'#ffffff',colorN:'Blanco',duro:false,lado:'frente',zona:'centro',x:0,y:400,cm:20,tec:lee('tec','sub'),forma:'libre',marco:'globos',zoom:1,mx:0,my:0};
function bordes(c){const w=c.width,h=c.height,x=c.getContext('2d',{willReadFrequently:true}),d=x.getImageData(0,0,w,h).data,m=[0,1,2].map(k=>(d[k]+d[(w-1)*4+k]+d[(h-1)*w*4+k]+d[((h-1)*w+w-1)*4+k])/4);let n=0,t=0;
 const v=(a,b)=>{const i=(b*w+a)*4;t++;if(d[i+3]>240&&Math.abs(d[i]-m[0])+Math.abs(d[i+1]-m[1])+Math.abs(d[i+2]-m[2])<45)n++},pa=Math.max(1,w>>8),pb=Math.max(1,h>>8);for(let a=0;a<w;a+=pa){v(a,0);v(a,h-1)}for(let b=0;b<h;b+=pb){v(0,b);v(w-1,b)}return n/t>.9?m:null}
function sinFondo(c,m){const w=c.width,h=c.height,r=lienzo(w,h),x=r.getContext('2d',{willReadFrequently:true});x.drawImage(c,0,0);const im=x.getImageData(0,0,w,h),d=im.data,vi=new Uint8Array(w*h),pi=new Int32Array(w*h);let n=0;
 const mete=p=>{if(vi[p])return;const i=p*4;if(Math.abs(d[i]-m[0])+Math.abs(d[i+1]-m[1])+Math.abs(d[i+2]-m[2])<60){vi[p]=1;pi[n++]=p}};
 for(let a=0;a<w;a++){mete(a);mete((h-1)*w+a)}for(let b=0;b<h;b++){mete(b*w);mete(b*w+w-1)}
 while(n){const p=pi[--n],a=p%w;d[p*4+3]=0;if(a)mete(p-1);if(a<w-1)mete(p+1);if(p>=w)mete(p-w);if(p<w*(h-1))mete(p+w)}
 if(window.BordeFino)BordeFino.limpiaDatos(d,w,h,m);
 let x0=w,y0=h,x1=-1,y1=-1;for(let p=0;p<w*h;p++)if(d[p*4+3]>16){const a=p%w,b=p/w|0;if(a<x0)x0=a;if(a>x1)x1=a;if(b<y0)y0=b;if(b>y1)y1=b}
 if(x1<x0)return c;x.putImageData(im,0,0);const q=lienzo(x1-x0+1,y1-y0+1);q.getContext('2d').drawImage(r,-x0,-y0);return q}
// Quita el espacio vacío alrededor de un PNG transparente.
function recorta(c){const w=c.width,h=c.height,d=c.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data;let x0=w,y0=h,x1=-1,y1=-1;for(let b=0;b<h;b++)for(let a=0;a<w;a++)if(d[(b*w+a)*4+3]>16){if(a<x0)x0=a;if(a>x1)x1=a;if(b<y0)y0=b;if(b>y1)y1=b}
 if(x1<x0||(x1-x0+1)*(y1-y0+1)>w*h*.96)return c;const r=lienzo(x1-x0+1,y1-y0+1);r.getContext('2d').drawImage(c,-x0,-y0);return r}
async function compone(){if(!orig)return;let fina=0;const m=$('fondo').checked&&bordes(orig);let c=m?sinFondo(orig,m):recorta(orig);if(W.borde&&!m)c=BordeFino.limpia(c);
 if(W.forma==='marco'){const m=await marcoDe(W.marco);if(m){const n=enmarca(c,m);c=n.c;fina=n.fina}}
 else if(W.forma!=='libre'){const l=Math.min(c.width,c.height),ci=W.forma==='circulo',w=ci?l:c.width,h=ci?l:c.height,r=lienzo(w,h),x=r.getContext('2d');x.beginPath();ci?x.arc(w/2,h/2,l/2,0,7):x.roundRect(0,0,w,h,l*.09);x.clip();x.drawImage(c,(w-c.width)/2,(h-c.height)/2);c=r}
 const t=$('texto').value.trim();if(t){let s=c.width*.17;const f=()=>`800 ${s}px "Baloo 2",Archivo,sans-serif`;try{await document.fonts.load(f(),t)}catch(e){}const r=lienzo(c.width,c.height+s*1.25),x=r.getContext('2d');x.drawImage(c,0,0);x.font=f();const an=x.measureText(t).width;if(an>c.width*.96){s*=c.width*.96/an;x.font=f()}x.textAlign='center';x.textBaseline='middle';
  const osc=!clara(W.color);x.lineJoin='round';x.lineWidth=s*.16;x.strokeStyle=osc?'#1d1d21':'#fff';if(W.tec==='dtf')x.strokeText(t,c.width/2,c.height+c.width*.105);x.fillStyle=osc?'#fff':'#3a169f';x.fillText(t,c.width/2,c.height+c.width*.105);c=r}
 if(W.duro&&W.tec==='dtf'){const r=lienzo(c.width,c.height),x=r.getContext('2d',{willReadFrequently:true});x.drawImage(c,0,0);const im=x.getImageData(0,0,r.width,r.height),d=im.data;for(let i=3;i<d.length;i+=4)d[i]=d[i]>=128?255:0;x.putImageData(im,0,0);c=r}
 arte=c;resol=Math.min(c.width,fina||c.width);med=null}
const dpi=(w,cm)=>Math.round(w/(cm/2.54));
const nivel=(w,cm,tec)=>{const d=dpi(w,cm),t=TEC[tec];return d>=t.ok?'ok':d>=t.min?'med':'mal'};
const NIV={ok:'Se verá nítida',med:'Puede verse un poco suave',mal:'Se vería pixelada'};
function coloca(){const z=zona(W,arte.width,arte.height),t=TEC[W.tec];W.max=Math.max(5,Math.round(z.cm*2)/2);const nit=resol*2.54/t.ok,jus=resol*2.54/t.min;
 W.cm=Math.max(5,Math.floor(2*Math.min(z.rec,nit>=z.rec*.7?nit:Math.min(jus,z.rec*.7)))/2);W.toca=false;W.prC=0;W.x=z.x;const ph=W.cm*PX/ancho(W)*arte.height/arte.width;W.y=z.arriba?z.arriba+ph/2:z.y}
// Otra talla: si ya lo movieron o cambiaron de tamaño, se conserva esa proporción.
function otraTalla(t){const a=ancho(W);W.talla=t[0];W.an=t[1];if(!arte)return;if(!W.toca)return coloca();const y=caja({...W,an:a},arte.width,arte.height).y;if(W.cm!==W.prC)W.pr=W.cm/a;W.max=Math.max(5,Math.round(zona(W,arte.width,arte.height).cm*2)/2);W.prC=W.cm=Math.max(5,Math.min(W.max,Math.round(W.pr*W.an*2)/2));W.y=y+W.cm*PX/W.an*arte.height/arte.width/2}
async function nueva(im,n,de=null){origen=de;W.zoom=1;W.mx=W.my=0;const k=Math.min(1,(LIGERO?1600:MOVIL?2400:4000)/Math.max(im.width,im.height));orig=lienzo(im.width*k,im.height*k);orig.getContext('2d').drawImage(im,0,0,orig.width,orig.height);nomArch=n;solido=!!bordes(orig);W.duro=W.borde=W.iaNo=false;origIa=null;IA=null;$('fondo').checked=solido;await compone();coloca();$('ok').textContent='';vPedido()}
const sube=async f=>{if(!f)return;if(!/^image\/(png|jpeg|webp)$/.test(f.type)){toast('Ese formato no sirve. Usa JPG, PNG o WEBP.');return}try{await nueva(await createImageBitmap(f),f.name)}catch(e){toast('No se pudo leer la imagen. Prueba con otra.')}};

/* ---------- portarretrato: la foto va detrás del diseño, en su hueco ---------- */
const hechos=new Map();let MS=[];
function hueco(c){const k=500/Math.max(c.width,c.height),w=Math.max(8,Math.round(c.width*k)),h=Math.max(8,Math.round(c.height*k)),s=lienzo(w,h),x=s.getContext('2d',{willReadFrequently:true});x.drawImage(c,0,0,w,h);const d=x.getImageData(0,0,w,h).data;
 const zonas=es=>{const v=new Int32Array(w*h),L=[],pi=new Int32Array(w*h);for(let p0=0;p0<w*h;p0++){if(v[p0]||!es(p0))continue;const id=L.length+1,z={id,n:0,fuera:false,x0:w,y0:h,x1:0,y1:0};let n=0;pi[n++]=p0;v[p0]=id;while(n){const p=pi[--n],a=p%w,b=p/w|0;z.n++;if(!a||!b||a===w-1||b===h-1)z.fuera=true;z.x0=Math.min(z.x0,a);z.x1=Math.max(z.x1,a);z.y0=Math.min(z.y0,b);z.y1=Math.max(z.y1,b);for(const[o,q]of[[a>0,p-1],[a<w-1,p+1],[b>0,p-w],[b<h-1,p+w]])if(o&&!v[q]&&es(q)){v[q]=id;pi[n++]=q}}L.push(z)}
  const g=L.filter(z=>!z.fuera&&z.n>w*h*.05).sort((a,b)=>b.n-a.n)[0];if(!g)return null;const y=L.filter(z=>!z.fuera&&z.x0>=g.x0-6&&z.x1<=g.x1+6&&z.y0>=g.y0-40&&z.y1<=g.y1+40),ids=new Set(y.map(z=>z.id));return{v,ids,x0:Math.min(...y.map(z=>z.x0)),x1:Math.max(...y.map(z=>z.x1)),y0:Math.min(...y.map(z=>z.y0)),y1:Math.max(...y.map(z=>z.y1))}};
 let z=zonas(p=>d[p*4+3]<40),lleno=false;if(!z){const i=((h>>1)*w+(w>>1))*4,m=[d[i],d[i+1],d[i+2]];z=zonas(p=>d[p*4+3]>200&&Math.abs(d[p*4]-m[0])+Math.abs(d[p*4+1]-m[1])+Math.abs(d[p*4+2]-m[2])<48);if(z&&!z.ids.has(z.v[(h>>1)*w+(w>>1)]))z=null;lleno=!!z}if(!z)return null;
 const mk=R=>{const q=lienzo(w,h),y=q.getContext('2d'),im=y.createImageData(w,h);for(let b=0;b<h;b++)for(let a=0;a<w;a++){let si=0;for(let j=-R;j<=R&&!si;j++)for(let i=-R;i<=R;i++){const X=a+i,Y=b+j;if(X>=0&&Y>=0&&X<w&&Y<h&&z.ids.has(z.v[Y*w+X])){si=1;break}}if(si)im.data[(b*w+a)*4+3]=255}y.putImageData(im,0,0);return q};
 return{mas:mk(3),justo:lleno?mk(1):null,x:z.x0/w,y:z.y0/h,w:(z.x1-z.x0+1)/w,h:(z.y1-z.y0+1)/h}}
function preparaMarco(c){const m=bordes(c);let k,h=null;if(m&&Math.min(m[0],m[1],m[2])>235){k=sinFondo(c,m);h=hueco(k)}if(!h){k=recorta(c);h=hueco(k)}if(!h)return null;if(h.justo){const n=lienzo(k.width,k.height),x=n.getContext('2d');x.drawImage(k,0,0);x.globalCompositeOperation='destination-out';x.imageSmoothingQuality='high';x.drawImage(h.justo,0,0,n.width,n.height);k=n}return{c:k,h}}
async function marcoDe(id){if(hechos.has(id))return hechos.get(id);let m=null;const p=MARCOS.find(q=>q[0]===id);if(p)m=preparaMarco(p[2]());else{const s=MS.find(q=>q.id===id);if(s){const i=await createImageBitmap(s.img),c=lienzo(i.width,i.height);c.getContext('2d').drawImage(i,0,0);m=preparaMarco(c)}}m&&hechos.set(id,m);return m}
function enmarca(f,{c,h}){const k=Math.max(1,Math.min(3,2400/Math.max(c.width,c.height))),w=Math.round(c.width*k),a=Math.round(c.height*k),bx=h.x*w,by=h.y*a,bw=h.w*w,bh=h.h*a,e=Math.max((bw+12)/f.width,(bh+12)/f.height)*W.zoom,fw=f.width*e,fh=f.height*e,t=lienzo(w,a),x=t.getContext('2d');x.imageSmoothingQuality='high';
 x.drawImage(f,bx+bw/2-fw/2+W.mx*(fw-bw)/2,by+bh/2-fh/2+W.my*(fh-bh)/2,fw,fh);x.globalCompositeOperation='destination-in';x.drawImage(h.mas,0,0,w,a);x.globalCompositeOperation='source-over';x.drawImage(c,0,0,w,a);return{c:t,fina:Math.min(c.width,w/e)}}
async function vMarcos(){const c=document.createDocumentFragment();$('marco').hidden=W.forma!=='marco';if(W.forma!=='marco')return;for(const[id,n]of[...MARCOS.map(m=>[m[0],m[1]]),...MS.map(m=>[m.id,m.nombre])]){const m=await marcoDe(id);if(!m)continue;const b=el('button'),v=lienzo(108,108),k=100/Math.max(m.c.width,m.c.height),x=v.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(m.c,54-m.c.width*k/2,54-m.c.height*k/2,m.c.width*k,m.c.height*k);b.type='button';b.dataset.marco=id;b.append(v,el('span','',n));b.setAttribute('aria-pressed',id===W.marco);c.append(b)}$('listaM').replaceChildren(c);
 $('quitaM').hidden=!MS.some(m=>m.id===W.marco);$('zoom').value=W.zoom;$('mx').value=W.mx;$('my').value=W.my}
$('archM').onchange=async e=>{const a=e.target.files[0];e.target.value='';if(!a)return;try{const i=await createImageBitmap(a),k=Math.min(1,3000/Math.max(i.width,i.height)),c=lienzo(i.width*k,i.height*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);if(!preparaMarco(c)){$('errM').textContent='No encontré el espacio para la foto. El centro del diseño debe ser transparente (PNG) o de un solo color.';return}$('errM').textContent='';const o={id:nid(),nombre:a.name.replace(/\.[^.]+$/,'').slice(0,18)||'Diseño',img:await blob(c)};await mete('m',o);MS=await todos('m');W.marco=o.id;await compone();coloca();vPedido()}catch(x){$('errM').textContent='No se pudo leer el diseño. Usa PNG, JPG o WEBP.'}};
$('quitaM').onclick=async()=>{await saca('m',W.marco);hechos.delete(W.marco);MS=await todos('m');W.marco='globos';await compone();coloca();vPedido()};
for(const k of['zoom','mx','my'])$(k).oninput=async e=>{W[k]=+e.target.value;await compone();calidad();pinta(false)};

/* ---------- revisión: las mismas reglas de la tienda para polera ---------- */
let med=null;
function morf(s,w,h,r,ero){const a=new Uint8Array(w*h),b=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let v=ero;for(let k=-r;k<=r;k++){const X=x+k,q=X<0||X>=w?0:s[y*w+X];if(ero&&!q){v=0;break}if(!ero&&q){v=1;break}}a[y*w+x]=v}
 for(let x=0;x<w;x++)for(let y=0;y<h;y++){let v=ero;for(let k=-r;k<=r;k++){const Y=y+k,q=Y<0||Y>=h?0:a[Y*w+x];if(ero&&!q){v=0;break}if(!ero&&q){v=1;break}}b[y*w+x]=v}return b}
function mide(){if(med)return med;const k=Math.min(1,800/Math.max(arte.width,arte.height)),c=lienzo(arte.width*k,arte.height*k),x=c.getContext('2d',{willReadFrequently:true}),w=c.width,h=c.height;x.drawImage(arte,0,0,w,h);const d=x.getImageData(0,0,w,h).data,ms=new Uint8Array(w*h);let n=0,semi=0,bl=0,op=0,tr=0,bo=0;
 for(let p=0;p<w*h;p++){const i=p*4,a=d[i+3],X=p%w;if(X===0||X===w-1||p<w||p>=w*(h-1)){bo++;if(a<16)tr++}if(a<=16)continue;n++;if(a<240)semi++;if(a>128){ms[p]=1;op++;if(d[i]>232&&d[i+1]>232&&d[i+2]>232)bl++}}
 return med={w,h,ms,semi:semi/(n||1),bl:bl/(op||1),op:op||1,lleno:tr/bo<.05,finos:{}}}
const finos=m=>{const r=Math.floor(m.w/(W.cm*10)/2);if(r<1)return 0;if(m.finos[r]==null){const o=morf(morf(m.ms,m.w,m.h,r,1),m.w,m.h,r,0);let n=0;for(let p=0;p<o.length;p++)if(m.ms[p]&&!o[p])n++;m.finos[r]=n/m.op}return m.finos[r]};
const ARR={dtf:'Cambiar a DTF textil',cm:'Achicar el diseño',ia:'Mejorar calidad con IA',borde:'Limpiar borde',agr:'Agrandar',fondo:'Quitar fondo',duro:'Definir bordes'},GRAV={ok:'Bien',med:'Ojo',mal:'Corregir'};
function revisa(){const R=[],m=mide(),t=TEC[W.tec],d=dpi(resol,W.cm),pc=v=>Math.round(v*100)+' %',c=W.colorN.toLowerCase(),add=(id,st,x,fix)=>R.push({id,st,x,fix}),nit=Math.floor(resol*2.54/t.ok*2)/2;
 if(W.tec==='sub')add('prenda','ok','Polera blanca: sirve para sublimar. Debe ser de poliéster.');
 if(d>=t.ok)add('res','ok',`${d} DPI a ${cmT(W.cm)} de ancho: se verá nítida.`);else add('res',d>=t.min?'med':'mal',`${d} DPI: ${d>=t.min?'puede verse algo suave':'se verá pixelada'}. Lo ideal es ${t.ok}.${nit>=5?'':' La imagen es muy chica: busca el archivo original.'}`,W.iaNo?nit>=5?'cm':'':'ia');
 if(d>=t.ok&&W.zona==='centro'&&!W.toca&&!W.iaNo&&W.cm<zona(W,arte.width,arte.height).rec-.75)add('chica','med',`La imagen es pequeña y por eso quedó en ${cmT(W.cm)}. Con la mejora puede llegar al tamaño ideal para la talla ${W.talla}.`,'ia');
 if(origIa&&!IA)add('ia','ok',`Mejorada con IA: mismo diseño, con más resolución.`);
 if(W.zona==='centro'&&W.cm<W.max*.6&&nit>W.cm+.4)add('area','med',`Quedó chica: puede llegar a ${cmT(Math.min(W.max,nit))} y seguir nítida.`,'agr');
 if(W.tec==='sub'){if(m.bl>=.03)add('blanco','ok','Lo blanco del diseño queda igual sobre polera blanca.');add('espejo','ok','El archivo de impresión sale en espejo solo.')}
 else{if(solido&&!$('fondo').checked&&W.forma!=='circulo'&&W.forma!=='marco')add('fondo','mal','El fondo de un solo color se imprimiría como un recuadro.','fondo');else if(m.lleno&&W.forma==='libre')add('fondo','med','La imagen llega a los bordes: saldrá como un rectángulo. Puedes elegir Bordes suaves o Círculo.');else add('fondo','ok','Sin recuadro alrededor.');
  if(!(solido&&$('fondo').checked)&&!m.lleno&&window.BordeFino&&W.color!=='#ffffff'&&(m.halo??=BordeFino.mide(arte))>=.2)add('halo','med',`Tiene un borde claro alrededor que se notará sobre ${c}. Si es parte del diseño, déjalo así.`,'borde');
  if(!W.duro&&m.semi>.03)add('bordes',m.semi>.15?'mal':'med',`El ${pc(m.semi)} son bordes difuminados o sombras: salen como manchas.`,'duro');else add('bordes','ok','Bordes bien definidos.');
  const f=finos(m);f>.015?add('finos','med','Hay líneas de menos de 1 mm: pueden despegarse. Agranda el diseño o usa sublimación.'):add('finos','ok','Sin líneas demasiado finas.')}
 return R}
async function arregla(k){if(k==='dtf'){W.tec='dtf';pon('tec','dtf');await compone();coloca()}else if(k==='cm'||k==='agr'){W.cm=Math.max(5,Math.min(W.max,Math.floor(resol*2.54/TEC[W.tec].ok*2)/2));W.toca=true}else if(k==='fondo'){$('fondo').checked=true;await compone();coloca()}else if(k==='duro'){W.duro=true;await compone()}else if(k==='borde'){W.borde=true;await compone();coloca()}else if(k==='ia')await mejora()}
// Mejora con IA: la misma de la tienda (ia/ia.js). Corre en este equipo; el diseño y sus colores no cambian.
async function mejora(){if(IA){IA=null;vPedido();return}const src=origIa||orig,yo=IA={p:0},z=zona(W,arte.width,arte.height),d=dpi(resol,W.toca?W.cm:z.rec),vive=()=>IA===yo&&(origIa||orig)===src;let out=null,err='';vPedido();
 try{if(!window.mejoraIA)await new Promise((ok,no)=>{const e=el('script');e.src='../ia/ia.js?v=2';e.onload=ok;e.onerror=()=>{e.remove();no(new Error('descarga'))};document.head.append(e)});
  out=await mejoraIA(src,Math.max(1.2,Math.min(4,TEC[W.tec].ok/d*orig.width/src.width*1.04)),p=>{yo.p=p;const b=$('cal').querySelector('[data-arr=ia]');if(b)b.textContent=iaTx()},{sigue:vive,maxSeg:100,tope:matchMedia('(pointer:coarse)').matches?8e6:16e6})}catch(e){err=e.message;if(err!=='cancelado')console.warn('IA:',err)}
 if(!vive())return;IA=null;if(out){const cm=W.cm,y=W.y,x=W.x,t=W.toca;origIa=src;orig=out;await compone();coloca();if(t){W.cm=Math.min(cm,W.max);W.x=x;W.y=y;W.toca=true}W.iaNo=true;toast('Imagen mejorada')}else{W.iaNo=true;toast(err==='lento'?'Este equipo es lento para mejorarla. Prueba en el PC.':'No se pudo mejorar en este equipo.')}vPedido()}
const iaTx=()=>IA.p?`Mejorando ${Math.round(IA.p*100)} % · Cancelar`:'Preparando · Cancelar';
async function arreglaTodo(){for(let i=0;i<6;i++){const f=revisa().find(r=>r.st!=='ok'&&r.fix);if(!f)break;await arregla(f.fix)}vPedido()}

/* ---------- vista: pedido ---------- */
const marca=(c,k,v)=>c.querySelectorAll(`[data-${k}]`).forEach(b=>b.setAttribute('aria-pressed',b.dataset[k]===String(v)));
let cuadro=0,m3=null,sin3=false;
const pinta=(todo=true)=>{if(todo)pinta.t=true;if(cuadro)return;cuadro=requestAnimationFrame(()=>{cuadro=0;const t=pinta.t;pinta.t=false;if(!m3&&!sin3){$('cv3').hidden=false;$('cv').hidden=true;m3=crea3($('cv3'));if(!m3){sin3=true;$('cv3').hidden=true;$('cv').hidden=false;$('girar').hidden=true}}
 if(!m3)return dibuja($('cv'),W,arte);t?m3.viste(W.color,dib3(W,arte)):m3.lado(W.lado,W.color,dib3(W,arte));m3.pinta()})};
const lim=()=>{W.toca=true;const q=caja(W,arte.width,arte.height);W.x=Math.max(-PX/2+q.w/2+8,Math.min(PX/2-q.w/2-8,W.x));W.y=Math.max(180+q.h/2,Math.min(880-q.h/2,W.y))};
const flechas=e=>{const m={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,-8],ArrowDown:[0,8]}[e.key];if(!m||!arte)return;e.preventDefault();W.x+=m[0];W.y+=m[1];lim();pinta(false)};
const parado=()=>{$('girar').setAttribute('aria-pressed',false)};
{const c=$('cv3');let g=null;const enArte=t=>{if(!arte||!t||t.lado!==W.lado)return false;const q=caja(W,arte.width,arte.height),x=CX+t.x*KP,y=Y0+t.y*KP;return x>=q.x&&x<=q.x+q.w&&y>=q.y&&y<=q.y+q.h};
 c.onpointerdown=e=>{if(!m3)return;m3.vel=0;m3.meta=null;parado();const t=m3.toca(e.clientX,e.clientY);g=enArte(t)?{t,x:W.x,y:W.y}:{px:e.clientX,rot:m3.rot};c.setPointerCapture(e.pointerId)};
 c.onpointermove=e=>{if(!g){if(m3&&e.pointerType==='mouse')c.style.cursor=enArte(m3.toca(e.clientX,e.clientY))?'move':'ew-resize';return}if(g.t){const t=m3.toca(e.clientX,e.clientY);if(!t||t.lado!==W.lado)return;W.x=g.x+(t.x-g.t.x)*KP;W.y=g.y+(t.y-g.t.y)*KP;lim();pinta(false)}else{m3.rot=g.rot+(e.clientX-g.px)*.011;m3.pinta()}};
 c.onpointerup=c.onpointercancel=()=>g=null;c.addEventListener('touchmove',e=>{if(g&&g.t)e.preventDefault()},{passive:false});c.onkeydown=flechas}
$('girar').onclick=()=>{if(!m3)return;const s=$('girar').getAttribute('aria-pressed')!=='true';$('girar').setAttribute('aria-pressed',s);s?quieto?m3.mira(m3.rot+Math.PI/2):m3.anda(.8):m3.mira(ANG[W.lado])};
addEventListener('resize',()=>{m3&&vista==='pedido'&&m3.pinta();p3&&vista==='pantalla'&&p3.pinta()});
// La sublimación solo sirve en blanco. Al volver a DTF se recupera el color que estaba elegido.
let colDtf=null;const soloBlanco=()=>{if(W.tec==='sub'){if(W.color!=='#ffffff')colDtf=[W.colorN,W.color];[W.colorN,W.color]=cfg.colores.find(c=>c[1]==='#ffffff')||['Blanco','#ffffff']}else if(colDtf){if(cfg.colores.some(c=>c[1]===colDtf[1]))[W.colorN,W.color]=colDtf;colDtf=null}};
function vPedido(){soloBlanco();marca($('v-pedido'),'lado',W.lado);marca($('tecs'),'tec',W.tec);marca($('formas'),'forma',W.forma);marca($('zonas'),'zona',W.zona);marca($('tallas'),'talla',W.talla);marca($('colores'),'color',W.color);
 $('tecD').textContent=TEC[W.tec].d;for(const b of $('colores').children)b.hidden=W.tec==='sub'&&b.dataset.color!=='#ffffff';$('colN').textContent=W.tec==='sub'?'Blanco. Para poleras de color, elige DTF textil.':W.colorN;
 $('zonas').querySelector('[data-zona=pecho]').hidden=W.lado==='espalda';$('arte').hidden=!arte;$('fondoL').hidden=!solido;
 $('subeT').textContent=arte?'Cambiar la imagen':'Subir una foto o un dibujo';if(arte)$('subeN').textContent=nomArch;vMarcos();calidad();pinta()}
function calidad(){const e=$('cal');e.hidden=!arte;if(!arte)return;$('cm').max=W.max;$('cm').value=W.cm;$('cmT').textContent=cmT(W.cm)+' de ancho';const R=revisa(),g=R.some(r=>r.st==='mal')?'mal':R.some(r=>r.st==='med')?'med':'ok',arr=R.filter(r=>r.fix&&r.st!=='ok');
 e.className='cal '+g;e.textContent='';e.append(el('b','',{ok:'Lista para '+TEC[W.tec].n,med:'Se puede imprimir, con detalles',mal:'Hay que corregir antes de imprimir'}[g]));const l=el('ul');for(const r of R){const i=el('li',r.st);i.append(el('span','',GRAV[r.st]),el('p','',r.x));if(r.fix&&r.st!=='ok'){const k=el('button','',r.fix==='ia'&&IA?iaTx():ARR[r.fix]);k.type='button';k.dataset.arr=r.fix;i.append(k)}l.append(i)}e.append(l);
 if(arr.length>1&&!IA){const k=el('button','','Ajustar todo');k.type='button';k.dataset.arr='todo';e.append(k)}}
function opciones(){const ts=tallas();if(!ts.some(t=>t[0]===W.talla)){const t=ts[Math.min(3,ts.length-1)];W.talla=t[0]}W.an=ts.find(t=>t[0]===W.talla)[1];if(!cfg.colores.some(c=>c[1]===W.color&&c[0]===W.colorN))[W.colorN,W.color]=cfg.colores[0];
 $('tallas').textContent='';for(const g of cfg.usa){const d=el('div','fam');d.append(el('small','',GRU[g]));const q=el('div','grupo');for(const[t]of cfg[g]){const b=el('button','',t);b.type='button';b.dataset.talla=t;q.append(b)}d.append(q);$('tallas').append(d)}
 $('colores').textContent='';for(const[n,c]of cfg.colores){const b=el('button');b.type='button';b.dataset.color=c;b.dataset.nom=n;b.style.background=c;b.title=n;b.setAttribute('aria-label',n);$('colores').append(b)}}
$('v-pedido').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.arr){d.arr==='todo'?await arreglaTodo():(await arregla(d.arr),vPedido());return}
 if(d.lado){W.lado=d.lado;parado();m3&&m3.mira(ANG[d.lado]);if(d.lado==='espalda')W.zona='centro'}else if(d.zona)W.zona=d.zona;else if(d.tec){W.tec=d.tec;pon('tec',d.tec);soloBlanco();await compone()}else if(d.talla)otraTalla(tallas().find(t=>t[0]===d.talla));else if(d.color){W.color=d.color;W.colorN=d.nom;await compone()}else if(d.forma){W.forma=d.forma;await compone()}else if(d.marco){W.marco=d.marco;await compone()}else return;
 if(arte&&!d.color&&!d.talla)coloca();vPedido()});
$('archivo').onchange=e=>{sube(e.target.files[0]);e.target.value=''};
$('ej').onclick=async()=>nueva(await carga('ejemplo.jpg'),'Dibujo de ejemplo');
$('drop').ondragover=e=>e.preventDefault();$('drop').ondrop=e=>{e.preventDefault();sube(e.dataTransfer.files[0])};
$('fondo').onchange=async()=>{await compone();coloca();vPedido()};$('texto').oninput=async()=>{if(!orig)return;const c=W.cm;await compone();coloca();W.cm=Math.min(c,W.max);vPedido()};
$('cm').oninput=e=>{W.cm=+e.target.value;W.toca=true;calidad();pinta(false)};
{const cv=$('cv');let g=null;const esc=()=>N/cv.getBoundingClientRect().width;
 cv.onpointerdown=e=>{if(!arte)return;const r=cv.getBoundingClientRect(),k=esc(),q=caja(W,arte.width,arte.height),a=(e.clientX-r.left)*k,b=(e.clientY-r.top)*k;if(a<q.x||a>q.x+q.w||b<q.y||b>q.y+q.h)return;g=[e.clientX,e.clientY,W.x,W.y];cv.setPointerCapture(e.pointerId)};
 cv.addEventListener('touchmove',e=>{if(g)e.preventDefault()},{passive:false});
 cv.onpointermove=e=>{if(!g)return;const k=esc();W.x=g[2]+(e.clientX-g[0])*k;W.y=g[3]+(e.clientY-g[1])*k;lim();pinta()};cv.onpointerup=cv.onpointercancel=()=>g=null;cv.onkeydown=flechas}
const blob=c=>new Promise(ok=>c.toBlob(ok,'image/png'));
// El número de un pedido eliminado no se repite: puede haber una hoja ya impresa con él.
const sigue=()=>P.reduce((m,p)=>Math.max(m,p.num),+lee('num',0)||0)+1;
const crea=async(o,c)=>guarda({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),num:sigue(),estado:0,ts:Date.now(),art:await blob(c),aw:c.width,ah:c.height,...o});
$('f').onsubmit=async e=>{e.preventDefault();const n=$('nombre').value.trim(),m=IA?'Espera un momento: estamos mejorando la imagen.':!arte?'Sube una imagen primero.':revisa().some(r=>r.st==='mal')?'Corrige lo que está marcado en la revisión de la imagen.':!n?'Escribe un nombre o apodo.':!$('permiso').checked?'Falta marcar el permiso para usar la imagen.':'';$('err').textContent=m;if(m)return;
 if(pideMed()){$('err').textContent='Antes del primer pedido, confirma arriba las medidas y los colores de las poleras.';$('medAv').scrollIntoView({block:'center'});$('medSi').focus({preventScroll:true});return}$('enviar').disabled=true;try{await relee();const{max,toca,pr,prC,borde,iaNo,forma,duro,marco,zoom,mx,my,...o}=W,avisos=revisa().filter(r=>r.st==='med').map(r=>r.x);const num=sigue();await crea({...o,avisos,rw:resol,origen,nombre:n,ver:$('ver').checked},arte);if(origen&&origen.tipo==='qr'){const s=await buzon();const v=s.find(q=>q.id===origen.id);if(v)await cambiaEnvio(v,{estado:'usado',num})}origen=null;await relee();$('ok').textContent=`Listo, ${n}. Tu número es el ${P[P.length-1].num}.`;$('ok').focus();$('nombre').value=$('texto').value='';$('permiso').checked=$('ver').checked=false;orig=arte=null;$('subeN').textContent='JPG, PNG o WEBP. Mejor el archivo original que una captura.';vPedido()}catch(x){$('err').textContent='No se pudo guardar el pedido. Prueba otra vez.'}$('enviar').disabled=false};

/* ---------- vista: taller ---------- */
let baja=null;
// Qué se ve en la segunda pantalla. Una polera lista se muestra 15 segundos y sigue sola la próxima; si la fijaron con «Mostrar en pantalla», se queda.
const LISTA=15e3,enPant=()=>{const f=P.find(o=>o.id===lee('pant','')&&o.estado<5);if(f&&(f.estado<4||lee('pantF','')===f.id||Date.now()-(f.lis||0)<LISTA))return f;return P.find(o=>o.estado===3)||P.find(o=>o.estado===2)||P.find(o=>o.estado===1)||f||P.filter(o=>o.estado===4).pop()||null};
const muestra=(o,fijo)=>{pon('pant',o.id);pon('pantF',fijo?o.id:'')};
let pub=0;const subeCfg=async()=>{try{await nube.publica(cfg,lee('evento','Fiesta'));nubeOk=true;sinNube=''}catch(e){nubeOk=false;sinNube=e&&e.aviso||'No se pudo conectar para recibir por QR.'}if(vista==='taller'){vQr();vRecibidos()}vista==='pantalla'&&vPantalla()};function guardaCfg(){pon('cfg',JSON.stringify(cfg));vMed();avisa();if(nube){clearTimeout(pub);pub=setTimeout(async()=>{const antes=nubeOk;await subeCfg();if(antes&&!nubeOk)toast('Los cambios no llegaron a la página del QR.')},800)}}
function vCfg(){if($('cfg').contains(document.activeElement)&&document.activeElement.matches('input:not([type=checkbox])'))return;$('hoja').value=cfg.hoja;const c=$('cCol');c.textContent='';cfg.colores.forEach(([n,x],i)=>{const f=el('div','fc'),a=el('input'),b=el('input'),q=el('button','','Quitar');a.type='color';a.value=x;a.setAttribute('aria-label','Tono de '+n);a.oninput=()=>{cfg.colores[i][1]=a.value;guardaCfg()};b.value=n;b.maxLength=20;b.setAttribute('aria-label','Nombre del color');b.oninput=()=>{cfg.colores[i][0]=b.value.trim()||'Sin nombre';guardaCfg()};q.type='button';q.disabled=cfg.colores.length<2;q.setAttribute('aria-label','Quitar '+n);q.onclick=()=>{cfg.colores.splice(i,1);guardaCfg();q.blur();vCfg()};f.append(a,b,q);c.append(f)});
 for(const g of['inf','adu']){const s=cfg.usa.includes(g),d=$('t-'+g);$('u-'+g).checked=s;d.hidden=!s;d.textContent='';cfg[g].forEach(([t,w],i)=>{const l=el('label','',t),n=el('input');n.type='number';n.min=20;n.max=80;n.step=.5;n.value=w;n.onchange=()=>{const v=+n.value;if(v>=20&&v<=80){cfg[g][i][1]=v;guardaCfg()}else n.value=cfg[g][i][1]};l.append(n);d.append(l)})}}
$('masCol').onclick=()=>{cfg.colores.push(['Color nuevo','#7ac74f']);guardaCfg();vCfg();const l=$('cCol').querySelectorAll('.fc input:not([type=color])');l[l.length-1].focus();l[l.length-1].select()};
for(const g of['inf','adu'])$('u-'+g).onchange=e=>{const u=['inf','adu'].filter(k=>k===g?e.target.checked:cfg.usa.includes(k));if(!u.length){e.target.checked=true;toast('Deja al menos un grupo de tallas.');return}cfg.usa=u;guardaCfg();vCfg()};
$('hoja').onchange=e=>{cfg.hoja=e.target.value;guardaCfg()};
let ENV=[],turno=0,sinNube='';
async function buzon(){if(nubeOk){try{const l=await nube.lista(cfg.cod);sinNube='';return l}catch(e){sinNube=e&&e.aviso||'No se pudo leer lo recibido. Revisa la conexión.';return ENV}}return(await todos('e')).sort((a,b)=>b.ts-a.ts)}
const imagenEnvio=e=>e.archivo?nube.imagen(e):Promise.resolve(e.img);
async function cambiaEnvio(e,d){e.archivo?await nube.cambia(e,d):await mete('e',{...e,...d});avisa()}
const enlace=()=>'https://borrerix.com/fiesta/enviar.html?f='+cfg.cod;
function dibQr(cv,px,url=enlace()){const q=qrcode(0,'M');q.addData(url);q.make();const n=q.getModuleCount(),t=Math.max(2,Math.floor(px/(n+8))),l=t*(n+8);cv.width=cv.height=l;const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,l,l);x.fillStyle='#14142b';for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(q.isDark(i,j))x.fillRect((j+4)*t,(i+4)*t,t,t)}
const hace=t=>{const m=Math.round((Date.now()-t)/6e4);return m<1?'recién':m<60?`hace ${m} min`:m<1440?`hace ${Math.round(m/60)} h`:new Date(t).toLocaleDateString('es-CL',{day:'numeric',month:'short'})};
const urls=new Map();const verImg=async(im,id,f)=>{if(!urls.has(id))urls.set(id,URL.createObjectURL(await f()));im.src=urls.get(id)};
// Diseño nuevo por QR: suena, muestra el contador en «Taller» y se repite cada 3 minutos hasta prepararlo o descartarlo. La segunda pantalla nunca avisa.
const YA=new Set();
function avisaQr(){const A=window.BXAviso;if(!A)return;const s=ENV.filter(e=>e.estado==='nuevo'),a=document.querySelector('nav a[href="#taller"]'),n=s.length;a.querySelector('.bx-n')?.remove();if(vista==='pantalla'||vista==='enviar')return A.cuenta(0);if(n)a.append(el('span','bx-n',n));A.cuenta(n);
 const nu=s.filter(e=>!YA.has(e.id));nu.forEach(e=>YA.add(e.id));if(!n||!nu.length&&Date.now()-(+lee('avQr',0))<18e4)return;if(Date.now()-(+lee('avQr',0))<4000)return;pon('avQr',Date.now());A.suena();const t=nu.length===1?`Llegó un diseño para ${nu[0].para}`:n===1?'Hay 1 diseño por revisar':`Hay ${n} diseños por revisar`;toast(t);A.notifica('Borrerix Fiesta',t,'fiesta')}
async function llegan(){ENV=await buzon();avisaQr()}
async function vRecibidos(){const g=++turno,l=await buzon();if(g!==turno)return;ENV=l;avisaQr();const c=$('recib');c.textContent='';const s=l.filter(e=>e.estado==='nuevo'),u=l.filter(e=>e.estado!=='nuevo'),h=el('h2','','Recibidos por QR ');h.append(el('span','',s.length));c.append(h);if(sinNube){const p=el('p','c-med',sinNube);c.append(p);if(/Entra/.test(sinNube)){const a=el('a','','Entrar al taller');a.href='../taller/';a.target='_top';p.append(' ',a)}}
 if(!s.length&&!sinNube)c.append(el('p','vacio',cfg.qr?'Todavía no llega ningún diseño.':'El QR está apagado: no se reciben diseños.'));
 const fila=e=>{const t=el('article','tar'),im=el('img','mini');im.alt='';verImg(im,'e'+e.id,()=>imagenEnvio(e)).catch(()=>{});const i=el('div');i.append(el('h3','','Para '+e.para),el('p','',`La envió ${e.envia}, ${hace(e.ts)}`),el('p','',`Talla ${e.talla}, ${e.colorN.toLowerCase()}${e.texto?`. Texto: ${e.texto}`:''}`));if(!e.ver)i.append(el('p','','No mostrar la imagen en la pantalla'));if(e.estado!=='nuevo')i.append(el('p','c-ok',e.estado==='usado'?'Es la polera número '+e.num:'Descartada'));
  const a=el('div','acc'),b=(x,d,p)=>{const k=el('button',p?'pri':'',x);k.type='button';k.dataset.e=d;k.dataset.id=e.id;a.append(k)};if(e.estado==='nuevo'){b('Preparar polera','usar',1);b('Descartar','no')}else b(e.estado==='usado'?'Hacer otra':'Recuperar',e.estado==='usado'?'usar':'si');t.append(im,i,a);return t};
 s.forEach(e=>c.append(fila(e)));if(u.length){const d=el('details');d.append(el('summary','',`Ya vistos: ${u.length}`));u.forEach(e=>d.append(fila(e)));c.append(d)}}
$('recib').onclick=async ev=>{const b=ev.target.closest('button[data-e]');if(!b)return;const e=ENV.find(q=>q.id===b.dataset.id);if(!e)return;if(b.dataset.e!=='usar'){await cambiaEnvio(e,{estado:b.dataset.e==='no'?'descartado':'nuevo'});return vRecibidos()}
 b.disabled=true;try{const im=await createImageBitmap(await imagenEnvio(e)),t=tallas().find(q=>q[0]===e.talla),k=cfg.colores.find(q=>q[0]===e.colorN)||cfg.colores[0];if(t){W.talla=t[0];W.an=t[1]}[W.colorN,W.color]=k;colDtf=null;W.lado='frente';if(W.color!=='#ffffff')W.tec='dtf';$('texto').value=e.texto||'';await nueva(im,'La envió '+e.envia,{tipo:'qr',id:e.id,envia:e.envia});$('nombre').value=e.para;$('permiso').checked=true;$('ver').checked=!!e.ver;location.hash='pedido'}catch(x){toast('No se pudo abrir la imagen.')}b.disabled=false};
const MUESTRA=$('qrM').textContent;
function vQr(){$('qrOn').checked=cfg.qr;$('qrC').hidden=!cfg.qr;if(cfg.qr){dibQr($('qrV'),240);$('qrU').textContent=enlace();$('qrM').hidden=nubeOk;$('qrM').textContent=nube?'El QR todavía no recibe envíos: falta entrar al Taller o activar la recepción en Supabase.':MUESTRA;$('qrG').disabled=!!nube&&!nubeOk;$('qrP').href=nubeOk?enlace():'#enviar';$('qrP').target=nubeOk?'_blank':''}}
$('qrOn').onchange=e=>{cfg.qr=e.target.checked;guardaCfg();vQr();vRecibidos()};
$('qrG').onclick=async()=>{if(!baja)return toast('Aquí no se pueden guardar archivos.');const c=lienzo(1240,1754),x=c.getContext('2d'),q=lienzo(1,1);dibQr(q,900);x.fillStyle='#fff';x.fillRect(0,0,1240,1754);x.textAlign='center';x.fillStyle='#1d1d1f';const cabe=(t,s,y,f='-apple-system,BlinkMacSystemFont,Inter,sans-serif')=>{x.font=`600 ${s}px ${f}`;const a=x.measureText(t).width;if(a>1080)x.font=`600 ${s*1080/a}px ${f}`;x.fillText(t,620,y)};cabe('Haz tu polera',170,250);x.fillStyle='#5b34dc';cabe(lee('evento','Fiesta de ejemplo'),80,370);x.fillStyle='#f5f5f7';x.beginPath();x.roundRect(140,440,960,960,50);x.fill();x.imageSmoothingEnabled=false;x.drawImage(q,170,470,900,900);x.fillStyle='#1d1d1f';cabe('Escanea y envía tu foto o dibujo',72,1530);if(!nube){x.fillStyle='#6e6e73';cabe('MUESTRA: todavía no recibe envíos',44,1640)}await baja('QR-fiesta.png',await conMedida(await blob(c),150));toast('QR guardado')};
function vTaller(){vCfg();vQr();vOp();vRecibidos();if(document.activeElement!==$('evento'))$('evento').value=lee('evento','Fiesta de ejemplo');
 const c=$('cola'),act=enPant();c.textContent='';if(!P.length){c.append(el('p','vacio','Todavía no hay pedidos. Se crean en la vista Pedido.'));return}
 EST.forEach((n,k)=>{const l=P.filter(o=>o.estado===k);if(!l.length)return;const s=el('section','et'),h=el('h2','',n+' ');h.append(el('span','',l.length));s.append(h);
  for(const o of l){const t=el('article','tar'),v=lienzo(260,260);dibuja(v,o,o._a);const i=el('div'),q=nivel(o.rw||o.aw,o.cm,o.tec);
   i.append(el('h3','',`N.º ${o.num}. ${o.nombre}`),el('p','',`Talla ${o.talla}, ${o.colorN.toLowerCase()}, ${o.lado}`),el('p','',`${TEC[o.tec].n}, ${cmT(o.cm)} × ${cmT(o.cm*o.ah/o.aw)}, a ${cmN(delCuello(o))} del cuello`),el('p','c-'+q,`${NIV[q]} (${dpi(o.rw||o.aw,o.cm)} DPI)`));if(k<2&&o.tec==='sub'&&!cabe(o))i.append(el('p','c-mal',`No cabe en la hoja ${HOJA[cfg.hoja].n}: mide ${cmT(o.cm)} de ancho. Achícalo para imprimir.`));for(const x of o.avisos||[])if(!/DPI/.test(x))i.append(el('p','c-med',x));if(o.origen)i.append(el('p','',o.origen.tipo==='qr'?'Enviada por '+o.origen.envia:'Foto de la cámara: '+o.origen.nombre));if(!o.ver)i.append(el('p','','No mostrar la imagen en la pantalla'));
   const a=el('div','acc'),b=(x,d,p)=>{const e=el('button',p?'pri':'',x);e.type='button';e.dataset.a=d;e.dataset.id=o.id;a.append(e);return e};
   if(k<2&&o.tec==='sub'&&!cabe(o))b(`Achicar a ${cmT(cmHoja(o))}`,'cabe',1);
   if(k<5)b(['Aprobar','Mandar a imprimir','Pasar a la plancha','Marcar lista','Entregar'][k],'mas',1);if(k)b('Volver','menos');if(o.tec==='sub'&&k>1&&k<5)b('Imprimir otra vez','impr');if(baja&&k<5)b('Archivo de impresión','arch');if(k&&k<5){const e=b(act&&act.id===o.id?'En pantalla':'Mostrar en pantalla','pant');e.setAttribute('aria-pressed',!!(act&&act.id===o.id))}if(k===1||k===5)b('Eliminar','elim').classList.add('pel')
   t.append(v,i,a);s.append(t)}c.append(s)})}
const crcT=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0});
// Agrega al PNG su medida real, para que el programa de impresión lo abra en centímetros correctos.
async function conMedida(b,dp){const u=new Uint8Array(await b.arrayBuffer()),k=new Uint8Array(21),v=new DataView(k.buffer),m=Math.round(dp/.0254);v.setUint32(0,9);k.set([112,72,89,115],4);v.setUint32(8,m);v.setUint32(12,m);k[16]=1;let c=0xffffffff;for(let i=4;i<17;i++)c=crcT[(c^k[i])&255]^(c>>>8);v.setUint32(17,(c^0xffffffff)>>>0);return new Blob([u.slice(0,33),k,u.slice(33)],{type:'image/png'})}
// La hoja lleva abajo una franja con el número de impresión, el mismo de la plancha. Va fuera del diseño y se corta antes de planchar: si queda bajo la plancha, se marca en la tela.
// En sublimación el diseño sale en espejo, pero la franja no, para poder leerla.
async function impresion(o){const im=await createImageBitmap(o.art);const u=300/2.54,w=Math.round(o.cm*u),h=Math.round(w*o.ah/o.aw),c=lienzo(Math.max(w,7*u),h+1.8*u),x=c.getContext('2d'),X=Math.round((c.width-w)/2);x.imageSmoothingQuality='high';x.save();if(o.tec==='sub'){x.translate(c.width,0);x.scale(-1,1)}x.drawImage(im,X,0,w,h);im.close();x.restore();
 const y=h+.5*u;x.strokeStyle=x.fillStyle='#000';x.lineWidth=3;x.setLineDash([22,16]);x.beginPath();x.moveTo(0,y);x.lineTo(c.width,y);x.stroke();x.textBaseline='middle';const b=y+.68*u,F='Inter,system-ui,sans-serif',n='N.º '+o.num;x.font=`700 ${1.05*u}px ${F}`;x.fillText(n,.1*u,b);const a=x.measureText(n).width+.5*u,s=c.width-a-.1*u;
 const pon=(t,z,q)=>{x.font=`500 ${z*u}px ${F}`;x.fillText(t,a,q,s)};pon(`Talla ${o.talla}, ${o.colorN.toLowerCase()}, ${o.lado}`,.42,b-.26*u);pon('Cortar esta franja antes de planchar',.3,b+.28*u);return conMedida(await blob(c),300)}
// Imprime directo desde el navegador, en centímetros reales. La impresora debe estar instalada en este computador.
// PAG: tamaño de la hoja en cm. La Epson L4360 es A4.
const PAG={a4:[21,29.7],a3:[29.7,42]};
const hojaHtml=(o,src)=>{const[W1,H1]=PAG[cfg.hoja],w=Math.max(o.cm,7);return`<!DOCTYPE html><title>N ${o.num}</title><style>@page{size:${W1}cm ${H1}cm;margin:0}html,body{margin:0}img{display:block;width:${w}cm;margin:.5cm auto 0}</style><img src="${src}">`};
const cabe=o=>Math.max(o.cm,7)<=PAG[cfg.hoja][0]-.6&&o.cm*o.ah/o.aw+1.8<=PAG[cfg.hoja][1]-.9;
const cmHoja=o=>{const H=HOJA[cfg.hoja];return Math.floor(2*Math.min(H.w,H.h*o.aw/o.ah))/2};
async function imprime(o){const u=URL.createObjectURL(await impresion(o)),f=el('iframe');f.style.cssText='position:fixed;width:0;height:0;border:0;visibility:hidden';f.srcdoc=hojaHtml(o,u);await new Promise((ok,no)=>{f.onload=ok;f.onerror=no;document.body.append(f)});await f.contentDocument.images[0].decode();
 const w=f.contentWindow;let ya=false;const fin=()=>{if(ya)return;ya=true;setTimeout(()=>{f.remove();URL.revokeObjectURL(u)},1000)};w.onafterprint=fin;w.focus();w.print()}
$('cola').onclick=async e=>{const b=e.target.closest('button');if(!b)return;const o=P.find(q=>q.id===b.dataset.id),a=b.dataset.a;if(!o)return;
 if(a==='arch'){b.disabled=true;try{await baja(`${o.num}-${o.nombre.normalize('NFD').replace(/[^\w]+/g,'-')}-${o.tec}.png`,await impresion(o));toast('Archivo guardado')}catch(x){toast('No se guardó el archivo.')}b.disabled=false;return}
 if(a==='cabe'){const y=caja(o,o.aw,o.ah).y;o.cm=cmHoja(o);o.y=y+o.cm*PX/ancho(o)*o.ah/o.aw/2;await guarda(o);await refresca();toast(`N.º ${o.num} quedó en ${cmT(o.cm)}. Ya se puede imprimir.`);return}
 if(a==='elim'){if(!b.dataset.si){b.dataset.si=1;b.textContent='Sí, eliminar';setTimeout(()=>{if(b.isConnected){delete b.dataset.si;b.textContent='Eliminar'}},5000);return}
  b.disabled=true;try{pon('num',Math.max(+lee('num',0)||0,o.num));await saca('p',o.id);artes.delete(o.id);avisa();await refresca();toast(`N.º ${o.num} eliminado`);sincOp()}catch(x){b.disabled=false;toast('No se pudo eliminar. Prueba otra vez.')}return}
 const manda=a==='impr'||a==='mas'&&o.estado===1&&o.tec==='sub';
 if(manda){if(!cabe(o)){toast(`No cabe en la hoja ${HOJA[cfg.hoja].n}. Toca «Achicar» en el pedido o cambia la hoja.`);return}b.disabled=true;try{await imprime(o)}catch(x){console.error(x);toast('No se pudo abrir la impresión. Usa Archivo de impresión.');b.disabled=false;return}b.disabled=false;if(a==='impr')return}
 if(a==='pant')muestra(o,true);else{o.estado+=a==='mas'?1:-1;if(o.estado===4)o.lis=Date.now();if(o.estado>1&&o.estado<5)muestra(o)}await guarda(o);await refresca();sincOp()};
$('evento').oninput=e=>{pon('evento',e.target.value);guardaCfg();vMed()};
// Aviso antes de cada fiesta: medidas y colores reales de las poleras. Vuelve a salir al borrar la fiesta (cambia el código) o al ponerle otro nombre.
const marcaMed=()=>cfg.cod+'|'+lee('evento','').trim(),pideMed=()=>lee('medOk','')!==marcaMed();
function vMed(){const s=$('medAv');s.hidden=vista==='pantalla'||vista==='enviar'||!pideMed();if(s.hidden)return;
 $('medR').textContent=cfg.usa.map(g=>`${GRU[g]}: ${cfg[g].map(([t,a])=>`${t} = ${String(a).replace('.',',')} cm`).join(', ')}`).join('. ')+'. Es el ancho de axila a axila. Colores: '+cfg.colores.map(c=>c[0]).join(', ')+'.';
 const c=$('medC');c.textContent='';for(const[,x]of cfg.colores){const i=el('i');i.style.background=x;c.append(i)}}
$('medVer').onclick=()=>{location.hash='taller';setTimeout(()=>{$('cfg').open=true;$('cfg').scrollIntoView({block:'start'})},60)};
$('medSi').onclick=()=>{pon('medOk',marcaMed());$('err').textContent='';vMed();toast('Medidas y colores confirmados para esta fiesta')};
/* ---------- plancha: pantalla del operador ---------- */
// Los pedidos viven en este computador. A la base sube solo lo que el operador necesita: sin nombres ni quién lo envió.
const opUrl=()=>'https://borrerix.com/fiesta/plancha.html#'+cfg.opk;let opErr='',opYa=false,opOtra=false;
const cmN=n=>String(Math.round(n*2)/2).replace('.',',')+' cm';
const lineas=o=>{const dx=o.x*ancho(o)/PX,l=[];
 l.push(['Posición',Math.abs(dx)<.5?'centrado':`su centro va ${cmN(Math.abs(dx))} a la ${dx>0?'derecha':'izquierda'} del centro, mirando la polera`],['Técnica',TEC[o.tec].n+(o.tec==='sub'?', la hoja con la impresión hacia la tela':'')]);return l};
// Raya entre la costura del cuello y el borde de arriba del diseño, con su medida.
// En la foto 3D la polera se ve más grande que en el molde: EN3 son los píxeles de la foto por cm, y el centro va a 36,5 cm del hombro.
const EN3=12.75;
function regla(v,o,en3){const q=caja(o,o.aw,o.ah),k=v.width/N,x=v.getContext('2d'),py=p=>(en3?512-(36.5-(p-Y0)/KP)*EN3:p)*k,X=(CX+(en3?o.x/KP*EN3:o.x))*k,a=py(CUELLO[o.lado]),b=py(q.y),t=cmN(delCuello(o));if(b-a<6)return;x.save();x.setTransform(1,0,0,1,0,0);x.strokeStyle='#5b34dc';x.lineWidth=3;x.beginPath();x.moveTo(X,a);x.lineTo(X,b);for(const y of[a,b]){x.moveTo(X-16,y);x.lineTo(X+16,y)}x.stroke();x.font='600 24px Inter,system-ui,sans-serif';x.textBaseline='middle';const w=x.measureText(t).width+20,y=(a+b)/2;x.fillStyle='#5b34dc';x.beginPath();x.roundRect(X+22,y-17,w,34,17);x.fill();x.fillStyle='#fff';x.fillText(t,X+32,y+1);x.restore()}
async function paraOp(o){const v=lienzo(640,640);dibuja(v,o,o._a);regla(v,o,!!foto3(o,o._a,1,640));const k=Math.min(1,560/Math.max(o._a.width,o._a.height)),a=lienzo(o._a.width*k,o._a.height*k),x=a.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(o._a,0,0,a.width,a.height);return{id:o.id,num:o.num,estado:o.estado,marca:o.opm||0,datos:{talla:o.talla,color:o.color,colorN:o.colorN,lado:o.lado,tec:o.tec,medidas:[['Del cuello',cmN(delCuello(o))],['Ancho',cmT(o.cm)],['Alto',cmT(o.cm*o.ah/o.aw)]],lineas:lineas(o)},maqueta:v.toDataURL('image/webp',.88),arte:a.toDataURL('image/webp',.88)}}
// Primero recibe lo que marcó el operador y después sube lo que cambió aquí.
// La hacen todas las ventanas abiertas (también la segunda pantalla), de a una por turno: el navegador frena las que están tapadas.
async function sincOp(){if(!nube||!nubeOk||!cfg.op||!cfg.opk)return;if(opYa){opOtra=true;return}opYa=true;try{await(navigator.locks?navigator.locks.request('bxf-op',sincUna):sincUna())}finally{opYa=false}if(opOtra){opOtra=false;sincOp()}}
async function sincUna(){try{const cod=cfg.cod,R=await nube.opLista(cod);await relee();let cambio=false;const ya=new Map(R.map(r=>[r.id,r]));
  for(const r of R){const o=P.find(q=>q.id===r.id);if(o&&r.marca>(o.opm||0)){o.opm=r.marca;if(o.estado>=2&&o.estado<=4&&o.estado!==r.estado){o.estado=r.estado;if(r.estado===4)o.lis=Date.now();if(r.estado>2)muestra(o)}await guarda(o);cambio=true}}
  for(const o of P){const r=ya.get(o.id),va=o.estado>=2&&o.estado<=4;if(va&&!r)await nube.opPone(cod,await paraOp(o));else if(va&&r.estado!==o.estado)await nube.opEstado(cod,o.id,o.estado);else if(!va&&r)await nube.opQuita(cod,o.id)}
  for(const r of R)if(!P.some(o=>o.id===r.id))await nube.opQuita(cod,r.id);
  if(antesOp()!==opAnt)await opNotas();
  if(cambio)await refresca();if(opErr){opErr='';vOp()}}catch(e){console.error(e);opErr=e&&e.aviso||'No se pudo actualizar la pantalla del operador. Se reintenta solo.';vista==='taller'&&vOp()}}
function vOp(){const s=cfg.op&&!!cfg.opk;$('opOn').checked=s;$('opOn').disabled=!nubeOk;$('opC').hidden=$('opK').hidden=$('opB').hidden=!s;$('opM').textContent=!nubeOk?'Para usarla, entra al Taller con tu cuenta en borrerix.com.':opErr||(s?'El operador escanea este QR con su teléfono, o abre la pantalla y escribe la clave. Ve solo las poleras por planchar, sin nombres ni datos de clientes.':'El operador entra con su propia clave y ve solo qué planchar: talla, color, imagen y dónde va.');
 if(s){dibQr($('opV'),240,opUrl());$('opK').textContent=cfg.opk.match(/.{4}/g).join(' ');$('opA').href=opUrl()}for(const t of['sub','dtf','min'])if(document.activeElement!==$('op-'+t))$('op-'+t).value=(cfg.opn||{})[t]||''}
// Pedidos que todavía no llegan a la plancha: el operador ve solo cuántos son.
let opAnt=-1;const antesOp=()=>P.filter(o=>o.estado<2).length;
const opClave=()=>(codigo()+codigo()).slice(0,12);
async function opNotas(){const n=antesOp();await nube.opAbre(cfg.cod,cfg.opk,{...cfg.opn,antes:n});opAnt=n}
async function opSube(k){opAnt=antesOp();await nube.opAbre(cfg.cod,k,{...cfg.opn,antes:opAnt});cfg.opk=k;cfg.op=true;pon('cfg',JSON.stringify(cfg));avisa()}
const opError=e=>{console.error(e);toast(e&&e.aviso?e.aviso.replace('la recepción por QR','la pantalla de la plancha'):'No se pudo guardar. Revisa la conexión.')};
$('opOn').onchange=async e=>{const s=e.target.checked;e.target.disabled=true;try{if(s)await opSube(opClave());else{await nube.opCierra(cfg.cod);cfg.op=false;cfg.opk='';pon('cfg',JSON.stringify(cfg));avisa()}opErr=''}catch(x){opError(x)}vOp();sincOp()};
$('opN').onclick=async()=>{try{await opSube(opClave());toast('Clave nueva. La anterior ya no sirve.')}catch(x){opError(x)}vOp()};
for(const t of['sub','dtf','min'])$('op-'+t).onchange=async e=>{cfg.opn={...cfg.opn,[t]:e.target.value.trim()};pon('cfg',JSON.stringify(cfg));avisa();if(cfg.op&&cfg.opk&&nubeOk)try{await opSube(cfg.opk)}catch(x){opError(x)}};

/* respaldo: un .zip sin comprimir (las imágenes ya vienen comprimidas) */
async function hazZip(l){const T=new TextEncoder(),d=new Date(),h=d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1,f=(d.getFullYear()-1980)<<9|(d.getMonth()+1)<<5|d.getDate(),out=[],cen=[];let pos=0,tc=0;
 for(const[nom,dato]of l){const n=T.encode(nom),u=new Uint8Array(await new Blob([dato]).arrayBuffer());let c=0xffffffff;for(let i=0;i<u.length;i++)c=crcT[(c^u[i])&255]^(c>>>8);c=(c^0xffffffff)>>>0;
  const cab=(firma,x)=>{const b=new Uint8Array(x?46:30),v=new DataView(b.buffer);let p=x?6:4;v.setUint32(0,firma,true);if(x)v.setUint16(4,20,true);for(const q of[20,0x800,0,h,f]){v.setUint16(p,q,true);p+=2}for(const q of[c,u.length,u.length]){v.setUint32(p,q,true);p+=4}v.setUint16(p,n.length,true);if(x)v.setUint32(42,pos,true);return b};
  const z=cab(0x02014b50,1);out.push(cab(0x04034b50),n,new Blob([u]));cen.push(z,n);tc+=46+n.length;pos+=30+n.length+u.length}
 const e=new Uint8Array(22),v=new DataView(e.buffer);v.setUint32(0,0x06054b50,true);v.setUint16(8,l.length,true);v.setUint16(10,l.length,true);v.setUint32(12,tc,true);v.setUint32(16,pos,true);return new Blob([...out,...cen,e],{type:'application/zip'})}
// Punto y coma y BOM: así lo abre Excel en español. El apóstrofo evita que un nombre que parte con "=" se ejecute como fórmula.
const csv=l=>'\ufeff'+l.map(r=>r.map(v=>{let t=String(v??'');if(/^[=+\-@\t\r]/.test(t))t="'"+t;return'"'+t.replace(/"/g,'""')+'"'}).join(';')).join('\r\n');
const limpio=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w.]+/g,'-').replace(/^[-.]+|-+$/g,'').slice(0,40)||'sin-nombre';
const extDe=b=>({'image/png':'.png','image/webp':'.webp'}[b.type]||'.jpg'),siNo=v=>v?'Sí':'No',fecha=t=>t?new Date(t).toLocaleString('es-CL',{hour12:false}):'';
const cuantos=(n,u,v)=>`${n} ${n===1?u:v}`,pideResp=x=>{$('rSi').hidden=$('rNo').hidden=!x;$('resp').disabled=x},notaR=$('rMsg').textContent;
const cuentaR=(q,f)=>`${cuantos(P.length,'pedido','pedidos')}, ${cuantos(q,'diseño recibido por QR','diseños recibidos por QR')} y ${cuantos(f,'foto','fotos')} de la cámara`;
$('resp').onclick=async()=>{const m=$('rMsg');$('rDrive').hidden=true;$('resp').disabled=true;m.textContent='Revisando qué hay para guardar.';try{await relee();const f=(await todos('f')).length;let q=(await todos('e')).length,mal=false;if(nube)try{q+=(await nube.lista(cfg.cod)).length}catch(e){mal=true}
  m.textContent=`Fiesta: ${lee('evento','Fiesta')}. Se va a guardar: ${cuentaR(q,f)}.${mal?' Ojo: ahora no se puede leer lo recibido por QR y quedaría fuera.':''} ¿Está bien?`;pideResp(true)}catch(e){console.error(e);$('resp').disabled=false;m.textContent='No se pudo revisar la fiesta. Prueba otra vez.'}};
$('rNo').onclick=()=>{pideResp(false);$('rMsg').textContent=notaR};
$('rSi').onclick=async()=>{const m=$('rMsg'),b=$('resp');pideResp(false);if(!baja){m.textContent='Aquí no se pueden guardar archivos.';return}b.disabled=true;m.textContent='Preparando el respaldo. No cierres esta página.';
 try{await relee();const l=[],fal=[];let sinQr=false,env=[];const fotos=await todos('f');
  for(const o of P)l.push([`disenos/${o.num}-${limpio(o.nombre)}${extDe(o.art)}`,o.art]);
  if(nube)try{env=await nube.lista(cfg.cod)}catch(e){sinQr=true}
  env=[...env,...await todos('e')];const re=[];let i=0;
  for(const e of env){i++;m.textContent=`Bajando lo recibido por QR: ${i} de ${env.length}.`;let a='';try{const g=await imagenEnvio(e);a=`recibidos-por-qr/${i}-${limpio(e.para)}${extDe(g)}`;l.push([a,g])}catch(x){a='NO SE PUDO BAJAR';fal.push(e.para)}re.push([fecha(e.ts),e.para,e.envia,e.texto,e.talla,e.colorN,siNo(e.ver),e.estado,a])}
  fotos.forEach((f,k)=>l.push([`fotos-camara/${k+1}-${limpio(f.nombre.replace(/\.\w+$/,''))}${extDe(f.img)}`,f.img]));
  l.unshift(['pedidos.csv',csv([['N°','Nombre','Estado','Talla','Color','Lado','Técnica','Ancho cm','Alto cm','Origen','Archivo'],...P.map(o=>[o.num,o.nombre,EST[o.estado],o.talla,o.colorN,o.lado,TEC[o.tec].n,o.cm.toFixed(1).replace('.',','),(o.cm*o.ah/o.aw).toFixed(1).replace('.',','),o.origen?o.origen.tipo==='qr'?'QR: '+o.origen.envia:'Cámara: '+o.origen.nombre:'',`disenos/${o.num}-${limpio(o.nombre)}${extDe(o.art)}`])])],
   ['recibidos-por-qr.csv',csv([['Fecha','Para','Envía','Texto','Talla','Color','Mostrar en pantalla','Estado','Archivo'],...re])]);
  m.textContent='Armando el archivo.';const z=await hazZip(l),d=new Date(),dia=[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-');
  await baja(`Respaldo-${limpio(lee('evento','Fiesta'))}-${dia}.zip`,z);
  const r=cuentaR(env.length-fal.length,fotos.length);$('rDrive').hidden=false;
  m.textContent=sinQr?`Respaldo INCOMPLETO: no se pudo leer lo recibido por QR. Se guardó: ${r}. Revisa la conexión y prueba otra vez antes de borrar.`:fal.length?`Respaldo INCOMPLETO: no se pudieron bajar ${fal.length} imágenes del QR (${fal.slice(0,5).join(', ')}). Se guardó: ${r}. Prueba otra vez antes de borrar.`:`Respaldo descargado: ${r}. Está en Descargas: ábrelo para revisarlo, y después abre Google Drive y arrastra el archivo ahí.`}
 catch(e){console.error(e);m.textContent='No se pudo hacer el respaldo. No borres la fiesta todavía y prueba otra vez.'}b.disabled=false};
$('borrar').onclick=()=>{$('conf').hidden=false};$('noBorra').onclick=()=>{$('conf').hidden=true};$('siBorra').onclick=async()=>{try{await borraTodo()}catch(e){return toast('No se pudo borrar lo recibido por QR. Revisa la conexión y prueba otra vez.')}artes.clear();pon('ini','1');$('conf').hidden=true;await refresca();toast('Pedidos e imágenes borrados')};

/* ---------- vista: fotos de la cámara ---------- */
const CRUDO=/\.(cr2|cr3|nef|arw|dng|raf|orf|rw2)$/i,SIRVE=/\.(jpe?g|png|webp)$/i;let F=[],cargando=false;
async function importa(fs){fs=[...fs].filter(f=>!f.name.startsWith('.'));const buenas=fs.filter(f=>SIRVE.test(f.name)),raw=fs.filter(f=>CRUDO.test(f.name)).length;if(cargando)return;if(!buenas.length){$('fMsg').textContent=raw?`Hay ${raw} archivos RAW y ninguna foto JPG. Configura la cámara en JPG, o en RAW + JPG.`:'No encontré fotos JPG, PNG o WEBP ahí.';return}
 cargando=true;const ya=new Set((await todos('f')).map(f=>f.id));let n=0,rep=0,mal=0;try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}
 for(const f of buenas){const id=f.name+'-'+f.size+'-'+f.lastModified;if(ya.has(id)){rep++;continue}$('fMsg').textContent=`Copiando ${n+1} de ${buenas.length-rep}. No saques la tarjeta.`;
  try{const i=await createImageBitmap(f),k=Math.min(1,3600/Math.max(i.width,i.height)),c=lienzo(i.width*k,i.height*k),x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,c.width,c.height);const q=320/Math.max(c.width,c.height),v=lienzo(c.width*q,c.height*q),y=v.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(c,0,0,v.width,v.height);i.close&&i.close();const J=(z,p)=>new Promise(o=>z.toBlob(o,/\.jpe?g$/i.test(f.name)?'image/jpeg':'image/png',p));
   await mete('f',{id,nombre:f.name,ts:f.lastModified,img:await J(c,.93),mini:await J(v,.8),w:c.width,h:c.height});ya.add(id);n++}catch(e){if(e&&e.name==='QuotaExceededError'){$('fMsg').textContent=`Se llenó el espacio de este navegador después de ${n} fotos.`;cargando=false;vFotos();avisa();return}mal++}if(n%12===0)await vFotos()}
 cargando=false;$('fMsg').textContent=`${n===1?'1 foto copiada':n+' fotos copiadas'}. Ya puedes sacar la tarjeta.${rep?` Ya estaban: ${rep}.`:''}${mal?` No se pudieron leer: ${mal}.`:''}${raw?` Archivos RAW sin copiar: ${raw}.`:''}`;avisa();vFotos()}
async function vFotos(){F=(await todos('f')).sort((a,b)=>b.ts-a.ts);const de={};for(const o of P)if(o.origen&&o.origen.tipo==='camara')(de[o.origen.id]=de[o.origen.id]||[]).push(o);const solo=$('fSin').checked,l=solo?F.filter(f=>!de[f.id]):F,c=$('grilla');c.textContent='';$('fHay').hidden=!F.length;$('fTot').textContent=F.length===1?'1 foto':F.length+' fotos';
 for(const f of l){const b=el('button','ft'),im=el('img');im.alt='';im.loading='lazy';verImg(im,'f'+f.id,async()=>f.mini);b.type='button';b.dataset.f=f.id;b.append(im,el('b','',f.nombre),el('small','',new Date(f.ts).toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit',hour12:false})));if(de[f.id])b.append(el('em','',de[f.id].map(o=>`N.º ${o.num}. ${o.nombre}`).join(', ')));c.append(b)}
 if(F.length&&!l.length)c.append(el('p','vacio','Todas las fotos ya tienen polera.'))}
$('fArch').onchange=$('fCarp').onchange=e=>{const l=[...e.target.files];e.target.value='';importa(l)};$('fSin').onchange=vFotos;
$('grilla').onclick=async e=>{const b=e.target.closest('button[data-f]');if(!b)return;const f=F.find(q=>q.id===b.dataset.f);b.disabled=true;try{await nueva(await createImageBitmap(f.img),f.nombre,{tipo:'camara',id:f.id,nombre:f.nombre});location.hash='pedido'}catch(x){toast('No se pudo abrir la foto.')}b.disabled=false};
{const z=$('v-fotos');z.ondragover=e=>e.preventDefault();z.ondrop=e=>{e.preventDefault();importa(e.dataTransfer.files)}}

/* ---------- vista: formulario de invitados (prueba) ---------- */
function vEnviar(){Invitado($('invC'),{evento:lee('evento','Fiesta de ejemplo'),foto:'../prendas/polera-f.webp?v=1',colores:cfg.colores,tallas:cfg.usa.map(g=>[GRU[g],cfg[g].map(t=>t[0])]),envia:async(d,img)=>{if(!cfg.qr)throw{aviso:'La fiesta no está recibiendo diseños ahora.'};await mete('e',{...d,id:nid(),ts:Date.now(),img,estado:'nuevo'});avisa()}})}

/* ---------- vista: pantalla ---------- */
let previo='',anim=0,p3=null,sinP=false;
const vis3=()=>{if(!p3&&!sinP){$('pv3').hidden=false;p3=crea3($('pv3'));sinP=!p3}$('pv').hidden=!!p3;$('pv3').hidden=!p3;return p3};
// Busca en la pantalla dónde quedó el estampado, para poner la plancha encima.
function sitio(o,q){const b=$('pv3').getBoundingClientRect(),X=(q.x-CX)/KP,Y=(q.y-Y0)/KP,w=q.w/KP,h=q.h/KP,A=[],B=[];for(let i=0;i<=80;i++){const t=p3.toca(b.left+b.width/2,b.top+b.height*i/80);if(t&&t.lado)B.push([t.y,i/80])}const cer=(l,v)=>l.reduce((m,k)=>Math.abs(k[0]-v)<Math.abs(m[0]-v)?k:m,l[0]||[0,.5])[1],y0=cer(B,Y),y1=cer(B,Y+h);for(let i=0;i<=80;i++){const t=p3.toca(b.left+b.width*i/80,b.top+b.height*(y0+y1)/2);if(t&&t.lado)A.push([t.x,i/80])}const x0=cer(A,X),x1=cer(A,X+w);return{x:x0*N,y:y0*N,w:(x1-x0)*N,h:(y1-y0)*N}}
function vPantalla(){$('pQr').hidden=!cfg.qr||!!nube&&!nubeOk;if(cfg.qr)dibQr($('pQrC'),260);$('pQrM').hidden=!!nube;$('pEv').textContent=lee('evento','Fiesta de ejemplo');const o=enPant(),et=$('pEt');et.textContent='';cancelAnimationFrame(anim);$('plancha').hidden=true;const m=vis3();
 if(!o){$('pTx').textContent='Todo listo para empezar';$('pNom').textContent='Haz tu polera';$('pSig').textContent='';const c=cfg.colores[0][1];if(!m)dibuja($('pv'),{lado:'frente',color:c,an:38},null);else if(previo!=='vacio'){m.viste(c,null);quieto?m.ya():m.anda(.2)}previo='vacio';return}
 const f=[0,0,1,2,3,3][o.estado];$('pTx').textContent=o.estado===4?'Ya está lista la polera de':o.estado>1?'Estamos haciendo la polera de':'Ya viene la polera de';$('pNom').textContent=o.nombre;PUB.forEach((n,i)=>et.append(el('li',i<=f?'ya':'',n)));
 const s=$('pSig'),l=P.filter(q=>q.id!==o.id&&q.estado>0&&q.estado<4).slice(0,5);s.textContent='';if(l.length){s.append(el('b','','Después siguen'));const d=el('div');l.forEach(q=>d.append(el('span','',q.nombre)));s.append(d)}
 if(!o.ver)$('pTx').textContent+=' (diseño sorpresa)';
 const clave=o.id+o.estado,nuevo=clave!==previo;previo=clave;const a=o.ver?o._a:null;
 if(!nuevo)return o.estado===3&&($('plancha').hidden=false);
 const G=o.lado==='espalda'?Math.PI:0,traza=r=>m?(m.lado(o.lado,o.color,dib3(o,a,r)),m.ya()):dibuja($('pv'),o,a,r);
 if(m){m.para();m.viste(o.color,dib3(o,o.estado<2||o.estado===2&&!quieto?null:a))}else dibuja($('pv'),o,o.estado<2?null:a);
 if(o.estado<2||o.estado===4){if(m){m.rot=G-.5;quieto?m.ya():m.anda(o.estado===4?.28:.2)}return}
 if(m){m.rot=G;m.ya()}
 if(o.estado===2&&a&&!quieto){const t0=performance.now();let u=0;const paso=t=>{const r=Math.min(1,(t-t0)/9000);if(t-u>60||r===1){u=t;traza(r)}if(r<1)anim=requestAnimationFrame(paso)};anim=requestAnimationFrame(paso)}
 if(o.estado===3){let q=a?caja(o,o.aw,o.ah):{x:352,y:300,w:320,h:320};if(m)q=sitio(o,q);const p=$('plancha'),e=18;p.hidden=false;Object.assign(p.style,{left:(q.x-e)/N*100+'%',top:(q.y-e)/N*100+'%',width:(q.w+2*e)/N*100+'%',height:(q.h+2*e)/N*100+'%'})}}
{const c=['#5b34dc','#8a6cf0','#d5caf8','#b9a4ff','#4f7bf0'];let s='<path d="M0 6 Q800 60 1600 6" fill="none" stroke="#c7c7cc" stroke-width="2"/>';for(let i=0;i<20;i++){const t=(i+.5)/20,x=t*1600,y=6+2*t*(1-t)*54;s+=`<path d="M${x-30} ${y-1} L${x+30} ${y+1} L${x} ${y+56}Z" fill="${c[i%5]}"/>`}$('gui').innerHTML=s}
$('full').onclick=()=>$('esc').requestFullscreen?.().catch(()=>toast('Este navegador no permite pantalla completa aquí.'));

/* ---------- navegación e inicio ---------- */
let vista='pedido';
function ruta(){scrollTo(0,0);const h=location.hash.slice(1);vista=['pedido','fotos','taller','pantalla','enviar'].includes(h)?h:'pedido';for(const v of['pedido','fotos','taller','pantalla','enviar'])$('v-'+v).hidden=v!==vista;document.querySelectorAll('nav a').forEach(a=>a.hash.slice(1)===vista?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));previo='';cancelAnimationFrame(anim);m3&&m3.para();p3&&p3.para();parado();if(vista==='pedido'){opciones();vPedido();m3&&m3.mira(ANG[W.lado])}else if(vista==='enviar')vEnviar();else refresca();vMed()}
(async()=>{if(!cfg.cod){cfg.cod=codigo();pon('cfg',JSON.stringify(cfg))}await Promise.all([prepara('frente'),prepara('espalda'),abre(),!LIGERO&&window.Prenda3D&&Prenda3D.hay('polera')&&Prenda3D.prepara()]);MS=await todos('m');await relee();if(window.BXNube)nube=await BXNube.taller();if(nube){setInterval(()=>{if(vista!=='pantalla'&&vista!=='enviar')vista==='taller'&&!document.hidden?vRecibidos():llegan()},15000);await subeCfg();setInterval(()=>nubeOk||subeCfg(),30000);sincOp();setInterval(sincOp,3000);document.addEventListener('visibilitychange',()=>document.hidden||sincOp())}
 setInterval(()=>{if(vista!=='pantalla')return;const o=enPant();if((o?o.id+o.estado:'vacio')!==previo)vPantalla()},2000);
 if(!MOVIL&&!P.length&&!lee('ini','')){   // los pedidos de ejemplo son muy pesados para un teléfono
  pon('ini','1');orig=null;const im=await carga('ejemplo.jpg'),o0=lienzo(im.width,im.height);o0.getContext('2d').drawImage(im,0,0);const c=sinFondo(o0,bordes(o0));
  for(const[nombre,talla,color,estado,cm]of[['Ejemplo Leo','8',4,3,16],['Ejemplo Mia','6',2,1,14.5],['Ejemplo Teo','M',0,0,20]]){const an=ancho({talla}),e=PX/an;await crea({nombre,talla,an,color:BASE.colores[color][1],colorN:BASE.colores[color][0],lado:'frente',zona:'centro',x:0,y:CUELLO.frente+BAJA*PX+cm*e*c.height/c.width/2,cm,tec:color?'dtf':'sub',ver:true,estado},c);await relee()}}
 addEventListener('hashchange',ruta);ruta();setTimeout(abrio,8000);if(LIGERO)toast('Fiesta abrió en modo liviano, sin 3D.');
 if(!window.claude)baja=async(n,b)=>{const a=el('a');a.href=URL.createObjectURL(b);a.download=n;a.click()};else{const d=await claude.use('downloads');if(d)baja=(n,b)=>d.save({filename:n,data:b})}
 if(vista==='taller')vTaller()})().catch(e=>{console.error(e);toast('No se pudo cargar el prototipo. Recarga la página.')});
}
