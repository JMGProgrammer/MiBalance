# Functional Specification — MiBalance

## 1. Visión General

**MiBalance** es una aplicación web para el registro y control de gastos e ingresos personales. Permite al usuario llevar un seguimiento de sus movimientos financieros, visualizar su situación económica mediante gráficas, establecer presupuestos por categoría y recibir alertas al excederlos. Los datos se almacenan en Neon PostgreSQL. No requiere autenticación por ahora (modo local), pero está diseñada para evolucionar con login en el futuro.

---

## 2. Alcance

### 2.1 En alcance
- Registro de movimientos (gasto/ingreso) con monto, categoría, fecha y descripción.
- Categorías personalizables por el usuario (crear, editar, eliminar).
- Configuración de moneda.
- Presupuestos mensuales por categoría con alertas al superar el límite.
- Gráficas de barras (ingresos vs gastos), torta (gastos por categoría) y línea de tendencia mensual/anual.
- Exportación de datos a CSV y generación de reportes en PDF.
- Vista mensual y anual consolidada.
- Diseño responsive para uso en móvil.

### 2.2 Fuera de alcance (fase actual)
- Autenticación de usuarios (previsto para futuro).
- Soporte multi-usuario.
- Conciliación bancaria.
- Categorías de tipo "recurrente" o "transferencias entre cuentas".

---

## 3. Requisitos Funcionales

### 3.1 Gestión de Movimientos

| ID | Requisito |
|----|-----------|
| F-01 | El usuario puede registrar un **ingreso** indicando: monto, categoría, fecha (por defecto hoy) y descripción opcional. |
| F-02 | El usuario puede registrar un **gasto** indicando: monto, categoría, fecha (por defecto hoy) y descripción opcional. |
| F-03 | El usuario puede **editar** un movimiento existente. |
| F-04 | El usuario puede **eliminar** un movimiento existente (confirmación requerida). |
| F-05 | La lista de movimientos se muestra en orden cronológico descendente (más reciente primero). |
| F-06 | El usuario puede **filtrar** movimientos por: rango de fechas, tipo (ingreso/gasto), categoría y texto libre (en la descripción). |

### 3.2 Categorías

| ID | Requisito |
|----|-----------|
| F-07 | La app incluye un conjunto de categorías por defecto: Alimentación, Transporte, Entretenimiento, Salud, Educación, Servicios, Otros Gastos (gasto); Salario, Inversiones, Otros Ingresos (ingreso). |
| F-08 | El usuario puede **crear** categorías personalizadas indicando: nombre, tipo (ingreso/gasto) e icono/color. |
| F-09 | El usuario puede **editar** categorías existentes. |
| F-10 | El usuario puede **eliminar** categorías que no tengan movimientos asociados. Si tiene movimientos, se muestra advertencia y se ofrece reasignar los movimientos a otra categoría antes de eliminar. |

### 3.3 Presupuestos

| ID | Requisito |
|----|-----------|
| F-11 | El usuario puede establecer un **presupuesto mensual** por categoría de gasto (monto fijo en la moneda configurada). |
| F-12 | Se muestra un indicador visual (barra de progreso) del consumo del presupuesto por categoría. |
| F-13 | Se muestra una **alerta** cuando el gasto acumulado en una categoría supera el 80% del presupuesto. |
| F-14 | Se muestra una **alerta de error** cuando el gasto acumulado supera el 100% del presupuesto. |
| F-15 | Los presupuestos se reinician automáticamente al inicio de cada mes. |
| F-16 | El usuario puede **editar** o **eliminar** presupuestos en cualquier momento. |

### 3.4 Configuración

| ID | Requisito |
|----|-----------|
| F-17 | El usuario puede configurar la **moneda** de la aplicación (símbolo y código, ej: USD, EUR, COP). Esta configuración se aplica a todo el sistema. |
| F-18 | El usuario puede cambiar la moneda en cualquier momento. Los montos registrados previamente no se convierten; se mantienen tal cual y se muestran con el nuevo símbolo. |

### 3.5 Visualización y Gráficas

| ID | Requisito |
|----|-----------|
| F-19 | **Dashboard principal**: resumen con total de ingresos, gastos y balance del mes actual. |
| F-20 | **Gráfica de barras**: comparativa de ingresos vs gastos por mes (vista mensual del año actual, 12 barras). |
| F-21 | **Gráfica de torta**: distribución de gastos por categoría en el mes seleccionado. |
| F-22 | **Gráfica de línea**: tendencia de ingresos, gastos y balance a lo largo del año (12 puntos mensuales). |
| F-23 | Las gráficas son **interactivas**: al hacer clic en un elemento se muestra el detalle (monto exacto, categoría, etc.). |
| F-24 | El usuario puede **navegar** entre meses en la vista mensual (anterior/siguiente). |
| F-25 | La vista anual consolida los datos de todos los meses del año seleccionado. |

### 3.6 Exportación

