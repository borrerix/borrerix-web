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
const E={color:'',dis:'',foto:null,nom:'',nom2:'',pro:'polera',solo:false};let turno=0;
const claro=c=>{if(CSS[c])return false;const n=parseInt(c.slice(1),16);return((n>>16)*.3+(n>>8&255)*.59+(n&255)*.11)>150};
// San Valentín: Bitri rayado a plumón (un nombre) y la pareja (dos nombres).
const letras={},letra=n=>letras[n]||(letras[n]=new FontFace(n,`url(${R}${n}.woff2)`).load().then(f=>{document.fonts.add(f)},()=>{delete letras[n]}));
const COR=new Path2D('M0,-28C-14,-62 -66,-60 -66,-16C-66,20 -24,44 0,66C24,44 66,20 66,-16C66,-60 14,-62 0,-28Z');
const pon=(k,t,x,y,max,tam,f,c,g=0)=>{if(!t)return;k.save();k.translate(x,y);k.rotate(g*Math.PI/180);k.textAlign='center';k.textBaseline='middle';k.fillStyle=c;do k.font=tam+'px '+f+',Inter,sans-serif';while(k.measureText(t).width>max&&(tam-=2)>10);k.fillText(t,0,0);k.restore()};
async function pareja(g,m,e){const pre=R+(g?'g-':'l-'),[a,b]=await Promise.all([car(pre+'parejaa.webp'),car(pre+'parejab.webp'),letra('ArchivoX')]),[c,k]=lz(Math.round(W*m),Math.round(H*m));
 k.scale(m,m);k.save();k.translate(404,300);k.rotate(-.105);k.scale(2.3,2.3);k.fillStyle='#ff3d6e';k.fill(COR);k.restore();k.drawImage(a,0,500,421,573);k.drawImage(b,387,500,421,573);
 pon(k,e.nom,225.5,912,106,44,'ArchivoX','#14123a');pon(k,e.nom2,582.5,912,106,44,'ArchivoX','#14123a');return c}
const nombres=()=>E.dis==='pareja'?[E.nom,E.nom2].filter(Boolean).join(' y '):E.nom;
// Dibuja a Bitri vestido. g: imágenes grandes para imprimir; m: medida respecto de la vista en pantalla.
async function viste(g,m=1,e=E){
 if(e.dis==='pareja')return pareja(g,m,e);if(e.dis==='plumon')await letra('Mano');
 const pre=R+(g?'g-':'l-'),w=Math.round(W*m),h=Math.round(H*m),b=await car(pre+'blanco.webp'),ma=e.color&&!e.dis||e.foto?await car(R+(g?'g-cuerpo.webp':'cuerpo.webp')):null,dis=e.dis?await car(pre+e.dis+'.webp'):b,[c,k]=lz(w,h);
 k.drawImage(dis,0,0,w,h);
 if(ma){const[o,q]=lz(w,h);tinte(q,e.foto?'#fff':e.color,w,h);
  if(e.foto){const f=e.foto.cv,s=Math.max(w/f.width,h/f.height),a=f.width*s,z=f.height*s;q.drawImage(f,(w-a)/2,(h-z)/2,a,z)}
  q.globalCompositeOperation='multiply';q.drawImage(b,0,0,w,h);q.drawImage(b,0,0,w,h);
  if(!e.foto){q.globalCompositeOperation='screen';q.globalAlpha=.1;q.drawImage(b,0,0,w,h);q.globalAlpha=1}
  q.globalCompositeOperation='destination-in';q.drawImage(ma,0,0,w,h);k.drawImage(o,0,0);o.width=o.height=0}
 if(e.dis==='plumon'){k.save();k.scale(m,m);pon(k,e.nom,372,778,205,118,'Mano','#e0164a',-5);k.restore()}
 else if(e.nom){let t=62;k.save();k.scale(m,m);k.textAlign='center';k.textBaseline='middle';do{k.font='600 '+t+'px Inter,system-ui,sans-serif';t-=2}while(k.measureText(e.nom).width>212&&t>12);
  const osc=e.dis||e.foto;if(osc){k.lineWidth=16;k.lineJoin='round';k.strokeStyle='#fff';k.strokeText(e.nom,372,782)}
  k.fillStyle=osc||!e.color||claro(e.color)?'#14123a':'#fff';k.fillText(e.nom,372,782);k.restore()}
 return c}
