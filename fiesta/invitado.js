// Formulario para invitados. Lo usan el prototipo y la página del QR en borrerix.com.
window.Invitado=(raiz,op)=>{const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
raiz.innerHTML=`<form class="inv pasos" novalidate><div><p class="iev"></p><h1>Envía tu diseño</h1></div>
<div class="mues" aria-hidden="true"><div class="mt"></div><img class="mf" alt=""><img class="md" alt="" hidden></div>
<label class="sube"><input type="file" name="img" accept="image/jpeg,image/png,image/webp"><b>Elegir foto o dibujo</b><small>JPG, PNG o WEBP. Mejor el original que una captura.</small></label>
<label class="cam">Nombre para la polera<input name="para" maxlength="24" autocomplete="off"></label>
<label class="cam">¿Quién la envía? (persona adulta)<input name="envia" maxlength="40" autocomplete="name"></label>
<label class="cam">Texto en la polera (opcional)<input name="texto" maxlength="18" autocomplete="off"></label>
<label class="cam">Talla<select name="talla"></select></label>
<div><div class="colores" role="group" aria-label="Color de la polera"></div><small class="cn"></small></div>
<label class="chk"><input type="checkbox" name="permiso"> Tengo permiso de la persona adulta responsable para usar esta imagen</label>
<label class="chk"><input type="checkbox" name="ver"> Se puede mostrar en la pantalla de la fiesta</label>
<small>El equipo de la fiesta verá la imagen y los nombres, solo para hacer la polera. <a href="/privacidad/" target="_blank">Política de privacidad</a></small>
<p class="err" role="alert"></p><button class="pri">Enviar</button></form><div class="inv gracias" hidden tabindex="-1"></div>`;
const f=raiz.querySelector('form'),q=s=>raiz.querySelector(s);let blob=null,dim=null,col=op.colores[0],u='';
q('.iev').textContent=op.evento;q('.mf').src=op.foto;q('.mt').style.maskImage=q('.mt').style.webkitMaskImage=`url("${op.foto}")`;
for(const[g,l]of op.tallas){const o=el('optgroup');o.label=g;for(const t of l){const k=el('option','',t);k.value=t;o.append(k)}f.talla.append(o)}
const pinta=()=>{q('.mt').style.background=col[1];q('.cn').textContent=col[0];q('.colores').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',op.colores[i]===col))};
for(const c of op.colores){const b=el('button');b.type='button';b.style.background=c[1];b.setAttribute('aria-label',c[0]);b.onclick=()=>{col=c;pinta()};q('.colores').append(b)}pinta();
const err=t=>{q('.err').textContent=t};
f.img.onchange=async()=>{const a=f.img.files[0];if(!a)return;err('');try{const i=await createImageBitmap(a),k=Math.min(1,3600/Math.max(i.width,i.height)),c=el('canvas');c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,c.width,c.height);const png=a.type!=='image/jpeg';
 blob=await new Promise(o=>c.toBlob(o,png?'image/png':'image/jpeg',.92));if(blob.size>14e6)blob=await new Promise(o=>c.toBlob(o,'image/webp',.9));dim=[c.width,c.height];URL.revokeObjectURL(u);u=URL.createObjectURL(blob);q('.md').src=u;q('.md').hidden=false;q('.sube b').textContent='Cambiar la imagen';q('.sube small').textContent=Math.max(...dim)<1000?'Esta imagen es chica: puede verse borrosa. Si tienes el original, úsalo.':'Buen tamaño para estampar.'}catch(e){blob=null;err('No se pudo abrir esa imagen. Prueba con JPG o PNG.')}};
f.onsubmit=async e=>{e.preventDefault();const v=n=>f[n].value.trim();const m=!blob?'Elige una foto o un dibujo.':!v('para')?'Escribe el nombre para la polera.':!v('envia')?'Escribe quién la envía.':!f.permiso.checked?'Falta marcar el permiso para usar la imagen.':'';err(m);if(m)return;const b=q('.pri');b.disabled=true;b.textContent='Enviando…';
 try{await op.envia({para:v('para'),envia:v('envia'),texto:v('texto'),talla:f.talla.value,colorN:col[0],color:col[1],ver:f.ver.checked,w:dim[0],h:dim[1]},blob);const g=q('.gracias');g.innerHTML='';g.append(el('h1','','Recibido'),el('p','',`Ya tenemos el diseño para la polera de ${v('para')}. Acércate al equipo cuando quieras saber cómo va.`));const o=el('button','','Enviar otro');o.type='button';o.onclick=()=>Invitado(raiz,op);g.append(o);f.hidden=true;g.hidden=false;g.focus()}
 catch(x){err(x&&x.aviso||'No se pudo enviar. Revisa tu conexión y prueba otra vez.');b.disabled=false;b.textContent='Enviar'}}};
