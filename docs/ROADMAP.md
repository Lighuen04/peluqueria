# Proyecto Casa Alba - Roadmap de Desarrollo

## Fase 01: Análisis y Estructuración (Actual) 📋
**Fecha de inicio**: 4 de diciembre de 2026
**Estado**: ✅ Complegada

### Objetivos cumplidos
- [x] Inspección completa del repositorio
- [x] Análisis depackage.json y dependencias
- [x] Identificación de componentes y flujos de navegación
- [x] Diferenciación de datos simulados vs. implementados
- [x] Identificación de problemas de organización
- [x] Documentación de stack tecnológico
- [x] Creación de 4 documentos de documentación en docs/
- [x] Actualización de AGENTS.md con reglas de desarrollo

### Hallazgos principales
- Frontend funcional con Figma Make + Vite + React 19 + Tailwind CSS v4
- Todos los datos son simulados/mock
- Arquitectura lista para integración API real
- Sin modificaciones visuales necesarias

### Restricciones aplicadas
- Sin modificaciones en código fuente
- Sin nuevas dependencias
- Sin backend creado
- Sin migración de framework

### Próximo paso después de esta fase
Pasar a Fase 02: Conexión API simulada

---

## Fase 02: Conexión API Simulada 🔗
**Objetivo**: Conectar el frontend a un backend simulado manteniendo todos los mocks actuales

### Tareas
1. [ ] Levantar un servidor JSON en `localhost:3000` con los endpoints necesarios
2. [ ] Probar que `VITE_API_BASE_URL=http://localhost:3000` funciona
3. [ ] Verificar que los hooks API consumen datos reales vs. mock
4. [ ] Definir y crear los endpoints necesarios:
   - `GET /api/services` - Listado de servicios
   - `GET /api/professionals` - Listado de profesionales
   - `GET /api/hero-slides` - Slides del hero section
   - `GET /api/products` - Listado de productos con stock
   - `GET /api/appointments` - Citas/reservas
   - `GET /api/social-links` - Enlaces de redes sociales
5. [ ] Confirmar que AdminPanel conecta correctamente con la API
6. [ ] Documentar en esta misma roadmap los resultados

### Restricciones
- No modificar componentes visuales
- No cambiar tipos TypeScript
- Usar los mismos hooks y estructura ya creada en src/api/index.ts
- Mantener fallbacks mock si el servidor no está disponible

### Resultado esperado
- La aplicación funciona con datos reales del servidor simulado
- El cambio de mock a datos reales es transparente para los componentes
- Los hooks API siguen la misma interfaz

---

## Fase 03: Integración Supabase 📊
**Objetivo**: Migrar de datos mock/simulados a base de datos real con Supabase

### Tareas
1. [ ] Crear proyecto en Supabase
2. [ ] Configurar tablas necesarias:
   - `services` - servicios de barbería
   - `professionals` - bareros/barberas
   - `products` - productos de venta
   - `appointments` - reservas/turnos
   - `gallery` - imágenes del portafolio
   - `social_links` - enlaces Instagram/Whastapp
3. [ ] Configurar Supabase Auth para panel de admin
4. [ ] Implementar cliente Supabase en el frontend
5. [ ] Reemplazar calls API a endpoints REST con llamadas Supabase
6. [ ] Migrar todos los datos simulados a la base de datos
7. [ ] Configurar RLS (Row Level Security) apropiado

### Endpoints/Supabase Methods Necesarios
- `supabase.from('services').select('*')`
- `supabase.from('professionals').select('*')`
- `supabase.from('products').select('*')`
- `supabase.from('appointments').select('*')`
- `supabase.from('gallery').select('*')`

### Restricciones
- Mantener tipos TypeScript actuales
- No romper componentes existentes
- Mantener fallback de datos si falla la conexión

---

## Fase 04: Autenticación y Panel de Admin 🔐
**Objetivo**: Implementar autenticación segura para el panel de administración

### Tareas
1. [ ] Integrar Supabase Auth
2. [ ] Crear flujo de login/logout en el admin panel
3. [ ] Proteger rutas del panel de admin
4. [ ] Implementar roles de usuario (admin vs. cliente)
5. [ ] Agregar recuperación de contraseña
6. [ ] Sesiones persistentes

