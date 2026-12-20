---
title: 'Bruselas obliga a bloquear webs en el propio DNS: Cloudflare y Cisco se retiran de Bélgica, Google se queda y filtra'
description: 'Un tribunal de Bruselas ordena a Cloudflare, Cisco y Google bloquear dominios piratas en sus resolvers DNS públicos, con multas de 100.000 euros al día. Cloudflare deja de responder a direcciones IP belgas el 9 de enero y Cisco cerró OpenDNS el 17 de diciembre; Google mantiene 8.8.8.8, filtra mientras recurre y expone la diferencia entre retirarse y cumplir.'
pubDate: 2026-12-20T07:05:00Z
category: networks
translationKey: belgium-dns-blocking-resolvers
image: /images/belgium-dns-blocking-resolvers.png
imageAlt: 'Ilustración de un resolver DNS como nodo central cian y magenta sobre fondo oscuro, rodeado de dominios iluminados; una barrera corta las consultas de dos resolvers mientras un tercero filtra nombres con un escudo'
sources:
  - title: 'Cloudflare Blog — Cloudflare’s forced withdrawal of 1.1.1.1 from Belgium'
    url: 'https://blog.cloudflare.com/1111-withdrawal-from-belgium/'
  - title: 'TorrentFreak — Google Appeals Belgian Pirate DNS Blocking Order, Keeps 8.8.8.8 Online'
    url: 'https://torrentfreak.com/google-appeals-belgian-pirate-dns-blocking-order-keeps-8-8-8-8-online/'
draft: false
---

Una orden judicial belga ha metido a un resolver DNS en la misma categoría que un operador de telecomunicaciones: la de intermediario obligado a bloquear. El tribunal de empresa francófono de Bruselas, a petición de los titulares de derechos DAZN y The 12th Player, exige a Cloudflare, Cisco y Google que dejen de traducir a direcciones IP los dominios de webs de fútbol pirata. La multa por incumplir es de 100.000 euros por día, con un techo de 20 millones por empresa y solo en jornadas con partidos de DAZN en directo. Las tres han recurrido, pero han tomado caminos opuestos: dos se marchan de Bélgica antes que filtrar y la tercera se queda, bloquea y litiga. La noticia no es la piratería: es hasta dónde se puede pedir que filtre la infraestructura básica de Internet.

## Qué dice la orden y hasta cuándo

El origen es una resolución de marzo de 2025 dictada sin que Cloudflare participara en el proceso y notificada en abril. Durante más de un año la compañía ha presentado informes periciales para intentar demostrar que no debe reorganizar un resolver público como 1.1.1.1 para bloquear contenidos. La resolución del 20 de agosto confirmó en lo esencial la orden anterior y dejó en pie la obligación de bloquear con multas coercitivas. Los 100.000 euros diarios contarían en enero, una vez agotado el periodo de tres meses para implementar los bloqueos, y solo se devengan en días con retransmisiones de DAZN. El tope es de 20 millones por compañía.

Los plazos varían: Cloudflare fijó el 2 de enero y lo retrasó al 9 de enero de 2027, «para dar más tiempo a prepararse» y tras conversaciones con DAZN. Google confirmó el 16 de diciembre que también recurre; el 18 se supo que mantiene su servicio y bloquea mientras el caso siga abierto.

## Qué se le pide exactamente a una tubería

Un resolver DNS convierte un nombre en la dirección IP del servidor que hay detrás. Los resolvers públicos de Cloudflare, Google, Cisco o Quad9 son infraestructura global, diseñada para responder rápido a cualquiera y para no saber quién pregunta. Esa arquitectura es justo lo que el tribunal quiere modificar: filtrar por país una lista concreta de nombres.

La diferencia con los operadores de acceso es clave. Un proveedor de Internet belga es una empresa local, alcanzable por la justicia y acostumbrada a bloquear por orden judicial. Un resolver público es un servicio planetario al que se pide atender a un país de forma distinta que al resto. Cloudflare sostiene que hacerlo exige reescribir el servicio entero, más complejo que retirarse de un mercado. Quien no cambie de configuración lo notará sin aviso: si su router reenvía las consultas a 1.1.1.1, los nombres dejarán de resolverse y las aplicaciones fallarán sin explicación.

