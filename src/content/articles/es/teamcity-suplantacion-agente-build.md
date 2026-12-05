---
title: 'TeamCity cae por un bypass de autorización: suplantar un agente de build para robar secretos'
description: 'JetBrains corrigió CVE-2026-136858, una vulnerabilidad crítica (CVSS 9.1) en TeamCity On-Premises que permite a un atacante sin cuenta hacerse pasar por un agente de build, interceptar compilaciones y robar credenciales. Afecta a todas las versiones y ya se han visto intentos de explotación un día después del aviso.'
pubDate: 2026-12-05T13:02:30Z
category: computing
translationKey: teamcity-agent-auth-bypass
image: /images/teamcity-agent-auth-bypass.png
imageAlt: 'Ilustración de un servidor de integración continua cian en el centro de una red, con un nodo magenta suplantando a un agente de build y desviando llaves y secretos sobre fondo oscuro'
sources:
  - title: 'JetBrains TeamCity Blog — Critical Security Issue Affecting TeamCity On-Premises (CVE-2026-136858)'
    url: 'https://blog.jetbrains.com/teamcity/2026/12/cve-2026-136858/'
  - title: 'Help Net Security — Critical TeamCity flaw lets unauthenticated attackers pose as build agents, grab secrets (CVE-2026-136858)'
    url: 'https://www.helpnetsecurity.com/2026/12/03/teamcity-vulnerability-cve-2026-136858-fixed/'
draft: false
---

El 2 de diciembre de 2026 se publicó el registro de CVE-2026-136858 y, al día siguiente, JetBrains emitió un aviso sin ambigüedades: todas las versiones de TeamCity On-Premises son vulnerables. El fallo permite que un atacante sin cuenta y con solo acceso HTTP(S) al servidor se haga pasar por un agente de build existente, intercepte las compilaciones que se le asignan y lea los secretos que reciben. No es un error de configuración ni un complemento defectuoso: está en el protocolo entre servidor y agentes.

La gravedad declarada es 9,1 sobre 10 en CVSS 3.1: alcanzable por red, de baja complejidad y sin privilegios ni interacción. La clasificación es CWE-639, un bypass de autorización con una clave que controla el cliente. En términos llanos, el servidor confía en un identificador que el atacante elige, y eso basta para ocupar el lugar de otra máquina.

## Qué es TeamCity y por qué importa un agente

TeamCity es un servidor de integración y entrega continua: cada vez que alguien sube código, compila, ejecuta pruebas, empaqueta y a menudo despliega. La arquitectura separa dos piezas. El servidor central coordina la cola, guarda la configuración y decide qué se ejecuta. Los agentes de build son las máquinas que hacen el trabajo real, a menudo en otras redes o en la nube, y se comunican con el servidor por HTTP(S) mediante un protocolo de sondeo.

Esa separación es también su punto débil. Para completar una compilación, el servidor entrega al agente lo que necesita: claves de despliegue, tokens de nube, contraseñas de registros de paquetes y credenciales de servicios internos. Un agente autorizado no es una máquina cualquiera; es una identidad de confianza dentro de la cadena de producción. Suplantarla equivale a sentarse dentro del proceso que fabrica el software.

## El mecanismo: una identidad que el servidor da por buena

JetBrains no ha detallado la causa raíz, pero el CVE la describe como un bypass de autenticación durante el registro de agentes. Según watchTowr, explotarla exige adivinar un identificador válido; no es una barrera seria porque los números suelen empezar por «1». Sin cuenta, sin sesión y sin interacción, al atacante le basta con alcanzar el servidor y presentar una identidad que este acepte.

No es un robo de contraseña ni una puerta trasera del fabricante, sino un fallo de control de acceso: el servidor debería comprobar que quien dice ser el agente X posee su secreto, y al parecer puede convencerse con menos. Cuando la autorización depende de un identificador enumerable, la autenticación deja de ser una cerradura y pasa a ser una etiqueta.

## Del agente suplantado a la cadena de suministro

