-- Pantalla "Plancha" de Borrerix Fiesta: acceso propio del operador.
-- Con su clave ve SOLO lo que hay que planchar. No ve nombres, contactos, precios ni nada más de la base.
create table if not exists public.fiesta_operador (
  codigo text primary key references public.fiesta_eventos on delete cascade,
  clave  text not null unique check (clave ~ '^[A-Z2-9]{12}$'),
  notas  jsonb not null default '{}'
);
create table if not exists public.fiesta_plancha (
  codigo  text not null references public.fiesta_eventos on delete cascade,
  id      text not null,
  num     integer not null,
  estado  integer not null check (estado between 2 and 4),   -- 2 imprimiendo, 3 planchando, 4 lista
  marca   integer not null default 0,                         -- sube cada vez que el operador toca un botón
  entra   timestamptz not null default now(),                 -- desde cuándo está en la fila
  datos   jsonb not null default '{}',
  maqueta text not null default '' check (length(maqueta) < 2500000),
  arte    text not null default '' check (length(arte) < 2500000),
  primary key (codigo, id)
);
alter table public.fiesta_operador enable row level security;
alter table public.fiesta_plancha  enable row level security;
revoke all on public.fiesta_operador, public.fiesta_plancha from anon, authenticated;
grant select, insert, update, delete on public.fiesta_operador, public.fiesta_plancha to authenticated;
drop policy if exists socios_fiesta_operador on public.fiesta_operador;
create policy socios_fiesta_operador on public.fiesta_operador for all to authenticated
  using ((auth.jwt()->>'email') = 'contacto@borrerix.com' and (auth.jwt()->>'aal') = 'aal2')
  with check ((auth.jwt()->>'email') = 'contacto@borrerix.com' and (auth.jwt()->>'aal') = 'aal2');
drop policy if exists socios_fiesta_plancha on public.fiesta_plancha;
create policy socios_fiesta_plancha on public.fiesta_plancha for all to authenticated
  using ((auth.jwt()->>'email') = 'contacto@borrerix.com' and (auth.jwt()->>'aal') = 'aal2')
  with check ((auth.jwt()->>'email') = 'contacto@borrerix.com' and (auth.jwt()->>'aal') = 'aal2');

-- Fiesta que abre una clave, si sigue vigente. Uso interno.
create or replace function public.plancha_fiesta(k text) returns text
language sql stable security definer set search_path = public as $$
  select o.codigo from fiesta_operador o join fiesta_eventos e using (codigo) where o.clave = k and e.vence > now();
$$;
create or replace function public.plancha_ver(k text) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('nombre', e.nombre, 'ahora', now(), 'notas', o.notas, 'pedidos', coalesce(
      (select jsonb_agg(jsonb_build_object('id', p.id, 'num', p.num, 'estado', p.estado, 'entra', p.entra, 'datos', p.datos) order by p.entra, p.num)
         from fiesta_plancha p where p.codigo = e.codigo), '[]'::jsonb))
    from fiesta_operador o join fiesta_eventos e using (codigo) where e.codigo = plancha_fiesta(k);
$$;
create or replace function public.plancha_imagen(k text, pid text) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('maqueta', maqueta, 'arte', arte) from fiesta_plancha where codigo = plancha_fiesta(k) and id = pid;
$$;
-- Lo único que puede cambiar el operador: avanzar o devolver un paso, entre imprimiendo y lista.
create or replace function public.plancha_marca(k text, pid text, e integer) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if e not between 2 and 4 then return false; end if;
  update fiesta_plancha set estado = e, marca = marca + 1
   where codigo = plancha_fiesta(k) and id = pid and abs(estado - e) = 1;
  return found;
end $$;
revoke all on function public.plancha_fiesta(text), public.plancha_ver(text), public.plancha_imagen(text, text), public.plancha_marca(text, text, integer) from public, anon, authenticated;
grant execute on function public.plancha_ver(text), public.plancha_imagen(text, text), public.plancha_marca(text, text, integer) to anon, authenticated;
