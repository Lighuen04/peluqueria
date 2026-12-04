# REQUIREMENTS.md — Casa Alba SaaS

## Requerimientos Funcionales

| ID | Requerimiento | Descripción | Prioridad |
|----|--------------|-------------|-----------|
| FR-01 | Sistema de reservas en línea | Usuario puede reservar un turno seleccionando servicio, profesional y horario. Disponible con o sin cuenta de usuario. | Alta |
| FR-02 | Gestión de servicios | Catálogo de servicios de barbería con nombre, descripción, precio, duración y categoría. | Alta |
| FR-03 | Gestión de profesionales | Listado de barberos/barberas con nombre, rol, especialidad, disponibilidad y imagen. | Alta |
| FR-04 | Catálogo de productos | Tienda con productos de cuidado capilar con nombre, precio, stock, categoría e imagen. | Alta |
| FR-05 | Panel de administración | Vista general del día, agenda, métricas, alertas de stock y gestión de reservas/clientes. | Alta |
| FR-06 | Drawer de reserva en 3 pasos | Flujo guiado: servicio → profesional → fecha/horario con confirmación final. | Alta |
| FR-07 | Carrito de compras | Agregar productos al carrito, modificar cantidades, ver total y checkout. | Alta |
| FR-08 | Búsqueda y filtrado | Filtrar servicios por categoría, productos por categoría (pelo, barba, styling). | Media |
| FR-09 | Información de contacto | Ubicación (dirección), horarios de atención y datos de contacto (teléfono, email). | Media |
| FR-10 | Galería de portafolio | Mostrar imágenes de trabajos realizados con navegación y scroll. | Baja |

## Reglas de Negocio

| ID | Regla | Descripción |
|----|-------|-------------|
| BN-01 | Sin registro obligatorio | Los usuarios pueden hacer reservas sin crear cuenta, pero pueden crear una para historial. |
| BN-02 | Señas configurables | Cada peluquería define si requiere seña y el monto, o si no requiere seña. |
| BN-03 | Política de cancelación | Cada peluquería define su política (horarios mínimos, reembolsos, etc.). |
| BN-04 | Stock mínimo | Productos con stock < 5 unidades muestran alerta "Últimas unidades". |
| BN-05 | Retiro en local | La entrega de productos es exclusivamente mediante retiro en el local; no hay envío a domicilio. |
| BN-06 | Mayoría de reservas | Las reservas son para el mismo día o fecha futura; no se aceptan reservas para fechas pasadas. |
| BN-07 | Horario de atención | Las reservas solo pueden agendarse dentro del horario de atención de la peluquería. |
| BN-08 | Confirmación de turno | Al confirmar reserva, se envía confirmación por el medio seleccionado (actualmente simulación). |
| BN-09 | Máximo de servicios por reserva | Una reserva contiene un solo servicio, pero puede tener múltiples productos en el carrito. |
| BN-10 | Profesional exclusivo | Una vez seleccionado un profesional para una reserva, se recomienda mantenerlo para toda la secuencia. |

## Requerimientos No Funcionales

| ID | Requerimiento | Descripción |
|----|--------------|-------------|
| NF-01 | Seguridad en manejo de errores | Separación clara entre datos de demostración y entorno de producción. Los errores de backend nunca deben exponer o sustituir datos simulados en producción. |
| NF-02 | Responsividad | Interfaz usable en dispositivos móviles, tablets y desktop (1440px máximo). |
| NF-03 | Accesibilidad | Contraste de colores adecuado, navegación con teclado soportada, labels ARIA en elementos críticos. |
| NF-04 | Seguridad | No exponer credenciales ni datos sensibles en el frontend. Validar permisos desde backend. |
| NF-05 | Escalabilidad | Arquitectura preparada para soportar múltiples peluquerías (multi-tenant) sin reestructuración mayor. |
| NF-06 | Mantenibilidad | Código modular, tipos TypeScript definidos, sin duplicación de lógica. |
| NF-07 | Separación demo/producción | Estructura definida para distinguir entre modo desarrollo con datos simulados y modo producción con conexión real. |
| NF-08 | SEO | Elementos meta (title, description) adecuados para cada página pública. |
| NF-09 | Internacionalización | Estructura preparada para añadir nuevos idiomas en fases futuras. |
| NF-10 | Manejo seguro de errores | Estructura definida para distinguir entre modo desarrollo con datos simulados y modo producción con conexión real. |

## Roles y Permisos Preliminares

