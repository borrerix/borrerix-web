-- Borrerix: base de datos de la tienda y el Taller ERP.
-- Pegar completo en Supabase → SQL Editor → New query → Run. Se ejecuta una sola vez.

-- 1. Una tabla para todo: cada fila es un registro (pedido, cliente, producto, insumo, gasto, nicho o ajuste).
create table if not exists public.docs (
  col        text        not null,               -- colección: pedidos, clientes, productos, insumos, gastos, nichos, ajustes
  id         text        not null,
  data       jsonb       not null default '{}',
  updated_at timestamptz not null default now(),
  primary key (col, id)
);
alter table public.docs enable row level security;
-- Acceso por la API (las reglas de abajo deciden qué puede hacer cada uno).
grant select on public.docs to anon;
grant select, insert, update, delete on public.docs to authenticated;

-- 2. Seguridad.
-- Los socios (usuarios con sesión, creados por ustedes en Authentication → Users) ven y editan todo.
drop policy if exists socios_todo on public.docs;
create policy socios_todo on public.docs for all to authenticated using (true) with check (true);
-- Los clientes de la tienda (sin sesión) solo pueden leer los precios de la tienda. Nada más.
drop policy if exists tienda_lee_precios on public.docs;
create policy tienda_lee_precios on public.docs for select to anon using (col = 'ajustes' and id = 'tienda');

-- 3. Cambios en vivo para el ERP (lo que guarda un socio lo ven los demás al instante).
do $$ begin
  alter publication supabase_realtime add table public.docs;
exception when duplicate_object then null; end $$;

-- 4. Pedidos desde la tienda: el cliente no escribe en la tabla, solo llama a esta función,
--    que valida los datos, busca o crea el cliente y crea el pedido con el número siguiente.
create or replace function public.crear_pedido(p jsonb) returns integer
language plpgsql security definer set search_path = public as $$
declare
  cl    jsonb   := coalesce(p->'cliente', '{}'::jsonb);
  tel   text    := regexp_replace(coalesce(cl->>'tel', ''), '\D', '', 'g');
  esp   boolean := coalesce((p->>'especial')::boolean, false);
  cid   text;
  pid   text;
  n     integer;
  its   jsonb;
  dis   jsonb;
  notas text;
begin
  if length(p::text) > 200000 then raise exception 'pedido demasiado grande'; end if;
  if length(trim(coalesce(cl->>'nombre', ''))) < 1 or length(tel) < 8 then raise exception 'faltan nombre o WhatsApp'; end if;
  if jsonb_array_length(coalesce(p->'items', '[]'::jsonb)) > 50 then raise exception 'demasiadas piezas'; end if;

  select id into cid from docs
   where col = 'clientes' and regexp_replace(coalesce(data->>'tel', ''), '\D', '', 'g') = tel limit 1;
  if cid is null then
    cid := substr(md5(random()::text || clock_timestamp()::text), 1, 12);
    insert into docs (col, id, data) values ('clientes', cid, jsonb_build_object(
      'id', cid, 'nombre', left(cl->>'nombre', 80), 'tipo', 'Persona', 'tel', left(cl->>'tel', 30),
      'email', left(coalesce(cl->>'email', ''), 120), 'direccion', left(coalesce(cl->>'direccion', ''), 300), 'canal', 'Web Borrerix'));
  elsif coalesce(cl->>'direccion', '') <> '' then
    update docs set data = data || jsonb_build_object('direccion', left(cl->>'direccion', 300)), updated_at = now()
     where col = 'clientes' and id = cid;
  end if;

  select coalesce(jsonb_agg(jsonb_build_object(
           'productoId', '', 'd', left(coalesce(i->>'d', ''), 200),
           'cant', greatest(1, least(9999, coalesce((i->>'cant')::int, 1))),
           'precio', greatest(0, coalesce((i->>'precio')::numeric, 0)), 'costo', 0)), '[]'::jsonb)
    into its from jsonb_array_elements(coalesce(p->'items', '[]'::jsonb)) i;

  select coalesce(jsonb_agg(jsonb_build_object(
           'name', left(coalesce(d->>'name', 'diseño'), 120),
           'mock', coalesce((d->>'mock')::boolean, false),
           'asset', case when d->>'path' like 'web/%' then jsonb_build_object('id', d->>'path', 'path', d->>'path') end)), '[]'::jsonb)
    into dis from jsonb_array_elements(coalesce(p->'disenos', '[]'::jsonb)) d;

  select string_agg(x, E'\n\n') into notas from (
    select left(cl->>'notas', 3000) as x
    union all select left(i->>'ficha', 4000) from jsonb_array_elements(coalesce(p->'items', '[]'::jsonb)) i) s
   where coalesce(x, '') <> '';

  perform pg_advisory_xact_lock(4242);   -- dos pedidos al mismo tiempo no reciben el mismo número
  select coalesce(max((data->>'num')::int), 0) + 1 into n from docs where col = 'pedidos' and (data->>'num') ~ '^\d+$';
  pid := substr(md5(random()::text || clock_timestamp()::text), 1, 12);
  insert into docs (col, id, data) values ('pedidos', pid, jsonb_build_object(
    'id', pid, 'num', n, 'fecha', to_char(now() at time zone 'America/Santiago', 'YYYY-MM-DD'),
    'entrega', left(coalesce(cl->>'fecha', ''), 10), 'estado', 'Cotización', 'clienteId', cid,
    'canal', 'Web Borrerix', 'nicho', '', 'items', its, 'desc', 0, 'pagado', 0, 'notas', coalesce(notas, ''),
    'disenos', dis, 'email', left(coalesce(cl->>'email', ''), 120), 'web', true, 'ubicOk', esp, 'especial', esp));
  return n;
