// Borrerix: aviso de pedido nuevo de la web, por correo (Resend) y Telegram.
// La base de datos llama a esta función con {id} cada vez que entra un pedido web.
// La función busca el pedido ella misma, así que nadie puede inventar avisos falsos,
// y lo marca como avisado para no repetir.
//
// Secretos (Supabase → Edge Functions → Secrets), los ponen los socios:
//   RESEND_API_KEY      clave de Resend (correo)
//   TELEGRAM_BOT_TOKEN  token del bot creado con @BotFather
//   TELEGRAM_CHAT_ID    opcional: si falta, se detecta solo desde el grupo donde agregaron el bot
// Opcionales: AVISO_EMAIL_A (por defecto contacto@borrerix.com), AVISO_EMAIL_DE.
//
// También envía el correo de confirmación al cliente ({confirmar, para, asunto, texto}),
// solo si lo pide el socio con su sesión del taller (correo autorizado y código de verificación).

const URL_SB = Deno.env.get("SUPABASE_URL")!;
// Clave de servidor que Supabase entrega a la función (formato nuevo o antiguo).
function claveServidor(): string {
  const j = Deno.env.get("SUPABASE_SECRET_KEYS");
  if (j) { try { const o = JSON.parse(j); const v = Object.values(o)[0]; if (v) return String(v); } catch { /* sigue */ } }
  return Deno.env.get("SUPABASE_SECRET_KEY") ?? Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
}
const KEY = claveServidor();
const RESEND = Deno.env.get("RESEND_API_KEY") ?? "";
const TG = Deno.env.get("TELEGRAM_BOT_TOKEN") ?? "";
const PARA = Deno.env.get("AVISO_EMAIL_A") ?? "contacto@borrerix.com";
const DE = Deno.env.get("AVISO_EMAIL_DE") ?? "Borrerix <avisos@borrerix.com>";

const h: Record<string, string> = { apikey: KEY, "Content-Type": "application/json" };
if (KEY.startsWith("eyJ")) h.Authorization = `Bearer ${KEY}`;   // las claves antiguas van también como Bearer
const TALLER = (Deno.env.get("TALLER_EMAIL") ?? "contacto@borrerix.com").toLowerCase();
const CORS = {
  "Access-Control-Allow-Origin": "https://borrerix.com",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
};
const esc = (s: unknown) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]!));
const clp = (n: number) => "$" + Math.round(n || 0).toLocaleString("es-CL");

async function doc(col: string, id: string) {
  const r = await fetch(`${URL_SB}/rest/v1/docs?col=eq.${encodeURIComponent(col)}&id=eq.${encodeURIComponent(id)}&select=data`, { headers: h });
  const a = await r.json();
  return Array.isArray(a) && a[0] ? a[0].data : null;
}
async function guardar(col: string, id: string, data: unknown) {
  await fetch(`${URL_SB}/rest/v1/docs`, {
    method: "POST",
    headers: { ...h, Prefer: "resolution=merge-duplicates" },
    body: JSON.stringify({ col, id, data, updated_at: new Date().toISOString() }),
  });
}

// Chat de Telegram: secreto, guardado, o el último grupo/chat que le escribió al bot.
async function chatTelegram(): Promise<string> {
  const fijo = Deno.env.get("TELEGRAM_CHAT_ID");
  if (fijo) return fijo;
  const aj = (await doc("ajustes", "avisos")) ?? {};
  if (aj.telegramChat) return String(aj.telegramChat);
  const r = await fetch(`https://api.telegram.org/bot${TG}/getUpdates`).then((x) => x.json()).catch(() => null);
  const ups = (r && r.result) || [];
  for (let i = ups.length - 1; i >= 0; i--) {
    const m = ups[i].message || ups[i].my_chat_member || ups[i].channel_post;
    const chat = m && m.chat;
    if (chat && chat.id) {
      await guardar("ajustes", "avisos", { ...aj, telegramChat: String(chat.id), telegramNombre: chat.title || chat.first_name || "" });
      return String(chat.id);
    }
  }
  return "";
}

