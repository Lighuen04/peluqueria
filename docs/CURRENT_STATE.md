# Proyecto Casa Alba - Estado Actual del Desarrollo

## Estado Real del Repositorio

- **Rama**: docs/consolidate-project
- **Último commit**: f3ba7d3 fix: restore original Figma frontend
- **Frontend**: Restaurado y funcional desde Figma Make (commit f3ba7d3)
- **Backend**: No existe
- **Base de datos**: No existe
- **Autenticación**: No implementada (panel admin es demostración sin auth real)

## Frontend Verificado

El frontend ha sido restaurado y contiene:

### Sitio Público (PublicSite)
- Header con navegación y carrito/reserva
- Hero section con slideshow automático
- Sección de servicios (3 servicios con categorías)
- Sección de productos (4 productos con stock)
- Galería de imágenes (4 imágenes de portafolio)
- Sección de contacto (dirección, teléfonos, redes sociales)
- Footer con copyright y enlaces sociales
- Drawer de reserva en 3 pasos: servicio → profesional → fecha/horario
- Carrito de compras con opción "Comprar por WhatsApp" y "Mercado Pago"

### Panel de Administración (AdminPanel) - **Demostración sin autenticación real**
- Vista general del día con estadísticas (datos simulados)
- Agenda de reservas del día (citas de muestra)
- Métricas de ingresos y ocupación (calculadas desde datos mock)
- Alertas de stock de productos (basadas en stock simulado de src/data.ts)
- Próximo turno programado (citas de prueba)
- Navegación entre vistas (Resumen, Agenda, Clientes, Servicios, Productos, Configuración)

**Nota importante**: El panel administrativo actual funciona con datos simulados desde `src/data.ts`. No tiene autenticación real de Supabase ni verificación de roles mediante RLS. El estado `admin` en `App.tsx` es un estado local de React que puede ser modificado por cualquier usuario en la consola del navegador. **No representa un mecanismo de seguridad real.** Las rutas protegidas deben implementarse y verificarse desde el backend en fases posteriores.

## Funcionalidades Existentes (verificadas mediante lectura de código)

### Componentes y pantallas implementadas:
- **Header**: navegación, carrito, reserva, acceso panel (botón visible/oculto según estado)
- **Hero section**: slideshow con heroSlides (datos de src/data.ts o imágenes configuradas)
- **Servicios section**: mapa de servicios con reserva directa (3 servicios desde data.ts)
- **Productos section**: catálogo con stock, categorías, carrito (4 productos desde data.ts)
- **Galería section**: grid de imágenes de portafolio (4 imágenes Unsplash fijas)
- **Contacto section**: dirección, teléfonos, mapa
- **BookingDrawer**: reserva en 3 pasos (servicio → profesional → horario)
- **CartDrawer**: carrito con cantidades, total, pagos (simulados)
- **AdminPanel**: panel completo con agenda, estadísticas, configuración (datos simulados)

### Datos consumidos desde `src/data.ts`:
- services: 3 servicios básicos (Corte signature, Corte + barba, Ritual de barba)
- professionals: 2 profesionales registrados (León Valdés, Franco Salvatierra)
- heroSlides: 3 slides del hero section
- products: 4 productos con stock (Pomada mate 01, Óleo de barba, Spray de sal, Shampoo detox)
- gallery: 4 imágenes de portafolio
- appointments: 4 citas de muestra
- socialLinks: Instagram y WhatsApp (URLs configuradas)

## Funcionalidades Simuladas (Mock)

Todos los datos provienen de `src/data.ts` con valores estáticos de demostración:
- Servicios: datos fijos (precios, duraciones, descripciones)
- Profesionales: datos fijos (nombre, rol, disponibilidad)
- Productos: stock simulado, precios fijos (stock actual: Pomada 8, Óleo 5, Spray 12, Shampoo 3)
- Citas: fechas y clientes de prueba
- Galería: URLs de Unsplash fijas

**Nota**: La aplicación funciona correctamente con estos datos simulados en entorno de desarrollo. **En producción, estos datos deben reemplazarse por llamadas API reales** a un backend conectado a base de datos. El fallback automático a mocks en producción está prohibido (ver ARCHITECTURE.md).

## Funcionalidades que Requieren Implementación Real

Las siguientes funcionalidades existen solo como interfaz visual y **no funcionan con datos persistentes reales**:

- **Integración Mercado Pago**: Interfaz visual de "Pagar con Mercado Pago" en el carrito, pero sin conexión API real. El proceso de pago no está implementado.
- **Notificaciones WhatsApp**: Botones de contacto y "Confirmación por WhatsApp" en la reserva, pero sin integración con WhatsApp Business API.
- **Reservas persistentes**: El drawer de reserva completa el flujo, pero las citas no se guardan en base de datos. Solo se muestran como datos de muestra.
- **Gestión de stock en tiempo real**: Alertas de "Últimas unidades" basadas en valores estáticos de `src/data.ts`, no en inventario real.
- **Autenticación de admin**: Panel administrativo accesible sin credenciales (cualquier usuario puede cambiar el estado admin).

## Funcionalidades Pendientes

### Críticas (requerirán backend real):
- Conexión API real a Supabase/PostgreSQL
- Autenticación de usuarios y administradores con RLS
- Persistencia de reservas, clientes y profesionales en base de datos
- Stock en tiempo real del producto (conector a inventario real)
- Sistema de señas configurables y pago integrado

### Mejoras UX pendientes:
- Validaciones de formularios avanzadas
- Estados de carga y error manejados
- Optimistic updates para reservas
- Testing con Vitest y Playwright

### Futuras fases:
- React Router para navegación profunda
- TanStack Query para fetching y cacheo
- Integración Mercado Pago real
- Notificaciones WhatsApp automáticas
- Múltiples sucursales con aislamiento de datos
- Panel admin con autenticación y roles reales

## Riesgos Técnicos Actuales

1. **Datos hardcodeados**: Todos los datos vienen de `src/data.ts`. Cualquier cambio en la estructura requiere actualizar manualmente ambos el tipo y los valores.
2. **Sin capa API real**: `src/api/index.ts` no existe. Los componentes importan directamente desde `src/data.ts`.
3. **Sin autenticación real**: El panel admin es accesible sin credenciales (estado local React).
4. **Sin aislamiento de datos**: Multi-tenant no implementado; todos los datos son globales en el frontend.
5. **Actualizaciones breaking**: Cambios en `src/data.ts` pueden afectar múltiples componentes sin capa de abstracción.

## Verificación de Funcionalidades

El frontend se compiló exitosamente con el commit f3ba7d3 y se ejecuta en el servidor de desarrollo. **Todas las vistas renderizan correctamente con los datos mock currentos, pero deben reemplazarse por datos reales para un entorno de producción.**

La documentación distingue ahora claramente entre:
- **Funcionalidades simuladas**: Datos de `src/data.ts` para desarrollo y demostración
- **Funcionalidades pending**: Requieren implementación real de backend, autenticación y base de datos