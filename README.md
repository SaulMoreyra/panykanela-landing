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

El sitio se publica en **https://saulmoreyra.github.io/panykanela-landing/**.
Por eso `astro.config.mjs` define `site: "https://saulmoreyra.github.io"` y
`base: "/panykanela-landing"`, y las rutas de assets se prefijan con
`withBase()` (`src/lib/ui.ts`).

Pasos para activarlo (una sola vez):

1. En GitHub: **Settings → Pages → Build and deployment → Source = GitHub
   Actions**.
2. Haz push a `main`. El workflow compila con `withastro/action` y despliega.

### Cambiar a un dominio propio (`panykanela.mx`)

1. Crea `public/CNAME` con el contenido `panykanela.mx`.
2. En `astro.config.mjs` ajusta `site: "https://panykanela.mx"` y elimina
   (o vacía) `base`.
3. Actualiza el dominio en `public/robots.txt`.
4. Configura el DNS del dominio apuntando a GitHub Pages:
   - Registros **A** del apex a `185.199.108.153`, `185.199.109.153`,
     `185.199.110.153`, `185.199.111.153`.
   - (Opcional) **CNAME** de `www` → `saulmoreyra.github.io`.
5. En **Settings → Pages → Custom domain** confirma el dominio y activa
   **Enforce HTTPS**.

> Las variables `PUBLIC_SITE_URL` y `PUBLIC_BASE_PATH` permiten sobreescribir
> `site` y `base` sin tocar el código.
