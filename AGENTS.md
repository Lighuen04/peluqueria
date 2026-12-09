# Peluquerias SaaS

Frontend de demostración de una plataforma multi-tenant para peluquerías. Consultá `docs/PROJECT_CONTEXT.md`, `docs/REQUIREMENTS.md`, `docs/ARCHITECTURE.md`, `docs/CURRENT_STATE.md`, `docs/TECH_STACK.md` y `docs/ROADMAP.md`.

## Código actual

- `src/main.tsx` inicia React y `src/App.tsx` alterna por estado local entre `src/pages/PublicSite.tsx` y `src/pages/AdminPanel.tsx`.
- `src/components/layout/` contiene el encabezado y `src/components/ui/` los componentes compartidos.
- `src/features/appointments/components/` contiene la reserva y `src/features/cart/` el carrito, con su hook en `hooks/useCart.ts`.
- `src/hooks/` contiene `useSlideshow` y `useGallery`.
- `src/types/domain.ts` define los tipos, `src/mocks/data.ts` contiene los datos de muestra y `src/utils/format.ts` formatea importes.

React, TypeScript estricto, Vite, Tailwind, pnpm, oxfmt, Vitest y Playwright integran el entorno actual. Supabase/PostgreSQL, React Router, TanStack Query, Zod, React Hook Form y Mercado Pago son propuestas de etapas posteriores.

## Reglas permanentes

- Respondé y documentá en español. Trabajá dentro del alcance autorizado y preservá los cambios locales del usuario.
- Conservá diseño, comportamiento, datos y decisiones comerciales salvo autorización expresa. Priorizá soluciones simples y mantenibles.
- Pedí autorización para instalar o actualizar dependencias y para cambios fuera de las fases autorizadas. El orquestador puede crear commits, hacer push a ramas de agentes y abrir PR dentro del alcance expresamente autorizado por el propietario; no requiere autorización por cada operación. El merge queda reservado al propietario. No se permite push directo a ramas protegidas, force push, operaciones destructivas, despliegue ni gasto adicional. Evitá formateos generales fuera de alcance.
- Protegé credenciales y configuraciones privadas. La autorización efectiva corresponde al servidor. El panel actual se abre por estado local y es solo una demostración.
- El frontend actual importa mocks directamente y sus builds son de demostración. La futura producción operativa debe consumir datos reales y responder con estados de error o indisponibilidad ante fallos. Queda prohibido sustituir datos reales por mocks en producción.

## Flujo de trabajo

Revisá rama, estado y diff antes de editar. Usá `pnpm dev` para desarrollo y `pnpm run preview` para revisar el bundle. La comprobación técnica principal es `pnpm run check`, que reúne TypeScript, el control de declaraciones sin uso y la compilación.

```bash
pnpm install --frozen-lockfile
pnpm run check
git diff --check
```

Ejecutá `pnpm test` para correr las pruebas unitarias y de componentes una vez y `pnpm run test:watch` para trabajar en modo interactivo. Para los recorridos en navegador, instalá Chromium con `pnpm exec playwright install chromium` y ejecutá `pnpm run test:e2e`. Usá `pnpm run test:e2e:ui` para la interfaz y `pnpm run test:e2e:report` para consultar el último informe HTML.

Usá `pnpm run format:check` para diagnosticar diferencias de formato sin escribir archivos. El control de formato se ejecuta por separado mientras haya deuda previa. `pnpm run format` aplica el formato con Oxfmt.

Inspeccioná el diff y el estado final. Para cambios en la interfaz, comprobá los flujos afectados en escritorio y móvil y dejá explícitas las pruebas pendientes.
