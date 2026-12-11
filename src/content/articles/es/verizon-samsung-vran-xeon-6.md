---
title: 'Verizon estrena la vRAN de un solo servidor con Intel Xeon 6: qué cambia y qué queda por demostrar'
description: 'Verizon ha puesto en servicio comercial estaciones de radio virtualizadas de Samsung sobre procesadores Intel Xeon 6 (Granite Rapids-D). La promesa es meter toda la radio de una celda en un único servidor, con 2,5 veces más capacidad y hasta 1,75 veces mejor eficiencia por vatio. El despliegue es real, pero pequeño y con cifras de proveedor.'
pubDate: 2026-12-11T19:00:00Z
category: networks
translationKey: verizon-samsung-xeon6-vran
image: /images/verizon-samsung-xeon6-vran.png
imageAlt: 'Ilustración de una torre de telefonía cian sobre fondo oscuro con un servidor magenta del que salen haces de datos hacia antenas Massive MIMO, simbolizando una radio virtualizada en un solo equipo'
sources:
  - title: 'Light Reading — Verizon debuts Intel''s Granite Rapids for 5G with Samsung'
    url: 'https://www.lightreading.com/semiconductors/verizon-debuts-intel-s-granite-rapids-for-5g-with-samsung'
  - title: 'Fierce Network — Verizon and Samsung light up next-generation vRAN'
    url: 'https://www.fierce-network.com/wireless/verizon-and-samsung-light-next-generation-vran'
draft: false
---

Verizon ha empezado a operar en su red móvil comercial estaciones de radio virtualizadas (vRAN) de Samsung sobre procesadores Intel Xeon 6, la familia que la compañía denomina Granite Rapids-D. El anuncio, fechado el 10 de diciembre, sitúa a la operadora estadounidense por delante de sus rivales nacionales en el uso de esta plataforma, según han publicado Light Reading y Fierce Network. Pero el dato que de verdad importa no es un récord de cobertura ni un recuento de antenas: es que, por primera vez en esta red, toda la carga de radio de una celda cabe en un solo servidor. El titular es grande; la letra pequeña, también.

## Qué se ha puesto exactamente en marcha

Verizon confirma que ha desplegado Granite Rapids-D en macroestaciones y en centros de agregación C-RAN que concentran varias radios Massive MIMO y escenarios de alta capacidad. La operadora habla de una fase temprana y de planes de expansión rápida, pero no ha dicho cuántas estaciones han entrado en servicio comercial. Sin cifras, la escala del anuncio no se puede contrastar.

La pila tecnológica es concreta. El software de vRAN lo aporta Samsung; el procesador, Intel; los servidores, HPE ProLiant Gen 12; y la capa de nube, Wind River. La vRAN, en esencia, ejecuta en software sobre servidores de propósito general funciones de banda base que antes vivían en hardware dedicado (ASIC). Samsung ya cubre casi la mitad de la red inalámbrica de Verizon; el resto es, en su mayoría, RAN de propósito específico de Ericsson. Es decir, la virtualización total de la red aún está a medio camino.

## De dos servidores a uno: el mecanismo

El cambio que se anuncia no es cosmético. La generación anterior, Sapphire Rapids, obligaba a montar dos servidores en cada emplazamiento para cubrir todo el espectro y las cargas de radio. Ese doble servidor ha frenado a muchos operadores: más equipo, más consumo y más coste de operación.

Samsung sostiene que Granite Rapids-D soporta en un único servidor las celdas FDD y las de TDD con Massive MIMO, en concreto sobre nueve radios. De ahí salen sus dos cifras estrella: 2,5 veces más capacidad de celda y alrededor de 1,75 veces más rendimiento por vatio. Si se cumple, el ahorro no viene solo del hierro que se deja de comprar, sino del espacio que queda libre en ese servidor para otras tareas: un enrutador de celda virtualizado, por ejemplo, o inferencia ligera de inteligencia artificial sin añadir máquinas.