// El diseño nuevo nace en el pecho y le cubre el cuerpo.
const bici={};function florece(C,B){const k=C.getContext('2d'),t=bici[C.id]=(bici[C.id]||0)+1,a=lz(W,H);a[1].drawImage(C,0,0);const t0=performance.now();(function f(n){if(t!==bici[C.id])return;const u=Math.max(0,Math.min(1,(n-t0)/650)),r=(1-(1-u)**2)*980;k.clearRect(0,0,W,H);k.drawImage(a[0],0,0);k.save();k.beginPath();k.arc(390,700,r,0,7);k.clip();k.clearRect(0,0,W,H);k.drawImage(B,(W-B.width*Math.min(W/B.width,H/B.height))/2,H-B.height*Math.min(W/B.width,H/B.height),B.width*Math.min(W/B.width,H/B.height),B.height*Math.min(W/B.width,H/B.height));k.restore();u<1&&requestAnimationFrame(f)})(t0)}
async function pinta(salta){const t=++turno,p=PRO[E.pro];let B,g;
 try{[B,g]=await Promise.all([viste(),car(p[1])])}catch(e){if(t===turno)di('Se cortó la señal y no pude cambiarme. Inténtalo otra vez.');return}
 if(t!==turno)return;x.clearRect(0,0,W,H);x.drawImage(B,0,0);y.clearRect(0,0,900,900);y.drawImage(g,0,0,900,900);
 const s=E.solo&&E.foto,f=s?E.foto.cv:B,k=Math.min(p[4]/f.height,p[4]*.95/f.width),w=f.width*k,h=f.height*k,[o,q]=lz(900,900);
 q.drawImage(f,p[2]-w/2,p[3]-h/2,w,h);const[z,r]=lz(900,900);r.drawImage(o,0,0);r.globalCompositeOperation='multiply';r.drawImage(g,0,0,900,900);r.globalCompositeOperation='destination-in';r.drawImage(o,0,0);y.drawImage(z,0,0);
 $('bxPn').textContent='Así se vería '+p[5];document.querySelectorAll('[data-bxn]').forEach(e=>e.textContent=p[6]);$('bxSo').hidden=!E.foto;
 for(const[e,v]of[[T,salta==='b'],[V,salta]])if(v){e.classList.remove('s');void e.offsetWidth;e.classList.add('s')}}
T.addEventListener('animationend',()=>T.classList.remove('s'));
const di=t=>{$('bxGl').textContent=t},pre=(e,v)=>e.setAttribute('aria-pressed',!!v);
const marca=()=>{for(const b of $('bxCo').children)pre(b,!E.dis&&!E.foto&&b.dataset.bxc===E.color);for(const b of $('bxDi').querySelectorAll('[data-bxd]'))pre(b,b.dataset.bxd===E.dis);pre($('bxMi'),E.foto);$('bxN2').hidden=E.dis!=='pareja';for(const b of $('bxPd').children)pre(b,b.dataset.bxp===E.pro)};
const vestido=()=>{marca();pinta('b');di(E.color||E.dis||E.foto||E.nom?'¡Ecole! Te quedó buenísimo. Ahora elige dónde lo imprimimos.':'Estoy en blanco, listo para tu idea. Elige un color, un diseño o sube tu imagen.')};
const boton=(txt,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=txt;b.onclick=fn;return b};
for(const[n,c]of COL){const b=boton('',()=>{E.color=c;E.dis='';E.foto=null;vestido()});b.style.setProperty('--c',CSS[c]||c||'#fff');b.dataset.bxc=c;b.title=n;b.setAttribute('aria-label',n);$('bxCo').append(b)}
for(const b of $('bxDi').querySelectorAll('[data-bxd]'))b.onclick=()=>{E.dis=b.dataset.bxd;E.foto=null;vestido();if(E.dis==='pareja'&&!(E.nom&&E.nom2))di('¡Ahora somos dos! Escribe los dos nombres.')};
for(const k in PRO){const b=boton(PRO[k][0],()=>{E.pro=k;marca();pinta('p');di('Así se vería '+PRO[k][5]+'. Si te gusta, sigue con el paso 3.')});b.dataset.bxp=k;$('bxPd').append(b)}
const escrito=()=>{E.nom=$('bxNo').value.trim();E.nom2=$('bxNo2').value.trim();pinta('');const n=nombres();di(!n?'¿Qué nombre me pones?':E.dis==='pareja'?(E.nom&&E.nom2?'¡Ecole! '+n+', este regalo es de los dos. Descárgalo.':'Falta el otro nombre.'):'¡Ecole! Ya llevo tu nombre, '+n+'. Descárgame, soy tu regalo.')};
$('bxNo').oninput=$('bxNo2').oninput=escrito;
// Los diseños de una fecha se esconden solos cuando la fecha pasa.
for(const b of $('bxDi').querySelectorAll('[data-hasta]'))b.hidden=Date.now()>Date.parse(b.dataset.hasta);
$('bxMi').onclick=()=>$('bxFi').click();
$('bxFi').onchange=async()=>{const a=$('bxFi').files[0];$('bxFi').value='';if(!a)return;if(!TB.tipos.test(a.type)){di('Ese archivo no me sirve. Prueba con una imagen PNG, JPG o WEBP.');return}
 try{const r=await TB.lee(a);E.foto={...r,name:a.name};E.dis='';vestido()}catch(e){di('No pude abrir ese archivo. Prueba con otra imagen PNG o JPG.')}};
