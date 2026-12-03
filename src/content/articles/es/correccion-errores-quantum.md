---
title: 'Corrección de errores: el cuello de botella del quantum útil'
description: 'Los qubits lógicos por debajo del umbral demuestran que la corrección de errores escala, pero el coste en qubits físicos sigue marcando cuándo llegará la ventaja práctica.'
pubDate: 2026-12-02
category: quantum
translationKey: quantum-ec
image: /images/quantum-ec.png
imageAlt: 'Retícula de código de superficie con qubits cian y fallos magenta corregidos, convergiendo en un qubit lógico brillante'
sources:
  - title: 'Google Quantum AI — Quantum error correction below the surface code threshold'
    url: 'https://research.google/blog/making-quantum-error-correction-work/'
  - title: 'arXiv — Surface codes: Towards practical large-scale quantum computation'
    url: 'https://arxiv.org/abs/1208.0928'
---

El ruido es el enemigo estructural de la computación cuántica: cada operación sobre un qubit físico introduce errores que se acumulan hasta destruir el cálculo. La respuesta teórica lleva décadas clara —códigos de superficie— y la respuesta experimental empieza a estarlo: agrupar muchos qubits físicos en un **qubit lógico** cuya tasa de errores baja al crecer el grupo. Ese descenso, y no el número de qubits de un anuncio, es la métrica que decide cuándo la computación cuántica dejará de ser un experimento de laboratorio.

Conviene entender por qué el ruido es cualitativamente distinto al de un ordenador clásico. Un bit clásico se copia y se compara: si un transistor falla, otro circuito lo detecta y lo corrige sin tocar el dato. Un qubit no se puede copiar (teorema de no clonación) y medirlo lo destruye. La corrección de errores cuántica esquiva ambas prohibiciones con un truco: no mide el qubit, mide **relaciones entre qubits** —paridades— que revelan si hubo un error sin revelar el dato. De ahí nace toda la arquitectura de códigos de superficie.

## Por qué "por debajo del umbral" importa

Un código de superficie solo funciona si el error por qubit físico está por debajo de un umbral (del orden del 1%). Cruzarlo significa que añadir más qubits al código **reduce** el error lógico en vez de aumentarlo: cada incremento de "distancia" del código suprime el error residual de forma exponencial. Las demostraciones recientes de procesadores superconductores muestran esa supresión al pasar de distancia 3 a 5 y 7, con factores de mejora medidos ciclo a ciclo.

Por encima del umbral ocurre lo contrario: más qubits significan más superficie donde fallar, y el código empeora lo que intenta proteger. Esa es la razón por la que durante años los códigos de superficie fueron una promesa teórica: el hardware disponible estaba del lado malo de la línea. Cruzarla convierte la corrección de errores en una palanca de ingeniería: a partir de ahí, cada mejora de fidelidad se compone con el tamaño del código.

## La factura en qubits físicos

- Un qubit lógico de distancia 7 puede costar cientos de qubits físicos, más los ancilla dedicados a medir paridades ciclo tras ciclo.
- Los algoritmos con ventaja práctica estimada —química de materiales, catálisis, factorización— piden miles de qubits lógicos: hablamos de millones de físicos con la tecnología actual.
- Por eso la carrera real no es "más qubits" sino **mejor fidelidad por qubit**: cada mejora de fidelidad recorta el multiplicador físico, y con él el tamaño, el consumo y el coste de la máquina futura.

La consecuencia económica es directa: el precio de un cálculo cuántico útil no lo fija el número de qubits del chip, sino la relación entre fidelidad física y overhead de corrección. Dos máquinas con el mismo número de qubits pueden diferir en órdenes de magnitud en capacidad útil si una está por debajo del umbral y la otra no.

## Qué vigilar en 2027

Tres métricas separan el marketing del progreso: tasa de error lógico por ciclo de corrección, número de ciclos sostenidos sin fallo, y coste físico por qubit lógico. Los anuncios de "ventaja cuántica" que no publiquen esas tres cifras son ruido, valga la redundancia.

A ellas se suma una cuarta, menos citada: la **latencia del decodificador**. Cada ciclo de corrección genera un síndrome que un algoritmo clásico debe interpretar en microsegundos; si el decodificador se retrasa, los errores se acumulan más rápido de lo que se corrigen. Los equipos punteros trabajan en decodificadores en hardware (FPGA, ASIC) y en códigos con estructura que abarata la decodificación. Es ingeniería poco glamurosa y absolutamente decisiva.

## Corregir no es calcular

Hay un matiz que los titulares suelen saltarse: un qubit lógico protegido no es todavía un ordenador. Corregir errores mantiene viva la información; calcular exige además **operar** sobre ella sin romper la protección. Y ahí el código de superficie cobra su segundo peaje.

Las puertas lógicas más sencillas sobre qubits protegidos —las del conjunto de Clifford— se implementan de forma transversal, qubit físico a qubit físico, y son relativamente baratas. Pero ese conjunto no basta para computación universal: falta una puerta no-Clifford, típicamente la puerta T. La solución estándar es la **destilación de estados mágicos**: preparar estados especiales ruidosos, purificarlos con circuitos de Clifford hasta alcanzar la fidelidad exigida y consumirlos en cada puerta T. Las fábricas de estados mágicos pueden ocupar una fracción mayoritaria de los qubits físicos de una máquina útil: el overhead de corrección se multiplica por el overhead de cálculo.

Por eso las estimaciones serias de algoritmos útiles no citan solo qubits lógicos, sino también presupuesto de puertas T, tasa de producción de estados mágicos y tiempo total de ejecución. Un algoritmo que pide millones de puertas T secuenciales puede tardar días incluso con hardware perfecto; reducir esa cuenta —mejores algoritmos, códigos con puertas no-Clifford más baratas— es tan decisivo como bajar el error físico.

A todo ello se suma la ingeniería de control: millones de qubits exigen millones de líneas de control, y llevarlas desde electrónica a temperatura ambiente hasta un chip a milikelvin es un problema térmico y de cableado sin resolver. Las propuestas de electrónica criogénica (cryo-CMOS) integrada junto al chip atacan ese muro, pero añaden disipación de calor justo donde el presupuesto térmico se mide en microwatios. Ninguna de estas piezas aparece en el titular del récord; todas aparecen en la factura de la máquina útil.

## El papel de las rutas alternativas

Los códigos de superficie no son la única vía: códigos de color, códigos cat en bosónicos y qubits topológicos prometen overheads menores a cambio de requisitos de hardware distintos. Ninguna ha demostrado aún el ciclo completo —preparación, corrección sostenida y operación lógica— a escala relevante. La apuesta prudente es tratar cada anuncio como lo que es: una pieza de un puzle cuyo tamaño total todavía nadie conoce.

Mientras tanto, la pregunta útil para quien siga el sector desde fuera no es "¿cuándo habrá ventaja cuántica?", sino "¿está bajando el error lógico por ciclo, ciclo tras ciclo, en más de un laboratorio?". Cuando la respuesta sea sí de forma sostenida y pública, el calendario dejará de ser especulación. Hasta entonces, paciencia y escepticismo con los titulares.