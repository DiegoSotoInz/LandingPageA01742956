# Expediente de trazabilidad técnica — HAIL MARY 1

**Proyecto:** Rocket Tec Sinaloa 2026 · Reto F1025B  
**Equipo:** 03 · Grupo 502 · Tecnológico de Monterrey, Campus Sinaloa  
**Corte documental:** 7 de diciembre de 2026

## 1. Propósito y criterio de lectura

Este expediente organiza la información técnica disponible en el repositorio y distingue entre:

- **Dato de configuración/modelo:** valor introducido en MATLAB, Rocket Physics Lab (RPL) o el modelo JSON.
- **Dato experimental:** medición de un instrumento o registro de una prueba.
- **Dato documental:** descripción, fotografía, video o informe que respalda una actividad.
- **Pendiente de verificación:** información para la que los archivos disponibles no permiten confirmar origen, método o correspondencia.

La presencia de un archivo demuestra que existe un registro digital; no demuestra por sí sola que cada parámetro represente exactamente el prototipo físico. No se deben presentar gráficas de simulación como telemetría del vuelo.

## 2. Fuentes principales

| Recurso | Qué contiene | Uso recomendado |
|---|---|---|
| `data/rocket-model.json` | Modelo estructural y parámetros seleccionados para la representación web | Ficha del modelo; mantener identificada la fuente de cada parámetro |
| `data/rocket-physics-lab-config.json` | Configuración RPL; la tabla de la prueba estática no contiene filas | Referencia de configuración, no usar como fuente de la serie PASCO |
| `data/rocket-physics-lab-run-09.json` | Configuración RPL y 1,480 muestras de fuerza de la prueba estática Run 9 | Fuente digital de la serie PASCO integrada en RPL |
| `data/launch-log.json` | Registro de lanzamiento y lectura del altímetro | Fuente de datos experimentales de vuelo |
| `documents/imrad-report.pdf` | Informe de investigación con método, resultados y discusión | Documento académico principal |
| `assets/images/rocket-physics-lab/` | Capturas de la interfaz y resultados RPL | Evidencia visual de configuración/simulación |
| `assets/images/solidworks/` | Vistas del diseño CAD | Evidencia de modelado CAD; no acredita por sí sola análisis CFD |
| `assets/graphs/` | Gráficas de posición, velocidad, aceleración y fuerzas | Material gráfico de referencia; validar metadatos antes de extraer cifras |
| `assets/videos/` | Registro audiovisual de vuelo y pruebas de recuperación | Evidencia audiovisual de las actividades que muestra cada video |
| `assets/models/first-parachute.SLDPRT` | Archivo nativo de pieza SolidWorks | Modelo CAD descargable; no equivale a un ensamble completo |

## 3. Parámetros y distinción entre fuentes

| Parámetro | Valor | Fuente y naturaleza |
|---|---:|---|
| Longitud total del modelo | 31.2 cm | `rocket-model.json`; configuración del modelo |
| Diámetro del cuerpo | 2.8 cm | `rocket-model.json`; configuración del modelo |
| Longitud de ojiva | 60 mm (6 cm) | Configuración RPL en `rocket-physics-lab-run-09.json` |
| Masa de ojiva | 3.9 g | Configuración RPL |
| Motor | Estes A10-3T | Modelo y bitácora |
| Masa configurada al despegue | 45.2 g | Modelo/RPL; no es la masa medida en la bitácora |
| Masa registrada en lanzamiento | 47.1 g | `launch-log.json`; registro experimental |
| Temperatura de simulación | 31 °C | Configuración RPL |
| Temperatura ambiental registrada | 47.4 °C | `launch-log.json`; registro experimental |
| Humedad relativa registrada | 23 % | `launch-log.json`; registro experimental |
| Margen de estabilidad al despegue | 1.78 calibres | Captura RPL 11; calculado con CP 226.7 mm, CM 176.9 mm y diámetro 28.0 mm |
| Apogeo RPL | 73.4 m | Resultado reportado en bitácora/IMRaD; predicción, no medición |
| Apogeo MATLAB | 60.12 m | Resultado reportado en IMRaD; predicción |
| Apogeo del altímetro | 59 m | `launch-log.json`; medición experimental |

### Conciliación del margen estático con RPL

