# Casa Alba — Estado del frontend

El repositorio contiene un frontend modular de demostración. `src/main.tsx` inicia React y `src/App.tsx` alterna entre `PublicSite` y `AdminPanel` mediante estado local. Las páginas viven en `src/pages/`, los componentes compartidos en `src/components/`, y los flujos de reserva y carrito en `src/features/appointments/` y `src/features/cart/`.

## Comportamiento disponible

| Área | Comportamiento |
|---|---|
| Sitio público | Navegación por anclas, menú móvil, servicios y productos, contacto, enlaces sociales y botón de reserva. |
| Hero y galería | `useSlideshow` rota tres imágenes cada 5,5 segundos. `useGallery` desplaza la galería y actualiza su indicador con `onScroll`. |
| Reservas | El flujo permite seleccionar servicio, profesional y horario de muestra y mostrar una confirmación en pantalla. El calendario usa fechas fijas y la confirmación es local. |
| Carrito | `src/features/cart/hooks/useCart.ts` limita cada cantidad al intervalo entre cero y el stock simulado. El catálogo y el carrito bloquean los incrementos al llegar al límite. El contador y el total en ARS se calculan a partir de las cantidades seleccionadas. Los botones de checkout son visuales. |
| Panel | Agenda y alertas con datos de muestra. Las métricas combinan valores fijos y cálculos sobre mocks. El selector Día/Semana/Mes cambia el resaltado y las opciones laterales actualizan el rótulo activo. La agenda sigue mostrando las mismas citas. |

Los tipos viven en `src/types/domain.ts`, el formato monetario en `src/utils/format.ts` y las siete exportaciones de datos de muestra en `src/mocks/data.ts`: servicios, profesionales, diapositivas, productos, citas, galería y enlaces sociales.

## Límites operativos

- El panel se abre sin autenticación. El control de acceso, las membresías y el aislamiento multi-tenant están pendientes.
- Las reservas, el stock y el carrito carecen de persistencia. Falta validar disponibilidad real, impedir superposiciones y operar cancelaciones y reprogramaciones contra una agenda.
- Los enlaces sociales abren destinos externos. Los controles de WhatsApp del carrito y de confirmación de turnos carecen de integración automática. Mercado Pago está pendiente.
- Las acciones de búsqueda y nueva reserva del panel, así como su botón de menú móvil, son visuales. El panel no tiene pantallas independientes para sus secciones.
- El bundle importa mocks de forma directa y sirve para demostración. Actualmente no hay API, backend, base de datos ni selector de fuentes de datos. La futura producción operativa deberá mostrar errores o indisponibilidad cuando falle el backend.

## Cierre de la Fase 05

La refactorización modular fue auditada e integrada en `main`. El commit `0de7585` es la referencia de la Fase 06.1. Se recuperó el comportamiento del frontend original de `f3ba7d3`, incluidos el menú móvil público, los íconos, las métricas y la galería. La Fase 05.13 agregó el límite de stock simulado al carrito.

En la Fase 05.12 se comprobaron el carrito y la grilla del panel en Firefox a 1440 y 390 px. La navegación lateral del panel cambia el rótulo y el resaltado. El selector de período conserva la misma agenda. Son límites del prototipo original. La comprobación desde un teléfono físico sigue pendiente.

## Entorno de desarrollo

La Fase 06.1 fija Node.js 24.23.0 mediante `.nvmrc` y pnpm 10.34.9 mediante `packageManager`. El manifiesto declara también los motores compatibles. Con las versiones disponibles, ejecutá `nvm use` y `pnpm install --frozen-lockfile` para usar las resoluciones existentes. El flujo está detallado en [Stack tecnológico](TECH_STACK.md).

## Scripts de calidad e integración continua