| ID | Requisito |
|----|-----------|
| F-26 | El usuario puede **exportar movimientos a CSV** filtrados por el período y filtros activos. |
| F-27 | El usuario puede **generar un reporte PDF** que incluya: resumen del período, gráficas de barras y torta, y tabla de movimientos. |
| F-28 | El PDF se genera en el navegador sin necesidad de servidor backend para la generación. |

### 3.7 Persistencia y Almacenamiento

| ID | Requisito |
|----|-----------|
| F-29 | Todos los datos se almacenan en **Neon PostgreSQL** (base de datos serverless). |
| F-30 | La app maneja la conexión de forma eficiente, reintentando automáticamente si la conexión falla. |
| F-31 | No se almacena información sensible del usuario (tarjetas, contraseñas, etc.). |

### 3.8 Diseño y Experiencia de Usuario

| ID | Requisito |
|----|-----------|
| F-32 | La interfaz es **responsive** y se adapta correctamente a dispositivos móviles, tablets y desktop. |
| F-33 | Se utiliza un diseño limpio y minimalista, con énfasis en la legibilidad de montos y gráficas. |
| F-34 | Se muestran **confirmaciones** antes de acciones destructivas (eliminar movimiento, eliminar categoría). |
| F-35 | Se muestran **mensajes de éxito/error** al realizar operaciones (crear, editar, eliminar). |

---

## 4. Flujo Principal del Usuario

```
┌─────────────┐
│   Inicio    │  Dashboard con resumen del mes
│  (Home)     │
└──────┬──────┘
       │
       ├──▶ Registrar movimiento (gasto o ingreso)
       │       → Seleccionar categoría, monto, fecha, descripción
       │       → Guardar → Se actualiza dashboard y gráficas
       │
       ├──▶ Ver movimientos
       │       → Lista filtrable con opciones de editar/eliminar
       │
       ├──▶ Ver gráficas
       │       → Barras, torta, tendencia
       │       → Navegar entre meses/años
       │
       ├──▶ Gestionar presupuestos
       │       → Establecer tope por categoría
       │       → Ver indicadores de consumo y alertas
       │
       ├──▶ Gestionar categorías
       │       → Crear/editar/eliminar categorías personalizadas
       │
       ├──▶ Configuración
       │       → Cambiar moneda
       │
       └──▶ Exportar
               → CSV o PDF con filtros aplicados
```

---

## 5. Reglas de Negocio

| Regla | Descripción |
|-------|-------------|
| RB-01 | Un movimiento debe tener: tipo (gasto/ingreso), monto (>0), categoría, fecha y moneda activa al momento del registro. |
| RB-02 | La descripción es opcional, máximo 200 caracteres. |
| RB-03 | No se pueden eliminar categorías que tengan movimientos asociados sin reasignar primero dichos movimientos. |
| RB-04 | Los presupuestos son por categoría y por mes. Un mismo mes no puede tener dos presupuestos para la misma categoría. |
| RB-05 | Los montos se almacenan en la moneda configurada al momento del registro. El cambio de moneda no afecta registros pasados. |
| RB-06 | El balance del mes = total ingresos − total gastos. |
| RB-07 | La alerta al 80% es informativa; la alerta al 100% es de error (se permite registrar el gasto, pero se advierte). |

---

## 6. Modelo de Datos Simplificado

```
┌──────────────┐       ┌──────────────────┐
│  Movimiento  │       │    Categoría     │
├──────────────┤       ├──────────────────┤
│ id           │       │ id               │
│ tipo         │       │ nombre           │
│ monto        │       │ tipo (I/G)       │
│ fecha        │◄──FK──│ icono            │
│ descripcion  │       │ color            │
│ categoria_id │       └──────────────────┘
│ moneda       │
│ created_at   │       ┌──────────────────┐
└──────────────┘       │   Presupuesto    │
                       ├──────────────────┤
┌──────────────┐       │ id               │
│  Configur.   │       │ categoria_id     │
├──────────────┤       │ monto_limite     │
│ id           │       │ mes              │
│ moneda_code  │       │ anio             │
│ moneda_sym   │       └──────────────────┘
│ updated_at   │
└──────────────┘
```

---

## 7. Identidad Visual y Diseño

### 7.1 Paleta de Colores

| Color | Código | Uso |
|-------|--------|-----|
| Grafito oscuro | `#2D2D2D` | Texto principal, header |
| Grafito medio | `#4A4A4A` | Texto secundario, bordes |
| Blanco | `#FFFFFF` | Fondo principal, cards |
| Gris claro | `#F5F5F5` | Fondo secundario, hover |
| Verde primario | `#2ECC71` | Botones principales, acentos positivos (ingresos) |
| Verde oscuro | `#27AE60` | Hover de botones, énfasis |
| Verde claro | `#E8F8F0` | Fondos de alertas positivas |
| Rojo suave | `#E74C3C` | Alertas de error, gastos |
| Rojo claro | `#FDEDEC` | Fondos de alertas negativas |
| Amarillo | `#F39C12` | Advertencias (80% presupuesto) |

