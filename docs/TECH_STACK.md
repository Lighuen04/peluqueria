# Proyecto Casa Alba - Stack Tecnológico

## Tecnologías Instaladas Realmente

### Lenguajes y Framework
- **TypeScript**: 5.7 - Versión declarada en tsconfig.json y package.json
- **React**: 19 - Versión declarada en package.json
- **React DOM**: 19 - Versión declarada en package.json

### Build y Dev Tools
- **Vite**: 8 - Versión declarada en package.json (^8.1.7)
- **pnpm**: Gestor de paquetes (configurado en package.json, lockfile: pnpm-lock.yaml)
- **oxfmt**: Formateador de código (versión: ^0.76.0 en package.json)

### Styling
- **Tailwind CSS**: 4 - Versión declarada en package.json (^4.0.0)
- **PostCSS**: No necesario con Tailwind v4 (configurado en vite.config.ts)

### Nota sobre versiones
- **package.json** declara las versiones ^19.0.0, ^8.1.7, ^4.0.0, ^5.7.0, etc.
- **pnpm-lock.yaml** contiene las versiones resueltas y actual exactas.
- La diferencia entre versiones declaradas y resueltas debe respetarse; no se deben mezclar números de versión sin distinción.

### Plugins de Figma Make
- Los siguientes plugins están configurados en `vite.config.ts` como parte del entorno Figma Make:
  - `@vitejs/plugin-react` - Integración React para Vite
  - `@tailwindcss/vite` - Plugin de Tailwind para Vite
  - `figma-make-kit-plugin` - Plugin oficial Figma Make
  - `figma-site-configuration` - Configuración del sitio desde Figma
  - `figma-public-dir-sync` - Sincronización de directorio público
  - `figma-linked-package-sourcemaps` - Sourcemaps para paquetes ligados
  - `figma-error-overlay-replay` - Sobreposición de errores
  - `figma-missed-update-reload` - Recarga por actualizaciones perdidas
  - `figma-react-refresh-boundary-fallback` - Fallback boundary React Refresh
- **Estos plugins no son dependencias npm instaladas independientes.** Forman parte de la configuración de Figma Make generada y no deben añadirse ni quitarse mediante `pnpm add` ni actualizarse por separado. Su presencia en vite.config.ts es obligatoria para el correcto funcionamiento del Make app.

### Tipos y Types
- TypeScript 5.7 configurado en tsconfig.json con strict mode activado
- Tipado estricto sujeto a revisión de la configuración de tsconfig.json

## Tecnologías Propuestas para Futuras Etapas (según ROADMAP.md)

### Fase 03: Integración Supabase
- **Supabase**: Plataforma backend completa (PostgreSQL, Auth, Storage)
- **PostgreSQL**: Base de datos relacional
- **Supabase Auth**: Autenticación de usuarios y administradores

### Fase 05 / 06: Enrutamiento y gestión de estado
- **TanStack Query**: Fetching, caching y sincronización de datos del servidor (Fase 06)
- **React Router**: Navegación y rutas protegidas (Fase 06)
- **Zod**: Validación de esquemas TypeScript (Fase 05)
- **React Hook Form**: Gestión de formularios (Fase 05)

### Fase 12: Comercio y pagos
- **Mercado Pago**: Integración de pagos (Argentina) (Fase 12)

### Fase 13: Testing
- **Vitest**: Unit testing (compatibilidad con Vite) (Fase 13)
- **Playwright**: E2E testing (Fase 13)

### Despliegue
- **Vercel**: Despliegue y hosting (Fase 14)
- **Netlify**: Alternativa de hosting (Fase 14)

## Tecnologías Opcionales

- **Lucide React**: Conjunto de iconos (opcional, no crítico)
- **FullCalendar**: Calendario para reservas (opcional)
- **Recharts**: Gráficos de estadísticas (opcional)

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

**Restricción**: No instalar ni actualizar dependencias en esta fase. Los plugins de Figma Make en vite.config.ts no deben modificarse ni actualizarse por separado.

## Finalidad de Cada Tecnología (según fase prevista)

| Tecnología | Finalidad | FasePrevista |
|------------|-----------|--------------|
| React 19 | Interfaz de usuario | Existente |
| TypeScript 5.7 | Tipado seguro | Existente (sujeto a revisión tsconfig) |
| Vite 8 | Dev server y build | Existente |
| Tailwind CSS 4 | Estilos utility-first | Existente |
| pnpm | Gestión de paquetes | Existente |
| oxfmt | Formato de código | Existente |
| Supabase | Backend, Auth, DB | Futura (Fase 03+) |
| TanStack Query | Caching y fetching | Futura (Fase 06) |
| React Router | Navegación profunda | Futura (Fase 06) |
| Zod | Validación de esquemas | Futura (Fase 05) |
| React Hook Form | Gestión de formularios | Futura (Fase 05) |
| Mercado Pago | Pagos integrados | Futura (Fase 12+) |
| Vitest | Unit testing | Futura (Fase 13) |
| Playwright | E2E testing | Futura (Fase 13) |
| Vercel | Despliegue | Futura (Fase 14) |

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
- `VITE_API_BASE_URL`: URL base del backend (opcional, usa mocks si no definido) - para cuando se autorice el backend
- `PORT`: Puerto del servidor de desarrollo (8443 por defecto en vite.config.ts, configurado en package.json)
- `NODE_ENV`: Modo development o production

## Integración con Figma Make

El proyecto fue generado con **Figma Make** y mantiene las siguientes integraciones:

1. **site.json**: Configuración del sitio desde Figma (vite.config.ts línea 7)
2. **Preview server**: Vite dev server en puerto 8443 por defecto (configurado en package.json y vite.config.ts)
3. **Build**: `vite build` genera los archivos estáticos
4. **Preview**: `vite preview` para vista previa posterior a build
5. **Plug-ins oficiales**: Varios plugins de Figma Make en vite.config.ts

Estos plugins de Figma Make **no deben removirse** de vite.config.ts ya que forman parte del funcionamiento del Make app. No son dependencias npm separadas.