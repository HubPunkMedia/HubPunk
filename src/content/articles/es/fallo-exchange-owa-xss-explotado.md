---
title: 'Un día cero en el correo web de Exchange: Microsoft no tiene parche y la mitigación es la de mayo'
description: 'CVE-2026-145693, con CVSS 9,3, es una vulnerabilidad de secuencias de comandos entre sitios (XSS) en Outlook Web Access que ya se explota. Afecta a Exchange Server SE; las versiones 2016 y 2019 quedan fuera de soporte y sin arreglo. La única defensa es una mitigación reciclada de mayo.'
pubDate: 2026-12-08T13:02:00Z
category: computing
translationKey: exchange-owa-xss-zero-day
image: /images/exchange-owa-xss-zero-day.png
imageAlt: 'Ilustración neón de un sobre de correo cian que emite partículas magenta hacia una ventana de navegador, junto a un escudo agrietado sobre fondo oscuro'
sources:
  - title: 'CERT-EU — Aviso de seguridad 2026-023: vulnerabilidad crítica de día cero en Microsoft Exchange Server'
    url: 'https://cert.europa.eu/publications/security-advisories/2026-023/'
  - title: 'The Hacker News — Nuevo día cero en Microsoft Exchange CVE-2026-145693 bajo ataque activo y sin parche'
    url: 'https://thehackernews.com/2026/12/new-microsoft-exchange-zero-day-cve.html'
---

El domingo 6 de diciembre, Microsoft hizo pública una vulnerabilidad en el correo web de Exchange Server local y resumió su estado en cuatro palabras: «se ha detectado explotación». El fallo, CVE-2026-145693, es una vulnerabilidad de secuencias de comandos entre sitios (XSS) en Outlook Web Access (OWA) con una puntuación CVSS de 9,3, y no hay parche definitivo. Existe una mitigación temporal que la empresa lanzó en mayo para un problema casi idéntico y que ahora reactiva porque el arreglo anterior había quedado, en la práctica, desconectado. La defensa es real, pero provisional: la noticia es que la solución limpia sigue pendiente.

## Qué es exactamente la vulnerabilidad

OWA es la interfaz web con la que los empleados leen el correo corporativo. Un atacante puede enviar un correo manipulado; si el destinatario lo abre en OWA y se cumplen ciertas condiciones de interacción, se ejecuta JavaScript arbitrario en la sesión del navegador. Microsoft lo clasifica como una vulnerabilidad de suplantación, pero mecánicamente es una XSS: contenido del mensaje se ejecuta como si viniera de la propia aplicación de correo.

El alcance importa tanto como la gravedad. Exchange Server Subscription Edition está afectado en cualquier nivel de actualización; Exchange Online, la nube de Microsoft 365, no. Las versiones 2016 y 2019 también están expuestas, pero carecen de soporte y no recibirán arreglo: la propia guía de Microsoft las considera permanentemente vulnerables.

## Por qué un correo capaz de ejecutar código es tan peligroso

Es fácil subestimar una XSS de correo web porque no implica programas maliciosos en el disco, un servidor comprometido ni una contraseña robada. El atacante no necesita cuenta propia: el código se ejecuta donde el usuario ya está autenticado. Desde ahí puede leer o enviar mensajes en su nombre.

Eso basta para causar daños. El correo corporativo es el canal de recuperación de casi cualquier otra cuenta: restablecimientos de contraseña, códigos de doble factor, facturas, contratos e instrucciones internas. Quien lee un buzón cartografía una organización; quien envía desde él engaña a colegas y socios desde una dirección de confianza. Sin compromiso del servidor, cambia la investigación forense, no el impacto. Es un punto de apoyo más silencioso que la ejecución remota de código, y a menudo más útil.

## El parche que no existe

Microsoft promete una actualización de seguridad definitiva para Subscription Edition, sin fecha. Mientras tanto, la única defensa es la mitigación creada para CVE-2026-42897, un fallo similar de mayo. Se basa en una Política de Seguridad de Contenido (CSP) y solo funciona en navegadores que la aplican: Internet Explorer y Edge en modo IE no reciben protección.