Conviene tratar esas cifras con cautela: proceden del fabricante y de pruebas, no de un banco independiente que haya medido la red bajo la carga real. Un 2,5× de capacidad y un 1,75× por vatio son plausibles, pero describen el chip, no el emplazamiento completo con su refrigeración y su consumo de fondo.

## El arranque es pequeño y selectivo

Verizon ha precisado que usará los nuevos procesadores para construir emplazamientos nuevos y que, a corto plazo, no tiene intención de sustituir los Sapphire Rapids ya instalados en sus estaciones de Samsung. Eso encaja con un uso quirúrgico: densificar allí donde hace falta más capacidad, no renovar la red de punta a punta.

La escala ayuda a entender el punto de partida. La operadora dijo en junio que tenía unos 60.000 emplazamientos vRAN en servicio, frente a los 22.900 de principios de 2025, cuando el 40% de su red corría sobre esa plataforma. El nuevo hardware se suma a esa base, pero de momento es una capa fina. Verizon también está validando el mismo soporte de Granite Rapids-D con Ericsson; hasta que ese trabajo madure, la mitad de su red seguirá atada a otro proveedor y a otro calendario.

## Tres caminos y una disputa abierta

El movimiento de Verizon es, sobre todo, una apuesta por una de las tres rutas que hoy compiten por la RAN del futuro:

- **CPU de propósito general**: Verizon y, con más cautela, AT&T, que ya tiene Sapphire Rapids activos en 21 emplazamientos con Ericsson.
- **GPU**: T-Mobile, que con Nokia y Nvidia hizo su primera llamada AI-RAN en octubre.
- **RAN de propósito específico**: el hardware cerrado que aún domina las redes desplegadas.

Cada ruta defiende su economía. Nvidia empuja la GPU como plataforma para todo; Samsung, en cambio, describe la CPU como el vehículo de diario y la GPU como el deportivo que se saca cuando hace falta potencia. Para Verizon, la CPU tiene una ventaja tangible: un solo servidor reduce el coste total de propiedad y simplifica la operación. Como resume el analista Gabriel Brown, de Omdia:

> «Si puedes hacerlo todo en un servidor, es operativamente más sencillo y debería acabar siendo más barato».

## El 6G como promesa y el coste energético

La operadora presenta Granite Rapids como la base sobre la que crecer hacia 6G. Su director de tecnología, Yago Tenorio, dijo que habrá potencia de sobra para alimentar los primeros años de esa generación. Es una compra de futuro razonable, pero no una garantía: los estándares de 6G no están cerrados y sus cargas siguen siendo una incógnita.

El terreno donde esta apuesta se juega de verdad es la energía. La RAN es una de las partidas de gasto operativo más pesadas de cualquier operador, y cada vatio cuenta. La promesa de 1,75× por vatio es atractiva, pero se mide a nivel de chip; trasladarla a la factura eléctrica del emplazamiento exige sumar refrigeración, fuentes de alimentación y el consumo en reposo de la infraestructura. Ahí es donde las cifras de proveedor suelen diluirse.

## La métrica que hay que vigilar

No será decisivo el comunicado, sino la energía por bit. Tres números dirán si esto es un cambio estructural o un anuncio bien empaquetado. Primero, los vatios por gigabit por segundo medidos en el propio emplazamiento a lo largo de la curva diaria de tráfico, no en banco de pruebas. Segundo, la capacidad sostenida real cuando la celda sirve tráfico de miles de usuarios y no una prueba sintética. Y tercero, cuántos emplazamientos comerciales se revelan en los próximos trimestres y si Ericsson valida su software a tiempo.

Si un solo servidor reduce a la mitad la huella del equipo y baja el consumo por bit, la vRAN habrá dado un salto genuino. Si las cifras del proveedor no sobreviven a la carga de campo, habremos visto otra demostración de laboratorio con mucha luz y poca factura. La red se mide por la energía que gasta y lo que cuesta operarla, no por la potencia que promete el chip.
