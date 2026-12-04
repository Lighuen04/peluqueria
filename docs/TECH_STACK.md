# Casa Alba — Stack tecnológico

## Dependencias del frontend

| Paquete | Declarado en `package.json` | Resuelto en `pnpm-lock.yaml` |
|---|---|---|
| React | `^19.0.0` | `19.2.4` |
| React DOM | `^19.0.0` | `19.2.4` |
| TypeScript | `^5.7.0` | `5.9.3` |
| Vite | `^8.1.7` | `8.1.7` |
| `@vitejs/plugin-react` | `^6.0.0` | `6.0.1` |
| Tailwind CSS | `^4.0.0` | `4.2.2` |
| `@tailwindcss/vite` | `^4.0.0` | `4.2.2` |
| oxfmt | `^0.76.0` | `0.76.0` |
| `@types/node` | `^22.0.0` | `22.19.17` |
| `@types/react` | `^19.0.0` | `19.2.14` |
| `@types/react-dom` | `^19.0.0` | `19.2.3` |

React y React DOM se declaran como dependencias de ejecución. Las demás son de desarrollo. TypeScript usa `strict`, objetivo ES2020 y resolución `bundler`. El lockfile es formato 9.0. La auditoría usó Node 24.23.0 y pnpm 10.34.9 disponibles localmente. Vite 8.1.7 declara Node `^20.19.0 || >=22.12.0`. El repositorio carece de `engines`, `packageManager` y archivo de versión de Node.

## Figma Make e infraestructura

- `vite.config.ts` usa los paquetes de React y Tailwind y declara siete plugins locales de Make. `figma-site-configuration` genera metadatos y robots. `figma-public-dir-sync`, `figma-error-overlay-replay`, `figma-missed-update-reload`, `figma-react-refresh-boundary-fallback` y `figma-make-kit` atienden el entorno de desarrollo. `figma-linked-package-sourcemaps` ajusta los mapas de paquetes enlazados. Son funciones de la configuración, sin paquetes npm de Make separados.
- `.figma/make/` contiene configuración de reinicio, publicación estática y metadatos, además de scripts de instalación, desarrollo, formato, análisis, publicación, preview y servidor de lenguaje. Análisis y publicación requieren herramientas externas de Figma. El servidor de lenguaje invoca `@vtsls/language-server` vía `pnpm dlx`. El script de instalación de Make usa `--no-frozen-lockfile`.
- Los scripts del manifest son `dev`, `build`, `preview` y `format`. El build de Vite puede generar un bundle ante errores de tipos, por lo que TypeScript se ejecuta por separado.
- `index.html` usa marcadores que completa el plugin con `.figma/make/site.json`. El bundle genera descripción, favicon, metadatos Open Graph de título y descripción, `noindex, nofollow` y `robots.txt`. Los valores predeterminados de título e idioma son `Figma Make App` y `en`. El build con modo `development` emite mapas inline.
- `public/` contiene el favicon y dos PNG. El hero usa `/images/corte-editorial.png` con ruta absoluta. `hero-salon.png` carece de referencias en el código actual. El frontend también depende de imágenes externas y Google Fonts. La ruta absoluta requiere comprobación si el sitio se publica en un subdirectorio.
- Vite lee del proceso `FIGMA_PUBLIC_URL` para la base y `FIGMA_DEV_SERVER_HOST` y `PORT` para host y puerto. Los valores por defecto son base `/`, host `0.0.0.0` y puerto `8443`. El ejemplo menciona otro puerto y una URL de API comentada. El código no carga ese ejemplo ni consume `VITE_API_BASE_URL`.
- Git ignora `node_modules`, `dist/`, `.pnpm-lock.yaml` y nombres que terminan en `.env.local`. Faltan patrones para `.env` y variantes como `.env.production` y `.env.production.local`. Los valores `VITE_*` deben tratarse como públicos.

## Propuestas futuras

React Router y TanStack Query se evaluarán en la Fase 06. Supabase/PostgreSQL y Supabase Auth corresponden a diseño de base de datos y backend. Zod y React Hook Form son opciones de validación y formularios. Mercado Pago, WhatsApp, Vitest, Playwright y el alojamiento definitivo corresponden a etapas posteriores o requieren aprobación específica.
