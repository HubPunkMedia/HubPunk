---
title: 'La migración al 6G se atasca: MRSS, doble conectividad y una votación sin mayoría'
description: 'El 1 de diciembre la alianza NGMN admitió que no puede confirmar que MRSS funcione en el equipo desplegado ni cuánto costará. Del 7 al 10 de diciembre, el 3GPP decide en Boston si estandariza una alternativa. El mecanismo importa más que la etiqueta.'
pubDate: 2026-12-03T18:05:00Z
category: networks
translationKey: 6g-migration-mrss
image: /images/6g-migration-mrss.png
imageAlt: 'Ilustración de dos generaciones de red móvil compartiendo el mismo espectro: torres cian y magenta entrelazadas sobre una ciudad oscura, con haces que se reparten frecuencias y nodos de anclaje brillantes'
sources:
  - title: 'The Mobile Network — 6G migration impasse threatens operator options for 6G deployment'
    url: 'https://the-mobile-network.com/2026/12/impending-migration-impasse-threatens-operator-options-for-6g-deployment/'
  - title: 'NGMN Alliance — NGMN issues updated operator guidance around MRSS suitability for 6G migration'
    url: 'https://www.ngmn.org/highlight/mrss-guidance-for-6g-migration.html'
---

La próxima semana, del 7 al 10 de diciembre, el 3GPP reúne a su pleno de acceso radio (RAN) en Boston con una pregunta aparentemente técnica y profundamente política: cómo pasará la industria del 5G al 6G. No es un debate de nomenclatura. El 1 de diciembre, la alianza de operadores NGMN publicó una guía actualizada que, en la práctica, reconoce que no puede confirmar que el mecanismo preferido —la compartición de espectro entre generaciones, conocida como MRSS— funcione sobre el equipo ya desplegado ni cuánto costará. La industria lleva meses sin ponerse de acuerdo, y la decisión puede condicionar qué proveedores sobreviven a la próxima generación. Conviene separar el anuncio del mecanismo.

## MRSS: compartir el espectro, no estrenarlo

El acrónimo significa Multi-RAT Spectrum Sharing, es decir, compartición de espectro entre tecnologías de acceso radio distintas. En lugar de reservar frecuencias nuevas o desplegar radios nuevas, el 5G NR y el futuro 6G NR conviven en la misma banda y reparten sus portadoras de forma dinámica. Un planificador coordina en tiempo y frecuencia qué tecnología usa qué recurso en cada momento, con la idea de que el operador aproveche el espectro que ya tiene y, sobre todo, el hardware que ya compró.

El atractivo es evidente: el espectro es escaso y caro, y los operadores acumulan inversiones enormes en 5G. La promesa de MRSS es una evolución por software, sin volver a comprar radios. El problema es que coordinar dos tecnologías sobre la misma portadora no es trivial. Exige intercambiar información de estado del canal e interferencias y tomar decisiones de planificación en tiempo real. Cuando las estaciones base de 5G y 6G no están co-ubicadas, esa coordinación debe cruzar el transporte, y ahí aparece latencia y complejidad que ningún folleto menciona.

## Option 1: el 6G como ancla

El otro camino que se discute se conoce como Option 1: la red 6G actúa como ancla principal (portadora maestra) y agrega portadoras secundarias de 5G NR. Es una forma de doble conectividad anclada en 6G, y algunos operadores la defienden porque no depende de que MRSS funcione en todas las portadoras. SK Telecom ha argumentado en el 3GPP que MRSS «podría no ser la solución todopoderosa» para la migración y ha descrito escenarios con un núcleo 6G: agregar 5G y 6G en emplazamientos que necesitan más capacidad donde falta espectro, o reutilizar banda baja de LTE para 6G a medida que cae la demanda de LTE. También plantea una portadora MRSS para cobertura y una portadora TDD para reforzar datos.

