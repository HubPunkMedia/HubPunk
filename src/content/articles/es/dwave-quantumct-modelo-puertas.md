---
title: 'D-Wave vende por 15 millones su primer ordenador cuántico de puertas: 17 qubits para empezar a medir errores'
description: 'D-Wave completa su primer sistema de puertas de 17 qubits superconductor dual-rail y lo vende a QuantumCT por 15 millones de dólares. El hito es real, pero el dato pendiente es la tasa de error lógico medida en ese hardware, no la promesa de la hoja de ruta.'
pubDate: 2026-12-17T13:05:00Z
category: quantum
translationKey: dwave-quantumct-gate-model
image: /images/dwave-quantumct-gate-model.png
imageAlt: 'Ilustración de un chip cuántico con dos guías de luz cian y magenta que convergen en un anillo luminoso sobre fondo oscuro'
sources:
  - title: 'D-Wave — QuantumCT Enters into $15M Purchase Agreement for a D-Wave Gate-Model Quantum Computer'
    url: 'https://www.dwavequantum.com/news/quantumct-enters-15m-purchase-agreement-d-wave-gate-model-quantum-computer'
  - title: 'Quantum Computing Report — QuantumCT Enters $15 Million Purchase Agreement for D-Wave Dual-Rail Gate-Model Quantum Computer'
    url: 'https://quantumcomputingreport.com/quantumct-enters-15-million-purchase-agreement-for-d-wave-dual-rail-gate-model-quantum-computer/'
draft: false
---

El 16 de diciembre de 2026, D-Wave anunció dos hechos que conviene separar. Su primer ordenador cuántico de puertas —17 qubits físicos, arquitectura superconductor dual-rail— ya está completo y operativo. Y QuantumCT, una alianza público-privada de Connecticut respaldada por la Universidad de Connecticut, Yale y la agencia económica estatal, comprará ese sistema por 15 millones de dólares. Es el primer cliente comercial de la línea de puertas de una empresa conocida por el recocido cuántico. El anuncio es un hito de ingeniería; todavía no es una prueba de ventaja cuántica.

## Qué se ha vendido y qué acaba de empezar

El comunicado precisa el estado: D-Wave ha calibrado las puertas de uno y dos qubits y ha pasado a «evaluar operaciones con detección y corrección de errores». Las pruebas de referencia empiezan ahora; no hay tasas de error lógico medidas en el equipo entregado. La compra es un acuerdo, no un despliegue terminado: D-Wave instalará y mantendrá el sistema en New Haven y dará a QuantumCT acceso a su tecnología de recocido para investigación, formación y aplicaciones.

El detalle financiero importa. Según Quantum Computing Report, los 15 millones se reconocerán como ingresos durante el periodo de instalación, no de golpe. El comunicado incluye además advertencias sobre declaraciones prospectivas: los plazos dependen de factores que la empresa no controla. Un pedido de un consorcio con apoyo público es una señal comercial, no un sistema validado por un usuario independiente.

## El mecanismo: doble raíl y errores de borrado

La apuesta técnica proviene de la adquisición de Quantum Circuits en enero de 2026, valorada en 550 millones según el sector. En vez de transmon convencionales, la arquitectura dual-rail codifica la información en dos cavidades superconductoras con un fotón compartido. El fallo dominante es la pérdida de ese fotón, y ocurre en una posición conocida: se convierte en un error de borrado que el hardware detecta, no en un error silencioso.

La diferencia práctica es grande. Corregir errores arbitrarios exige muchas medidas de paridad y qubits físicos por qubit lógico; si el error dominante se detecta al instante, el decodificador sabe dónde mirar y el código necesita menos redundancia. En agosto de 2026, el equipo publicó en *Nature* la puerta entrelazante de esta arquitectura: una puerta controlada de fase entre dos qubits dual-rail con un acoplador transmon ajustable, unos 500 nanosegundos, fidelidad física cercana al 99,9 % y borrado de aproximadamente el 0,5 % por puerta. Los errores de bit bajaron a una parte por millón y el desfase dominó el ruido residual.

