# ARCHITECTURE.md — Casa Alba SaaS

## Arquitectura General

### Arquitectura Modular por Functionalidades

La aplicación sigue una arquitectura modular organizada por funcionalidades, no por tipos de archivo. Esto permite agregar, modificar o reemplazar funcionalidades completas sin afectar otras áreas del códigobase.

#### Capas y Ubicaciones

```
src/
  features/             # Features completas (booking, cart, admin, products)
    booking/
    cart/
    admin/
    products/
  components/
    ui/                 # Componentes UI genéricos (buttons, inputs, icons, etc.)
    layout/             # Layouts de página (header, footer, sidebar, main)
  pages/                # Páginas completas (Home, Services, Products, AdminPanel)
  hooks/                # Hooks personalizados (useServiceData, useProductData, etc.)
  lib/                  # Utilidades y helpers formateo, validación, etc.
  types/                # Tipos TypeScript centralizados (service.types, product.types, etc.)
  api/                  # Capa de abstracción API (mock + real fallback)
    index.ts
  routes/               # Definición de rutas y navegación
  utils/                # Utilidades generales
  App.tsx               # Componente raíz, estado global y routing
  main.tsx              # Entry point de React
  index.css             # Estilos globales + Tailwind v4

docs/
  REQUIREMENTS.md       # Requerimientos funcionales y reglas de negocio
  ARCHITECTURE.md       # Este documento
```

### Principios Aplicados

- **SOLID**: Cada módulo tiene una responsabilidad única. Single Responsibility Principle aplicado a components y hooks.
- **DRY**: No duplicar lógica de formateo, validación o llamadas API. Las utilidades van en `lib/` y `hooks/`.
- **KISS**: Soluciones simples primero. Arquitectura compleja solo cuando la simple no cubra la necesidad.
- **YAGNI**: No implementar funcionalidades que no sean necesarias para el MVP actual (ej. comisiones profesionales, multi-tenant completo, notificaciones WhatsApp).

### Stack Tecnológico Objetivo

| Capa | Tecnología | Propósito |
|------|------------|-----------|
| UI | React 19 | Biblioteca de interfaces |
| Typing | TypeScript 5.7 | Tipado estricto y seguridad |
| Build | Vite 8 | Dev server y build production |
| Styling | Tailwind CSS 4 | Utility-first CSS |
| Estado | Hooks personalizados + futura TanStack Query | Fetching y caché de datos |
| Enrutamiento | React Router (fase 06+) | Navegación profunda y rutas protegidas |
| Backend | Supabase/PostgreSQL (fase 03+) | Base de datos, auth y almacenamiento |
| Formularios | React Hook Form + Zod (fase 05+) | Gestión y validación de formularios |
| Pagos | Mercado Pago SDK (fase 12+) | Procesamiento de pagos |

### Separación de Responsabilidades

#### features/
- Contiene features completas y autónomas (booking, cart, admin, products)
- Cada feature tiene sus propios components, hooks, types y logic
- Fácil de reemplazar o extender independientemente

#### components/ui/
- Componentes UI genéricos y reutilizables (Button, Input, Icon, Modal, etc.)
- No contienen lógica de negocio específica
- Reciben datos props y emiten eventos
- Componen con Tailwind CSS utility classes

#### components/layout/
- Layouts de página completas (header, footer, sidebar, main content area)
- Estructura visual coherente en todas las páginas
- Pueden contener componentes de navegación y header/footer

#### hooks/
- Hooks personalizados que encapsulan lógica reutilizable
- `useServiceData` - fetching y estado de servicios
- `useProductData` - fetching y estado de productos
- `useBookingForm` - lógica del formulario de reserva
- `useCart` - gestión del carrito de compras
- `useAdminPanel` - estado y lógica del panel de administración

#### lib/
- Utilidades puras y helpers
- Formateo de fechas, precios, números
- Funciones de validación independientes de React
- helpers de string, date functions, format functions

#### types/
- Definiciones TypeScript centralizadas e interfaces
- Service types, Professional types, Product types, Appointment types
- Single source of truth para tipos de datos
- Importados por hooks, components y api layer

