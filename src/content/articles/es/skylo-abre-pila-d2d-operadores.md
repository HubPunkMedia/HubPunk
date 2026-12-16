---
title: 'Skylo abre su pila D2D completa a los operadores: el satélite como extensión de la red, no como rival'
description: 'La empresa californiana pone a disposición comercial su pila completa de directo a dispositivo: radio para NB-NTN y 5G NR-NTN, núcleo 5G propio, pasarela multioperador, tarificación y certificación. El anuncio tiene sustancia, pero las cifras son suyas; la prueba será si los operadores la usan fuera del modo emergencia.'
pubDate: 2026-12-16T13:05:00Z
category: networks
translationKey: skylo-d2d-telco-stack
image: /images/skylo-d2d-telco-stack.png
imageAlt: 'Ilustración de un móvil en primer plano que lanza un haz cian hacia una constelación de satélites magenta y cian sobre una ciudad nocturna, con torres de telefonía en penumbra'
sources:
  - title: 'SDxCentral — Skylo launches full-stack D2D service'
    url: 'https://www.sdxcentral.com/news/skylo-launches-full-stack-d2d-service/'
  - title: 'Telecoms Tech News — Skylo opens full direct-to-device telco stack to carriers'
    url: 'https://www.telecomstechnews.com/news/skylo-opens-full-direct-to-device-telco-stack-to-carriers/'
draft: false
---

El 15 de diciembre, Skylo Technologies anunció la disponibilidad comercial de su pila completa de directo a dispositivo (D2D): el conjunto de radio, núcleo de red, tarificación, certificación y operación que permite a un operador móvil conectar teléfonos, relojes y sensores a satélites cuando no hay cobertura terrestre. La empresa californiana, fundada en 2017, deja de vender solo enlaces de mensajería y pasa a ofrecer el equivalente a un operador móvil virtual en el cielo, gestionado como servicio. El anuncio es concreto en arquitectura y vago en resultados; conviene separar lo comprobable de lo que solo asegura el proveedor.

## Qué se pone a la venta

Hasta ahora Skylo operaba como mayorista de red no terrestre (NTN): ponía en contacto operadores y constelaciones. La pila que ahora comercializa añade piezas propias en cada capa del sistema. Según la compañía, incluye:

- Una unidad de radio que soporta enlaces NB-NTN —el estándar de bajo consumo para mensajería y dispositivos pequeños— y 5G NR-NTN, la variante de banda ancha satelital de la nueva radio 5G, con capacidad para hasta 256 portadoras sobre servidores comerciales estándar.
- Un núcleo 5G desarrollado internamente y una pasarela de red de núcleo multioperador (MOCN) ya en servicio, según Skylo, transportando tráfico real.
- Motor de tarificación que liquida el tráfico satelital con cada operador según los estándares que ese operador usa, a partir de los registros de uso del dispositivo.
- Operación 24 horas con un centro de gestión siguiendo al sol, interceptación legal, alertas de emergencia y cumplimiento normativo por país.
- Programa de certificación de chipsets, módulos y dispositivos terminados, con partners como Qualcomm y Samsung, para que funcione en teléfonos y relojes corrientes sin hardware nuevo.

Skylo sostiene que su red cubre seis constelaciones satelitales, suma más de 20 integraciones de operadores y está autorizada en más de 41 países, con supervisión continua de servicio sobre unos 72 millones de kilómetros cuadrados. Cifras de la empresa, sin auditar.

## La pieza clave: la pasarela MOCN

El componente técnicamente más interesante es la pasarela multioperador, porque resuelve un problema comercial antes que uno de radio. Cuando varios operadores comparten el mismo satélite, alguien tiene que identificar qué tarjeta SIM está pidiendo conexión, aplicar las reglas de su operador de origen, enrutar el tráfico a la red correcta y emitir un registro de facturación para cada uno, manteniendo separados los datos. La pasarela MOCN hace ese trabajo: los abonados de distintos operadores se conectan a la misma capacidad satelital, pero el teléfono sigue mostrando el nombre de su operador habitual.

