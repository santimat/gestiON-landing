# Plan de pulido de UI — Landing GestiON

> Estado: **propuesta, sin implementar**. Fecha: 2026-12-02. Revisión del código: `35c13ef`.
> Alcance: la landing completa (`src/pages/index.astro` y sus componentes). No es un rediseño:
> se conserva la identidad del Figma (crema + azul + rojo, Switzer/Plein, foto de librería).

## 1. Cómo se armó este plan

- **Qué se miró:** el sitio compilado (`astro build` + `astro preview`) en Chrome sin interfaz
  (Puppeteer), scrolleando toda la página para que terminen las animaciones.
- **Tamaños:** escritorio 1440 × 900 y mobile 390 × 844 (emulado, con touch).
- **Mediciones automáticas:** radios de borde y tamaños de letra realmente renderizados, textos de
  todos los links y botones, jerarquía de títulos, tamaño de los objetivos táctiles en mobile,
  contraste de los pares de color principales e imágenes sin `alt`.
- **Capturas del estado actual:** [`estado-actual-desktop.webp`](estado-actual-desktop.webp) y
  [`estado-actual-mobile.webp`](estado-actual-mobile.webp).
- **Lo que NO se pudo verificar:** navegación real con teclado (el foco se probó por código),
  lectores de pantalla, Safari/Firefox y dispositivos físicos. Quedan como pendientes de la fase 5.

> Nota sobre las capturas: el mockup de "Vista del sistema" aparece inclinado porque su animación
> depende del scroll y la captura de página completa se toma con el scroll arriba. No es un error.

## 2. Qué conservar

- Paleta de 3 colores bien aplicada; el rojo (`accent`) se usa solo en acciones y detalles clave.
- Ritmo de fondos alternados (foto → azul → crema → azul…), que separa bien las secciones.
- Mockups hechos en HTML (venta, stock, dashboard): son nítidos y muestran el producto real.
- Contraste correcto en casi todos los textos (ver 3.2) y ningún desborde horizontal.
- Acordeones nativos (`<details>`) con animación y `prefers-reduced-motion` respetado.

## 3. Hallazgos priorizados

Prioridades: **P1** afecta el uso o la confianza; **P2** fricción o inconsistencia visible;
**P3** detalle de terminación.

### 3.1 Contenido y acciones (integridad)

| # | Prioridad | Problema | Dónde | Corrección propuesta |
|---|---|---|---|---|
| C1 | **P1** | Los 4 botones para empezar llevan al plan, que hoy dice "Próximamente". Además, "Empezar **gratis**" promete algo que no existe. | `Header.astro:67`, `Hero.astro:36`, `SystemPreview.astro:92` | Decidir un único destino (ver §5). Mientras no se venda: un único texto, por ejemplo "Quiero enterarme" o "Sumarme a la lista", apuntando al canal de contacto. |
| C2 | **P1** | "Hacer una consulta" y "Contacto" apuntan a `#` (no hacen nada). | `Faq.astro:65`, `Footer.astro`, `src/data/site.ts` | Definir `CONTACT_URL` (WhatsApp, `mailto:` o formulario). |
| C3 | P2 | Tres textos distintos para la misma intención: "Empezar gratis", "Empezar ahora" (×2). | ídem C1 | Una sola etiqueta en todo el sitio. |
| C4 | P2 | La marca se escribe de dos formas: "GestiON" y "PLAN GESTIÓN SAAS" (en el código, `GestiÓN`). | `Pricing.astro:28` | Usar "Plan GestiON" o "Plan único". |
| C5 | P3 | Los títulos partidos en dos `<span>` se leen pegados ("ventas.Gestioná", "negocio,en") al copiar o con lector de pantalla. | `Hero.astro`, `SystemPreview.astro` | Agregar un espacio entre los dos `<span>`. |
| C6 | P2 | Faltan `<meta name="description">` y etiquetas Open Graph: al compartir el link no hay título, texto ni imagen. | `Layout.astro` | Agregar description, `og:title`, `og:description`, `og:image` (una captura del hero) y `theme-color`. |

### 3.2 Accesibilidad