#### api/
- Capa de abstracción para fetching de datos
- Fallback automático a mocks cuando backend no está disponible
- Mismo interfaz independientemente de source de datos (mock o real)
- Métodos: getAll(), getById(), create(), update(), delete() por recurso

#### routes/
- Definición de rutas de la aplicación
- Rutas públicas (site público, reservas de invitado)
- Rutas protegidas (panel de administración)
- Rutas de auth (login, logout, registro)
- Nombradas y con metadatos de permiso

#### utils/
- Utilidades generales usadas en múltiples lugares
- Debounce, throttle functions
- Formateo auxiliar
- Validaciones auxiliares

### Arquitectura Multi-Tenant

#### Modelo Conceptual

```
auth.users                      # Usuarios de Supabase Auth
profiles                        # Perfiles extendidos (rol, nombre, etc.)
saloons                         # Peluquerías/tenants (nombre, configuración, horario)
salon_members                   # Miembros de cada peluquería (user_id, saloon_id, rol)
branches                        # Sucursales dentro de cada peluquería
branch_members                  # Miembros de cada sucursal (user_id, branch_id, rol)
services                        # Servicios (nombre, precio, duración, categoría - FK: saloon_id)
professionals                   # Profesionales (nombre, rol, especialidad - FK: branch_id o saloon_id)
products                        # Productos (nombre, precio, stock - FK: saloon_id o global)
appointments                    # Reservas (user_id, service_id, professional_id, branch_id, saloon_id)
gallery                         # Imágenes de portafolio - FK: saloon_id
social_links                    # Enlaces sociales - FK: saloon_id
```

#### Aislamiento de Datos

- **Row Level Security (RLS)**: Cada tabla tiene policies que restrictan el acceso por `saloon_id` o `branch_id`.
- **Verificación de identidad**: `auth.uid()` identifica al usuario autenticado; se compara con `saloon_id`/`branch_id` asignado.
- **No confiar en IDs del frontend**: Los IDs de peluquería enviados por el frontend no son prueba de autorización. Se debe verificar desde el backend mediante `auth.uid()` y relaciones en PostgreSQL.
- **Múltiples sucursales por peluquería**: Una misma peluquería puede tener múltiples `branches`, cada una con su propio `branch_members` y configuración independiente.

#### Asignaciones Independientes

- Un usuario puede pertenecer a múltiples `saloons` mediante `salon_members`.
- Un usuario puede tener roles diferentes en diferentes `branches` mediante `branch_members`.
- Configuración independiente por `saloon`: precios, políticas de cancelación, requisitos de seña, horarios de atención.

#### Verificación de Membresías y Permisos

```sql
-- Example RLS policy for appointments table
CREATE POLICY "Users can view own appointments"
  ON appointments
  FOR SELECT
  TO authenticated
  USING (
    saloon_id = (SELECT saloon_id FROM saloon_members WHERE user_id = auth.uid())
  );

-- Example RLC policy for professionals
CREATE POLICY "Users can view own branch professionals"
  ON professionals
  FOR SELECT
  TO authenticated
  USING (branch_id = (SELECT branch_id FROM branch_members WHERE user_id = auth.uid()));
```

### Autenticación y Autorización

#### Flujo de Autenticación

1. **Login**: Usuario ingresa email/password en formulario de login
2. **Supabase Auth**: `supabase.auth.signInWithPassword()` verifica credenciales
3. **Session creation**: Si exitoso, se crea sesión JWT en `auth.users` y `profiles` table
4. **Session storage**: Token guardado en `localStorage` o `sessionStorage`
5. **Estado en frontend**: `App.tsx` gestiona estado `admin` basado en rol del usuario autenticado
6. **Protección de rutas**: Rutas admin verifican `auth.getSession()` antes de renderizar

#### Roles y Permisos

