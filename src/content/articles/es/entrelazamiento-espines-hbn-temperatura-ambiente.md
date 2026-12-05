---
title: 'Purdue entrelaza dos espines a temperatura ambiente: un hito real, un resultado acotado'
description: 'Un equipo de Purdue publicó en Nature Materials el entrelazamiento a temperatura ambiente de un espín electrónico y un espín nuclear de carbono-13 en nitruro de boro hexagonal, con una coherencia de 38 microsegundos y una fidelidad de estado de Bell de hasta 0,89. El hallazgo importa para la sensórica, no para un ordenador cuántico a temperatura ambiente.'
pubDate: 2026-12-05T19:01:24Z
category: quantum
translationKey: hbn-spin-entanglement
image: /images/hbn-spin-entanglement.png
imageAlt: 'Ilustración de un espín electrónico y un espín nuclear de carbono-13 entrelazados dentro de unas pocas capas atómicas de nitruro de boro hexagonal, con hilos de luz cian y magenta uniendo dos nodos brillantes sobre una superficie oscura'
sources:
  - title: 'Nature Materials — Room-temperature quantum entanglement in a van der Waals material'
    url: 'https://www.nature.com/articles/s41563-026-02805-1'
  - title: 'Purdue University Newsroom — Room-temperature ‘spooky action’ may lead to more efficient quantum sensors'
    url: 'https://www.purdue.edu/newsroom/2026/Q4/room-temperature-spooky-action-may-lead-to-more-efficient-quantum-sensors'
draft: false
---

El 4 de diciembre, la Universidad de Purdue anunció que el equipo de Tongcang Li había entrelazado un espín electrónico con un espín nuclear de carbono-13 dentro de nitruro de boro hexagonal, un material de unos pocos átomos de grosor, a temperatura ambiente. El trabajo se publicó en Nature Materials. El titular se escribe solo: el entrelazamiento cuántico, eso que Einstein llamó «acción fantasmal a distancia», suele exigir criostatos de dilución y temperaturas a un suspiro del cero absoluto. Aquí ocurrió sobre una mesa. El resultado es real y técnicamente interesante, pero más estrecho de lo que sugiere la cobertura: dos espines, un material, una coherencia de decenas de microsegundos y una aplicación en sensórica, no en computación.

## Qué se demostró exactamente

El experimento parte de un defecto en nitruro de boro hexagonal (hBN), un cristal laminar de la familia de los materiales de van der Waals. El equipo creó defectos de espín implantando iones de carbono-13 y recociendo la muestra; después fabricó guías de onda de microondas en el Birck Nanotechnology Center y localizó defectos individuales por vía óptica. El cúbit útil es el espín del electrón; el núcleo de carbono-13 es un segundo espín fuertemente acoplado. Con pulsos de láser, microondas y radiofrecuencia controlaron ambos y reconstruyeron el estado de dos cúbits mediante tomografía cuántica.

Las cifras que sostienen la afirmación:

- Un espín electrónico acoplado a un espín nuclear de carbono-13 en hBN.
- Coherencia extendida de unos 148 nanosegundos a 38 microsegundos con desacoplamiento dinámico, cerca de dos órdenes de magnitud.
- Estados de Bell máximamente entrelazados, con fidelidad de hasta 0,89 en la prepublicación, verificados por tomografía.
- El espín nuclear como memoria cuántica para detectar campos magnéticos alternos por espectroscopia de correlación.

## Por qué la temperatura ambiente cambia la ecuación

La mayoría de los experimentos de entrelazamiento en estado sólido viven en un refrigerador de dilución, a milikelvin. La razón es la decoherencia: el ruido térmico borra la fase cuántica en nanosegundos. Mantener un sistema a 300 kelvin y conservar coherencia exige espines débilmente acoplados al entorno y una protección activa. Eso hace el desacoplamiento dinámico: una secuencia de pulsos que invierte la evolución del espín para que las perturbaciones lentas se cancelen. Según los autores, 38 microsegundos es la coherencia más larga medida a temperatura ambiente para un espín electrónico en hBN.

