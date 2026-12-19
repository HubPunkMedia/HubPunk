---
title: 'Controlan espines cuánticos en una proteína dentro de células humanas vivas a temperatura ambiente'
description: 'Un equipo liderado por la RMIT demuestra en una prepublicación el control coherente de espines electrónicos en una proteína fluorescente modificada, MagLOV2, expresada en células humanas y a temperatura ambiente. La técnica, llamada amplificación espín-química, convierte dinámica cuántica fugaz en fluorescencia medible; los propios autores reconocen coherencias de solo 10 a 100 nanosegundos y mediciones todavía limitadas a la propia proteína.'
pubDate: 2026-12-19T13:05:00Z
category: quantum
translationKey: protein-spin-control-cells
image: /images/protein-spin-control-cells.png
imageAlt: 'Ilustración de una célula humana oscura con una proteína fluorescente en su interior, cuyo espín electrónico brilla en cian y emite una señal magenta, sobre fondo negro azulado'
sources:
  - title: 'arXiv — Coherent spin control of an engineered fluorescent protein at room temperature'
    url: 'https://arxiv.org/abs/2612.25583'
  - title: 'The Quantum Insider — Scientists Demonstrate Quantum Spin Control Inside Living Human Cells at Room Temperature'
    url: 'https://thequantuminsider.com/2026/12/18/scientists-demonstrate-quantum-spin-control-inside-living-human-cells-at-room-temperature/'
draft: false
---

Un equipo internacional liderado por la Universidad RMIT (Australia) afirma haber conseguido algo que hasta ahora se resistía: dirigir con pulsos de radiofrecuencia el espín de un electrón dentro de una proteína fabricada por células humanas vivas, a temperatura ambiente. El trabajo está publicado como prepublicación en arXiv (2612.25583), enviada el 15 de diciembre, y lo ha difundido The Quantum Insider el 18. No es un ordenador cuántico ni una cura; es un paso de laboratorio hacia sensores magnéticos que las propias células podrían producir.

## Qué se ha hecho exactamente

El sistema es una proteína fluorescente diseñada en laboratorio llamada **MagLOV2**. En su interior aloja una molécula sensible a la luz, la flavina mononucleótido (FMN). Cuando se ilumina con luz azul, la proteína emite fluorescencia verde. De vez en cuando, además, el cofactor acepta un electrón de un aminoácido cercano —los autores apuntan a una tirosina concreta, la Y483—, y ese trasvase crea un **par radical**: dos grupos moleculares con electrones desapareados. Los espines de esos electrones condicionan la reacción siguiente y, por tanto, si la proteína vuelve a fluorescer o queda temporalmente apagada.

Los investigadores aplicaron pulsos de radiofrecuencia sincronizados para manipular esos espines y observaron **oscilaciones de Rabi**, el patrón característico de un sistema cuántico conducido de forma coherente entre dos estados. Lo vieron primero en muestras purificadas de MagLOV2 y después en células humanas modificadas genéticamente para expresar la proteína. Las oscilaciones cambiaban con la potencia del campo aplicado, señal de control deliberado.

El equipo también usó interferometría de Ramsey, la misma familia de secuencias que hay dentro de un reloj atómico, para medir la interacción entre los dos electrones del par radical. En la proteína purificada aparecieron dos frecuencias de resonancia separadas por unos 30 megahercios; en cuatro células humanas individuales, la separación fue de unos 31 megahercios. Los autores lo atribuyen al **acoplamiento de intercambio** y lo leen como una huella magnética de la estructura interna de la proteína.

## El truco: convertir lo cuántico en química

El obstáculo de fondo son las escalas de tiempo. La dinámica cuántica de los espines dura nanosegundos, mientras que la señal fluorescente de una proteína aislada es demasiado débil para leerla de un disparo. Para sortearlo, el equipo presenta una técnica bautizada como **amplificación espín-química (QSCA)**.

La idea es mapear el estado cuántico de los espines sobre la población de un intermedio químico de vida larga. Algunas rutas devuelven la proteína a su estado fluorescente; otras la dejan apagada durante segundos. Los pulsos de radiofrecuencia inclinan los espines hacia una u otra ruta, y el brillo resultante actúa como marcador. Repitiendo el ciclo millones de veces se acumula una diferencia de fluorescencia medible.