La captura `assets/images/rocket-physics-lab/rpl-screen-11.png` muestra explícitamente la ecuación de RPL: `(226.7 − 176.9) / 28.0 = 1.78`. La captura anterior, `rpl-screen-10.png`, muestra CM = 17.7 cm con motor, CM = 16.8 cm con motor quemado y CP = 22.7 cm desde la punta. Por tanto, el valor más preciso del CM al despegue es 176.9 mm = 17.69 cm; la captura redondea a 17.7 cm.

Se corrigió `data/rocket-model.json` para que CM con motor sea 17.69 cm y CM con motor quemado sea 16.8 cm. Con CP = 22.67 cm (226.7 mm) y diámetro = 2.8 cm, el margen al despegue es aproximadamente 1.78 calibres. El margen con motor quemado que muestra RPL es 2.09 calibres; se juzga la estabilidad con el menor de ambos valores.

**Estado:** conciliado con las capturas RPL 10 y 11. El modelo web conserva 1.78 calibres como margen mínimo reportado por RPL.

### Diferencia de masa

La suma de componentes del modelo RPL es 45.2 g. La bitácora registra 47.1 g para el vehículo del lanzamiento. La diferencia es 1.9 g. Debe conservarse la distinción entre masa de configuración y masa registrada; no hay evidencia suficiente en los archivos revisados para asignar esa diferencia a un componente específico.

## 4. Caracterización estática del motor — PASCO Run 9

El archivo `data/rocket-physics-lab-run-09.json` contiene una tabla denominada `PruebaEstatica`, con 1,480 pares tiempo-fuerza, desde 0.00 s hasta 14.79 s, en intervalos de 0.01 s. La fuerza máxima registrada es 13.172 N en 9.26 s.

El informe describe una ventana de actividad aproximada de 9.10 a 10.25 s y un impulso aproximado de 2.04 N·s. La integración trapezoidal de las muestras dentro de esa ventana da aproximadamente 2.039 N·s. La integración de todo el registro, que también incluye línea base y señal fuera de la ventana de actividad, da un valor distinto; por eso cualquier cifra de impulso debe declarar la ventana y el método de integración usados.

**Alcance:** esta prueba caracteriza el empuje registrado en un ensayo estático. No es telemetría del vuelo y no demuestra que se haya ensayado la misma unidad física de motor instalada en el cohete.

## 5. Predicción y resultado experimental

| Fuente | Apogeo | Clasificación |
|---|---:|---|
| MATLAB | 60.12 m | Predicción |
| RPL | 73.4 m | Predicción |
| Altímetro Estes | 59 m | Medición experimental |

Los errores relativos frente a 59 m son aproximadamente 1.9 % para MATLAB y 24.4 % para RPL. La comparación solo evalúa el apogeo disponible; no valida por completo la trayectoria, aceleración, velocidad ni fuerzas durante el vuelo. El informe señala que se realizó un solo lanzamiento y que la telemetría completa no está disponible.

## 6. Gráficas temporales

Los archivos `position-time.png`, `velocity-time.png`, `acceleration-time.png` y `forces-time.png` se conservan en `assets/graphs/`. Se inspeccionaron los cuatro PNG: muestran títulos y ejes (posición en m, velocidad en m/s, aceleración en m/s² y fuerzas en N), tiempo en segundos y fases de vuelo, pero no contienen metadatos PNG de autoría/software ni identifican versión, parámetros, fecha de exportación o serie numérica fuente. Tampoco hay scripts de MATLAB, CSV de trayectoria o archivos de proyecto asociados en el repositorio. Por ello **no es posible atribuir con certeza estas cuatro imágenes a MATLAB o RPL**, aunque la página las agrupe en el análisis de simulación.

Además de la falta de procedencia, las curvas presentan una inconsistencia visual que impide tratarlas como un conjunto físico validado: la posición disminuye durante el descenso hasta regresar a cero, mientras que la velocidad dibujada permanece prácticamente en cero durante buena parte de ese mismo intervalo; la aceleración también permanece cerca de cero. Si la posición cambia de manera apreciable, su derivada (velocidad) no puede ser cero en ese mismo tramo. La curva de fuerzas tampoco permite confirmar esa trayectoria sin datos fuente y una leyenda numérica legible para cada serie. Esto no demuestra que el modelo original sea incorrecto; demuestra que las imágenes disponibles no bastan para validar que las cuatro curvas correspondan a una misma corrida y sean mutuamente consistentes.

