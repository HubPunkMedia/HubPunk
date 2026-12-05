---
title: 'EE. UU. prohíbe el peering BGP por primera vez: el caso RETN y una orden de alcance global'
description: 'La BIS del Departamento de Comercio prohibió el 27 de noviembre a RETN intercambiar tráfico con redes estadounidenses: es la primera vez que Washington veta el enrutamiento BGP, el peering gratuito y las conexiones en puntos de intercambio. El texto se extiende a las personas estadounidenses en todo el mundo y deja tres semanas para desconectar.'
pubDate: 2026-12-05T07:01:23Z
category: networks
translationKey: retn-bgp-ban
image: /images/retn-bgp-ban.png
imageAlt: 'Ilustración de una red de fibra global con una sesión BGP cian cortada por una barrera magenta sobre fondo oscuro, mientras rutas alternativas rodean el bloqueo por nodos intermedios'
sources:
  - title: 'Federal Register — Notice of Final Determination: Case No. ICTS-2025-006, RETN US LLC'
    url: 'https://www.federalregister.gov/documents/2026/12/01/2026-24367/notice-of-final-determination-case-no-icts-2025-006-retn-us-llc'
  - title: 'Light Reading — RETN faces ''unprecedented'' ban on US operations'
    url: 'https://www.lightreading.com/optical-networking/retn-faces-unprecedented-ban-on-us-operations'
draft: false
---

El 27 de noviembre de 2026, el viernes posterior a Acción de Gracias, la Oficina de Industria y Seguridad (BIS) del Departamento de Comercio prohibió a RETN, un operador de fibra con sede en Londres, intercambiar tráfico con redes estadounidenses. La orden, publicada en el Registro Federal el 1 de diciembre (caso ICTS-2025-006) y reforzada por la FCC, es la primera vez que Washington prohíbe explícitamente el enrutamiento BGP, el peering sin pago y las conexiones en puntos de intercambio. No es una multa: es una orden de desconectar y desmontar equipo antes del 1 de enero de 2027, con las navidades de por medio.

## Qué prohíbe exactamente

La determinación cubre cuatro bloques: conectividad a Internet «mediante infraestructura de red de larga y corta distancia», que incluye tránsito IP, peering, acceso remoto a puntos de intercambio (IX) y enrutamiento BGP; redes privadas y transporte punto a punto; interconexión de centros de datos y nubes, con la coubicación a la cabeza; y mitigación de denegación de servicio (DDoS) y filtrado de tráfico. Se aplica a RETN US LLC «junto con todas sus filiales, subsidiarias y matrices», y a sus sucesores.

El detalle decisivo es gramatical: la orden veta las transacciones «en Estados Unidos o con personas estadounidenses». Esa segunda mitad convierte una medida territorial en una regla global: no importa dónde esté el router, sino quién lo controla. Tampoco exige que haya dinero de por medio; el peering gratuito queda incluido. Desde el 1 de enero, RETN debe cesar las transacciones cubiertas y retirar el equipo instalado en redes estadounidenses, directa o indirectamente.

## El alcance extraterritorial

Por eso la orden no echa a RETN de Estados Unidos: echa a las redes estadounidenses de cualquier interconexión con RETN en el mundo. Una plataforma, un proveedor de nube o una operadora de nivel 1 incorporada en EE. UU. no podrá mantener sesiones BGP con el AS9002 ni en intercambios neutrales de Londres, Fráncfort o Ámsterdam, y aunque el peering sea gratuito. En los IX con servidores de rutas multilaterales, eso exige filtros por ruta de AS antes del plazo.

Jonathan Hjembo, de TeleGeography, lo resumió así: la medida no solo expulsa a RETN de EE. UU., sino que expulsa a las redes estadounidenses de sus acuerdos con RETN en todas partes. BGP no entiende de nacionalidades; cumplir obliga a filtrar el AS9002 en cada política de rutas, y cualquier red que dependa en exclusiva de RETN para llegar a Internet desaparecerá de las redes y CDN estadounidenses. Las operadoras no estadounidenses sí pueden seguir intercambiando tráfico con RETN, de modo que los paquetes no se bloquean: se desvían por transitarios intermedios, con más latencia, coste y menos visibilidad de la ruta.

