# Decisiones de Arquitectura — MiBalance

Registro de decisiones técnicas importantes y su justificación.

---

## ADR-001: Framework Frontend — React + Vite

**Fecha**: 2026-06-08

**Estado**: Aceptada

**Contexto**: Se necesita un framework moderno, rápido y con buen ecosistema para una SPA.

**Decisión**: React con Vite como bundler.

**Justificación**:
- React tiene el ecosistema más grande y maduro
- Vite ofrece build ultrarrápido y HMR nativo
- Combinación probada y estable
- Buena compatibilidad con Tailwind CSS y Chart.js

**Alternativas consideradas**:
- Next.js: Más pesado, innecesario para una app que no requiere SSR/SSG
- Vue + Vite: Viable pero el usuario tiene más experiencia con React

---

## ADR-002: Lenguaje — TypeScript

**Fecha**: 2026-06-08

**Estado**: Aceptada

**Contexto**: Se necesita un lenguaje que prevenga errores y mejore la experiencia de desarrollo.

**Decisión**: TypeScript 5.x

**Justificación**:
- Tipado estático previene errores en runtime
- Mejor autocompletado y documentación del código
- Estándar de la industria para proyectos nuevos
- Compatibilidad total con React y todas las librerías

---

## ADR-003: Estilos — Tailwind CSS

**Fecha**: 2026-06-08

**Estado**: Aceptada

**Contexto**: Se necesita un sistema de estilos que permita diseño responsive y consistente.

**Decisión**: Tailwind CSS 3.x

**Justificación**:
- Utility-first permite diseño rápido sin salir del HTML
- Responsive design con breakpoints integrados
- Personalización completa de la paleta de colores
- Bundle pequeño con purge en producción
- Compatible con bordes curvos y sombras sutiles del diseño

**Alternativas consideradas**:
- Styled Components: Más verboso, runtime overhead
- Bootstrap: Demasiado opino para un diseño custom

---

## ADR-004: Base de Datos — Neon PostgreSQL

**Fecha**: 2026-06-08

**Estado**: Aceptada (con reserva)

**Contexto**: Se necesita una base de datos serverless, escalable y sin gestión de infraestructura.

**Decisión**: Neon PostgreSQL con @neondatabase/serverless como client.

**Justificación**:
- Serverless: sin gestión de servidores
- Escalable automáticamente
- PostgreSQL: confiable, con soporte completo de SQL
- Free tier generosa para desarrollo

**Riesgo**: El usuario no tiene experiencia con @neondatabase/serverless.
**Mitigación**: Si la experiencia no es satisfactoria, se migrará a Prisma como ORM.

---

## ADR-005: State Management — Zustand

**Fecha**: 2026-06-08

**Estado**: Aceptada

**Contexto**: Se necesita una solución ligera para manejar estado global.

**Decisión**: Zustand 4.x

**Justificación**:
- Más simple que Redux, menos boilerplate
- Sin providers ni wrappers
- Tiny bundle (~1KB)
- TypeScript first
- Suficiente para la complejidad de esta app

**Alternativas consideradas**:
- Redux Toolkit: Más pesado, innecesario para este caso
- Context API: Limitado para múltiples stores

---

## ADR-006: Gráficas — Chart.js

**Fecha**: 2026-06-08

**Estado**: Aceptada

**Contexto**: Se necesita una librería de gráficas interactiva y ligera.

**Decisión**: Chart.js 4.x con react-chartjs-2

**Justificación**:
- Ligero (~60KB)
- Buen soporte de barras, torta, líneas
- Interactivo por defecto (tooltips, hover)
- react-chartjs-2 facilita integración con React
- Animaciones suaves

**Alternativas consideradas**:
- D3.js: Demasiado bajo nivel, mucho código manual
- Recharts: Wrapper de D3, menos Documentada

---

## ADR-007: Iconos — Lucide React

**Fecha**: 2026-06-08

**Estado**: Aceptada

**Contexto**: Se necesita un set de iconos consistente y ligero.

**Decisión**: lucide-react

**Justificación**:
- SVG-based, escalable
- Tree-shakeable (solo importas los que usas)
- Diseño consistente y moderno
- Compatible con Tailwind
- Gratis y open source

---

*Este archivo se actualizará con cada decisión de arquitectura relevante.*
