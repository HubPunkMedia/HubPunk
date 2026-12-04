---
title: 'AI-RAN llega a una red comercial: Bell y Nokia completan una llamada 5G, pero la ganancia aún no se demuestra'
description: 'Bell y Nokia han completado una llamada 5G con AI-RAN sobre la red comercial de Bell en Toronto, con un SIM real y el núcleo del operador. El hito prueba integración, no que la IA mejore todavía capacidad o latencia.'
pubDate: 2026-12-04T13:01:24Z
category: networks
translationKey: ai-ran-commercial-call
image: /images/ai-ran-commercial-call.png
imageAlt: 'Ilustración de torres 5G sobre una ciudad nocturna: haces cian y magenta conectan antenas con un núcleo luminoso y una malla neuronal sobre fondo oscuro'
sources:
  - title: 'Bell — Bell and Nokia bring AI-powered network technology to Bell''s commercial 5G network'
    url: 'https://www.bce.ca/news-and-media/newsroom?article=bell-and-nokia-bring-ai-powered-network-technology-to-bells-commercial-5g-network'
  - title: 'Nokia — Nokia defines the next era of radio with the industry''s first AI-native RAN platform'
    url: 'https://www.nokia.com/newsroom/nokia-defines-the-next-era-of-radio-with-the-industrys-first-ai-native-ran-platform/'
---

El 2 de diciembre, Bell y Nokia anunciaron una llamada 5G completada con tecnología AI-RAN sobre la red comercial de Bell en Toronto. La llamada utilizó un SIM comercial de Bell y el software AI-RAN de Nokia ejecutándose en un NVIDIA Aerial RAN Computer (ARC), conectado al núcleo móvil comercial del operador, e incluyó una prueba de velocidad y llamadas de audio y vídeo. Es un hito de integración sobre infraestructura en servicio, no un despliegue comercial de optimización mediante IA. Conviene separar ambas cosas: lo que se ha demostrado es que la pila funciona conectada a una red real, no que la IA mejore ya la capacidad o la latencia.

## Qué se probó exactamente

La prueba combinó cuatro piezas: la red de Bell, el software anyRAN de Nokia, Red Hat OpenShift como plataforma cloud-native común y el acelerador NVIDIA ARC. Sobre ese conjunto se cursó una llamada con un SIM comercial contra el núcleo de Bell en Toronto. El comunicado no habla de resultados de rendimiento, sino de «una base» para explorar cómo la IA podría mejorar la eficiencia y la experiencia de cliente. La siguiente fase, según Bell, consistirá en probar algoritmos AI-for-RAN y cargas de trabajo de IA junto a las funciones de radio.

Esa distinción importa. La industria suele separar **AI-for-RAN**, en la que la IA gobierna decisiones de radio como la planificación de recursos, la conformación de haces, la estimación de canal o el ahorro energético, y **AI-on-RAN**, en la que la misma infraestructura ejecuta modelos de IA para otros usos. El anuncio no afirma que la llamada haya sido optimizada por IA; de hecho, sitúa esas pruebas en el paso siguiente. Lo verificado es la convivencia de las funciones de radio y el entorno de cómputo acelerado sobre una red comercial.

## Por qué la eficiencia espectral es el campo de batalla

El espectro es un recurso escaso y caro, y la capacidad de una célula depende de cuántos bits por hercio y por sector se pueden transportar con una calidad dada. Durante años, cada generación mejoró esa cifra con más antenas, modulación más densa y canal más ancho. Ahora el margen es más estrecho y el tráfico sigue creciendo, de modo que cualquier porcentaje de eficiencia espectral se traduce en dinero.

Nokia puso cifras sobre la mesa en julio, al presentar su plataforma AI-RAN comercial. Afirmó que la plataforma ya había logrado más de un 20% de mejora de eficiencia espectral con innovaciones de radio asistidas por IA, que espera alcanzar el 50% en 2027 y superar el 100% en 2028. También dijo que las primeras pruebas piloto llegarían a finales de este año y la disponibilidad comercial en 2027, con tres caminos de adopción:

- una tarjeta acelerada por GPU para instalaciones AirScale existentes;
- un nodo AI-RAN independiente, también con GPU;
- servidores estándar con arquitectura cloud-native para operadores que prefieran esa vía.

El calendario encaja con el anuncio de Bell: un piloto sobre red comercial a finales de 2026. Pero las cifras de eficiencia son del fabricante y no vienen acompañadas de metodología pública, condiciones de prueba ni auditoría independiente. Son una hoja de ruta, no un resultado replicado.

## Dónde está la dificultad técnica

La radio en tiempo real es un entorno hostil para la computación genérica. La capa física de 5G trabaja con intervalos de tiempo muy cortos, y funciones como la solicitud híbrida de repetición automática (HARQ) exigen respuestas dentro de plazos estrictos. Un servidor que además ejecuta inferencia de IA debe garantizar que esa carga no introduce variabilidad en el planificador ni retrasa el procesado de tramas.

De ahí que la arquitectura importe más que el titular. Compartir OpenShift y un acelerador entre funciones de radio y modelos de IA requiere aislamiento, prioridades, partición de recursos y mecanismos de reserva. Si un modelo consume memoria o ancho de banda de forma impredecible, la célula puede degradarse justo cuando más tráfico hay. También hay que resolver el consumo: una GPU añade vatios a una red que ya dedica una parte relevante de su factura energética a la radio, de modo que la mejora de eficiencia solo cuenta si el coste por bit baja de verdad.

Nada de esto es imposible, y ahí está el interés del anuncio: demuestra que las piezas de distintos proveedores pueden convivir conectadas a un núcleo comercial. Pero una llamada de voz y vídeo con una prueba de velocidad es un escenario indulgente. No somete al sistema a cientos de usuarios simultáneos, movilidad entre células, traspasos frecuentes ni picos de tráfico.

## Lo que el anuncio no demuestra

El comunicado no publica latencia en el percentil 95, rendimiento agregado, eficiencia espectral medida, consumo por bit ni número de usuarios o células implicadas. Tampoco indica cuánto de la llamada dependió realmente de decisiones tomadas por IA. Son ausencias normales en una nota de prensa, pero suficientes para no extrapolar el resultado a una mejora de red.

> «AI-RAN tiene el potencial de mejorar la eficiencia espectral y ayudar a los operadores a extraer más valor de su espectro», dijo Emma Falck, presidenta de infraestructura móvil de Nokia.

La palabra clave es «potencial». Que un fabricante y un operador completen una llamada no es lo mismo que demostrar que el sistema supera a un RAN convencional en condiciones de carga. Tampoco resuelve las preguntas de interoperabilidad entre proveedores, la estandarización en 3GPP ni la seguridad de unos modelos que pasan a formar parte de la infraestructura crítica. Además, el modelo de suscripción de software que Nokia asocia a la plataforma puede facilitar las actualizaciones, pero también ata la evolución de la red al proveedor.

## La métrica que hay que vigilar

El indicador decisivo no será el anuncio de la primera llamada, sino una cifra auditada de bits por segundo, por hercio y por sector, medida en hora cargada y comparada con una célula equivalente sin IA. Junto a ella hacen falta la latencia y el jitter en el percentil 95, el consumo por bit y la prueba de que una carga de IA coalojada no degrada los indicadores de radio.

También habrá que ver si las mejoras se sostienen con tráfico real, en varias bandas y con terminales de distintos fabricantes, y si la coordinación entre proveedores funciona fuera del laboratorio. Hasta entonces, la lectura honesta es que Bell y Nokia han llevado AI-RAN del demostrador a una red comercial para empezar a medir. Es un paso necesario, pero la pregunta sigue siendo la misma: ¿qué número mejora, cuánto y quién lo verifica?
