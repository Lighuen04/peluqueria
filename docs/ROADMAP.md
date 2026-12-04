# Proyecto Casa Alba - Roadmap de Desarrollo

## Fase 01: Auditoría inicial — realizada ✅

**Objetivo**: Inspección completa del repositorio, análisis de dependencias, identificación de componentes y diferenciación de datos simulados vs. implementados.

### Tareas completadas
- [x] Inspección completa del repositorio
- [x] Análisis de package.json y dependencias
- [x] Identificación de componentes y flujos de navegación
- [x] Differenciación de datos simulados vs. implementados
- [x] Identificación de problemas de organización
- [x] Documentación de stack tecnológico
- [x] Creación de 4 documentos de documentación en docs/
- [x] Actualización de AGENTS.md con reglas de desarrollo

### Estado: ✅ Complegada
### Prioridad: Alta (actual)

---

## Fase 02: Requerimientos — decisiones aprobadas, documentación por consolidar

**Objetivo**: Consolidar los requerimientos funcionales y reglas de negocio aprobadas, crear documentación Requirements y Architecture, y establecer la base para el desarrollo estructurado.

### Tareas principales
- [ ] Crear docs/REQUIREMENTS.md con requerimientos funcionales y reglas de negocio
- [ ] Crear docs/ARCHITECTURE.md con arquitectura general y organización modular
- [ ] Validar las 10 decisiones funcionales aprobadas contra los requerimientos
- [ ] Definir roles y permisos preliminares
- [ ] Establecer criterios de aceptación para el MVP inicial
- [ ] Documentar decisiones comerciales pendientes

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

---

## Fase 03: Arquitectura — propuesta definida, documentación por consolidar

**Objetivo**: Definir y documentar la arquitectura modular objetivo, arquitectura multi-tenant y modelo conceptual de usuarios y membresías.

### Tareas principales
- [ ] Definir arquitectura modular por funcionalidades
- [ ] Documentar separación de responsabilidades (components, features, hooks, lib, etc.)
- [ ] Definir arquitectura multi-tenant con aislamiento de datos
- [ ] Modelar concepto de usuarios y memberships
- [ ] Definir flujo de reserva transaccional
- [ ] Establecer políticas de seguridad y RLS
- [ ] Documentar autenticación y autorización

### Objetivo de la fase
 Tener una arquitectura completamente definida y documentada que sirva como guía para el desarrollo implementación en fases posteriores.

### Criterios de aceptación
- [ ] docs/ARCHITECTURE.md creado con arquitectura completa
- [ ] Arquitectura multi-tenant definida conceptualmente
- [ ] Modelo de usuarios y memberships propuesto
- [ ] Flujo de reserva transaccional documentado
- [ ] Políticas de seguridad y RLS definidas
- [ ] Separación de responsabilidades clara

### Resultado esperado
Documento de arquitectura que especifique cómo se organizará el código, cómo funcionará el multi-tenant y los patrones a seguir en implementación.

---

## Fase 04: Entorno de desarrollo — configurado ✅

**Objetivo**: Entorno de desarrollo configurado con React 19, TypeScript, Vite 8 y Tailwind CSS 4.

### Estado: ✅ Configurado
### Prioridad: Alta

### Tareas completadas
- [x] React 19 instalado y funcional
- [x] TypeScript 5.7 configurado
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
- [x] src/App.tsx contiene el frontend Figma Make restaurado
- [x] Todos los componentes visuales intactos
- [x] Diseño visual sin modificaciones
- [x] Hot reload funcionando en puerto 8443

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

## Fase 04.3: Consolidación documental — fase actual 📋

**Objetivo**: Consolidar documentación existente, crear REQUIREMENTS.md y ARCHITECTURE.md, y preparar el proyecto para la refactorización modular.