### 7.2 Tipografía

| Elemento | Fuente | Peso | Tamaño |
|----------|--------|------|--------|
| Títulos (H1-H3) | Inter | Bold (700) | 24-32px |
| Subtítulos | Inter | SemiBold (600) | 18-20px |
| Cuerpo de texto | Inter | Regular (400) | 14-16px |
| Montos/Numéricos | Inter | Medium (500) | 16-20px |
| Etiquetas pequeñas | Inter | Regular (400) | 12px |

### 7.3 Principios de Diseño

| Principio | Descripción |
|-----------|-------------|
| **Minimalismo** | Interfaz limpia sin elementos innecesarios. Enfoque en lo esencial: datos y acciones. |
| **Bordes curvos** | Todas las cards, botones y inputs tienen `border-radius: 12px`. Modales con `border-radius: 16px`. |
| **Sombras sutiles** | `box-shadow: 0 2px 8px rgba(0,0,0,0.08)` para cards elevadas. Sin sombras exageradas. |
| **Espaciado generoso** | `padding: 16-24px` en cards. `margin: 12-16px` entre elementos. Respiración visual. |
| **Consistencia** | Todos los componentes siguen el mismo patrón visual. Botones redondeados, inputs con bordes suaves. |
| **Accesibilidad** | Contraste suficiente (WCAG AA). Tamaño mínimo de texto 12px. Estados hover/focus visibles. |

### 7.4 Componentes UI

| Componente | Estilo |
|------------|--------|
| **Cards** | Fondo blanco, bordes redondeados (12px), sombra sutil, padding 20px |
| **Botones primarios** | Fondo verde (`#2ECC71`), texto blanco, bordes redondeados (8px), hover oscurece |
| **Botones secundarios** | Borde grafito, fondo transparente, texto grafito |
| **Inputs** | Borde `#E0E0E0`, focus con borde verde, bordes redondeados (8px) |
| **Tablas** | Filas alternadas con fondo gris claro, bordes redondeados en la card contenedora |
| **Gráficas** | Colores de la paleta, tooltips con fondo oscuro, animaciones suaves |
| **Alertas** | Banners con fondo de color claro, icono, texto descriptivo, bordes redondeados (8px) |
| **Navegación** | Sidebar en desktop, bottom navigation en móvil, iconos + texto |

### 7.5 Layout

```
┌──────────────────────────────────────────────────┐
│  Header: Logo + Nombre App + Icono configuración │
├────────────┬─────────────────────────────────────┤
│            │                                     │
│  Sidebar   │        Contenido principal          │
│  (Desktop) │   ┌─────────┐ ┌─────────┐          │
│            │   │ Ingresos│ │ Gastos  │          │
│  • Inicio  │   └─────────┘ └─────────┘          │
│  • Movim.  │                                     │
│  • Gráficas│   ┌───────────────────────────┐     │
│  • Presup. │   │      Gráfica principal    │     │
│  • Categor.│   └───────────────────────────┘     │
│  • Config. │                                     │
│            │   ┌───────────────────────────┐     │
│            │   │    Últimos movimientos     │     │
│            │   └───────────────────────────┘     │
├────────────┴─────────────────────────────────────┤
│  Footer (opcional)                               │
└──────────────────────────────────────────────────┘
```

**Móvil**: Sidebar se convierte en bottom navigation bar con 5 iconos principales.

---

## 8. Criterios de Aceptación

- [ ] Se puede registrar un gasto o ingreso con todos los campos obligatorios.
- [ ] Se puede editar y eliminar movimientos.
- [ ] Las categorías se crean, editan y eliminan correctamente.
- [ ] No se elimina una categoría con movimientos sin reasignar.
- [ ] Los presupuestos muestran barra de progreso y alertas al 80% y 100%.
- [ ] Las gráficas se actualizan al agregar/modificar/eliminar movimientos.
- [ ] La exportación CSV genera un archivo descargable con los datos filtrados.
- [ ] El reporte PDF se genera correctamente con gráficas y tabla de movimientos.
- [ ] La interfaz es responsive y usable en móvil.
- [ ] Los datos persisten correctamente en Neon PostgreSQL.
- [ ] Los colores, tipografía y estilos siguen la paleta definida (grafito, blanco, verde).
- [ ] Todos los componentes tienen bordes curvos consistentes.
- [ ] El layout se adapta correctamente entre desktop y móvil.

---

## 9. Supuestos y Dependencias

- Neon PostgreSQL está disponible y configurada para la aplicación.
- El usuario tiene conexión a internet para acceder a la app y guardar datos.
- No se requiere soporte para navegadores antiguos (últimas 2 versiones de Chrome, Firefox, Safari, Edge).

---

*Documento generado el 08/06/2026*
