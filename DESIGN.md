---
name: GeoRuta
description: Sistema de diseño logístico y cartográfico para gestión B2B multi-empresa con rastreo GPS en tiempo real.
colors:
  azul-despacho: "#1e3a8a"
  azul-ruta: "#1d4ed8"
  azul-enfoque: "#2563eb"
  azul-senial: "#3b82f6"
  azul-bruma: "#eff6ff"
  ambar-comercio: "#ca8a04"
  ambar-comercio-activo: "#a16207"
  violeta-gestion: "#7c3aed"
  violeta-suave: "#ede9fe"
  verde-bosque: "#14532d"
  verde-ruta: "#16a34a"
  verde-en-vivo: "#22c55e"
  verde-bruma: "#dcfce7"
  alerta-pendiente: "#f59e0b"
  alerta-bruma: "#fef3c7"
  peligro-critico: "#ef4444"
  peligro-bruma: "#fee2e2"
  pizarra-nocturna: "#0f172a"
  pizarra-grafito: "#1e293b"
  pizarra-sidebar: "#1e3a5f"
  pizarra-texto: "#475569"
  pizarra-suave: "#64748b"
  pizarra-borde: "#e2e8f0"
  lienzo-operativo: "#f1f5f9"
  lienzo-claro: "#f8fafc"
  blanco-superficie: "#ffffff"
typography:
  display:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(2.6rem, 5vw, 3.8rem)"
    fontWeight: 900
    lineHeight: 1.1
  headline:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(2rem, 4vw, 2.8rem)"
    fontWeight: 700
    lineHeight: 1.15
  title:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 700
    lineHeight: 1.35
  body:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.04em"
  panel-title:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 700
    lineHeight: 1.2
  mono-metric:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1
rounded:
  sm: "8px"
  md: "12px"
  panel: "14px"
  map: "16px"
  lg: "20px"
  xl: "28px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section: "96px"
components:
  button-primary:
    backgroundColor: "{colors.azul-ruta}"
    textColor: "{colors.blanco-superficie}"
    rounded: "{rounded.sm}"
    padding: "8px 20px"
  button-primary-hover:
    backgroundColor: "{colors.azul-despacho}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.pizarra-grafito}"
    rounded: "{rounded.sm}"
    padding: "8px 18px"
  button-admin-primary:
    backgroundColor: "{colors.azul-enfoque}"
    textColor: "{colors.blanco-superficie}"
    rounded: "{rounded.sm}"
    padding: "8px 18px"
  button-provider-primary:
    backgroundColor: "{colors.verde-ruta}"
    textColor: "{colors.blanco-superficie}"
    rounded: "{rounded.sm}"
    padding: "8px 18px"
  card-panel:
    backgroundColor: "{colors.blanco-superficie}"
    textColor: "{colors.pizarra-nocturna}"
    rounded: "{rounded.panel}"
    padding: "20px"
  input-field:
    backgroundColor: "{colors.blanco-superficie}"
    textColor: "{colors.pizarra-nocturna}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
  badge-live:
    backgroundColor: "{colors.verde-bruma}"
    textColor: "{colors.verde-bosque}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  nav-topbar:
    backgroundColor: "{colors.azul-despacho}"
    textColor: "{colors.blanco-superficie}"
    height: "78px"
  nav-sidebar:
    backgroundColor: "{colors.pizarra-sidebar}"
    textColor: "{colors.lienzo-claro}"
    width: "260px"
---

# Design System: GeoRuta

## Overview

**Creative North Star: "La Torre de Despacho y Atlas Local"**

GeoRuta une la precisión operativa de un centro de despacho con la claridad cartográfica de un atlas vivo y la cercanía comercial del comercio local de Duitama. Su identidad visual equilibra cuatro roles reales dentro de un mismo sistema reconocible: la tienda y vitrina pública transmiten confianza y atractivo comercial para los clientes, los paneles de administración y superadministración priorizan legibilidad rápida de inventario, pedidos y pagos, y las vistas de mapa y repartidor convierten la ubicación GPS en protagonista tanto en escritorio como en teléfono móvil.

