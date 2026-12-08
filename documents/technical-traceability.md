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
| Margen de estabilidad declarado | 1.78 calibres | Valor atribuido a RPL en el modelo; requiere cotejo con la captura/exportación original |
| Apogeo RPL | 73.4 m | Resultado reportado en bitácora/IMRaD; predicción, no medición |
| Apogeo MATLAB | 60.12 m | Resultado reportado en IMRaD; predicción |
| Apogeo del altímetro | 59 m | `launch-log.json`; medición experimental |

### Verificación pendiente del margen estático

El JSON publica CM con motor = 17.1 cm, CM con motor quemado = 16.0 cm, CP = 22.7 cm y diámetro = 2.8 cm. Con la fórmula geométrica usual `(CP − CM) / diámetro`, esos valores implican 2.00 calibres con motor y aproximadamente 2.39 calibres con motor quemado. No coinciden con los 1.78 calibres declarados como resultado RPL.

Por tanto, no se debe afirmar que todos esos campos ya son internamente consistentes. Antes de corregirlos se requiere identificar qué definición de CM/CP, estado de motor y referencia geométrica muestra RPL en la captura o exportación correspondiente. Hasta entonces, 1.78 debe mostrarse como **valor reportado por RPL, pendiente de conciliación con los datos geométricos del JSON**.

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

Los archivos `position-time.png`, `velocity-time.png`, `acceleration-time.png` y `forces-time.png` se conservan en `assets/graphs/`. La página los identifica como curvas de modelo/simulación y advierte que no se dispone de las series originales ni de metadatos suficientes para verificar de forma independiente herramienta, versión, parámetros y fecha de exportación.

Hasta recuperar esos metadatos o los datos fuente, estas imágenes deben presentarse como **gráficas de referencia no validadas cuantitativamente**. No extraer puntos ni máximos aproximados de las imágenes para incorporarlos a tablas de resultados.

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

1. Conciliar el margen de estabilidad de 1.78 calibres con CM, CP y diámetro mostrados en el JSON y las capturas RPL.
2. Documentar por qué la masa configurada (45.2 g) difiere de la masa registrada en el lanzamiento (47.1 g), si existe un desglose medido.
3. Incorporar metadatos o series fuente de las cuatro gráficas temporales: software/versión, configuración, unidades, método y fecha de exportación.
4. Identificar con precisión qué capturas RPL respaldan cada resultado numérico y a qué corrida corresponden.
5. Si se desea afirmar que se realizó Flow Simulation, añadir evidencia de configuración, malla, condiciones de frontera y resultados; de lo contrario, mantener la aclaración de que no está documentada.
6. Añadir, solo si existen y están autorizadas, fotografías reales del proceso de impresión y ensamblaje. No sustituirlas por imágenes ilustrativas.
7. Confirmar créditos y permisos de publicación de fotografías y videos.
8. Verificar el sitio publicado en escritorio y móvil y comprobar que todos los enlaces y recursos carguen.

## 10. Declaración de integridad documental

Este expediente no sustituye el informe IMRaD ni modifica los datos originales de la bitácora. Su función es explicar qué representa cada fuente, qué comparaciones son válidas y qué aspectos siguen sin comprobarse. Las diferencias entre predicción y experimento se conservan como resultados del proyecto, no se corrigen para aparentar concordancia.
