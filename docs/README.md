# MiBalance — Documentación del Proyecto

## Descripción

**MiBalance** es una aplicación web para el registro y control de gastos e ingresos personales. Permite llevar un seguimiento financiero, visualizar datos con gráficas, establecer presupuestos y exportar reportes.

---

## Estado del Proyecto

| Fase | Estado |
|------|--------|
| Diseño funcional | ✅ Completado |
| Diseño técnico | ✅ Completado |
| Configuración del proyecto (Fase 0) | ✅ Completado |
| Base de Datos y Servicios (Fase 1) | ✅ Completado (con modo demo) |
| UI Core y Layout (Fase 2) | ✅ Completado |
| Funcionalidad Principal (Fase 3) | ✅ Completado |
| Gráficas y Visualización (Fase 4) | ⏳ Pendiente |
| Presupuestos y Alertas (Fase 5) | ⏳ Pendiente |
| Exportación CSV + PDF (Fase 6) | ✅ Completado |
| Responsive y Pulido (Fase 7) | ⏳ Pendiente |
| Testing y Despliegue (Fase 8) | ⏳ Pendiente |

---

## Estructura del Repositorio

```
mibalance/
├── sdd/                        # Software Design Documents
│   ├── functional-specs.md     # Especificaciones funcionales
│   └── technical-specs.md      # Especificaciones técnicas
├── docs/                       # Documentación del proyecto
│   ├── README.md               # Este archivo
│   ├── changelog.md            # Historial de cambios
│   ├── decisions.md            # Decisiones de arquitectura
│   ├── planificacion.md        # Plan de desarrollo por fases
│   └── mejoras-propuestas.md   # Plan de mejoras de código
├── images/                     # Imágenes de referencia
│   └── design-reference.md     # Guía visual de diseño
├── src/
│   ├── components/
│   │   ├── ui/                 # Button, Input, Card, Modal, ProgressBar, Select
│   │   ├── charts/             # Componentes de gráficas
│   │   ├── layout/             # Header, Sidebar, BottomNav, Layout
│   │   └── common/             # Alert, Toast
│   ├── pages/
│   │   ├── Dashboard/          # Panel principal con resumen
│   │   ├── Movements/          # CRUD de movimientos
│   │   ├── Charts/             # Gráficas y visualización
│   │   ├── Budgets/            # Presupuestos por categoría
│   │   ├── Categories/         # Gestión de categorías
│   │   └── Settings/           # Configuración de moneda
│   ├── hooks/                  # Custom hooks (useToast, useMonthlyMovements)
│   ├── services/               # Capa de acceso a datos (Neon + demo)
│   ├── stores/                 # Zustand stores
│   ├── types/                  # Definiciones TypeScript
│   ├── utils/                  # Utilidades (formatters, csv, pdf)
│   ├── constants/              # Constantes (currencies, defaults, defaultCategories)
│   ├── App.tsx                 # Enrutamiento principal
│   ├── main.tsx                # Entry point
│   └── index.css               # Estilos globales + tema Tailwind
├── public/                     # Assets estáticos
├── .env.example                # Variables de entorno de ejemplo
├── vite.config.ts              # Configuración de Vite
└── package.json
```

---

## Documentos Relacionados

| Documento | Ubicación | Descripción |
|-----------|-----------|-------------|
| Functional Specs | `sdd/functional-specs.md` | Requisitos funcionales, reglas de negocio, diseño UI |
| Technical Specs | `sdd/technical-specs.md` | Stack tecnológico, estructura, esquema DB |
| Design Reference | `images/design-reference.md` | Paleta de colores, referencias visuales |
| Planificación | `docs/planificacion.md` | Plan de desarrollo por fases |
| Changelog | `docs/changelog.md` | Historial de cambios |
| Decisiones | `docs/decisions.md` | ADR de arquitectura |
| Mejoras | `docs/mejoras-propuestas.md` | Plan de mejoras de código |

---

## Última Actualización

- **Fecha**: 10/06/2026
- **Cambios**: Sincronización de documentación. Implementadas mejoras críticas de código (tipado, filtros SQL, validación de forms, CSV escaping, custom hooks).

---

*Este documento se actualizará sincronizadamente con el proceso de desarrollo.*
