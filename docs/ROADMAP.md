# Proyecto Peluquerias - Roadmap de Desarrollo

## Fase 01: Auditoría inicial — realizada ✅

**Objetivo**: Inspección completa del repositorio, análisis de dependencias, identificación de componentes y diferenciación de datos simulados vs. implementados.

### Tareas completadas
- [x] Inspección completa del repositorio
- [x] Análisis de package.json y dependencias
- [x] Identificación de componentes y flujos de navegación
- [x] Differenciación de datos simulados vs. implementados
- [x] Identificación de problemas de organización
- [x] Documentación de stack tecnológico
- [x] Creación de 6 documentos de documentación en docs/
- [x] Actualización de AGENTS.md con reglas de desarrollo

### Estado: ✅ Complegada
### Prioridad: Alta

---

## Fase 02: Requerimientos — decisiones aprobadas, documentación consolidada ✅

**Objetivo**: Consolidar los requerimientos funcionales y reglas de negocio aprobadas, crear documentación REQUIREMENTS.md y ARCHITECTURE.md, y establecer la base para el desarrollo estructurado.

### Tareas principales (constate completadas)
- [x] Crear docs/REQUIREMENTS.md con requerimientos funcionales y reglas de negocio
- [x] Crear docs/ARCHITECTURE.md con arquitectura general y organización modular
- [x] Validar las 10 decisiones funcionales aprobadas contra los requerimientos
- [x] Definir roles y permisos preliminares
- [x] Establecer criterios de aceptación para el MVP inicial
- [x] Documentar decisiones comerciales pendientes

### Objetivo de la fase
Consolidar la documentación técnica y funcional necesaria antes de iniciar el refactorización modular y la conexión API.

### Criterios de aceptación
- [ ] docs/REQUIREMENTS.md creado con todos los requerimientos funcionales
- [ ] docs/ARCHITECTURE.md creado con arquitectura general definida
- [ ] Las 10 decisiones funcionales están registradas y validadas
- [ ] Roles y permisos preliminares definidos
- [ ] Criterios de aceptación del MVP documentados
- [ ] Decisiones pendientes identificadas y priorizadas

### Resultado esperado
Documentación completa que guíe las fases siguientes sin ambigüedades sobre el alcance, funcionalidades incluidas y excluidas, y la arquitectura objetivo.

### Estado actualizado: Fase 02 consolidada documentalmente ✅

---

## Fase 03: Arquitectura — propuesta definida y corregida ✅

**Objetivo**: Definir y documentar la arquitectura modular objetivo, arquitectura multi-tenant y modelo conceptual de usuarios y membresías.

### Tareas principales (corregidas y completadas)
- [x] Definir arquitectura modular por funcionalidades
- [ ] Documentar separación de responsabilidades (components, features, hooks, lib, etc.)
- [x] Definir arquitectura multi-tenant con aislamiento de datos usando nomenclatura exclusiva (salons, salon_id, salon_members, branches, branch_members)
- [x] Modelar concepto de usuarios y memberships
- [x] Definir flujo de reserva transaccional
- [ ] Establecer políticas de seguridad y RLS (documentado conceptualmente, SQL en fase posterior)
- [x] Documentar autenticación y autorización

### Objetivo de la fase
Tener una arquitectura completamente definida y documentada que sirva como guía para el desarrollo implementación en fases posteriores.

### Criterios de aceptación
- [ ] docs/ARCHITECTURE.md creado con arquitectura completa y corregida
- [ ] Arquitectura multi-tenant definida conceptualmente con nomenclatura correcta
- [ ] Modelo de usuarios y memberships propuesto
- [ ] Flujo de reserva transaccional documentado
- [ ] Políticas de seguridad y RLS definidas conceptualmente
- [ ] Separación de responsabilidades clara

### Resultado esperado
Documento de arquitectura que especifique cómo se organizará el código, cómo funcionará el multi-tenant y los patrones a seguir en implementación.

### Estado actualizado: Fase 03 consolidada documentalmente ✅

---

## Fase 04: Entorno de desarrollo — configurado ✅

**Objetivo**: Entorno de desarrollo configurado con React 19, TypeScript, Vite 8 y Tailwind CSS 4.

### Estado: ✅ Configurado
### Prioridad: Alta

