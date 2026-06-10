# Technical Specification — MiBalance

## 1. Stack Tecnológico

### 1.1 Frontend

| Capa | Tecnología | Versión | Justificación |
|------|------------|---------|---------------|
| Framework | React | 18.x | Ecosistema maduro, componentes reutilizables |
| Bundler | Vite | 5.x | Build rápido, HMR, configuración mínima |
| Lenguaje | TypeScript | 5.x | Tipado estático, mejor DX, menos errores en runtime |
| Estilos | Tailwind CSS | 3.x | Utility-first, diseño consistente, responsive fácil |
| Gráficas | Chart.js | 4.x | Ligero, interactivo, buenas性能 |
| Routing | React Router | 6.x | Navegación SPA estándar |
| State | Zustand | 4.x | State management ligero y simple |

### 1.2 Backend / Base de Datos

| Capa | Tecnología | Versión | Justificación |
|------|------------|---------|---------------|
| Base de datos | Neon PostgreSQL | - | Serverless, escala automática, sin gestión de servidor |
| Conexión | @neondatabase/serverless | latest | Client HTTP oficial de Neon, WebSocket para queries |
| Migraciones | Prisma (solo migrate) | 5.x | Gestión de esquemas y migraciones (opcional, no como ORM principal) |

> **Nota**: Se usa `@neondatabase/serverless` como client principal. Si la experiencia no es satisfactoria, se migrará a Prisma como ORM completo.

### 1.3 Herramientas de Desarrollo

| Herramienta | Uso |
|-------------|-----|
| ESLint | Linting de código |
| Prettier | Formateo de código |
| Husky | Git hooks (pre-commit) |
| lint-staged | Ejecutar lint en archivos staged |

---

## 2. Estructura del Proyecto

```
mibalance/
├── public/
│   ├── favicon.ico
│   └── images/
├── src/
│   ├── assets/                  # Imágenes, fuentes, iconos estáticos
│   ├── components/              # Componentes reutilizables (UI)
│   │   ├── ui/                  # Botones, Inputs, Cards, Modals
│   │   ├── charts/              # ChartIncome, ChartExpense, ChartTrend
│   │   ├── layout/              # Sidebar, Header, BottomNav
│   │   └── common/              # Alert, Badge, ProgressBar, Tooltip
│   ├── pages/                   # Páginas/vistas de la app
│   │   ├── Dashboard/
│   │   ├── Movements/
│   │   ├── Charts/
│   │   ├── Budgets/
│   │   ├── Categories/
│   │   └── Settings/
│   ├── hooks/                   # Custom hooks
│   │   ├── useMovements.ts
│   │   ├── useCategories.ts
│   │   ├── useBudgets.ts
│   │   └── useConfig.ts
│   ├── services/                # Capa de acceso a datos
│   │   ├── db.ts                # Conexión a Neon
│   │   ├── movements.service.ts
│   │   ├── categories.service.ts
│   │   ├── budgets.service.ts
│   │   └── config.service.ts
│   ├── stores/                  # Zustand stores
│   │   ├── movementStore.ts
│   │   ├── categoryStore.ts
│   │   ├── budgetStore.ts
│   │   └── configStore.ts
│   ├── types/                   # Definiciones TypeScript
│   │   ├── movement.ts
│   │   ├── category.ts
│   │   ├── budget.ts
│   │   └── config.ts
│   ├── utils/                   # Utilidades
│   │   ├── formatters.ts        # Formateo de fechas, monedas
│   │   ├── validators.ts        # Validaciones de formularios
│   │   ├── csv.ts               # Exportación CSV
│   │   └── pdf.ts               # Generación PDF
│   ├── constants/               # Constantes globales
│   │   ├── currencies.ts
│   │   └── defaultCategories.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css                # Estilos globales + Tailwind
├── prisma/                      # (Opcional) Migraciones
│   └── schema.prisma
├── .eslintrc.cjs
├── .prettierrc
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
├── package.json
└── README.md
```

---

## 3. Modelo de Base de Datos (Neon PostgreSQL)

### 3.1 Esquema SQL

