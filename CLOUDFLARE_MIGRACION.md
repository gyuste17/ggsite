# Migración de `ggsite` a Cloudflare Workers + Dominios propios (Cloudflare for SaaS)

Este proyecto ya está preparado en código para ejecutarse en **Cloudflare Workers** mediante `@opennextjs/cloudflare` y servir **dominios personalizados de cada cliente** (`customDomain` en `src/data/sites.json`) con **Cloudflare for SaaS** (los primeros **100 dominios son gratis**; a partir del 101, **0,10 $/mes por dominio**).

## 1. Instalar dependencias de Cloudflare

Desde `C:\Users\gyust\GY Antigravity\ggsite`:

```bash
npm install @opennextjs/cloudflare@latest
npm install -D wrangler@latest
```

Añade estos scripts a `package.json`:

```json
{
  "scripts": {
    "preview": "opennextjs-cloudflare build && opennextjs-cloudflare preview",
    "deploy": "opennextjs-cloudflare build && opennextjs-cloudflare deploy"
  }
}
```

## 2. Validar y desplegar en Cloudflare Workers

```bash
npx wrangler login
npm run build
npm run deploy
```

> Nota: `open-next.config.ts`, `wrangler.jsonc` y `next.config.ts` (`images: { unoptimized: true }`) ya están creados en la raíz del proyecto.

## 3. Conectar `ggsite.es` como zona principal

1. Añade `ggsite.es` en Cloudflare (plan Free) y cambia los nameservers en tu registrador.
2. En **Workers & Pages → ggsite → Settings → Domains & Routes**, añade:
   - `ggsite.es`
   - `www.ggsite.es`
   - Opcional (subdominios demo): `*.ggsite.es`

## 4. Activar dominios propios para clientes (Cloudflare for SaaS)

1. En tu zona `ggsite.es` → **SSL/TLS → Custom Hostnames**, activa **Cloudflare for SaaS** (los primeros 100 hostnames son gratuitos).
2. Crea un registro DNS proxied (nube naranja) como fallback origin:
   - Por ejemplo `sites.ggsite.es` apuntando a tu Worker.
3. Por cada cliente nuevo:
   - Compra su dominio (`.com/.net/.org` en Cloudflare Registrar a precio de coste, o `.es` en tu registrador habitual).
   - Añade `"customDomain": "barpaco.es"` al objeto del negocio en `src/data/sites.json` (o en Supabase cuando migremos a BD).
   - Registra `barpaco.es` y `www.barpaco.es` en **Custom Hostnames** apuntando a `sites.ggsite.es`.
   - El `src/proxy.ts` ya detecta el `Host` entrante y carga la web del cliente automáticamente **sin mostrar la barra de demo de ggsite**.
