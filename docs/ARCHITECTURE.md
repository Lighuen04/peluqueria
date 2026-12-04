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
  lib/                  # Utilidades y helpers formateo, validación, etc.
  types/                # Tipos TypeScript centralizados (service.types, product.types, etc.)
  App.tsx               # Componente raíz, estado global y routing
  main.tsx              # Entry point de React
  index.css             # Estilos globales + Tailwind v4

docs/
  REQUIREMENTS.md       # Requerimientos funcionales y reglas de negocio
  ARCHITECTURE.md       # Este documento
```

### Datos Simulados

- Actualmente `src/mocks/data.ts` contiene datos estáticos de demostración.
- **No existe una capa API implementada** actualmente en el código fuente.
- **No existe un mecanismo funcional** para alternar automáticamente entre API y mocks mediante `VITE_API_BASE_URL`.
- Los mocks solo podrán utilizarse en un entorno de desarrollo o demostración explícita.
- **En producción, un error del backend nunca deberá activar datos simulados.** El fallback a datos mock está prohibido en entorno de producción.
- La transición de mock a real, cuando esté autorizada, requerirá cambios explícitos en la configuración de entorno, no comportamientos ocultos.

### Stack Tecnológico Objetivo

| Capa | Tecnología | Propósito |
|------|------------|-----------|
| UI | React 19 | Biblioteca de interfaces |
| Typing | TypeScript 5.7 | Tipado estricto y seguridad |
| Build | Vite 8 | Dev server y build production |
| Styling | Tailwind CSS 4 | Utility-first CSS |
| Utilidades | `lib/` | Formateo, validación y helpers |
| Estados | Componente App.tsx | Gestión de estado global y modo demo/production |
| Backend | Supabase/PostgreSQL (fase 03+) | Base de datos, auth y almacenamiento |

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

#### lib/
- Utilidades puras y helpers
- Formateo de fechas, precios, números
- Funciones de validación independientes de React
- helpers de string, date functions, format functions

#### types/
- Definiciones TypeScript centralizadas e interfaces
- Service types, Professional types, Product types, Appointment types
- Single source of truth para tipos de datos
- Importados por hooks, components y futura api layer

### Arquitectura Multi-Tenant

#### Modelo Conceptual

Utiliza exclusivamente la nomenclatura: `salons`, `salon_id`, `salon_members`, `branches` y `branch_members`.

```
auth.users                      # Usuarios de Supabase Auth
profiles                        # Perfiles extendidos (nombre, etc.) - sin roles globales de peluquería
salons                          # Peluquerías/tenants (nombre, configuración, horario)
salon_members                   # Miembros de cada peluquería (user_id, salon_id, rol)
branches                        # Sucursales dentro de cada peluquería
branch_members                  # Miembros de cada sucursal (user_id, branch_id, rol)
services                        # Servicios (nombre, precio, duración, categoría - FK: salon_id)
professionals                   # Profesionales (nombre, rol, especialidad - FK: branch_id o salon_id)
products                        # Productos (nombre, precio, stock - FK: salon_id o global)
appointments                    # Reservas (user_id, service_id, professional_id, branch_id, salon_id)
gallery                         # Imágenes de portafolio - FK: salon_id
social_links                    # Enlaces sociales - FK: salon_id
```

#### Aislamiento de Datos

- **Row Level Security (RLS)**: Cada tabla tiene policies que restrictan el acceso por `salon_id` o `branch_id`.
- **Verificación de identidad**: `auth.uid()` identifica al usuario autenticado; se compara con `salon_id`/`branch_id` asignado.
- **No confiar en IDs del frontend**: Los IDs de peluquería enviados por el frontend no son prueba de autorización. Se debe verificar desde el backend mediante `auth.uid()` y relaciones en PostgreSQL.
- **Múltiples sucursales por peluquería**: Una misma peluquería puede tener múltiples `branches`, cada una con su propio `branch_members` y configuración independiente.
- **Un usuario puede pertenecer a varias peluquerías** mediante `salon_members`. Los roles asociados a una peluquería deben pertenecer a la membresía correspondiente (`salon_members`), no al perfil global (`profiles`).

#### Asignaciones Independientes

- Un usuario puede pertenecer a múltiples `salons` mediante `salon_members`.
- Un usuario puede tener roles diferentes en diferentes `branches` mediante `branch_members`.
- Configuración independiente por `salon`: precios, políticas de cancelación, requisitos de seña, horarios de atención.

#### Verificación de Membresías y Permisos (Conceptual)

Las políticas verificarán memberships mediante `auth.uid()` y comprobaciones de existencia:

- Los empleados solo tendrán acceso según su rol y asignación en `salon_members` o `branch_members`.
- Los clientes autenticados solo podrán consultar sus propias reservas (basadas en su `user_id` y asignación a `salon`/`branch`).
- Los invitados tendrán acceso controlado mediante operaciones específicas del backend (links temporales, verificación por cita).
- **La pertenencia a una peluquería no otorga acceso indiscriminado a todos sus recursos.** Cada operación debe verificar la asignación específica del usuario.

El SQL definitivo se diseñará durante las fases de base de datos y seguridad. Los ejemplos SQL completos con políticas RLS correctas que manejen múltiples pertenencias serán implementados en fases posteriores.

### Autenticación y Autorización

#### Diferenciación de Conceptos

- **Identidad**: `auth.uid()` identifica al usuario único en el sistema.
- **Sesión**: El token JWT vigente queAuth.status mantiene la sesión activa.
- **Membresía**: La asignación del usuario a una o varias peluquerías mediante `salon_members`/`branch_members`.
- **Autorización**: La decisión del backend/PostgreSQL sobre qué recursos puede acceder cada usuario.

#### Restricciones

- **No almacenar roles globales de peluquería en `profiles`.** Los roles específicos de cada peluquería deben estar en `salon_members`.
- **No describir la sesión JWT como un registro creado en `profiles`.** El profiles table contiene datos del usuario, no información de sesión técnica.
- **Las rutas protegidas del frontend no sustituyen la autorización del backend.** El frontend puede ocultar elementos, pero la decisión final de acceso es del PostgreSQL RLS.
- **No considerar el estado `admin` de React como mecanismo de seguridad.** El estado local de React no reemplaza las policies de RLS en la base de datos.

#### Flujo de Autenticación (Conceptual)

1. **Login**: Usuario ingresa email/password en formulario de login
2. **Supabase Auth**: Verifica credenciales y crea sesión JWT
3. **Session establishment**: El token se almacena en el cliente para llamadas subsiguientes
4. **Verificación en cada petición**: El backend compara `auth.uid()` con las asignaciones en `salon_members`/`branch_members`
5. **Acceso denegado por defecto**: Si no hay coincidencia en las políticas RLS, la operación falla

### Reservas

#### Operación Atómica y Disponibilidad

- **La comprobación definitiva de disponibilidad y la inserción deben realizarse dentro de una operación atómica** (transacción PostgreSQL BEGIN/COMMIT/ROLLBACK).
- **Contemplar restricciones de PostgreSQL que impidan solapamientos concurrentes** (ej. restricciones EXCLUDE en el horario de citas).
- **No utilizar un campo general de disponibilidad del profesional** como sustituto de su agenda completa. La disponibilidad debe consultarse desde la agenda oficial, no desde un campo desnormalizado.
- **No establecer duraciones de tokens, límites de solicitudes ni otras políticas** sin autorizaciónexpresa. Cualquier límite operativo debe definirse en documentación específica y no incorporarse implícitamente en la arquitectura.

#### Flujo de Reserva Transaccional (Conceptual)

```
PASO 1: Usuario selecciona servicio
  → Validar servicio existe y está activo en el salon correspondiente
  → Guardar servicio seleccionado en estado local/temporal

