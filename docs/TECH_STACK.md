# Casa Alba — Stack tecnológico

## Entorno de desarrollo reproducible

- Node.js `24.23.0` es la versión de referencia. Con nvm y esa versión instalada, ejecutá `nvm use` desde la raíz para seleccionarla a partir de `.nvmrc`.
- `package.json` declara `engines.node` como `>=24.23.0 <25` y `engines.pnpm` como `10.34.9`. El rango admite actualizaciones dentro de Node 24 a partir de la versión de referencia.
- `packageManager` fija `pnpm@10.34.9`. Verificá las versiones con `node --version` y `pnpm --version`.
- Ejecutá `pnpm install --frozen-lockfile` para instalar las versiones resueltas en `pnpm-lock.yaml`. El lockfile usa el formato 9.0.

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
| Vitest | `5.1.2` | `5.1.2` |
| oxfmt | `^0.76.0` | `0.76.0` |
| `@types/node` | `^22.0.0` | `22.19.17` |
| `@types/react` | `^19.0.0` | `19.2.14` |
| `@types/react-dom` | `^19.0.0` | `19.2.3` |

React y React DOM se declaran como dependencias de ejecución. Las demás son de desarrollo. TypeScript usa `strict`, objetivo ES2020 y resolución `bundler`. Vite 8.1.7 admite Node `^20.19.0 || >=22.12.0`, incluido Node 24.23.0.

## Calidad e integración continua