$('bxSi').onchange=e=>{E.solo=e.target.checked;pinta('p')};
T.onclick=()=>{const o=['pintura','dibujos','copihues'];E.dis=o[(o.indexOf(E.dis)+1)%3];E.foto=null;vestido()};
// Paso 3: entrega el diseño a la tienda, en grande, para seguir con talla, color y cotización.
const ct=$('bxCt');ct.onclick=async()=>{if(ct.disabled)return;ct.disabled=true;ct.classList.add('esp');
 try{const p=PRO[E.pro],s=E.solo&&E.foto;if(s)TB.pon(E.pro,E.foto.cv,E.foto.name,E.foto.orig,'Tu imagen ya está en '+p[5]);
  else{let c;try{c=await viste(true,TB.liviano?1.6:2518/W)}catch(e){c=await viste()}TB.pon(E.pro,c,nombres()?'Bitri de '+nombres():'Bitri',null,'Bitri ya está en '+p[5])}}
 catch(e){console.warn(e);di('No pude pasar tu diseño. Inténtalo otra vez.')}
 ct.disabled=false;ct.classList.remove('esp')};
// El regalo: su Bitri con su nombre, en 1080 x 1920 (historia y fondo de pantalla). Se arma en el teléfono; no se envía nada.
const FON={'':'#5b34dc','#5b34dc':'#e6deff','#2f6bff':'#ffd84d','#35c3e8':'#14123a','#2fbf5b':'#14123a','#ffc81f':'#5b34dc','#ff7a1a':'#14123a','#ea2f3c':'#ffdbe2','#ff5fae':'#5b34dc','#26262b':'#ffc81f',mitad:'#14123a',pintura:'#14123a',dibujos:'#ffd84d',copihues:'#ffe0dc',logo:'#e6deff'};
const UA=navigator.userAgent,IOS=/iPhone|iPad|iPod/.test(UA)||/Mac/.test(UA)&&navigator.maxTouchPoints>1,DENTRO=/Instagram|FBAN|FBAV|TikTok|musical_ly/i.test(UA);let reg=null,url='';
async function regalo(){const[c,k]=lz(1080,1920);
 if(E.dis==='plumon'||E.dis==='pareja'){const d=E.dis==='pareja',[f]=await Promise.all([car(R+(d?'r-pareja.webp':'r-plumon.webp')),letra(d?'ArchivoX':'Mano')]);k.drawImage(f,0,0,1080,1920);
  if(d){pon(k,E.nom,305,1348,140,58,'ArchivoX','#14123a');pon(k,E.nom2,775,1348,140,58,'ArchivoX','#14123a')}else pon(k,E.nom,512,1300,205,112,'Mano','#e0164a',-5);
  k.textAlign='center';k.fillStyle='#fff';k.font='500 30px Inter,system-ui,sans-serif';k.fillText('Crea el tuyo en borrerix.com',540,1846)}
 else await fondo(c,k);return archivo(c)}