### Tareas completadas
- [x] React 19 instalado y funcional
- [x] TypeScript configurado con modo estricto
- [x] Vite 8 con plugins de Figma Make
- [x] Tailwind CSS 4 integrado
- [x] pnpm como gestor de paquetes
- [x] oxfmt para formateo de código
- [x] Figma Make plugins conservados en vite.config.ts
- [x] Estructura de directorios inicial
- [x] Documentación inicial en docs/

---

## Fase 04.1: Restauración del frontend — realizada ✅

**Objetivo**: Frontend restaurado desde Figma Make (commit f3ba7d3).

### Estado: ✅ Realizada
### Prioridad: Alta

### Tareas completadas
- [x] Frontend restaurado desde commit f3ba7d3
- [x] En esa etapa, src/App.tsx contenía el frontend restaurado
- [x] Todos los componentes visuales intactos
- [x] Diseño visual sin modificaciones
- [x] Hot reload funcionando

---

## Fase 04.2: Versionado en GitHub — realizado ✅

**Objetivo**: Versionado en GitHub con rama docs/consolidate-project y commit f3ba7d3.

### Estado: ✅ Realizado
### Prioridad: Alta

### Tareas completadas
- [x] Rama docs/consolidate-project creada
- [x] Commit f3ba7d3 "fix: restore original Figma frontend"
- [x] Commit 7fd1b02 "feat: initial commit - peluqueria make app"
- [x] Commit 00db6f4 "feat: initial commit - peluqueria make app"
- [x] Historial de commits documentado

---

## Fase 04.3: Consolidación documental — realizada ✅

**Objetivo**: Consolidar documentación existente.

### Estado: ✅ Realizada

### Tareas completadas
- [x] Actualizar docs/PROJECT_CONTEXT.md con objetivo, público objetivo, modelo multi-tenant y 10 decisiones
- [x] Actualizar docs/CURRENT_STATE.md con estado real del repositorio y funcionalidades verificadas
- [x] Actualizar docs/TECH_STACK.md con tecnologías instaladas y propuestas
- [x] Actualizar docs/ROADMAP.md con fases ordenadas y criterios de aceptación

---

## Fase 04.4: Correcciones documentales 📝

**Objetivo**: Corregir contradicciones detectadas mediante revisión externa de documentos publicados.

### Tareas principales
- [x] AGENTS.md: Eliminar referencias a src/api/index.ts, hooks inexistentes, fallbacks automáticos, lista de archivos autorizados, servidor iniciado automáticamente, pnpm type-check. Comandos reales: pnpm dev, pnpm build, pnpm exec tsc --noEmit, pnpm run format.
- [x] ARCHITECTURE.md: Corregir datos simulados (src/data.ts, sin capa API, sin fallback automático en producción). Multi-tenant: nomenclatura exclusiva (salons→salons, saloon→salon, saloon_members→salon_members). Eliminar ejemplos SQL RLS incompletos. Autenticación: no roles en profiles, diferenciar identidad/sesión/membresía/autorización. Reservas: operación atómica, PostgreSQL constraints, no campo general de disponibilidad. MVP: incluir autenticación, aislamiento multi-tenant, gestión peluquerías, roles, servicios, profesionales, horarios, reservas con/sin cuenta, cancelaciones, agenda admin, gestión clientes. Eliminar restricciones temporales de Fase 04.3.
- [x] REQUIREMENTS.md: Documentar el manejo seguro de errores y la separación entre demo y producción. Eliminar AC-02. Sustituir AC-05 por auth/autorización verificada desde backend. Eliminar objetivos numéricos no aprobados. Diferenciar 5 roles aprobados del visitante invitado. Marcar políticas pendientes. Incorporar activación/desactivación tienda por peluquería. Incorporar cancelaciones y reprogramaciones. Incorporar gestión sucursales y horarios. Incorporar autenticación y multi-tenant. Corregir fila cliente invitado.
- [x] TECH_STACK.md: Differenciar versiones package.json vs pnpm-lock.yaml. No presentar plugins vite.config.ts como dependencias instaladas. Usar fases de incorporación de ROADMAP.md. No describir TypeScript estricto sin revisar tsconfig.json.
- [x] ROADMAP.md: Actualizar estado de documentos creados. Fases 02 y 03 como consolidadas documentalmente. Eliminar tareas pendientes realizadas. Registrar Fase 04.4 como corrección documental. Mantener Fase 05 como próxima etapa. No cambiar alcance funcional aprobado.

