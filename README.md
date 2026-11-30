# HAIL MARY — Landing Page de Misión

Sitio web del proyecto **HAIL MARY — Equipo 03, Grupo 102**, desarrollado en el marco de **Rocket Tec Sinaloa 2026**. La landing page presenta la misión, el modelo teórico del cohete, el análisis de vuelo, la metodología y los integrantes del equipo.

---

## 1. Características principales

- **Cuenta regresiva `T−`:** fecha objetivo configurada para el **2 de diciembre de 2026 a las 7:00 a. m., hora de Culiacán**, con el identificador horario `America/Mazatlan` y el desplazamiento UTC−7.
- **Reloj local:** espacio de visualización para la hora de Culiacán.
- **Identidad visual:** logotipos de HAIL MARY y Rocket Tec Sinaloa.
- **Imagen principal:** astronauta como imagen de fondo del hero.
- **Modelo teórico:** sección con representación geométrica e información del cohete.
- **Análisis de vuelo:** gráficas originales de posición, velocidad, aceleración y fuerzas.
- **Desarrollo y metodología:** etapas del proceso de diseño, pruebas y simulación.
- **Equipo:** fotografía grupal y retratos individuales de los cinco integrantes.

---

## 2. Estructura real de archivos

La siguiente estructura corresponde a las rutas y nombres referenciados actualmente por `index.html`. Respeta las mayúsculas, espacios, acentos, paréntesis y extensiones para evitar errores al publicar en GitHub Pages.

~~~text
/
├── index.html
├── styles.css
├── app.js
├── README.md
├── hail_mary_logo.png
├── Logo2_2.png
├── Posición-s-t (1).png
├── Velocidad-v-t (1).png
├── Aceleración-dv-dt (1).png
├── Fuerzas-y-suma-de-fuerzas-ΣF (1).png
└── assets/
    ├── astronauta.jpg
    └── team/
        ├── equipo-grupal.jpg
        ├── diego-soto.jpg
        ├── diego-martinez.jpg
        ├── camila-espinoza.jpg
        ├── andrea-sotelo.jpg
        └── edgar-covarrubias.jpg
~~~

### Correspondencia de imágenes

| Elemento en la página | Nombre exacto del archivo |
|---|---|
| Logotipo de HAIL MARY | `hail_mary_logo.png` |
| Logotipo de Rocket Tec Sinaloa | `Logo2_2.png` |
| Imagen principal del astronauta | `assets/astronauta.jpg` |
| Gráfica de posición `s(t)` | `Posición-s-t (1).png` |
| Gráfica de velocidad `v(t)` | `Velocidad-v-t (1).png` |
| Gráfica de aceleración `dv/dt` | `Aceleración-dv-dt (1).png` |
| Gráfica de fuerzas `ΣF` | `Fuerzas-y-suma-de-fuerzas-ΣF (1).png` |
| Fotografía grupal | `assets/team/equipo-grupal.jpg` |
| Retrato de Diego Soto | `assets/team/diego-soto.jpg` |
| Retrato de Diego Martínez | `assets/team/diego-martinez.jpg` |
| Retrato de Camila Espinoza | `assets/team/camila-espinoza.jpg` |
| Retrato de Andrea Sotelo | `assets/team/andrea-sotelo.jpg` |
| Retrato de Edgar Covarrubias | `assets/team/edgar-covarrubias.jpg` |

**Archivos de código:** `index.html` contiene la estructura de la página y enlaza `styles.css` y `app.js`. El archivo `app.js` debe estar en la raíz del proyecto, porque así está referenciado en el HTML.

**Archivo de simulación:** el HTML identifica como fuente técnica `Simulación-Cohete-Equipo-03.rpl.json` (Rocket Physics Lab Sinaloa). Esa referencia aparece como información del proyecto; el HTML inspeccionado no establece por sí solo que el archivo JSON se cargue mediante `fetch()`. Si `app.js` lo utiliza, coloca el archivo JSON en la ruta que indique ese script.

---

## 3. Cuenta regresiva y hora local

La fecha objetivo que muestra el HTML es:

~~~javascript
2026-12-02T07:00:00-07:00
~~~

Corresponde al **2 de diciembre de 2026 a las 07:00, hora de Culiacán** (`America/Mazatlan`, UTC−7). La lógica de actualización del contador y del reloj se encuentra asociada al JavaScript de la página; revisa `app.js` si necesitas modificar su comportamiento.

---

## 4. Guía de personalización

### Estilos (`styles.css`)

Modifica en `styles.css` la paleta, tipografía, espaciados, diseño adaptable y presentación de las secciones. El HTML carga esta hoja de estilos desde la raíz mediante `styles.css`.

### Imágenes y logotipos

Para sustituir una imagen sin modificar el HTML, conserva exactamente el nombre y la ruta indicados en la estructura de archivos. Si cambias un nombre o mueves un archivo a otra carpeta, actualiza también su atributo `src` correspondiente en `index.html`.

### Gráficas

Las cuatro gráficas se referencian desde la raíz del proyecto. Al reemplazarlas, conserva sus nombres exactos o actualiza las rutas en `index.html`.

### Integrantes

La sección del equipo muestra los siguientes nombres y archivos de retrato:

1. Diego Soto — `assets/team/diego-soto.jpg`
2. Diego Martínez — `assets/team/diego-martinez.jpg`
3. Camila Espinoza — `assets/team/camila-espinoza.jpg`
4. Andrea Sotelo — `assets/team/andrea-sotelo.jpg`
5. Edgar Covarrubias — `assets/team/edgar-covarrubias.jpg`

---

## 5. Pruebas locales

Para revisar la página localmente, abre una terminal en la carpeta del proyecto y ejecuta:

~~~bash
python -m http.server 8000
~~~

Después visita `http://localhost:8000/` en el navegador. También puedes utilizar la extensión **Live Server** de Visual Studio Code.

---

## 6. Lista de verificación antes de publicar

- [ ] Confirmar que `index.html`, `styles.css` y `app.js` estén en la raíz.
- [ ] Confirmar que ambos logotipos carguen: `hail_mary_logo.png` y `Logo2_2.png`.
- [ ] Confirmar que cargue `assets/astronauta.jpg`.
- [ ] Confirmar que carguen las cuatro gráficas con sus nombres exactos.
- [ ] Confirmar que carguen la fotografía grupal y los cinco retratos dentro de `assets/team/`.
- [ ] Probar la cuenta regresiva y el reloj local en el navegador.
- [ ] Revisar la consola del navegador para detectar errores de rutas o JavaScript.
- [ ] Si `app.js` lee el archivo de simulación JSON, verificar que su ruta coincida con la indicada en ese script.

---

## 7. Despliegue en GitHub Pages

1. Sube `index.html`, `styles.css`, `app.js`, `README.md`, los dos logotipos, las cuatro gráficas y la carpeta `assets/` al repositorio.
2. En GitHub, abre **Settings → Pages**.
3. Selecciona **Deploy from a branch**, elige la rama `main` y la carpeta `/ (root)`.
4. Guarda los cambios y abre la URL publicada.
5. Comprueba que las imágenes, estilos y funciones JavaScript carguen correctamente.

> **Importante:** GitHub Pages distingue entre mayúsculas y minúsculas en las rutas. Los nombres de este README reflejan las referencias encontradas en `index.html`; no los renombres sin actualizar también el HTML.
