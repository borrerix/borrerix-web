/* Bitri en la portada: el visitante lo viste, lo ve en un producto y sigue con ese diseño en la tienda.
   La tienda (index.html) entrega window.tiendaMascota = {lee, tipos, liviano, pon}. Las imágenes g-*.webp son las grandes, para imprimir. */
{const $=i=>document.getElementById(i),R='mascota/',TB=window.tiendaMascota,im={};
const car=s=>im[s]||(im[s]=new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=()=>{delete im[s];no(new Error(s))};i.src=s}));
const T=$('bxTo'),x=T.getContext('2d'),V=$('bxPr'),y=V.getContext('2d'),W=808,H=1100;
const lz=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const k=c.getContext('2d');k.imageSmoothingQuality='high';return[c,k]};
const COL=[['Blanco',''],['Violeta','#5b34dc'],['Azul','#2f6bff'],['Celeste','#35c3e8'],['Verde','#2fbf5b'],['Amarillo','#ffc81f'],['Naranjo','#ff7a1a'],['Rojo','#ea2f3c'],['Rosado','#ff5fae'],['Negro','#26262b'],['Mitad y mitad','mitad']];
const CSS={mitad:'linear-gradient(90deg,#6a35e0 50%,#ff6a3d 50%)'};
// Rellena con un color, o mitad y mitad partido en la nariz de Bitri.
const tinte=(q,c,w,h)=>{let g=c;if(CSS[c]){g=q.createLinearGradient(0,0,w,0);for(const[p,v]of[[0,'#6a35e0'],[.466,'#6a35e0'],[.467,'#ff6a3d'],[1,'#ff6a3d']])g.addColorStop(p,v)}q.fillStyle=g;q.fillRect(0,0,w,h)};
// nombre, foto, centro x, centro y y alto del estampado sobre 900 px, y cómo se nombra en las frases. La clave es el producto de la tienda.
const PRO={polera:['Polera','prendas/polera-f.webp',450,405,430,'tu polera','esta polera'],poleron:['Polerón','prendas/poleron-f.webp',450,440,250,'tu polerón','este polerón'],gorra:['Gorra','prendas/gorra-f.webp',450,360,235,'tu gorra','esta gorra'],tote:['Bolso','prendas/tote-f.webp',450,605,330,'tu bolso','este bolso'],taza:['Taza',R+'taza.webp',424,470,370,'tu taza','esta taza']};
const E={color:'',dis:'',foto:null,nom:'',pro:'polera',solo:false};let turno=0;
const claro=c=>{if(CSS[c])return false;const n=parseInt(c.slice(1),16);return((n>>16)*.3+(n>>8&255)*.59+(n&255)*.11)>150};
// Dibuja a Bitri vestido. g: imágenes grandes para imprimir; m: medida respecto de la vista en pantalla.
async function viste(g,m=1){
 const pre=R+(g?'g-':'l-'),w=Math.round(W*m),h=Math.round(H*m),b=await car(pre+'blanco.webp'),ma=E.color&&!E.dis||E.foto?await car(R+(g?'g-cuerpo.webp':'cuerpo.webp')):null,dis=E.dis?await car(pre+E.dis+'.webp'):b,[c,k]=lz(w,h);
 k.drawImage(dis,0,0,w,h);
 if(ma){const[o,q]=lz(w,h);tinte(q,E.foto?'#fff':E.color,w,h);
  if(E.foto){const f=E.foto.cv,s=Math.max(w/f.width,h/f.height),a=f.width*s,z=f.height*s;q.drawImage(f,(w-a)/2,(h-z)/2,a,z)}
  q.globalCompositeOperation='multiply';q.drawImage(b,0,0,w,h);q.drawImage(b,0,0,w,h);
  if(!E.foto){q.globalCompositeOperation='screen';q.globalAlpha=.1;q.drawImage(b,0,0,w,h);q.globalAlpha=1}
  q.globalCompositeOperation='destination-in';q.drawImage(ma,0,0,w,h);k.drawImage(o,0,0);o.width=o.height=0}
 if(E.nom){let t=62;k.save();k.scale(m,m);k.textAlign='center';k.textBaseline='middle';do{k.font='600 '+t+'px Inter,system-ui,sans-serif';t-=2}while(k.measureText(E.nom).width>212&&t>12);
  const osc=E.dis||E.foto;if(osc){k.lineWidth=16;k.lineJoin='round';k.strokeStyle='#fff';k.strokeText(E.nom,372,782)}
  k.fillStyle=osc||!E.color||claro(E.color)?'#14123a':'#fff';k.fillText(E.nom,372,782);k.restore()}
 return c}
