/* Conector del Taller ERP con Supabase.
   Da al ERP la misma interfaz que usaba dentro de Claude (claude.use('db') y claude.use('assets')),
   pero guardando en Supabase, y pide iniciar sesión a los socios antes de mostrar los datos. */
(() => {
  const C = window.BORRERIX || {};
  if (!C.supabaseUrl || !C.supabaseKey || !window.supabase) return;   // sin config: el ERP queda en modo local
  const sb = supabase.createClient(C.supabaseUrl, C.supabaseKey);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- inicio de sesión ---------- */
  function salir() {
    const b = document.createElement('button');
    b.textContent = 'Cerrar sesión'; b.className = 'sb-out';
    b.onclick = async () => { await sb.auth.signOut(); location.reload(); };
    document.body.append(b);
  }
  window.SB_LOGIN = (async () => {
    const { data: { session } } = await sb.auth.getSession();
    if (session) { salir(); return session; }
    return new Promise(res => {
      const ov = document.createElement('div');
      ov.className = 'sb-login';
      ov.innerHTML = `<form><img src="logo-b.png" alt="" width="54"><h2>Taller ERP</h2><p>Acceso solo para socios de Borrerix.</p>
        <label>Correo<input type="email" name="e" autocomplete="username" required></label>
        <label>Contraseña<input type="password" name="p" autocomplete="current-password" required></label>
        <button type="submit">Entrar</button><p class="sb-msg" role="alert"></p></form>`;
      const go = () => { document.body.append(ov); ov.querySelector('input').focus(); };
      document.body ? go() : addEventListener('DOMContentLoaded', go);
      ov.querySelector('form').onsubmit = async e => {
        e.preventDefault();
        const f = e.target, msg = ov.querySelector('.sb-msg'), btn = f.querySelector('button');
        btn.disabled = true; msg.textContent = 'Entrando…';
        const { data, error } = await sb.auth.signInWithPassword({ email: f.e.value.trim(), password: f.p.value });
        btn.disabled = false;
        if (error) { msg.textContent = 'Correo o contraseña incorrectos.'; return; }
        ov.remove(); salir(); res(data.session);
      };
    });
  })();

  /* ---------- base de datos con la forma que usa el ERP ---------- */
  const subs = {};                         // 'c:pedidos' o 'd:ajustes/general' → [funciones]
  const on = (k, f) => (subs[k] = subs[k] || []).push(f);
  async function leerCol(col) {
    const out = []; let from = 0;
    for (;;) {
      const { data, error } = await sb.from('docs').select('id,data').eq('col', col).range(from, from + 999);
      if (error) throw error;
      out.push(...data); if (data.length < 1000) break; from += 1000;
    }
    if (col === 'pedidos') for (const r of out) for (const d of (r.data && r.data.disenos) || []) if (d && d.asset) window.SB_URL(d.asset);   // adelanta los enlaces de los diseños
    return { docs: out.map(r => ({ id: r.id, data: () => r.data })) };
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

  window.claude = Object.freeze({
    use: async name => { await window.SB_LOGIN; return name === 'db' ? db : name === 'assets' ? assets : null; }
  });

  const st = document.createElement('style');
  st.textContent = `.sb-login{position:fixed;inset:0;z-index:1000;display:grid;place-items:center;background:#0d0d1a;padding:20px}
.sb-login form{width:min(360px,100%);background:#161729;color:#eceefa;border:1px solid #262842;border-radius:18px;padding:28px;display:grid;gap:12px;font-family:Inter,system-ui,sans-serif}
.sb-login h2{margin:0;font-family:Archivo,sans-serif}.sb-login p{margin:0;color:#9ea2bf;font-size:14px}
.sb-login label{display:grid;gap:4px;font-size:13px;font-weight:600}.sb-login input{min-height:44px;border-radius:10px;border:1px solid #262842;background:#0d0d1a;color:#eceefa;padding:8px 12px;font:inherit}
.sb-login button{min-height:44px;border:0;border-radius:10px;background:#7c3aed;color:#fff;font-weight:700;font-size:15px;cursor:pointer}
.sb-login .sb-msg{color:#ff8a8a;min-height:1.2em}
.sb-out{position:fixed;left:12px;bottom:12px;z-index:50;font-size:12px;padding:6px 10px;border-radius:999px;border:1px solid #262842;background:#161729;color:#9ea2bf;cursor:pointer}`;
  document.head.append(st);
})();
