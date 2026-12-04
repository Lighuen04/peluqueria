# ARCHITECTURE.md — Casa Alba SaaS

## Arquitectura General

### Frontend actual

- `src/main.tsx` inicia React y carga `src/index.css`, que integra Tailwind y los estilos globales.
- `src/App.tsx` alterna por estado local entre `src/pages/PublicSite.tsx` y `src/pages/AdminPanel.tsx`.
- `src/components/layout/` contiene el encabezado y `src/components/ui/` contiene íconos y encabezados de sección.
- `src/features/appointments/components/` contiene el drawer de reserva y `src/features/cart/` el drawer y el estado del carrito.
- `src/hooks/` separa los controles de slideshow y galería.
- `src/types/domain.ts`, `src/mocks/data.ts` y `src/utils/format.ts` concentran tipos, datos y formato monetario.

React, TypeScript, Vite y Tailwind integran el frontend. El modelo siguiente describe la arquitectura objetivo con Supabase y PostgreSQL.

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
products                        # Productos (nombre, precio, stock - FK: salon_id)
appointments                    # Reservas (user_id, service_id, professional_id, branch_id, salon_id)
gallery                         # Imágenes de portafolio - FK: salon_id
social_links                    # Enlaces sociales - FK: salon_id
```

#### Aislamiento de Datos

- **Row Level Security (RLS)**: Aplicar políticas de acceso sobre las tablas que contienen datos de negocio, con alcance por peluquería y sucursal según el recurso.
- **Verificación de identidad**: `auth.uid()` identifica al usuario autenticado. Se vincula al `user_id` de la membresía o del recurso, según la operación. El `salon_id` y el `branch_id` identifican el ámbito del recurso y se validan contra las relaciones de membresía, propiedad y sucursal.
- **No confiar en IDs del frontend**: Los IDs de peluquería enviados por el frontend no son prueba de autorización. Se debe verificar desde el backend mediante `auth.uid()` y relaciones en PostgreSQL.
- **Múltiples sucursales por peluquería**: Una misma peluquería puede tener múltiples `branches`, cada una con su propio `branch_members` y configuración independiente.
- **Un usuario puede pertenecer a varias peluquerías** mediante `salon_members`. Los roles asociados a una peluquería deben pertenecer a la membresía correspondiente (`salon_members`), no al perfil global (`profiles`).

#### Asignaciones Independientes

- Un usuario puede pertenecer a múltiples `salons` mediante `salon_members`.
- Un usuario puede tener roles diferentes en diferentes `branches` mediante `branch_members`.
- Configuración independiente por `salon`: precios, políticas de cancelación, requisitos de seña, horarios de atención.

#### Verificación de Membresías y Permisos (Conceptual)

Cada operación debe verificar el alcance del recurso y los permisos efectivos del actor.

- Los empleados solo tendrán acceso según su rol y asignación en `salon_members` o `branch_members`.
- Los clientes autenticados podrán consultar sus propias reservas cuando coincida el `user_id` titular y el recurso pertenezca al ámbito solicitado.
- Los invitados tendrán acceso controlado mediante operaciones específicas del backend (links temporales, verificación por cita).
- **La pertenencia a una peluquería no otorga acceso indiscriminado a todos sus recursos.** Cada operación debe verificar la asignación específica del usuario.

El SQL definitivo se diseñará durante las fases de base de datos y seguridad. Los ejemplos SQL completos con políticas RLS correctas que manejen múltiples pertenencias serán implementados en fases posteriores.

### Autenticación y Autorización

#### Diferenciación de Conceptos

- **Identidad**: `auth.uid()` identifica al usuario único en el sistema.
- **Sesión**: La sesión autenticada usa un token JWT vigente.
- **Membresía**: La asignación del usuario a una o varias peluquerías mediante `salon_members`/`branch_members`.
- **Autorización**: La decisión del backend/PostgreSQL sobre qué recursos puede acceder cada usuario.

#### Restricciones

- **No almacenar roles globales de peluquería en `profiles`.** Los roles por peluquería se asocian a `salon_members` y los roles por sucursal a `branch_members`.
- **No describir la sesión JWT como un registro creado en `profiles`.** La tabla `profiles` almacena los datos del perfil.
- **Las rutas protegidas del frontend no sustituyen la autorización del backend.** El frontend puede ocultar elementos, y el backend aplica los permisos con validaciones por operación y políticas RLS.
- **No considerar el estado `admin` de React como mecanismo de seguridad.** El estado local de React no reemplaza las policies de RLS en la base de datos.

#### Flujo de Autenticación (Conceptual)

1. **Login**: Usuario ingresa email/password en formulario de login
2. **Supabase Auth**: Verifica credenciales y crea sesión JWT
3. **Session establishment**: El token se almacena en el cliente para llamadas subsiguientes
4. **Verificación en cada petición**: El backend vincula la identidad al `user_id` correspondiente y comprueba ámbito, rol, titularidad y permiso de la operación
5. **Acceso denegado por defecto**: Si no hay coincidencia en las políticas RLS, la operación falla

### Reservas

#### Operación Atómica y Disponibilidad

- **La comprobación definitiva de disponibilidad y la inserción deben realizarse dentro de una operación atómica** (transacción PostgreSQL BEGIN/COMMIT/ROLLBACK).
- **Contemplar restricciones de PostgreSQL que impidan solapamientos concurrentes** (ej. restricciones EXCLUDE en el horario de citas).
- **No utilizar un campo general de disponibilidad del profesional** como sustituto de su agenda completa. La disponibilidad debe calcularse con los horarios individuales, el horario de atención y las reservas vigentes.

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
  → Validar las relaciones entre servicio, profesional, peluquería y sucursal
  → Comprobar disponibilidad y crear la reserva de forma atómica
  → Aplicar la garantía de exclusión de intervalos superpuestos
  → Confirmar con un identificador al completar la transacción
  → Revertir la operación completa ante un fallo

PASO 5: Confirmación al usuario
  → Mostrar confirmación con detalles (fecha, hora, servicio, profesional)
  → Mostrar en el historial de la cuenta titular cuando corresponda
```