// El color nuevo nace en el pecho y le cubre el cuerpo.
function florece(B,t){const a=lz(W,H);a[1].drawImage(T,0,0);const t0=performance.now();(function f(n){if(t!==turno)return;const u=Math.min(1,(n-t0)/700),r=(1-(1-u)**2)*980;x.clearRect(0,0,W,H);x.drawImage(a[0],0,0);x.save();x.beginPath();x.arc(372,700,r,0,7);x.clip();x.clearRect(0,0,W,H);x.drawImage(B,0,0);x.restore();u<1&&requestAnimationFrame(f)})(t0)}
async function pinta(salta){const t=++turno,p=PRO[E.pro];let B,g;
 try{[B,g]=await Promise.all([viste(),car(p[1])])}catch(e){if(t===turno)di('Se cortó la señal y no pude cambiarme. Inténtalo otra vez.');return}
 if(t!==turno)return;salta==='f'?florece(B,t):(x.clearRect(0,0,W,H),x.drawImage(B,0,0));y.clearRect(0,0,900,900);y.drawImage(g,0,0,900,900);
 const s=E.solo&&E.foto,f=s?E.foto.cv:B,k=Math.min(p[4]/f.height,p[4]*.95/f.width),w=f.width*k,h=f.height*k,[o,q]=lz(900,900);
 q.drawImage(f,p[2]-w/2,p[3]-h/2,w,h);const[z,r]=lz(900,900);r.drawImage(o,0,0);r.globalCompositeOperation='multiply';r.drawImage(g,0,0,900,900);r.globalCompositeOperation='destination-in';r.drawImage(o,0,0);y.drawImage(z,0,0);
 $('bxPn').textContent='Así se vería '+p[5];document.querySelectorAll('[data-bxn]').forEach(e=>e.textContent=p[6]);$('bxSo').hidden=!E.foto;
 for(const[e,v]of[[T,salta==='b'],[V,salta&&salta!=='f']])if(v){e.classList.remove('s');void e.offsetWidth;e.classList.add('s')}}
T.addEventListener('animationend',()=>T.classList.remove('s'));
const di=t=>{$('bxGl').textContent=t},pre=(e,v)=>e.setAttribute('aria-pressed',!!v);
const marca=()=>{for(const b of $('bxCo').children)pre(b,!E.dis&&!E.foto&&b.dataset.bxc===E.color);for(const b of $('bxDi').querySelectorAll('[data-bxd]'))pre(b,b.dataset.bxd===E.dis);pre($('bxMi'),E.foto);for(const b of $('bxPd').children)pre(b,b.dataset.bxp===E.pro)};
const vestido=()=>{marca();pinta('b');di(E.color||E.dis||E.foto||E.nom?'¡Ecole! Te quedó buenísimo. Ahora elige dónde lo imprimimos.':'Estoy en blanco, listo para tu idea. Elige un color, un diseño o sube tu imagen.')};
const boton=(txt,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=txt;b.onclick=fn;return b};
for(const[n,c]of COL){const b=boton('',()=>{E.color=c;E.dis='';E.foto=null;vestido()});b.style.setProperty('--c',CSS[c]||c||'#fff');b.dataset.bxc=c;b.title=n;b.setAttribute('aria-label',n);$('bxCo').append(b)}
for(const b of $('bxDi').querySelectorAll('[data-bxd]'))b.onclick=()=>{E.dis=b.dataset.bxd;E.foto=null;vestido()};
for(const k in PRO){const b=boton(PRO[k][0],()=>{E.pro=k;marca();pinta('p');di('Así se vería '+PRO[k][5]+'. Si te gusta, sigue con el paso 3.')});b.dataset.bxp=k;$('bxPd').append(b)}
$('bxNo').oninput=e=>{E.nom=e.target.value.trim();pinta('');di(E.nom?'¡Ecole! Ya llevo tu nombre, '+E.nom+'. Ahora elige dónde lo imprimimos.':'¿Qué nombre me pones?')};
$('bxMi').onclick=()=>$('bxFi').click();
$('bxFi').onchange=async()=>{const a=$('bxFi').files[0];$('bxFi').value='';if(!a)return;if(!TB.tipos.test(a.type)){di('Ese archivo no me sirve. Prueba con una imagen PNG, JPG o WEBP.');return}
 try{const r=await TB.lee(a);E.foto={...r,name:a.name};E.dis='';vestido()}catch(e){di('No pude abrir ese archivo. Prueba con otra imagen PNG o JPG.')}};
$('bxSi').onchange=e=>{E.solo=e.target.checked;pinta('p')};
T.onclick=()=>{const o=['pintura','dibujos','copihues'];E.dis=o[(o.indexOf(E.dis)+1)%3];E.foto=null;vestido()};
// Paso 3: entrega el diseño a la tienda, en grande, para seguir con talla, color y cotización.
const ct=$('bxCt');ct.onclick=async()=>{if(ct.disabled)return;ct.disabled=true;ct.classList.add('esp');
 try{const p=PRO[E.pro],s=E.solo&&E.foto;if(s)TB.pon(E.pro,E.foto.cv,E.foto.name,E.foto.orig,'Tu imagen ya está en '+p[5]);
  else{let c;try{c=await viste(true,TB.liviano?1.6:2518/W)}catch(e){c=await viste()}TB.pon(E.pro,c,E.nom?'Bitri de '+E.nom:'Bitri',null,'Bitri ya está en '+p[5])}}
 catch(e){console.warn(e);di('No pude pasar tu diseño. Inténtalo otra vez.')}
 ct.disabled=false;ct.classList.remove('esp')};
