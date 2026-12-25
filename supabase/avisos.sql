-- Borrerix: cada 5 minutos la base pide a la función aviso-pedido que revise los pedidos sin atender
-- y que el bot de Telegram insista. Se puede ejecutar más de una vez.
create extension if not exists pg_cron with schema pg_catalog;
create extension if not exists pg_net with schema extensions;
select cron.schedule('borrerix-repasa-pedidos', '*/5 * * * *', $$
  select net.http_post(
    url := 'https://yhgzludafseldldqnbhe.supabase.co/functions/v1/aviso-pedido',
    body := '{"repasa":true}'::jsonb,
    headers := '{"Content-Type":"application/json"}'::jsonb);
$$);
-- Para apagarlo: select cron.unschedule('borrerix-repasa-pedidos');
