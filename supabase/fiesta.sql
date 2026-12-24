-- Borrerix Fiesta: recibir diseños por QR.
-- Pegar completo en Supabase, SQL Editor, New query, Run. Solo agrega cosas nuevas: no toca pedidos, clientes ni la tienda.

create table if not exists public.fiesta_eventos (
  codigo text primary key check (codigo ~ '^[A-Z2-9]{8}$'),
  nombre text not null default 'Fiesta',
  activa boolean not null default true,
  cfg    jsonb not null default '{}',
  vence  timestamptz not null default now() + interval '3 days'
);
create table if not exists public.fiesta_envios (
  id      text primary key default substr(md5(random()::text || clock_timestamp()::text), 1, 12),
  codigo  text not null references public.fiesta_eventos on delete cascade,
  para    text not null, envia text not null, texto text not null default '',
  talla   text not null, color_n text not null, color text not null,
  ver     boolean not null default false,
  w integer, h integer,
  archivo text not null unique,
  estado  text not null default 'nuevo' check (estado in ('nuevo', 'usado', 'descartado')),
  num     integer,
  creado  timestamptz not null default now()
);
create index if not exists fiesta_envios_codigo on public.fiesta_envios (codigo, creado desc);
alter table public.fiesta_eventos enable row level security;
alter table public.fiesta_envios  enable row level security;
revoke all on public.fiesta_eventos, public.fiesta_envios from anon, authenticated;
grant select, insert, update, delete on public.fiesta_eventos, public.fiesta_envios to authenticated;

-- El taller entra con la misma cuenta y el mismo código del celular que el Taller ERP.
drop policy if exists socios_fiesta_eventos on public.fiesta_eventos;
create policy socios_fiesta_eventos on public.fiesta_eventos for all to authenticated
  using ((auth.jwt()->>'email') = 'contacto@borrerix.com' and (auth.jwt()->>'aal') = 'aal2')
  with check ((auth.jwt()->>'email') = 'contacto@borrerix.com' and (auth.jwt()->>'aal') = 'aal2');
drop policy if exists socios_fiesta_envios on public.fiesta_envios;
create policy socios_fiesta_envios on public.fiesta_envios for all to authenticated
  using ((auth.jwt()->>'email') = 'contacto@borrerix.com' and (auth.jwt()->>'aal') = 'aal2')
  with check ((auth.jwt()->>'email') = 'contacto@borrerix.com' and (auth.jwt()->>'aal') = 'aal2');

-- Lo único que ve un invitado: el nombre de la fiesta, sus colores y sus tallas.
create or replace function public.fiesta_info(c text) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('nombre', nombre, 'cfg', cfg) from fiesta_eventos
   where codigo = c and activa and vence > now();
$$;

-- ¿Se puede subir a esta fiesta? Exige que esté activa y pone un tope de 400 imágenes.
create or replace function public.fiesta_abierta(ruta text) returns boolean
language sql stable security definer set search_path = public as $$
  select ruta ~ '^[A-Z2-9]{8}/[a-z0-9-]{20,40}\.(jpg|png|webp)$'
     and exists (select 1 from fiesta_eventos where codigo = split_part(ruta, '/', 1) and activa and vence > now())
     and (select count(*) from storage.objects where bucket_id = 'fiesta' and name like split_part(ruta, '/', 1) || '/%') < 400;
$$;

-- El invitado no escribe en la tabla: llama a esta función, que valida todo.
create or replace function public.fiesta_enviar(p jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare
  c text := coalesce(p->>'codigo', '');
  a text := coalesce(p->>'archivo', '');
begin
  if length(p::text) > 3000 then raise exception 'envío demasiado grande'; end if;
  if not exists (select 1 from fiesta_eventos where codigo = c and activa and vence > now()) then raise exception 'fiesta cerrada'; end if;
  if (select count(*) from fiesta_envios where codigo = c) >= 400 then raise exception 'fiesta llena'; end if;
  if length(trim(coalesce(p->>'para', ''))) < 1 or length(trim(coalesce(p->>'envia', ''))) < 1 then raise exception 'faltan nombres'; end if;
  if (p->>'permiso') is distinct from 'true' then raise exception 'falta el permiso'; end if;
  if coalesce(p->>'color', '') !~ '^#[0-9a-fA-F]{6}$' then raise exception 'color inválido'; end if;
  if split_part(a, '/', 1) <> c or not exists (select 1 from storage.objects where bucket_id = 'fiesta' and name = a) then raise exception 'falta la imagen'; end if;
  insert into fiesta_envios (codigo, para, envia, texto, talla, color_n, color, ver, w, h, archivo)
  values (c, left(trim(p->>'para'), 24), left(trim(p->>'envia'), 40), left(trim(coalesce(p->>'texto', '')), 18),
          left(coalesce(p->>'talla', ''), 12), left(coalesce(p->>'colorN', ''), 24), p->>'color',
          coalesce((p->>'ver')::boolean, false), least(9999, (p->>'w')::int), least(9999, (p->>'h')::int), a);
end $$;
revoke all on function public.fiesta_info(text), public.fiesta_abierta(text), public.fiesta_enviar(jsonb) from public;
grant execute on function public.fiesta_info(text), public.fiesta_abierta(text), public.fiesta_enviar(jsonb) to anon, authenticated;

-- Imágenes privadas: un invitado puede subir, pero no ver ni borrar. Solo el taller las ve.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('fiesta', 'fiesta', false, 15728640, array['image/png', 'image/jpeg', 'image/webp'])
on conflict (id) do nothing;
drop policy if exists fiesta_sube on storage.objects;
create policy fiesta_sube on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'fiesta' and public.fiesta_abierta(name));
drop policy if exists socios_fiesta on storage.objects;
create policy socios_fiesta on storage.objects for all to authenticated
  using (bucket_id = 'fiesta' and (auth.jwt()->>'email') = 'contacto@borrerix.com' and (auth.jwt()->>'aal') = 'aal2')
  with check (bucket_id = 'fiesta' and (auth.jwt()->>'email') = 'contacto@borrerix.com' and (auth.jwt()->>'aal') = 'aal2');
