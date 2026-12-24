-- Contactos de "Mira cómo quedó" y del pedido. "permiso" existe solo si autorizaron novedades.
-- La tienda solo puede agregar: no lee, no cambia nombres ni datos de clientes existentes.
create or replace function public.guardar_contacto(p jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare
  nom  text := left(trim(coalesce(p->>'nombre', '')), 80);
  tel  text := regexp_replace(left(coalesce(p->>'tel', ''), 30), '\D', '', 'g');
  mail text := lower(left(trim(coalesce(p->>'email', '')), 120));
  ok   boolean := coalesce((p->>'acepta')::boolean, false);
  cid  text;
  perm jsonb;
begin
  if nom = '' then raise exception 'falta el nombre'; end if;
  if tel <> '' and length(tel) not between 8 and 15 then raise exception 'WhatsApp no válido'; end if;
  if mail <> '' and mail !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'correo no válido'; end if;
  if tel = '' and mail = '' then raise exception 'falta el contacto'; end if;
  -- freno contra envíos masivos
  if (select count(*) from docs where col = 'clientes' and (data ? 'permiso' or data ? 'interes') and updated_at > now() - interval '1 hour') >= 100 then
    raise exception 'demasiados envíos'; end if;

  perm := jsonb_build_object('fecha', to_char(now() at time zone 'America/Santiago', 'YYYY-MM-DD'),
    'via', case when p->>'origen' = 'pedido' then 'Pedido' when tel <> '' then 'WhatsApp' else 'Correo' end, 'pieza', left(coalesce(p->>'pieza', ''), 80));
  select id into cid from docs where col = 'clientes' and (
      (tel <> '' and right(regexp_replace(coalesce(data->>'tel', ''), '\D', '', 'g'), 8) = right(tel, 8))
   or (mail <> '' and lower(trim(coalesce(data->>'email', ''))) = mail)) limit 1;
  if cid is null then
    cid := substr(md5(random()::text || clock_timestamp()::text), 1, 12);
    insert into docs (col, id, data) values ('clientes', cid, jsonb_build_object(
      'id', cid, 'nombre', nom, 'tipo', 'Persona', 'tel', case when tel = '' then '' else '+' || tel end,
      'email', mail, 'canal', 'Web Borrerix', 'interes', perm) || case when ok then jsonb_build_object('permiso', perm) else '{}'::jsonb end);
  elsif ok then
    update docs set data = data || jsonb_build_object('permiso', perm), updated_at = now() where col = 'clientes' and id = cid;
  end if;
end $$;
revoke all on function public.guardar_contacto(jsonb) from public;
grant execute on function public.guardar_contacto(jsonb) to anon, authenticated;
