# HAIL MARY — Landing Page de Misión

Sitio del proyecto **HAIL MARY — Equipo 03, Grupo 102**, en colaboración con **Rocket Tec Sinaloa 2026**.

## Componentes

- Cuenta regresiva T− al 2 de diciembre de 2026, 07:00 (hora de Culiacán).
- Reloj de Culiacán con zona horaria `America/Mazatlan`.
- Identidad visual de HAIL MARY y Rocket Tec.
- Hero con fotografía del astronauta.
- Plano del cohete, balance de masas y fichas de subsistemas cargados desde el modelo JSON.
- Cuatro gráficas de vuelo con selector y ampliación.
- Metodología, equipo y sección de colaboración.
- Diseño adaptable a escritorio, tablet y móvil.

## Estructura real del repositorio

Todos los recursos se encuentran en la raíz del repositorio; las rutas del HTML y del JavaScript están configuradas para esta estructura.

```text
/
├── index.html
├── styles.css
├── app.js
├── README.md
├── hail_mary_logo.png
├── rocket_tec_logo.png
├── astronauta.jpg
├── equipo-grupal.jpg
├── diego-soto.jpg
├── diego-martinez.jpg
├── camila-espinoza.jpg
├── andrea-sotelo.jpg
├── edgar-covarrubias.jpg
├── Posición-s-t (1).png
├── Velocidad-v-t (1).png
├── Aceleración-dv-dt (1).png
├── Fuerzas-y-suma-de-fuerzas-ΣF (1).png
└── Simulación-Cohete-Equipo-03.rpl.json
```

## Archivos principales

- `index.html`: estructura y contenido de todas las secciones.
- `styles.css`: sistema visual editorial, paleta azul/oscura, responsive y componentes.
- `app.js`: reloj, countdown, navegación, plano técnico, balance de masas, selector de subsistemas y lightbox de gráficas.
- `Simulación-Cohete-Equipo-03.rpl.json`: datos del diseño físico del cohete usados por el plano y el balance de masas.

## Cuenta regresiva

La fecha objetivo está definida como:

```text
2026-12-02T07:00:00-07:00
```

El reloj se presenta en la zona IANA `America/Mazatlan`, correspondiente a la hora local de Culiacán.

## Ejecución local

Desde la carpeta del repositorio:

```bash
python -m http.server 8000
```

Abre `http://localhost:8000/`. Es necesario servir el sitio por HTTP para que el navegador permita cargar el archivo JSON con `fetch()`; no abras `index.html` directamente mediante `file://`.

## GitHub Pages

En **Settings → Pages**, selecciona **Deploy from a branch**, rama `main` y carpeta `/(root)`. Espera a que termine la publicación y abre la URL de Pages.

## Comprobación

- [ ] Los dos logotipos y la fotografía del astronauta se muestran.
- [ ] Las cuatro gráficas cargan y se pueden ampliar.
- [ ] La fotografía grupal y los cinco retratos aparecen.
- [ ] El reloj muestra hora de Culiacán.
- [ ] La cuenta regresiva llega al objetivo configurado.
- [ ] El plano y las masas se cargan desde el JSON.
- [ ] El menú funciona en pantallas pequeñas.
- [ ] La consola del navegador no muestra errores 404 ni errores JavaScript.

**Importante:** GitHub Pages distingue mayúsculas, minúsculas, acentos, espacios y extensiones. Mantén los nombres exactos de los archivos o actualiza las rutas correspondientes.
