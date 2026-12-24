---
title: 'Vodafone prueba en Atenas antenas pasivas que cambian de forma para mover cobertura 4G y 5G sin subir a la torre'
description: 'Vodafone anuncia un piloto de cuatro meses en Atenas con tres antenas pasivas capaces de girar y deformar su haz mediante dipolos internos de 5 a 10 cm. La operadora mide un 5 % a un 10 % más de velocidad media en «algunas configuraciones», pero los cambios los ordenaron ingenieros por control remoto y no hay medición independiente.'
pubDate: 2026-12-24T13:05:00Z
category: networks
translationKey: vodafone-athens-adaptive-antenna
image: /images/vodafone-athens-adaptive-antenna.png
imageAlt: 'Ilustración neón sobre fondo oscuro de una antena de telefonía con haces de cobertura en cian y magenta que se deforman y desplazan sobre una avenida'
sources:
  - title: 'Vodafone — Vodafone trials antennas that can autonomously and instantly reshape mobile coverage'
    url: 'https://www.vodafone.com/news/newsroom/technology/vodafone-trials-antennas-athens'
  - title: 'Mobile Europe — Vodafone trials smart antenna technology to boost 4G and 5G coverage'
    url: 'https://www.mobileeurope.co.uk/vodafone-ai-antenna-technology/'
draft: false
---

Vodafone anunció el lunes 21 de diciembre que ha completado en Atenas una prueba de cuatro meses con tres antenas que, a distancia, pueden girar su cobertura y cambiar la forma del haz para concentrar la señal 4G y 5G donde hay más gente. La operadora la presenta como «la primera de la industria» con antenas pasivas de nueva generación y cifra la mejora en un 5 % a un 10 % de velocidad media en «algunas configuraciones» probadas. La demostración es interesante, pero conviene separar tres cosas que el comunicado deja cerca: lo que se movió físicamente, lo que decidió un algoritmo y lo que decidieron los ingenieros.

## Una avenida, tres antenas y cuatro meses

El ensayo se hizo en un único emplazamiento de la avenida Vasilissis Sofias, una vía de tres kilómetros junto al Parlamento griego. Las tres antenas reformaron su cobertura automáticamente «a partir de comandos remotos de ingenieros de Vodafone», que usaron datos anonimizados y agregados de uso. El objetivo declarado es ajustar la cobertura de una o varias torres «al instante y con precisión» cuando cambia la demanda: una hora punta, el encendido de luces de Navidad o un mercado estacional.

El comunicado lo compara con lo que ocurre hoy: mover una antena exige permisos, acuerdos con el dueño del emplazamiento, cortes de calle y buen tiempo para que suban los técnicos, lo que puede llevar semanas o meses. El ajuste remoto no elimina la planificación física de la red, pero convierte una obra en segundos o minutos.

## Qué se mueve dentro de la antena

La novedad está en el interior. Frente a la antena activa de un sistema masivo MIMO, que integra electrónica de radio y procesa haces de forma digital, Vodafone habla de antenas pasivas: el haz se reconfigura en el propio elemento radiante. En la prueba de Atenas, la empresa sustituyó el brazo robótico de su piloto anterior por pequeños «dipolos» conectados, de entre 5 y 10 centímetros, alojados dentro de la antena. Con ellos puede no solo «rotar» la zona de cobertura, sino cambiar también su «forma».

La inclinación eléctrica remota existe desde hace años: un actuador ajusta el ángulo del haz desde un centro de operaciones. Lo que aquí se presenta es un paso más: modificar la geometría del haz sin mover la unidad completa ni desplegar electrónica activa nueva en el mástil. Si funciona a escala, el atractivo es económico: se reutilizan antenas pasivas ya instaladas, a menudo en bandas bajas, donde importa la cobertura amplia más que la capacidad bruta. Vodafone lo dice sin rodeos: la prueba operó en «bandas bajas de espectro diseñadas para cubrir áreas más amplias». No es, por tanto, un sustituto de las antenas activas de 3,5 GHz, sino otra palanca para la cobertura y el equilibrio de carga. Tampoco hay forma de verificar la etiqueta de «primicia» con los datos publicados: es una afirmación de la operadora, no un resultado de laboratorio independiente.

