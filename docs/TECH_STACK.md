# Proyecto Casa Alba - Stack Tecnológico

## Tecnologías Instaladas Realmente

### Lenguajes y Framework
- **TypeScript**: 5.7 - Tipado estricto en todo el proyecto
- **React**: 19 - Biblioteca UI principal
- **React DOM**: 19 - Renderizado al DOM

### Build y Dev Tools
- **Vite**: 8 - Herramienta de build y dev server
- **pnpm**: Gestor de paquetes (configurado en package.json)
- **oxfmt**: Formateador de código

### Styling
- **Tailwind CSS**: 4 - Framework CSS utility-first
- **PostCSS**: No necesario con Tailwind v4 (configurado en vite.config.ts)

### Plugins y Integraciones Figma Make
- `@vitejs/plugin-react` - Integración React para Vite
- `@tailwindcss/vite` - Plugin de Tailwind para Vite
- `figma-make-kit-plugin` - Plugin oficial Figma Make
- `figma-site-configuration` - Configuración del sitio desde Figma
- `figma-public-dir-sync` - Sincronización de directorio público
- `figma-linked-package-sourcemaps` - Sourcemaps para paquetes ligados
- `figma-error-overlay-replay` - Sobreposición de errores
- `figma-missed-update-reload` - Recarga por actualizaciones perdidas
- `figma-react-refresh-boundary-fallback` - Fallback boundary React Refresh

### Tipos y Types
- TypeScript nativo sin configuración adicional de tsconfig más allá de lo básico

## Tecnologías Propuestas para Futuras Etapas

### Base de Datos y Backend
- **Supabase**: Plataforma backend completa (PostgreSQL, Auth, Storage)
- **PostgreSQL**: Base de datos relacional
- **Supabase Auth**: Autenticación de usuarios y administradores

### Gestión de Estado y Datos
- **TanStack Query**: Fetching, caching y sincronización de datos del servidor

### Formularios y Validación
- **React Hook Form**: Gestión de formularios
- **Zod**: Validación de esquemas TypeScript

### Enrutamiento
- **React Router**: Navegación y rutas protegidas

### Pagos y Servicios Externos
- **Mercado Pago**: Integración de pagos (Argentina)

### Testing
- **Vitest**: Unit testing (compatibilidad con Vite)
- **Playwright**: E2E testing

### Despliegue
- **Vercel**: Despliegue y hosting
- **Netlify**: Alternativa de hosting

### Monitoreo y Analytics
- **Google Analytics**: Seguimiento de uso
- **Sentry**: Error tracking (futuro)

## Tecnologías Opcionales

- **Lucide React**: Conjunto de iconos
- **FullCalendar**: Calendario para reservas
- **Recharts**: Gráficos de estadísticas

## Configuración Actual de Dependencies

### package.json - Dependencias Reales
```json
{
  "react": "^19.0.0",
  "react-dom": "^19.0.0"
}
```

### package.json - Dependencias de Desarrollo
```json
{
  "@types/node": "^22.0.0",
  "@types/react": "^19.0.0",
  "@types/react-dom": "^19.0.0",
  "@vitejs/plugin-react": "^6.0.0",
  "tailwindcss": "^4.0.0",
  "@tailwindcss/vite": "^4.0.0",
  "oxfmt": "^0.76.0",
  "typescript": "^5.7.0",
  "vite": "^8.1.7"
}
```

**Restricción**: No instalar ni actualizar dependencias en esta fase.

## Finalidad de Cada Tecnología

| Tecnología | Finalidad | FasePrevista |
|------------|-----------|--------------|
| React 19 | Interfaz de usuario | Existente |
| TypeScript 5.7 | Tipado seguro | Existente |
| Vite 8 | Dev server y build | Existente |
| Tailwind CSS 4 | Estilos utility-first | Existente |
| pnpm | Gestión de paquetes | Existente |
| oxfmt | Formato de código | Existente |
| Supabase | Backend, Auth, DB | Futura (Fase 03+) |
| TanStack Query | Caching y fetching | Futura (Fase 05+) |
| React Router | Navegación profunda | Futura (Fase 05+) |
| Zod | Validación de esquemas | Futura (Fase 05+) |
| React Hook Form | Gestión de formularios | Futura (Fase 05+) |
| Mercado Pago | Pagos integrados | Futura (Fase 12+) |
| Vitest | Unit testing | Futura (Fase 13+) |
| Playwright | E2E testing | Futura (Fase 13+) |
| Vercel | Despliegue | Futura |

## Configuración de Entorno

### .env.example
```env
# API Configuration
# VITE_API_BASE_URL=http://localhost:3000

# Server configuration
PORT=3000
NODE_ENV=development
```

### Variables de Entorno Soportadas por Vite
- `VITE_API_BASE_URL`: URL base del backend (opcional, usa mocks si no definido)
- `PORT`: Puerto del servidor de desarrollo (8443 por defecto en vite.config.ts)
- `NODE_ENV`: Modo development o production

## Integración con Figma Make

El proyecto fue generado con **Figma Make** y mantiene las siguientes integraciones:

1. **site.json**: Configuración del sitio desde Figma (vite.config.ts línea 7)
2. **Preview server**: Vite dev server en puerto 8443 por defecto
3. **Build**: `vite build` genera los archivos estáticos
4. **Preview**: `vite preview` para vista previa posterior a build
5. **Plug-ins oficiales**: Varios plugins de Figma Make en vite.config.ts

Estos plugins de Figma Make **no deben removirse** de vite.config.ts ya que forman parte del funcionamiento del Make app.