### Tareas principales
- [x] Actualizar docs/PROJECT_CONTEXT.md con objetivo, público objetivo, modelo multi-tenant y 10 decisiones
- [x] Actualizar docs/CURRENT_STATE.md con estado real del repositorio y funcionalidades verificadas
- [x] Actualizar docs/TECH_STACK.md con tecnologías instaladas y propuestas
- [x] Actualizar docs/ROADMAP.md con fases ordenadas y criterios de aceptación
- [ ] Crear docs/REQUIREMENTS.md con requerimientos funcionales y reglas de negocio
- [ ] Crear docs/ARCHITECTURE.md con arquitectura general y organización modular

### Objetivo de la fase
Consolidar toda la documentación en el estado actual y crear los dos documentos nuevos REQUIREMENTS.md y ARCHITECTURE.md.

### Criterios de aceptación
- [ ] docs/PROJECT_CONTEXT.md actualizado y completo
- [ ] docs/CURRENT_STATE.md actualizado y completo
- [ ] docs/TECH_STACK.md actualizado y completo
- [ ] docs/ROADMAP.md actualizado con todas las fases
- [ ] docs/REQUIREMENTS.md creado nuevo
- [ ] docs/ARCHITECTURE.md creado nuevo

### Resultado esperado
Repositorio con documentación consolidada y lista para la Fase 05 (refactorización modular).

---

## Fase 05: Refactorización modular

**Objetivo**: Refactorizar el código fuente para adoptar arquitectura modular por funcionalidades.

### Tareas
1. [ ] Módulo API layer con hooks personalizados
2. [ ] Módulo types con tipos centralizados
3. [ ] Módulo hooks (useServiceData, useProductData, etc.)
4. [ ] Módulo componentes UI y layout
5. [ ] Módulo routes y navegación
6. [ ] Módulo lib utilitarios

### Criterios de aceptación
- [ ] Código reorganizado en módulos por funcionalidad
- [ ] Components consumen datos mediante hooks API
- [ ] No hay imports directos a data.ts desde components
- [ ] Estructura preparada para futura integración Supabase

---

## Fase 06: Infraestructura del frontend, rutas y librerías

**Objetivo**: Agregar React Router, TanStack Query y otras librerías al frontend.

### Tareas
1. [ ] Instalar y configurar React Router
2. [ ] Configurar TanStack Query con QueryClientProvider
3. [ ] Agregar rutas públicas vs. protegidas
4. [ ] Migrar hooks personales a TanStack Query donde apropiado
5. [ ] Configurar navegación profunda (/servicios, /productos, /admin)

### Criterios de aceptación
- [ ] React Router instalado y configurado
- [ ] Navegación entre rutas funcional
- [ ] TanStack Query provee datos con cacheo
- [ ] Rutas protegidas requieren autenticación

---

## Fase 07: Skills, MCP y herramientas de calidad

**Objetivo**: Configurar herramientas de calidad, skills MCP y testing.

### Tareas
1. [ ] Configurar ESLint y/o oxfmt
2. [ ] Configurar Vitest para unit tests
3. [ ] Configurar Playwright para E2E tests
4. [ ] Crear skills MCP si es necesario
5. [ ] Agregar scripts de quality a package.json

### Criterios de aceptación
- [ ] Herramientas de quality configuradas
- [ ] pnpm format funciona sin errores
- [ ] Tests unitarios básicos creados
- [ ] Configuración de MCP servers si aplica

---

## Fase 08: Diseño de base de datos

**Objetivo**: Diseñar esquema SQL para Supabase/PostgreSQL.

### Tareas
1. [ ] Definir tablas: services, professionals, products, appointments, gallery, social_links
2. [ ] Configurar RLS (Row Level Security) policies
3. [ ] Definir relaciones entre tablas
4. [ ] Crear migraciones iniciales
5. [ ] Definir tipos TypeScript desde el esquema SQL

### Criterios de aceptación
- [ ] Esquema SQL definido para todas las tablas
- [ ] Policies de RLS configuradas
- [ ] Relaciones (foreign keys) establecidas
- [ ] Types generados y consistentes

---

## Fase 09: Backend, autenticación y seguridad

**Objetivo**: Implementar Supabase Auth, configurar backend y seguridad.

