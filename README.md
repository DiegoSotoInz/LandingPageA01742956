# HAIL MARY — Plataforma Web de Misión (Rocket Tec Sinaloa 2026)

Sitio web oficial del equipo **HAIL MARY** (Equipo 03 • Grupo 102) para la documentación de ingeniería, simulación balística y registro telemétrico en **Rocket Tec Sinaloa 2026**.

---

## Arquitectura Visual (Estándar Editorial Aeroespacial)

La interfaz fue refactorizada siguiendo principios editoriales y de control de misión inspirados en **NASA.gov**:

- **Retícula técnica y contraste editorial:** Alternancia disciplinada entre paneles oscuros de telemetría (`#070B12`, `#0D1420`) y secciones editoriales de documentación en alto contraste (`#FFFFFF`, `#F4F6F9`), estructuradas con líneas divisorias de `1px solid`.
- **Cero adornos genéricos:** Se eliminaron fondos de partículas en canvas, anillos orbitales animados, efectos *glassmorphism*, brillos neón y tipografías *sci-fi* genéricas.
- **Jerarquía tipográfica:**
  - **Identidad del equipo (`Alegreya Sans`):** Titulares, narrativa técnica y gafetes oficiales (respetando la guía de `IdentidadVisual.png`).
  - **Telemetría y datos (`IBM Plex Mono`):** Etiquetas de misión, coordenadas, reloj de lanzamiento, métricas y tablas numéricas con `font-variant-numeric: tabular-nums`.
- **Reloj de lanzamiento de precisión:** Fijado mediante formato ISO-8601 con zona horaria explícita (`2026-12-02T07:00:00-07:00`) para garantizar exactitud respecto a Culiacán, Sinaloa (**UTC−7**) desde cualquier navegador, incluyendo transición automática al estado `T-0`.

---

## Estructura de Archivos

| Archivo | Función |
| :--- | :--- |
| `index.html` | Maquetación semántica HTML5, módulo de cuenta regresiva, simulador balístico en canvas, pestañas de arquitectura, tabla de telemetría y 5 gafetes oficiales. |
| `styles.css` | Hoja de estilos responsiva basada en variables `:root` con la identidad oficial de **HAIL MARY**. |
| `hail_mary_logo.png` | Logotipo oficial del equipo (si tu archivo local se llama `Logo.png`, renómbralo o actualiza la ruta en `index.html`). |
| `rocket_tec_logo.png` | Logotipo institucional de Rocket Tec Sinaloa (si tu archivo local se llama `Logo2.png`, renómbralo o actualiza la ruta en `index.html`). |
| `README.md` | Documentación técnica y lista de verificación de actualización de datos reales. |

---

## Cómo Cambiar las Rutas de los Logotipos

Ambos logotipos utilizan contenedores responsivos con `object-fit: contain` para evitar deformaciones. Para actualizar sus rutas en `index.html`, busca y reemplaza:

1. **Logotipo del equipo (`HAIL MARY`):**
   - Aparece en el `<header>`, en los 5 gafetes de la sección `#ingenieros` y en el `<footer>`.
   - Atributo actual: `src="hail_mary_logo.png"` (cámbialo a `src="Logo.png"` o `src="assets/Logo.png"` si prefieres mantener ese nombre).
2. **Logotipo de Rocket Tec Sinaloa:**
   - Aparece en el `<header>` y en el `<footer>`.
   - Atributo actual: `src="rocket_tec_logo.png"` (cámbialo a `src="Logo2.png"` o `src="assets/Logo2.png"` según tu carpeta).

---

## Cómo Ajustar la Paleta de Colores y Tipografía

Toda la identidad visual está centralizada en el bloque `:root` al inicio de `styles.css`:

```css
:root {
    --brand-deep-blue: #072F70;      /* Deep Blue */
    --brand-impulsed-blue: #0751B5;  /* Impulsed Blue */
    --brand-sky-blue: #469AFF;       /* Sky Blue */
    --brand-white: #FFFFFF;          /* White */

    --font-sans: 'Alegreya Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    --font-mono: 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
}