El mecanismo es una extensión de lo que ya se hace en radio terrestre, donde dos operadores comparten emplazamientos y espectro mediante redes de acceso y núcleo compartidos. En el enlace espacial implica que el operador no cede su identidad ni su cliente al proveedor satelital. Parth Trivedi, consejero delegado y cofundador de Skylo, lo resume así en Telecoms Tech News:

> «Construir una red móvil es difícil. Integrar el satélite como parte de ella es aún más difícil. Para los operadores, eso significa que el satélite pasa a ser una función de su red, no un rival».

La arquitectura también busca soberanía: Skylo dice que la mayor parte de su red está virtualizada y puede desplegarse en país o en región, de modo que el núcleo o la pasarela residan donde lo exija la normativa local. De ahí su interés por gobiernos con constelaciones estatales propias que quieran subcontratar la operación.

## Del SOS al uso ordinario

El punto interesante del anuncio no es técnico, sino de posicionamiento. El D2D ha nacido como función de rescate: el teléfono se engancha al satélite cuando no hay absolutamente nada de cobertura. Trivedi quiere que eso cambie. En declaraciones a SDxCentral, afirma que el objetivo es que el D2D funcione también donde hay «una o dos barras» en lugar de cero, y que tiene que convertirse «en algo más que un producto de seguro». Su promesa de cambios «en cuestión de horas, no de semanas o meses» apunta a convertir el satélite en una capa más de la red móvil.

La ambición es razonable y, a la vez, el obstáculo es de radio. El propio Trivedi enumera los problemas: cambiar de constelación, garantizar traspasos sin cortes, conservar espectro y capacidad y hacer que el conmutado sea predecible. Hoy un móvil solo se conecta a un satélite cuando está fuera del alcance de la red terrestre, un diseño conservador que evita penalizar la batería y la calidad. Llevar el D2D a zonas con una o dos barras obliga a decidir constantemente cuándo conviene saltar al cielo, con latitudes, ángulos y presupuestos de enlace mucho más exigentes. Anunciar la capacidad comercial de la pila no resuelve esa ecuación.

## Qué significa para el mercado

La nota cambia la competencia en la capa mayorista de D2D. Hasta ahora convivían tres modelos: operadores que ceden su marca a constelaciones de terceros, operadores que integran el satélite como función nativa y satélites que venden directamente al consumidor. Skylo se coloca en el segundo, y lo ofrece llave en mano: la empresa no vende planes ni compite por los clientes del operador, según su consejero delegado. Ese discurso busca desactivar la objeción principal de las telecos: perder el control del abonado.

También responde a la presión regulatoria por la cobertura universal y a la carrera de las constelaciones dedicadas a D2D. El riesgo de las pilas «de extremo a extremo» es la integración: cuantas más piezas propias se imponen —radio, núcleo, pasarela, tarificación—, mayor es el coste de cambiar de proveedor y la dependencia de un solo intermediario. Los operadores que ya rechazan depender de un fabricante único en radio o en núcleo tendrán que decidir si lo aceptan en el tramo satelital.

## La métrica que hay que vigilar

El anuncio no da precios, ni acuerdos nuevos, ni rendimiento medido por terceros: las 20 integraciones, 41 países y seis constelaciones describen el negocio previo, no el nuevo producto. La métrica útil no será cuántos operadores firman, sino cuántos pasan de activar el D2D solo en modo emergencia a usarlo de forma ordinaria con una o dos barras. Habrá que vigilar la proporción de tráfico fuera del «cero barras», la tasa y latencia de traspasos entre constelaciones, la capacidad por haz en horas punta y la tarifa mayorista frente al ingreso extra. Skylo afirma que su pasarela MOCN ya transporta tráfico real; el siguiente dato será si ese tráfico se multiplica o se queda en el seguro de rescate que la propia empresa dice querer superar.
