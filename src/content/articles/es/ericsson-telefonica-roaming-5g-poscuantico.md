---
title: 'Ericsson y Telefónica prueban un roaming 5G «cuántico-seguro» en laboratorio: el mecanismo importa más que el titular'
description: 'Ericsson y Telefónica Germany completaron una prueba de concepto de criptografía poscuántica para roaming 5G en la interfaz N32, con intercambio de claves TLS híbrido y compatibilidad con SEPP convencionales. Es un avance técnico real, pero sigue siendo un ensayo de laboratorio con dos proxies y sin métricas públicas.'
pubDate: 2026-12-22T13:05:00Z
category: networks
translationKey: ericsson-telefonica-pqc-roaming
image: /images/ericsson-telefonica-pqc-roaming.png
imageAlt: 'Ilustración abstracta de dos redes móviles intercambiando claves poscuánticas en roaming: torres celulares cian y magenta a ambos lados de un puente de luz cifrada, con un escudo hexagonal y una llave luminosa en el centro'
sources:
  - title: 'Ericsson — Ericsson and Telefónica Germany achieve interoperable quantum-safe 5G roaming'
    url: 'https://www.ericsson.com/en/press-releases/3/2026/ericsson-and-telefonica-germany-achieve-interoperable-quantum-safe-5g-roaming'
  - title: 'Telecoms.com — Ericsson and Telefónica trial quantum-safe 5G roaming'
    url: 'https://www.telecoms.com/security/ericsson-and-telef-nica-trial-quantum-safe-5g-roaming'
draft: false
---

Ericsson anunció el 21 de diciembre que, junto a Telefónica Germany —la filial alemana de Telefónica, que opera con la marca O2—, ha completado una prueba de concepto de criptografía poscuántica para el roaming 5G. La demostración se realizó el 17 de noviembre en el laboratorio de la operadora y consistió en completar intercambios de claves TLS híbridos, que combinan algoritmos clásicos y poscuánticos, en la interfaz externa por la que se comunican dos redes móviles cuando un abonado viaja. El elemento que protege ese salto es el Security Edge Protection Proxy (SEPP) de Ericsson, situado en el borde de la señalización. El titular habla de roaming «cuántico-seguro»; lo que hay, por ahora, es un banco de pruebas con dos proxies, sin clientes reales ni mediciones públicas de rendimiento.

## Dónde está el eslabón: la interfaz N32

El roaming 5G no consiste en una sola conexión. Cuando un usuario de una operadora visita la red de otra, ambas intercambian señalización a través de la interfaz N32, que en 3GPP se protege con el SEPP: un proxy que autentica y cifra el tráfico entre redes y aplica políticas de seguridad en la frontera. Ese punto es interesante porque es donde termina el control de cada operador: el tráfico ya sale hacia un tercero. Ericsson colocó ahí el experimento e introdujo intercambio de claves poscuántico híbrido en la función SEPP. En la prueba se establecieron dos escenarios: dos SEPP de Ericsson con criptografía poscuántica comunicándose entre sí, y un SEPP poscuántico hablando con otro convencional. Ambos completaron el handshake TLS. La compatibilidad con lo antiguo no es un detalle menor: si lo nuevo solo funcionara contra lo nuevo, encenderlo rompería el roaming con la mayor parte del mundo.

## Por qué ahora: cosechar hoy, descifrar mañana

El motivo que cita la compañía es el «Harvest Now, Decrypt Later»: un adversario graba hoy tráfico cifrado con algoritmos que un ordenador cuántico podría romper en el futuro y lo guarda. Ericsson sitúa la llegada masiva de la computación cuántica en los próximos cinco a diez años, una estimación de la industria y no un hecho establecido. Con esa horquilla, proteger el tráfico poscuántico deja de ser una urgencia de mañana y se convierte en una decisión de arquitectura que hay que empezar a tomar hoy, sobre todo en enlaces que transportan identificadores de abonado y datos de señalización. Los algoritmos ya existen: el NIST publicó en 2024 los estándares de retícula ML-KEM y ML-DSA, y navegadores y grandes nubes llevan meses desplegando híbridos en TLS. La novedad aquí es llevarlo al roaming entre operadores, un tramo más lento de mover porque cada salto depende de que dos compañías distintas y sus proveedores estén de acuerdo.

## Híbrido, interoperable y por fases

El diseño del ensayo es deliberadamente conservador. En vez de sustituir la criptografía clásica por la poscuántica, Ericsson combina ambas en el intercambio de claves: si un algoritmo falla o se debilita, el otro sigue protegiendo la sesión. Es la misma lógica de los híbridos que ya se usan en HTTPS. La segunda decisión es mantener un SEPP capaz de hablar con pares que aún no han migrado, porque los operadores no cambiarán todos a la vez. Ericsson dice que el enfoque es software y que puede introducirse de forma progresiva en la arquitectura existente, empezando por el SEPP, y que prepara más casos de uso y pruebas con otras operadoras. También recuerda que la expectativa del sector es que 5G se actualice para soportar criptografía poscuántica y que 6G nazca con soporte completo desde su primera versión. Eso último es una previsión, no un calendario normativo aprobado.

> «La computación cuántica tiene el potencial de cambiar fundamentalmente el panorama de la ciberseguridad, lo que significa que tenemos que empezar a preparar las redes hoy», dijo Henrik Jardle, responsable de la línea de soluciones Packet Core de Ericsson.

## Lo que el anuncio no demuestra

Un laboratorio no es una red comercial y un comunicado no es una auditoría. La prueba se hizo en un entorno controlado con dos implementaciones de un solo fabricante; no hay datos de cuántos SEPP de otros proveedores interoperan ni de cómo se comporta la solución con operadores que usan sistemas distintos. Tampoco se publican cifras de latencia, consumo de CPU o tasa de handshakes fallidos en una interfaz que, en horas punta, sostiene miles de sesiones. Ericsson no detalla qué algoritmos concretos emplea el híbrido ni si usa ML-KEM, aunque el NIST lo deja como referencia. Y el alcance es limitado: protege señalización de roaming entre operadores, no el plano de usuario ni la radio, y no arregla la seguridad de extremo a extremo del teléfono. Por último, el «cuántico-seguro» del titular describe resistencia frente a un atacante futuro; no consta ningún adversario capaz de romper TLS hoy. El riesgo real es de almacenamiento y paciencia, no de un ataque inminente.

## Las métricas que hay que vigilar

El anuncio tiene valor como señal de por dónde empieza la migración: por las fronteras donde el tráfico sale de casa, y con híbridos para no romper lo que ya funciona. Para medir si eso se convierte en algo más que una nota de prensa, conviene seguir cuatro indicadores:

- Si el híbrido de Ericsson acaba especificado en 3GPP y con qué algoritmos nombrados, no solo en un comunicado.
- Cuántos operadores despliegan SEPP con criptografía poscuántica en producción y cuántos acuerdos de roaming lo usan de verdad.
- Latencia y tasa de éxito de los handshakes en N32 con tráfico real, comparadas con las cifras actuales.
- Si aparece una medición independiente, académica o de un regulador, que confirme interoperabilidad entre fabricantes.

Leer el anuncio como «el 5G ya es cuántico-seguro» es confundir un banco de pruebas con una red. La pregunta honesta no es si Ericsson y Telefónica pueden hacerlo en el laboratorio, sino cuándo un cliente real que aterriza en otro país se conectará a través de un SEPP poscuántico sin que nadie note una caída.