| # | Prioridad | Problema | Evidencia | Corrección propuesta |
|---|---|---|---|---|
| A1 | **P1** | El rótulo rojo "PREGUNTAS FRECUENTES" sobre azul tiene contraste **1,94:1** (mínimo 4,5:1). | `Faq.astro:56`, solo en desktop | En desktop usar blanco al 72% o un rojo claro, verificando ≥ 4,5:1. En mobile (fondo crema) está bien. |
| A2 | **P1** | No hay un estilo de foco propio: depende del contorno por defecto del navegador, que sobre el header transparente o en fondos azules se pierde. | ningún `focus-visible:` en `src/` | Un anillo de foco global (`:focus-visible`) de 2 px con separación, en azul sobre crema y blanco sobre azul. |
| A3 | P2 | Objetivos táctiles chicos en mobile: menú 26 × 26, links del footer 18 px de alto, "Empezar gratis" del header 36 px. | medición a 390 px | Botón de menú de 44 × 44 (con el ícono de 26 adentro), links del footer con `py-2`, CTA del header a 40–44 px. |
| A4 | P3 | El texto tachado (gris sobre crema) cumple el contraste, pero el tachado le resta legibilidad. | `Problem.astro` | Bajar el grosor o la opacidad de la línea del tachado (`decoration-*`) en lugar de la del texto. |

Contrastes medidos que **sí pasan**: `text-quiet` sobre crema 5,44; `text-light` sobre crema 5,02;
blanco 72% sobre azul 7,18; blanco sobre rojo 6,38; blanco sobre naranja (pill) 4,75.

### 3.3 Sistema visual

| # | Prioridad | Problema | Evidencia | Corrección propuesta |
|---|---|---|---|---|
| S1 | P2 | **Radios sin regla:** se renderizan 6, 8, 10, 12, 14, 16, 24, 32 px y píldora. | medición | Fijar una escala y nombrarla en `@theme`: controles 8 · cards chicas/inputs 12 · cards 16 · contenedores grandes 24 · chips y pills `full`. Mapear 10→8, 14→16 y 32→24. |
| S2 | P2 | **Sombras pesadas y distintas:** `0 1px 8px` y `0 12px 24px` con un gris al 60%; sobre crema se ven como un halo sucio, y las cards ya tienen borde. | `Problem.astro:33`, `Features.astro:38`, `Pricing.astro:25`, `HowItWorks.astro:73` | Dos niveles en `@theme`: `--shadow-card` (borde + sombra muy suave, tinte azul ~8%) y `--shadow-raised` (solo para la tarjeta de precio y el mockup). |
| S3 | P2 | **Escala tipográfica dispersa:** 16 tamaños distintos (11–52 px), con saltos de 1 px (13/14/15, 17/18) que no se distinguen. | medición | Escala de ~8 pasos: 12 · 14 · 16 · 18 · 22 · 28 · 36 · 52 (mobile: hasta 32). Definirla en `@theme` y reemplazar los valores sueltos (`text-[15px]`, `text-[17px]`…). |
| S4 | P2 | **Botones de 3 formas:** rectángulo de 8 px (hero, header), de 10 px (FAQ) y píldora (Vista del sistema). | `SystemPreview.astro:90`, `Faq.astro:66` | Una sola forma para botones (8 px, que es la del Figma) y píldora solo para chips. |
| S5 | P3 | El nombre del footer usa Switzer y el del header usa Plein con logo: son dos marcas distintas. | `Footer.astro` | Reusar el logo + "GestiON" en Plein. |

### 3.4 Composición por sección

| # | Prioridad | Sección | Problema | Corrección propuesta |
|---|---|---|---|---|
| L1 | P2 | Hero | El texto se superpone a la tablet de la foto ("Venta registrada"): dos mensajes compiten y la lectura del párrafo se ensucia. | Reemplazar la capa negra uniforme por un degradado radial más oscuro detrás del texto, o recortar la foto para dejar el centro más limpio. Comprobar a 1440 y 390. |
| L2 | P2 | Vista del sistema (mobile) | Aun con escala mínima, el dashboard queda a ~42% y sus textos se leen a 6–7 px. | En mobile mostrar un recorte ampliado de una sola parte (tarjetas + gráfico) o una versión vertical del mockup. |
| L3 | P2 | FAQ + Footer (desktop) | Los dos son azules y se funden: el footer parece parte del FAQ. | Separador claro (borde superior en `on-accent/20`) o footer en un azul un paso más oscuro. |
| L4 | P3 | Encabezados de sección | Seis secciones arrancan igual (título centrado + bajada centrada). | Variar 1 o 2 (por ejemplo "Cómo funciona" alineado a la izquierda con los pasos), sin tocar el contenido. |
| L5 | P3 | Funcionalidades | Las cards con borde + sombra + mockup interno con borde suman tres contornos anidados. | Quitar el borde del mockup interno o la sombra de la card (resuelto junto con S2). |

