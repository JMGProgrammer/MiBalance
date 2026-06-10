# Planificación por Fases — MiBalance

Plan de desarrollo organizado por fases para la construcción de MiBalance.

---

## Resumen de Fases

| Fase | Nombre | Duración Estimada | Estado |
|------|--------|-------------------|--------|
| 0 | Configuración Inicial | 1-2 días | ✅ Completado |
| 1 | Base de Datos y Servicios | 2-3 días | ✅ Completado (con modo demo) |
| 2 | UI Core y Layout | 3-4 días | ✅ Completado |
| 3 | Funcionalidad Principal | 4-5 días | ✅ Completado |
| 4 | Gráficas y Visualización | 3-4 días | ⏳ Pendiente |
| 5 | Presupuestos y Alertas | 2-3 días | ✅ Completado (parcial) |
| 6 | Exportación (CSV + PDF) | 2-3 días | ✅ Completado |
| 7 | Responsive y Pulido | 2-3 días | ⏳ Pendiente |
| 8 | Testing y Despliegue | 2-3 días | ⏳ Pendiente |

**Progreso**: 6/9 fases completadas

---

## Fase 0: Configuración Inicial ✅

**Objetivo**: Tener el proyecto funcionando con el stack base.

### Tareas
- [x] Inicializar proyecto con Vite + React + TypeScript
- [x] Configurar Tailwind CSS con paleta de colores personalizada
- [x] Configurar ESLint + Prettier
- [x] Configurar Husky + lint-staged
- [x] Crear estructura de carpetas del proyecto
- [x] Configurar variables de entorno (`.env.example`)
- [x] Verificar que `npm run dev` funciona correctamente

---

## Fase 1: Base de Datos y Servicios ✅

**Objetivo**: Tener la capa de datos funcionando con Neon PostgreSQL.

### Tareas
- [x] Configurar `@neondatabase/serverless`
- [x] Crear servicio de categorías (`categories.service.ts`)
- [x] Crear servicio de movimientos (`movements.service.ts`)
- [x] Crear servicio de presupuestos (`budgets.service.ts`)
- [x] Crear servicio de configuración (`config.service.ts`)
- [x] Crear stores de Zustand para cada entidad
- [x] Modo demo con datos de ejemplo cuando no hay conexión a Neon
- [x] Filtros SQL reales en `movements.service.ts`

### Notas
- Los servicios funcionan en modo demo si no hay URL de Neon configurada
- Los IDs en modo demo usan contador en memoria
- Los tipos `numeric` de Neon se retornan como string (manejado en formatters)

---

## Fase 2: UI Core y Layout ✅

**Objetivo**: Tener la estructura visual de la aplicación.

### Tareas
- [x] Crear componentes UI base:
  - [x] Button (primario, secundario, peligro)
  - [x] Input (con label y error)
  - [x] Card
  - [x] Modal
  - [x] Toast
  - [x] ProgressBar
  - [x] Select
- [x] Crear layout principal:
  - [x] Header con logo y nombre
  - [x] Sidebar de navegación (desktop)
  - [x] Bottom navigation bar (móvil)
- [x] Configurar React Router con rutas base
- [x] Crear páginas placeholders

---

## Fase 3: Funcionalidad Principal ✅

**Objetivo**: CRUD completo de movimientos y categorías.

### Tareas

#### Movimientos
- [x] Formulario de creación de movimiento
- [ ] Formulario de edición de movimiento (pendiente)
- [x] Lista de movimientos con orden cronológico
- [x] Filtros: tipo, categoría, búsqueda
- [x] Modal de confirmación para eliminar
- [x] Toast de feedback (éxito/error)
- [x] Validación de formularios

#### Categorías
- [x] Lista de categorías (gasto e ingreso)
- [x] Formulario de creación de categoría
- [ ] Formulario de edición de categoría (pendiente)
- [x] Eliminación con confirmación

#### Configuración
- [x] Selector de moneda
- [x] Persistencia en localStorage (modo demo)

---

## Fase 4: Gráficas y Visualización ⏳

**Objetivo**: Dashboard con gráficas interactivas.

### Tareas
- [ ] Configurar Chart.js con react-chartjs-2
- [ ] Crear componente ChartIncomeExpense (barras)
- [ ] Crear componente ChartCategoryDistribution (torta)
- [ ] Crear componente ChartTrend (línea)
- [ ] Dashboard principal:
  - [x] Tarjetas resumen (ingresos, gastos, balance)
  - [ ] Gráfica de barras (ingresos vs gastos mensual)
  - [x] Últimos movimientos
- [x] Navegación entre meses (anterior/siguiente)
- [ ] Tooltips interactivos en gráficas

### Nota
- La página Charts existe con barras CSS manuales
- Chart.js está en dependencias pero no se ha integrado

---

## Fase 5: Presupuestos y Alertas ✅ (parcial)

**Objetivo**: Sistema de presupuestos con indicadores visuales.

### Tareas
- [x] Página de presupuestos
- [x] Formulario de creación de presupuesto
- [ ] Formulario de edición de presupuesto (pendiente)
- [x] Barra de progreso por categoría
- [x] Alerta al 80% (amarillo) y 100% (rojo)
- [ ] Reinicio automático de presupuestos cada mes (pendiente)
- [ ] Indicador de presupuesto en Dashboard (pendiente)

---

## Fase 6: Exportación (CSV + PDF) ✅

**Objetivo**: Exportar datos en CSV y generar reportes PDF.

### Tareas
- [x] Implementar generación de CSV
- [x] Botón de descarga de CSV con filtros aplicados
- [x] CSV escape RFC 4180
- [x] Implementar generación de PDF con jsPDF
- [x] PDF con resumen del período
- [x] PDF con tabla de movimientos
- [ ] PDF con gráficas (pendiente)

---

## Fase 7: Responsive y Pulido ⏳

**Objetivo**: Asegurar que la app funcione perfectamente en todos los dispositivos.

### Tareas
- [ ] Revisar layout en móvil (375px)
- [ ] Revisar layout en tablet (768px)
- [ ] Revisar layout en desktop (1024px+)
- [ ] Ajustar tamaños de fuente y espaciados
- [ ] Optimizar gráficas para móvil
- [ ] Animaciones y transiciones suaves
- [x] Estados de carga (skeletons)
- [x] Estados vacíos (sin movimientos, sin datos)
- [x] Manejo de errores de conexión (toasts)
- [ ] Accesibilidad básica (contraste, focus states)

---

## Fase 8: Testing y Despliegue ⏳

**Objetivo**: Asegurar calidad y desplegar la aplicación.

### Tareas
- [ ] Configurar Vitest
- [ ] Tests unitarios para utilidades (formatters, csv)
- [ ] Tests unitarios para servicios
- [ ] Testing manual de todos los flujos
- [ ] Configurar despliegue (Vercel/Netlify)
- [ ] Verificar variables de entorno en producción
- [ ] Documentación final del proyecto

---

## Pendientes Principales

1. **Fase 4**: Integrar Chart.js para gráficas reales
2. **Fase 7**: Responsive y pulido visual
3. **Fase 8**: Tests y despliegue
4. **Funcionalidad**: Formularios de edición (movimientos, categorías, presupuestos)

---

*Planificación creada el 08/06/2026*
*Última actualización: 10/06/2026*
