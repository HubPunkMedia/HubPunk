---
title: 'Corea del Sur permitirá probar blockchain en la banca desde enero de 2027: qué exige la exención de separación de redes y por qué deja fuera a las stablecoins'
description: 'La FSC surcoreana eximirá de la regla de separación de redes, dentro del sandbox regulatorio, a las entidades financieras que usen blockchain en transferencias y pagos desde enero de 2027. La revisión comprueba la cadena elegida, la custodia de claves privadas y el control de accesos; prohíbe escribir identificadores y datos de crédito personal en la cadena —aunque estén cifrados o seudonimizados— y obliga a conectar mediante un sistema de interfaz externo. Las stablecoins quedan fuera.'
pubDate: 2026-12-30T16:30:00Z
category: crypto
translationKey: fsc-blockchain-network-separation
image: /images/fsc-blockchain-network-separation.png
imageAlt: 'Ilustración neón en cian, magenta y ámbar sobre fondo oscuro: un libro mayor de bloques luminosos al otro lado de un muro de separación, conectado a los sistemas internos de un banco mediante una pasarela brillante'
sources:
  - title: 'FSC — Regulatory Exemption from Network Separation Available for Use of Blockchain in Innovative Financial Services (comunicado del regulador, 29 de diciembre de 2026)'
    url: 'https://www.fsc.go.kr/eng/pr010101/88483'
  - title: 'crypto.news — South Korea plans to ease banking restrictions for blockchain payments and remittances, 29 de diciembre de 2026'
    url: 'https://crypto.news/south-korea-blockchain-payment-remittance-trials/'
draft: false
---

El 29 de diciembre, la Comisión de Servicios Financieros de Corea del Sur (FSC) anunció que eximirá de la regla de separación de redes a las entidades financieras que quieran usar blockchain en transferencias y pagos. La exención se concederá dentro del sandbox regulatorio y el proceso de designación de servicios financieros innovadores arrancará en enero de 2027. No es un permiso general: cada servicio se revisa caso por caso y las stablecoins quedan fuera. Lo relevante no es la tecnología, sino la arquitectura: qué puede escribirse en la cadena, por dónde pasa la conexión y quién inspecciona el servicio antes de lanzarlo.

## Qué ha anunciado la FSC y qué se queda fuera

El comunicado parte de una obligación vigente: la normativa de supervisión de servicios financieros electrónicos obliga a que los sistemas de procesamiento de información de los departamentos de TI estén físicamente segregados de las redes externas, internet incluida. La exención llegará por la vía de la designación de servicios financieros innovadores, el mecanismo que permite probar un servicio con excepciones limitadas, tras la evaluación existente: la innovación del servicio y la seguridad alternativa que lo sustituye.

La excepción es temporal y acotada. El sandbox surcoreano funciona desde abril de 2019, y una designación no equivale a una autorización general: vale para ese servicio, con sus condiciones, y en principio se limita a dos años, prorrogables por ley. Las stablecoins —emisión, transferencia, pago y remesa— quedan excluidas «esta vez», y el regulador promete revisarlo «en el momento oportuno».

## Por qué la separación de redes era el muro

La regla se aplica desde 2013, tras un presunto ciberataque norcoreano que vulneró los sistemas de TI de varias entidades financieras del país. La respuesta fue el aislamiento: la red interna, donde vive la información de los clientes, no habla con internet. Con el tiempo ese diseño se convirtió en un coste operativo: los datos se movían en dispositivos portátiles, un proceso lento y caro, y las entidades no podían usar IA generativa ni casi ningún software en la nube.

La propia FSC lo reconoció en agosto de 2024, al presentar una hoja de ruta: diez años después, la regla era «una fuente de ineficiencia y un obstáculo para los proyectos de investigación y desarrollo». El blockchain choca con ese muro por una razón: un nodo solo funciona si habla con otros nodos. Si el libro mayor interno no puede tocar la red, la única forma de usar una cadena es sacar los datos a mano. Por eso la exención trata de topología, no de criptografía.