end $$;
revoke all on function public.crear_pedido(jsonb) from public;
grant execute on function public.crear_pedido(jsonb) to anon, authenticated;

-- 5. Archivos de diseño y maquetas (privados: solo los socios los ven).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('disenos', 'disenos', false, 15728640, array['image/png', 'image/jpeg', 'image/webp'])
on conflict (id) do nothing;
drop policy if exists tienda_sube_disenos on storage.objects;
create policy tienda_sube_disenos on storage.objects for insert to anon
  with check (bucket_id = 'disenos' and name like 'web/%');
drop policy if exists socios_disenos on storage.objects;
create policy socios_disenos on storage.objects for all to authenticated
  using (bucket_id = 'disenos') with check (bucket_id = 'disenos');

-- ===== Cambios del 11-12-2026 (ya aplicados en Supabase) =====
-- Seguridad: taller solo para contacto@borrerix.com con código del celular (aal2).
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
drop policy if exists socios_todo on public.docs;
create policy socios_todo on public.docs for all to authenticated
  using ((auth.jwt()->>'email') = 'contacto@borrerix.com' and (auth.jwt()->>'aal') = 'aal2')
  with check ((auth.jwt()->>'email') = 'contacto@borrerix.com' and (auth.jwt()->>'aal') = 'aal2');
drop policy if exists socios_disenos on storage.objects;
create policy socios_disenos on storage.objects for all to authenticated
  using (bucket_id = 'disenos' and (auth.jwt()->>'email') = 'contacto@borrerix.com' and (auth.jwt()->>'aal') = 'aal2')
  with check (bucket_id = 'disenos' and (auth.jwt()->>'email') = 'contacto@borrerix.com' and (auth.jwt()->>'aal') = 'aal2');
drop policy if exists tienda_lee_precios on public.docs;
create policy tienda_lee_precios on public.docs for select to anon, authenticated using (col = 'ajustes' and id = 'tienda');
drop policy if exists tienda_sube_disenos on storage.objects;
create policy tienda_sube_disenos on storage.objects for insert to anon, authenticated with check (bucket_id = 'disenos' and name like 'web/%');

-- Avisos de pedido web nuevo: la base llama a la Edge Function aviso-pedido (supabase/functions/aviso-pedido).
grant select, insert, update on public.docs to service_role;
create extension if not exists pg_net with schema extensions;
create or replace function public.avisar_pedido_web() returns trigger
language plpgsql security definer set search_path = public, extensions as $$
begin
  if new.col = 'pedidos' and coalesce((new.data->>'web')::boolean, false) then
    perform net.http_post(
      url := 'https://yhgzludafseldldqnbhe.supabase.co/functions/v1/aviso-pedido',
      body := jsonb_build_object('id', new.id),
      headers := '{"Content-Type":"application/json"}'::jsonb);
  end if;
  return new;
exception when others then return new;   -- un aviso fallido nunca bloquea el pedido
end $$;
revoke execute on function public.avisar_pedido_web() from public, anon, authenticated;
drop trigger if exists aviso_pedido_web on public.docs;
create trigger aviso_pedido_web after insert on public.docs for each row execute function public.avisar_pedido_web();