### Tareas
1. [ ] Crear proyecto Supabase
2. [ ] Configurar Supabase Auth (email/password, social)
3. [ ] Implementir cliente Supabase en frontend
4. [ ] Proteger rutas del panel admin
5. [ ] Configurar RLS policies por rol
6. [ ] Implementar flujo login/logout

### Criterios de aceptación
- [ ] Proyecto Supabase creado y accesible
- [ ] Auth funcional (login/logout)
- [ ] Rutas admin protegidas
- [ ] RLS policies aplicadas correctamente
- [ ] Cliente Supabase integrado en App.tsx

---

## Fase 10: Motor de reservas

**Objetivo**: Motor de reservas transaccional con prevención de superposiciones.

### Tareas
1. [ ] Crear reserva mediante operaciones transaccionales
2. [ ] Prevenir reservas superpuestas incluso concurrentes
3. [ ] Validar disponibilidad de profesionales por fecha/horario
4. [ ] Flujo: servicio → profesional → fecha/hora → confirmación
5. [ ] Manejo de reservas de invitados (sin cuenta)

### Criterios de aceptación
- [ ] Reserva crea registro en base de datos
- [ ] No permite superposición de horarios para un profesional
- [ ] Validación concurrente segura
- [ ] Confirmación generada con ID de reserva
- [ ] Flujo de invitado funcional

---

## Fase 11: Panel administrativo

**Objetivo**: Panel admin completo con autenticación, roles y gestión.

### Tareas
1. [ ] Panel con vista de resumen, agenda, clientes, servicios, productos, configuración
2. [ ] Estadísticas en tiempo real
3. [ ] Alertas de inventario y próximos turnos
4. [ ] Gestión de usuarios y roles
5. [ ] Botón "Ver sitio público" que hace logout

### Criterios de aceptación
- [ ] Panel visible solo para usuarios autenticados con rol admin
- [ ] Todas las secciones renderizan con datos reales
- [ ] Estadísticas actualizadas
- [ ] Botón logout funcional
- [ ] Acceso denegado para roles no autorizados

---

## Fase 12: Comercio electrónico, inventario y pagos

**Objetivo**: Tienda de productos con stock, carrito y integración Mercado Pago.

### Tareas
1. [ ] Catálogo de productos con stock en tiempo real
2. [ ] Carrito de compras con localStorage o backend
3. [ ] Integración Mercado Pago API
4. [ ] Proceso de pago y generacion de recibos
5. [ ] Alertas de stock bajo (< 5 unidades)
6. [ ] Entrega por retiro en local solo

### Criterios de aceptación
- [ ] Productos muestran stock actualizado
- [ ] Carrito agrega/quita items correctamente
- [ ] Pago con Mercado Pago procesa transacción
- [ ] Recibo/factura generado post-pago
- [ ] Stock < 5 muestra advertencia visual

---

## Fase 13: Testing, seguridad y optimización

**Objetivo**: Testing formal, seguridad hardening y optimizaciones.

### Tareas
1. [ ] Vitest para unit tests de hooks y componentes
2. [ ] Playwright para E2E tests de flujos críticos
3. [ ] Testing de reserva, carrito, admin login
4. [ ] Security hardening (headers, CSP, etc.)
5. [ ] Optimizaciones de performance (code splitting, lazy loading)
6. [ ] Memoización donde corresponda

### Criterios de aceptación
- [ ] Suite de unit tests passing (>80% coverage)
- [ ] E2E tests para reserva y login completos
- [ ] Headers de seguridad configurados
- [ ] Performance metrics dentro de límites

---

## Fase 14: Despliegue y lanzamiento

**Objetivo**: Desplegar en producción (Vercel/Netlify) y lanzar al público.

### Tareas
1. [ ] Configurar build de producción (`vite build`)
2. [ ] Desplegar en Vercel o Netlify
3. [ ] Configurar dominio personalizado
4. [ ] Configurar variables de entorno para producción
5. [ ] Monitoreo y analytics iniciales
6. [ ] Plan de rollback y mantenimiento

