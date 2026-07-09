# LionInformatics

Web corporativa para LionInformatics, empresa española de desarrollo de software.

## Stack

- Next.js App Router
- React
- Tailwind CSS
- Ant Design

## Scripts

```bash
pnpm install
pnpm dev
pnpm build
```

El servidor de desarrollo usa `http://127.0.0.1:3010`.

## Leads con Supabase

1. Crea la tabla con `supabase/migrations/20260707000000_create_project_leads.sql`.
2. Aplica también `supabase/migrations/20260709000000_admin_lead_status.sql`.
3. Copia `.env.local.example` a `.env.local`.
4. Añade `SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` y `SUPABASE_SERVICE_ROLE_KEY`.

El formulario por pasos y el chat envían los datos a `POST /api/project-leads`. Si Supabase está configurado, los datos se guardan en `public.project_leads`.

## Panel admin

El panel privado está en `/lion-admin`. Autentica contra Supabase Auth con email y contraseña. Si defines `ADMIN_EMAILS` con una lista separada por comas, solo esos usuarios podrán leer y actualizar leads.

## SMTP

El envío de leads usa SMTP desde el servidor. Variables esperadas:

```bash
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
SMTP_FROM=no-reply@lioninformatics.com
SMTP_FROM_NAME=Lion Informatics
LEADS_NOTIFY_EMAIL=admin-extra@lioninformatics.com
```

Al llegar un lead, se envía un email interno siempre a `info@lioninformatics.com`, a los emails adicionales de `LEADS_NOTIFY_EMAIL` si existen, y una confirmación al cliente desde `no-reply@lioninformatics.com`.

También se aceptan los alias `SMTP_USERNAME`, `SMTP_PASSWORD` y `SMTP_FROM_EMAIL`. Después de cambiar `.env.local`, reinicia Next. Si el SMTP devuelve `Relay access denied`, normalmente falta autenticación o el remitente `no-reply@lioninformatics.com` no está autorizado en el proveedor SMTP.
