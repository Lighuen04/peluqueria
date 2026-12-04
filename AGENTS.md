# figma-make-app

React + Vite + Tailwind CSS project running inside Figma Make.

## Development Server

A Vite development server is **already running** on `$PORT` (default 8443). You don't need to start it manually.

- Preview URL: The user can access the running app through the preview panel
- Hot reload: Changes to source files are reflected immediately

## Project Structure

This is the canonical project structure. Start with task-relevant files below. Only follow imports or inspect other files when required, when a documented path is missing, or when the repository contradicts this guide.

- `src/main.tsx` - React entrypoint; imports `src/index.css` and mounts `src/App.tsx` into the `#root` element
- `src/App.tsx` - Primary application component and the usual starting point for UI work
- `src/index.css` - Global CSS entrypoint and Tailwind CSS v4 import
- `index.html` - Vite HTML shell containing the `#root` element and loading `src/main.tsx`
- `package.json` - Project dependencies and the Vite build, development, preview, and formatting scripts
- `vite.config.ts` - Vite configuration with React, Tailwind CSS v4, and Figma Make plugins plus the `@` alias for `src`
- `.mise.toml` - Toolchain versions for Node.js and pnpm
- `docs/` - Documentation files (PROJECT_CONTEXT.md, CURRENT_STATE.md, TECH_STACK.md, ROADMAP.md)

## Dependencies

- Runtime: React 19 and React DOM 19
- Styling: Tailwind CSS v4 with the `@tailwindcss/vite` plugin
- Build tooling: Vite 8, TypeScript 5.7, and `@vitejs/plugin-react`
- Formatting: oxfmt

## Styling

This project uses **Tailwind CSS v4** through the `@tailwindcss/vite` plugin configured in `vite.config.ts`. `src/index.css` imports Tailwind with `@import 'tailwindcss';`. Use Tailwind utility classes directly in JSX and put global CSS or Tailwind v4 theme customization in `src/index.css`. This scaffold does not need a Tailwind config file or PostCSS config.

`src/main.tsx` imports `src/index.css`, so global font wiring belongs in `src/index.css`. Keep CSS `@import` statements first, then add any `@font-face` rules and font-family defaults there.

Tailwind emits utility classes in `@layer utilities`, and CSS outside any cascade layer overrides every layer regardless of specificity. Put global element styles, such as resets and defaults for `body`, headings, `button`, or `input`, inside `@layer base { ... }` so utility classes on those elements still apply. Tailwind's Preflight already applies `box-sizing: border-box`, removes default margins, and sets `font: inherit` on form controls, so do not repeat those rules.

## Development Rules (Fase Actual - Sin Modificaciones Visuales)

### Restricciones Obligatorias (Fase 01)

1. **No modificar el diseño visual existente**
   - No modificar colores, tipografías, imágenes, dimensiones ni animaciones
   - El diseño actual debe permanecer intacto visualmente

2. **No modificar archivos del código fuente**
   - No tocar App.tsx, index.css, main.tsx, ni ningún archivo en src/
   - Las correcciones solo por emergencias críticas autorizadas

3. **No eliminar funcionalidades**
   - Todas las funcionalidades existentes deben mantenerse operativas

4. **No instalar ni actualizar dependencias**
   - package.json y sus versiones deben permanecer sin cambios
   - Ni pnpm add ni actualizaciones de versión

5. **No implementar nuevas funcionalidades**
   - El scope actual es análisis, documentación y estructuración
   - Nuevas features están en roadmap para fases futuras

6. **No crear todavía el backend ni la base de datos**
   - La arquitectura prepara la conexión pero no la implementa aún
   - Usar mocks/fallsbacks automáticos mientras no esté autorizado el backend

7. **No migrar a otros frameworks**
   - Mantener React 19, TypeScript, Vite y Tailwind CSS v4
   - Los cambios de framework están fuera del scope Fase 01

8. **No inventar funcionalidades existentes**
   - Usar lo que ya está implementado en el código

9. **No realizar commits automáticamente**
   - Los commits deben seguir el flujo de trabajo habitual