$('bxGu').onclick=async()=>{try{const[c,k]=lz(900,1200),B=await viste(),[b,t]=await Promise.all(['logo-b.png','logo-texto.png'].map(car));k.fillStyle='#14123a';k.fillRect(0,0,900,1200);k.fillStyle='#5b34dc';k.fillRect(0,900,900,300);k.drawImage(B,166,170,573,780);
 k.textAlign='center';k.fillStyle='#fff';k.font='600 66px Inter,system-ui,sans-serif';k.fillText(E.nom?'El Bitri de '+E.nom:'¡Hola! Soy Bitri',450,120,820);
 const wb=66*b.width/b.height,wt=34*t.width/t.height,x0=450-(wb+18+wt)/2;k.drawImage(b,x0,1000,wb,66);k.drawImage(t,x0+wb+18,1016,wt,34);k.font='500 34px Inter,system-ui,sans-serif';k.fillText('Diseñado en borrerix.com',450,1130);
 $('bxGi').src=c.toDataURL('image/png');$('bxDg').showModal()}catch(e){di('No pude crear la imagen. Inténtalo otra vez.')}};
$('bxGc').onclick=()=>$('bxDg').close();
// Saludo en video: se descarga recién al abrirlo, y se detiene al cerrar.
const hv=$('bxHv'),hd=$('bxHd');$('bxHo').onclick=()=>{hd.showModal();hv.currentTime=0;hv.play().catch(()=>{})};$('bxHc').onclick=()=>{hv.pause();hd.close()};hd.addEventListener('close',()=>hv.pause());
// Al entrar, Bitri muestra solo una vez cómo cambia, y vuelve a blanco. Se detiene apenas alguien toca, y no corre con movimiento reducido.
{const q=matchMedia('(prefers-reduced-motion:reduce)').matches,ca=$('crear'),L=[['','logo'],['','copihues'],['mitad',''],['','']];let i=0,h=0;
const fin=()=>{clearTimeout(h);i=9;for(const e of['pointerdown','keydown','focusin'])ca.removeEventListener(e,fin,true)};
const alto=()=>{if(i<9&&i){E.color='';E.dis='';pinta('')}fin()};
if(!q){for(const e of['pointerdown','keydown','focusin'])ca.addEventListener(e,alto,{capture:true,once:true});
 const va=()=>{if(i>=L.length)return fin();if(document.hidden){h=setTimeout(va,1500);return}[E.color,E.dis]=L[i++];pinta('f').then(()=>h=setTimeout(va,2100))};
 h=setTimeout(va,1800)}}
// En cada paso lo acompaña con otro aspecto. En "A tu medida" toma el color que se elige para el producto.
{const pon=(sel,s)=>{const h=document.querySelector(sel);if(!h)return;const e=document.createElement(s?'img':'canvas');e.className='bxs';e.setAttribute('aria-hidden','true');if(s){e.alt='';e.loading='lazy';e.width=130;e.height=150;e.src=R+'s-'+s+'.webp'}h.classList.add('bxsh');h.append(e);return e};
const tec=$('tecs');pon('#paso1>h2','mitad');if(tec){tec.closest('.step').querySelector('h2').id='bxTe';pon('#bxTe','tejido')}pon('#disena>h2','cordillera');pon('#cart>h2','logo');
const c=pon('#stPrenda>h2'),k=c&&c.getContext('2d'),sw=$('sws');if(c){c.width=220;c.height=300;let u=0;const p=async()=>{const n=++u,a=sw.querySelector('.on'),col=a?a.style.backgroundColor:'';try{const[b,m]=await Promise.all([car(R+'l-blanco.webp'),car(R+'cuerpo.webp')]);if(n!==u)return;const[o,q]=lz(220,300);if(col){tinte(q,col,220,300);q.globalCompositeOperation='multiply';q.drawImage(b,0,0,220,300);q.globalCompositeOperation='screen';q.globalAlpha=.1;q.drawImage(b,0,0,220,300);q.globalAlpha=1;q.globalCompositeOperation='destination-in';q.drawImage(m,0,0,220,300)}k.clearRect(0,0,220,300);k.drawImage(b,0,0,220,300);k.drawImage(o,0,0)}catch(e){}};new MutationObserver(p).observe(sw,{childList:true});p()}
if('IntersectionObserver'in window){const io=new IntersectionObserver(v=>{for(const e of v)if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}},{threshold:.6});document.querySelectorAll('.bxs').forEach(e=>io.observe(e))}else document.querySelectorAll('.bxs').forEach(e=>e.classList.add('v'))}
marca();pinta('');document.fonts&&document.fonts.ready.then(()=>E.nom&&pinta(''))}