Conviene leer esas cifras con cuidado. Son de una puerta de dos qubits en laboratorio, no del rendimiento del sistema de 17 qubits que se vende. El factor lambda de 10 por incremento de distancia del código de superficie procede de simulaciones con esos parámetros, no de un qubit lógico medido.

> «Es un momento decisivo para D-Wave. Menos de un año después de adquirir Quantum Circuits, hemos puesto en funcionamiento nuestro primer ordenador cuántico de puertas y hemos firmado a nuestro primer cliente para comprar un sistema de puertas», dijo Alan Baratz, consejero delegado.

## La hoja de ruta y sus cifras

La hoja de ruta de junio de 2026 fija cinco etapas:

- DR17 (2026): 17 qubits físicos dual-rail y errores lógicos dos veces menores que los físicos.
- DR49 (2027): 49 qubits físicos y una reducción esperada de 20 veces.
- DR181 (2028): 181 qubits físicos y un factor esperado de 2.000 veces.
- 2030: 10 qubits lógicos para los primeros algoritmos tolerantes a fallos.
- 2032: 100 qubits lógicos capaces de más de un millón de operaciones.

La lectura escéptica es sencilla: hasta 2030 no habrá qubits lógicos en producto, solo más qubits físicos y factores que la empresa espera lograr. El DR17 es un banco de pruebas para depurar detección de errores, control en tiempo real y software de programación consciente de errores, no una máquina que resuelva problemas fuera del alcance clásico. Escalar tampoco es automático: hay que controlar diafonía, uniformidad de fabricación, cableado en el criostato y disipación térmica.

## Connecticut, dinero público y promesas

QuantumCT no es una empresa privada al uso: es un vehículo de colaboración entre dos universidades y la agencia económica estatal. D-Wave ya tenía vínculos con la región: financiación de segunda fase del proyecto SQFab de materiales para qubits dentro del consorcio NORDTECH y una subvención de 1,6 millones de la Fundación Nacional de Ciencia en el programa NQVL, como socio del proyecto ERASE liderado por Yale.

El argumento formativo es razonable: hardware real en el campus permite investigar, enseñar y crear talento. El económico pide prudencia: 15 millones por un sistema de 17 qubits es precio de primera generación por una capacidad sin ventaja práctica demostrada, con parte del dinero procedente de un ecosistema con apoyo público. Si las universidades publican medidas independientes y las empresas miembros encuentran casos de uso, la inversión tendrá otro sentido.

## Lo que falta por demostrar

El anuncio deja tres huecos. No hay cifras públicas de operaciones con detección o corrección sobre el sistema entregado. La fidelidad de *Nature* corresponde a un experimento anterior de dos qubits, no a un ciclo completo en 17 qubits. Y el lambda de 10 es una simulación: el sector ya ha visto cómo los códigos de superficie reales se alejan de las previsiones con errores correlacionados o fugas.

También conviene separar calendario comercial y técnico. La empresa necesita ingresos y clientes para sostener un programa de puertas en paralelo al recocido; QuantumCT necesita resultados visibles. Ambas partes tienen incentivos para presentar el hito como más maduro de lo que es. Eso no invalida el trabajo —tener un sistema operativo menos de un año después de adquirir la tecnología es rápido—, pero no es la prueba que sugieren los titulares.

## La métrica que hay que vigilar

El indicador decisivo no es el precio ni el número de qubits, sino la tasa de error lógico por ciclo medida en el DR17 y publicada con metodología reproducible. Después, el lambda medido al pasar de distancia 3 a 5, los ciclos de corrección sostenidos sin fallo, la latencia entre detección de borrado y corrección y el tiempo de actividad en uso real por investigadores externos. Si en 2027 el DR49 demuestra en hardware el factor de 20 prometido y aparecen aplicaciones publicadas por usuarios de Connecticut, el modelo dual-rail será una alternativa creíble. Si solo llegan notas de prensa y especificaciones, 17 qubits seguirán siendo una demostración muy bien financiada.