```sql
-- Tabla de categorías
CREATE TABLE categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  type VARCHAR(1) NOT NULL CHECK (type IN ('I', 'G')),  -- I=Ingreso, G=Gasto
  icon VARCHAR(50),                                       -- Nombre del icono
  color VARCHAR(7),                                       -- Código hex del color
  is_default BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de movimientos
CREATE TABLE movements (
  id SERIAL PRIMARY KEY,
  type VARCHAR(1) NOT NULL CHECK (type IN ('I', 'G')),
  amount DECIMAL(12, 2) NOT NULL CHECK (amount > 0),
  description VARCHAR(200),
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  category_id INTEGER NOT NULL REFERENCES categories(id),
  currency VARCHAR(3) NOT NULL DEFAULT 'USD',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de presupuestos
CREATE TABLE budgets (
  id SERIAL PRIMARY KEY,
  category_id INTEGER NOT NULL REFERENCES categories(id),
  amount_limit DECIMAL(12, 2) NOT NULL CHECK (amount_limit > 0),
  month INTEGER NOT NULL CHECK (month BETWEEN 1 AND 12),
  year INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(category_id, month, year)
);

-- Tabla de configuración
CREATE TABLE config (
  id SERIAL PRIMARY KEY,
  currency_code VARCHAR(3) NOT NULL DEFAULT 'USD',
  currency_symbol VARCHAR(5) NOT NULL DEFAULT '$',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices para performance
CREATE INDEX idx_movements_date ON movements(date);
CREATE INDEX idx_movements_category ON movements(category_id);
CREATE INDEX idx_movements_type ON movements(type);
CREATE INDEX idx_budgets_month_year ON budgets(month, year);
```

### 3.2 Categorías por Defecto

```sql
INSERT INTO categories (name, type, icon, color, is_default) VALUES
-- Gastos
('Alimentación', 'G', 'utensils', '#E74C3C', true),
('Transporte', 'G', 'car', '#3498DB', true),
('Entretenimiento', 'G', 'film', '#9B59B6', true),
('Salud', 'G', 'heart', '#E91E63', true),
('Educación', 'G', 'book', '#00BCD4', true),
('Servicios', 'G', 'wifi', '#FF9800', true),
('Otros Gastos', 'G', 'more-horizontal', '#95A5A6', true),
-- Ingresos
('Salario', 'I', 'briefcase', '#2ECC71', true),
('Inversiones', 'I', 'trending-up', '#1ABC9C', true),
('Otros Ingresos', 'I', 'more-horizontal', '#27AE60', true);
```

---

## 4. Conexión a Neon PostgreSQL

### 4.1 Configuración de Conexión

```typescript
// src/services/db.ts
import { neon } from '@neondatabase/serverless';

const sql = neon(import.meta.env.VITE_DATABASE_URL);

export default sql;
```

### 4.2 Variables de Entorno

```env
# .env
VITE_DATABASE_URL=postgresql://user:password@ep-xxx.us-east-2.aws.neon.tech/mibalance?sslmode=require
```

> **Importante**: Nunca commitear el `.env`. Usar `.env.example` como plantilla.

### 4.3 Patrón de Servicios

Cada entidad tiene un servicio que encapsula las queries:

```typescript
// src/services/movements.service.ts
import sql from './db';
import { Movement, CreateMovementDTO } from '../types/movement';

export const movementsService = {
  async getAll(filters?: MovementFilters): Promise<Movement[]> {
    let query = sql`
      SELECT m.*, c.name as category_name, c.color as category_color
      FROM movements m
      JOIN categories c ON m.category_id = c.id
    `;

    // Aplicar filtros dinámicamente
    if (filters?.type) {
      query = sql`SELECT * FROM (${query}) sub WHERE type = ${filters.type}`;
    }

    return query;
  },

  async create(data: CreateMovementDTO): Promise<Movement> {
    const [result] = await sql`
      INSERT INTO movements (type, amount, description, date, category_id, currency)
      VALUES (${data.type}, ${data.amount}, ${data.description}, ${data.date}, ${data.category_id}, ${data.currency})
      RETURNING *
    `;
    return result;
  },

  async update(id: number, data: Partial<CreateMovementDTO>): Promise<Movement> {
    const [result] = await sql`
      UPDATE movements
      SET ${sql(data)}, updated_at = CURRENT_TIMESTAMP
      WHERE id = ${id}
      RETURNING *
    `;
    return result;
  },

  async delete(id: number): Promise<void> {
    await sql`DELETE FROM movements WHERE id = ${id}`;
  },

  async getMonthlySummary(month: number, year: number) {
    return sql`
      SELECT
        type,
        SUM(amount) as total
      FROM movements
      WHERE EXTRACT(MONTH FROM date) = ${month}
        AND EXTRACT(YEAR FROM date) = ${year}
      GROUP BY type
    `;
  }
};
```

