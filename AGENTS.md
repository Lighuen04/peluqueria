# Casa Alba — Plataforma SaaS para peluquerías

## Contexto del proyecto

**Objetivo comercial**: Plataforma SaaS multi-tenant para peluquerías que gestiona reservas, servicios, profesionales, productos, clientes y administración en múltiples sucursales. El software sirve a múltiples peluquerías de forma independiente con configuración y aislamiento de datos por cliente.

**Tecnologías existentes**: React 19, TypeScript 5.7, Vite 8, Tailwind CSS 4, pnpm, oxfmt.

**Arquitectura objetivo**: Arquitectura modular por funcionalidades sobre React y Vite. Tipos en `src/types/domain.ts`, datos simulados en `src/mocks/data.ts`, utilidades en `src/utils/format.ts`, componentes en `src/components/`, páginas en `src/pages/`, hooks compartidos en `src/hooks/` y funcionalidades específicas en `src/features/`. Preparada para futura integración con Supabase/PostgreSQL y arquitectura multi-tenant.

**Ubicación de la documentación**: `docs/` — PROJECT_CONTEXT.md, CURRENT_STATE.md, TECH_STACK.md, ROADMAP.md, REQUIREMENTS.md, ARCHITECTURE.md.

**Estado actual del desarrollo**: Fase 05.10 — Correcciones finales de auditoría. Frontend refactorizado con separación de preocupaciones: componentes extraídos a archivos modulares, tipos en `src/types/domain.ts`, datos simulados en `src/mocks/data.ts`, hooks personalizados en `src/hooks/` y utilidades en `src/utils/`. No hay backend real, base de datos ni autenticación. Datos simulados solo para entornos de demostración o desarrollo identificados explícitamente.

---

## Reglas permanentes

1. **Leer las instrucciones de la fase antes de modificar archivos.**
2. **Modificar exclusivamente los archivos autorizados.** El alcance autorizado se definirá en cada prompt.
3. **Las restricciones específicas de una fase no se convierten en prohibiciones permanentes.** Las limitaciones de la fase actual pueden revisarse en futuras etapas.
4. **No modificar el diseño visual sin autorización.** Los colores, tipografías, imágenes, dimensiones y animaciones deben permanecer intactos salvo autorización expresa.
5. **No eliminar funcionalidades existentes sin autorización.** Todas las funcionalidades del frontend restaurado deben mantenerse operativas.
6. **No instalar dependencias sin autorización.** package.json y sus versiones deben permanecer sin cambios a menos que se autorice específicamente.
7. **No inventar resultados de comandos.** Los resultados de git, ls, wc y demás comandos deben verificarse realidad, no inventarse.
8. **No declarar que una compilación es exitosa si no fue ejecutada.** Verificar personalmente antes de informar estado.
9. **No confundir una revisión manual con una comprobación de TypeScript.** Una lectura visual no sustituye `pnpm exec tsc --noEmit` o compilación real.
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

Los componentes deben consumir datos importando directamente desde las fuentes modulares:

```tsx
// ✅ CORRECTO - Importar tipos desde src/types/domain.ts
import type { Service } from "./types/domain";

// ✅ CORRECTO - Importar datos simulados desde src/mocks/data.ts
import { services, products } from "./mocks/data";

// ✅ CORRECTO - Importar utilidades desde src/utils/format.ts
import { formatARS } from "./utils/format";
```

## Capa API

El módulo `src/api/index.ts` **no existe actualmente**. Los componentes importan datos directamente desde las fuentes modulares (`src/types/domain.ts`, `src/mocks/data.ts`, `src/utils/format.ts`). Cuando se implemente la capa API real en futuras fases, proporcionará llamadas a endpoints con fallback controlado.

## Comandos disponibles (package.json)

```bash
pnpm dev      # Servidor de desarrollo Vite
pnpm build    # Build de producción
pnpm exec tsc --noEmit  # Verificación TypeScript sin emitir archivos
pnpm run format   # Formatear código con oxfmt
```

## Hot reload

- Los cambios en archivos `src/` se reflejan inmediatamente
- El usuario accede por el panel de preview

## Código quality

- Usar comillas dobles para strings con apóstrofes (`"We're here"`)
- Cerrar etiquetas JSX y balancear llaves
- No establecer obligación de exportar componentes como default exports
- Formatear con `pnpm run format` antes de commits

## Licensing

Internal project - Casa Alba Barbería