La Fase 06.2 incorpora `pnpm run check` para los controles de TypeScript, declaraciones sin uso y compilación. El workflow de GitHub Actions usa las versiones fijadas en el repositorio y una instalación con lockfile congelado. Se activa con pushes a `main` y `feat/frontend-infrastructure`, pull requests dirigidos a `main` y `feat/frontend-infrastructure` y ejecución manual. El flujo original terminaba con las comprobaciones del frontend, sin despliegue. La Fase 06.3.5 extiende el mismo job secuencial con las pruebas, descritas más abajo, y el flujo sigue sin despliegue.

Los scripts y la estructura YAML se verificaron localmente. La [primera ejecución en GitHub Actions](https://github.com/Lighuen04/peluqueria/actions/runs/47418911238) finalizó correctamente. Oxfmt detectó 23 archivos con diferencias antes de los cambios. El control de formato es un diagnóstico separado y queda fuera del workflow.


## Pruebas unitarias y de componentes

La Fase 06.3.1 incorpora Vitest para la lógica del carrito y el formato monetario en ARS. Las pruebas del carrito consumen las mismas funciones puras que el hook y cubren cantidades, stock, disponibilidad, contador e inmutabilidad. El formato monetario se comprueba sobre `formatARS`.

La Fase 06.3.2 agrega React Testing Library y jsdom para las pruebas `.test.tsx` y conserva Node para las unitarias. Las suites ejercitan el carrito con el hook real, el flujo simulado de reservas, el encabezado, el panel y la integración del catálogo con el carrito en `App`. La eliminación de un producto se verifica observando su fila en el DOM.

La suite corre localmente con `pnpm test`. Las 18 pruebas unitarias y los 22 casos de componentes e integración pasaron en la verificación local. Las pruebas en jsdom comprueban el comportamiento del DOM. La presentación responsive y la referencia visual requieren un navegador. La confirmación de reserva sigue siendo simulada y la selección del período del panel conserva las citas de ejemplo. La integración de las suites en CI se incorporó en la Fase 06.3.5; su ejecución en GitHub Actions quedó verificada.


## Pruebas E2E

La Fase 06.3.3 agrega Playwright 1.65.2 y Chromium administrado para probar el bundle local de Vite. Las cuatro suites cubren navegación pública, galería y slideshow, confirmación simulada de reserva, stock y total del carrito, y los controles de demostración del panel.

La ejecución local aprobó 14 casos, siete en escritorio a 1440 × 900 y siete en emulación móvil a 390 × 844. El sitio público pasó la comprobación de ancho del documento en ambos proyectos. En el panel móvil se verificaron el acceso, el contenido y el selector de período. El botón de regreso permanece en la barra lateral oculta, el menú móvil del panel carece de acción y se midieron 272 px de desbordamiento horizontal. La comprobación del contenido del panel móvil no valida su distribución responsive.

## Integración de pruebas en CI

La Fase 06.3.5 incorpora las pruebas verificadas al workflow existente dentro de un único job secuencial: después de `pnpm run check` se ejecutan `pnpm test`, la instalación de Chromium con `pnpm exec playwright install --with-deps chromium` y `pnpm run test:e2e`. La suite E2E en CI usa los proyectos `desktop` y `móvil`, sin pruebas visuales, de modo que las comparaciones de referencia no bloquean la integración.

No se agrega caché de Chromium. Ante un fallo del paso E2E, el job publica `playwright-report/` y `test-results/` como artefacto diagnóstico con retención de 7 días mediante `actions/upload-artifact` fijado al SHA `cf430e030ddbb5b0abf93d22962f4752f3646cd9` (v7.0.2), publicación oficial cuya verificación realizó el propietario. Se conservan las medidas de seguridad existentes: permisos de solo lectura, credenciales no persistidas en el checkout, acciones fijadas por SHA completo y cancelación de ejecuciones obsoletas. El timeout del job pasa de 10 a 20 minutos para acomodar la instalación del navegador y las E2E.

La implementación de la Fase 06.3.5 corresponde al commit `af85954`. Las 40 pruebas de Vitest y las 14 E2E pasaron localmente y en GitHub Actions. La ejecución [48226515211](https://github.com/Lighuen04/peluqueria/actions/runs/48226515211) finalizó correctamente en 80 segundos sin publicar artefactos. El fallo controlado [48226909243](https://github.com/Lighuen04/peluqueria/actions/runs/48226909243) validó la publicación y descarga del artefacto `diagnostico-playwright-1` (23849724 bytes), con informe HTML, capturas, trazas y contexto de errores en escritorio y móvil. La rama temporal de verificación fue eliminada. La aprobación visual de la Fase 06.3.4 continúa pendiente.


## Referencias visuales candidatas

La Fase 06.3.4 generó 22 referencias para comparación y una captura de diagnóstico en `e2e/__snapshots__/linux/`. Hay 11 comparaciones por viewport. Cubren sitio público, hero, servicios, catálogo, galería, reserva y carrito, más el panel administrativo en escritorio y el menú público abierto en móvil. Los ocho casos visuales se ejecutan con `pnpm run test:visual`, separado de la suite funcional. Pasaron dos ejecuciones consecutivas sin actualizar los PNG y sus hashes SHA-256 se mantuvieron. Las 40 pruebas de Vitest y las 14 ejecuciones E2E funcionales también pasaron.

La captura móvil del panel queda fuera de las comparaciones. Se volvieron a observar 272 px de desbordamiento horizontal, el menú sin efecto y el regreso oculto. Las referencias siguen siendo candidatas hasta la revisión del propietario. Los recursos sustituidos y las diferencias posibles entre sistemas se describen en [Stack tecnológico](TECH_STACK.md).

## Metadatos y recursos estáticos

La Fase 06.4 quedó implementada y verificada localmente. Pasaron `pnpm run check`, `pnpm test`, `pnpm run test:e2e` y `pnpm run build`. Se verificaron las configuraciones `FIGMA_PUBLIC_URL=/casa-alba` y `FIGMA_PUBLIC_URL=/casa-alba/`, navegando en ambos casos a `/casa-alba/`, incluidas las rutas de los recursos estáticos.

Se conservan el favicon provisional, la directiva `noindex, nofollow` y el `robots.txt` con rastreo restringido. La limitación de `robots.txt` en la raíz sigue vigente: el archivo servido como `/casa-alba/robots.txt` no sustituye al `/robots.txt` que los rastreadores consultan en la raíz del dominio. `og:image` y el enlace canonical permanecen pendientes.

## Gobernanza y seguridad (06.4.1)

El PR #2 habilitó la CI previa al merge en la rama de infraestructura. Las ramas protegidas requieren el check `Verificar frontend` y el merge queda reservado al propietario. La GitHub App dispone de permisos restringidos para entregar PR. La inferencia y escritura aisladas fueron verificadas en pilotos; la autonomía integral, la recuperación de tareas reales y la integración de Codex y Antigravity siguen pendientes. Casa Alba se conserva como marca de demostración del frontend de Peluquerias.

## Independización de Figma Make (06.5)

El frontend usa Vite estándar con React y Tailwind. Se retiraron los scripts y la configuración residual de `.figma/` y se conservó la compatibilidad de `FIGMA_PUBLIC_URL` y `FIGMA_DEV_SERVER_HOST`. La comparación con el commit `fce7de9` confirmó que el build de cada base es idéntico byte a byte, incluidos los recursos públicos. Se comprobó que Vite sirve el HTML, el favicon, los dos PNG de `images/` y `robots.txt` en `/` y `/casa-alba/`.

Pasaron `pnpm run check`, los 40 casos de Vitest y 26 casos E2E por ejecución en Chromium de escritorio y móvil. Se ejecutaron los recorridos en la raíz y en `/casa-alba/` por las variables de prueba nueva y heredada, con variables de Vite conflictivas en el entorno. Pasaron también los ocho casos visuales por base con las referencias existentes. El panel móvil se registra como diagnóstico y la aprobación visual del propietario sigue pendiente.

El primer intento visual en `/casa-alba/` agotó el tiempo de la captura móvil de la galería. La repetición pasó en un puerto local alternativo con un solo worker y los mismos umbrales y referencias.
