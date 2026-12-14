---
title: 'India vincula cada cuenta de mensajería a su SIM: altas nuevas desde el 1 de enero y un cierre gradual para el resto'
description: 'El Gobierno de la India exige que las aplicaciones de mensajería creen cuentas nuevas solo con la SIM registrada en el teléfono desde el 1 de enero de 2027 y verifiquen automáticamente las existentes, con restricciones por fases y cierre de sesión si no cumplen. El mecanismo, los plazos y lo que aún no se ha publicado.'
pubDate: 2026-12-14T13:02:00Z
category: networks
translationKey: india-sim-binding-messaging
image: /images/india-sim-binding-messaging.png
imageAlt: 'Ilustración de un teléfono cian con una tarjeta SIM magenta insertada, conectado a burbujas de mensajería, un candado y un monitor enlazados por líneas neón sobre fondo oscuro'
sources:
  - title: 'Ministry of Communications (PIB) — SIM binding directions to messaging app providers effective from 1.1.2027'
    url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2348812&reg=48&lang=1'
  - title: 'Reuters / Channel NewsAsia — India tightens SIM-binding rules for messaging apps like WhatsApp in new setback'
    url: 'https://www.channelnewsasia.com/business/india-tightens-sim-binding-rules-messaging-apps-whatsapp-in-new-setback-6712096'
draft: false
---

El Departamento de Telecomunicaciones (DoT) de la India cerró el 12 de diciembre las reglas que obligarán a las aplicaciones de mensajería a comprobar que la SIM asociada a cada cuenta está físicamente en el teléfono. La fecha clave es el 1 de enero de 2027: desde entonces solo podrán crearse cuentas nuevas con la SIM vinculada. Las existentes se verificarán de forma automática, con avisos, restricciones progresivas y, como último recurso, el cierre de sesión. El anuncio llega dos días después de que el Gobierno retirara la parte más dura de su propuesta y deja tres semanas a las plataformas.

## Un mandato en dos velocidades

El DoT había dado a los principales proveedores hasta el 31 de diciembre de 2026 para implantar la vinculación. Para altas nuevas, la regla es binaria: desde el 1 de enero, una cuenta solo puede crearse si la aplicación comprueba la presencia de la SIM del número registrado. Para cuentas ya existentes, el ministerio pide un enfoque «gradual y poco intrusivo», con verificación automática, orientación en la aplicación, ayuda en línea y restricciones por fases antes de condicionar el uso continuado.

Reuters precisa que el Gobierno aún no ha fijado fecha límite para las cuentas antiguas: quienes no cumplan tras varios avisos acabarán desconectados, pero el calendario queda por publicar. El Ejecutivo había renunciado el 10 de diciembre a exigir que la aplicación dejara de funcionar al sacar la SIM; el cierre es ahora el final de una cadena de avisos.

## Qué significa vincular una SIM (y qué no)

Una cuenta de mensajería se identifica por un número móvil. La verificación con un código de un solo uso demuestra control del número una vez, en el alta; después, la sesión puede seguir activa en otro dispositivo con la SIM apagada, extraída o en el extranjero. La vinculación exige algo distinto: que la SIM del número registrado esté presente en el aparato desde el que se usa la aplicación. El objetivo declarado es recuperar la trazabilidad del identificador telefónico y dificultar el uso sin esa SIM.

El ministerio enumera tres situaciones que pueden requerir acción del usuario:

- Un teléfono con dos SIM, donde la aplicación debe distinguir cuál corresponde a la cuenta.
- Usar la aplicación en un dispositivo sin la SIM insertada.
- Una SIM presente que no coincide con el número registrado.

El mecanismo depende de datos del dispositivo que los sistemas operativos no siempre exponen con facilidad. La verificación puede usar interfaces del sistema, el módulo SIM o información del operador, pero el documento no detalla el método ni si todas las plataformas usarán el mismo. La versión web sigue funcionando en un portátil tras vincularla con el teléfono; no exige una SIM en el ordenador.

