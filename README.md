# HAIL MARY — Landing Page de Misión (en asociación con Rocket Tec)

Sitio web oficial del proyecto **HAIL MARY**, desarrollado en colaboración con **Rocket Tec**. La landing page está diseñada con una estética editorial limpia, sobria y de alto contraste inspirada en [NASA.gov](https://www.nasa.gov/), enfocada en comunicar la misión, los parámetros del modelo teórico del cohete, las gráficas de vuelo y el equipo de ingeniería sin ornamentos artificiales.

---

## 1. Características Principales

* **Cuenta regresiva de lanzamiento (`T−`):** Temporizador en tiempo real configurado exactamente para el **2 de diciembre de 2026 a las 7:00 a. m., hora de Culiacán (UTC−7)** mediante la marca de tiempo ISO `2026-12-02T07:00:00-07:00`.
* **Dirección visual editorial (estilo NASA):** Maquetación limpia basada en retícula estructurada, amplio espacio en blanco, tipografía legible de alto impacto y separación visual clara. Evita degradados neón, sombras exageradas o estética genérica de plantilla.
* **Identidad visual adaptable:** Paleta flexible basada en la identidad de **HAIL MARY** (aplicada con criterio limpio, sin forzar todos los colores de manera rígida) y centralizada en variables CSS dentro de `styles.css`.
* **Hero con astronauta de fondo:** Composición principal donde la imagen del astronauta se integra detrás de la información clave y la cuenta regresiva, manteniendo un contraste óptimo para la lectura.
* **Modelo teórico dinámico (`.json`):** Lectura directa de las especificaciones del cohete desde un archivo `.json` y representación visual de su modelo teórico.
* **Análisis gráfico de vuelo:** Sección dedicada a las gráficas de **posición**, **velocidad**, **aceleración** y **fuerzas**.
* **Misión y equipo de ingeniería:** Bloque editorial con la misión del proyecto y una galería estructurada con las fotografías de los ingenieros.

---

## 2. Estructura de Archivos del Proyecto

Coloca tus archivos siguiendo esta estructura (o ajusta las rutas dentro de `index.html` si prefieres mantenerlos en otra carpeta):

~~~text
/
├── index.html                  # Estructura HTML principal y lógica de contador / carga JSON
├── styles.css                  # Hoja de estilos limpia, responsiva y variables de color
├── README.md                   # Documentación técnica y guía de actualización
├── modelo_teorico.json         # Datos del modelo teórico del cohete
└── assets/
    ├── logos/
    │   ├── hail_mary_logo.png             # Logo principal de HAIL MARY
    │   ├── hail_mary_horizontal.png       # Logo horizontal con tipografía
    │   └── rocket_tec_logo.png            # Logo de la empresa asociada Rocket Tec
    ├── hero/
    │   └── astronauta.jpg                 # Imagen del astronauta detrás de la información
    ├── ingenieros/
    │   ├── ingeniero_01.jpg               # Fotografía integrante 1
    │   ├── ingeniero_02.jpg               # Fotografía integrante 2
    │   ├── ingeniero_03.jpg               # Fotografía integrante 3
    │   └── ingeniero_04.jpg               # Fotografía integrante 4 (agrega los necesarios)
    └── graficas/
        ├── posicion.png                   # Gráfica de posición
        ├── velocidad.png                  # Gráfica de velocidad
        ├── aceleracion.png                # Gráfica de aceleración
        └── fuerzas.png                    # Gráfica / diagrama de fuerzas
~~~

---

## 3. Integración del Archivo `.json` (Modelo Teórico)

El archivo `modelo_teorico.json` centraliza los datos técnicos del cohete para mostrarlos en la sección del modelo teórico sin editar el HTML manualmente.

Estructura de referencia:

~~~json
{
  "proyecto": "HAIL MARY",
  "asociado": "Rocket Tec",
  "vehiculo": "Nombre del Cohete",
  "parametros": {
    "masa_seca_kg": 0.0,
    "masa_total_kg": 0.0,
    "longitud_m": 0.0,
    "diametro_m": 0.0,
    "coeficiente_arrastre_cd": 0.0,
    "empuje_maximo_n": 0.0,
    "apogeo_estimado_m": 0.0,
    "velocidad_maxima_ms": 0.0,
    "aceleracion_maxima_ms2": 0.0
  }
}
~~~

> **Nota sobre pruebas en local:** Los navegadores bloquean las peticiones `fetch()` a archivos `.json` cuando se abre `index.html` directamente con doble clic (`file://`). Para previsualizar el sitio localmente, utiliza un servidor local como **Live Server** en VS Code o ejecuta:
>
> ~~~bash
> python -m http.server 8000
> ~~~

---

## 4. Guía de Personalización

### Colores y tipografía (`styles.css`)
Ajusta la identidad visual desde el bloque `:root` al inicio de `styles.css`. Mantén fondos neutros (blanco, gris muy claro o negro editorial) y usa los colores de marca como acentos para conservar el estilo limpio:

~~~css
:root {
  --bg-primary: #ffffff;
  --bg-secondary: #f5f6f8;
  --bg-dark: #0b0d10;
  --text-primary: #111318;
  --text-muted: #525866;
  --accent-primary: #0b3d91;
  --accent-secondary: #fc3d21;
  --border-subtle: #dde1e7;
}
~~~

### Cuenta regresiva (`index.html`)
La fecha objetivo está fijada a la zona horaria de Culiacán (`UTC-7`):

~~~javascript
const LAUNCH_DATE = new Date("2026-12-02T07:00:00-07:00").getTime();
~~~

### Imágenes y logotipos
* **Logotipos:** Usa archivos `.png` o `.svg` con fondo transparente para `hail_mary_logo`, `hail_mary_horizontal` y `rocket_tec_logo`.
* **Astronauta:** Se recomienda una imagen horizontal en alta resolución para evitar pixelación detrás del contenido principal.
* **Ingenieros:** Recorta o encuadra las fotos con proporciones uniformes; el CSS aplica `object-fit: cover` para mantener una cuadrícula alineada.
* **Gráficas:** Usa exportaciones nítidas (`.png` o `.svg`) de posición, velocidad, aceleración y fuerzas para que los ejes y leyendas sean legibles en escritorio y móvil.

---

## 5. Lista de Verificación antes de Publicar

- [ ] Verificar que la cuenta regresiva `T−` coincida con el **2 de diciembre a las 7:00 a. m. (hora Culiacán)**.
- [ ] Confirmar que cargan correctamente los logos de **HAIL MARY** (emblema y horizontal) y **Rocket Tec**.
- [ ] Comprobar que el texto sobre la imagen del astronauta tenga buen contraste tanto en computadora como en celular.
- [ ] Revisar la redacción final de la **misión del proyecto**.
- [ ] Validar que `modelo_teorico.json` cargue sin errores en la consola del navegador.
- [ ] Verificar que aparezcan todas las gráficas (**posición**, **velocidad**, **aceleración** y **fuerzas**) sin recortes.
- [ ] Confirmar nombres, roles y encuadre de las fotografías de los **ingenieros**.

---

## 6. Despliegue

Para publicar en **GitHub Pages** (o cualquier hosting estático como Netlify o Vercel):

1. Sube `index.html`, `styles.css`, `README.md`, `modelo_teorico.json` y la carpeta `assets/` a la rama `main` de tu repositorio.
2. En GitHub, entra a **Settings → Pages**.
3. Selecciona **Deploy from a branch**, elige `main` y la raíz `/ (root)`.
4. Guarda los cambios y abre la URL pública generada para validar todas las rutas de imágenes y del archivo `.json`.