## Por qué RETN y por qué sin explicaciones

La base legal es la Orden Ejecutiva 13873 sobre la cadena de suministro de tecnologías de la información. La BIS concluye que las transacciones con RETN plantean riesgos «indebidos e inaceptables» de sabotaje o subversión, pero la versión pública no detalla la prueba. RETN es británica, fundada en 2003 por ingenieros rusos; su negocio original fueron corredores terrestres de fibra entre Europa y Asia atravesando Rusia y Kazajistán, como la ruta TRANSKZ. En 2024 se reorganizó para separar sus filiales rusas y bielorrusas, y sostiene que todos sus accionistas y directivos son ciudadanos británicos o de la UE y que cumple las sanciones.

Lo incómodo es que la regla ICTS no exige que la empresa esté incorporada en un «adversario extranjero» designado: la BIS evalúa propiedad, control operativo, vínculos históricos y exposición física. Eso le permite alcanzar a un operador de Londres si considera que su dependencia de rutas que cruzan Rusia es un riesgo estructural. Es defendible en seguridad nacional y, a la vez, un precedente enorme: cualquier red con capital o rutas en jurisdicciones sensibles queda expuesta al mismo rasero, sin que la transparencia sea parte del trámite.

## Un calendario imposible

El calendario agrava el problema. RETN debía notificar por escrito a sus clientes estadounidenses el 2 de diciembre a medianoche, entregar copia a la BIS el 3 y cesar todas las transacciones el 1 de enero de 2027 a las 00:00, con el informe de cumplimiento diez horas después. Son cinco semanas, la mayoría dentro del período en que las operadoras congelan cambios por vacaciones.

RETN minimiza el impacto comercial: solo un número limitado de clientes estadounidenses está afectado, su tráfico en EE. UU. alcanza un pico de 410 Gbit/s (93% peering) y alquila cuatro enlaces transatlánticos de 100G y uno transpacífico de 100G. CAIDA lo sitúa como el undécimo mayor backbone del mundo y el tercero registrado en Europa. Aun así, el 3 de diciembre demandó en el Distrito de Columbia para pedir una medida cautelar, y el 4 su consejero delegado, Tony O'Sullivan, denunció el alcance global:

> «Es un movimiento sin precedentes que pretende cambiar el enrutamiento y la interconexión de Internet, ya sea por el impacto legal de la orden o por el efecto disuasorio que ejerce sobre la interconexión legal en todo el mundo».

La FCC añadió a RETN a su lista de servicios prohibidos el 2 de diciembre, lo que refuerza la presión, aunque los tribunales podrían frenarla.

## La excepción de los cables submarinos

Una nota al pie excluye la infraestructura de cables submarinos regulada por la FCC, de modo que la orden se concentra en el transporte terrestre, la coubicación, los intercambios y el tránsito de capa 3. El vidrio bajo el mar queda, en principio, fuera del golpe; lo que se corta es el encaminamiento que lo aprovecha. Para el usuario, un cable sin rutas es un tubo caro; para los abogados, marca la frontera entre lo que la BIS cree poder regular y lo que deja a la FCC.

## La métrica que hay que vigilar

No será decisivo el comunicado, sino la tabla de rutas. Tres cifras dirán si esto es una sacudida seria o un gesto simbólico: cuántas rutas hacia el AS9002 siguen visibles en los recolectores públicos —RIPE RIS y RouteViews— desde puntos de observación estadounidenses; cuánto suben la latencia y el coste de los caminos que rodean la prohibición por terceros países; y si el tribunal concede la suspensión antes del 1 de enero. Si las rutas reaparecen con un salto extra, la orden habrá reordenado Internet más de lo que lo ha apagado. Si desaparecen del todo, habremos aprendido que una decisión ejecutiva basta para reescribir la tabla de rutas global, y que el próximo destinatario no tiene por qué ser un operador mediano con acento británico.