- **Roles definidos por membresía**: No roles hardcodeados en frontend, definidos en `profiles` o `salon_members` table
- **Verificación desde backend**: `auth.uid()` + RLS policies en PostgreSQL
- **No confiar en identificadores enviados por frontend**: El frontend puede enviar `saloon_id` pero debe verificarse desde `auth.uid()` en el backend
- **Múltiples roles por usuario**: Un usuario puede tener rol diferente en diferentes salons/branches

#### Flujo de Reserva Transaccional

```
PASO 1: Usuario selecciona servicio
  → Validar servicio existe y está activo
  → Guardar servicio seleccionado en estado local/temporal

PASO 2: Usuario selecciona profesional
  → Validar profesional está disponible en ese horario
  → Verificar profesional pertenece a misma peluquería/sucursal
  → Guardar profesional seleccionado en estado local/temporal

PASO 3: Usuario selecciona fecha y horario
  → Validar disponibilidad (no haya otra reserva superpuesta)
  → Verificar horario dentro de atención al público
  → Guardar fecha/hora seleccionada en estado local/temporal

PASO 4: Crear reserva (operación transaccional)
  → BEGIN transaction
  → INSERT INTO appointments (saloon_id, branch_id, user_id, service_id, professional_id, time, status)
  → UPDATE professionals SET availability = ... (si aplica)
  → COMMIT transaction
  → Return appointment confirmation con ID
  → ENROLL: Si falla cualquiera, ROLLBACK total

PASO 5: Confirmación al usuario
  → Mostrar confirmación con detalles (fecha, hora, servicio, profesional)
  → Opción de confirmación por WhatsApp (fase posterior)
  → Guardar en historial si usuario tiene cuenta
```

### Seguridad

#### Principio de Mínimo Privilegio

- Los usuarios solo pueden acceder a recursos que les corresponden por rol y asignación de saloon/branch
- Las RLS policies son la fuente única de verdad para autorización
- El frontend verifica permisos pero la decisión final es del backend/PostgreSQL

#### Validaciones desde Servidor

- **Precios**: Validar precios, descuentos y promociones desde el servidor antes de crear reserva o checkout
- **Stock**: Verificar stock en tiempo real antes de confirmar compra de productos
- **Disponibilidad**: Validar que el profesional esté disponible en el horario solicitado
- **Superposiciones**: Impedir reservas overlapping even with concurrent requests mediante transacciones con locking

#### Proteger Reservas Sin Cuenta

- Permitir reservas de invitados sin requerir cuenta de usuario
- Implementar limitaciones para prevenir abuso:
  - Máximo X reservas por hora por IP/dispositivo
  - Captcha o verificación en reservas de invitado
  - Links temporales de confirmación (válidos 24h)
  - No almacenar datos sensibles de tarjeta para reservas de invitado

#### Consultas Seguras

- **Crear reservas**: Siempre mediante operaciones transaccionales (BEGIN/COMMIT/ROLLBACK)
- **Cancelar/reprogramar**: Verificar que el usuario tenga permiso sobre la reserva (mismo saloon_members o es el profesional asignado)
- **Consultar reservas**: RLS policies determinan qué reservas ve cada usuario
- **Modificar precios o políticas**: Solo desde panel admin con rol dueño/Administrador

### Política de Datos Simulados

#### Estado Actual (Fase 04.3)

- Todos los datos provienen de `src/data.ts` con valores estáticos de demostración
- `src/api/index.ts` no existe; componentes importan directamente de `./data`
- Fallback automático: si no hay backend real, la app usa mocks por defecto
- La transición de mock a real se logra cambiando `VITE_API_BASE_URL` en `.env.local`

#### Cuando Exista Backend Real

- `VITE_API_BASE_URL` definido con URL del backend (Supabase REST API)
- Los hooks API consumen datos reales del backend
- Los mocks quedan como fallback si la llamada al backend falla
- Tipos TypeScript se generan desde el esquema SQL de Supabase
- La estructura de datos permanece compatible para minimizar cambios en components

#### Migración de Mock a Real