### 3.5 Movimiento

| # | Prioridad | Problema | Corrección propuesta |
|---|---|---|---|
| M1 | P3 | Casi todas las secciones usan la misma entrada (subir + aparecer). Por la guía de "un momento por página", tanta repetición se vuelve ruido. | Mantener los momentos con propósito (hero, mockup, barras, contador, pasos) y simplificar las entradas genéricas a un fundido más corto (≤ 0,5 s, desplazamiento ≤ 16 px). |
| M2 | P3 | Los botones no responden al presionar (solo cambian la opacidad al pasar el mouse). | Agregar `active:scale-[0.97]` con una transición de 100–150 ms en botones y chips. |

### 3.6 Detalles de navegador

- P3: color de selección de texto (`::selection`) con el azul de la marca.
- P3: `text-wrap: balance` en títulos y `text-wrap: pretty` en párrafos, para evitar palabras solas en una línea (por ejemplo "permisos." en "Cómo funciona").
- P3: `tabular-nums` también en los montos del mockup de venta y del dashboard.

## 4. Plan de trabajo por fases

Cada fase se puede revisar y publicar por separado.

### Fase 1 — Integridad y accesibilidad (P1) ✅ 2026-12-02
- [x] C1, C3: los tres CTA dicen **"Elegir plan"** y llevan a `#precios` (constante `PLAN_CTA_LABEL` en `src/data/site.ts`).
- [x] C2: `CONTACT_URL` pasó a `null`; mientras no haya canal, "Hacer una consulta", "Contacto" y el "escribinos" del FAQ no se muestran (0 links a `#`). Canal definido después: WhatsApp (ver §5).
- [x] A1: nuevo token `--color-accent-on-dark` (`#ef8a96`, 5,15:1 sobre azul) para el rótulo del FAQ en desktop.
- [x] A2: anillo de foco global de dos tonos (`:focus-visible`) y `scroll-padding-top` para que el destino no quede bajo el header.
- [x] C4: "Plan único". C5: espacio entre las líneas de los títulos del hero y de "Vista del sistema".
- [x] **Nuevo (encontrado al verificar):** con Tab no se podía llegar a nada debajo del hero, porque las animaciones
      ocultaban con `visibility: hidden`. Ahora usan `opacity` y, si algo recibe foco antes de animarse, la animación
      se completa al instante (`revealOnFocus` en `src/scripts/animations.ts`). Verificado: Tab recorre los 20 elementos.

### Fase 2 — Sistema visual (tokens) ✅ 2026-12-02
Reglas documentadas en `src/styles/global.css` (`@theme`).
- [x] S1: radios como tokens con nombre de uso en `@theme`: `rounded-control` 8 · `rounded-inner` 12 ·
      `rounded-card` 16 · `rounded-container` 24 · `rounded-pill`; los círculos usan `rounded-full`. Medido: de 10 radios
      distintos a 5 (+ círculos). Única excepción intencional: el fondo animado del header (44 px, se ve solo durante
      la animación). El mockup del dashboard conserva sus radios propios.
- [x] S2: `shadow-card` y `shadow-raised`, teñidas de azul. Reemplazan las 7 sombras sueltas fuera del mockup.
- [x] S3: escala de 9 pasos **12 · 14 · 16 · 18 · 22 · 28 · 32 · 44 · 52** (`text-xs`, `sm`, `base`, `lg`, `title`,
      `heading`, `section`, `display-sm`, `display`). Medido: de 16 tamaños a 9 en desktop y 8 en mobile. Quedé con 9
      pasos (no 8 como decía el borrador) para respetar los 32 y 44 px que el Figma usa en títulos y hero.
      Efecto visible: el texto de 15 → 16 px y el de 17 → 18 px hace que algunas tarjetas sumen una línea
      (p. ej. la primera de "¿Te suena familiar?").
- [x] S4: todos los botones son rectángulos de 8 px con el mismo padding; el de "Vista del sistema" dejó de ser píldora.
      Píldora solo para chips (rubros, medios de pago, estados de stock).
