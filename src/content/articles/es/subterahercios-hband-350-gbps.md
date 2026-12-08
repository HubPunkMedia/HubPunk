---
title: '350 Gbps en banda H: el récord sub-terahercio de Etisalat y las cifras que faltan'
description: 'Etisalat UAE y sus socios transmitieron 350 Gbps por el aire a 285 GHz en GITEX. El hito de ingeniería es real, pero el comunicado omite distancia, ancho de banda y disponibilidad: sin esos datos, la comparación con la fibra es un eslogan.'
pubDate: 2026-12-08T07:10:00Z
category: networks
translationKey: subthz-hband-350g
image: /images/subthz-hband-350g.png
imageAlt: 'Ilustración de un enlace inalámbrico sub-terahercio: dos haces cian y magenta paralelos cruzan una ciudad nocturna oscura y conectan dos torres, con corrientes de datos brillantes entre ellas'
sources:
  - title: 'etisalat — Etisalat UAE reaches a new milestone with 350 Gbps sub-terahertz beyond-6G demonstration'
    url: 'https://www.prnewswire.com/news-releases/etisalat-uae-reaches-a-new-milestone-with-350-gbps-sub-terahertz-beyond-6g-demonstration-doubling-last-years-achievement-with-khalifa-university-nyu-abu-dhabi-keysight-technologies-and-virginia-diodes-302959008.html'
  - title: 'OFCA (Hong Kong) — WRC-19 decisions on frequency bands above 275 GHz (SSAC paper annex)'
    url: 'https://www.ofca.gov.hk/filemanager/ofca/en/content_751/SSAC_Paper_2_2020_Annex1.pdf'
draft: false
---

El 7 de diciembre, en la feria GITEX GLOBAL de Dubái, Etisalat UAE presentó una demostración de un enlace inalámbrico sub-terahercio que transportó 350 Gbps por el aire. Lo hizo con la Universidad Khalifa, la NYU Abu Dhabi, Keysight y Virginia Diodes, sobre una portadora de 285 GHz en la llamada banda H y con dos flujos independientes emitidos a la vez en dos polarizaciones. La cifra duplica los 145 Gbps que el mismo grupo alcanzó en 2025 sobre un único enlace. Es un resultado de ingeniería serio. También es un eslabón de laboratorio montado para una feria, no una red, y el comunicado omite tres datos clave: distancia, ancho de banda y disponibilidad.

## Qué se demostró, y qué no

La banda H ocupa aproximadamente de 220 a 325 GHz; la portadora de la demostración, 285 GHz, cae dentro del tramo de 275 a 296 GHz que la Conferencia Mundial de Radiocomunicaciones de 2019 identificó para servicios móvil terrestre y fijo, un territorio donde los componentes son caros, escasos y, a menudo, de laboratorio.

El avance concreto frente al año pasado es la doble polarización. Dos flujos de datos comparten la misma frecuencia y se separan por polarización ortogonal, de modo que el enlace transporta el doble sin pedir el doble de espectro. Para lograrlo hace falta un transductor de modos ortogonales —en este caso, de MicroHarmonics, según el comunicado— y una cadena de conversión y filtrado que preserve cada polarización hasta 285 GHz. La cifra equivale a un enlace Ethernet de 350 gigabit; la comparación acaba ahí. El comunicado no indica distancia, ancho de banda por flujo, modulación, tasa de error ni potencia. Sin esos números, 350 Gbps es un titular, no una especificación.

## La física que encarece cada bit

A frecuencias tan altas, la propagación deja de ser un detalle. La pérdida de espacio libre crece con el cuadrado de la frecuencia: a igual distancia y antenas isótropas, 285 GHz acumula unos 38 dB más de atenuación que 3,5 GHz. Parte se recupera con antenas muy directivas, que exigen apuntamiento fino y línea de visión despejada: un edificio, un árbol o una ventana mojada cortan el haz.

A ello se suma la atmósfera. En esta región del espectro el vapor de agua y el oxígeno tienen líneas de absorción, y la lluvia atenúa de forma severa. Los enlaces sub-terahercios son, por diseño, trayectos cortos, fijos y cuidadosamente alineados. La electrónica también pesa: los amplificadores de potencia entregan poco, los filtros y conversores introducen pérdidas, y el ruido de fase se vuelve crítico. La recompensa es el ancho de banda: hay decenas o centenas de gigahercios contiguos disponibles, algo impensable en las bandas bajas.