La filosofía visual es confiable, precisa y cercana, evitando el aspecto genérico de plantillas corporativas frías. Las superficies parten de lienzos luminosos y estructurados con bordes sutiles de 1px, dejando que el color de acento comunique el rol activo y el estado logístico en tiempo real. La respuesta táctil de los controles —elevaciones discretas al pasar el cursor, halos de enfoque claros y píldoras de estado legibles de un vistazo— refuerza la sensación de control sobre una cadena de entregas viva.

**Key Characteristics:**
- Protagonismo cartográfico: los mapas Leaflet + OpenStreetMap ocupan el centro operativo cuando el rastreo GPS es la tarea principal.
- Identidad unificada con codificación por rol: azul cobalto como eje de marca, dorado en la barra comercial del cliente, violeta como acento administrativo y verde ruta para el repartidor y telemetría en vivo.
- Doble voz tipográfica intencional: calidez editorial en la vitrina pública y tienda cliente; precisión técnica y lectura numérica monoespaciada en los paneles operativos.
- Ergonomía multidispositivo: escritorios amplios con sidebar colapsable para gestión y hojas inferiores + controles circulares táctiles para repartidores en teléfono móvil.

## Colors

Una paleta de alto contraste anclada en azules de despacho sobre lienzos pizarra luminosos, con acentos funcionales que distinguen cada rol y el estado en vivo de los pedidos.

### Primary
- **Azul Despacho** (`#1e3a8a`): Base institucional de alta autoridad; se usa en la barra superior del cliente, el bloque de estadísticas de la landing y el extremo profundo de gradientes de marca.
- **Azul Ruta** (`#1d4ed8`): Acción principal de la marca en botones primarios, enlaces de confirmación en popups de mapa y resaltados de titulares.
- **Azul Enfoque** (`#2563eb`): Estados activos, foco interactivo, acento del nombre `GeoRuta`, indicador de pedido en tránsito y arranque del gradiente de botones administrativos.
- **Azul Señal** (`#3b82f6`): Detalles de telemetría, anillos `focus-visible`, indicadores activos en el sidebar y acento superior de tarjetas métricas.
- **Azul Bruma** (`#eff6ff`): Superficie de realce suave para hovers en tablas, ítem seleccionado en listas de mapa, etiquetas de sección y fondos de tarjetas de autenticación.

### Secondary
- **Ámbar Comercio** (`#ca8a04` / hover `#a16207`): Acento cálido exclusivo del entorno comercial del cliente — destaca "Ruta" en la barra superior oscura y el botón del buscador de catálogo.
- **Violeta Gestión** (`#7c3aed` / tinte `#ede9fe`): Acento secundario de los paneles administrativos, combinado en gradiente con Azul Enfoque en acciones primarias del administrador y en el indicador activo del sidebar.

### Tertiary
- **Verde Ruta** (`#16a34a`), **Verde Bosque** (`#14532d`) y **Verde En Vivo** (`#22c55e` / tinte `#dcfce7`): Identidad operativa del rol Proveedor (repartidor) — encabeza sus tarjetas de pedido, botones de acción y lienzo superior — y señal semántica universal para conexión WebSocket activa, GPS transmitiendo y pedidos entregados.
- **Alerta Pendiente** (`#f59e0b` / tinte `#fef3c7`): Pedidos pendientes, stock en advertencia y repartidor en descanso.
- **Peligro Crítico** (`#ef4444` / tinte `#fee2e2`): Acciones destructivas, botón de finalizar ruta, errores de validación y desconexión WebSocket.

### Neutral
- **Pizarra Nocturna** (`#0f172a`): Tinta principal de títulos, texto de alto contraste, footer público y cápsula flotante de controles de ruta del repartidor.
- **Pizarra Grafito** (`#1e293b`): Texto secundario fuerte, títulos de tarjetas y bordes de controles de formulario.
- **Pizarra Sidebar** (`#1e3a5f`): Superficie oscura del sidebar fijo en los paneles de Administrador, Proveedor y SuperAdmin.
- **Pizarra Texto** (`#475569`) y **Pizarra Suave** (`#64748b`): Descripciones, subtítulos de tarjetas, metadatos de pedidos y etiquetas de apoyo.
- **Pizarra Borde** (`#e2e8f0`): Divisores estructurales de 1px en tarjetas, tablas, encabezados y marco del mapa.
- **Lienzo Operativo** (`#f1f5f9`) y **Lienzo Claro** (`#f8fafc`): Fondos base de vistas internas y secciones alternadas para que las tarjetas blancas contrasten con claridad.
- **Blanco Superficie** (`#ffffff`): Contenedores principales, tarjetas de catálogo, tablas, modales y controles de búsqueda.