## «Physical AI»: lo que hizo la máquina y lo que hicieron los ingenieros

Francisco «Paco» Martin Pignatelli, director de ingeniería de acceso móvil de Vodafone, lo resume así:

> «Los resultados positivos de esta nueva tecnología respaldan la transformación de red de Vodafone. Estamos creando una red que anticipa, se adapta y lleva inteligencia y automatización a la vida cotidiana de nuestros clientes, estén en una calle concurrida de Atenas o en casa en un pueblo remoto del Reino Unido.»

El titular dice «de forma autónoma», pero el detalle es más matizado: los cambios se ordenaron remotamente desde fuera y el software de orquestación con IA —alojado en la red troncal— «podría automatizar todo el proceso en el futuro». La capacidad de la antena quedó demostrada; el bucle cerrado de IA se anuncia como siguiente paso. Vodafone añade que exige «supervisión humana de cada cambio de red».

En julio, Vodafone presentó en Tirana (Albania) a RoboRAN, un brazo robótico de HUMAX Networks que giraba o inclinaba la antena: moverla llevaba entre 20 y 30 minutos, un ritmo pensado para ahorrar energía. Atenas es el siguiente eslabón: quitar el brazo móvil y sustituirlo por elementos internos que cambian el haz. «Physical AI» es una etiqueta comercial, no una física nueva.

## El 5–10 % y lo que no se midió

El dato más citado es la mejora de «entre el 5 % y el 10 % del rendimiento medio» en el emplazamiento. Hay que leer las condiciones: una sola torre, tres antenas, bandas bajas y «algunas configuraciones» de las probadas. No se publica cuántas configuraciones se evaluaron, cuál era la referencia —una antena fija, un ajuste manual, otra combinación— ni el método de medida. La cifra es de Vodafone y sale de datos agregados de clientes, no de una prueba independiente.

Falta lo que suele decidir si una optimización es buena o mala: rendimiento en el borde de la celda, intentos fallidos, caídas de llamada, latencia, consumo energético por bit, estabilidad e interferencia cuando varias celdas vecinas mueven sus haces a la vez. Y falta lo económico: coste del retrofit, plazo de implantación, disponibilidad comercial y comportamiento en bandas medias y altas. Un 5–10 % de media en una avenida transitada es prometedor; una media esconde justo a los usuarios peor servidos, que motivan la optimización.

## Qué conviene vigilar

- Mediciones de terceros en varios emplazamientos: velocidad en el borde de la celda, tasa de caídas e intentos fallidos, latencia, no solo la media del sitio.
- Si el sistema pasa de comandos remotos de ingenieros a bucle cerrado, con qué frecuencia reconfigura y cuántas decisiones revierte el operador.
- Coste por sitio, viabilidad como retrofit de antenas pasivas existentes y comportamiento en bandas medias y altas.
- Interferencia y coordinación entre celdas vecinas cuando varias cambian de forma a la vez.
- Si se publican cifras de despliegue comercial y si otros operadores replican la prueba con proveedores distintos.

El ensayo demuestra que una antena pasiva puede cambiar de forma por control remoto y ganar algunos puntos de velocidad. No demuestra que la ganancia se mantenga en una red real, con cientos de celdas decidiendo a la vez, sin más coste ni energía. La métrica honesta no es la demostración de diciembre, sino cuántas semanas después del despliegue un usuario en el borde de la celda sigue con menos cortes y más velocidad en hora punta. Hasta que eso se mida fuera de un solo emplazamiento, «physical AI» es una promesa razonable, no un resultado verificable.
