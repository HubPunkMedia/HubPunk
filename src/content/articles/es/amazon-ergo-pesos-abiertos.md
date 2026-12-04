---
title: 'Amazon Ergo: un billón de parámetros gratis para vender chips'
description: 'Amazon publica Ergo, su primer modelo frontera de pesos abiertos: 1,1 billones de parámetros, 400 tokens por segundo y un dólar por millón de tokens de entrada. El truco está en leer la letra pequeña y mirar qué hardware lo hace correr.'
pubDate: 2026-12-04T10:05:00Z
category: ai
translationKey: ergo-open-weights
image: /images/ergo-open-weights.png
imageAlt: 'Ilustración neón de una bóveda abierta que libera una red neuronal luminosa con acentos verde neón, cian y magenta sobre fondo oscuro, junto a un chip de silicio'
sources:
  - title: 'Amazon — Introducing Amazon Ergo (anuncio oficial)'
    url: 'https://www.aboutamazon.com/amazon-ergo'
  - title: 'HackerNoon — Amazon Ergo: Inside the 1.1-Trillion-Parameter Open Model'
    url: 'https://hackernoon.com/amazon-ergo-inside-the-11-trillion-parameter-open-model-and-amazons-foundation-model-bet'
draft: false
---

Amazon anunció el 1 de diciembre en su conferencia re:Invent de Las Vegas Ergo, su primer modelo de inteligencia artificial de pesos abiertos desarrollado internamente: 1,1 billones de parámetros que cualquiera puede descargar, modificar e integrar en productos comerciales sin pagar licencia. La lectura entusiasta es que Amazon acaba de regalar un modelo frontera. La lectura escéptica, que es la que interesa, es que Amazon acaba de encontrar la forma más barata de vender tiempo de cómputo en sus propios chips. Ambas lecturas son ciertas a la vez, y separarlas requiere mirar los números con calma.

## Qué es exactamente Ergo

Ergo es un transformer de mezcla de expertos, la arquitectura que domina la generación actual de modelos grandes. En lugar de activar toda la red para cada palabra que produce, el modelo enruta cada token por una fracción pequeña de sus circuitos: de los 1,1 billones de parámetros totales, solo 55.000 millones trabajan en cada paso. El mecanismo explica la economía del asunto: la capacidad de almacenamiento de conocimiento es enorme, pero el coste de generar cada token es el de un modelo veinte veces menor. Añade una ventana de contexto de un millón de tokens y una salida máxima de 128.000, y tienes un sistema diseñado para tareas largas de programación y agentes que exploran un problema, verifican su trabajo y se detienen al terminar.

Conviene retener dos límites que el anuncio menciona de pasada: Ergo es solo texto, sin imágenes, y está deliberadamente inclinado hacia el código y el trabajo profesional, no hacia el conocimiento general. No es un chatbot para todo; es una herramienta de trabajo con una especialidad declarada.

## Rápido y barato, no el más listo

Las cifras oficiales, medidas por Amazon, sitúan a Ergo por encima de 400 tokens de salida por segundo en Bedrock, su plataforma de modelos, servido sobre el chip Trainium3. Cuesta un dólar por millón de tokens de entrada y tres por millón de salida, con entrada cacheada a tres centavos. En sus pruebas internas de tareas de ingeniería de software, Ergo completa cada tarea en 14,3 minutos por 1,41 dólares de media: un 50% más rápido y un 10% más barato que Kimi K3.1 Pro, el modelo abierto chino con el que compite de tú a tú.

Donde el titular se desinfla es en la inteligencia bruta. En DeepSWE, una prueba pública de resolución de issues de software, Ergo saca 74,2 frente a 77,9 de Kimi. En Terminal-Bench 4.0, 46,2 frente a 63,3: diecisiete puntos de diferencia. Y frente a los mejores modelos cerrados de Anthropic y OpenAI, la propia tabla de Amazon muestra a Ergo claramente por detrás en su benchmark interno, 65,4 frente a 85,3 y 80,8. Un recuento de The New Stack, recogido por HackerNoon, concluye que Kimi gana a Ergo en 8 de los 12 benchmarks publicados. Además, la mayoría de las cifras del anuncio son ejecuciones propias de Amazon, no réplicas independientes: el asterisco de la tabla distingue unas de otras, y conviene leerlo.

La promesa real no es «el mejor modelo», sino «suficientemente bueno, el más rápido y el más barato por tarea». Para muchos trabajos de programación rutinaria, esa combinación gana aunque el modelo pierda en inteligencia pura.

## Pesos abiertos no es código abierto

La licencia de Ergo es gratuita y permite ejecutar, ajustar, modificar y redistribuir el modelo, incluso comercialmente, siempre que se respete su política de uso aceptable. Pero «pesos abiertos» significa solo eso: los pesos. Ni los datos de entrenamiento ni el código del pipeline se publican; no es un modelo open source en el sentido estricto, y VentureBeat lo subrayó el día del lanzamiento. HackerNoon, citando a The Decoder, añade una cláusula relevante para el ecosistema: los revendedores que facturen más de 20 millones de dólares ofreciendo Ergo como servicio necesitan un acuerdo aparte con Amazon. La generosidad tiene un techo comercial.

Tampoco es un modelo que vayas a correr en tu portátil. La versión nativa en precisión MXFP4 pesa 626 GB de descarga; las versiones de mayor precisión superan el terabyte. Autoalojar Ergo exige un hardware serio, y ahí Amazon juega con ventaja: el modo Turbo, que alcanza 2.200 tokens por segundo, requiere el Trainium3SR, un chip de decodificación con memoria SRAM que solo existe en AWS. Está en vista previa limitada y su precio aún no se ha anunciado. Los pesos son portátiles; la velocidad máxima, no.

## La jugada real se llama Trainium

El detalle más revelador del lanzamiento no estuvo en el modelo sino en el hilo de Jeff Bezos en X, que dedicó tres de sus cuatro mensajes a los chips:

> «La gente infravalora un poco nuestro negocio de silicio. Creo que se van a sorprender.»

Ergo se preentrenó en clústeres de GPU convencionales y se postentrenó en una mezcla de aceleradores que incluye Trainium, según el propio anuncio. Amazon cuenta que construyó la infraestructura de entrenamiento desde cero en once meses, con un 96% de aprovechamiento efectivo y un sistema determinista bit a bit. Y el vicepresidente de chips Ron Diamant explicó a TechCrunch el método: obligar a los equipos de modelo y de silicio a trabajar juntos semanalmente, descubrir que las formas del modelo no eran ideales para el hardware, y diseñar Ergo alrededor de ese hallazgo.

Es la estrategia de siempre de Amazon, la misma de Aurora o ElastiCache: abaratar la capa superior para que el cliente gaste más en la inferior. Un modelo casi frontera, gratis y optimizado para tus chips, es el mejor argumento de venta que Trainium puede tener. El modelo es el señuelo; el producto es el cómputo.

## Qué métrica vigilar

Tres números dirán si la jugada funciona. Primero, la velocidad real fuera del día de lanzamiento: usuarios de Hacker News ya midieron 258 tokens por segundo en OpenRouter frente a los 400 prometidos. Segundo, el precio del modo Turbo cuando salga de la vista previa: de él depende que la ventaja de velocidad sea comprable o solo demostrable. Y tercero, la evolución de los benchmarks independientes, que hoy no confirman el liderazgo que sugiere el marketing. Ergo no amenaza a la frontera de la inteligencia; amenaza al margen de quienes venden tokens justo por debajo de ella. Esa es una guerra que Amazon sabe pelear.