Ahí está la clave que el titular esconde: la capacidad de un canal sigue la fórmula de Shannon, que crece con el ancho de banda y el logaritmo de la relación señal-ruido. Un enlace de 350 Gbps puede lograrse con 20 GHz y eficiencia moderada, o con 10 GHz y una constelación de orden alto que exige una señal muy limpia. Sin publicar el ancho de banda, no se puede saber cuál se demostró ni cuánto margen queda.

## Dónde tiene sentido, y dónde no

La aplicación realista no es sustituir la fibra, sino cubrir los huecos donde tenderla es caro o imposible. Los casos que cita el anuncio —backhaul y fronthaul, campus, recintos densos, realidad extendida— son enlaces punto a punto, de corta distancia y alta capacidad:

- **Backhaul fijo:** cruzar un río o un casco histórico sin obra civil justifica un enlace de alta capacidad.
- **Campus y centros de datos:** conectar edificios próximos, como respaldo del cable.
- **Eventos y recintos:** capacidad desplegable durante unas semanas, sin excavar.
- **Sensado integrado (ISAC):** usar el mismo enlace para comunicar y detectar movimiento, aún inmaduro.

La fibra, en cambio, es simétrica, inmune a la lluvia, pasiva en el tramo desplegado, dura décadas y no necesita línea de visión ni coordinación de apuntamiento. Decir que un enlace de 350 Gbps «iguala a la fibra» describe una velocidad punta en condiciones favorables, no una alternativa operativa. Un enlace inalámbrico que se cae con un aguacero no compite con un cable enterrado; lo complementa donde el cable no llega.

## El ruido del 6G

Conviene separar el logro técnico de la etiqueta comercial. No existe un estándar 6G cerrado: el marco de la UIT para IMT-2030 sigue en elaboración, los trabajos de normalización avanzan y la próxima conferencia mundial de radiocomunicaciones, en 2027, todavía debatirá espectro. «Más allá de 6G» es una denominación de investigación, no una especificación que un operador pueda comprar. Las demostraciones en ferias suelen medir el mejor caso: un enlace preparado, sin usuarios.

Dicho esto, el trabajo tiene sustancia. En octubre, Etisalat UAE, la Universidad Khalifa y la NYU Abu Dhabi publicaron en el IEEE Open Journal of the Communications Society un marco que combina ondas centimétricas para la cobertura con el sub-terahercio como capa de capacidad. Es coherente: cobertura donde la propagación es amable y capacidad extrema en trayectos cortos. El problema no es la física, sino la cadena de valor: chipsets asequibles, límites de emisiones no deseadas, consumo y coste por gigabit.

> «El año pasado fijamos la referencia de la región en 145 Gbps. Hoy hemos alcanzado un nuevo hito, más que duplicándola, con 350 Gbps al ejecutar dos flujos de datos juntos en un enlace de doble polarización», dijo Marwan Bin Shakar, director de tecnología de Etisalat UAE.

La frase describe bien el paso de sistema que se ha dado. Lo que no dice es a qué precio, a qué distancia y con qué fiabilidad.

## La métrica que hay que vigilar

El indicador útil no es el pico de Gbps, sino el producto de velocidad por distancia y la disponibilidad asociada. Un enlace de 350 Gbps a diez metros y otro de 350 Gbps a un kilómetro son logros de dificultad muy distinta, y solo el segundo empieza a parecerse a infraestructura. Habrá que mirar, además, el ancho de banda ocupado y la eficiencia espectral en bits por segundo y hercio, la tasa de error con corrección aplicada, la atenuación por lluvia que el sistema tolera y los julios por bit.

También importa cómo se publica: si pasa revisión por pares, si otro laboratorio lo reproduce y si llega a las evaluaciones de 3GPP o la UIT. Hasta entonces, la pregunta honesta no es «¿cuándo tendremos 6G a 350 Gbps?», sino «¿a qué distancia, con qué disponibilidad y a qué coste por gigabit?». El récord es real; la red, todavía no.