| Rol | Permisos | Recursos |
|-----|----------|----------|
| **Dueño** | - Acceso total a todas las funcionalidades<br>- Configuración de peluquería (precios, políticas, señas)<br>- Gestión de usuarios y roles<br>- Ver todos los datos de todas las sucursales | Configuración general, usuarios, configuración |
| **Administrador** | - Agenda y reservas del día<br>- Gestión de productos y stock<br>- Ver métricas e ingresos<br>- No puede modificar configuración global | Agenda, productos, métricas, reservas |
| **Recepcionista** | - Agenda de reservas<br>- Cancelar/reprogramar reservas<br>- Gestionar clientes del día<br>- Ver producto y stock | Agenda, clientes, reservas |
| **Profesional** | - Ver propia agenda y disponibilidad<br>- Recibir notificaciones de reservas asignadas<br>- Actualizar disponibilidad personal | Propia agenda, disponibilidad |
| **Cliente (con cuenta)** | - Ver historial de reservas<br>- Cancelar/reprogramar sus propias reservas<br>- Ver perfil y datos personales | Historial, perfil, sus reservas |
| **Visitante invitado** | - Reservar turno<br>- Ver información de contacto<br>- Recibir confirmación de reserva | Información básica, reservar, confirmación |

**Nota:** El visitante invitado no constituye necesariamente un rol persistente con cuenta de usuario. Es una sesión temporaria sin requerimiento de registro previo.

## Criterios de Aceptación

| ID | Criterio | Descripción |
|----|----------|-------------|
| AC-01 | Reservas funcionales | Usuario puede completar el drawer de 3 pasos y obtener confirmación de turno. |
| AC-03 | Stock display | Productos con stock < 5 muestran badge "Últimas unidades" en rojo; stock >= 5 muestra número normal. |
| AC-04 | Reservas superpuestas | Sistema previene reservas concurrentes para el mismo profesional y horario. |
| AC-05 | Autenticación y autorización admin verificadas desde backend | Las rutas protegidas del frontend deben corroborarse con políticas RLS en el backend; el estado local admin no es mecanismo de seguridad. |
| AC-06 | Header consistente | Header aparece en todas las páginas públicas con navegación, carrito y botón de panel. |
| AC-07 | Footer consistente | Footer aparece en todas las páginas con copyright, redes sociales y acceso panel. |
| AC-08 | Hero slideshow | Slideshow automático avanza cada 5.5 segundos, navegación manual disponible. |
| AC-09 | Carrito cálculo | Total del carrito suma price × quantity de todos los items seleccionados. |
| AC-10 | Formato de precio | Precios formateados en ARS (formato $32.000, sin decimales). |

## Decisiones Comerciales Pendientes

| ID | Decisión | Estado | Comentario |
|----|----------|--------|------------|
| DC-01 | Precio de las señas | Pendiente | Cada peluquería definirá monto configurable; por defecto "no requerida" en datos actuales. |
| DC-02 | Política de cancelación | Pendiente | Definir horarios mínimos (24h, 12h, 48h) y condiciones de reembolso. |
| DC-03 | Comisiones profesionales | Pendiente | Por definir; fase posterior a MVP inicial. |
| DC-04 | Integración WhatsApp | Pendiente | Notificaciones automáticas de reservas; fase posterior. |
| DC-05 | Múltiples sucursales | Pendiente | Arquitectura preparada pero sin implementar en MVP inicial. |
| DC-06 | Precios por sucursal | Pendiente | Cada sucursal podría tener precios diferentes; definido por configuración por tenant. |
| DC-07 | Catálogo de productos por sucursal | Pendiente | Cada peluquería puede tener productos diferentes o compartidos. |
| DC-08 | Horarios variables por sucursal | Pendiente | Cada sucursal puede tener horarios de atención diferentes. |
| DC-09 | Modo demo vs. modo real | Pendiente | Interfaz para alternar entre modo mock y modo backend real (controlado). |
| DC-10 | Frecuencia de notificaciones WhatsApp | Pendiente | Recordatorio 24h antes, confirmación inmediata, cancelación. |

## Identificadores Únicos

Todos los IDs en este documento son consecutivos y únicos:
- Requerimientos: FR-01 a FR-10
- Reglas de negocio: BN-01 a BN-10
- Requerimientos no funcionales: NF-01 a NF-09 (9 items, NF-08 reemplazado)
- Roles: 5 roles aprobados + Visitante invitado (sin cuenta persistente)
- Criterios de aceptación: AC-01, AC-03 a AC-10 (AC-02 eliminado, AC-05 reescrito)
- Decisiones comerciales: DC-01 a DC-10