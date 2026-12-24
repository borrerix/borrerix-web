// Une la fiesta con la base de Borrerix. Solo se carga en borrerix.com.
window.BXNube=(()=>{const C=window.BORRERIX||{},hay=!!(C.supabaseUrl&&C.supabaseKey&&window.supabase);let sb=null;
const cli=o=>sb||(sb=supabase.createClient(C.supabaseUrl,C.supabaseKey,o));
const ok=async p=>{const{data,error}=await p;if(error)throw/PGRST20[25]|42P01/.test(error.code||'')?{aviso:'Falta activar la recepción por QR en Supabase.'}:error;return data};
const entro=async()=>{const{data:{session}}=await sb.auth.getSession();const n=session&&(await sb.auth.mfa.getAuthenticatorAssuranceLevel()).data;if(!session||!n||n.currentLevel!=='aal2')throw{aviso:'Entra al Taller con tu cuenta para ver lo recibido.'}};
const pasa=e=>({id:e.id,ts:Date.parse(e.creado),para:e.para,envia:e.envia,texto:e.texto,talla:e.talla,colorN:e.color_n,color:e.color,ver:e.ver,estado:e.estado,num:e.num,archivo:e.archivo});
return{
 async taller(){if(!hay)return null;cli();return{
  async publica(cfg,nombre){await entro();await ok(sb.from('fiesta_eventos').upsert({codigo:cfg.cod,nombre:nombre.slice(0,60),activa:!!cfg.qr,cfg:{colores:cfg.colores,tallas:cfg.usa.map(g=>[g,cfg[g].map(t=>t[0])])},vence:new Date(Date.now()+3*864e5).toISOString()}))},
  async lista(cod){await entro();return(await ok(sb.from('fiesta_envios').select('*').eq('codigo',cod).order('creado',{ascending:false}).limit(400))).map(pasa)},
  async imagen(e){return ok(sb.storage.from('fiesta').download(e.archivo))},
  async cambia(e,d){await entro();await ok(sb.from('fiesta_envios').update(d).eq('id',e.id))},
  // Pantalla del operador: su clave y las poleras que ve.
  async opAbre(cod,clave,notas){await entro();await ok(sb.from('fiesta_operador').upsert({codigo:cod,clave,notas}))},
  async opCierra(cod){await entro();await ok(sb.from('fiesta_operador').delete().eq('codigo',cod));await ok(sb.from('fiesta_plancha').delete().eq('codigo',cod))},
  async opLista(cod){await entro();return ok(sb.from('fiesta_plancha').select('id,estado,marca').eq('codigo',cod))},
  async opPone(cod,o){await ok(sb.from('fiesta_plancha').upsert({codigo:cod,...o}))},
  async opEstado(cod,id,estado){await ok(sb.from('fiesta_plancha').update({estado}).eq('codigo',cod).eq('id',id))},
  async opQuita(cod,id){await ok(sb.from('fiesta_plancha').delete().eq('codigo',cod).eq('id',id))},
  async termina(cod){await entro();for(let i=0;i<10;i++){const l=await ok(sb.storage.from('fiesta').list(cod,{limit:100}));if(!l.length)break;await ok(sb.storage.from('fiesta').remove(l.map(f=>cod+'/'+f.name)))}await ok(sb.from('fiesta_eventos').delete().eq('codigo',cod))}}},
 async operador(k){if(!hay)return null;cli({auth:{persistSession:false,autoRefreshToken:false}});return{ver:()=>ok(sb.rpc('plancha_ver',{k})),imagen:id=>ok(sb.rpc('plancha_imagen',{k,pid:id})),marca:(id,e)=>ok(sb.rpc('plancha_marca',{k,pid:id,e}))}},
 async invitado(cod){if(!hay)throw 0;cli({auth:{persistSession:false,autoRefreshToken:false}});const i=await ok(sb.rpc('fiesta_info',{c:cod}));if(!i)return null;return{nombre:i.nombre,cfg:i.cfg,
  async envia(d,img){const a=cod+'/'+crypto.randomUUID()+'.'+({'image/png':'png','image/webp':'webp'}[img.type]||'jpg');await ok(sb.storage.from('fiesta').upload(a,img,{contentType:img.type}));try{await ok(sb.rpc('fiesta_enviar',{p:{...d,codigo:cod,archivo:a,permiso:true}}))}catch(e){throw/cerrada|llena/.test(e.message||'')?{aviso:'La fiesta ya no está recibiendo diseños.'}:e}}}}}})();
