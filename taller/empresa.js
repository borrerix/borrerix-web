/* Taller ERP: pestaña "Desarrollo de empresa".
   Guarda en la base, para que no se pierdan en el chat, las preguntas, acuerdos, pendientes, fondos y documentos de Borrerix.
   Colecciones: 'empresa' (cada anotación) y 'empresa_msj' (cada respuesta, en su propio registro para que dos personas no se pisen).
   Aquí no va ningún dato del negocio: el código es público y los datos viven solo en la base protegida. */
// El Taller le entrega sus propias funciones; aquí no se crea ninguna conexión nueva.
window.BXEmpresa = ({ S, $, esc, opts, byId, uid, hoy, toast, lkUrl, openM, saveLocal, render, base }) => {
const EMT = {
  pregunta: { l: 'Preguntas', u: 'Pregunta', ab: 'Por responder', li: 'Respondida' },
  acuerdo: { l: 'Acuerdos', u: 'Acuerdo' },
  pendiente: { l: 'Pendientes', u: 'Pendiente', ab: 'Por hacer', li: 'Hecho' },
  fondo: { l: 'Fondos', u: 'Fondo', ab: 'En revisión', li: 'Cerrado' },
  nota: { l: 'Documentos y notas', u: 'Nota' }
};
const EMTEMAS = ['Taller y producción', 'Lanzamientos', 'Borrix', 'Marca e Instagram', 'Clientes', 'Financiamiento', 'Local', 'Fiesta', 'Otro'];
const EMFON = ['Por revisar', 'Preparando postulación', 'Postulado', 'Adjudicado', 'No calza'];
const EMLS = 'taller-empresa-v1';
const EM = { f: 'pregunta', q: '', tema: '', quien: '', borr: {}, ab: {}, form: null, pega: false, imp: null, ocup: false };
try { const g = JSON.parse(localStorage.getItem(EMLS) || '{}'); EM.quien = String(g.quien || ''); EM.borr = g.borr || {}; EM.form = g.form || null; } catch (e) { /* sin memoria del navegador */ }
// El nombre y lo que se está escribiendo quedan en este equipo hasta que se guarde en la base.
const emRec = () => { try { localStorage.setItem(EMLS, JSON.stringify({ quien: EM.quien, borr: EM.borr, form: EM.form })); } catch (e) { /* sigue */ } };
const emAb = x => !!(EMT[x.tipo] || {}).ab && x.estado !== 'listo';
const emPorResponder = () => S.empresa.filter(x => x.tipo === 'pregunta' && emAb(x)).length;
const emMsj = id => S.empresa_msj.filter(m => m.de === id).sort((a, b) => String(a.fecha).localeCompare(String(b.fecha)));
const emDia = s => { const d = new Date(/^\d{4}-\d\d-\d\d$/.test(s || '') ? s + 'T12:00' : s); return isNaN(d) ? '' : d.toLocaleDateString('es-CL', { day: 'numeric', month: 'short', year: 'numeric' }); };
const emTxt = s => esc(s).replace(/\n/g, '<br>');
// En el sitio publicado solo se guarda con la base conectada: así nadie cree que quedó guardado cuando no.
const emListo = () => !!base() || !window.SB_LOGIN;

// Primero lo marcado "va primero", después lo que tiene plazo más cercano.
const emOrden = (a, b) => (b.top ? 1 : 0) - (a.top ? 1 : 0) || (a.cierre || '9').localeCompare(b.cierre || '9') || String(b.fecha).localeCompare(String(a.fecha)) || String(a.id).localeCompare(String(b.id));
function emHacer() {
  const L = S.empresa.filter(x => x.tipo === 'pendiente' && emAb(x)).sort(emOrden); if (!L.length) return '';
  return `<section class="em-hz" aria-label="Por hacer"><h3>Por hacer: ${L.length}</h3><ul>${L.map(x => `<li><div><button class="em-ti" data-em="ve" data-id="${esc(x.id)}">${esc(x.titulo)}</button>${x.top || x.cierre ? `<span>${[x.top && 'Va primero', x.cierre && (x.cierre < hoy() ? 'Venció el ' : 'Hasta el ') + emDia(x.cierre)].filter(Boolean).map(esc).join(' · ')}</span>` : ''}</div><button class="sm" data-em="est" data-id="${esc(x.id)}" aria-label="Marcar hecho: ${esc(x.titulo)}">Listo</button></li>`).join('')}</ul></section>`;
}
function emVistas() {
  const q = EM.q.trim().toLowerCase();
  return S.empresa.filter(x => (EM.f === 'todo' || x.tipo === EM.f) && (!EM.tema || x.tema === EM.tema) &&
    (!q || [x.titulo, x.detalle, x.requisitos, x.tema, ...emMsj(x.id).map(m => m.texto)].join(' ').toLowerCase().includes(q)))
    .sort((a, b) => emAb(b) - emAb(a) || emOrden(a, b));
}
function emCard(x) {
  const t = EMT[x.tipo] || EMT.nota, id = esc(x.id), ms = emMsj(x.id), ab = emAb(x), u = lkUrl(x.link);
  const caja = EM.ab[x.id] || (x.tipo === 'pregunta' && ab) || EM.borr[x.id];
  return `<article id="emc-${id}" class="em-c${ab ? ' ab' : ''}"><div class="em-h"><h3>${esc(x.titulo)}</h3>${t.ab ? `<span class="tag ${ab ? 'em-p' : 'em-ok'}">${x.tipo === 'fondo' ? esc(x.fase || EMFON[0]) : ab ? t.ab : t.li}</span>` : ''}</div>
  <p class="mut em-m">${[t.u, x.tema, x.quien, emDia(x.fecha), x.monto && 'Monto: ' + x.monto, x.tipo === 'pendiente' && x.top && 'Va primero', x.tipo === 'pendiente' && x.cierre && 'Hasta el ' + emDia(x.cierre), x.tipo === 'fondo' && x.cierre && 'Cierra el ' + emDia(x.cierre) + (x.fechaOk ? ' (confirmada)' : ' (sin confirmar)'), x.tipo === 'fondo' && !x.cierre && 'Sin fecha de cierre'].filter(Boolean).map(esc).join(' · ')}</p>
  ${x.detalle ? `<p class="em-d">${emTxt(x.detalle)}</p>` : ''}${u ? `<a class="mlink em-l" href="${esc(u)}" target="_blank" rel="noopener">${x.tipo === 'fondo' ? 'Ver las bases' : 'Abrir documento'}</a>` : ''}
  ${x.requisitos ? `<p class="em-d"><b>Requisitos</b><br>${emTxt(x.requisitos)}</p>` : ''}
  ${ms.length ? `<ul class="em-r">${ms.map(m => `<li><b>${esc(m.quien)}</b> <span class="mut">${esc(emDia(m.fecha))}</span><br>${emTxt(m.texto)}</li>`).join('')}</ul>` : ''}
  ${caja ? `<textarea id="emr-${id}" data-emr="${id}" rows="2" aria-label="Escribir en: ${esc(x.titulo)}" placeholder="${x.tipo === 'pregunta' && ab ? 'Escribe la respuesta' : 'Escribe un comentario'}">${esc(EM.borr[x.id] || '')}</textarea>` : ''}
  <div class="em-b">${caja ? `${x.tipo === 'pregunta' && ab ? `<button class="sm pri" data-em="resp" data-id="${id}">Guardar respuesta</button>` : ''}<button class="sm" data-em="com" data-id="${id}">${x.tipo === 'pregunta' && ab ? 'Solo comentar' : 'Guardar comentario'}</button>` : `<button class="sm" data-em="abre" data-id="${id}">Comentar</button>`}
  ${t.ab && x.tipo !== 'fondo' && !(x.tipo === 'pregunta' && ab) ? `<button class="sm" data-em="est" data-id="${id}">${ab ? 'Marcar hecho' : 'Volver a abrir'}</button>` : ''}
  <button class="sm em-e" data-em="edita" data-id="${id}">Editar</button></div></article>`;
}
function emForm() {
  const o = EM.form, sel = (k, l, h) => `<label>${l}<select id="emf-${k}" data-emf="${k}">${h}</select></label>`;
  return `<section class="box em-f"><h3>${o.id ? 'Editar anotación' : 'Anotar algo nuevo'}</h3><div class="fg">
  ${sel('tipo', '¿Qué es?', opts(Object.entries(EMT).map(([v, t]) => ({ v, l: t.u })), o.tipo))}${sel('tema', 'Tema', opts([...new Set([...EMTEMAS, o.tema].filter(Boolean))], o.tema))}
  <label class="full">${o.tipo === 'pregunta' ? 'Pregunta' : 'Título'}<input id="emf-titulo" data-emf="titulo" value="${esc(o.titulo)}"></label>
  <label class="full">Detalle<textarea id="emf-detalle" data-emf="detalle" rows="3">${esc(o.detalle)}</textarea></label>
  ${o.tipo === 'fondo' ? `<label>Monto<input id="emf-monto" data-emf="monto" value="${esc(o.monto)}"></label><label>Fecha de cierre<input type="date" id="emf-cierre" data-emf="cierre" value="${esc(o.cierre)}"></label>${sel('fechaOk', '¿Fecha confirmada?', opts([{ v: '', l: 'Todavía no' }, { v: '1', l: 'Sí, en las bases oficiales' }], o.fechaOk))}${sel('fase', 'Estado', opts(EMFON, o.fase || EMFON[0]))}<label class="full">Requisitos<textarea id="emf-requisitos" data-emf="requisitos" rows="3">${esc(o.requisitos)}</textarea></label>` : ''}
  ${o.tipo === 'pendiente' ? `<label>¿Para cuándo? (opcional)<input type="date" id="emf-cierre" data-emf="cierre" value="${esc(o.cierre)}"></label>${sel('top', '¿Va primero?', opts([{ v: '', l: 'No' }, { v: '1', l: 'Sí' }], o.top))}` : ''}
  <label class="full">Link (opcional)<input id="emf-link" data-emf="link" inputmode="url" value="${esc(o.link)}" placeholder="https://…"></label></div>
  <div class="acts"><button class="pri" data-em="guarda">Guardar</button><button data-em="cancela">Cancelar</button>${o.id ? '<button data-em="borra" style="color:var(--bad);margin-left:auto">Borrar</button>' : ''}</div></section>`;
}
function emImp() {
  const d = EM.imp, n = d.empresa.filter(x => !byId('empresa', x.id)), m = d.empresa_msj.filter(x => !byId('empresa_msj', x.id)), tot = n.length + m.length;
  return `<section class="box em-f" role="status"><h3>${tot ? `Claude trae ${tot} ${tot === 1 ? 'anotación nueva' : 'anotaciones nuevas'}` : 'Todo esto ya está guardado'}</h3>
  ${tot ? `<p class="mut">Revisa y toca Guardar. Lo que ya está en el Taller no se cambia ni se borra.</p><ul class="em-i">${n.map(x => `<li><b>${EMT[x.tipo].u}:</b> ${esc(x.titulo)}</li>`).join('')}${m.map(x => `<li><b>${esc(x.quien)}:</b> ${esc(x.texto.slice(0, 120))}</li>`).join('')}</ul>` : ''}
  <div class="acts">${tot ? `<button class="pri" data-em="impOk">Guardar en el Taller</button>` : ''}<button data-em="impNo">${tot ? 'Descartar' : 'Cerrar'}</button></div></section>`;
}
function vEmpresa() {
  const L = emVistas(), n = k => S.empresa.filter(x => (k === 'todo' || x.tipo === k)).length;
  return `<div class="bar"><h2>Desarrollo de empresa</h2><button data-em="copia">Copiar para Claude</button><button data-em="pega" aria-expanded="${EM.pega}">Traer de Claude</button><button class="pri" data-em="nuevo">+ Anotar</button></div>
  ${EM.imp ? emImp() : emHacer()}
  ${EM.pega ? `<section class="box em-f"><h3>Traer de Claude</h3><label>Pega aquí el texto que te dio Claude<textarea id="em-pega" rows="4">${esc(EM.borr.pega || '')}</textarea></label><div class="acts"><button class="pri" data-em="pegaOk">Revisar</button><button data-em="pega">Cancelar</button></div></section>` : ''}
  ${EM.form ? emForm() : ''}
  <div class="em-t" role="group" aria-label="Qué mostrar">${[...Object.entries(EMT).map(([k, t]) => [k, t.l]), ['todo', 'Todo']].map(([k, l]) => `<button class="sm" data-em="f" data-k="${k}" aria-pressed="${EM.f === k}">${l} ${n(k)}</button>`).join('')}</div>
  <div class="em-s"><label>Buscar<input id="em-q" value="${esc(EM.q)}" placeholder="Palabra o frase"></label><label>Tema<select id="em-tema">${opts([...new Set([...EMTEMAS, ...S.empresa.map(x => x.tema)].filter(Boolean))], EM.tema, 'Todos')}</select></label><label>¿Quién escribe?<input id="em-quien" value="${esc(EM.quien)}" placeholder="Tu nombre" autocomplete="given-name"></label></div>
  <div class="em-g">${L.map(emCard).join('') || `<div class="empty">${S.empresa.length ? 'No hay nada con ese filtro.' : 'Todavía no hay anotaciones. Toca “+ Anotar” para dejar la primera.'}</div>`}</div>`;
}

/* ---------- guardar: primero la base; lo escrito se borra de la caja solo cuando quedó guardado ---------- */
async function emSet(col, o) {
  if (!emListo()) throw new Error('sin base');
  if (base()) await base().collection(col).doc(o.id).set(JSON.parse(JSON.stringify(o)));
  const a = S[col], i = a.findIndex(x => x.id === o.id); i >= 0 ? a[i] = o : a.push(o);
  if (!base()) saveLocal();
}
async function emDel(col, id) { if (base()) await base().collection(col).doc(id).delete(); S[col] = S[col].filter(x => x.id !== id); if (!base()) saveLocal(); }
const emNombre = () => { if (EM.quien.trim()) return true; toast('Escribe tu nombre en “¿Quién escribe?”'); $('#em-quien')?.focus(); return false; };
async function emResponder(id, cierra) {
  const x = byId('empresa', id), texto = String(EM.borr[id] || '').trim(); if (!x) return;
  if (!texto) { toast('Escribe algo antes de guardar'); document.getElementById('emr-' + id)?.focus(); return; }
  if (!emNombre()) return;
  await emSet('empresa_msj', { id: uid(), de: id, quien: EM.quien.trim(), texto, fecha: new Date().toISOString() });
  if (EM.borr[id] !== undefined && String(EM.borr[id]).trim() === texto) delete EM.borr[id];
  delete EM.ab[id]; emRec();
  if (cierra) await emSet('empresa', { ...x, estado: 'listo' });
  render(); toast(cierra ? 'Respuesta guardada' : 'Comentario guardado');
}

/* ---------- ida y vuelta con Claude: el texto se copia aquí y se pega allá, y al revés ---------- */
function emTexto() {
  return `Taller Borrerix, Desarrollo de empresa (${hoy()})\n\n` + emVistas().map(x => { const t = EMT[x.tipo] || EMT.nota; return `[${x.id}] ${t.u}${t.ab ? ' (' + (emAb(x) ? t.ab : t.li) + ')' : ''}: ${x.titulo}` + (x.detalle ? `\n${x.detalle}` : '') + (x.monto ? `\nMonto: ${x.monto}` : '') + (x.cierre ? (x.tipo === 'fondo' ? `\nCierra: ${x.cierre}${x.fechaOk ? ' (confirmada)' : ' (sin confirmar)'}` : `\nPara: ${x.cierre}`) : '') + (x.fase ? `\nEstado: ${x.fase}` : '') + (x.requisitos ? `\nRequisitos: ${x.requisitos}` : '') + (x.link ? `\n${x.link}` : '') + emMsj(x.id).map(m => `\n- ${m.quien}, ${String(m.fecha).slice(0, 10)}: ${m.texto}`).join(''); }).join('\n\n');
}
// Solo pasan campos conocidos, como texto y con largo máximo.
function emLee(txt) {
  const a = txt.indexOf('{'), b = txt.lastIndexOf('}'); if (a < 0 || b < a) throw new Error('sin datos');
  const d = JSON.parse(txt.slice(a, b + 1)), s = (v, n) => String(v ?? '').slice(0, n), idOk = v => /^[\w-]{3,60}$/.test(v || ''), li = v => (Array.isArray(v) ? v : []).slice(0, 300), dia = v => /^\d{4}-\d\d-\d\d(T[\d:.]+Z)?$/.test(v || '') ? v : hoy();
  const o = {
    empresa: li(d.empresa).filter(x => x && idOk(x.id) && EMT[x.tipo] && x.titulo).map(x => ({ id: x.id, tipo: x.tipo, titulo: s(x.titulo, 300), detalle: s(x.detalle, 5000), tema: s(x.tema, 60) || 'Otro', quien: s(x.quien, 40) || 'Claude', fecha: dia(x.fecha), estado: x.estado === 'listo' ? 'listo' : 'abierto', link: lkUrl(x.link), monto: s(x.monto, 60), cierre: /^\d{4}-\d\d-\d\d$/.test(x.cierre || '') ? x.cierre : '', fechaOk: x.fechaOk ? '1' : '', top: x.top ? '1' : '', fase: EMFON.includes(x.fase) ? x.fase : '', requisitos: s(x.requisitos, 5000) })),
    empresa_msj: li(d.empresa_msj).filter(x => x && idOk(x.id) && idOk(x.de) && x.texto).map(x => ({ id: x.id, de: x.de, quien: s(x.quien, 40) || 'Claude', texto: s(x.texto, 5000), fecha: dia(x.fecha) }))
  };
  if (!o.empresa.length && !o.empresa_msj.length) throw new Error('sin datos');
  return o;
}
// Link que manda Claude: /taller/#empresa=DATOS. La parte después de # no sale del navegador; no se guarda nada sin tocar "Guardar".
function emHash() {
  const m = /^#empresa=([\w-]+)$/.exec(location.hash); if (!m) return;
  try { EM.imp = emLee(new TextDecoder().decode(Uint8Array.from(atob(m[1].replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)))); } catch (e) { setTimeout(() => toast('Ese link de Claude llegó incompleto'), 0); }
  history.replaceState(null, '', '#empresa');
}

const EMACT = {
  f(b) { EM.f = b.dataset.k; render(); },
  nuevo() { if (!EM.form || EM.form.id) EM.form = { tipo: EMT[EM.f] ? EM.f : 'nota', tema: EM.tema || 'Otro', titulo: '', detalle: '', link: '', monto: '', cierre: '', fechaOk: '', fase: '', requisitos: '', top: '' }; emRec(); render(); $('#emf-titulo')?.focus(); },
  edita(b) { const x = byId('empresa', b.dataset.id); if (!x) return; EM.form = { ...x }; emRec(); render(); $('.em-f')?.scrollIntoView({ block: 'center' }); $('#emf-titulo')?.focus(); },
  cancela() { EM.form = null; emRec(); render(); },
  async guarda() {
    const o = EM.form; if (!String(o.titulo || '').trim()) { toast('Escribe la pregunta o el título'); $('#emf-titulo').focus(); return; }
    if (String(o.link || '').trim() && !lkUrl(o.link)) { toast('Revisa el link: debe ser como https://…'); return; }
    if (!o.id && !emNombre()) return;
    const act = o.id ? byId('empresa', o.id) : null;
    const x = { estado: 'abierto', quien: EM.quien.trim(), fecha: hoy(), ...(act || {}), id: o.id || uid(), tipo: o.tipo, tema: o.tema, titulo: o.titulo.trim(), detalle: String(o.detalle || '').trim(), link: lkUrl(o.link), monto: o.monto || '', cierre: o.cierre || '', fechaOk: o.fechaOk || '', fase: o.fase || '', top: o.top || '', requisitos: String(o.requisitos || '').trim() };
    if (x.tipo === 'fondo') x.estado = ['Adjudicado', 'No calza'].includes(x.fase) ? 'listo' : 'abierto';
    await emSet('empresa', x); EM.form = null; if (EM.f !== 'todo') EM.f = x.tipo; emRec(); render(); toast('Guardado');
  },
  async borra(b) {
    if (!b.dataset.ok) { b.dataset.ok = 1; b.textContent = '¿Seguro? Toca otra vez'; return; }
    const id = EM.form.id; for (const m of emMsj(id)) await emDel('empresa_msj', m.id); await emDel('empresa', id); EM.form = null; emRec(); render(); toast('Borrado');
  },
  abre(b) { EM.ab[b.dataset.id] = 1; render(); document.getElementById('emr-' + b.dataset.id)?.focus(); },
  ve(b) { EM.f = 'pendiente'; EM.q = EM.tema = ''; render(); document.getElementById('emc-' + b.dataset.id)?.scrollIntoView({ block: 'center' }); },
  resp: b => emResponder(b.dataset.id, true),
  com: b => emResponder(b.dataset.id, false),
  async est(b) { const x = byId('empresa', b.dataset.id); if (!x) return; await emSet('empresa', { ...x, estado: emAb(x) ? 'listo' : 'abierto' }); render(); toast(emAb(x) ? 'Marcado como hecho. Queda en Pendientes' : 'Abierto de nuevo'); },
  async copia() { const t = emTexto(); try { await navigator.clipboard.writeText(t); toast(`Copiado (${emVistas().length}): pégalo en el chat con Claude`); } catch (e) { openM('Texto para Claude', `<textarea rows="14" readonly>${esc(t)}</textarea>`); $('#mb textarea').select(); toast('Selecciona y copia el texto'); } },
  pega() { EM.pega = !EM.pega; render(); $('#em-pega')?.focus(); },
  pegaOk() { try { EM.imp = emLee(EM.borr.pega || ''); EM.pega = false; delete EM.borr.pega; emRec(); render(); scrollTo(0, 0); } catch (e) { toast('No reconozco ese texto. Cópialo completo, desde la primera llave { hasta la última }'); } },
  async impOk() {
    const d = EM.imp; let n = 0;
    for (const c of ['empresa', 'empresa_msj']) for (const x of d[c]) if (!byId(c, x.id)) { await emSet(c, x); n++; }
    EM.imp = null; EM.f = 'pregunta'; render(); toast(n + ' anotaciones guardadas');
  },
  impNo() { EM.imp = null; render(); }
};
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-em]'); if (!b || EM.ocup) return;
  EM.ocup = true; b.setAttribute('aria-busy', 'true');
  try { await EMACT[b.dataset.em](b); } catch (err) { console.error(err); toast('No se pudo guardar. Lo que escribiste sigue aquí: prueba otra vez'); }
  finally { EM.ocup = false; b.removeAttribute('aria-busy'); }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.emr) { EM.borr[t.dataset.emr] = t.value; emRec(); }
  else if (t.dataset.emf && EM.form) { EM.form[t.dataset.emf] = t.value; emRec(); if (t.dataset.emf === 'tipo') render(); }
  else if (t.id === 'em-quien') { EM.quien = t.value; emRec(); }
  else if (t.id === 'em-pega') { EM.borr.pega = t.value; }
  else if (t.id === 'em-q') { EM.q = t.value; render(); }
  else if (t.id === 'em-tema') { EM.tema = t.value; render(); }
});
document.head.append(Object.assign(document.createElement('style'), { textContent: `
.em-hz{background:#5b34dc;color:#fff;border-radius:14px;padding:16px 18px 8px;margin-bottom:18px}.em-hz h3{font-size:20px}.em-hz ul{list-style:none;margin:8px 0 0;padding:0}
.em-hz li{display:flex;gap:12px;align-items:center;justify-content:space-between;border-top:1px solid rgb(255 255 255/.28);padding:8px 0}.em-hz span{display:block;font-size:14px;color:#e6defc}
.em-hz .em-ti{background:none;border:0;border-radius:4px;min-height:32px;padding:0;color:#fff;font-weight:600;text-align:left;line-height:1.3}.em-hz .em-ti:hover{text-decoration:underline}.em-hz .em-ti:focus-visible,.em-hz .sm:focus-visible{outline-color:#fff}
.em-hz .sm{flex:none;min-height:44px;padding:0 16px;background:#fff;border-color:#fff;color:#3d1fb0}
.em-t{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}.em-t button{min-height:44px;padding:0 14px}.em-t [aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:var(--bg)}
.em-s{display:grid;grid-template-columns:2fr 1fr 1fr;gap:12px;margin-bottom:18px}@media(max-width:600px){.em-s{grid-template-columns:1fr 1fr}.em-s label:first-child{grid-column:1/-1}}
.em-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,420px),1fr));gap:12px;align-items:start}.em-g .empty{grid-column:1/-1}
.em-c{border:1px solid var(--line);border-radius:14px;padding:16px}.em-c.ab{background:var(--card)}
.em-h{display:flex;gap:10px;justify-content:space-between;align-items:start}.em-h h3{font-size:18px;line-height:1.25;overflow-wrap:anywhere}.em-h .tag{flex:none}
.tag.em-p{background:color-mix(in srgb,var(--yel) 25%,transparent)}.tag.em-ok{background:color-mix(in srgb,var(--ok) 18%,transparent)}
.em-m{font-size:14px;margin:6px 0 0}.em-d{margin:10px 0 0;overflow-wrap:anywhere}.em-l{display:inline-flex;align-items:center;min-height:44px}
.em-r{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:8px}.em-r li{background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:8px 12px;overflow-wrap:anywhere}
.em-c textarea{margin-top:12px}.em-b{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.em-b button{min-height:44px;padding:0 14px}.em-e{margin-left:auto}
.em-f{margin-bottom:18px}.em-i{max-height:260px;overflow:auto;padding-left:20px}` }));
return { vEmpresa, emPorResponder, emHash };
};