### Named Rules
**The Role-Coded Accent Rule.** Azul Ruta es el hilo conductor de toda la plataforma; Ámbar Comercio se reserva al entorno del cliente, Violeta Gestión al panel de administración y Verde Ruta al flujo del repartidor y estados activos en vivo. No mezcles acentos de un rol dentro del panel de otro.

**The Honest Telemetry Rule.** Verde En Vivo, Alerta Pendiente y Peligro Crítico comunican exclusivamente estado real del sistema (conexión WebSocket, estado del pedido, disponibilidad GPS o validación). Nunca los uses como color puramente decorativo.

## Typography

**Display Font (Público y Cliente):** `Fraunces` (fallback: `Georgia, serif`)
**Body Font (Público y Cliente):** `Plus Jakarta Sans` (fallback: `system-ui, sans-serif`)
**Operational UI Font (Admin, Proveedor, SuperAdmin):** `Space Grotesk` (fallback: `system-ui, sans-serif`)
**Mono / Telemetry Font:** `JetBrains Mono` (fallback: `monospace`)

**Character:** Dos registros complementarios al servicio de cada tarea: `Fraunces` aporta carácter editorial y cercanía comercial a la landing y a la marca en la tienda del cliente, equilibrada por la nitidez moderna de `Plus Jakarta Sans`; en los paneles operativos, `Space Grotesk` y `JetBrains Mono` entregan densidad escaneable y alineación tabular exacta para métricas, códigos `#PED-XXXX`, fechas y badges del sistema.

### Hierarchy
- **Display** (`Fraunces`, 900, `clamp(2.6rem, 5vw, 3.8rem)`, line-height `1.1`): Titular principal del hero en la landing pública.
- **Headline** (`Fraunces`, 700, `clamp(2rem, 4vw, 2.8rem)`, line-height `1.15`): Títulos de secciones públicas y marca principal en topbar (`1.35rem`–`1.6rem`).
- **Panel Title** (`Space Grotesk`, 700, `1.6rem`, line-height `1.2`): Encabezado de cada vista dentro de Admin, Proveedor y SuperAdmin.
- **Title** (`Plus Jakarta Sans` / `Space Grotesk`, 700, `0.95rem`–`1.05rem`, line-height `1.35`): Títulos de tarjetas de funcionalidad, encabezados de panel, tarjetas de mapa y modales.
- **Body** (`Plus Jakarta Sans` / `Space Grotesk`, 400–500, `0.85rem`–`1.05rem`, line-height `1.6`–`1.7`): Copys descriptivos (máximo ~540px en párrafos centrados), celdas de tabla y formularios.
- **Label** (`Plus Jakarta Sans` / `JetBrains Mono`, 600–700, `0.62rem`–`0.8rem`, letter-spacing `0.04em`–`0.1em`): Encabezados de tabla en mayúsculas, etiquetas de KPI, pills de estado y badges de conexión.
- **Mono Metric** (`JetBrains Mono`, 600–700, `0.8rem`–`2rem`, line-height `1`): Cifras de KPI en dashboards, identificadores de pedido (`#PED-2041`), timestamps y códigos de entrega.

### Named Rules
**The Two-Register Rule.** Usa `Fraunces` + `Plus Jakarta Sans` en superficies comerciales y públicas (Landing y Cliente), y `Space Grotesk` + `JetBrains Mono` en consolas operativas (Admin, Proveedor y SuperAdmin). Nunca combines `Fraunces` y `Space Grotesk` dentro de la misma pantalla.

**The Monospace Data Rule.** Todo identificador de pedido, cifra KPI principal, fecha de sistema o código de verificación va en `JetBrains Mono` para lectura instantánea sin saltos de ancho.

## Layout