### Características
- Login con email y password
- Protección de rutas del AdminPanel
- Botón "Ver sitio público" que hace logout
- Panel solo accesible con credenciales válidas

### Restricciones
- Diseño visual existente del admin panel mantener
- Los colores `#171717`, `#eeebe4`, `#211f1d` mantener
- No rehacer la interfaz del admin, solo agregar auth

---

## Fase 05: Nuevas Funcionalidades y Optimizaciones 🚀
**Objetivo**: Agregar mejoras y nuevas features después de base funcional

### 5.1 Carrito y Pagos Complejos
- [ ] Integración real con Mercado Pago API
- [ ] Validación de stock en tiempo real
- [ ] Carrito persistente (localStorage o backend)
- [ ] Cálculo de sumas con impuestos
- [ ] Facturación y recibos

### 5.2 React Router y Navegación
- [ ] Agregar React Router para rutas nombradas
- [ ] Rutas públicas vs. protegidas
- [ ] Navegación profunda ( /servicios, /productos, /admin )
- [ ] Links en header/footer funcionando como rutas

### 5.3 TanStack Query
- [ ] Reemplazar hooks personalizados con TanStack Query
- [ ] Cache automático de datos
- [ ] Refetch en background
- [ ] Estados de carga y error manejados

### 5.4 Testing
- [ ] Vitest para unit tests de hooks y componentes
- [ ] Playwright para E2E tests
- [ ] Tests de los flujos críticos (reserva, carrito, admin login)

### 5.5 Optimizaciones de Performance
- [ ] Code splitting por rutas
- [ ] Lazy loading de imágenes y componentes
- [ ] Memoización donde corresponda
- [ ] Reducción de re-renders

### 5.6 Accesibilidad Mejorada
- [ ] Mejora en labels y ARIA labels
- [ ] Navegación solo con teclado
- [ ] Contraste de colores (ya verificado con Tailwind)
- [ ] Reduced motion support

---

## Hitos y Fechas Estimadas

| Fase | Nombre | Estado | Prioridad |
|------|--------|--------|-----------|
| 01 | Análisis y Estructuración | ✅ Complegada | Alta (actual) |
| 02 | Conexión API Simulada | ⏳ Pendiente | Alta |
| 03 | Integración Supabase | ⏳ Pendiente | Alta |
| 04 | Autenticación Admin | ⏳ Pendiente | Media |
| 05 | Nuevas Funcionalidades | ⏳ Pendiente | Media/Baja |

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
- React Router (Fase 05)
- TanStack Query (Fase 05)
- Mercado Pago SDK (Fase 05)
- Vitest (Fase 05)
- Playwright (Fase 05)

---

## Checklist de Verificación por Fase

### ✅ Fase 01 Complegados
- [x] docs/PROJECT_CONTEXT.md creado
- [x] docs/CURRENT_STATE.md creado
- [x] docs/TECH_STACK.md creado
- [x] docs/ROADMAP.md creado
- [x] AGENTS.md actualizado con nuevas reglas
- [x] src/types.ts creado (migración de data.ts)
- [x] src/api/index.ts creado (módulo API con mocks)
- [x] .env.example creado
- [ ] Sin modificaciones en diseño visual
- [ ] Sin nuevas dependencias instaladas
- [ ] Sin backend real creado

### ⏳ Próximo: Fase 02
- [ ] Levantar servidor JSON mock en localhost:3000
- [ ] Probar VITE_API_BASE_URL
- [ ] Verificar hooks API funcionando
- [ ] Documentar resultados en roadmap

---

## Próximo Paso Recomendado Imediato

**Ejecutar Fase 02: Conexión API Simulada**

1. Crear un archivo `server.json` o usar `json-server` para levantar un API mock
2. Ejecutar: `json-server --watch db.json --port 3000`
3. Definir `db.json` con la estructura de la peluquería
4. Probar: `VITE_API_BASE_URL=http://localhost:3000 npx vite dev`
5. Verificar que todos los datos vienen del servidor y los mocks son opcionales
6. Regresar a roadmap y marcar esta fase como completada

**Nota Importante**: Esta acción (Fase 02) NO implica instalar json-server ni nuevas dependencias. Es solo probar la configuración con lo que ya existe. La instalación de json-server ocurrirá en Fase 03 autorizada.