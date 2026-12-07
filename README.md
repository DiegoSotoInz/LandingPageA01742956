# HAIL MARY — Landing Page de Misión

Sitio del proyecto **HAIL MARY — Equipo 03, Grupo 502**, en colaboración con **Rocket Tec Sinaloa 2026**.

## Componentes

- Cuenta regresiva T− al 2 de diciembre de 2026, 07:00 (hora local de Culiacán, UTC−7).
- Reloj de Culiacán con zona horaria `America/Mazatlan`.
- Identidad visual de HAIL MARY y Rocket Tec.
- Hero con fotografía del astronauta.
- Plano del cohete, balance de masas y fichas de subsistemas.
- Cuatro gráficas de vuelo con selector y ampliación; las gráficas completas del modelo seleccionado están pendientes.
- Metodología, equipo y sección de colaboración.
- Diseño adaptable a escritorio, tablet y móvil.

## Configuración activa: Simulación Cohete Equipo 03

Solo se integra la configuración seleccionada proporcionada para el cohete:

- **Estabilidad:** Estable (2 calibres); masa al despegue 45.2 g; largo total 31.2 cm; CM 17.1 cm con motor y 16 cm con motor quemado; CP 22.7 cm desde la punta.
- **Ojiva:** PLA AERO, forma ojival, 9 cm con manga, diámetro 2.8 cm y masa 3.9 g.
- **Cuerpo:** Opalina 120 g, 21.6 cm de largo, diámetro exterior 2.8 cm, hoja carta 21.6 × 27.9 cm con el lado de 27.9 cm enrollado, 3.2 vueltas y masa del tubo 13.7 g.
- **Porta motor:** PLA AERO, 3.1 g.
- **Motor:** Estes A10-3T, 8 g, impulso reportado de 2 N·s y masa consumida de 5 g.
- **Aletas:** cuatro de PLA, masa total 2.6 g; A 6 cm, B 2 cm, C 2 cm y D 4 cm.
- **Altímetro:** Estes, 9.2 g, a 6.25 cm desde el tapón.
- **Recuperación:** paracaídas octagonal de 282 mm, masa 2.3 g, Cd 0.75, líneas de 380 mm y despliegue por eyección.
- **Masas adicionales:** 2.4 g en total: papel retardante (M1) 1 g a 19.89 cm desde la base, cinta 0.5 g a 15.59 cm y Masa X 0.9 g a 16.19 cm.
- **Vuelo estimado:** apogeo 86.3 m a 4.2 s; velocidad máxima 38.2 m/s (138 km/h); aceleración máxima 32.2 g; descenso 3.8 m/s y aterrizaje a los 27 s.
- **Lanzamiento:** Starbase Sinaloa, 31 m s.n.m., 31 °C, guía de 0.9 m, Cd fijo 0 y coordenadas 24.803482, −107.421864.

La simulación reporta una longitud total de 31.2 cm, aunque los campos de ojiva (9 cm) y cuerpo (21.6 cm) suman 30.6 cm; se conserva el total informado y se deja esta diferencia de 0.6 cm señalada para revisión. La fuente estructurada de estos datos es [`data/modelo-teorico.json`](data/modelo-teorico.json). No se conservan aquí valores de opciones alternativas ni se completan campos sin datos aportados.

## Pendientes

- `TODO: COMPLETAR` — subir las gráficas completas de posición, velocidad, aceleración y fuerzas para la configuración seleccionada.
- `TODO: COMPLETAR` — incorporar el texto definitivo de la misión.
- **Nota de consistencia geométrica:** la longitud total reportada (31.2 cm) difiere 0.6 cm de la suma de ojiva (9 cm) + cuerpo (21.6 cm). El balance de masas sí coincide al incluir todos los componentes: 45.2 g.

## Estructura real del repositorio

Los recursos de la página están en la raíz y el modelo activo también está disponible en `data/modelo-teorico.json`.

```text
/
├── index.html
├── styles.css
├── app.js
├── rocket-blueprint.js
├── README.md
├── data/
│   └── modelo-teorico.json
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
└── Simulación-Cohete-Equipo-03.rpl.json (archivo legado; no es fuente de la configuración activa)
```

## Archivos principales

- `index.html`: estructura de las secciones.
- `styles.css`: diseño editorial y adaptable.
- `app.js`: reloj, cuenta regresiva, navegación, gráficas e interacciones existentes.
- `rocket-blueprint.js`: lee el modelo activo, actualiza datos visibles y genera el plano interno.
- `data/modelo-teorico.json`: configuración seleccionada del Cohete Equipo 03 y pendientes explícitos.

## Cuenta regresiva

La fecha objetivo sigue configurada como `2026-12-02T07:00:00-07:00`; el reloj usa la zona IANA `America/Mazatlan`, hora local de Culiacán.

## Ejecución local

Desde la carpeta del repositorio:

```bash
python -m http.server 8000
```

Abre `http://localhost:8000/`. Es necesario servir el sitio por HTTP para permitir la lectura del JSON con `fetch()`.

## GitHub Pages

En **Settings → Pages**, selecciona **Deploy from a branch**, rama `main` y carpeta `/(root)`.

## Comprobación

- [ ] El reloj y la cuenta regresiva conservan la fecha objetivo configurada.
- [ ] El plano muestra la arquitectura y estabilidad con los datos activos.
- [ ] Las cifras de telemetría y especificaciones corresponden al modelo activo.
- [ ] El selector y ampliación de gráficas mantienen sus interacciones; falta cargar las gráficas completas.
- [ ] Las imágenes, logotipos, menú móvil y secciones restantes se muestran correctamente.
- [ ] La consola del navegador no muestra errores de carga del JSON ni errores JavaScript.

**Importante:** GitHub Pages distingue mayúsculas, minúsculas, acentos, espacios y extensiones.
