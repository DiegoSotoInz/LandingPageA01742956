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
- `PrimerParacaidas.SLDPRT`: modelo CAD nativo de SolidWorks del primer paracaídas; requiere SolidWorks para inspección y no se incrusta directamente en navegador.
- `Simulación-Cohete-Equipo-03.rpl.json`: configuración de simulación para cargar en Rocket Physics Lab.
- `coehtefinal.jpeg`, `cohetefinal2.jpeg`, `cohetefinal3.jpeg`, `coehetefinal4.jpeg`: fotografías del cohete final.
- `despegue-camara-lenta-web.mp4`: video optimizado del despegue.
- `vuelo-completo-web.mp4`: video optimizado del vuelo completo.
- `pruebaparacaidas2(1).mp4`: video disponible de prueba del paracaídas.
- `imrad.pdf`: informe IMRaD completo; el equipo confirmó que todos sus integrantes autorizan su publicación, incluidos los datos personales que contiene.

## Evidencias visuales disponibles

La página utiliza las fotografías grupales, retratos autorizados, imagen del cohete y altímetro que están en la raíz del repositorio. La galería del equipo permite alternar entre las fotografías antes y después del lanzamiento.

La página incluye una sección de modelo CAD con descarga de `PrimerParacaidas.SLDPRT`, además de acceso a Rocket Physics Lab y a su configuración JSON. El archivo SLDPRT es una pieza CAD, no un resultado de Flow Simulation ni una animación web. No se agregan imágenes de ejemplo para sustituir evidencias ausentes; aún serían útiles capturas verificables de resultados de Flow Simulation y una secuencia fotográfica de impresión 3D y ensamble.

## Recursos institucionales

- [Rocket Physics Lab Sinaloa](https://echucuan.github.io/rpl/)
- [Sitio oficial de Rocket Tec Sinaloa 2026](https://echucuan.github.io/rocketTecSinaloa2026/)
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
- [x] Confirmar autorización del equipo para publicar el informe IMRaD íntegro.
- [ ] Incorporar, si están disponibles y autorizadas, evidencias de SolidWorks/RPL, impresión 3D y ensamble.
- [ ] Confirmar que las fotografías oficiales de antes y después cumplen los requisitos de vestimenta y equipo de seguridad del entregable.
- [ ] Verificar los créditos y permisos de publicación de las fotografías y videos.

