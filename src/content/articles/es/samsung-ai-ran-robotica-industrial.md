---
title: 'Samsung lleva su AI RAN a un astillero y una petroquímica: el 5G privado ya mueve robots'
description: 'Samsung desplegó el 9 de diciembre su red NIS con KT y SK Telecom en HD Hyundai Samho y SK Incheon Petrochem. Los robots funcionan, pero el anuncio mezcla 5G privado, cómputo en el borde y AI RAN sin publicar métricas independientes.'
pubDate: 2026-12-11T07:01:53Z
category: networks
translationKey: samsung-ai-ran-industrial
image: /images/samsung-ai-ran-industrial.png
imageAlt: 'Ilustración de un robot cuadrúpedo soldando en un astillero oscuro, conectado por haces de luz cian y magenta a una torre 5G y a un servidor de borde brillante'
sources:
  - title: 'Samsung Newsroom — Samsung Advances AI RAN in Korea on the Road to 6G'
    url: 'https://news.samsung.com/global/samsung-advances-ai-ran-in-korea-on-the-road-to-6g'
  - title: 'Computer Weekly — Samsung advances AI RAN on the road to 6G'
    url: 'https://www.computerweekly.com/news/366655629/Samsung-advances-AI-RAN-on-the-road-to-6G'
draft: false
---

El 9 de diciembre de 2026, Samsung Electronics presentó el estado de sus proyectos de AI RAN con KT y SK Telecom. La nota no habla de laboratorios: habla de un astillero y una planta petroquímica, de redes 5G privadas y de robots cuadrúpedos que sueldan o patrullan conectados a un servidor en el borde. Es un hito real, pero conviene separar tres cosas que el sector mezcla a propósito: 5G privado, computación en el borde e inteligencia artificial dentro de la propia red de acceso. Solo la última merece, en rigor, el nombre de AI RAN.

## Qué se desplegó, dónde y con quién

Samsung, proveedor global único de ambos proyectos Hyper AI Network, ha instalado su Network in a Server (NIS) y radios Massive MIMO en dos emplazamientos industriales de Corea del Sur. En el astillero de HD Hyundai Samho, en Yeongam, la red da conectividad a robots cuadrúpedos de soldadura que trabajan en espacios confinados, como el doble fondo de un buque. En SK Incheon Petrochem, un robot cuadrúpedo patrulla zonas de alto riesgo y transmite vídeo en alta definición para detectar fuegos o fallos de seguridad. Los operadores son KT y SK Telecom, dentro del programa Hyper AI Network del Ministerio de Ciencia y TIC (MSIT) y su agenda «AI Highway». En noviembre se completó la integración extremo a extremo entre la red y los robots; la exhibición pública de la tecnología se produce estos días en 6G Vision Fest 2026, en Incheon, del 8 al 11 de diciembre.

## Qué es NIS y qué no es

NIS no es un estándar nuevo ni una pieza de silicio exclusiva. Es una plataforma de software que reúne en un solo servidor funciones de núcleo y de acceso radio, además de capacidades de AI RAN, y las ejecuta en el borde. La promesa es concreta: procesar localmente reduce la latencia y evita que el tráfico de vídeo o de control de un robot cruce media red. En el astillero, Samsung detalla que el NIS, con una CPU AMD EPYC 8004, da conectividad 5G a una GPU en el borde que ejecuta el robot y su aplicación de control. Ahí está la clave mecánica: la inteligencia que percibe, decide y suelda corre en esa GPU, no necesariamente en algoritmos que optimicen la RAN.

## La diferencia entre «IA en la red» y «IA sobre la red»

El rótulo AI RAN invita a pensar que la red se gobierna sola. Lo desplegado demuestra otra cosa más modesta y, a la vez, más útil: que una red 5G privada con cómputo en el borde puede soportar un servicio físico con requisitos de latencia y fiabilidad razonables. Que el sistema sea «AI RAN» depende de si hay modelos que ajusten programación, haces o gestión de recursos en tiempo real. Samsung afirma que su vRAN programable permite combinar CPUs de propósito general y GPUs según la carga, y cita su colaboración con Intel y AMD. Es una arquitectura sensata para no comprar aceleradores que luego estén ociosos. Pero la nota no publica qué funciones de la RAN optimiza la IA, con qué ganancia ni medida por quién.

> «Llevar la IA a las industrias reales exige redes que soporten con flexibilidad una amplia gama de demandas operativas», dice Angelo Jeongho Park, vicepresidente ejecutivo de Samsung Electronics.

La frase es correcta y, a la vez, una forma elegante de no dar una cifra. En un despliegue industrial, la pregunta no es si hay IA en la etiqueta, sino cuántos milisegundos tarda el bucle completo —cámara, inferencia, orden, actuador— y qué pasa si se pierde un paquete o cae un servidor.

## Los dos casos, en detalle

- **Astillero.** Los robots cuadrúpedos detectan su entorno en tiempo real, se desplazan a la zona designada y sueldan; si aparece un obstáculo, se detienen. KT planea mejorar la precisión y ampliar las pruebas a otros servicios robóticos en 2027.
- **Petroquímica.** El robot patrulla, identifica anomalías y, cuando una cámara móvil detecta un fuego, el sistema lo envía a inspeccionar puntos ciegos. El vídeo y las conclusiones de la IA llegan a un centro de control en tiempo real.

Son casos plausibles: el vídeo en alta definición exige capacidad de subida y el control del robot, latencia baja y estable. También son dos emplazamientos, no una flota. Un piloto con pocos robots no demuestra escalabilidad económica ni comportamiento bajo congestión, interferencias o miles de dispositivos.

## El 6G del titular

La nota enmarca todo como un paso hacia el 6G nativo de IA, y el evento de Incheon se llama 6G Vision Fest. Ahí conviene pisar el freno. El 6G no está estandarizado; su especificación llegará en la segunda mitad de esta década y los primeros despliegues comerciales, aún más tarde. Lo que funciona hoy es 5G avanzado, con private 5G y edge computing. Vender el piloto como antesala del 6G vale como hoja de ruta, pero no lo convierte en una prueba de 6G. La parte reutilizable —servidores, virtualización, orquestación, radios— sí sobrevivirá; la etiqueta generacional, no.

Más allá del marketing, el movimiento señala una tendencia sólida: las redes móviles dejan de ser solo tuberías de tráfico humano y empiezan a transportar control de máquinas. Eso cambia los requisitos de ingeniería. La subida importa más que la bajada; la latencia del percentil 95 importa más que la punta; la disponibilidad se mide por turno de trabajo, no por mes. También cambia la economía —una red privada más un servicio gestionado, no solo datos— y la seguridad: el mismo enlace que mueve un robot transporta vídeo que puede revelar procesos industriales.

## La métrica que hay que vigilar

El indicador útil no es el rótulo, sino una batería de números medibles. Latencia extremo a extremo del bucle de control, en percentil 95 y en el peor caso. Capacidad de subida por celda con varios robots y cámaras simultáneos. Pérdida de paquetes y continuidad al cambiar de celda. Disponibilidad del servidor de borde y plan de contingencia si cae. Coste por emplazamiento frente a Wi-Fi industrial o LTE privado. Y, sobre todo, si en 2027 KT y SK Telecom amplían los servicios con resultados auditables o si el anuncio se queda en una demo recurrente.

Sin cifras independientes de esas colas, la lectura honesta es esta: Samsung ha demostrado que su 5G privado con cómputo en el borde puede mover robots en dos fábricas. Eso es valioso. Que la red sea inteligente, y que eso sea 6G, está todavía por verificar.
