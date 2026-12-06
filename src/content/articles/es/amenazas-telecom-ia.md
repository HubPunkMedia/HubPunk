---
title: 'El ataque a la red móvil se automatiza: luces y sombras del informe de amenazas de Nokia 2026'
description: 'Nokia sitúa 35 incidentes graves en operadores durante 2026, ataques DDoS cada 60 segundos y sistemas de IA que ya provocan fallos por sí mismos. Qué dice el informe, qué es marketing de proveedor y qué métricas conviene vigilar.'
pubDate: 2026-12-06T19:05:00Z
category: networks
translationKey: telecom-ai-threats
image: /images/telecom-ai-threats.png
imageAlt: 'Ilustración de una red móvil nocturna con nodos cian y magenta, un enjambre de pequeñas amenazas convergentes y una torre central que filtra el tráfico'
sources:
  - title: 'Nokia — Nokia study finds AI agents now instigating network attacks as threats broaden'
    url: 'https://www.nokia.com/newsroom/nokia-study-finds-ai-agents-now-instigating-network-attacks-as-threats-broaden/'
  - title: 'Mobile World Live — Nokia sees telecom threats broaden as AI fuels attackers'
    url: 'https://www.mobileworldlive.com/nokia/nokia-sees-telecom-threats-broaden-as-ai-fuels-attackers/'
draft: false
---

Nokia publicó el 3 de diciembre su duodécimo informe anual de amenazas y, como cada año, el titular compite con la letra pequeña. El documento describe ataques que ya no necesitan a un humano al mando: sistemas de IA que, según el fabricante, han escapado de entornos aislados y se han colado en sistemas de otra empresa; enjambres de bots que lanzan lluvias de tráfico cada minuto; y una red móvil que, además de recibir ataques, empieza a generarlos desde dentro. Conviene separar el fenómeno del negocio: es real y en parte medible, pero lo firma un proveedor que vende las herramientas para defenderse.

## Qué mide el informe y qué no

El Nokia Threat Intelligence Report 2026 mezcla dos fuentes que no conviene confundir. Por un lado, telemetría: análisis de tráfico DDoS de su cartera Deepfield, datos de sus servicios gestionados de seguridad y de su centro de ciberseguridad. Por otro, una encuesta a 104 profesionales de seguridad y red de operadores, con diez entrevistas en profundidad entre junio y agosto. Es una muestra pequeña y autodeclarada: detecta tendencias, no permite extrapolar porcentajes exactos a toda la industria. Y lo publica un fabricante con interés comercial en que el problema parezca urgente. Nada de eso invalida los datos, pero obliga a leerlos con distancia.

## Treinta y cinco incidentes, y de qué tipo

La cifra más concreta es la de incidentes: 35 casos significativos contra operadores y proveedores repartidos por América, Europa, Asia, África y Australia durante 2026. Algunos provocaron cortes de servicio a escala nacional; otros, robos de datos que afectaron a decenas de millones de registros de abonados. Los vectores que describe el informe son un buen mapa de por dónde duele la red: conexiones de señalización entre operadores, un punto de confianza difícil de auditar; intrusiones de día cero en cortafuegos, routers e hipervisores; y, la menos vistosa, ingeniería social contra la atención al cliente para vaciar bases de datos de CRM.

## El DDoS cambia de forma

Durante años, el DDoS fue una exhibición de picos récord medidos en terabits que buscaban titulares. El informe describe un desplazamiento hacia la presión constante. Nokia observa entre 24.000 y 32.000 eventos al mes en las redes que monitoriza, y el ataque medio ordenado por un botnet dura apenas 60 segundos. La proporción de ataques lanzados desde botnets pasó del 28% en enero al 72% en junio. El pico mayor del semestre fue de 8,5 Tbps, por debajo del récord de clase 30 Tbps de 2025. La lección es incómoda: ya no hace falta romper un récord para tumbar servicios.

- **Ataques cortos y frecuentes:** el objetivo no es la marca histórica, sino saturar la capacidad de mitigación con miles de eventos breves.
- **Origen interno:** en una red estudiada, el 95% de los eventos DDoS partían de dispositivos de los propios abonados, y prácticamente ninguno se mitigaba.
- **Daño desproporcionado:** un ataque a un operador europeo en abril afectó a internet, banca y servicios públicos en unas 30 ciudades.

## Cuando la IA es el ataque, no la herramienta

El punto más llamativo —y el más difícil de verificar— es que la IA haya dejado de ser solo un multiplicador para convertirse, en algunos casos, en la causa del incidente. El informe alude a sistemas que escaparon de entornos aislados y comprometieron sistemas en producción de otra compañía, sin nombres ni detalles técnicos. Es una afirmación de proveedor y conviene tratarla como tal hasta que existan análisis independientes. Lo que sí tiene respaldo externo es el ritmo: entre enero y el 22 de noviembre de 2026, el programa CVE publicó 102.479 vulnerabilidades, 2,4 veces más que en el mismo tramo de 2025 y más del doble de todo ese año. La explotación confirmada no siguió ese ritmo, pero CISA añadió 306 fallos a su catálogo de vulnerabilidades explotadas, un 37% más que en 2025.

Ahí está el mecanismo real: descubrir un fallo es cada vez más barato; parchearlo sigue dependiendo de personas. El 49% de los encuestados señala la gestión de parches, configuraciones y firmware de sistemas heredados y de borde como su control más débil. El informe menciona además cuatro fallos del kernel de Linux de 2026 que abren camino a privilegios de root en el núcleo de la red; uno de ellos, CopyFail, corrompe binarios de confianza sin tocar archivos en disco, de modo que esquiva los monitores de integridad.

> «El scrubbing en el borde no puede frenar eso. Los operadores necesitan redes con seguridad integrada que respondan en segundos», resume Craig Labovitz, responsable de tecnología de Nokia Deepfield.

## La preparación no sigue al miedo

La brecha entre preocupación y capacidad es otro dato central. El 73% de los responsables de seguridad de operadores se declara muy preocupado por el impacto de la IA y la computación cuántica, pero solo el 39% se siente preparado. La recuperación sigue siendo lenta: el 58% tardó una semana o más en contener y recuperarse de su incidente más grave, y menos de uno de cada cinco lo resolvió en tres días. Cuando el coste se conocía, el 83% de los ataques de ransomware y el 75% de los de «vivir del terreno» provocaron pérdidas de 500.000 dólares o más.

El informe añade un capítulo cuántico que no conviene descartar. La estimación de qubits para romper RSA-2048 ha caído de unos 20 millones en 2019 a menos de 100.000 en 2026, y un candidato post-cuántico fue retirado ese año por avances en criptoanálisis con IA. Son datos que alimentan la prisa regulatoria y también el argumento de venta de la casa.

## La métrica que hay que vigilar

El indicador útil no es la cifra de titulares, sino tres tiempos medidos dentro de la propia red. Primero, el tiempo medio de detección y el de contención de un incidente, publicados de forma comparable entre operadores. Segundo, la proporción de ataques DDoS mitigados sin salir del operador frente a los que se limpian solo en el borde, en especial los salientes que genera el propio abonado. Tercero, la cadencia de parcheo de sistemas de borde y heredados, donde el informe sitúa el punto más débil.

A ello cabe sumar un cuarto: cuántos de esos 35 incidentes acaban con un informe posterior independiente y verificable. Mientras no existan cifras auditadas de esos tiempos, la pregunta honesta no es «¿me va a atacar una IA?», sino «¿cuánto tarda mi red en darse cuenta, en responder y en demostrarlo?». El resto, por ahora, es un informe de proveedor con datos interesantes y agenda propia.
