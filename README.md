# HAIL MARY — Portafolio de misión

Portafolio digital del **Equipo 03 · Grupo 502** del Tecnológico de Monterrey, Campus Sinaloa, para **Rocket Tec Sinaloa 2026**.

El sitio documenta el diseño, modelación, experimentación y campaña de lanzamiento del cohete **Hail Mary 1**, separando los resultados simulados de las mediciones reales.

## Estado de la misión

- **Ventana:** GAMMA-502-03.
- **Fecha y hora registradas:** 4 de diciembre de 2026, 11:32 (hora de Sinaloa).
- **Motor:** Estes A10-3T.
- **Masa real registrada:** 47.1 g.
- **Altura medida por altímetro Estes:** 59 m.
- **Resultado registrado:** el cohete encendió y salió de la base; trayectoria principalmente vertical; eyección y despliegue del paracaídas; descenso controlado y recuperación completa.
- **Condiciones ambientales registradas:** 47.4 °C y 70 % de humedad relativa.

## Resultados: predicción y experimento

| Fuente | Apogeo | Naturaleza del dato |
|---|---:|---|
| MATLAB | 60.12 m | Predicción |
| Rocket Physics Lab | 73.4 m | Predicción |
| Altímetro Estes | 59 m | Medición experimental |

Errores relativos respecto a los 59 m medidos:

- **MATLAB:** aproximadamente 1.9 %.
- **Rocket Physics Lab:** aproximadamente 24.4 %.

La masa configurada en RPL fue de 45 g; la masa real registrada fue de 47.1 g. La gráfica de posición de MATLAB se interpreta como una predicción; no se dispone de la serie numérica original para reconstruirla.

## Estructura y recursos

- `index.html`: contenido y estructura de las secciones.
- `styles.css`: estilos locales y ajustes visuales sobre la hoja base existente.
- `app.js`: reloj de Culiacán, contador T+, navegación, galería de fotografías y controles de gráficas.
- `rocket-blueprint.js`: plano técnico y presentación del modelo.
- `data/modelo-teorico.json`: configuración teórica disponible.
- `data/bitacora-lanzamiento-gamma-502-03.json`: bitácora de la misión GAMMA-502-03.
- `Prueba-estatica-motor-run9.svg`: curva del ensayo estático PASCO Run 9.
- `despegue-camara-lenta-web.mp4`: video optimizado del despegue.
- `vuelo-completo-web.mp4`: video optimizado del vuelo completo.
- `pruebaparacaidas2(1).mp4`: video disponible de prueba del paracaídas.
- `imrad.pdf`: reporte original; no se enlaza públicamente hasta revisar y retirar datos personales y confirmar que la copia esté autorizada para publicación.

## Evidencias visuales disponibles

La página utiliza las fotografías grupales, retratos autorizados, imagen del cohete y altímetro que están en la raíz del repositorio. La galería del equipo permite alternar entre las fotografías antes y después del lanzamiento.

No se agregan imágenes de ejemplo para sustituir evidencias ausentes. En particular, el repositorio aún requiere evidencias visuales específicas del proceso CAD en SolidWorks/RPL, impresión 3D y ensamble si se desea cubrir esos apartados con imágenes.

## Recursos institucionales

- [Rocket Physics Lab Sinaloa](https://echucuan.github.io/rpl/)
- [Sitio oficial de Rocket Tec Sinaloa 2026](https://echucuan.github.io/rocketTecSinaloa2026/)

## Ejecución local

Desde la carpeta raíz del repositorio:

```bash
python -m http.server 8000
```

Abre [http://localhost:8000/](http://localhost:8000/). Servir el sitio por HTTP permite que el JavaScript lea los archivos JSON mediante `fetch()`.

## GitHub Pages

En **Settings → Pages**, selecciona **Deploy from a branch**, rama `main` y carpeta `/(root)`.

## Comprobación antes de publicar

- [ ] Revisar el sitio en escritorio y móvil.
- [ ] Confirmar que todos los recursos multimedia carguen desde GitHub Pages.
- [ ] Revisar el informe IMRaD y generar una copia pública sin matrículas ni datos personales antes de enlazarlo.
- [ ] Incorporar, si están disponibles y autorizadas, evidencias de SolidWorks/RPL, impresión 3D y ensamble.
- [ ] Confirmar que las fotografías oficiales de antes y después cumplen los requisitos de vestimenta y equipo de seguridad del entregable.
- [ ] Verificar los créditos y permisos de publicación de las fotografías y videos.

