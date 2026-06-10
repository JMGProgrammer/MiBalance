# Changelog — MiBalance

Registro de cambios significativos en el proyecto.

---

## [0.2.0] - 2026-06-10

### Fixed
- `formatCurrency` ahora acepta `number | string` (Neon retorna `numeric` como string)
- `pdf.ts` helper `toFixed()` para manejar amounts como string
- CSV escaping vulnerable — implementado escape RFC 4180
- Valores hardcodeados en `budgets.service.ts` (`6/2026`) → `getCurrentMonth/Year()`
- IDs de demo con `Date.now()` → contador en memoria (evita colisiones)
- Ruta duplicada `/movements/new` → inicializa modal desde URL params
- `any` explícito en estados locales → tipos reales (`Movement | null`, etc.)

### Added
- `src/hooks/useToast.ts` — hook para feedback de toasts en UI
- `src/hooks/useMonthlyMovements.ts` — hook con filtrado mensual memoizado
- `src/constants/defaults.ts` — constantes centralizadas de moneda
- Filtros SQL reales en `movements.service.ts` (tipo, categoría, fechas, búsqueda)
- Validación de formularios con feedback visual (Movements, Categories, Budgets)
- Toast de éxito/error en todas las operaciones CRUD
- Búsqueda con componente `Input` reutilizable
- JSDoc en `db.ts` documentando limitaciones del modo demo
- README del root reescrito con formato estandarizado

### Changed
- Servicios: eliminados try/catch redundantes
- Servicios: `let` → `const` para arrays que no se reasignan
- Pages: integrado `useToast` en Movements, Categories, Budgets
- Settings: fix `setSelectedCurrency` en effect

---

## [0.1.0] - 2026-06-08

### Added
- Creación de especificaciones funcionales (`sdd/functional-specs.md`)
  - 35 requisitos funcionales (F-01 a F-35)
  - Reglas de negocio
  - Modelo de datos simplificado
  - Criterios de aceptación
  - Identidad visual y paleta de colores
- Creación de especificaciones técnicas (`sdd/technical-specs.md`)
  - Stack: React + Vite, TypeScript, Tailwind CSS, Chart.js
  - Base de datos: Neon PostgreSQL con @neondatabase/serverless
  - Estructura del proyecto
  - Esquema SQL de base de datos
  - Patrones de servicios y stores
- Documentación inicial (`docs/`)
- Referencia de diseño visual (`images/design-reference.md`)
- Planificación por fases (`docs/planificacion.md`)

### Configuración (Fase 0)
- Proyecto inicializado con Vite + React + TypeScript
- Tailwind CSS configurado con paleta de colores personalizada
- ESLint + Prettier configurados
- Husky + lint-staged para git hooks
- Variables de entorno configuradas
- Estructura de carpetas del proyecto creada
- Tipos TypeScript definidos (Movement, Category, Budget, Config)
- Servicios de base de datos (movements, categories, budgets, config)
- Stores de Zustand para gestión de estado
- Componentes UI base (Button, Input, Card, Modal, ProgressBar, Select, Alert, Toast)
- Componentes de layout (Header, Sidebar, BottomNav, Layout)
- Páginas principales (Dashboard, Movements, Charts, Budgets, Categories, Settings)
- Enrutamiento configurado con React Router
- Modo demostración sin conexión a base de datos

---

*Este archivo se actualizará con cada cambio significativo del proyecto.*
