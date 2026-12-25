/* Conector del Taller ERP con Supabase.
   Da al ERP la misma interfaz que usaba dentro de Claude (claude.use('db') y claude.use('assets')),
   pero guardando en Supabase, y pide iniciar sesión (con código del celular) antes de mostrar los datos. */
(() => {
  const C = window.BORRERIX || {};
  if (!C.supabaseUrl || !C.supabaseKey || !window.supabase) return;   // sin config: el ERP queda en modo local
  const sb = supabase.createClient(C.supabaseUrl, C.supabaseKey);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- inicio de sesión (correo + contraseña + código del celular) ---------- */
  function barra() {
    const w = document.createElement('div'); w.className = 'sb-bar';
    const r = document.createElement('button'); r.textContent = 'Descargar respaldo';
    r.onclick = () => respaldo(r);
    const b = document.createElement('button'); b.textContent = 'Cerrar sesión';
    b.onclick = async () => { await sb.auth.signOut(); location.reload(); };
    w.append(r, b); document.body.append(w);
  }
  // Pantalla a pantalla dentro de una misma tarjeta.
  let ov = null;
  function tarjeta(html) {
    if (!ov) {
      ov = document.createElement('div'); ov.className = 'sb-login';
      const go = () => document.body.append(ov);
      document.body ? go() : addEventListener('DOMContentLoaded', go);
    }
    ov.innerHTML = `<form><img src="logo-b.png" alt="" width="54">${html}<p class="sb-msg" role="alert"></p></form>`;
    const f = ov.querySelector('form'); setTimeout(() => { const i = f.querySelector('input'); i && i.focus(); }, 0);
    return f;
  }
  const esperar = (f, fn) => new Promise(res => {
    f.onsubmit = async e => {
      e.preventDefault();
      const msg = f.querySelector('.sb-msg'), btn = f.querySelector('button[type=submit]');
      btn.disabled = true; msg.textContent = 'Revisando…';
      try { const r = await fn(f); if (r !== undefined) return res(r); msg.textContent = ''; }
      catch (err) { msg.textContent = err.message || String(err); }
      btn.disabled = false;
    };
  });
  const CODIGO = `<label>Código de 6 dígitos<input name="c" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required></label>`;
  async function paso1() {
    const f = tarjeta(`<h2>Taller ERP</h2><p>Acceso solo para Borrerix.</p>
      <label>Correo<input type="email" name="e" autocomplete="username" required></label>
      <label>Contraseña<input type="password" name="p" autocomplete="current-password" required></label>
      <button type="submit">Entrar</button>`);
    return esperar(f, async f => {
      const { data, error } = await sb.auth.signInWithPassword({ email: f.e.value.trim(), password: f.p.value });
      if (error) throw new Error('Correo o contraseña incorrectos.');
      return data.session;
    });
  }
  async function paso2() {
    const { data: aal, error } = await sb.auth.mfa.getAuthenticatorAssuranceLevel();
    if (error) throw error;
    if (aal.currentLevel === 'aal2') return;
    const { data: fs } = await sb.auth.mfa.listFactors();
    const ok = (fs.totp || []).find(x => x.status === 'verified');
    if (ok) {                                     // ya configurado: pedir el código
      const f = tarjeta(`<h2>Código de verificación</h2><p>Abre la app de códigos (Google Authenticator u otra) y escribe el código de <b>Borrerix</b>.</p>${CODIGO}
        <button type="submit">Verificar</button><button type="button" class="sb-link">Usar otra cuenta</button>`);
      f.querySelector('.sb-link').onclick = async () => { await sb.auth.signOut(); location.reload(); };
      return esperar(f, async f => {
        const { error } = await sb.auth.mfa.challengeAndVerify({ factorId: ok.id, code: f.c.value.trim() });
        if (error) throw new Error('Código incorrecto o vencido. Prueba con el código que aparece ahora.');
        return true;
      });
    }
    // Primera vez: activar la verificación en dos pasos (obligatoria).
    for (const x of fs.all || []) if (x.status !== 'verified') await sb.auth.mfa.unenroll({ factorId: x.id });
    const { data: en, error: e2 } = await sb.auth.mfa.enroll({ factorType: 'totp', friendlyName: 'Borrerix taller', issuer: 'Borrerix' });
    if (e2) throw e2;
    const f = tarjeta(`<h2>Activa la verificación en dos pasos</h2>
      <p>Desde ahora, entrar al taller pide también un código del celular. Se hace una sola vez:</p>
      <ol class="sb-ol"><li>Instala <b>Google Authenticator</b> (o Microsoft Authenticator) en el celular.</li>
      <li>En la app toca <b>+</b> y escanea este código. Si son varios socios, escanéenlo ahora en cada celular.</li>
      <li>Escribe abajo el código de 6 dígitos que aparece.</li></ol>
      <img class="sb-qr" alt="Código QR para la app de códigos" src="${esc(en.totp.qr_code)}">
      <details><summary>¿No puedes escanear?</summary><p>Elige "Ingresar clave" y escribe: <code>${esc(en.totp.secret)}</code></p></details>
      ${CODIGO}<button type="submit">Activar</button>`);
    return esperar(f, async f => {
      const { error } = await sb.auth.mfa.challengeAndVerify({ factorId: en.id, code: f.c.value.trim() });
      if (error) throw new Error('Código incorrecto. Revisa que escaneaste el QR de esta pantalla y prueba con el código actual.');
      return true;
    });
  }
  window.SB_LOGIN = (async () => {
    let { data: { session } } = await sb.auth.getSession();
    if (!session) session = await paso1();
    for (;;) {
      try { await paso2(); break; }
      catch (err) {                               // error de red u otro: mostrarlo y reintentar
        const f = tarjeta(`<h2>No se pudo verificar</h2><p>${esc(err.message || err)}</p><button type="submit">Reintentar</button>`);
        await esperar(f, async () => true);
      }
    }
    if (ov) { ov.remove(); ov = null; }
    barra();
    return (await sb.auth.getSession()).data.session;
  })();

  /* ---------- respaldo: todo el taller en un archivo ---------- */
  async function respaldo(btn) {
    const t = btn.textContent; btn.disabled = true; btn.textContent = 'Preparando…';
    try {
      const rows = []; let from = 0;
      for (;;) {
        const { data, error } = await sb.from('docs').select('col,id,data,updated_at').order('col').order('id').range(from, from + 999);
        if (error) throw error;
        rows.push(...data); if (data.length < 1000) break; from += 1000;
      }
      const blob = new Blob([JSON.stringify({ borrerix: 'respaldo taller', fecha: new Date().toISOString(), registros: rows.length, docs: rows }, null, 1)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
      a.download = `respaldo-borrerix-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      btn.textContent = `Listo (${rows.length} registros)`;
    } catch (e) { btn.textContent = 'No se pudo descargar'; }
    setTimeout(() => { btn.textContent = t; btn.disabled = false; }, 3000);
  }

  /* ---------- base de datos con la forma que usa el ERP ---------- */
  const subs = {};                         // 'c:pedidos' o 'd:ajustes/general' → [funciones]
  const on = (k, f) => (subs[k] = subs[k] || []).push(f);
  let ult = '';                            // fecha del último pedido leído
  async function leerCol(col) {
    const out = []; let from = 0;
    for (;;) {
      const { data, error } = await sb.from('docs').select('id,data,updated_at').eq('col', col).range(from, from + 999);
      if (error) throw error;
      out.push(...data); if (data.length < 1000) break; from += 1000;
    }
    if (col === 'pedidos') for (const r of out) for (const d of (r.data && r.data.disenos) || []) if (d && d.asset) window.SB_URL(d.asset);   // adelanta los enlaces de los diseños
    if (col === 'pedidos') ult = out.reduce((m, r) => r.updated_at > m ? r.updated_at : m, '');
    return { docs: out.map(r => ({ id: r.id, up: r.updated_at, data: () => r.data })) };
  }
  async function leerDoc(col, id) {
    const { data, error } = await sb.from('docs').select('data').eq('col', col).eq('id', id).maybeSingle();
    if (error) throw error;
    return { exists: !!data, id, data: () => (data ? data.data : undefined) };
  }
  const avisar = async col => {
    for (const f of subs['c:' + col] || []) leerCol(col).then(f.ok, f.err);
    for (const k of Object.keys(subs)) if (k.startsWith('d:' + col + '/')) {
      const id = k.slice(3 + col.length);
      for (const f of subs[k]) leerDoc(col, id).then(f.ok, f.err);
    }
  };
  const pend = {};                          // agrupa cambios seguidos para no releer de más
  sb.channel('docs-en-vivo')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'docs' }, p => {
      const col = (p.new && p.new.col) || (p.old && p.old.col); if (!col) return;
      clearTimeout(pend[col]); pend[col] = setTimeout(() => avisar(col), 250);
    }).subscribe();

  // Respaldo por si se corta la conexión en vivo: cada minuto pregunta solo si hay un pedido más reciente.
  const repasa = async () => {
    if (!subs['c:pedidos']) return;
    const { data } = await sb.from('docs').select('updated_at').eq('col', 'pedidos').order('updated_at', { ascending: false }).limit(1);
    if (data && data[0] && data[0].updated_at !== ult) avisar('pedidos');
  };
  setInterval(repasa, 60000); addEventListener('online', repasa);
  document.addEventListener('visibilitychange', () => document.hidden || repasa());

  const ref = (col, id) => ({
    async set(o) {
      const { error } = await sb.from('docs').upsert({ col, id, data: o, updated_at: new Date().toISOString() });
      if (error) throw error; avisar(col);
    },
    async delete() {
      const { error } = await sb.from('docs').delete().eq('col', col).eq('id', id);
      if (error) throw error; avisar(col);
    },
    onSnapshot(ok, err = () => {}) { on('d:' + col + '/' + id, { ok, err }); leerDoc(col, id).then(ok, err); return () => {}; }
  });
  const db = {
    collection: col => ({
      doc: id => ref(col, id),
      onSnapshot(ok, err = () => {}) { on('c:' + col, { ok, err }); leerCol(col).then(ok, err); return () => {}; }
    }),
    doc: path => { const [col, id] = String(path).split('/'); return ref(col, id); }
  };

  /* ---------- archivos (diseños y maquetas) ---------- */
  const assets = {
    async upload(blob) {
      const t = blob.type || 'image/png', ext = /jpe?g/.test(t) ? 'jpg' : t === 'image/webp' ? 'webp' : 'png';
      const path = `erp/${new Date().toISOString().slice(0, 10)}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error } = await sb.storage.from('disenos').upload(path, blob, { contentType: t });
      if (error) throw error;
      return { id: path, url: '' };
    }
  };
  // Enlaces temporales para ver los archivos privados en el ERP.
  const urls = {}, pidiendo = {};
  window.SB_URL = a => {
    const path = a && (a.path || a.id); if (!path) return '';
    if (urls[path]) return urls[path];
    if (!pidiendo[path]) {
      pidiendo[path] = 1;
      sb.storage.from('disenos').createSignedUrl(path, 60 * 60 * 12).then(({ data }) => {
        if (data && data.signedUrl) { urls[path] = data.signedUrl; dispatchEvent(new Event('sb-url')); }
      });
    }
    return '';
  };

  // Llama a una función de Supabase con la sesión del socio (la función revisa que sea él).
  window.SB_FN = async (name, body) => {
    await window.SB_LOGIN;
    const { data, error } = await sb.functions.invoke(name, { body });
    if (error) {
      let msg = error.message || String(error);
      try { const j = await error.context.json(); msg = j.motivo || j.correo || msg; } catch (e) { /* sigue */ }
      return { ok: false, motivo: msg };
    }
    return data;
  };

  window.claude = Object.freeze({
    use: async name => { await window.SB_LOGIN; return name === 'db' ? db : name === 'assets' ? assets : null; }
  });

  const st = document.createElement('style');
  st.textContent = `.sb-login{position:fixed;inset:0;z-index:1000;display:grid;place-items:center;background:#101010;padding:20px}
.sb-login form{width:min(360px,100%);background:#1d1d1d;color:#f5f5f7;border:1px solid #3c3c3c;border-radius:18px;padding:28px;display:grid;gap:12px;font-family:Inter,system-ui,sans-serif}
.sb-login h2{margin:0;font-family:Archivo,sans-serif}.sb-login p{margin:0;color:#a1a1a6;font-size:14px}
.sb-login label{display:grid;gap:4px;font-size:13px;font-weight:600}.sb-login input{min-height:44px;border-radius:10px;border:1px solid #3c3c3c;background:#101010;color:#f5f5f7;padding:8px 12px;font:inherit}
.sb-login button{min-height:44px;border:0;border-radius:10px;background:#5b34dc;color:#fff;font-weight:700;font-size:15px;cursor:pointer}
.sb-login .sb-msg{color:#ff8a80;min-height:1.2em}
.sb-login{overflow:auto}.sb-login form{margin:auto}.sb-login .sb-link{background:none;color:#a1a1a6;font-weight:500;min-height:32px}
.sb-ol{margin:0;padding-left:20px;color:#d2d2d7;font-size:14px;display:grid;gap:6px}
.sb-qr{width:190px;height:190px;justify-self:center;background:#fff;border-radius:12px;padding:8px}
.sb-login details{font-size:13px;color:#a1a1a6}.sb-login code{word-break:break-all;color:#f5f5f7}
.sb-login input[name=c]{font-size:22px;letter-spacing:.3em;text-align:center}
.sb-bar{position:fixed;left:12px;bottom:12px;z-index:50;display:flex;gap:6px}.sb-bar button{font-size:12px;padding:6px 10px;border-radius:999px;border:1px solid #3c3c3c;background:#1d1d1d;color:#a1a1a6;cursor:pointer}`;
  document.head.append(st);
})();
