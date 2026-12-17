---
title: 'Bitcoin y Ethereum aceleran hacia lo poscuántico: 30.000 millones en movimiento y devnets en marcha'
description: 'Chainalysis cifra en más de 30.000 millones de dólares el BTC salido de direcciones vulnerables en una semana, mientras Ethereum estrena devnets poscuánticos y Bitcoin debate nuevas firmas. Qué está demostrado, qué no y qué métrica vigilar.'
pubDate: 2026-12-17T19:01:09Z
category: crypto
translationKey: pq-bitcoin-ethereum
image: /images/pq-bitcoin-ethereum.png
imageAlt: 'Ilustración neón de dos cadenas de bloques, una cian y otra magenta, protegidas por un candado luminoso y un escudo criptográfico, con ondas cuánticas y acentos ámbar sobre fondo oscuro'
sources:
  - title: 'Cointelegraph — Bitcoin holders moved $30B out of quantum-vulnerable addresses in a week'
    url: 'https://cointelegraph.com/news/bitcoin-holders-moved-30b-out-of-quantum-vulnerable-addresses-in-a-week'
  - title: 'Ethereum Foundation — The post-quantum plan'
    url: 'https://pq.ethereum.org/plan/'
draft: false
---

Entre el 3 y el 10 de diciembre, los poseedores de bitcoin movieron más de 30.000 millones de dólares en BTC desde direcciones con clave pública expuesta a otras más seguras, según Chainalysis. Más de 610.000 transacciones redujeron del 35,9 % al 33 % la proporción de bitcoins en direcciones vulnerables. En paralelo, Ethereum estrena redes de desarrollo poscuánticas y Bitcoin debate nuevas firmas. La advertencia de la NSA del 2 de diciembre aceleró decisiones que llevaban meses en la carpeta.

## Lo que revelan los datos de la semana

Chainalysis sitúa el pico de movimientos en los cuatro días posteriores al aviso de la Agencia de Seguridad Nacional de EE. UU. Los particulares movieron unos 76.400 BTC al día, 7,6 veces su actividad habitual; los exchanges y las instituciones financieras, unos 78.300 BTC diarios, 4,4 veces lo normal. Casi 1.000 millones de dólares eran monedas dormidas desde hacía más de diez años.

Hay dos lecturas fáciles y conviene evitar ambas: ver una huida en masa hacia el oro digital o un movimiento de venta. Los datos apuntan a lo contrario: solo el 3 % del bitcoin rastreado en el grupo de monedas antiguas acabó en exchanges. La mayor parte fueron rotaciones de custodia hacia direcciones nuevas, no liquidaciones. Glassnode cifra todavía en 6,36 millones los BTC con clave pública visible en la cadena, frente a 7,27 millones el 3 de diciembre: el problema se ha reducido, no resuelto.

## Por qué una clave pública expuesta es el eslabón débil

Bitcoin no guarda la clave pública de cada dirección, sino un resumen criptográfico. Cuando el dueño gasta por primera vez las monedas, el protocolo exige revelar la clave pública para validar la firma; desde entonces cualquiera puede verla. Lo mismo ocurre con las claves que firman transacciones pendientes en la mempool.

La seguridad actual depende de que, con una clave pública, derivar la privada sea inviable con ordenadores clásicos. Un ordenador cuántico suficientemente grande podría usar el algoritmo de Shor para resolverlo mucho más rápido. Nadie ha construido una máquina así: los prototipos públicos siguen lejos de la escala y la tolerancia a fallos necesarias. El riesgo inmediato no es un robo mañana, sino la ventana entre emitir una transacción y su inclusión en un bloque. Por eso la advertencia de la NSA, tras los hallazgos de laboratorios de inteligencia artificial, funcionó como una llamada de atención sobre plazos, no como un ataque en curso.

> «El momento sugiere que los poseedores se tomaron la advertencia en serio», señaló Chainalysis.

