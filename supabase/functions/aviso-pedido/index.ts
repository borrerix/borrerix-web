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

Deno.serve(async (req: Request) => {
  const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "Content-Type": "application/json" } });
  if (req.method === "GET") {   // estado, sin mostrar claves
    const r = await fetch(`${URL_SB}/rest/v1/docs?select=col&limit=1`, { headers: h });
    const vars = ["SUPABASE_SECRET_KEYS", "SUPABASE_SECRET_KEY", "SUPABASE_SERVICE_ROLE_KEY"].filter((v) => Deno.env.get(v));
    return out({ ok: r.ok, base: r.status, tipo: KEY.slice(0, 3), vars, correo: !!RESEND, telegram: !!TG });
  }
  let body: { id?: string; prueba?: boolean } = {};
  try { body = await req.json(); } catch { /* vacío */ }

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
