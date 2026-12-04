# Proyecto Casa Alba - Contexto del Sistema

## Descripción General

**Casa Alba** es una barbería de autor ubicada en Palermo Soho, Buenos Aires, Argentina. La aplicación web sirve como presencia digital y sistema de gestión para reservas, productos y contacto con clientes.

## Objetivos

- Mostrar servicios de corte y barbería masculina
- Gestionar reservas de turnos en línea
- Mostrar y vender productos para el cuidado del cabello y barba
- Mostrar portafolio de trabajos realizados
- Proporcionar información de contacto y ubicación
- Panel de administración para gestión de reservas y inventario

## Funcionalidades Principales

### Frontend (Implementado)

1. **Sitio Público**
   - Hero section con slideshow de imágenes
   - Sección de servicios con filtros por categoría
   - Sección de productos con carrito de compras
   - Galería de imágenes de trabajos realizados
   - Sección de contacto con información de ubicación y redes sociales
   - Footer con copyright y enlaces sociales

2. **Sistema de Reservas**
   - Drawer de reserva en 3 pasos: servicio → profesional → fecha/horario
   - Carrito de productos
   - Confirmación de turnos

3. **Panel de Administración**
   - Vista general del día con estadísticas
   - Agenda de reservas
   - Alertas de inventario
   - Métricas de ingresos y ocupación

### Datos

- Servicios: 3 servicios básicos (Corte signature, Corte + barba, Ritual de barba)
- Profesionales: 2 bareros registrados
- Productos: 4 productos de cuidado capilar
- Galería: 4 imágenes de portafolio
- Citas de muestra: 4 citas de prueba

## Flujos de Navegación

1. **Sitio Público → Reservas**: Usuario hace clic en "Reservar" → Drawer de 3 pasos
2. **Sitio Público → Productos**: Usuario navega o busca productos → Agregar al carrito
3. **Administrador → Panel**: Login → Vista general + agenda
4. **Cualquier página → Contacto**: Información de ubicación y redes sociales

## Datos Simulados vs. Conexión Real

- Actualmente todos los datos vienen de módulos TypeScript con datos de prueba estáticos
- La arquitectura está preparada para conectar con un backend real vía API (ver docs/TECH_STACK.md)
- Los módulos API incluyen fallbacks de datos simulados para desarrollo sin backend