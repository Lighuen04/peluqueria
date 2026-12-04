# Proyecto Casa Alba - Estado Actual del Desarrollo

## Estado Real del Repositorio

- **Rama**: refactor/frontend-modular
- **Último commit**: f3ba7d3 fix: restore original Figma frontend
- **Frontend**: Refactorizado modularmente - fases 05.1 through 05.10 completadas
- **Backend**: No existe
- **Base de datos**: No existe
- **Autenticación**: No implementada (panel admin es demostración sin auth real)

## Frontend Verificado

El frontend ha sido refactorizado modularmente y contiene:

### Sitio Público (PublicSite)
- Header con navegación y carrito/reserva
- Hero section con slideshow automático usando hooks useSlideshow y useGallery
- Sección de servicios (3 servicios con categorías)
- Sección de productos (4 productos con stock, usando hook useCart)
- Galería de imágenes (4 imágenes de portafolio, usando hooks useSlideshow y useGallery)
- Sección de contacto (dirección, teléfonos, redes sociales)
- Footer con copyright y enlaces sociales
- Drawer de reserva en 3 pasos: servicio → profesional → fecha/horario
- Carrito de compras con opción "Comprar por WhatsApp" y "Mercado Pago"

### Panel de Administración (AdminPanel) - **Demostración sin autenticación real**
- Vista general del día con estadísticas (datos simulados)
- Agenda de reservas del día (citas de muestra)
- Métricas de ingresos y ocupación (calculadas desde datos mock)
- Alertas de stock de productos (basadas en stock simulado de src/mocks/data.ts)
- Próximo turno programado (citas de prueba)
- Navegación entre vistas (Resumen, Agenda, Clientes, Servicios, Productos, Configuración)

**Nota importante**: El panel administrativo actual funciona con datos simulados desde `src/mocks/data.ts`. No tiene autenticación real de Supabase ni verificación de roles mediante RLS. El estado `admin` en `App.tsx` es un estado local de React que puede ser modificado por cualquier usuario en la consola del navegador. **No representa un mecanismo de seguridad real.** Las rutas protegidas deben implementarse y verificarse desde el backend en fases posteriores. Los datos simulados solo se utilizan en entornos de demostración o desarrollo identificados explícitamente. Un fallo del backend en producción nunca debe sustituirse por datos simulados.

## Arquitectura Modular

El frontend ha sido reorganizado desde `src/App.tsx` monolítico hacia una estructura modular con separación de responsabilidades:

### Ubicaciones de archivos:

- **src/types/domain.ts**: Tipos de dominio (Service, Professional, HeroSlide, Product)
- **src/mocks/data.ts**: Datos simulados (6 colecciones: services, professionals, heroSlides, products, appointments, gallery, socialLinks)
- **src/utils/format.ts**: Funciones de formato (formatARS)
- **src/components/**: Componentes UI y layout compartidos (Icon, SectionHeading, Header)
- **src/pages/**: Páginas principales (PublicSite, AdminPanel)
- **src/features/**: Funcionalidades específicas (appointments/BookingDrawer, cart/CartDrawer)
- **src/hooks/**: Hooks personalizados useCart, useSlideshow, useGallery

### Componente coordinador (App.tsx)
- 47 líneas - alterna entre PublicSite y AdminPanel
- Importa tipos de `src/types/domain.ts`
- Importa datos de `src/mocks/data.ts`
- Importa formatARS de `src/utils/format.ts`
- Importa y coordina todos los componentes y hooks

## Funcionalidades Existentes (verificadas mediante lectura de código)

### Componentes y pantallas implementadas:
- **Header**: navegación, carrito, reserva, acceso panel (botón visible/oculto según estado)
- **Hero section**: slideshow con heroSlides usando hooks useSlideshow y useGallery
- **Servicios section**: mapa de servicios con reserva directa (3 servicios)
- **Productos section**: catálogo con stock, categorías, carrito (4 productos, usando hook useCart)
- **Galería section**: grid de imágenes de portafolio (4 imágenes Unsplash fijas, usando hooks useSlideshow y useGallery)
- **Contacto section**: dirección, teléfonos, mapa
- **BookingDrawer**: reserva en 3 pasos (servicio → profesional → horario)
- **CartDrawer**: carrito con cantidades, total, pagos (simulados)
- **AdminPanel**: panel completo con agenda, estadísticas, configuración (datos simulados)

### Tipos de dominio (src/types/domain.ts):
- Service: id, name, category, price, duration, description, image
- Professional: id, name, role, specialty, image?, emoji, available
- HeroSlide: image
- Product: id, name, category, price, stock, image

### Datos simulados (src/mocks/data.ts):
- services: 3 servicios básicos (Corte signature, Corte + barba, Ritual de barba)
- professionals: 2 profesionales registrados (León Valdés, Franco Salvatierra)
- heroSlides: 3 slides del hero section
- products: 4 productos con stock (Pomada mate 01, Óleo de barba, Spray de sal, Shampoo detox)
- gallery: 4 imágenes de portafolio
- appointments: 4 citas de muestra
- socialLinks: Instagram y WhatsApp (URLs configuradas)

### Hooks personalizados:
- **useCart**: gestiona state cart, función changeQty, contador cartCount
- **useSlideshow**: gestiona activeSlide, intervalo 5500ms, navegación circular, limpieza de timer
- **useGallery**: gestiona galleryProgress, galleryRef, scrollGallery, updateGalleryProgress

## Funcionalidades Simuladas (Mock)

Todos los datos provienen de `src/mocks/data.ts` con valores estáticos de demostración:
- Servicios: datos fijos (precios, duraciones, descripciones)
- Profesionales: datos fijos (nombre, rol, disponibilidad)
- Productos: stock simulado, precios fijos (stock actual: Pomada 8, Óleo 5, Spray 12, Shampoo 3)
- Citas: fechas y clientes de prueba
- Galería: URLs de Unsplash fijas

**Nota**: La aplicación funciona correctamente con estos datos simulados en entorno de desarrollo. **En producción, estos datos deben reemplazarse por llamadas API reales** a un backend conectado a base de datos. El fallback automático a mocks en producción está prohibido (ver AGENTS.md y ARCHITECTURE.md).

## Funcionalidades que Requieren Implementación Real

Las siguientes funcionalidades existen solo como interfaz visual y **no funcionan con datos persistentes reales**:

- **Integración Mercado Pago**: Interfaz visual de "Pagar con Mercado Pago" en el carrito, pero sin conexión API real. El proceso de pago no está implementado.
- **Notificaciones WhatsApp**: Botones de contacto y "Confirmación por WhatsApp" en la reserva, pero sin integración con WhatsApp Business API.
- **Reservas persistentes**: El drawer de reserva completa el flujo, pero las citas no se guardan en base de datos. Solo se muestran como datos de muestra.
- **Gestión de stock en tiempo real**: Alertas de "Últimas unidades" basadas en valores estáticos de `src/mocks/data.ts`, no en inventario real.
- **Autenticación de admin**: Panel administrativo accesible sin credenciales (cualquier usuario puede cambiar el estado admin).

## Funcionalidades Pendientes

### Críticas (requerirán backend real):
- Conexión API real a Supabase/PostgreSQL
- Autenticación de usuarios y administradores con RLS (Row Level Security)
- Persistencia de reservas, clientes y profesionales en base de datos
- Stock en tiempo real del producto (conector a inventario real)
- Sistema de señas configurables y pago integrado
- Aislamiento multi-tenant por peluquería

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

1. **Datos hardcodeados**: Todos los datos vienen de `src/mocks/data.ts`. Cualquier cambio en la estructura requiere actualizar manualmente ambos el tipo y los valores.
2. **Sin capa API real**: `src/api/index.ts` no existe. Los componentes importan datos desde las fuentes modulares (`src/types/domain.ts`, `src/mocks/data.ts`, `src/utils/format.ts`).
3. **Sin autenticación real**: El panel admin es accesible sin credenciales (estado local React).
4. **Sin aislamiento de datos**: Multi-tenant no implementado; todos los datos son globales en el frontend.
5. **Actualizaciones breaking**: Cambios en `src/mocks/data.ts` pueden afectar múltiples componentes sin capa de abstracción.

## Verificación de Funcionalidades

El frontend se compiló exitosamente (`pnpm exec tsc --noEmit` y `pnpm run build` sin errores) con el commit f3ba7d3 y se ejecuta en el servidor de desarrollo. **Todas las vistas renderizan correctamente con los datos mock currentos, pero deben reemplazarse por datos reales para un entorno de producción.**

La documentación distingue ahora claramente entre:
- **Funcionalidades simuladas**: Datos de `src/mocks/data.ts` para desarrollo y demostración identificados explícitamente
- **Funcionalidades pending**: Requieren implementación real de backend, autenticación y base de datos

No existe ningún mecanismo automático de fallback a datos simulados ante errores de un backend de producción, tal como está prohibido en las restricciones del proyecto.