async function fondo(c,k){const[B,b,t]=await Promise.all([viste(),car('logo-b.png'),car('logo-texto.png')]),f=E.foto?'#14123a':FON[E.dis||E.color]||'#14123a',tx=claro(f)?'#14123a':'#fff';
 k.fillStyle=f;k.fillRect(0,0,1080,1920);k.save();k.translate(520,1560);k.scale(1,.13);const g=k.createRadialGradient(0,0,0,0,0,340);g.addColorStop(0,'rgb(10 8 40/.42)');g.addColorStop(1,'rgb(10 8 40/0)');k.fillStyle=g;k.fillRect(-340,-340,680,680);k.restore();k.drawImage(B,112,410,856,1165);
 const wb=50*b.width/b.height,wt=27*t.width/t.height,[o,q]=lz(Math.ceil(wb+16+wt),50);q.drawImage(b,0,0,wb,50);q.drawImage(t,wb+16,12,wt,27);q.globalCompositeOperation='source-in';q.fillStyle=tx;q.fillRect(0,0,o.width,50);k.drawImage(o,540-o.width/2,1640);
 k.textAlign='center';k.fillStyle=tx;k.font='500 32px Inter,system-ui,sans-serif';k.fillText('Crea el tuyo en borrerix.com',540,1738)}
async function archivo(c){const n=nombres(),z=await new Promise((ok,no)=>c.toBlob(v=>v?ok(v):no(new Error('imagen')),'image/png'));return new File([z],'bitri'+(n?'-de-'+(n.normalize('NFD').replace(/[^\w ]/g,'').trim().replace(/ +/g,'-').toLowerCase()||'regalo'):'')+'.png',{type:'image/png'})}
const puede=()=>{try{return!DENTRO&&!window.claude&&navigator.canShare({files:[reg]})}catch(e){return false}},baja=()=>{const v=window.claude;if(v&&v.use)v.use('downloads').then(d=>d?d.save({filename:reg.name,data:reg}):Promise.reject()).catch(()=>dice('Aquí no se pudo descargar. Mantén presionada la imagen para guardarla.'));else{const a=document.createElement('a');a.href=url;a.download=reg.name;document.body.append(a);a.click();a.remove()}},dice=t=>{$('bxGm').textContent=t};
const AMANO=IOS?'Mantén presionada la imagen y elige "Guardar en Fotos".':'Mantén presionada la imagen para guardarla. Si no te deja, toca los tres puntos de arriba, abre esta página en tu navegador y créalo ahí.';
async function comparte(){try{await navigator.share({files:[reg]});dice('¡Listo! Tu Bitri ya es tuyo.')}catch(e){dice(IOS?'Toca el botón y elige "Guardar imagen".':'Tu Bitri sigue aquí. Puedes compartirlo cuando quieras.')}}
$('bxGu').onclick=async()=>{const b=$('bxGu');if(b.disabled)return;b.disabled=true;try{reg=await regalo();URL.revokeObjectURL(url);url=URL.createObjectURL(reg);$('bxGi').src=url;$('bxGt').textContent=E.dis==='pareja'&&nombres()?'¡Es de '+nombres()+'!':nombres()?'¡Es tuyo, '+nombres()+'!':'¡Es tuyo!';$('bxGf').hidden=Date.now()>Date.parse('2027-02-14T12:00:00-03:00');
  const s=$('bxGs');s.hidden=DENTRO;s.textContent=IOS&&puede()?'Guardar o compartir':puede()?'Compartir mi Bitri':'Descargar otra vez';$('bxDg').showModal();$('bxDg').scrollTop=0;
  if(DENTRO)dice(AMANO);else if(IOS&&puede()){dice('Elige "Guardar imagen" para dejarlo en tus fotos.');comparte()}else{baja();dice('Tu Bitri se descargó. Búscalo en tu galería o en Descargas.')}}catch(e){console.warn(e);di('No pude crear la imagen. Inténtalo otra vez.')}b.disabled=false};