El impacto real no termina en el servidor. Un agente falsificado puede desplazar al legítimo, quedarse con las compilaciones que iban a él y capturar los secretos que se inyectan en el proceso. También puede falsificar resultados o publicar artefactos manipulados. El paso siguiente es el que importa: si una compilación posterior consume ese artefacto, ejecutará código que el atacante escribió, dentro de una infraestructura que confía en él.

Eso convierte una vulnerabilidad de CI en un problema de cadena de suministro. No hace falta comprometer el código fuente ni el portátil de un desarrollador; basta con contaminar un binario, una imagen o un paquete interno al producirlo. La superficie es enorme porque los sistemas de CI/CD concentran privilegios por diseño: llegan a repositorios, nubes y entornos de despliegue.

> «Una explotación exitosa podría desplazar a un agente de build legítimo e interceptar las compilaciones asignadas a él. Esto puede exponer credenciales y otros secretos que se pasan al agente», advirtió JetBrains.

## Parchear es el primer paso, no el último

JetBrains corrigió el fallo en las versiones 2026.1.7, 2026.2.3 y 2026.3. Para quienes no puedan actualizar de inmediato, publicó un complemento de parche para TeamCity 2021.2 o posterior que se instala sin reiniciar el servidor y solo cubre esta vulnerabilidad. TeamCity Cloud ya está corregido, sin indicios de explotación en la nube, según la empresa.

Actualizar, sin embargo, no deshace un compromiso previo. La comprobación que propone el fabricante es concreta:

- Buscar en teamcity-server.log entradas que indiquen que un agente existente presentó un token de autorización distinto; un token no vacío puede señalar un intento de toma de control, mientras que uno vacío es esperado.
- Revisar, para cada coincidencia, el historial de conexión del agente, el nombre de host y la IP de origen.
- Rotar las credenciales que se hayan pasado a compilaciones afectadas y tratar sus artefactos como no confiables hasta verificarlos.

Además, conviene permitir el acceso a /app/agents solo desde las direcciones de los agentes legítimos, incluidos los rangos de nube y las pasarelas NAT. Separar servidor y agentes en hosts distintos y usar VPN para el acceso remoto reduce la exposición, pero no sustituye al parche.

## Explotación temprana y un historial incómodo

La ventana entre el aviso y el ataque fue mínima. Jiawei Guo había notificado el fallo en privado el 24 de noviembre; el aviso público llegó el 3 de diciembre. Al día siguiente, watchTowr informó de intentos de explotación reales en su red de sensores, y Help Net Security se hizo eco. Adivinar un identificador, como señalan, no frena a un atacante automatizado.

Tampoco es un caso aislado. Es la segunda vulnerabilidad crítica y sin autenticación que JetBrains corrige en TeamCity On-Premises en poco más de cuatro meses; la anterior, CVE-2026-63077, se añadió al catálogo de CISA de vulnerabilidades explotadas una semana después de su divulgación. En 2023 y 2024, bypasses de autenticación del mismo producto fueron explotados por actores estatales y grupos con motivación económica. El patrón no demuestra que este ataque corra la misma suerte, pero indica dónde miran los adversarios.

La empresa afirma que, al publicar el aviso, no tenía constancia de explotación activa. La frase describe el conocimiento de JetBrains en ese momento, no una garantía global. Que TeamCity Cloud no muestre signos de ataque tampoco descarta a quienes ejecutan el servidor en su centro de datos, los afectados.

## La métrica que hay que vigilar

El 9,1 no dirá si esto importa en un caso concreto; lo dirá la exposición. Tres cifras conviene seguir en las próximas semanas: cuántos servidores TeamCity siguen accesibles desde Internet con versiones anteriores a 2026.1.7 o 2026.2.3; cuántas peticiones inesperadas llegan a /app/agents desde direcciones desconocidas; y cuántos registros con token no vacío aparecen en teamcity-server.log. Si la latencia entre divulgación y parche se mide en días, será una anécdota. Si se mide en meses, la cadena de suministro habrá encontrado otra puerta abierta.