## Bitcoin: firmas nuevas y un debate de gobernanza

Los desarrolladores de Bitcoin han respondido con propuestas de esquemas de firma resistentes a la cuántica que sustituirían o complementarían las actuales de curva elíptica. La conversación ya no es solo qué algoritmo elegir, sino cómo activarlo sin fracturar la red: cualquier cambio exige consenso entre nodos, mineros y custodios, con un historial de activaciones lentas.

El asunto se complica con las monedas antiguas. Chainalysis recuerda que el mayor caso conocido es el de Satoshi Nakamoto, con unos 1,1 millones de BTC en direcciones vulnerables. Migrarlas no es un trámite: los dueños pueden no existir o no querer mover fondos quietos desde hace años. Una transición poscuántica debe decidir qué ocurre con esas monedas y cuánto se mantiene la compatibilidad con las firmas viejas. Son decisiones de gobernanza, no solo de matemáticas.

## Ethereum: devnets, dos caminos y una fecha

La Fundación Ethereum fija como objetivo tener transacciones resistentes a la cuántica en la red principal durante la primera mitad de 2027. Su hoja de ruta, actualizada el 16 de diciembre, muestra el trabajo en curso:

- `hegota-devnet-0`, activa desde el 14 de diciembre, prueba firmas leanSPHINCS sin agregar en transacciones Frame (EIP-8141), migración de cuentas (EIP-7851 y EIP-8151) y registro de claves (EIP-8483).
- `pq-devnet-2` funcionó con 65.536 validadores para probar la agregación de pruebas; fue sustituida por las versiones 3 y 4 y archivada el 14 de diciembre.
- `pq-devnet-1` ensayó leanXMSS y leanVM en los ocho clientes de consenso; las redes `pq-devnet-5` y `orb-devnet` esperan fecha.

El cuello de botella está en el consenso. Las firmas leanXMSS propuestas son unas 23 veces más grandes que las BLS actuales —unos 2,2 kilobytes frente a 96 bytes— y no se pueden agregar de forma nativa. Para que todos los validadores atesten cada época hace falta leanVM, una pieza que aún se audita. La propuesta PQ Orbit, firmada por Ethlabs el 10 de diciembre, propone no esperar: mantiene Gasper, limita los atestadores por época a los validadores con más participación y una muestra rotatoria, y acepta una seguridad económica temporalmente menor, estimada entre el 60 % y el 80 % de la actual. La alternativa PQ Gasper espera a leanVM. La Fundación abrirá una sesión pública de preguntas en la llamada ACDC del 22 de diciembre.

## Qué cambia para usuarios, custodios y exchanges

Para un usuario con monedas en una dirección cuya clave pública ya es visible, la medida práctica es moverse a una dirección nueva. Es lo que han hecho los grandes tenedores, y lo que anuncian los exchanges: Coinbase prevé completar antes del 19 de enero de 2027 la actualización de seguridad de todo su bitcoin en custodia fría, y Binance trasladará fondos en frío a direcciones sin usar. Rotar direcciones reduce la exposición histórica, pero no elimina el problema: cuando esas monedas se gasten, la clave pública volverá a quedar a la vista.

La lección de la semana es la agilidad criptográfica: poder cambiar algoritmos sin esperar a una emergencia. Es un trabajo de años, no de una semana de titulares.

## La métrica que hay que vigilar

El indicador útil no es el precio ni el número de anuncios, sino tres cifras. Primera, la proporción de BTC en direcciones con clave pública expuesta y su ritmo de descenso. Segunda, cuánto de las monedas dormidas y de la custodia institucional se ha trasladado de verdad a direcciones nuevas. Tercera, el paso de redes de desarrollo a testnet pública y de ahí a especificaciones auditadas en Bitcoin y Ethereum, con fechas verificables. Mientras esas métricas no se muevan, hay preparación razonable ante un riesgo conocido, no una solución cerrada.
