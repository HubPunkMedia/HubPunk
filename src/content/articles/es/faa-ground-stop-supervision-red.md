---
title: 'La FAA responde al apagón aéreo con más supervisión: un enrutador mal configurado y una red sin visibilidad'
description: 'El 18 de diciembre el Departamento de Transporte anunció «cambios significativos» de supervisión tras la paralización nacional del 13 de noviembre, que dejó más de 18.000 vuelos cancelados. La causa no fue un ciberataque: fue un enrutador instalado sobre una fibra averiada, una configuración de difusión replicada en la flota y una monitorización insuficiente.'
pubDate: 2026-12-19T19:01:09Z
category: networks
translationKey: faa-ground-stop-network-oversight
image: /images/faa-ground-stop-network-oversight.png
imageAlt: 'Ilustración de una torre de control iluminada en cian y magenta sobre un mapa de Estados Unidos en fondo oscuro, con nodos de red y un enrutador central brillando'
sources:
  - title: 'CNBC — U.S. making ‘significant oversight changes’ after aviation telecom outage'
    url: 'https://www.cnbc.com/2026/12/18/us-making-significant-oversight-changes-after-aviation-telecom-outage.html'
  - title: 'FAA — Nationwide Ground Stop: Questions and Answers'
    url: 'https://www.faa.gov/newsroom/nationwide-ground-stop-questions-and-answers'
draft: false
---

El 13 de noviembre, a las 15:30 hora del este, la Administración Federal de Aviación de Estados Unidos (FAA) detuvo todas las salidas comerciales del país. El sistema volvió a estar operativo a las 20:15, casi cinco horas después, pero el daño ya estaba hecho: más de 18.000 vuelos cancelados y alrededor de 1,5 millones de pasajeros afectados, según las cifras que maneja el Departamento de Transporte. Un mes después, el 18 de diciembre, el secretario Sean Duffy reconoció que el Gobierno está acometiendo «cambios significativos de supervisión» y que pedirá al inspector general investigar al contratista L3Harris y la vigilancia que la propia FAA ejercía sobre él. La explicación oficial descarta un ciberataque. El problema fue más mundano: un enrutador mal instalado, una configuración peligrosa replicada en decenas de equipos y una red sin visibilidad suficiente para detectar el fallo en minutos y no en horas.

## Qué pasó y qué cambió el 18 de diciembre

Duffy resumió el fallo de gestión con una frase reveladora: «El problema que tuvimos fue que estuvieron cuatro horas y no estábamos identificando de dónde venía el problema». Según el departamento, el enrutador estaba mal configurado y la monitorización de la red era insuficiente; L3Harris, añadió, disponía de equipo «totalmente insuficiente» para vigilar la red. La FAA asegura que está poniendo en marcha mejores herramientas de monitorización mientras migra su infraestructura antigua. El asunto tiene ramificaciones presupuestarias: el Senado ha propuesto añadir 12.500 millones de dólares a los 12.500 millones aprobados el año pasado para modernizar el control del tráfico aéreo.

La polémica no es solo técnica. La FAA y L3Harris se han intercambiado acusaciones sobre los registros del incidente: Duffy dijo a principios de diciembre que el contratista se negaba a entregar los registros de la red, mientras L3Harris sostiene que dio acceso completo a todos ellos desde el 14 de noviembre. La petición de una investigación del inspector general del Departamento de Transporte convierte el episodio en una auditoría de contrato y de supervisión, no solo en un informe de avería.

## El mecanismo: FTI, cobre, fibra y un enrutador traductor

La red siniestrada es la Infraestructura de Telecomunicaciones de la FAA (FTI), el entramado de circuitos que transporta señales de radio y radar entre centros remotos y los centros de control. L3Harris es su contratista gestor desde hace más de dos décadas y está sustituyendo el cobre y los sistemas de multiplexación por división de tiempo (TDM) por fibra óptica. En ese proceso, los enrutadores Juniper —propiedad de HPE— actúan como traductores entre los equipos antiguos y los nuevos. Para entenderse con ambos mundos, el enrutador puede enviar tráfico en modo punto a punto o en modo de difusión. Según la FAA, la configuración de difusión estaba activada en el equipo siniestrado y en más de 60 enrutadores más.