async function enviar(asunto: string, html: string, texto: string) {
  const res: Record<string, string> = {};
  if (RESEND) {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: DE, to: [PARA], subject: asunto, html }),
    });
    res.correo = r.ok ? "enviado" : `error ${r.status}: ${(await r.text()).slice(0, 200)}`;
  } else res.correo = "sin configurar";
  if (TG) {
    const chat = await chatTelegram();
    if (chat) {
      const r = await fetch(`https://api.telegram.org/bot${TG}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chat, text: texto, parse_mode: "HTML", disable_web_page_preview: true }),
      });
      res.telegram = r.ok ? "enviado" : `error ${r.status}: ${(await r.text()).slice(0, 200)}`;
    } else res.telegram = "falta escribirle al bot (o agregarlo al grupo y mandar un mensaje)";
  } else res.telegram = "sin configurar";
  return res;
}

// ¿Quién llama? Solo el socio del taller con sesión y código de verificación (aal2).
async function esSocio(req: Request): Promise<boolean> {
  const auth = req.headers.get("Authorization") ?? "";
  const tok = auth.replace(/^Bearer\s+/i, "");
  if (!tok || tok.split(".").length !== 3) return false;
  const anon = Deno.env.get("SUPABASE_ANON_KEY") ?? KEY;
  const r = await fetch(`${URL_SB}/auth/v1/user`, { headers: { apikey: anon, Authorization: `Bearer ${tok}` } });
  if (!r.ok) return false;
  const u = await r.json();
  let aal = "";
  try { aal = JSON.parse(atob(tok.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))).aal ?? ""; } catch { /* sigue */ }
  return String(u.email ?? "").toLowerCase() === TALLER && aal === "aal2";
}

// Correo de confirmación al cliente, con el estilo de Borrerix.
async function confirmar(req: Request, b: { confirmar?: string; para?: string; asunto?: string; texto?: string }) {
  if (!(await esSocio(req))) return { s: 401, o: { ok: false, motivo: "sin sesión del taller" } };
  if (!RESEND) return { s: 200, o: { ok: false, correo: "sin configurar" } };
  const id = String(b.confirmar ?? "");
  const para = String(b.para ?? "").trim();
  const asunto = String(b.asunto ?? "").trim().slice(0, 200);
  const texto = String(b.texto ?? "").slice(0, 8000);
  if (!/^[a-z0-9]{6,40}$/.test(id)) return { s: 400, o: { ok: false, motivo: "id inválido" } };
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(para)) return { s: 400, o: { ok: false, motivo: "correo inválido" } };
  if (!asunto || !texto.trim()) return { s: 400, o: { ok: false, motivo: "falta el asunto o el mensaje" } };
  const p = await doc("pedidos", id);
  if (!p) return { s: 404, o: { ok: false, motivo: "no existe el pedido" } };
  const aj = (await doc("ajustes", "general")) ?? {};
  const resp = String(aj.contacto?.correo || "").trim();
  const replyTo = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(resp) ? resp : PARA;
  const cuerpo = esc(texto).split(/\n{2,}/).map((par) => `<p style="margin:0 0 14px">${par.replace(/\n/g, "<br>")}</p>`).join("");
  const html = `<div style="background:#f1f0f7;padding:24px 12px;font-family:Arial,Helvetica,sans-serif">
<div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden">
<div style="background:#0d0d1a;padding:18px 24px"><img src="https://borrerix.com/logo-b.png" alt="" height="44" style="vertical-align:middle"> <img src="https://borrerix.com/logo-texto.png" alt="Borrerix" height="20" style="vertical-align:middle;margin-left:10px"></div>
<div style="height:4px;background:#5b2be0"></div>
<div style="padding:24px;color:#14142b;font-size:15px;line-height:1.55">${cuerpo}</div>
<div style="padding:14px 24px;background:#f4f2fd;color:#5a5d75;font-size:12px">Borrerix · <a href="https://borrerix.com" style="color:#5b2be0">borrerix.com</a></div>
</div></div>`;
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: DE, to: [para], reply_to: replyTo, bcc: [PARA], subject: asunto, html, text: texto }),
  });
  return { s: 200, o: { ok: r.ok, correo: r.ok ? "enviado" : `error ${r.status}: ${(await r.text()).slice(0, 200)}` } };
}

Deno.serve(async (req: Request) => {
  const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "Content-Type": "application/json", ...CORS } });
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method === "GET") {   // estado, sin mostrar claves
    const r = await fetch(`${URL_SB}/rest/v1/docs?select=col&limit=1`, { headers: h });
    const vars = ["SUPABASE_SECRET_KEYS", "SUPABASE_SECRET_KEY", "SUPABASE_SERVICE_ROLE_KEY"].filter((v) => Deno.env.get(v));
    return out({ ok: r.ok, base: r.status, tipo: KEY.slice(0, 3), vars, correo: !!RESEND, telegram: !!TG });
  }
  let body: { id?: string; prueba?: boolean; confirmar?: string; para?: string; asunto?: string; texto?: string } = {};
  try { body = await req.json(); } catch { /* vacío */ }

  if (body.confirmar) { const r = await confirmar(req, body); return out(r.o, r.s); }

  // Mensaje de prueba (máximo uno cada 2 minutos).
  if (body.prueba) {
    const aj = (await doc("ajustes", "avisos")) ?? {};
    if (aj.ultimaPrueba && Date.now() - Date.parse(aj.ultimaPrueba) < 120000) return out({ ok: false, motivo: "espera 2 minutos" }, 429);
    await guardar("ajustes", "avisos", { ...aj, ultimaPrueba: new Date().toISOString() });
    const r = await enviar("Prueba de avisos Borrerix",
      `<p>Los avisos de pedidos nuevos de <b>borrerix.com</b> están funcionando.</p>`,
      "✅ <b>Avisos Borrerix funcionando.</b>\nAquí llegarán los pedidos nuevos de borrerix.com.");
    return out({ ok: true, ...r });
  }

  const id = String(body.id ?? "");
  if (!/^[a-z0-9]{6,40}$/.test(id)) return out({ ok: false, motivo: "id inválido" }, 400);
  const p = await doc("pedidos", id);
  if (!p || !p.web) return out({ ok: false, motivo: "no es un pedido web" }, 404);
  if (p.avisado) return out({ ok: true, motivo: "ya avisado" });

  const c = (p.clienteId && (await doc("clientes", p.clienteId))) || {};
  const items: { d: string; cant: number; precio: number }[] = p.items || [];
  const total = items.reduce((s, i) => s + (i.cant || 0) * (i.precio || 0), 0);
  const tel = String(c.tel || "").replace(/\D/g, "");
  const wa = tel ? `https://wa.me/${tel.length === 9 ? "56" + tel : tel}` : "";
  const nDis = (p.disenos || []).filter((d: { mock?: boolean }) => !d.mock).length;
  const notas = String(p.notas || "").slice(0, 700);

  const asunto = `Pedido nuevo #${p.num} de ${c.nombre || "cliente web"}${total ? " · " + clp(total) : ""}`;
  const filas = items.map((i) => `<tr><td>${esc(i.d)}</td><td align="right">${i.cant}</td><td align="right">${clp(i.precio)}</td></tr>`).join("");
  const html = `<div style="font-family:Arial,sans-serif;max-width:560px">
<h2 style="margin:0 0 8px">Pedido nuevo #${esc(p.num)}</h2>
<p><b>Cliente:</b> ${esc(c.nombre)}<br><b>WhatsApp:</b> ${wa ? `<a href="${wa}">${esc(c.tel)}</a>` : esc(c.tel)}${c.email ? `<br><b>Correo:</b> ${esc(c.email)}` : ""}${p.entrega ? `<br><b>Fecha deseada:</b> ${esc(p.entrega)}` : ""}</p>
<table cellpadding="6" style="border-collapse:collapse;width:100%;border:1px solid #ddd"><tr style="background:#f3f0ff"><th align="left">Producto</th><th align="right">Cant.</th><th align="right">Precio</th></tr>${filas}
<tr><td colspan="2" align="right"><b>Total estimado</b></td><td align="right"><b>${clp(total)}</b></td></tr></table>
<p>${nDis ? `Subió ${nDis} diseño(s).` : "Sin diseños subidos."}${p.especial ? " <b>Pidió ubicación especial.</b>" : ""}</p>
${notas ? `<p style="white-space:pre-wrap;color:#444"><b>Notas:</b>\n${esc(notas)}</p>` : ""}
<p><a href="https://borrerix.com/taller/" style="background:#7c3aed;color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none">Abrir en el taller</a></p></div>`;
  const texto = `🛍️ <b>Pedido nuevo #${esc(p.num)}</b>${total ? " · " + clp(total) : ""}
👤 ${esc(c.nombre)}${wa ? `\n📱 <a href="${wa}">${esc(c.tel)}</a>` : ""}
${items.map((i) => `• ${i.cant} × ${esc(i.d)}`).join("\n")}${nDis ? `\n🎨 ${nDis} diseño(s)` : ""}${p.entrega ? `\n📅 Para: ${esc(p.entrega)}` : ""}
<a href="https://borrerix.com/taller/">Abrir el taller</a>`;

  const r = await enviar(asunto, html, texto);
  if (r.correo === "enviado" || r.telegram === "enviado") await guardar("pedidos", id, { ...p, avisado: new Date().toISOString() });
  return out({ ok: true, ...r });
});