### Objetivo de la fase
Corregir las contradicciones detectadas en los documentos publicados y asegurar consistencia en toda la documentación antes de proseguir con la implementación en fases posteriores.

### Criterios de aceptación
- [ ] AGENTS.md corregido con todas las instrucciones solicitadas
- [ ] ARCHITECTURE.md corregido con puntos específicos solicitados
- [ ] REQUIREMENTS.md corregido con modificaciones solicitadas
- [ ] TECH_STACK.md diferenciado versiones y fases
- [ ] ROADMAP.md estado actualizado y fase 04.4 registrada

### Resultado esperado
Repositorio con toda la documentación consistente, corregida y lista para la Fase 05 (refactorización modular).

---

## Fase 05 — Refactorización modular integrada en main

La auditoría externa precedió a la integración en `main`. El commit `0de7585` sirve como base de la Fase 06. Los módulos extraídos conservan el frontend original como referencia funcional y la capa API queda pendiente.

- **05.11 — Saneamiento y transición a Codex.** Corrección de TS2554 en la galería y restauración de menú móvil, íconos, métricas y presentación pública.
- **05.12 — Verificación funcional.** Carrito y panel comprobados en Firefox a 1440 y 390 px. La comprobación desde un teléfono físico queda pendiente.
- **05.13 — Stock del carrito.** Límite por producto, controles deshabilitados al alcanzar el máximo y verificación de estado, eventos y renderizado en Node.

## Fase 06 — Infraestructura del frontend

