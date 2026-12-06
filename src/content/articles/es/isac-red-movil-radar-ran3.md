---
title: 'ISAC: la red móvil quiere ser también radar, pero el estándar aún está en los detalles'
description: 'El 3GPP avanza en ISAC, la capacidad de usar la red celular para detectar y localizar objetos. En la reunión RAN3#134 de Calgary se discutió NsAP, el protocolo que llevará las mediciones de sensado por la red. Son propuestas, no norma cerrada: quedan precisión, interferencia y privacidad.'
pubDate: 2026-12-06T13:01:28Z
category: networks
translationKey: isac-ran3-sensing
image: /images/isac-ran3-sensing.png
imageAlt: 'Ilustración de una estación base cian emitiendo ondas de radio sobre una ciudad oscura, con ecos magenta al reflejarse en un dron y un coche, y un nodo de sensado conectado por haces de luz'
sources:
  - title: 'The Mobile Network — 3GPP advances ISAC standards in Calgary meeting'
    url: 'https://the-mobile-network.com/2026/12/3gpp-advances-isac-standards-in-calgary-meeting/'
  - title: '3GPP Meetings by ATIS — 2026 3GPP Working Group Meetings, Calgary, 16–20 November 2026'
    url: 'https://3gppmeetings.atis.org/event/2026-3gpp-working-group-meetings/'
draft: false
---

La reunión RAN3#134 del 3GPP, celebrada en Calgary del 16 al 20 de noviembre de 2026, dejó un avance que el resumen publicado el 3 de diciembre por The Mobile Network describe con precisión: la red móvil empieza a definir cómo transportar y gestionar información de sensado. ISAC, por Integrated Sensing and Communications, es la idea de usar las mismas señales de radio que conectan teléfonos para detectar y localizar objetos, como un radar que además da cobertura. En Calgary se discutió NsAP, un protocolo nuevo para que la función de sensado del núcleo y las estaciones base se pongan de acuerdo. Son propuestas, no texto final. La diferencia importa: el titular dice «la red será un radar»; el trabajo real dice «hay que decidir qué mensajes se envían y quién los autoriza».

## Qué es ISAC y qué no es

ISAC no es una banda nueva ni un módulo de radar pegado a la estación base. Es una familia de técnicas que aprovecha la forma de onda celular —OFDM, en 5G— para observar cómo rebotan las señales. De la diferencia entre la señal transmitida y la recibida se extraen tres datos básicos: el retardo, que da distancia; el desplazamiento Doppler, que da velocidad; y el ángulo, que da dirección. Según cómo se combinen, el sistema puede detectar un dron, estimar la posición de un vehículo o comprobar si una persona atraviesa una zona. Hay dos configuraciones: monostática, cuando la misma estación transmite y recibe, y biestática, cuando una transmite y otra escucha. La segunda exige sincronización fina y coordinación, justo el terreno de RAN3.

Conviene bajar el listón de la exageración. La resolución depende del ancho de banda, de la relación señal-ruido y del entorno; en una calle con edificios, tráfico y lluvia, distinguir un objeto pequeño no es trivial. Tampoco es un radar dedicado: comparte espectro y tiempo con el tráfico de usuarios, y cada milisegundo gastado en sensado es un milisegundo no gastado en datos. La promesa es interesante porque reutiliza infraestructura ya desplegada, no porque convierta una antena 5G en un sensor omnipotente.

## Dónde estaba el debate en Calgary

El grueso del trabajo de RAN3 es de arquitectura y señalización: decidir qué funciones hablan entre sí y con qué mensajes. En el centro está NsAP, el protocolo de aplicación del interfaz Ns. Ese interfaz conecta la red de acceso por radio (NG-RAN) con la función de sensado (SenF) del núcleo, o con otros nodos de sensado, y transporta señalización de plano de control para coordinar mediciones, asignar recursos y reportar resultados. Dicho de otro modo: no diseña el radar, diseña la conversación que lo hace posible.

