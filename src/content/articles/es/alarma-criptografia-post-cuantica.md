---
title: 'La alarma poscuántica: la NSA, ocho tecnológicas y un desplome que no demuestra nada'
description: 'Entre el 1 y el 3 de diciembre, Anthropic reveló un hallazgo criptográfico, la NSA pidió acelerar la migración poscuántica y bitcoin cayó más del 5%. Qué se sabe, qué no y qué métrica separa el aviso serio del pánico.'
pubDate: 2026-12-04T07:01:28Z
category: quantum
translationKey: pqc-alarm
image: /images/pqc-alarm.png
imageAlt: 'Ilustración de una llave criptográfica cian que se fractura bajo un haz magenta sobre fondo oscuro, rodeada de nodos de una cadena de bloques y un candado luminoso'
sources:
  - title: 'CISA — Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities'
    url: 'https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities'
  - title: 'Reuters — Crypto prices sink as US tech companies sound quantum-security alarm'
    url: 'https://www.reuters.com/legal/government/crypto-prices-sink-us-tech-companies-sound-quantum-security-alarm-2026-12-03/'
---

El 1 de diciembre, Anthropic anunció que un modelo interno de Claude había encontrado una vía para atacar un problema matemático de décadas de antigüedad, crítico para la criptografía poscuántica, y aclaró que el hallazgo no supone una amenaza inmediata. Al día siguiente, la Agencia de Seguridad Nacional de EE. UU. (NSA) publicó una advertencia en la que pedía a las organizaciones acelerar la migración a la criptografía poscuántica. Ese mismo miércoles, Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI y Oracle firmaron una declaración conjunta de apoyo a esa migración. El jueves, bitcoin cayó más del 5 % hasta rondar los 56.000 dólares, cerca de un mínimo de dos años, y el valor total del mercado cripto se situó por debajo de los dos billones. En tres días, un aviso técnico se convirtió en un movimiento de mercado.

## La secuencia de tres días

Conviene separar las piezas, porque no dicen lo mismo. El hallazgo de Anthropic, difundido el lunes, se presentó como un resultado de investigación con impacto práctico limitado; la propia empresa y criptógrafos externos lo describieron así. La advertencia de la NSA llegó después y fue más ambiciosa en el tono: según la agencia, las revelaciones de laboratorios de inteligencia artificial, junto a las preocupaciones ya existentes sobre la computación cuántica, «presentan una amenaza significativa para los sistemas criptográficos que protegen información sensible». La misma jornada, un comunicado conjunto del despacho del Director Nacional de Cibernética, la NSA y la agencia CISA matizó que la evaluación actual es que los avances recientes «no presentan una amenaza inmediata y generalizada».

Esa tensión —amenaza significativa, pero no inmediata— es la clave de todo. La declaración de las ocho tecnológicas no aportó detalles técnicos nuevos: respaldó la guía del Gobierno de EE. UU. para adoptar los estándares poscuánticos del NIST y «acelerar la migración cuanto antes». El mercado leyó el conjunto como una señal de urgencia y vendió activos cuyo valor depende de que sus claves sigan siendo privadas.

## El mecanismo: por qué el precio se mueve antes que la criptografía

La mayoría de las cadenas de bloques usa criptografía de curva elíptica para generar claves y firmas digitales. Con un ordenador convencional, derivar la clave privada a partir de la pública es inviable; con un ordenador cuántico suficientemente grande y tolerante a fallos, en teoría dejaría de serlo. Eso permitiría falsificar firmas y autorizar transacciones ajenas. En una red pública, además, no hay banco que revierta el cargo: la transacción es irreversible.

Pero hay dos matices que el titular suele omitir. Primero, los ordenadores cuánticos públicos conocidos siguen siendo demasiado pequeños y frágiles para romper la criptografía actual. Segundo, el riesgo más realista a corto plazo no es el robo inmediato, sino la recolección de datos cifrados hoy para descifrarlos cuando la máquina llegue: el patrón conocido como «cosechar ahora, descifrar después». Para secretos con larga vida útil, ese reloj ya corre; para saldos en una cadena de bloques, el ataque requiere una capacidad que aún no existe.

> «No lo ignoren. No lo subestimen. Sí, nos informaron de algo. Sí, es importante. No, todavía no podemos darles todos los detalles», escribió el consejero delegado de Cloudflare, Matthew Prince.

## Lo que se sabe y lo que no

El punto más incómodo es la opacidad. No se ha publicado qué encontraron exactamente los laboratorios de IA, ni se ha demostrado un ataque práctico contra la criptografía que usa bitcoin. Anthropic describió su resultado como de impacto limitado; la NSA habló de descubrimientos no especificados; y algunos criptógrafos interpretaron el aviso como señal de que hay hallazgos aún sin divulgar. Puede ser prudencia legítima o puede ser una comunicación que mezcla investigación, política y gestión de crisis. Sin el documento técnico, no hay forma de distinguirlo desde fuera.

Por eso conviene resistir dos exageraciones simétricas. La primera es creer que bitcoin se rompe mañana. La segunda es despachar el aviso como ruido. Lo que la evidencia sostiene hoy es más modesto: existe una dirección de riesgo conocida desde hace años, hay indicios de que la IA acelera la criptoanalítica, y las agencias piden prepararse antes, no después. Eso es compatible con que no haya un ataque inminente.

## Migrar no es actualizar una aplicación

La criptografía poscuántica no es un parche que se instala: es un cambio de algoritmos en toda la pila. El NIST ya publicó sus estándares —ML-KEM para el intercambio de claves, ML-DSA y SLH-DSA para firmas— y los navegadores han empezado a desplegar intercambios híbridos que combinan curvas clásicas con poscuánticas. Para la web es un problema de ingeniería grande pero acotado. Para una cadena de bloques es más difícil, porque las claves públicas quedan expuestas en la propia cadena y cambiar el esquema de firmas exige coordinar nodos, carteras, custodios y usuarios.

Hay tres frentes que importan:

- Las carteras y los custodios, que deben generar y rotar claves con esquemas nuevos sin perder fondos.
- La gobernanza de cada red, que debe decidir cómo migrar cuentas antiguas y qué hacer con las que nunca se actualicen.
- Los puentes y contratos, donde una firma débil puede comprometer fondos ajenos al usuario que la emite.

Añádase el problema de la «agilidad criptográfica»: muchos sistemas tienen algoritmos fijados en el código o en los equipos. La migración real se mide en años, no en semanas. Por eso algunos reguladores ya fijan hitos tempranos; el Reino Unido, por ejemplo, recomienda completar la migración inicial hacia 2031, aunque esta semana tanto el gobierno británico como la agencia cibernética alemana dijeron que no ven una amenaza inmediata.

## La métrica que hay que vigilar

El indicador útil no es el porcentaje que cae bitcoin un jueves, sino la criptografía publicada y reproducible. Vigilen tres cosas. Primero, si aparece un documento técnico que describa el hallazgo de IA y si un tercero independiente lo reproduce; sin eso, el aviso es una caja negra. Segundo, si alguien demuestra un ataque práctico contra los esquemas que usan las cadenas de bloques —la curva elíptica secp256k1, RSA— y en qué condiciones de tamaño de máquina. Tercero, la adopción medible: qué proporción del valor en cadena está en carteras con firmas poscuánticas o híbridas, y cuántos proveedores ofrecen rotación de claves sin custodia centralizada.

Mientras esas cifras no existan, la pregunta honesta no es «¿es bitcoin seguro?». Es «¿qué evidencia nueva hay y quién puede verificarla?». Un desplome del 5 % no responde a esa pregunta; un trabajo reproducible, sí.