## Cuentas existentes: avisos, restricciones y cierre

La aplicación deberá comprobar automáticamente si la SIM del número registrado está presente. Si no puede, o si hace falta intervención del usuario, podrá enviar notificaciones y ofrecer asistencia en línea. Después vienen las restricciones progresivas: funciones que se apagan antes de bloquear el acceso. Solo tras dar «oportunidad adecuada» el proveedor puede cerrar la sesión de una cuenta incumplidora; el usuario podrá volver a entrar cuando acredite la vinculación.

Apar Gupta, fundador de la Internet Freedom Foundation, resumió el cambio así:

> «Es el mismo mandato con un calendario más gradual: si un usuario no cumple, primero recibe avisos, después se le desactivan funciones y al final se le cierra la sesión».

Cambian los plazos y la puesta en escena, no el principio. Que el cierre no tenga fecha cerrada traslada presión a las plataformas, que decidirán cuándo restringir y desconectar con criterios no públicos.

## Web, ordenadores y sesiones múltiples

Las versiones web usadas desde un portátil u ordenador pueden seguir funcionando si se vinculan al dispositivo que lleva la SIM; no se exige una SIM física en el equipo. Es práctica, porque la mayoría se conecta por redes inalámbricas, pero deja un flanco: la sesión web sigue siendo un punto de control remoto y su seguridad dependerá de cómo se renueve el enlace.

Para las plataformas, el reto es de ingeniería y soporte. India es el mayor mercado de WhatsApp, con más de 500 millones de usuarios según Reuters, y las reglas alcanzan a Telegram, Signal y otras aplicaciones con números indios. Las comprobaciones deben funcionar en Android e iOS, con una o varias SIM, con SIM integrada y en dispositivos compartidos o sin tarjeta. Un falso positivo deja a un usuario sin acceso hasta resolver la verificación.

## Seguridad sin evaluación pública

El DoT argumenta que los delincuentes registran cuentas con números indios, retiran la SIM y las usan para fraudes, suplantaciones o extorsiones difíciles de rastrear. Vincular la cuenta a una SIM activa eleva el coste de operar redes de cuentas y facilita identificar al titular. Organizaciones del sector y defensores de derechos digitales citados por Reuters consideran la medida una extralimitación legal y desproporcionada, con pocos beneficios demostrados. La crítica tiene dos capas: privacidad —se estrecha el vínculo entre identidad telefónica, dispositivo y actividad— y evidencia —no consta una evaluación independiente que compare el fraude evitado con las cuentas legítimas bloqueadas—.

El calendario aprieta: el comunicado es del 12 de diciembre, las altas nuevas empiezan el 1 de enero y la implementación completa vence el 31 de diciembre. Queda poco espacio para pruebas a gran escala, casos límite y apelaciones. Meta ya litiga contra el Gobierno indio por normas de trazabilidad del origen de los mensajes, según Reuters; la vinculación de SIM no resuelve ese contencioso, pero suma presión regulatoria.

## La métrica que hay que vigilar

El indicador decisivo no será el comunicado, sino la proporción de cuentas existentes que superan la verificación automática sin avisos ni asistencia. Después, cuántas se restringen o se cierran temporalmente, cuánto tardan en recuperarse y qué porcentaje responde a casos legítimos: teléfonos con dos SIM, SIM integrada, dispositivos sin tarjeta o usuarios de viaje. Falta además una pregunta que el Gobierno debería responder: la fecha límite para cuentas antiguas y la especificación técnica que usarán las plataformas.

Conviene mirar dos señales: si las denuncias por fraude con números indios bajan de forma medible tras el 1 de enero —con datos antes y después, no anécdotas— y si los tribunales aceptan las impugnaciones anunciadas. Si la verificación automática funciona en la mayoría de casos, el cierre será una excepción; si falla, India habrá convertido un requisito de seguridad en una criba masiva.