---

## 5. Tipos TypeScript

### 5.1 Movement

```typescript
// src/types/movement.ts
export interface Movement {
  id: number;
  type: 'I' | 'G';
  amount: number;
  description?: string;
  date: string; // ISO date string
  category_id: number;
  category_name?: string;
  category_color?: string;
  currency: string;
  created_at: string;
  updated_at: string;
}

export interface CreateMovementDTO {
  type: 'I' | 'G';
  amount: number;
  description?: string;
  date: string;
  category_id: number;
  currency: string;
}

export interface MovementFilters {
  type?: 'I' | 'G';
  category_id?: number;
  date_from?: string;
  date_to?: string;
  search?: string;
}
```

### 5.2 Category

```typescript
// src/types/category.ts
export interface Category {
  id: number;
  name: string;
  type: 'I' | 'G';
  icon?: string;
  color?: string;
  is_default: boolean;
  created_at: string;
}
```

### 5.3 Budget

```typescript
// src/types/budget.ts
export interface Budget {
  id: number;
  category_id: number;
  category_name?: string;
  category_color?: string;
  amount_limit: number;
  month: number;
  year: number;
  spent?: number; // Calculado
  percentage?: number; // Calculado
  created_at: string;
}
```

---

## 6. Stores (Zustand)

### 6.1 Movement Store

```typescript
// src/stores/movementStore.ts
import { create } from 'zustand';
import { Movement, MovementFilters } from '../types/movement';
import { movementsService } from '../services/movements.service';

interface MovementState {
  movements: Movement[];
  filters: MovementFilters;
  isLoading: boolean;
  error: string | null;
  fetchMovements: () => Promise<void>;
  addMovement: (data: CreateMovementDTO) => Promise<void>;
  updateMovement: (id: number, data: Partial<CreateMovementDTO>) => Promise<void>;
  deleteMovement: (id: number) => Promise<void>;
  setFilters: (filters: MovementFilters) => void;
}

export const useMovementStore = create<MovementState>((set) => ({
  movements: [],
  filters: {},
  isLoading: false,
  error: null,

  fetchMovements: async () => {
    set({ isLoading: true, error: null });
    try {
      const movements = await movementsService.getAll();
      set({ movements, isLoading: false });
    } catch (error) {
      set({ error: 'Error al cargar movimientos', isLoading: false });
    }
  },

  addMovement: async (data) => {
    const newMovement = await movementsService.create(data);
    set((state) => ({ movements: [newMovement, ...state.movements] }));
  },

  updateMovement: async (id, data) => {
    const updated = await movementsService.update(id, data);
    set((state) => ({
      movements: state.movements.map((m) => (m.id === id ? updated : m))
    }));
  },

  deleteMovement: async (id) => {
    await movementsService.delete(id);
    set((state) => ({
      movements: state.movements.filter((m) => m.id !== id)
    }));
  },

  setFilters: (filters) => set({ filters })
}));
```

---

## 7. Manejo de Estados de UI

### 7.1 Estados de Carga

| Estado | UI |
|--------|-----|
| `isLoading: true` | Skeleton loader / Spinner |
| `isLoading: false, data` | Contenido renderizado |
| `error` | Mensaje de error + botón reintentar |

### 7.2 Feedback al Usuario

| Acción | Mensaje |
|--------|---------|
| Crear movimiento | Toast verde: "Movimiento registrado correctamente" |
| Editar movimiento | Toast verde: "Movimiento actualizado" |
| Eliminar movimiento | Modal confirmación → Toast verde: "Movimiento eliminado" |
| Error al guardar | Toast rojo: "Error al guardar. Intenta de nuevo." |
| Conexión fallida | Banner amarillo: "Sin conexión. Los datos se guardarán localmente." |

---

## 8. Exportación

### 8.1 CSV

