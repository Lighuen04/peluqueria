# Casa Alba — Estado del frontend

El repositorio contiene un frontend modular de demostración. `src/main.tsx` inicia React y `src/App.tsx` alterna entre `PublicSite` y `AdminPanel` mediante estado local. Las páginas viven en `src/pages/`, los componentes compartidos en `src/components/`, y los flujos de reserva y carrito en `src/features/appointments/` y `src/features/cart/`.

## Comportamiento disponible

| Área | Comportamiento |
|---|---|
| Sitio público | Navegación por anclas, menú móvil, servicios y productos, contacto, enlaces sociales y botón de reserva. |
| Hero y galería | `useSlideshow` rota tres imágenes cada 5,5 segundos. `useGallery` desplaza la galería y actualiza su indicador con `onScroll`. |
| Reservas | El flujo permite seleccionar servicio, profesional y horario de muestra y mostrar una confirmación en pantalla. El calendario usa fechas fijas y la confirmación es local. |
| Carrito | `src/features/cart/hooks/useCart.ts` actualiza cantidades y contador. El drawer calcula el total en ARS. Los botones de checkout son visuales. |
| Panel | Agenda y alertas con datos de muestra. Las métricas combinan valores fijos y cálculos sobre mocks. El selector Día/Semana/Mes cambia el resaltado y las opciones laterales actualizan el rótulo activo. La agenda sigue mostrando las mismas citas. |

Los tipos viven en `src/types/domain.ts`, el formato monetario en `src/utils/format.ts` y las siete exportaciones de datos de muestra en `src/mocks/data.ts`: servicios, profesionales, diapositivas, productos, citas, galería y enlaces sociales.

## Límites operativos

- El panel se abre sin autenticación. El control de acceso, las membresías y el aislamiento multi-tenant están pendientes.
- Las reservas, el stock y el carrito carecen de persistencia. Falta validar disponibilidad real, impedir superposiciones y operar cancelaciones y reprogramaciones contra una agenda.
- Los enlaces sociales abren destinos externos. Los controles de WhatsApp del carrito y de confirmación de turnos carecen de integración automática. Mercado Pago está pendiente.
- Las acciones de búsqueda y nueva reserva del panel, así como su botón de menú móvil, son visuales. El panel no tiene pantallas independientes para sus secciones.
- El bundle importa mocks de forma directa y sirve para demostración. Actualmente no hay API, backend, base de datos ni selector de fuentes de datos. La futura producción operativa deberá mostrar errores o indisponibilidad cuando falle el backend.

## Auditoría de la Fase 05.11

La revisión partió de `d2b0255` y usó `f3ba7d3` como referencia funcional. Se corrigió el argumento sobrante de `useGallery`, se devolvió su actualización al evento de scroll y se restauraron el menú móvil público, los íconos, las tarjetas de métricas y los fragmentos de presentación pública que se habían perdido o alterado durante la extracción.

Los dos controles de TypeScript, el build de Vite y `git diff --check` pasaron con Node 24.23.0 y pnpm 10.34.9. Las doce exportaciones originales son equivalentes y el HTML estático coincide para el sitio público, el panel y los paneles de reserva y carrito en los estados comprobados. La verificación interactiva en escritorio y móvil sigue pendiente. Firefox terminó con código 139 al intentar iniciarse en modo sin interfaz.
