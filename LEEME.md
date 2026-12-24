# Borrerix en la web: tienda pública + Taller ERP privado

## Qué hay en esta carpeta

| Archivo | Qué es | Dirección final |
|---|---|---|
| `index.html` | La tienda que ven los clientes | `https://borrerix.com` |
| `taller/index.html` | El Taller ERP, con inicio de sesión para los socios | `https://borrerix.com/taller/` |
| `taller/supabase-conector.js` | Conecta el ERP con la base de datos y pide el inicio de sesión | — |
| `config.js` | Los dos datos públicos de Supabase (se llenan una vez) | — |
| `supabase/esquema.sql` | Crea la base de datos, el espacio para diseños y las reglas de seguridad | — |
| `fiesta/index.html` | Borrerix Fiesta; se usa desde la pestaña del Taller ERP | `https://borrerix.com/taller/#fiesta` |
| `fiesta/enviar.html` | La página que abre el QR para enviar un diseño | `https://borrerix.com/fiesta/enviar.html?f=CÓDIGO` |
| `supabase/fiesta.sql` | Activa la recepción por QR. Se pega una vez en Supabase, SQL Editor | — |
| `logo-b.png`, `logo-texto.png` | Logo | — |

Los clientes **no pueden ver el ERP**: aunque alguien escriba `/taller/`, sin usuario y clave no ve nada, y la base de datos rechaza cualquier lectura sin sesión. Lo único que un cliente puede hacer es leer los precios de la tienda y crear su propio pedido.

---

## Paso 1: Supabase (base de datos)

1. En supabase.com, abre el proyecto **borrerix** (región South America, São Paulo).
2. Menú **SQL Editor → New query**. Pega todo el contenido de `supabase/esquema.sql` y toca **Run**. Debe decir *Success*.
3. Menú **Authentication → Sign In / Providers → Email**: desactiva **Allow new users to sign up**. Así nadie de afuera puede crearse una cuenta.
4. Menú **Authentication → Users → Add user → Create new user**: crea un usuario por socio (correo y contraseña). Marca **Auto Confirm User**. Cada socio guarda su contraseña; no la compartan por chat.
5. Menú **Project Settings → API**: copia la **Project URL** y la clave **anon public**, y pégalas en `config.js`. **Nunca** uses la clave `service_role` en estos archivos.

## Paso 2: GitHub (guardar y publicar la página)

1. En github.com (cuenta **borrerix**): botón **New repository**. Nombre: `borrerix-web`. Público. Crear.
2. En el repositorio: **Add file → Upload files**. Arrastra **todo el contenido** de esta carpeta (incluidas las carpetas `taller` y `supabase`). Toca **Commit changes**.
3. **Settings → Pages**: en *Source* elige **Deploy from a branch**, rama **main**, carpeta **/ (root)**. Guardar.
4. En 1 o 2 minutos la tienda queda en `https://borrerix.github.io/borrerix-web/` y el ERP en `https://borrerix.github.io/borrerix-web/taller/`.

## Paso 3: el dominio borrerix.com (en Cloudflare)

1. En GitHub: **Settings → Pages → Custom domain**, escribe `borrerix.com` y guarda.
2. En Cloudflare, en el dominio: **DNS → Records**, agrega:

| Tipo | Nombre | Valor | Proxy |
|---|---|---|---|
| A | `@` | `185.199.108.153` | Solo DNS (nube gris) |
| A | `@` | `185.199.109.153` | Solo DNS |
| A | `@` | `185.199.110.153` | Solo DNS |
| A | `@` | `185.199.111.153` | Solo DNS |
| CNAME | `www` | `borrerix.github.io` | Solo DNS |

3. Vuelve a GitHub Pages y, cuando aparezca disponible, marca **Enforce HTTPS**.
4. Los registros de Zoho Mail (MX, TXT) van en esa misma pantalla de DNS y **no chocan** con estos.

## Paso 4: probar

1. Abre `https://borrerix.com/taller/`, entra con tu usuario y anda a **Precios tienda**. Revisa y toca **Guardar** (así la tienda toma sus precios).
2. Abre `https://borrerix.com` en otra ventana (o en el celular), arma un pedido de prueba y envíalo.
3. En el ERP, **Pedidos** debe mostrar el pedido nuevo con sus maquetas y diseños.

## Para actualizar más adelante

Cuando Claude cambie algo, se suben de nuevo los archivos cambiados al repositorio (**Add file → Upload files**, mismo nombre). La página se actualiza sola en uno o dos minutos. Los datos no se tocan: viven en Supabase.

## Respaldo

En el ERP: **Ajustes → Copiar respaldo** (guarda el texto en un documento). Supabase además guarda copias diarias en su plan.