10. **No tomar decisiones arquitectónicas irreversibles sin autorización**
    - Cualquier cambio que afecte la estructura base requiere aprobación

### Stack Tecnológico (Confirmado)

- **React**: 19 - Mantenerse en esta versión
- **TypeScript**: 5.7 - Tipado estricto en todo el proyecto
- **Vite**: 8 - Build tool y dev server
- **Tailwind CSS**: 4 - Estilos utility-first (no configurar archivo tailwind.config.js ni PostCSS)
- **pnpm**: Gestor de paquetes actual (sin cambios de versión)

### Stack Propuesto (Fases Futuras - Por Autorizar)

- Supabase + PostgreSQL
- React Router
- TanStack Query
- Zod + React Hook Form
- Vitest + Playwright
- Mercado Pago
- Vercel (despliegue)

### Estructura de Documentación (Nueva)

Los siguientes documentos han sido creados en `docs/` y deben ser consultados en futuras sesiones:

- `docs/PROJECT_CONTEXT.md` - Descripción general, objetivos y funcionalidades
- `docs/CURRENT_STATE.md` - Estado actual, funcionalidades implementadas y pendientes
- `docs/TECH_STACK.md` - Tecnologías existentes y propuestas para futuras etapas
- `docs/ROADMAP.md` - Etapas de desarrollo ordenadas por prioridad y dependencia

### Organización del Código (Actual)

```
src/
  api/                    # Módulo API con fallbacks mock (nueva estructura)
    index.ts
  types.ts                # TypeScript types (migración de data.ts eliminada)
  App.tsx                 # Componente raíz - usar hooks API, no imports directos
  index.css               # Estilos globales + Tailwind v4
  main.tsx                # Entry point de React
  (data.ts eliminado - tipos migrados)

docs/
  PROJECT_CONTEXT.md
  CURRENT_STATE.md
  TECH_STACK.md
  ROADMAP.md

public/
  images/                 # Imágenes del portafolio y hero
  .gitattributes
  favicon.png
```

### Consumo de Datos (Nueva Arquitectura)

Los componentes deben consumir datos mediante los hooks API, NO imports directos:

```tsx
// ✅ CORRECTO - Usar hooks creados en App.tsx
import { useServiceData } from './App';
const { data: services, isLoading } = useServiceData();

// ❌ INCORRECTO -Imports directos a data (eliminado)
import { services } from './data';
```

### Capa API (src/api/index.ts)

El módulo `src/api/index.ts` provee todas las llamadas con fallback automático a datos mock:

```tsx
// Ejemplos de uso - todos tienen fallback mock automático
api.services.getAll();           // Services array
api.professionals.getAll();      // Professionals array
api.heroSlides.getAll();         // Hero slides
api.products.getAll();           // Products with stock
api.products.getLowStock();      // Products with stock < 5
api.appointments.getAll();       // Appointments array
api.socialLinks.getAll();        // Social links object
// Si el backend no responde, usa automáticamente los datos simulados
```

### Variables de Entorno

```env
# En .env.local o .env.development:
# VITE_API_BASE_URL=http://localhost:3000  # Descomentar para backend real
# Si está comentado o vacío: usa mocks automáticamente

# Configuración del servidor (ya definida en vite.config.ts):
PORT=3000
NODE_ENV=development
```

### Comandos Disponibles (package.json)

```bash
pnpm dev      # Servidor de desarrollo Vite (puerto 8443 por defecto)
pnpm build    # Build de producción
pnpm preview  # Preview de build de producción
pnpm format   # Formatear código con oxfmt
```

### Hot Reload

- Los cambios en archivos `src/` se reflejan inmediatamente
- Vite dev server está corriendo en `$PORT` (default 8443)
- El usuario accede por el panel de preview

### Código Quality

- Usar comillas dobles para strings con apóstrofes (`"We're here"`)
- Cerrar etiquetas JSX y balancear llaves
- Exportar componentes como default exports
- Formatear con `pnpm format` antes de commits

## Licensing

Internal project - Casa Alba Barbería