```typescript
// src/utils/csv.ts
export function generateCSV(movements: Movement[]): string {
  const headers = ['Fecha', 'Tipo', 'Categoría', 'Monto', 'Moneda', 'Descripción'];
  const rows = movements.map(m => [
    m.date,
    m.type === 'I' ? 'Ingreso' : 'Gasto',
    m.category_name,
    m.amount.toString(),
    m.currency,
    m.description || ''
  ]);

  return [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
}
```

### 8.2 PDF

Se usa `jspdf` + `jspdf-autotable` para generar PDFs en el navegador:

```typescript
// src/utils/pdf.ts
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export function generatePDF(data: PDFData): void {
  const doc = new jsPDF();

  // Título
  doc.setFontSize(20);
  doc.text('Reporte MiBalance', 14, 22);

  // Resumen
  doc.setFontSize(12);
  doc.text(`Período: ${data.period}`, 14, 32);
  doc.text(`Ingresos: ${data.totalIncome}`, 14, 40);
  doc.text(`Gastos: ${data.totalExpenses}`, 14, 48);
  doc.text(`Balance: ${data.balance}`, 14, 56);

  // Tabla de movimientos
  autoTable(doc, {
    startY: 65,
    head: [['Fecha', 'Tipo', 'Categoría', 'Monto', 'Descripción']],
    body: data.movements.map(m => [
      m.date,
      m.type === 'I' ? 'Ingreso' : 'Gasto',
      m.category_name,
      `${m.currency} ${m.amount}`,
      m.description || '-'
    ])
  });

  doc.save(`mibalance-reporte-${data.period}.pdf`);
}
```

---

## 9. Responsive Design

### 9.1 Breakpoints (Tailwind)

| Breakpoint | Ancho | Layout |
|------------|-------|--------|
| `sm` | ≥640px | Móvil landscape |
| `md` | ≥768px | Tablet |
| `lg` | ≥1024px | Desktop |
| `xl` | ≥1280px | Desktop grande |

### 9.2 Comportamiento por Dispositivo

| Elemento | Desktop | Móvil |
|----------|---------|-------|
| Sidebar | Visible, fijo a la izquierda | Oculta, bottom nav bar |
| Header | Completo con título | Compacto |
| Cards resumen | 3 en fila | 1 por columna (stacked) |
| Gráficas | Máximo ancho | Ancho completo, altura reducida |
| Tabla movimientos | Completa | Scroll horizontal o cards |
| Modales | Centrados | Fullscreen |

---

## 10. Performance y Optimizaciones

| Estrategia | Implementación |
|------------|----------------|
| Code splitting | Lazy loading por ruta con `React.lazy()` |
| Memoización | `React.memo()` en componentes de gráficas |
| Debounce | En búsquedas y filtros (300ms) |
| Skeleton loading | Durante carga inicial de datos |
| Imágenes | SVG para iconos (lucide-react) |
| Bundle analysis | `rollup-plugin-visualizer` para monitorear tamaño |

---

## 11. Variables de Entorno

```env
# .env.example
VITE_DATABASE_URL=tu_url_de_neon_aqui
VITE_APP_NAME=MiBalance
VITE_DEFAULT_CURRENCY=USD
VITE_DEFAULT_CURRENCY_SYMBOL=$
```

---

## 12. Scripts de Desarrollo

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    "format": "prettier --write \"src/**/*.{ts,tsx,css}\"",
    "type-check": "tsc --noEmit"
  }
}
```

---

## 13. Dependencias Principales

### Producción
```json
{
  "react": "^18.x",
  "react-dom": "^18.x",
  "react-router-dom": "^6.x",
  "zustand": "^4.x",
  "chart.js": "^4.x",
  "react-chartjs-2": "^5.x",
  "@neondatabase/serverless": "latest",
  "lucide-react": "^0.x",
  "jspdf": "^2.x",
  "jspdf-autotable": "^3.x"
}
```

### Desarrollo
```json
{
  "typescript": "^5.x",
  "@types/react": "^18.x",
  "@types/react-dom": "^18.x",
  "tailwindcss": "^3.x",
  "autoprefixer": "^10.x",
  "postcss": "^8.x",
  "eslint": "^8.x",
  "prettier": "^3.x",
  "husky": "^8.x",
  "lint-staged": "^15.x"
}
```

---

*Documento generado el 08/06/2026*