## Tres respuestas para un mismo dilema

- **Cloudflare:** dejará de responder a clientes con IP geolocalizada en Bélgica el 9 de enero de 2027 con un error DNS. Las imprecisiones de geolocalización pueden afectar a usuarios del norte de Francia o del sur de los Países Bajos. Zero Trust y WARP no se ven afectados.
- **Cisco:** retiró OpenDNS para Bélgica el 17 de diciembre. También ha recurrido.
- **Google:** recurrió el 16 de diciembre, mantiene 8.8.8.8 activo y se declara «capaz y dispuesta» a cumplir mientras espera. Su política de DNS ya contempla órdenes judiciales o gubernamentales en Australia, Bélgica, Francia, India, Italia y Portugal.

La tercera vía es la que más dice del negocio. Google no muestra página de advertencia: rechaza la consulta y devuelve una respuesta DNS que explica el motivo y enlaza al aviso judicial. El navegador no enseña ese detalle, así que el usuario percibe un fallo. Es un modelo ya probado en Francia durante la salida de Quad9. Cumplir sin impedir, filtrar sin avisar y seguir disponible para el resto de dominios.

## El coste de marcharse

Cloudflare publica sus datos de uso de 1.1.1.1 en Bélgica: hogares de todos los grandes proveedores, y redes de organismos públicos, hospitales, universidades, ferrocarril, energía, bancos e instituciones europeas. No puede avisar a nadie: el servicio está construido para no identificar a sus usuarios; solo ve las redes que le envían consultas. Por eso ha avisado al Centro de Ciberseguridad de Bélgica y recomienda comprobar si el dispositivo usa 1.1.1.1 y cambiarlo.

Subraya el caso de los aparatos difíciles de tocar: routers, termostatos y sensores que salen de fábrica con un resolver público en el firmware y que su dueño no sabe reconfigurar. Sin actualización del fabricante, pueden quedarse sin resolver nombres hasta que alguien los sustituya. La preocupación es razonable, aunque también es la de quien defiende su producto. DAZN insiste en que ni ella ni el tribunal pidieron la salida; fue decisión de Cloudflare.

> «Expulsar del mercado resolvers fiables, seguros y respetuosos con la privacidad perjudica a los usuarios de Internet mientras hace poco o nada por prevenir la piratería en línea», ha escrito Cloudflare.

## Un bloqueo que se rodea con un ajuste

Conviene medir el mecanismo antes de aceptar el dramatismo. El bloqueo DNS actúa en la primera consulta y depende de que el usuario use el resolver que la justicia tiene a tiro. Cambiar la configuración del router, activar un resolver cifrado en el navegador o usar una VPN deja la orden sin efecto: los sitios siguen accesibles y el filtro es fácil de esquivar, como resume el medio que sigue el caso. Las webs piratas, además, rotan de dominio más rápido de lo que crecen las listas judiciales.

Para los titulares, la orden ha logrado algo distinto: que dos de los tres grandes resolvers dejen de servir a un país entero. Quad9 cerró en Francia por una orden parecida en noviembre y una sentencia alemana rechazó un bloqueo equivalente: los tribunales no están alineados. Bélgica no es un caso aislado, es un precedente para otros pleitos.

## La métrica que hay que vigilar

El 9 de enero de 2027 es la cita medible: si 1.1.1.1 deja de responder a direcciones belgas, cuántos operadores y dispositivos quedan afectados y si hay incidencias en servicios públicos. Desde ahí, tres indicadores. Primero, si la apelación suspende multas o bloqueo hasta el fondo. Segundo, si Google publica qué dominios filtra, y con qué errores, o eso queda solo en las respuestas DNS. Tercero, si el modelo se replica en otros países; entonces el dato relevante ya no será cuántas webs proliferan, sino cuántos resolvers confiables quedan en cada jurisdicción.
