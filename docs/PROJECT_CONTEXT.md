# Proyecto Casa Alba - Contexto del Sistema

## Objetivo del Producto

Casa Alba es una plataforma SaaS multi-tenant para peluquerías que gestiona reservas en línea, servicios, profesionales, productos para la venta, clientes y administración en múltiples sucursales. El software permite a cada peluquería operar de forma independiente con su propia configuración, marca y datos, mientras comparte la misma aplicación base.

## Público Objetivo

- **Dueños de peluquerías** que necesitan gestionar reservas, personal y inventario
- **Administradores y recepcionistas** que manejan la agenda diaria y la atención al cliente
- **Profesionales** (barberos/barberas) que gestionan su disponibilidad y citas
- **Clientes** que reservan turnos y compran productos sin necesidad de registro obligatorio

## Modelo SaaS Multi-Tenant

Una aplicación compartida por múltiples peluquerías con configuración independiente por cada una. Cada peluquería (tenant) tiene:
- Múltiples sucursales (branches)
- Usuarios asociados a su(s) sucral(es)
- Roles definidos por membresía
- Aislamiento de datos mediante RLS (Row Level Security)
- Configuración independiente de precios, políticas de cancelación y señas

## Diez Decisiones Funcionales Aprobadas

1. Plataforma SaaS multi-tenant para múltiples peluquerías.
2. Reservas con cuenta de usuario y sin registro obligatorio.
3. Pago de señas configurable por peluquería.
4. Política de cancelación configurable por peluquería.
5. Tienda de productos activable o desactivable por peluquería.
6. Entrega de productos exclusivamente mediante retiro en el local.
7. Arquitectura preparada para múltiples sucursales.
8. Notificaciones por WhatsApp en una fase posterior.
9. Comisiones de profesionales en una fase posterior.
10. Roles iniciales: dueño, administrador, recepcionista, profesional y cliente.

## Alcance Comercial

### Incluye:
- Sistema de reservas en línea (con y sin cuenta)
- Gestión de servicios y profesionales
- Catálogo de productos con stock
- Panel administrativo con vista de agenda
- Contacto y ubicación
- Integración con WhatsApp (fase posterior)
- Pagos con Mercado Pago (fase posterior)

### Postergado:
- Integración con base de datos real (Supabase/PostgreSQL)
- Autenticación completa y roles por membresía
- Sistema de señas y pagos integrados
- Notificaciones automáticas por WhatsApp
- Comisiones profesionales y fidelización
- Múltiples sucursales con configuración independiente
- Panel de administración totalmente protegido

## Funcionalidades Postergadas

- Backend y base de datos real (Supabase/PostgreSQL)
- Autenticación de administradores y clientes
- Integración real con Mercado Pago
- Sistema de notificaciones por WhatsApp
- Comisiones de profesionales
- Fidelización de clientes
- Múltiples sucursales con configuración independiente
- Panel administrativo con protección de rutas

---

## Estado Actual

| Categoría | Descripción |
|-----------|-------------|
| Frontend | Restaurado desde Figma Make (commit f3ba7d3) |
| Datos | Todos simulados/mock (`src/mocks/data.ts`) |
| Backend | No existe |
| Autenticación | No existe |
| Base de datos | No existe |
| Panel admin | Funcional con datos mock |
| Reserva online | Funcional con datos mock |
| Tienda productos | Funcional con datos mock |
| API real | No implementada |

## Poblado de Datos

Datos de demostración en `src/mocks/data.ts`:
- 3 servicios de barbería (Corte signature, Corte + barba, Ritual de barba)
- 2 profesionales (León Valdés, Franco Salvatierra)
- 4 productos de cuidado capilar
- 4 imágenes de galería
- 4 citas de muestra
- Enlaces sociales (Instagram, WhatsApp)