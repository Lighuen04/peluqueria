# Casa Alba — Plataforma SaaS para peluquerías

## Contexto del proyecto

**Objetivo comercial**: Plataforma SaaS multi-tenant para peluquerías que gestiona reservas, servicios, profesionales, productos, clientes y administración en múltiples sucursales. El software sirve a múltiples peluquerías de forma independiente con configuración y aislamiento de datos por cliente.

**Tecnologías existentes**: React 19, TypeScript 5.7, Vite 8, Tailwind CSS 4, pnpm, oxfmt.

**Arquitectura objetivo**: Arquitectura modular por funcionalidades sobre React y Vite. Capa API con fallback a mocks. Sin backend real en esta fase. Datos simulados para desarrollo. Estructura preparada para futura integración con Supabase/PostgreSQL y arquitectura multi-tenant.

**Ubicación de la documentación**: `docs/` — PROJECT_CONTEXT.md, CURRENT_STATE.md, TECH_STACK.md, ROADMAP.md, REQUIREMENTS.md, ARCHITECTURE.md.

**Estado actual del desarrollo**: Fase 04.3 — Consolidación documental. Frontend restaurado desde Figma Make (commit f3ba7d3). Todos los datos son simulados/mock. No hay backend real, base de datos ni autenticación. Aplicación funcional con datos de demostración.

---

## Reglas permanentes

1. **Leer las instrucciones de la fase antes de modificar archivos.**
2. **Modificar exclusivamente los archivos autorizados.** Solo AGENTS.md, CLAUDE.md, docs/PROJECT_CONTEXT.md, docs/CURRENT_STATE.md, docs/TECH_STACK.md, docs/ROADMAP.md, docs/REQUIREMENTS.md, docs/ARCHITECTURE.md están autorizados para modificarse en esta fase.
3. **Las restricciones específicas de una fase no se convierten en prohibiciones permanentes.** Las limitaciones de la fase actual pueden revisarse en futuras etapas.
4. **No modificar el diseño visual sin autorización.** Los colores, tipografías, imágenes, dimensiones y animaciones deben permanecer intactos salvo autorización expresa.
5. **No eliminar funcionalidades existentes sin autorización.** Todas las funcionalidades del frontend restaurado deben mantenerse operativas.
6. **No instalar dependencias sin autorización.** package.json y sus versiones deben permanecer sin cambios a menos que se autorice específicamente.
7. **No inventar resultados de comandos.** Los resultados de git, ls, wc y demás comandos deben verificarse realidad, no inventarse.
8. **No declarar que una compilación es exitosa si no fue ejecutada.** Verificar personalmente antes de informar estado.
9. **No confundir una revisión manual con una comprobación de TypeScript.** Una lectura visual no sustituye `pnpm type-check` o compilación real.
10. **No avanzar automáticamente a la siguiente fase.** Cada fase debe completarse y verificarse antes de pasar a la siguiente.
11. **No realizar commits ni push sin autorización.** Los commits deben seguir el flujo de trabajo habitual y requerir aprobación.
12. **No ejecutar operaciones destructivas de Git.** Evitar `git reset --hard`, `git clean -fdx` u operaciones que pierdan historial.
13. **No modificar credenciales ni configuraciones privadas.** Variables de entorno, claves de API y configuraciones sensibles deben preservarse.
14. **No ocultar errores.** Los problemas de compilación, tiempo de ejecución o debe reportarse honestamente con evidencia.
15. **No tomar decisiones comerciales sin autorización.** Cambios en el modelo de negocio, precios o alcance requieren aprobación del propietario.
16. **Aplicar SOLID, DRY, KISS y YAGNI cuando corresponda.** Diseñar código mantenible, simple y sin redundancias innecesarias.
17. **Priorizar soluciones simples y mantenibles.** La complejidad debe añadirse solo cuando las soluciones simples no sean suficientes.
18. **Verificar que los archivos creados realmente existan en el directorio de trabajo.** Confimar presencia física de archivos antes de informarlos.
19. **Mostrar evidencias de los cambios mediante Git.** Usar `git diff`, `git status` y otros comandos para documentar qué se modificó.
20. **Responder exclusivamente en español.** Todas las comunicaciones, documentación y comentarios de código en este proyecto estarán en español.

---

## Stack tecnológico confirmado

- **React**: 19 - Mantenerse en esta versión
- **TypeScript**: 5.7 - Tipado estricto en todo el proyecto
- **Vite**: 8 - Build tool y dev server
- **Tailwind CSS**: 4 - Estilos utility-first (no configurar archivo tailwind.config.js ni PostCSS)
- **pnpm**: Gestor de paquetes actual (sin cambios de versión)

## Stack propuesto (fases futuras - por autorizar)

- Supabase + PostgreSQL
- React Router
- TanStack Query
- Zod + React Hook Form
- Vitest + Playwright
- Mercado Pago
- Vercel (despliegue)

---

## Estructura de documentación (actual)

- `docs/PROJECT_CONTEXT.md` - Descripción general, objetivos y funcionalidades
- `docs/CURRENT_STATE.md` - Estado actual, funcionalidades implementadas y pendientes
- `docs/TECH_STACK.md` - Tecnologías existentes y propuestas para futuras etapas
- `docs/ROADMAP.md` - Etapas de desarrollo ordenadas por prioridad y dependencia
- `docs/REQUIREMENTS.md` - Requerimientos funcionales y reglas de negocio
- `docs/ARCHITECTURE.md` - Arquitectura general y organización modular

---

## Consumo de datos

Los componentes deben consumir datos mediante los hooks API, NO imports directos:

```tsx
// ✅ CORRECTO - Usar hooks creados en App.tsx
import { useServiceData } from './App';
const { data: services, isLoading } = useServiceData();

// ❌ INCORRECTO - Importes directos a data (eliminado)
import { services } from './data';
```

## Capa API

El módulo `src/api/index.ts` provee todas las llamadas con fallback automático a datos mock. Si el backend no responde, usa automáticamente los datos simulados.

## Comandos disponibles (package.json)

```bash
pnpm dev      # Servidor de desarrollo Vite (puerto 8443 por defecto)
pnpm build    # Build de producción
pnpm preview  # Preview de build de producción
pnpm format   # Formatear código con oxfmt
```

## Hot reload

- Los cambios en archivos `src/` se reflejan inmediatamente
- Vite dev server está corriendo en `$PORT` (default 8443)
- El usuario accede por el panel de preview

## Código quality

- Usar comillas dobles para strings con apóstrofes (`"We're here"`)
- Cerrar etiquetas JSX y balancear llaves
- Exportar componentes como default exports
- Formatear con `pnpm format` antes de commits

## Licensing

Internal project - Casa Alba Barbería