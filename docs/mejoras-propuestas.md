# Plan de Mejoras — MiBalance

Documento con las mejoras del proyecto. Todas las mejoras críticas e importantes han sido implementadas.

---

## Estado Resumen

| Prioridad | Total | Completadas | Pendientes |
|-----------|-------|-------------|------------|
| P0 — Críticas | 7 | 7 ✅ | 0 |
| P1 — Importantes | 8 | 5 ✅ | 3 |
| P2 — Menores | 3 | 2 ✅ | 1 |
| **Total** | **18** | **14** | **4** |

---

## P0 — CRÍTICAS ✅ Todas completadas

### C1. Eliminar `any` en estados locales ✅

**Archivos modificados:**
- `src/pages/Movements/Movements.tsx` — `useState<any>` → `useState<Movement | null>`
- `src/pages/Categories/Categories.tsx` — `useState<any>` → `useState<Category | null>`
- `src/pages/Budgets/Budgets.tsx` — `useState<any>` → `useState<Budget | null>`

---

### C2. Implementar filtros reales en `movements.service.ts` ✅

**Archivo:** `src/services/movements.service.ts`

Implementados filtros SQL dinámicos con `sql.query()` para tipo, categoría, fechas y búsqueda.

---

### C3. Corregir valores hardcodeados en `budgets.service.ts` ✅

**Archivo:** `src/services/budgets.service.ts`

Reemplazado `${month || 6} AND b.year = ${year || 2026}` por `getCurrentMonth()` y `getCurrentYear()`.

---

### C4. Corregir IDs de demo ✅

**Archivos modificados:**
- `src/services/movements.service.ts` — contador en memoria
- `src/services/categories.service.ts` — contador en memoria
- `src/services/budgets.service.ts` — contador en memoria

---

### C5. Agregar manejo de errores en UI ✅

**Creado:** `src/hooks/useToast.ts`

Integrado en Movements, Categories y Budgets con toasts de éxito/error.

---

### C6. Validación de formularios ✅

**Archivos modificados:** Movements.tsx, Categories.tsx, Budgets.tsx

Validaciones:
- Movements: monto > 0, categoría requerida, fecha requerida
- Categories: nombre obligatorio, máx 50 caracteres
- Budgets: categoría requerida, límite > 0

---

### C7. Fix CSV escaping vulnerable ✅

**Archivo:** `src/utils/csv.ts`

Implementado escape RFC 4180 con función `escapeCSV()`.

---

## P1 — IMPORTANTES

### I1. Crear custom hooks ✅

**Creados:**
- `src/hooks/useMonthlyMovements.ts` — filtrado mensual memoizado
- `src/hooks/useToast.ts` — feedback de toasts

---

### I2. Integrar Chart.js o eliminar la dependencia ⏳

**Estado:** `chart.js` y `react-chartjs-2` están en `package.json` pero no se usan.

Pendiente decidir: integrar Chart.js o eliminar dependencias y usar barras CSS.

---

### I3. Extraer lógica de forms a custom hooks ⏳

**Propuesta:** Crear `src/hooks/useFormModal.ts` para reducir repetición de modal + form + validación.

---

### I4. Centralizar valores por defecto de moneda ✅

**Creado:** `src/constants/defaults.ts`

Reemplazados valores hardcodeados `'USD'` y `'$'` en Movements.tsx.

---

### I5. Corregir ruta duplicada en App.tsx ✅

**Archivo:** `src/pages/Movements/Movements.tsx`

Ruta `/movements/new` inicializa modal desde URL params con `useSearchParams`.

---

### I6. Usar componente `Input` reutilizable en búsqueda ✅

**Archivo:** `src/pages/Movements/Movements.tsx`

Reemplazado `<input>` nativo por `<Input>` con clase `pl-10` para el ícono.

---

### I7. Agregar tests unitarios básicos ⏳

**Pendiente:** Configurar Vitest y crear tests para formatters, csv y servicios.

---

### I8. Crear Directorio `hooks/` ✅

**Creado:** `src/hooks/` con archivos:
- `useToast.ts`
- `useMonthlyMovements.ts`

---

## P2 — MENORES

### M1. Actualizar README.md del root ✅

Reescrito con formato estandarizado (stack, requisitos, comandos, estructura, docs).

---

### M2. Unificar carpetas de documentación ⏳

Pendiente mover `sdd/` dentro de `docs/` y actualizar referencias.

---

### M3. Documentar limitaciones del modo demo ✅

**Archivo:** `src/services/db.ts`

Agregado JSDoc en `isConnected()` documentando limitaciones del modo demo.

---

## Pendientes para siguiente iteration

1. **I2**: Integrar Chart.js o eliminar dependencias
2. **I3**: Crear `useFormModal` hook
3. **I7**: Configurar Vitest y escribir tests
4. **M2**: Unificar carpetas `sdd/` y `docs/`

---

*Documento actualizado el 10/06/2026*
*14/18 mejoras completadas*