### Criterios de aceptación
- [ ] Build de producción exitoso
- [ ] Aplicación desplegada y accesible
- [ ] Dominio configurado
- [ ] Variables de entorno production set
- [ ] Analytics iniciales configuradas

---

## Fase 15: Evolución comercial del SaaS

**Objetivo**: Evolución comercial continua, nuevas features y expansión.

### Tareas
1. [ ] Múltiples sucursales con configuración independiente
2. [ ] Notificaciones WhatsApp automáticas
3. [ ] Comisiones profesionales
4. [ ] Fidelización y programa de referidos
5. [ ] Expansión a nuevos mercados
6. [ ] Nuevas integraciones y APIs

### Criterios de aceptación
- [ ] Multi-tenant operativa con aislamiento de datos
- [ ] Notificaciones WhatsApp funcionales
- [ ] Cálculo y distribución de comisiones
- [ ] Programa de fidelización activo
- [ ] Nuevo mercado incorporado

---

## Hitos y Fechas Estimadas

| Fase | Nombre | Estado | Prioridad |
|------|--------|--------|-----------|
| 01 | Auditoría inicial | ✅ Complegada | Alta (actual) |
| 02 | Requerimientos | ⏳ Pendiente | Alta |
| 03 | Arquitectura | ⏳ Pendiente | Alta |
| 04 | Entorno de desarrollo | ✅ Configurado | Alta |
| 04.1 | Restauración frontend | ✅ Realizada | Alta |
| 04.2 | Versionado GitHub | ✅ Realizado | Alta |
| 04.3 | Consolidación documental | 📋 En curso | Alta |
| 05 | Refactorización modular | ⏳ Pendiente | Alta |
| 06 | Rutas y librerías | ⏳ Pendiente | Alta |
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

1. **API Mock First**: La capa `src/api/index.ts` está diseñada para funcionar siempre, ya sea con backend real o mocks. Esto asegura que el desarrollo never se bloquee.

2. **Hooks Personalizados**: `useServiceData`, `useProductData`, etc. en App.tsx proveen la abstracción necesaria para cambiar de mock a real sin tocar componentes.

3. **Figma Make Compatible**: Todos los cambios mantienen los plugins de Figma Make en vite.config.ts intactos.

4. **Sin Breaking Changes**: Cada fase está diseñada para no romper la funcionalidad existente.

### Dependencias Fijas (No Tocar en Fase Actual)
- `react`: ^19.0.0
- `react-dom`: ^19.0.0
- `vite`: ^8.1.7
- `tailwindcss`: ^4.0.0
- `@tailwindcss/vite`: ^4.0.0
- `typescript`: ^5.7.0

### Tecnologías a Agregar Después
- Supabase (Fase 03)
- React Router (Fase 06)
- TanStack Query (Fase 06)
- Mercado Pago SDK (Fase 12)
- Vitest (Fase 13)
- Playwright (Fase 13)

### Checklist de Verificación por Fase

#### ✅ Fase 01 Complegados
- [x] docs/PROJECT_CONTEXT.md creado
- [x] docs/CURRENT_STATE.md creado
- [x] docs/TECH_STACK.md creado
- [x] docs/ROADMAP.md creado
- [x] AGENTS.md actualizado con nuevas reglas
- [x] src/types.ts creado (migración de data.ts)
- [x] src/api/index.ts creado (módulo API con mocks)
- [x] .env.example creado
- [x] Sin modificaciones en diseño visual
- [x] Sin nuevas dependencias instaladas
- [x] Sin backend real creado

#### ⏳ Próximo: Fase 02
- [ ] Crear docs/REQUIREMENTS.md
- [ ] Crear docs/ARCHITECTURE.md
- [ ] Consolidar requerimientos funcionales
- [ ] Definir roles y permisos

#### 📋 Fase 04.3 Actual
- [x] PROJECT_CONTEXT.md actualizada
- [x] CURRENT_STATE.md actualizada
- [x] TECH_STACK.md actualizada
- [x] ROADMAP.md actualizada
- [ ] REQUIREMENTS.md por crear
- [ ] ARCHITECTURE.md por crear