Conviene subrayar qué significa eso: el experimento **no lee un espín individual en tiempo real**. Codifica su historia cuántica en química y promedia muchos ciclos, lejos de la imagen instantánea que sugiere la expresión «control cuántico en células vivas».

## Lo que se midió y lo que no

Aquí está el detalle que separa el resultado real del relato de portada. Con la espectroscopia coherente, los investigadores detectaron interacciones espín-espín **dentro de la propia proteína**, entre los dos electrones del par radical y su entorno inmediato. No detectaron moléculas vecinas ni midieron campos magnéticos externos en la célula.

Ese es el objetivo a largo plazo: colocar un sensor cuántico lo bastante cerca de una molécula para caracterizarla. Los autores calculan que, fusionando MagLOV2 con otra proteína en una orientación favorable, su espín podría quedar a unos dos nanómetros de un electrón desapareado ajeno, donde la interacción magnética sería quizá detectable. De momento es una estimación de diseño, no una medida.

El estudio se apoya en un antecedente: este año se publicó en Nature la detección de resonancia magnética en la proteína MagLOV dentro de células bacterianas vivas. El nuevo trabajo añade el control coherente, la pieza que faltaba para hablar de manipulación deliberada.

## La letra pequeña: nanosegundos

El límite incómodo es la coherencia. En proteína purificada, el equipo midió un tiempo característico de desfase de unos **10 nanosegundos**. Con una técnica de desacoplamiento dinámico —secuencias de pulsos que cancelan parte del ruido lento— lo extendió hasta aproximadamente **100 nanosegundos**.

Para comparar: los sensores de diamante con centros nitrógeno-vacante, ya usados en biología, manejan coherencias de microsegundos o más a temperatura ambiente. Cien nanosegundos permiten manipular un espín y obtener una huella de su entorno cercano, pero limitan la resolución en frecuencia. Los autores señalan que haría falta llegar a los microsegundos para detectar señales de unos pocos núcleos atómicos. Y el entorno de una célula viva es hostil: agua, oxígeno, iones y reacciones químicas constantes.

> Hablamos de un control coherente demostrado en proteínas y células, no de un sensor capaz de medir moléculas ajenas: eso sigue siendo el siguiente hito, no el hallazgo publicado.

Otro matiz: la colaboración incluye a la Universidad de Wollongong, la Universidad de Melbourne, el centro australiano QUBIC y Oxford, con Christopher T.-K. Lew y Erin S. Grant como coautores principales y Jean-Philippe Tetienne como investigador correspondiente. Pero es una **prepublicación sin revisión por pares**, con mediciones en cuatro células y un único tipo de proteína; hará falta replicación independiente antes de extrapolar.

## Por qué importa (sin exagerar)

La promesa de fondo es atractiva: si las células expresan solas el sensor y este se dirige a una proteína concreta mediante ingeniería genética, se evita colocar una punta de diamante junto a la molécula. Eso permitiría estudiar cambios de forma de proteínas o radicales en reacciones biológicas con una resolución espacial que la microscopía óptica no alcanza.

Pero conviene separar dos discusiones. Una es la **sensórica cuántica**, donde el trabajo es un avance legítimo y acotado. Otra es la **biología cuántica** especulativa, sobre si la coherencia cumple un papel funcional en procesos celulares, como la magnetorrecepción de las aves. Manipular espines en proteínas ofrece una herramienta para probar esas hipótesis, no una prueba de que sean ciertas.

## La métrica que hay que vigilar

Si esta línea madura, el número decisivo no será el titular de «células con espines cuánticos», sino el **tiempo de coherencia a temperatura fisiológica** y si se logra extenderlo de forma reproducible hacia los microsegundos. En paralelo, habrá que ver si el ensayo pasa a medir moléculas distintas de la propia proteína y si sobrevive a la revisión por pares. Hasta entonces, es un buen experimento de mecánica cuántica en un medio vivo, no un sensor biológico listo para usar.