#### Cancelaciones y Reprogramaciones

- Validar el permiso específico para cancelar o reprogramar esa cita. Para personal, verificar rol y alcance de peluquería y sucursal. Para clientes autenticados, verificar titularidad y política aplicable. Para invitados, cualquier operación habilitada requiere una verificación acotada a la cita.
- La membresía y la asignación del profesional por sí solas son insuficientes para autorizar cambios.
- Cancelar y liberar el horario en la misma transacción. Para reprogramar, validar el nuevo intervalo y conservar la reserva anterior si falla el cambio.

### Seguridad

#### Principio de Mínimo Privilegio

- Los usuarios solo pueden acceder a recursos que les corresponden por rol y asignación de `salon_id`/`branch_id`
- El backend valida permisos por operación y RLS protege el acceso a filas
- El frontend puede adaptar los controles visibles según los permisos informados por el backend

#### Validaciones desde Servidor

- **Precios**: Validar precios, descuentos y promociones desde el servidor antes de crear reserva o checkout
- **Stock**: Verificar stock en tiempo real antes de confirmar compra de productos
- **Disponibilidad**: Validar que el profesional esté disponible en el horario solicitado consultando la agenda

### Política de Datos Simulados

El frontend actual usa `src/mocks/data.ts` en todos sus modos de compilación. El artefacto resultante sirve para desarrollo y demostraciones explícitas. La API real y su configuración se definirán al implementar el backend.

La producción operativa debe consumir la fuente real y mostrar estados seguros de error o indisponibilidad. Los mocks quedan excluidos de esa ejecución, incluso durante fallos del backend.

### Alcance del MVP Operativo

El primer MVP operativo deberá incluir:

1. **Autenticación** - Flujo login/logout con Supabase Auth
2. **Aislamiento multi-tenant** - Acceso del personal por membresías y del cliente por titularidad, siempre dentro del ámbito del recurso
3. **Gestión de peluquerías** - CRUD básico de salons y configuración por tenant
4. **Arquitectura preparada para sucursales** - Estructura con `salons`, `branches`, `salon_members`, `branch_members`
5. **Roles y permisos** - Definidos por las membresías de peluquería o sucursal y aplicados por operación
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