El despliegue suele fallar. En servidores con la actualización de junio de 2026 o posterior, el servicio de Mitigación de Emergencia de Exchange (EM) aplica el arreglo y busca archivos cada hora. Las compilaciones antiguas no cargan los publicados desde julio y no lo recibirán solas. Peor aún: Microsoft pidió retirar esta misma protección tras instalar la actualización de julio, y una mitigación bloqueada no vuelve sola. Los entornos aislados deben ejecutar a mano la herramienta local, con el identificador CVE de mayo.

La solución provisional no es gratuita. Microsoft documenta estos efectos secundarios:

- la impresión de calendarios desde OWA deja de funcionar;
- puede que las imágenes incrustadas en los mensajes no se muestren;
- los calendarios publicados pueden devolver un error HTTP 500;
- la comprobación de estado OWACalendar.Proxy puede aparecer como no saludable.

## El precedente de mayo: TA488 y OWAReaper

La urgencia se entiende mejor con mayo a la vista. Aquel fallo, CVE-2026-42897, se explotó del mismo modo, con mensajes abiertos en la interfaz de correo web. Proofpoint lo atribuyó a un grupo alineado con Rusia, TA488 o Void Blizzard, que atacó a organizaciones de gobierno, telecomunicaciones, finanzas, hostelería y aeroespacial en Estados Unidos y Europa. Instalaron OWAReaper, un implante en el navegador que conservaba el acceso al buzón incluso tras cambiar contraseñas y borrar dispositivos.

Si ambos fallos comparten causa raíz es algo que Microsoft no ha explicado. El precedente demuestra que una XSS de correo web no es un error cosmético: puede ser un punto de apoyo duradero, y explica por qué CERT-EU pide verificación inmediata en vez de un despliegue programado. El fallo lo comunicó a Microsoft Gregory Lesnewich, de Proofpoint, según el aviso del fabricante.

> «Reconocemos que las actualizaciones de seguridad pueden generar trabajo urgente para nuestros clientes», dijo un portavoz de Microsoft, y añadió que la mitigación, una vez aplicada, «ayuda a proteger a las organizaciones que alojan su propio correo frente a una vulnerabilidad de suplantación en Exchange Server». Microsoft afirmó que «actualizará el CVE a medida que haya disponibles protecciones adicionales».

## Lo que todavía no sabemos

Faltan piezas. Microsoft no concreta qué interacción, además de abrir el mensaje, hace falta, ni si el nuevo fallo es una variante del de mayo o un error distinto en la misma interfaz. No identifica víctimas, sectores ni regiones, y su descripción completa de la actividad sigue siendo de cuatro palabras. Tampoco está claro cuán completa es una mitigación basada en CSP: limita lo que un mensaje malicioso ejecuta en el navegador, pero no corrige el fallo de análisis que deja pasar el código.

El alcance, en cambio, está acotado, y eso debería moderar el pánico. Afecta a quien ejecuta Exchange Server en sus propios servidores, no a la población mucho mayor de Exchange Online. El riesgo se concentra en dos grupos: administradores que retiraron o bloquearon la mitigación de mayo y no la restauraron, y quienes siguen con 2016 o 2019, cuyas actualizaciones extendidas terminaron en octubre y que nunca verán un arreglo.

## La métrica que hay que vigilar

El indicador decisivo no es la puntuación CVSS, sino la proporción de instancias de Exchange Server SE expuestas a internet con la mitigación M2.1.0 aplicada, y la distancia entre la divulgación del 6 de diciembre y una actualización definitiva. El comando Get-ExchangeServer con Format-List MitigationsApplied,MitigationsBlocked permite auditarlo servidor a servidor; la medida real es cuántos siguen con la lista de mitigaciones aplicadas vacía dentro de una semana.

Conviene vigilar el regreso de implantes tipo OWAReaper y de sesiones OWA anómalas, la inclusión del CVE en catálogos de vulnerabilidades explotadas y si el parche definitivo llega antes de que los atacantes refinen la técnica. La lectura honesta es que un fallo crítico en un servidor de correo ampliamente desplegado está contenido por un control reciclado y deliberadamente temporal. El número que importa la próxima semana es sencillo: cuántos servidores expuestos siguen sin mitigar.
