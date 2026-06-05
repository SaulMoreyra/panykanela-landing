# PANYKANELA — Repostería Artesanal (Oaxaca)

Landing estática de **PANYKANELA**, repostería artesanal en Oaxaca de Juárez:
pan dulce, pasteles de temporada, galletas y postres horneados a mano. Los
pedidos se gestionan por WhatsApp.

Construido con **[Astro](https://astro.build)** (salida 100% estática),
**Tailwind CSS v4** y una única isla de React para la galería con filtros y
lightbox.

## Stack

- **Astro** — generación de sitio estático y enrutamiento por archivos.
- **Tailwind CSS v4** — vía `@tailwindcss/vite`, con tokens de diseño en OKLCH.
- **React** — solo para `PhotoGallery` (isla hidratada con `client:visible`).
- **@astrojs/sitemap** — genera `sitemap-index.xml` automáticamente.

## Requisitos

- Node.js 22.12+
- npm

## Desarrollo

```bash
npm install
npm run dev      # servidor de desarrollo en http://localhost:4321
```

## Comandos

| Comando           | Acción                                            |
| ----------------- | ------------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo con HMR                    |
| `npm run build`   | Compila el sitio estático a `./dist/`             |
| `npm run preview` | Sirve localmente el build de `./dist/`            |
| `npm run check`   | Verifica tipos y diagnósticos de Astro            |

## Estructura

```text
public/                 # Assets estáticos (imágenes, favicon, CNAME, robots.txt)
src/
├─ components/          # Secciones .astro + PhotoGallery.tsx (isla React)
├─ layouts/
│  └─ BaseLayout.astro  # <head>, SEO, fuentes, JSON-LD
├─ lib/                 # contact.ts, images.ts, ui.ts, seo.ts
├─ pages/
│  └─ index.astro       # Página principal (/)
└─ styles/
   └─ globals.css       # Tailwind + tokens de diseño
```

## SEO

- Metadatos completos, Open Graph y Twitter Cards en `BaseLayout.astro`.
- SEO local para Oaxaca (`geo.*`, `ICBM`) y datos estructurados JSON-LD
  (`Bakery` + `WebSite`) generados desde `src/lib/seo.ts`.
- `sitemap-index.xml` (automático) y `public/robots.txt`.
- La URL canónica y el dominio se derivan de `site` en `astro.config.mjs`
  (configurable con la variable de entorno `PUBLIC_SITE_URL`).

## Despliegue (GitHub Pages)

El despliegue es automático mediante GitHub Actions
(`.github/workflows/deploy.yml`): cada push a `main` compila el sitio y lo
publica en GitHub Pages.

Pasos para activarlo (una sola vez):

1. En GitHub: **Settings → Pages → Build and deployment → Source = GitHub
   Actions**.
2. Haz push a `main`. El workflow compila con `withastro/action` y despliega.

### Dominio propio (`panykanela.mx`)

El sitio se publica en el dominio `panykanela.mx` (definido en `public/CNAME`).
Para que funcione, configura el DNS del dominio apuntando a GitHub Pages:

- Registros **A** de `panykanela.mx` (apex) a las IPs de GitHub Pages:
  `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
- (Opcional) Registro **CNAME** de `www` → `saulmoreyra.github.io`.

En **Settings → Pages → Custom domain** confirma `panykanela.mx` y activa
**Enforce HTTPS**.

### Usar la URL por defecto de GitHub (sin dominio propio)

Si prefieres `https://saulmoreyra.github.io/panykanela-landing/`:

1. Elimina `public/CNAME`.
2. En `astro.config.mjs` ajusta:
   ```js
   site: "https://saulmoreyra.github.io",
   base: "/panykanela-landing",
   ```
3. Prefija las rutas de assets absolutas con `import.meta.env.BASE_URL` y
   actualiza el dominio en `public/robots.txt`.