- [x] S5: el footer usa el mismo logo + "GestiON" en Plein que el header.
- El mockup del dashboard (`SystemPreview.astro`) quedó afuera a propósito: es una ilustración escalada del producto.

### Fase 3 — Composición ✅ 2026-12-02
- [x] L1: el negro uniforme al 45% se reemplazó por un oscurecido suave (30%) + un degradado radial más oscuro
      detrás del texto (`Hero.astro`). Los bordes muestran más la foto y el texto compite menos con la tablet.
- [x] L2: **mockup vertical** para menos de 768 px (`SystemPreview.astro`): la misma pantalla en una columna, a tamaño
      real (barra con logo, "Dashboard", selector de período, 4 estadísticas en 2 columnas, "Ventas en el tiempo" y
      "Top 5"). Desde 768 px se sigue usando el de escritorio escalado. La animación de entrada cubre a los dos.
      Verificado en 320, 360, 390 y 767 px sin textos cortados.
- [x] L3: el footer tiene un borde superior (`on-accent/15`) en desktop, donde el FAQ también es azul.
- [x] L4: el encabezado de "Cómo funciona" se alinea a la izquierda en desktop, con los pasos.
- [x] L5: los mockups dentro de las cards de Funcionalidades usan el tono `panel` en lugar de un tercer borde.
- [x] **Nuevo (encontrado al verificar):** a 360 px y menos la página se desbordaba a lo ancho por las filas del
      ticket de venta de Funcionalidades (no se cortaban). Se corrigió con `grid-cols-1` y filas que pueden partirse;
      también el chip "▲ 12% vs. semana pasada" a 320 px. Verificado: sin desborde en 320, 360, 390, 767 y 1440 px.

### Fase 4 — Terminación ✅ 2026-12-02
- [x] A3: objetivos táctiles en mobile — menú de 26 → 44 px, "Elegir plan" del header de 36 → 40 px, preguntas del
      FAQ con al menos 44 px, links del footer de 18 → 36 px. Lo más chico que queda es el logo (33 px), por encima
      del mínimo de 24 px de WCAG 2.2.
- [x] A4: la línea del tachado al 50% (`decoration-text-quiet/50`), más suave que el texto.
- [x] M1: entradas genéricas más cortas y sutiles (0,5 s, 16 px, cascada de 0,08 s; constante `REVEAL` en
      `animations.ts`). Se mantienen los momentos propios: hero, mockup, barras, pasos y precio.
- [x] M2: utilidad `press` en `global.css` para botones (opacidad al pasar el mouse + escala 0,97 al presionar,
      150 ms). Sin escala con "reducir movimiento".
- [x] §3.6: `::selection` con los colores de la marca, `text-wrap: balance` en títulos y `pretty` en párrafos,
      `tabular-nums` en los montos y cantidades del mockup de Funcionalidades.
- [x] C6: `meta description`, canónico, `theme-color`, Open Graph y Twitter card en `Layout.astro`, con `site`
      definido en `astro.config.mjs`. Imagen para compartir `public/og-image.jpg` (1200 × 630), generada a partir
      del hero renderizado.

### Fase 5 — Verificación
- [ ] Recapturar 1440 × 900 y 390 × 844 y comparar con las capturas de esta carpeta.
- [ ] Repetir las mediciones: radios solo de la escala, ≤ 8 tamaños de letra, 1 etiqueta de CTA, 0 links a `#`, contraste ≥ 4,5:1 en todos los textos.
- [ ] Recorrer la página solo con teclado (Tab / Shift+Tab / Enter en acordeones) y con "reducir movimiento" activado.
- [ ] Probar en Safari (iOS) y Firefox, que hoy no se verificaron.

## 5. Decisiones

Tomadas (2026-12-02):

1. Los botones para empezar llevan al plan (que muestra "Próximamente") con el texto **"Elegir plan"**.
2. El plan se llama **"Plan único"**.
3. ~~Canal de contacto~~ → **WhatsApp** (+54 9 2346 50-9733), con un mensaje inicial precargado. Definido en `src/data/site.ts`.

Pendientes:

4. **Contenido a confirmar** (de entregas anteriores): las 6 respuestas del FAQ que redacté
   y la cita del testimonio ("caso real").