| Etapa | Alcance | Estado |
|---|---|---|
| 06.1 — Entorno reproducible | Fijar Node y pnpm y verificar la instalación con lockfile congelado, TypeScript y build. | Verificada localmente |
| 06.2 — Scripts de calidad e integración continua | Comprobaciones centralizadas y workflow con instalación reproducible. | Verificada localmente y en GitHub Actions. |
| 06.3.1 — Vitest y pruebas unitarias | Configurar Vitest y cubrir la lógica del carrito y el formato monetario. | Verificada localmente |
| 06.3.2 — React Testing Library y pruebas de componentes | Verificar carrito, reserva, encabezado, panel e integración del sitio en jsdom. | Verificada localmente |
| 06.3.3 — Playwright y pruebas E2E | Comprobar recorridos del frontend en Chromium de escritorio y móvil. | Verificada localmente, con limitaciones responsive del panel documentadas |
| 06.3.4 — Referencia visual en escritorio y móvil | Generar y comprobar las referencias candidatas y el diagnóstico del panel móvil. | Verificación local realizada y referencias de escritorio y móvil aprobadas por el propietario en `e133e42`. |
| 06.3.5 — Integración de pruebas en CI | Incorporar al workflow las pruebas verificadas. | Completada y verificada localmente y en GitHub Actions (`af85954`) |
| 06.4 — Migración de metadatos y recursos estáticos | Migrar título, idioma, descripción, favicon, Open Graph e indexación. Verificar las rutas de recursos y la base de publicación. | Implementada y verificada localmente: `check`, Vitest, E2E, build y preview con las configuraciones `FIGMA_PUBLIC_URL=/casa-alba` y `FIGMA_PUBLIC_URL=/casa-alba/`, navegando en ambos casos a `/casa-alba/`. Se conservan el favicon provisional y la indexación restringida; `og:image` y canonical quedan pendientes. |
| 06.4.1 — Gobernanza y seguridad | Verificar la protección de `main` y documentar el manejo de variables privadas y el flujo de entrega de Orca. | Controles y flujo de entrega documentados. La integración del cierre queda sujeta a CI, revisión independiente y merge del propietario. [Evidencias y pendientes](CURRENT_STATE.md#gobernanza-y-seguridad-0641). |
| 06.5 — Independización de Figma Make | Verificar la paridad de build y preview con Vite estándar y retirar la configuración de Make. | Integrada en `main` mediante el PR #9 con CI aprobada. Verificada en `/` y `/casa-alba/` con paridad binaria y compatibilidad `FIGMA_*`. El propietario aprobó las referencias de escritorio y móvil de `e133e42`. [Evidencias](CURRENT_STATE.md#independización-de-figma-make-065). |
| 06.6 — React Router | Incorporar rutas y preservar enlaces y flujos existentes. | Pendiente |
| 06.7 — TanStack Query | Definir el contrato de datos y los estados de carga y error. | Pendiente |
| 06.8 — Zod y React Hook Form | Incorporar esquemas y validación de formularios. | Pendiente |
| 06.9 — Variables de entorno y configuración segura | Revisar variables públicas, configuración privada e ignorados. | Pendiente |
| 06.10 — Auditoría final e integración | Verificar la paridad del frontend y revisar la rama antes de integrarla. | Pendiente |

### 06.6 — Rutas del frontend de demostración

React Router usa el historial del navegador para el sitio público (`/`) y el panel de demostración (`/admin`). El prefijo se deriva de `BASE_URL` de Vite. Con base `/casa-alba/`, las rutas son `/casa-alba/` y `/casa-alba/admin`. Las anclas siguen perteneciendo al sitio público y los accesos existentes al panel agregan una entrada al historial. En móvil se puede volver con el historial del navegador, ya que el control de regreso del panel está en el lateral de escritorio.

En un host estático, serví primero los archivos existentes y reescribí las solicitudes de navegación a `/admin` hacia `/index.html` con respuesta 200 y sin redirección. Con base `/casa-alba/`, reescribí `/casa-alba/admin` hacia `/casa-alba/index.html`. El directorio correspondiente debe servir `assets/`, `images/`, `favicon.png` y `robots.txt` con sus tipos de contenido habituales. Conservá las respuestas 404 de los recursos faltantes.

---

## Hitos y Fechas Estimadas

| Fase | Nombre | Estado | Prioridad |
|------|--------|--------|-----------|
| 01 | Auditoría inicial | ✅ Complegada | Alta |
| 02 | Requerimientos | ✅ Consolidada documentalmente | Alta |
| 03 | Arquitectura | ✅ Consolidada documentalmente | Alta |
| 04 | Entorno de desarrollo | ✅ Configurado | Alta |
| 04.1 | Restauración frontend | ✅ Realizada | Alta |
| 04.2 | Versionado GitHub | ✅ Realizado | Alta |
| 04.3 | Consolidación documental | ✅ Realizada | Alta |
| 04.4 | Correcciones documentales | ✅ Realizada | Alta |
| 05 | Refactorización modular | Integrada en main | Alta |
| 05.1-05.6 | Extracción de componentes | ✅ Realizada | Alta |
| 05.7 | Separación tipos y datos | ✅ Realizada | Alta |
| 05.8 | Auditoría integral | ✅ Realizada | Alta |
| 05.9 | Problemas preexistentes detectados | ✅ Realizada | Alta |
| 05.10 | Correcciones finales | ✅ Realizada | Alta |
| 06 | Infraestructura del frontend | En curso | Alta |
| 07 | Skills, MCP y calidad | ⏳ Pendiente | Media |
| 08 | Diseño base de datos | ⏳ Pendiente | Alta |
| 09 | Backend, auth y seguridad | ⏳ Pendiente | Alta |
| 10 | Motor reservas | ⏳ Pendiente | Alta |
| 11 | Panel administrativo | ⏳ Pendiente | Media |
| 12 | Comercio y pagos | ⏳ Pendiente | Media/Baja |
| 13 | Testing y optimización | ⏳ Pendiente | Media/Baja |
| 14 | Despliegue y lanzamiento | ⏳ Pendiente | Alta |
| 15 | Evolución comercial | ⏳ Pendiente | Media/Baja |

---

## Recursos y Decisiones Críticas

### Decisiones Arquitectónicas Notables

1. **API Mock First (corregido)**: La documentación ahora distingue claramente entre datos mock en desarrollo y datos reales en producción. Fallback automático prohibido en entorno production.

2. **Nomenclatura multi-tenant (corregida)**: Uso exclusivo de `salons`, `salon_id`, `salon_members`, `branches` y `branch_members`. Eliminado `saloons`, `saloon_id`, `saloon_members`.

3. **Arquitectura modular (reafirmada)**: Cada módulo tiene responsabilidad única. Sin duplicación de lógica.

4. **Autenticación diferenciada (corregida)**: Separación clara de identidad (`auth.uid()`), sesión (JWT), membresía (`salon_members`/`branch_members`) y autorización (RLS policies).

5. **Reserva transaccional (corregida)**: Operación atómica con restricciones PostgreSQL, no campos de disponibilidad generalizados.