## Qué se puede escribir en la cadena y por dónde pasa la conexión

Las condiciones adicionales delimitan el experimento. Como es difícil modificar o borrar lo registrado en una cadena, la información anotada debe reducirse al mínimo necesario. Y llega la restricción más dura:

> «Los identificadores únicos y la información de crédito personal quedan prohibidos de registrarse directamente en la blockchain, independientemente de su forma (ya esté cifrada, seudonimizada o con hash)».

La frase cierra una puerta que el sector daba por abierta: un identificador con hash sigue siendo un identificador, y la trazabilidad no puede depender de datos personales en un registro inmutable. La segunda condición es de conexión: los sistemas internos —redes y libros contables— deben quedar bloqueados frente a conexiones directas con la red blockchain, y el acceso solo se permite mediante sistemas de interfaz externos dedicados, con controles de seguridad. El libro de referencia se queda dentro; la cadena, fuera, tras una pasarela.

## El examen: seis puntos, registros de acceso y una inspección del FSI

La revisión comprobará las medidas de seguridad alternativas en seis frentes: la idoneidad de la blockchain utilizada, el control de los accesos externos, los métodos de procesamiento de la información, la custodia de las claves privadas, el sistema de detección de fraude y el marco de protección del consumidor. Se suman requisitos operativos: restricción de destinos de acceso y funciones de comunicación, autenticación multifactor y mínimo privilegio, cifrado de los canales y revisión de los registros de acceso.

Además, cada entidad necesita estrategias para prevenir incidentes y reaccionar rápido: notificación a los usuarios en caso de filtración de datos, errores de transacción o interrupciones del servicio, y procedimientos de compensación y recuperación. Antes del lanzamiento comercial, el Instituto de Seguridad Financiera (FSI) revisará en un entorno real los elementos de evaluación de seguridad, las condiciones adicionales y los requisitos de cumplimiento; si lo estima necesario, evaluará también la blockchain elegida.

## Lo que ya está en marcha y lo que no cambia

Las entidades llevan meses ensayando. En abril, Hana Financial Group, POSCO International y Dunamu —el operador de Upbit— firmaron un acuerdo para desarrollar remesas sobre GIWA Chain, la cadena de Dunamu, combinando instrucción de pago y liquidación en un solo proceso. En julio, KB Kookmin Bank anunció que usaría la infraestructura Kinexys de J.P. Morgan para pagos corporativos en dólares en diez países. El regulador cita como referencia los pagos 24 horas de J.P. Morgan, la liquidación con tarjeta de Visa y el fondo tokenizado de BlackRock de marzo de 2024.

Lo que no cambia: los datos de crédito personal no salen de la entidad, las stablecoins siguen fuera y la excepción es por servicio y revocable. El contraste es visible: el 28 de diciembre, Kyobo Life completó pruebas de seguridad de pagos de seguros con stablecoins, con monederos en Solana y Ethereum, mientras el Gobierno prepara reglas de divisas para esos pagos transfronterizos en la segunda mitad de 2027.

## La métrica que hay que vigilar

El indicador no será el comunicado, sino cuatro series que se pueden seguir en las designaciones del sandbox:

- Cuántos servicios se designan en 2027 y con qué alcance (transferencias, pagos, liquidación), no cuántas solicitudes se presentan.
- Qué se escribe en la cadena: si las entidades publican su conjunto mínimo de datos y cómo conciliaron esa prohibición con la trazabilidad.
- Resultados de las inspecciones del FSI: cuántos servicios llegan al mercado y cuántos se quedan en pruebas.
- Si la FSC abre la exención a las stablecoins y si el marco de ciberseguridad permanente que anuncia sustituye la separación de redes.

Si dentro de un año hay pocas designaciones, el cuello de botella no estará en la cadena, sino en la arquitectura de conexión. Si hay muchas, la pregunta será qué ocurre cuando expire el plazo de dos años.
