---
title: 'La FCC autoriza 88.000 satélites de Starcloud para centros de datos en órbita: qué concede exactamente y qué deja sin evaluar'
description: 'El 31 de diciembre la Oficina del Espacio de la FCC concedió a Starcloud autorización para operar hasta 88.000 satélites como centro de datos distribuido en órbita baja, la segunda licencia de este tipo tras la de SpaceX. El permiso se limita al mando y control de respaldo en banda Ka, se apoya en cinco exenciones y obliga a tener un solo satélite operativo antes del 30 de diciembre de 2033. La orden no evalúa el riesgo de colisión agregado ni el impacto ambiental.'
pubDate: 2027-01-01T16:20:00Z
category: computing
translationKey: starcloud-orbital-data-centers
image: /images/starcloud-orbital-data-centers.png
imageAlt: 'Ilustración neón en cian y magenta sobre fondo oscuro: una malla de satélites con racks de cómputo y paneles radiadores magenta unidos por enlaces láser sobre el limbo de la Tierra'
sources:
  - title: 'FCC — Memorandum Opinion and Order and Authorization, Starcloud Orbital Data Center System (DA 26-1400, 31 de diciembre de 2026)'
    url: 'https://docs.fcc.gov/public/attachments/DA-26-1400A1.pdf'
  - title: 'SpaceNews — FCC approves Starcloud''s orbital data center constellation (31 de diciembre de 2026)'
    url: 'https://spacenews.com/fcc-approves-starclouds-orbital-data-center-constellation/'
draft: false
---

El 31 de diciembre, la Oficina del Espacio de la Comisión Federal de Comunicaciones (FCC) concedió a Starcloud autorización para desplegar y operar una constelación de hasta 88.000 satélites que funcionarán como un centro de datos distribuido en órbita baja. Es la segunda licencia de este tipo, tras la aprobada en noviembre para los módulos orbitales «Starmind» de SpaceX. El dato que mejor explica su alcance es el calendario: Starcloud debe tener un solo satélite operativo antes del 30 de diciembre de 2033. La FCC no ha aprobado un centro de datos en el espacio; ha reservado un hueco en el espectro y en la órbita para que alguien lo construya.

## Lo que se ha autorizado y lo que no

La orden DA 26-1400, en el expediente SAT-LOA-20260202-00073, concede autoridad para comunicaciones de radiofrecuencia de telemetría, seguimiento y mando (TT&C) de respaldo y de emergencia en una constelación de hasta 88.000 satélites no geoestacionarios. El alcance se limita al mando y control: el sistema se apoyará «casi exclusivamente» en enlaces ópticos entre satélites y no usará la banda Ka para datos de carga útil ni conectividad rutinaria. Lo que la FCC concede es el canal de emergencia de una red que, por diseño, debe funcionar con láser.

La geometría sí es concreta: cinco capas orbitales de 50 kilómetros de espesor, entre 600 y 850 kilómetros de altitud, con inclinaciones heliosíncronas, de 615-625 km a 97,9-98° hasta 810-850 km a 98,6-98,9°. Es órbita baja y polar: mantiene fija la hora solar local de paso sobre cada punto de la Tierra.

## El mecanismo: una red óptica con un respaldo de radio

El respaldo de radio está en dos bandas de Ka: 18,8-19,3 GHz en sentido espacio-Tierra y 28,6-29,1 GHz en sentido Tierra-espacio. Ambas están atribuidas al servicio fijo por satélite con carácter primario, y un TT&C aislado no encaja bien en esa definición. Por eso la Oficina concede una exención de la tabla de atribuciones de frecuencias en lugar de resolver el fondo: si ese servicio admite TT&C aislado, una cuestión pendiente en la consulta «Spectrum Abundance for Weird Space Stuff» (SB Docket 26-54).

Starcloud opera sin protección y sin derecho a causar interferencia: ante un informe documentado de interferencia perjudicial debe cesar la operación y notificar a la Comisión. En 18,8-19,3 GHz, atribuida con carácter primario a servicios federales, debe completar la coordinación con las agencias afectadas antes de operar, notificarlo en 30 días y facilitar un contacto 24/7 dos semanas antes. La empresa se compromete a operar normalmente cero satélites en banda Ka salvo en emergencias, a que no más de 200 transmitan simultáneamente y a desorbitar los que no puedan restablecer su conectividad óptica.