Hasta recuperar las series originales y los metadatos, estas imágenes deben presentarse como **gráficas ilustrativas de procedencia y consistencia no verificadas**. No extraer puntos ni máximos aproximados de las imágenes para incorporarlos a tablas de resultados. Mantenerlas separadas de los resultados cuantitativos de MATLAB/RPL y de las mediciones experimentales.

La gráfica `static-motor-test-run-09.svg` debe distinguirse de las cuatro curvas de trayectoria: corresponde a la caracterización estática PASCO Run 9 y debe citar la ventana de integración y el origen de los datos.

## 7. Diseño, fabricación y recuperación

### Evidencia disponible

- Vistas de SolidWorks en `assets/images/solidworks/`.
- Pieza CAD nativa `assets/models/first-parachute.SLDPRT`.
- Fotografías del cohete en `assets/images/rocket/`.
- Fotografías grupales antes y después del lanzamiento.
- Fotografía del altímetro.
- Video de vuelo, cámara lenta y prueba de despliegue del paracaídas.
- Parámetros de materiales y masas en los JSON.

### Límites documentales

No hay fotografías identificadas como evidencia del proceso de impresión 3D ni de las etapas de ensamblaje. Esto no permite concluir que esas actividades no se realizaron; significa que el repositorio no las documenta visualmente. Se debe describir el procedimiento únicamente hasta donde lo respalden el IMRaD, la bitácora y los archivos existentes.

El archivo SLDPRT es una pieza CAD y no debe describirse como un ensamble completo. Las vistas CAD no prueban que se haya ejecutado SolidWorks Flow Simulation. En el material revisado no se identificó un conjunto verificable de configuración CFD, malla, condiciones de frontera y resultados.

El video de prueba del paracaídas documenta una prueba de recuperación, pero el informe indica que no se registró la altura exacta de las pruebas de caída. Por ello no permite calcular de manera confiable velocidad terminal ni coeficiente de arrastre experimental.

## 8. Registro del lanzamiento

La bitácora registra el lanzamiento el 4 de diciembre de 2026 a las 11:32, hora de Sinaloa, en la ventana GAMMA-502-03. Registra motor Estes A10-3T, masa de 47.1 g, apogeo de 59 m según altímetro Estes, temperatura de 47.4 °C y humedad relativa de 23 %.

También describe una trayectoria principalmente vertical, eyección y despliegue del paracaídas, descenso controlado con oscilaciones y recuperación completa. Estas observaciones deben atribuirse a la bitácora del equipo, no a mediciones instrumentales adicionales que no estén adjuntas.

## 9. Pendientes para cerrar la trazabilidad

1. Mantener la conciliación de estabilidad ya realizada y verificar que futuras modificaciones del JSON no vuelvan a desalinear CM, CP y diámetro con las capturas RPL.
2. Documentar por qué la masa configurada (45.2 g) difiere de la masa registrada en el lanzamiento (47.1 g), si existe un desglose medido.
3. Recuperar las series fuente o el proyecto original de las cuatro gráficas temporales y documentar software/versión, configuración, unidades, método y fecha de exportación; además, revisar la consistencia matemática entre posición, velocidad y aceleración.
4. Identificar con precisión qué capturas RPL respaldan cada resultado numérico y a qué corrida corresponden.
5. Si se desea afirmar que se realizó Flow Simulation, añadir evidencia de configuración, malla, condiciones de frontera y resultados; de lo contrario, mantener la aclaración de que no está documentada.
6. Añadir, solo si existen y están autorizadas, fotografías reales del proceso de impresión y ensamblaje. No sustituirlas por imágenes ilustrativas.
7. Confirmar créditos y permisos de publicación de fotografías y videos.
8. Verificar el sitio publicado en escritorio y móvil y comprobar que todos los enlaces y recursos carguen.

## 10. Declaración de integridad documental

Este expediente no sustituye el informe IMRaD ni modifica los datos originales de la bitácora. Su función es explicar qué representa cada fuente, qué comparaciones son válidas y qué aspectos siguen sin comprobarse. Las diferencias entre predicción y experimento se conservan como resultados del proyecto, no se corrigen para aparentar concordancia.