El sistema opera con tres arquitecturas espaciales adaptadas al dispositivo y la tarea:

- **Vitrina pública (Landing):** Contenedor centrado `max-width: 1200px` con relleno horizontal de `2rem`, navbar fija translúcida de `68px` y secciones con ritmo vertical amplio (`6rem` / `96px`). El hero divide en dos columnas (`1fr 1fr`, `gap: 4rem`), las funcionalidades usan grilla fluida `repeat(auto-fit, minmax(320px, 1fr))` y los roles usan `3` columnas que colapsan a `1` bajo `1024px`.
- **Tienda Cliente:** Barra superior fija oscura de `78px` (logo + menú centrado + buscador `flex: 0 1 590px` + acciones de ícono y avatar circular) sobre un contenedor de contenido amplio (`max-width: 1900px`, relleno `1.5rem 2rem 3rem`) encima de Lienzo Operativo (`#f1f5f9`).
- **Consolas Operativas (Admin, Proveedor, SuperAdmin):** Sidebar oscuro fijo a la izquierda de `260px` (`76px` colapsado con tooltips en hover) + área principal fluida (`.sa-main`, relleno `1.5rem 2rem`, `gap: 1.5rem`). Las métricas superiores usan grilla de 4 columnas (`gap: 14px`) y las tarjetas de pedido del repartidor usan grilla adaptable `minmax(min(340px, 100%), 1fr)`.
- **Vistas de Mapa GPS:** Grilla de dos columnas `minmax(0, 1fr) 340px` (`gap: 1rem`) con lienzo de mapa de altura `min(70vh, 640px)` y panel lateral de pedidos/repartidores. Bajo `900px` el mapa ocupa el 100% del ancho y el panel lateral se transforma en una hoja inferior deslizable (`max-height: 70vh`) activada por un botón píldora flotante.
- **Breakpoints establecidos:** `1024px` (colapso de hero y tarjetas de rol), `900px` (hoja inferior en mapa y menú compacto en topbar), `768px` (menú hamburguesa móvil y apilado de pasos/footer), `640px` (ajuste compacto de mapa y padding `0.75rem`).

## Elevation & Depth

GeoRuta sigue una filosofía **híbrida con foco estructural**: en reposo, las tarjetas y paneles se definen por contraste tonal limpio (`#ffffff` sobre `#f8fafc` / `#f1f5f9`) y bordes nítidos de `1px` en Pizarra Borde (`#e2e8f0`), respaldados por sombras suaves ambientales. La profundidad se acentúa de forma intencional solo cuando un elemento responde a interacción (hover con elevación de `1px`–`4px`), flota sobre el mapa (leyenda, popups, cápsula de controles de ruta) o interrumpe el flujo (modales con backdrop difuminado `blur(4px)`–`blur(5px)`).

### Shadow Vocabulary
- **Subtle Control** (`box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.06)`): Controles del mapa Leaflet y elementos compactos en reposo.
- **Ambient Panel** (`box-shadow: 0 4px 24px rgba(15, 23, 42, 0.06)`): Tarjetas de panel, métricas y contenedores de tabla en dashboards.
- **Medium Float** (`box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1)`): Navbar al hacer scroll, tarjetas flotantes del hero y leyenda sobre el mapa.
- **Interactive Hover Lift** (`box-shadow: 0 8px 32px rgba(37, 99, 235, 0.14)` en Admin; `0 8px 32px rgba(22, 163, 74, 0.14)` en Proveedor): Respuesta táctil al pasar el cursor sobre métricas, tarjetas de pedido y botones primarios.
- **Hero / Map Shell** (`box-shadow: 0 10px 40px rgba(0, 0, 0, 0.12)` / `0 10px 30px rgba(15, 23, 42, 0.08)`): Contenedor principal del mapa GPS y vista previa del dashboard.
- **Modal / Overlay Depth** (`box-shadow: 0 24px 64px rgba(15, 23, 42, 0.2)`): Modales de gestión, recuperación de contraseña y factura de pedido.

### Named Rules
**The Structural-First Rule.** Ninguna tarjeta depende únicamente de una sombra para separarse del fondo; combina siempre borde `1px` en Pizarra Borde con sombra ambiental suave, y reserva las sombras intensas para hover, elementos flotantes sobre el mapa y modales.