- `pnpm run check` ejecuta `typecheck`, `typecheck:unused` y `build` en ese orden. Los dos controles de TypeScript también se pueden ejecutar por separado.
- `pnpm run format:check` usa `oxfmt --check` para informar diferencias sin escribir archivos. La deuda de formato preexistente queda fuera del control bloqueante de CI.
- `.github/workflows/ci.yml` usa Ubuntu 24.04, permisos de lectura, un máximo de 20 minutos y cancelación de ejecuciones obsoletas por rama o pull request. Resuelve Node desde `.nvmrc` y pnpm desde `packageManager`, comprueba ambas versiones, restaura la caché del almacén de pnpm y ejecuta `pnpm install --frozen-lockfile`, `pnpm run check`, `pnpm test`, la instalación de Chromium y `pnpm run test:e2e` en un único job secuencial. El timeout subió de 10 a 20 minutos en la Fase 06.3.5 para acomodar el navegador y las E2E. El workflow solo realiza verificaciones, compilación y pruebas, sin despliegue automático.
- Las acciones están fijadas al SHA completo de sus publicaciones oficiales. [Checkout v7.0.1](https://github.com/actions/checkout/releases/tag/v7.0.1), [pnpm Action Setup v6.1.1](https://github.com/pnpm/action-setup/releases/tag/v6.1.1), [Setup Node v7.2.0](https://github.com/actions/setup-node/releases/tag/v7.2.0) y [Upload Artifact v7.0.2](https://github.com/actions/upload-artifact/releases/tag/v7.0.2) con SHA `cf430e030ddbb5b0abf93d22962f4752f3646cd9`. Ese SHA fue verificado mediante la API oficial de GitHub por el propietario.

## Pruebas unitarias y de componentes

Vitest se fija en `5.1.2`, versión estable que admite Node 24 y el Vite 8 del proyecto. Se verifican sus tipos con TypeScript 5.9.3. [Guía oficial de Vitest](https://vitest.dev/guide/). [Metadatos de Vitest 5.1.2](https://registry.npmjs.org/vitest/5.1.2).

`vitest.config.ts` configura el entorno Node y descubre archivos `src/**/*.test.ts` y `src/**/*.test.tsx` con importaciones explícitas de la API de pruebas. La configuración se carga de forma independiente de Vite y Figma Make. TypeScript comprueba las pruebas junto con el código fuente e incluye expresamente la configuración de Vitest.

Usá `pnpm test` para ejecutar la suite una sola vez y `pnpm run test:watch` para trabajar de forma interactiva. Si Vitest detecta un entorno automatizado, usá `pnpm run test:watch --watch` para forzar la observación. La integración de la suite en CI se realizó en la Fase 06.3.5: `pnpm test` corre en el job después de `pnpm run check` y antes de las E2E; su ejecución en GitHub Actions quedó verificada con 40 pruebas aprobadas.

Las pruebas de componentes se ubican junto a los módulos con el sufijo `.test.tsx`. `@vitest-environment jsdom` selecciona el DOM simulado solo para esas suites. La configuración añade el alias `@` hacia `src/`, transformación JSX automática y un setup con los matchers de jest-dom y limpieza después de cada prueba.

| Paquete de pruebas | Versión declarada y resuelta | Uso |
|---|---|---|
| `@testing-library/react` | `16.3.3` | Render y limpieza de componentes React. |
| `@testing-library/dom` | `10.4.2` | Consultas accesibles y dependencia par de React Testing Library y user-event. |
| `@testing-library/user-event` | `14.6.13` | Interacciones de usuario. |
| `@testing-library/jest-dom` | `8.0.0` | Matchers de DOM para Vitest. |
| `jsdom` | `31.0.1` | Entorno DOM compatible con Node 24.23.0. |

## Pruebas E2E en Chromium

Playwright se declara y resuelve como `@playwright/test@1.65.2`. Las pruebas unitarias cubren funciones puras y las de componentes usan el DOM simulado de jsdom. Las E2E navegan la aplicación compilada en Chromium y comprueban la interacción con su DOM real. [Release oficial de Playwright 1.65.2](https://github.com/microsoft/playwright/releases/tag/v1.65.2).

- `pnpm exec playwright install chromium` descarga el navegador administrado.
- `pnpm run test:e2e` ejecuta las cuatro suites de `e2e/` en modo headless. Los proyectos usan Chromium a 1440 × 900 en escritorio y con emulación táctil de iPhone 13 a 390 × 844.
- Playwright inicia el bundle de producción con Vite preview en `http://127.0.0.1:4173`, con puerto estricto y un servidor nuevo. Las pruebas bloquean peticiones HTTP externas para funcionar sin imágenes ni fuentes remotas.
- `pnpm run test:e2e:ui` abre la interfaz interactiva y `pnpm run test:e2e:report` abre el último informe HTML. Se generan capturas y se conservan trazas ante fallos. El video está deshabilitado y no hay reintentos.
- En CI, la Fase 06.3.5 instala el navegador con `pnpm exec playwright install --with-deps chromium` —sin caché de Chromium— y después ejecuta `pnpm run test:e2e`, que solo corre los proyectos `desktop` y `móvil`. Si el paso E2E falla, el job publica `playwright-report/` y `test-results/` como artefacto diagnóstico con retención de 7 días mediante [Upload Artifact v7.0.2](https://github.com/actions/upload-artifact/releases/tag/v7.0.2), fijado al SHA `cf430e030ddbb5b0abf93d22962f4752f3646cd9`. Si las E2E no llegan a ejecutarse, no se publica ningún artefacto. La ejecución exitosa y la publicación de diagnósticos ante fallos fueron verificadas en GitHub Actions.
### Comparaciones visuales

- `pnpm run test:visual` usa exclusivamente `visual-escritorio` y `visual-movil`. Las referencias candidatas están en `e2e/__snapshots__/<plataforma>/<proyecto>/`. Los informes y las diferencias de ejecución quedan en los directorios de artefactos ignorados.
- `pnpm run test:visual:update` es la operación explícita para generar o actualizar referencias. Revisá las imágenes y el diff antes de aceptarlas. La comparación ordinaria usa `updateSnapshots: "none"`.
- Las referencias se generan con Playwright 1.65.2, Chromium 159.0.8154.6 y Linux Mint 22.3. Los viewports son 1440 × 900 y 390 × 844, con escala de dispositivo 1 y salida CSS. Se desactivan las animaciones para capturar, se fija el slideshow en la primera diapositiva y se restablece el desplazamiento según el recorte.
- Se decodifican las imágenes y se espera la carga de fuentes. Las imágenes locales se conservan y las externas se sustituyen por un SVG de prueba. Liberation Sans y Liberation Serif locales sustituyen DM Sans e Instrument Serif. Las demás solicitudes HTTP externas se bloquean. Las candidatas representan la estructura del diseño con esos recursos de prueba.
- La comparación usa un umbral perceptual por píxel de 0,05 y admite cero píxeles que superen ese umbral. La rasterización puede variar entre sistemas, incluso entre Linux Mint y Ubuntu 24.04. La Fase 06.3.5 mantuvo las comparaciones visuales fuera de CI: no se ejecutan en el workflow ni son control bloqueante, y siguen siendo locales con `pnpm run test:visual`.

## Figma Make e infraestructura

- `vite.config.ts` usa los paquetes de React y Tailwind y declara seis plugins locales de Make. Tras la Fase 06.4, los metadatos principales se declaran en `index.html` y `figma-site-configuration` fue eliminado y `robots.txt` proviene de `public/robots.txt`. `figma-public-dir-sync`, `figma-error-overlay-replay`, `figma-missed-update-reload`, `figma-react-refresh-boundary-fallback` y `figma-make-kit` atienden el entorno de desarrollo. `figma-linked-package-sourcemaps` ajusta los mapas de paquetes enlazados. Son funciones de la configuración, sin paquetes npm de Make separados.
- `.figma/make/` contiene configuración de reinicio, publicación estática y metadatos, además de scripts de instalación, desarrollo, formato, análisis, publicación, preview y servidor de lenguaje. Análisis y publicación requieren herramientas externas de Figma. El servidor de lenguaje invoca `@vtsls/language-server` vía `pnpm dlx`. El script de instalación de Make usa `--no-frozen-lockfile`.
- El build de Vite puede generar un bundle ante errores de tipos. El script `check` ejecuta TypeScript antes de compilar.
- `index.html` declara idioma español, título, descripción, Open Graph básicos e indexación tras la migración de la Fase 06.4. Se conservan el favicon provisional y `noindex, nofollow`; `og:image` y el enlace canonical permanecen pendientes. El build con modo `development` emite mapas inline.
- `public/` contiene el favicon provisional y dos PNG. El hero resuelve `corte-editorial.png` mediante `import.meta.env.BASE_URL`. `hero-salon.png` carece de referencias en el código actual. El frontend también depende de imágenes externas y Google Fonts. Las rutas de recursos y la base de publicación quedaron verificadas localmente en la Fase 06.4.
- Vite lee del proceso `FIGMA_PUBLIC_URL` para la base y `FIGMA_DEV_SERVER_HOST` y `PORT` para host y puerto. Los valores por defecto son base `/`, host `0.0.0.0` y puerto `8443`. El ejemplo menciona otro puerto y una URL de API comentada. El código no carga ese ejemplo ni consume `VITE_API_BASE_URL`.
- Git ignora `node_modules`, `dist/`, `.pnpm-lock.yaml` y nombres que terminan en `.env.local`. Faltan patrones para `.env` y variantes como `.env.production` y `.env.production.local`. Los valores `VITE_*` deben tratarse como públicos.

### Verificación local de la Fase 06.4

Pasaron localmente `pnpm run check`, `pnpm test`, `pnpm run test:e2e` y `pnpm run build`. Se verificaron las configuraciones `FIGMA_PUBLIC_URL=/casa-alba` y `FIGMA_PUBLIC_URL=/casa-alba/`, navegando en ambos casos a `/casa-alba/`, incluidas las rutas de los recursos estáticos.

El build conserva `robots.txt` con rastreo restringido. En la publicación bajo `/casa-alba/`, el archivo queda disponible como `/casa-alba/robots.txt`, pero no sustituye al `/robots.txt` de la raíz del dominio que consultan los rastreadores. Esa limitación de raíz permanece vigente.

## Propuestas futuras

React Router y TanStack Query se evaluarán en la Fase 06. Supabase/PostgreSQL y Supabase Auth corresponden a diseño de base de datos y backend. Zod y React Hook Form se evaluarán en la Fase 06.8 para validación y formularios. Mercado Pago, WhatsApp y el alojamiento definitivo corresponden a etapas posteriores o requieren aprobación específica.