El matiz importante es que «temperatura ambiente» describe una ventaja de ingeniería, no un rendimiento superior. Elimina el criostato y acerca la tecnología a un chip, pero no la vuelve mejor que un cúbit criogénico. Un espín con 38 microsegundos de coherencia sigue siendo mucho más corto que lo que alcanzan plataformas criogénicas bien aisladas, donde se habla de milisegundos. La comparación honesta es qué puede ofrecer cada una por unidad de coste y complejidad.

## De la pareja entrelazada al sensor magnético

La aplicación que los autores destacan no es un ordenador, sino un sensor. Un espín electrónico es un magnetómetro minúsculo: interactúa con el entorno y se lee ópticamente, pero pierde la información deprisa. Un espín nuclear almacena información cuántica mucho más tiempo, aunque cueste más controlarlo y leerlo. La propuesta reparte el trabajo: el electrón detecta la señal magnética débil, la información se transfiere al núcleo para guardarla y se recupera después. El entrelazamiento convierte ambos espines en un sistema único, no en dos imanes independientes.

Con el núcleo como memoria, el equipo midió señales magnéticas alternas durante más tiempo y con mejor resolución en frecuencia mediante espectroscopia de correlación. La promesa es la imagen magnética a escala nanométrica: al ser el hBN unas pocas capas atómicas, el cúbit puede colocarse muy cerca de la muestra. Ahí está el interés real para la ciencia de materiales y la metrología. Conviene separar dos cosas que el comunicado mezcla: la mejora de sensibilidad proviene sobre todo de usar el núcleo como memoria y de la espectroscopia de correlación; el entrelazamiento añade un recurso, pero no es por sí solo lo que hace más preciso el sensor.

## La letra pequeña del titular

> «No solo logramos entrelazamiento a temperatura ambiente entre un espín electrónico y un espín nuclear en un material ultradelgado, sino que extendimos la coherencia del espín electrónico de unos 148 nanosegundos a 38 microsegundos, aproximadamente dos órdenes de magnitud, usando desacoplamiento dinámico», explicó Li.

Esa frase es correcta y, a la vez, invita a leerla con cuidado. Varios límites no salen en el titular:

- Es un sistema de dos cúbits: no hay registro escalable, ni puertas lógicas encadenadas, ni corrección de errores.
- La fidelidad de 0,89 es respetable para una tecnología incipiente, pero queda lejos del 0,99 que suelen exigir los protocolos de red cuántica y de corrección de errores.
- «La coherencia más larga en hBN» se acota a un material y una técnica; hacen falta replicación independiente y protocolos comparables.
- Fabricar defectos individuales y colocarlos donde interesa sigue siendo trabajo artesanal; escalar a matrices ordenadas de emisores es un problema abierto.
- La prepublicación apareció en septiembre de 2025: la noticia de diciembre es la publicación revisada por pares, no un experimento nuevo.

Nada de esto desmerece el trabajo. Lo sitúa: un avance sólido en una plataforma emergente, presentado con un entusiasmo que conviene rebajar un grado.

## La métrica que hay que vigilar

El indicador que decidirá si esto es una anécdota o un camino no es el titular, sino cuatro números. Primero, la fidelidad del estado de Bell y si se mantiene alta en muchos dispositivos, no solo en el mejor. Segundo, la coherencia en función de la temperatura: si se prolonga hacia el milisegundo sin criogenia, el argumento del «ambiente» se vuelve serio. Tercero, la sensibilidad magnética real, en nanoteslas por raíz de hercio, y la resolución en frecuencia medida de forma independiente. Cuarto, el rendimiento de fabricación: cuántos defectos direccionables y entrelazados se obtienen por muestra y con qué reproducibilidad.

Si esas cifras se acercan a las de las plataformas consolidadas y la fabricación se vuelve determinista, el hBN dejará de ser una curiosidad. Mientras tanto, la lectura correcta es la que ofrece Nature Materials: un par de espines entrelazados a temperatura ambiente, útil para la sensórica y para soñar con redes cuánticas. No es un atajo hacia el ordenador cuántico de sobremesa.