## Shapes

El lenguaje formal es geométrico pero amigable, escalando el radio de esquina de forma proporcional al tamaño del contenedor:

- **Controles compactos (`8px`):** Botones primarios/secundarios, filas de pedido, botones de cierre y celdas destacadas.
- **Inputs y elementos de navegación (`12px`):** Campos de formulario, buscador de topbar, enlaces del sidebar, tarjetas de ítems del mapa y popups Leaflet.
- **Tarjetas operativas y mapa (`14px`–`16px`):** Paneles de tabla, tarjetas de pedido del repartidor, contenedor del mapa y modales de factura.
- **Tarjetas destacadas y modales de auth (`18px`–`20px`):** Tarjetas métricas con barra superior de acento de `3px`, tarjetas de funcionalidades y modales de recuperación.
- **Superficies hero y roles (`28px`):** Tarjeta principal del dashboard en la landing y tarjetas de rol.
- **Píldoras y círculos (`999px` / `50%`):** Badges de estado, etiquetas de sección, avatares, marcadores de estado GPS y la cápsula flotante con burbujas circulares (`56px × 56px`) de control de ruta.

## Components

Los componentes se sienten **táctiles y confiables**: jerarquía clara, bordes limpios, micro-elevación controlada al hover (`-1px` a `-4px`) y estados de foco imposibles de perder.

### Buttons
- **Shape:** Esquinas suavemente redondeadas (`8px`–`9px` en botones estándar; `12px` en acciones de formulario a ancho completo).
- **Primary (Público / Mapa):** Fondo Azul Ruta (`#1d4ed8`), texto blanco, peso `600`, padding `0.5rem 1.25rem`. Al hover oscurece a Azul Despacho (`#1e40af`), eleva `translateY(-1px)` y proyecta sombra azul sutil.
- **Admin Primary / Form Submit:** Gradiente direccional `135deg` (Azul Enfoque → Violeta Gestión en Admin; Azul Señal → Azul Ruta en formularios), sombra difusa azul y elevación táctil al hover.
- **Provider Primary:** Gradiente verde (`#15803d` → `#16a34a`) con sombra verde suave para confirmar acciones de entrega en campo.
- **Secondary / Ghost:** Fondo blanco o transparente con borde `1px` (`#e2e8f0`), texto Pizarra Grafito; al hover vira a borde azul (`#60a5fa`) o verde (`#4ade80` en Proveedor) sobre tinte bruma.
- **Danger:** Fondo Peligro Bruma (`#fee2e2`), texto rojo oscuro (`#991b1b`) y borde sutil; oscurece al hover para acciones irreversibles.

### Chips & Status Badges
- **Style:** Cápsula completa (`999px`), padding compacto (`3px 10px` a `0.35rem 0.75rem`), fuente `0.68rem`–`0.8rem` peso `600`–`700`.
- **State:** Tintes pastel de alto contraste con texto saturado oscuro — Verde (`#dcfce7` / `#15803d`, con punto animado pulsante para "En vivo"), Azul (`#dbeafe` / `#1e40af` para "En tránsito"), Ámbar (`#fef3c7` / `#b45309` para "Pendiente" o "En descanso"), Rojo (`#fee2e2` / `#b91c1c` para "Desconectado" o cancelado) y Pizarra (`#f1f5f9` / `#475569` para estados neutros/inactivos).

### Cards / Containers
- **Corner Style:** `14px`–`16px` en paneles y tarjetas de pedido; `18px`–`20px` en métricas y tarjetas de funcionalidades.
- **Background & Border:** Blanco Superficie (`#ffffff`) con borde `1px` en Pizarra Borde (`#e2e8f0`). Las tarjetas métricas y de funcionalidades incorporan una barra superior de acento de `3px` (`#3b82f6`, `#f59e0b`, `#ef4444` o `#8b5cf6`).
- **Shadow Strategy:** Sombra Ambient Panel en reposo que transiciona a Interactive Hover Lift con `translateY(-3px)`/`-4px` en tarjetas interactivas.
- **Internal Padding:** `1rem`–`1.25rem` en paneles densos y pedidos; `1.4rem 1.5rem` en métricas; `2rem` en tarjetas de la landing.