$('bxGs').onclick=()=>puede()?comparte():baja();$('bxGc').onclick=()=>$('bxDg').close();
// Saludo en video: se descarga recién al abrirlo, y se detiene al cerrar.
const hv=$('bxHv'),hd=$('bxHd');$('bxHo').onclick=()=>{hd.showModal();hv.currentTime=0;hv.play().catch(()=>{})};$('bxHc').onclick=()=>{hv.pause();hd.close()};hd.addEventListener('close',()=>hv.pause());
// Entrada: cada idea viste a Bitri y pone el mismo diseño en los tres productos. Cambia sola una vuelta, hasta que alguien toca.
{const C=$('vtC'),cx=C.getContext('2d'),I=[['cordillera','Cordillera',R+'v-cordillera.webp'],['pintura','Pintura',R+'l-pintura.webp'],['copihues','Copihues',R+'l-copihues.webp']],Q={polera:[450,410,390],taza:[424,478,255],gorra:[450,372,190]},bs=[...$('vtP').children],ci=$('vtI');
let n=0,foto=null,pr='polera',h=0,u=0,vivo=!matchMedia('(prefers-reduced-motion:reduce)').matches;
const dis=()=>foto?foto.cv:car(R+'i-'+I[n][0]+'.webp'),sel=()=>{for(const b of bs)pre(b,b.dataset.v===pr);[...ci.children].forEach((b,i)=>pre(b,foto?i===I.length:i===n));$('vtQ').textContent='Quiero '+PRO[pr][6]};
async function va(anima=true){const t=++u;sel();try{const[B,d,...g]=await Promise.all([foto?viste(false,1,{color:'',dis:'',foto,nom:''}):car(I[n][2]),dis(),...bs.map(b=>car(PRO[b.dataset.v][1]))]);if(t!==u)return;
  if(vivo||anima)florece(C,B);else{cx.clearRect(0,0,W,H);const e=Math.min(W/B.width,H/B.height);cx.drawImage(B,(W-B.width*e)/2,H-B.height*e,B.width*e,B.height*e)}
  bs.forEach((b,i)=>{const c=b.firstChild,k=c.getContext('2d'),q=Q[b.dataset.v],e=Math.min(q[2]/d.height,q[2]/d.width),w=d.width*e,a=d.height*e,taza=b.dataset.v==='taza',z=taza?[170,130,620]:b.dataset.v==='gorra'?[110,130,680]:[60,50,790],s=c.width/z[2];k.setTransform(s,0,0,s,-z[0]*s,-z[1]*s);k.clearRect(0,0,900,900);k.drawImage(g[i],0,0,900,900);k.globalCompositeOperation='multiply';k.drawImage(d,q[0]-w/2,q[1]-a/2,w,a);k.globalCompositeOperation='source-over';c.classList.remove('s');void c.offsetWidth;c.classList.add('s')})}catch(e){console.warn(e)}}
const alto=()=>{clearTimeout(h);h=-1},idea=i=>{foto=null;n=i%I.length;va()};
I.forEach((v,i)=>{const b=boton('',()=>{alto();idea(i)}),m=new Image;m.src=R+'i-'+v[0]+'.webp';m.alt='';b.append(m);b.setAttribute('aria-label',v[1]);ci.append(b)});
const fi=document.createElement('input');fi.type='file';fi.accept='image/png,image/jpeg,image/webp';const mi=boton('Mi foto',()=>{alto();fi.click()});mi.className='mi';ci.append(mi);
fi.onchange=async()=>{const a=fi.files[0];fi.value='';if(!a)return;try{if(!TB.tipos.test(a.type))throw 0;foto={...await TB.lee(a),name:a.name};va()}catch(e){$('vtG').textContent='Prueba con otra imagen'}};
C.onclick=()=>{alto();C.classList.remove('s');void C.offsetWidth;C.classList.add('s');idea(foto?0:n+1)};C.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();C.onclick()}};C.addEventListener('animationend',()=>C.classList.remove('s'));
bs.forEach(b=>b.onclick=()=>{alto();pr=b.dataset.v;sel()});
$('vtQ').onclick=async()=>{alto();try{const d=await dis(),[c,k]=lz(d.width,d.height);k.drawImage(d,0,0);TB.pon(pr,c,foto?foto.name:I[n][1],foto&&foto.orig,'Tu diseño ya está en '+PRO[pr][5])}catch(e){console.warn(e)}};
car(R+'l-blanco.webp').then(b=>{cx.drawImage(b,0,0,W,H);va(false)},()=>va(false));
if(vivo){let v=0;const g=()=>{if(h<0)return;if(document.hidden||scrollY>innerHeight*.6){h=setTimeout(g,1500);return}if(++v>I.length)return;idea(n+1);h=setTimeout(g,2800)};h=setTimeout(g,3000)}}
marca();pinta('');document.fonts&&document.fonts.ready.then(()=>E.nom&&pinta(''))}