> «Una función de seguridad y fiabilidad limitada y acotada en el tiempo, no una arquitectura de comunicaciones sustitutiva», describe Starcloud a su TT&C de respaldo, según recoge la orden.

## Siete años para el primer satélite

Los plazos son los de la nueva parte 100 de las reglas, que la Oficina aplica en lugar de los vigentes. Starcloud debe desplegar y operar un satélite antes del 30 de diciembre de 2033, el 10 % de la constelación (8.800 satélites) antes del 30 de diciembre de 2035, el 50 % (44.000) antes del 30 de diciembre de 2038 y completar la constelación antes del 30 de diciembre de 2040. La licencia dura 15 años y empieza a contar cuando Starcloud certifique que el primer satélite está en órbita, en cinco días hábiles.

Las exenciones no se quedan en el espectro: la Oficina también exonera a Starcloud de la fianza y de las rondas de procesamiento, con el argumento de que su compromiso de operar sin protección garantiza sitio para futuros operadores. El resultado es una autorización que se concede hoy y cuyo primer hito sustantivo llega dentro de siete años.

## Lo que la FCC no ha evaluado

La orden reconoce que los comentarios plantearon «preocupaciones generalizadas» sobre congestión orbital y riesgo agregado de colisión, pero responde que ni la parte 25 ni la parte 100 de las reglas evalúan ese riesgo de forma agregada. Como la solicitud cumple los requisitos de mitigación de basura orbital, la Oficina rechaza añadir condiciones.

En materia ambiental declina exigir una evaluación más amplia bajo la Ley Nacional de Política Ambiental: las emisiones de los lanzamientos quedan fuera de su competencia y los efectos de la reentrada sobre la atmósfera siguen siendo «especulativos». Deniega así la petición de DarkSky International, Environment America y Public Employees for Environmental Responsibility, que pedían una declaración de impacto ambiental programática, y la de Matthew M. Looney, que reclamaba una revisión acumulada de seguridad orbital.

Algo parecido ocurre con la astronomía óptica: las reglas no abordan su protección y la Oficina se conforma con el compromiso de Starcloud de coordinarse con la Fundación Nacional de Ciencias y reducir el impacto infrarrojo «en la medida en que sea tecnológicamente factible». La orden sí añade una condición llamativa: informar de cualquier problema técnico que impida a un satélite mantener su órbita, tras las anomalías registradas en su satélite experimental Starcloud-1.

## El precedente: Starmind y la cola de solicitudes

La orden de Starcloud se apoya explícitamente en la de SpaceX, aprobada el 25 de noviembre con hasta un millón de módulos orbitales y con peticiones de reconsideración pendientes. Ambas comparten arquitectura: enlaces ópticos como vía principal, Ka como respaldo, exenciones en lugar de reglas nuevas y los plazos de la parte 100. La FCC anunció que sigue revisando más propuestas de centros de datos orbitales, así que la pregunta pasa a ser cuántas licencias de este tipo puede absorber la órbita baja.

## La métrica que hay que vigilar

La orden crea un dato periódico nuevo: cada 1 de enero y 1 de julio, Starcloud debe presentar un informe con cinco elementos:

- El número de eventos de conjunción identificados y cuántos terminaron en maniobra o coordinación con otro operador.
- Cuántos satélites se retiraron de la operación o se descartaron antes de desplegarse.
- Cuántos satélites reentraron en la atmósfera.
- El total lanzado y los parámetros orbitales de los satélites desplegados.
- Cuántos satélites se comunicaron con estaciones terrenas por las frecuencias de Ka autorizadas.

A eso se suman tres señales: si la FCC resuelve la consulta sobre TT&C aislado; si la coordinación federal en 18,8-19,3 GHz se completa antes de la primera transmisión; y si las peticiones contra Starmind modifican la plantilla. Un permiso de 88.000 satélites con un solo satélite exigible en siete años se mide por lo que se construya, no por lo que se autorice.