Lo relevante es lo que habilita. Si las estaciones de 5G y 6G no comparten ubicación, o si el operador quiere introducir un proveedor de RAN 6G sin interfaces propietarias con el 5G existente, la doble conectividad ofrece una salida. En la práctica, Option 1 es también una herramienta contra el bloqueo de proveedor: permite entrar a un fabricante nuevo sin rehacer toda la red.

## Un pleno sin mayoría

En la reunión RAN#113 de septiembre en Madrid, MRSS quedó como la base acordada, pero no hubo consenso para definir una alternativa. El recuento de la presidencia fue revelador: ocho operadores apoyaban que MRSS fuera el único mecanismo definido, mientras dieciocho consideraban necesario especificar Option 1. Un movimiento importante fue la retirada de la firma de Deutsche Telekom de la propuesta de Option 1, alineándose con T-Mobile US, Telstra y Jio.

El pleno de Boston del 7 al 10 de diciembre debe decidir si se estandariza algún mecanismo adicional junto a MRSS. Si no hay acuerdo, el resultado práctico podría ser que solo MRSS quede definido, aunque varios operadores sostienen que necesitan opciones complementarias. La guía de NGMN del 1 de diciembre no despeja la duda: prefiere MRSS, pero no pudo establecer que cumpla los requisitos de rendimiento y coste, y no descarta alternativas.

> «MRSS sigue siendo nuestro enfoque preferido para migrar del 5G al 6G. Si cumple los requisitos de rendimiento y coste total de propiedad sin forzar una renovación de hardware, debería ser la única opción de migración que el 3GPP estandarice», afirmó Laurent Leboucher, presidente del consejo de NGMN y director de tecnología de Orange.

## El subtexto: hardware y proveedores

El punto sensible es el equipo. NGMN sostiene que la evolución al 6G en las bandas existentes debería ocurrir sobre todo por software, sin una actualización forzada de hardware. Distingue tres casos:

- Bandas existentes con hardware desplegado antes de acabar 2026: en lo posible, una actualización de software debería dar al menos conectividad 6G básica.
- Bandas con hardware desplegado después de 2026: hay una expectativa fuerte de que el software habilite 6G con beneficios significativos.
- Capacidades nuevas como ISAC o bandas nuevas: NGMN acepta que requerirán hardware nuevo.

El analista de Omdia Gabriel Brown señaló que las radios massive MIMO más avanzadas probablemente sean actualizables por software, pero que los diseños más antiguos —que seguirán desplegándose en 2027— no lo tienen tan claro, y depende del producto concreto. Los fabricantes, mientras las especificaciones no maduren, evitan comprometer hojas de ruta. Ese vacío es el que convierte una decisión de arquitectura en una disputa comercial: si MRSS se vuelve la única vía, el operador que ya compró 5G podría quedar atado a su proveedor para el 6G. A ello se suma la pregunta del núcleo 6G: si evoluciona del 5GC o es una arquitectura distinta cambia el coste y el valor relativo de cada opción.

## La métrica que hay que vigilar

El indicador útil no será el titular del pleno, sino tres cosas concretas. Primero, si el 3GPP estandariza o no una opción adicional junto a MRSS en Boston; esa respuesta define el margen real de los operadores. Segundo, si NGMN y los fabricantes publican datos verificables de impacto en hardware y de coste total de propiedad para las radios ya desplegadas, en lugar de promesas. Tercero, la matriz pública de actualización por software que cada proveedor ofrezca para los productos que vende ahora.

Habrá que esperar después a las cifras de campo: latencia de coordinación del planificador, rendimiento de MRSS frente a una red 6G independiente, interferencia entre tecnologías sobre la misma portadora y coste real a lo largo de un ciclo de renovación. Mientras esas medidas no existan, la pregunta honesta no es «¿cuándo llega el 6G?», sino «¿qué equipo que ya está en el mástil podrá actualizarse sin cambiarlo entero?». El escepticismo, aquí, no va contra la tecnología, sino contra la prisa por venderla.