### Inputs / Fields
- **Style:** Radio `9px`–`12px`, borde `1px` (`#e2e8f0` en filtros de panel; `#1e293b` sobre fondo `#dbeafe` en formularios de autenticación con ícono izquierdo a `14px`).
- **Focus:** Cambio de borde a Azul Enfoque (`#2563eb`) o Azul Señal (`#60a5fa`) acompañado de halo exterior `0 0 0 3px` o `4px` semitransparente; en `mapa.css` se refuerza con `outline: 3px solid var(--primary-500); outline-offset: 2px`.
- **Validation & Readonly:** Borde + halo en Peligro Crítico (`#ef4444`) con mensaje `.error-feedback` debajo, o verde éxito (`#10b981`); los campos de solo lectura bajan opacidad a `0.65` con cursor `not-allowed`.

### Navigation
- **Public Navbar:** Barra fija `68px` con fondo blanco translúcido y `backdrop-filter: blur(16px)`, logo a la izquierda, enlaces centrados y acciones a la derecha; bajo `768px` pasa a botón hamburguesa + menú desplegable.
- **Cliente Topbar:** Barra sticky de `78px` en Azul Despacho (`#1e3a8a`), logo con acento Ámbar Comercio, menú horizontal con estado activo en Azul Enfoque, buscador integrado con botón ámbar y barra de íconos + avatar circular.
- **Operational Sidebar:** Panel lateral fijo oscuro (`#1e3a5f`, `260px` abierto / `76px` colapsado), logo GeoRuta + submarca de la empresa distribuidora, ítem activo con barra lateral izquierda de `4px` en gradiente azul-violeta y tooltips automáticos al colapsar.

### Signature Component: Live GPS Map & Driver Route Dock
Contenedor de mapa Leaflet (`border-radius: 16px`, borde `1px`) emparejado con un panel lateral de búsqueda/lista (hoja inferior en móvil `< 900px`), badge de estado WebSocket en el encabezado, leyenda flotante translúcida en la esquina inferior izquierda y —en la vista del repartidor— una cápsula flotante oscura (`#0f172a`, `border-radius: 999px`) con burbujas circulares táctiles de `56px` para Iniciar Ruta, Descanso, Reanudar y Terminar Ruta, respetando `prefers-reduced-motion`.

## Do's and Don'ts

### Do:
- **Do** mantén el borde estructural de `1px` en Pizarra Borde (`#e2e8f0`) en tarjetas y paneles sobre fondos claros (`#f8fafc` / `#f1f5f9`), elevando con sombra solo al interactuar o flotar.
- **Do** respeta la separación de registros tipográficos (`Fraunces` + `Plus Jakarta Sans` en Landing/Cliente; `Space Grotesk` + `JetBrains Mono` en Admin/Proveedor/SuperAdmin).
- **Do** aplica `JetBrains Mono` en IDs de pedido, métricas KPI, fechas de sistema y códigos de entrega para mantener lectura tabular limpia.
- **Do** garantiza estados `:focus-visible` nítidos (`3px` en Azul Señal) y áreas táctiles amplias (`>= 44px`–`56px`) en controles móviles del repartidor.
- **Do** al intervenir vistas existentes, modifica únicamente diseño visual (HTML visual, CSS y textos) sin alterar lógica, llamadas `fetch`, frontmatter de Astro ni atributos `id`/`name`.

### Don't:
- **Don't** mezcles acentos de rol sin motivo (por ejemplo, usar Verde Ruta como color de botón primario en Admin o Violeta Gestión en la tienda del Cliente).
- **Don't** uses colores de estado semántico (Verde En Vivo, Alerta Pendiente, Peligro Crítico) como adorno desconectado del estado real del pedido o la conexión GPS.
- **Don't** sacrifiques el protagonismo ni la usabilidad móvil del mapa Leaflet con paneles laterales rígidos por debajo de `900px` (mantén el patrón de hoja inferior).
- **Don't** introduzcas métricas, clientes o testimonios ficticios en superficies públicas como si fueran evidencia real de producción.