1. Definir esquema SQL en Supabase (tablas: services, professionals, products, appointments, etc.)
2. Generar types TypeScript desde el esquema SQL
3. Actualizar `src/api/index.ts` para apuntar a `VITE_API_BASE_URL`
4. Probar que components no requieren cambios (misma interfaz de datos)
5. Remover datos estáticos de `src/data.ts` o mantener como fallback
6. Verificar que `pnpm build` y `pnpm dev` funcionen con datos reales

### Alcance del MVP Inicial

El MVP inicial priorizará lo siguiente (en orden de importancia):

1. **Reservas** - Sistema completo de reservas en 3 pasos (servicio → profesional → horario)
2. **Disponibilidad** - Profesionales con horarios y disponibilidad visibles
3. **Profesionales** - Listado de barberos con información de contacto y especialidad
4. **Servicios** - Catálogo de servicios de corte y barbería con precios y duraciones
5. **Clientes** - Registro e historial de reservas para usuarios con cuenta
6. **Administración** - Panel básico con vista de día,Estadísticas y gestión de reservas

### Fuera del MVP Inicial

Los siguientes elementos se incorporarán posteriormente:

- **Comercio electrónico** - Tienda de productos con carrito y checkout (Fase 12)
- **Mercado Pago** - Integración de pagos con señas y pago completo (Fase 12)
- **Señas** - Pago anticipado configurable por peluquería (Fase posterior)
- **WhatsApp** - Notificaciones automáticas de reservas y confirmaciones (Fase posterior)
- **Comisiones profesionales** - Cálculo y distribución de comisiones a barberos (Fase posterior)
- **Fidelización** - Programa de referidos y clientes frecuentes (Fase posterior)
- **Múltiples sucursales** - Arquitectura multi-tenant completa con aislamiento de datos (Fase 08+)
- **Panel admin completo** - Con autenticación, roles y configuración por tenant (Fase 09+)
- **React Router** - Navegación profunda y rutas nombradas (Fase 06)
- **TanStack Query** - Fetching, caching y refetch automático (Fase 06)
- **Multi-tenant full** - Múltiples peluquerías independientes en misma app (Fase 08+)

## Organización de Recursos

### Documentos Creados/Actualizados en Esta Fase

- `docs/PROJECT_CONTEXT.md` - Contexto general, objetivos y 10 decisiones funcionales
- `docs/CURRENT_STATE.md` - Estado real del repositorio y funcionalidades verificadas
- `docs/TECH_STACK.md` - Tecnologías instaladas y propuestas
- `docs/ROADMAP.md` - Fases de desarrollo con criterios de aceptación
- `docs/REQUIREMENTS.md` - Requerimientos funcionales, reglas de negocio y criterios de aceptación **(CREADO EN ESTA FASE)**
- `docs/ARCHITECTURE.md` - Arquitectura general y organización modular **(CREADO EN ESTA FASE)**

### Archivos Modificados

- `AGENTS.md` - Reglas permanentes actualizadas para fase actual
- `CLAUDE.md` - Referencia a AGENTS.md

### Archivos Autorizados para Modificar

```text
AGENTS.md
CLAUDE.md
docs/PROJECT_CONTEXT.md
docs/CURRENT_STATE.md
docs/TECH_STACK.md
docs/ROADMAP.md
docs/REQUIREMENTS.md
docs/ARCHITECTURE.md
```

### Archivos No Tocar (Restricciones Estrictas)

- `src/` - No modificar código fuente (excepto lo expresamente autorizado en fases futuras)
- `public/` - No modificar archivos públicos
- `.figma/` - No modificar configuración de Figma Make
- `package.json` - No modificar dependencias ni versiones
- `pnpm-lock.yaml` - No modificar
- `vite.config.ts` - No modificar (incluir plugins Figma Make)
- `tsconfig.json` - No modificar
- `.gitignore` - No modificar
- Variables de entorno - No modificar
- No instalar dependencias
- No crear módulos de código nuevos en src/
- No refactorizar componentes existentes
- No crear bases de datos
- No configurar Supabase
- No crear skills o servidores MCP
- No realizar commits
- No realizar push
- Cambiar de rama
- Avanzar a la Fase 05