PASO 2: Usuario selecciona profesional
  → Verificar profesional pertenece al mismo salon/sucursal seleccionado
  → Guardar profesional seleccionado en estado local/temporal

PASO 3: Usuario selecciona fecha y horario
  → Validar disponibilidad consultando la agenda del profesional
  → Verificar horario dentro de atención al público del salon
  → Guardar fecha/hora seleccionada en estado local/temporal

PASO 4: Crear reserva (operación transaccional)
  → BEGIN transaction (PostgreSQL)
  → INSERT INTO appointments (salon_id, branch_id, user_id, service_id, professional_id, time, status)
  → Verificar restricciones de superposición con EXCLUDE o locking
  → COMMIT transaction
  → Return appointment confirmation con ID
  → Si falla cualquiera: ROLLBACK total

PASO 5: Confirmación al usuario
  → Mostrar confirmación con detalles (fecha, hora, servicio, profesional)
  → Guardar en historial si usuario tiene cuenta y pertenencia verificada
```

#### Cancelaciones y Reprogramaciones

- Deben realizarse dentro de operaciones transaccionales similares
- Verificar que el usuario tenga permiso sobre la reserva (misma asignación en `salon_members` o es el profesional asignado)
- Actualizar el estado de la reserva y liberar el horario en la agenda

### Seguridad

#### Principio de Mínimo Privilegio

- Los usuarios solo pueden acceder a recursos que les corresponden por rol y asignación de `salon_id`/`branch_id`
- Las **RLS policies son la fuente única de verdad para autorización**
- El frontend verifica permisos pero la decisión final es del backend/PostgreSQL

#### Validaciones desde Servidor

- **Precios**: Validar precios, descuentos y promociones desde el servidor antes de crear reserva o checkout
- **Stock**: Verificar stock en tiempo real antes de confirmar compra de productos
- **Disponibilidad**: Validar que el profesional esté disponible en el horario solicitado consultando la agenda

### Política de Datos Simulados

#### Estado Actual

- Todos los datos provienen de `src/mocks/data.ts` con valores estáticos de demostración
- `src/api/index.ts` no existe; componentes importan directamente desde las fuentes modulares (`src/types/domain.ts`, `src/mocks/data.ts`, `src/utils/format.ts`)
- Los mocks se utilizan únicamente en entorno de desarrollo para fines de visualización
- En producción, la aplicación debe conectar con backend real o mostrar estado de sin datos

#### Cuando Exista Backend Real

- `VITE_API_BASE_URL` definido con URL del backend (Supabase REST API)
- Los componentes consumen datos reales del backend mediante la capa API
- Los datos mock quedan completamente excluidos del entorno production
- Tipos TypeScript se actualizarán desde el esquema SQL de Supabase
- La estructura de datos debe permanecer compatible para minimizar cambios en components

### Alcance del MVP Operativo

El primer MVP operativo deberá incluir:

1. **Autenticación** - Flujo login/logout con Supabase Auth
2. **Aislamiento multi-tenant** - Cada usuario asignado a uno o varios salons vía `salon_members`
3. **Gestión de peluquerías** - CRUD básico de salons y configuración por tenant
4. **Arquitectura preparada para sucursales** - Estructura con `salons`, `branches`, `salon_members`, `branch_members`
5. **Roles y permisos** - Definidos por membership en `salon_members`, no en profiles global
6. **Servicios** - Catálogo de servicios de corte y barbería con precios y duraciones
7. **Profesionales** - Listado de barberos con información de contacto y especialidad, asignados a branches
8. **Horarios y disponibilidad** - Agenda oficial del profesional, validación de superposición
9. **Reservas con cuenta y sin cuenta** - Flujo completo desde selección hasta confirmación
10. **Cancelaciones y reprogramaciones** - Operaciones transaccionales con verificación de permisos
11. **Agenda administrativa** - Vista de reservas del día, filtradas por rol y asignación
12. **Gestión básica de clientes** - Perfil de usuario y historial de sus reservas

### Fuera del MVP Operativo

Los siguientes elementos se implementarán en fases posteriores:

- **Tienda y comercio electrónico** - Carrito, checkout, integración Mercado Pago (Fase 12+)
- **Señas configurables** - Pago anticipado por reserva (Fase posterior)
- **Notificaciones WhatsApp** - Confirmaciones y recordatorios automáticos (Fase posterior)
- **Comisiones profesionales** - Cálculo y distribución a barberos (Fase posterior)
- **Fidelización** - Programa de referidos y clientes frecuentes (Fase posterior)

**NOTA:** Las restricciones temporales de la Fase 04.3 han sido eliminadas de este documento. ARCHITECTURE.md describe la arquitectura del sistema, no instrucciones de ejecución de una fase específica.

### Organización de Recursos

### Documentos Creados/Actualizados en Esta Fase (Fase 04.4)

- `docs/PROJECT_CONTEXT.md` - Contexto general, objetivos y 10 decisiones funcionales
- `docs/CURRENT_STATE.md` - Estado real del repositorio y funcionalidades verificadas
- `docs/TECH_STACK.md` - Tecnologías instaladas y propuestas
- `docs/ROADMAP.md` - Fases de desarrollo con criterios de aceptación actualizados
- `docs/REQUIREMENTS.md` - Requerimientos funcionales, reglas de negocio y criterios de aceptación
- `docs/ARCHITECTURE.md` - Arquitectura general y organización modular (corregido en Fase 04.4)

### Archivos Modificados (Fase 04.4)

- `AGENTS.md` - Reglas permanentes actualizadas con correcciones documentales
- `CLAUDE.md` - Referencia a AGENTS.md como documentación principal

### Archivos Autorizados para Modificar (Fase 04.4)

```text
AGENTS.md
CLAUDE.md
docs/PROJECT_CONTEXT.md
docs/CURRENT_STATE.md
docs/TECH_STACK.md
docs/REQUIREMENTS.md
docs/ARCHITECTURE.md
docs/ROADMAP.md
```

No modificar ningún otro archivo.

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
- No realizar commits
- No realizar push
- Cambiar de rama
- Avanzar a la Fase 05 sin autorización explícita