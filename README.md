# MiBalance

> Gestor de finanzas personales moderno y minimalista.

**MiBalance** es una aplicación web para el registro y control de gastos e ingresos personales. Permite llevar un seguimiento financiero, visualizar datos con gráficas, establecer presupuestos y exportar reportes. Construida con React, Vite y Neon PostgreSQL.

---

## Stack

| Capa          | Tecnología                  |
| ------------- | --------------------------- |
| Frontend      | React 19 + TypeScript       |
| Bundler       | Vite 8                      |
| Estilos       | Tailwind CSS v4             |
| State         | Zustand                     |
| Base de datos | Neon (PostgreSQL serverless)|
| Gráficas      | Chart.js + react-chartjs-2  |
| Iconos        | Lucide React                |
| Testing       | Vitest (pendiente)          |

---

## Requisitos

- Node.js 22 LTS o superior
- npm 10+
- Una cuenta en [Neon](https://neon.tech) (gratuita, para la base de datos)

---

<img src="/public/screenshots/ss1.PNG" width="1200" alt="screenshot1">

---
## Instalación y uso local

```bash
# 1. Clonar el repositorio
git clone <repo-url>
cd mibalance

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
# Editar .env con la DATABASE_URL de Neon

# 4. Iniciar servidor de desarrollo
npm run dev
```

Abrir [http://localhost:5173](http://localhost:5173).

> Si no se configura la URL de Neon, la app funciona en modo demo con datos de ejemplo.

---

## Comandos disponibles

| Comando              | Descripción                       |
| -------------------- | --------------------------------- |
| `npm run dev`        | Inicia servidor de desarrollo     |
| `npm run build`      | Compila para producción           |
| `npm run preview`    | Vista previa del build            |
| `npm run lint`       | Ejecuta ESLint                    |
| `npm run lint:fix`   | Corrige errores de lint           |
| `npm run format`     | Formatea código con Prettier      |
| `npm run format:check` | Verifica formato                |
| `npm run type-check` | Verifica tipos TypeScript         |
| `npm run test`       | Ejecuta tests unitarios           |

---

## Estructura del proyecto

```
src/
├── components/
│   ├── ui/                 # Primitivas (Button, Input, Card, Modal, etc.)
│   ├── layout/             # Header, Sidebar, BottomNav, Layout
│   ├── charts/             # Componentes de gráficas
│   └── common/             # Alert, Toast
├── pages/
│   ├── Dashboard/          # Panel principal con resumen
│   ├── Movements/          # CRUD de movimientos
│   ├── Charts/             # Gráficas y visualización
│   ├── Budgets/            # Presupuestos por categoría
│   ├── Categories/         # Gestión de categorías
│   └── Settings/           # Configuración de moneda
├── hooks/                  # Custom hooks
├── services/               # Capa de acceso a datos (Neon + demo)
├── stores/                 # Zustand stores
├── types/                  # Definiciones TypeScript
├── utils/                  # Utilidades (formatters, csv, pdf)
├── constants/              # Constantes globales (monedas, categorías)
├── App.tsx                 # Enrutamiento principal
├── main.tsx                # Entry point
└── index.css               # Estilos globales + tema Tailwind
```

---

## Documentación del proyecto

Los documentos de diseño y especificación se encuentran en la carpeta [`docs/`](docs/):

| Archivo                        | Contenido                                                          |
| ------------------------------ | ------------------------------------------------------------------ |
| `docs/README.md`               | Índice de documentación del proyecto                               |
| `docs/planificacion.md`        | Plan de trabajo por fases con estimaciones                         |
| `docs/decisions.md`            | Decisiones de arquitectura (ADR)                                   |
| `docs/changelog.md`            | Historial de cambios significativos                                |
| `docs/mejoras-propuestas.md`   | Plan de mejoras de código y arquitectura                           |
| `sdd/functional-specs.md`      | Especificaciones funcionales (requisitos, reglas de negocio, UX)   |
| `sdd/technical-specs.md`       | Especificaciones técnicas (arquitectura, API, schema)              |

> ⚠️ Este README debe mantenerse sincronizado con los cambios del proyecto. Si se modifican rutas, dependencias o funcionalidades, actualiza este documento.

---

## Licencia

MIT