El detalle crítico es que esa configuración viajaba en la plantilla estándar de L3Harris. No era un fallo aleatorio de un componente: era una capacidad latente en la flota que solo se manifiesta cuando algo la expone. En El Dorado, Arkansas, el 13 de noviembre, el técnico se encontró con una fibra primaria averiada que impedía configurar el enrutador. En lugar de detener el trabajo, lo forzó. El equipo salió en modo de difusión, cayó sobre el enlace de cobre de respaldo y empezó a inundar la red. Según la FAA, el tráfico alcanzó unos 1.000 intentos de conexión cada cuatro o cinco segundos. Un segundo enrutador, instalado semanas antes en un radar de Amarillo, Texas, comenzó a inundar la red con él.

## De una inundación de tráfico a un parón nacional

La consecuencia fue de sistema: 17 de los 22 centros de control de ruta aérea de la FAA y varios centros de aproximación por radar se volvieron inestables. La FAA insiste en que no perdió por completo las comunicaciones de radio y radar y que no hubo peligro para los aviones; aproximadamente 3.500 aeronaves en vuelo aterrizaron sin incidentes. Pero la inestabilidad de los datos obligó a activar el protocolo de seguridad: una paralización nacional de salidas. Para estabilizar la red, L3Harris bloqueó manualmente los dos emplazamientos, El Dorado y Amarillo, y la FAA desactivó la función de difusión en los enrutadores afectados y en más de 60 equipos adicionales, además de pausar las nuevas instalaciones de equipos Juniper.

Ahí está el punto débil de la arquitectura: dos emplazamientos remotos lograron arrastrar a casi toda la red de ruta aérea. La contención llegó por bloqueo manual, no por un aislamiento automático o una alerta temprana. La FAA atribuye la avería a un sistema TDM heredado y rechaza que la causaran las torres modernizadas o la plataforma SMART. También descarta un ataque informático. La diferencia importa poco para el pasajero, pero mucho para el diseño de la red: un fallo de configuración y un enlace deficiente bastaron para provocar el mayor cierre del espacio aéreo estadounidense desde el 11 de septiembre de 2001.

## Un pulso de responsabilidades

L3Harris ha sostenido que el problema fue una incompatibilidad entre dos tipos de enrutadores, empeorada por la migración del cobre a la fibra, y que pidió al fabricante un cambio de software. La FAA, en cambio, habla de una «mala instalación» sobre una fibra defectuosa. HPE afirma que el enrutador funcionó tal como lo configuró el instalador. Cada versión desplaza la culpa hacia otra casilla del contrato, y por eso la auditoría independiente es relevante: los registros de configuración, las pruebas de la fibra y las autorizaciones de cambio están en manos del contratista y de la agencia.

> «El problema que tuvimos fue que estuvieron cuatro horas y no estábamos identificando de dónde venía el problema», admitió Sean Duffy el 18 de diciembre.

## La métrica que vigilar

Más allá de los titulares sobre el inspector general, el indicador útil será si la FAA y L3Harris publican cifras verificables de visibilidad operativa: tiempo medio de detección de una anomalía de tráfico, porcentaje de enrutadores con la configuración de difusión desactivada y auditada, y tiempo de aislamiento automático de un sitio remoto. También importa si las nuevas herramientas de monitorización se despliegan antes o después de que termine la migración a fibra, y si el cambio de ventanas de mantenimiento y validación previa queda reflejado en procedimientos inspeccionables. Hasta que existan esos datos, el «cambio significativo de supervisión» es una promesa. La prueba será que el próximo enrutador mal configurado se detecte en minutos y no en cuatro horas.