Las propuestas muestran que aún no hay consenso en lo básico. Ericsson, con Reliance Jio, AT&T, Lenovo, CATT y NTT DOCOMO, propuso tres identificadores —uno de medición de la función de sensado, otro de medición del gNB y un identificador de transacción NsAP— para seguir cada procedimiento cuando la información cruza varios nodos. China Telecom defendió que bastan los dos identificadores de medición emparejados. Nokia propuso incluir el tipo de objeto y su perfil de movilidad; Lenovo, el tipo de sensado, la duración y las condiciones de evento, distinguiendo detección de seguimiento; NEC, que la duración del servicio sea obligatoria en el mensaje de petición. Son contribuciones de fabricantes y operadores, no acuerdos cerrados.

## Los problemas que el protocolo no resuelve

Aunque NsAP estuviera terminado, quedarían los problemas difíciles. El primero es la interferencia: el sensado compite por recursos radio con el tráfico y puede degradar la red si se abusa. El segundo, la precisión: medir bien en un laboratorio no garantiza medir bien en un polígono industrial lleno de metal. El tercero, la privacidad: una red que detecta presencia y movimiento puede observar personas sin que lo sepan, y el consentimiento no encaja bien con una infraestructura compartida. El cuarto, la atribución: si el sistema confunde un objeto con una persona o falla una alarma, ¿quién responde?

> «Estas son propuestas, no el texto final aceptado de las especificaciones», subraya el resumen de la reunión.

Esa frase debería acompañar cualquier titular. También hay una cuestión de gobernanza de datos: las mediciones de sensado pueden revelar patrones de movimiento, y su almacenamiento y cesión a terceros necesitan reglas claras. El 3GPP puede definir interfaces, pero no decidir por los reguladores nacionales qué usos son legales. La parte técnica y la política avanzan a velocidades distintas.

## El negocio antes que la norma

El interés comercial explica la prisa. Si una operadora puede ofrecer detección de intrusos, seguimiento de flotas, control de muelles o vigilancia de infraestructura con su red existente, abre una línea de ingresos distinta de la conectividad. Por eso ISAC se empuja dentro del ciclo de 5G-Advanced en lugar de esperar a 6G: hay inversión y clientes potenciales. También hay riesgo de que el mercado se llene de demostraciones que llaman «ISAC» a cualquier cosa, desde un radar de corto alcance hasta un análisis de señales de Wi-Fi.

El precedente de otras capacidades de red sugiere escepticismo. La segmentación de red, la computación en el borde o la propia IA en la RAN se vendieron durante años como plataformas listas antes de que existieran catálogos interoperables y precios claros. ISAC puede seguir el mismo camino: primeros despliegues propietarios, integración vertical y una norma que llega cuando el mercado ya se ha dividido. La interoperabilidad entre fabricantes será la prueba de fuego, porque un servicio de sensado que solo funciona con un proveedor no es una capacidad de red, es un producto cautivo.

## La métrica que hay que vigilar

El indicador útil no es el comunicado, sino el texto aceptado. Conviene seguir tres cosas. Primera, cuántas contribuciones sobre NsAP e ISAC se convierten en solicitudes de cambio aprobadas dentro de Release 20 y en qué versiones de las especificaciones aparecen. Segunda, si hay demostraciones independientes que midan precisión, tasa de falsas alarmas, latencia y consumo de recursos en entornos reales, no solo en un escaparate. Tercera, si los operadores publican políticas de privacidad y auditoría antes de vender el servicio, y si el sensado es opcional y acotado.

Mientras no existan esas cifras, la pregunta honesta no es «¿cuándo tendré un radar 5G?», sino «¿qué parte de esta capacidad está especificada, medida y gobernada?». Calgary fue un paso en esa dirección, pero solo un paso: la red móvil aprenderá a mirar cuando aprenda también a decir qué ve, a quién y con qué límites.
