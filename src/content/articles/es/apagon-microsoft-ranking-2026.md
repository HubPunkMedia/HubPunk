---
title: 'El apagón de Microsoft corona 2026: un ranking que mide atención, no fiabilidad'
description: 'Ookla sitúa el fallo de Microsoft de noviembre como el mayor del año, con 3,95 millones de reportes en su día más activo. El dato cuenta cuánta gente acudió a quejarse, no cuánto daño hubo: la historia de fondo es la concentración de dependencias.'
pubDate: 2026-12-10T13:02:09Z
category: networks
translationKey: outage-rankings-2026
image: /images/outage-rankings-2026.png
imageAlt: 'Ilustración de una gran red de servicios interconectados: nodos cian y magenta sobre fondo oscuro, con un nodo central que parpadea mientras las conexiones hacia él se saturan'
sources:
  - title: 'Ookla — What Went Down in 2026: The Biggest Outages of the Year, According to Downdetector'
    url: 'https://www.ookla.com/articles/largest-outages-of-2026'
  - title: 'Al Jazeera — Microsoft hit by global outages: What happened and why?'
    url: 'https://www.aljazeera.com/news/2026/11/13/microsoft-hit-by-global-outages-what-happened-and-why'
draft: false
---

El 9 de diciembre, Ookla publicó su balance de las mayores caídas de servicios digitales de 2026, elaborado con los reportes ciudadanos de Downdetector. El primer puesto es para el fallo de Microsoft del 12 y 13 de noviembre: 3,95 millones de reportes en su jornada más activa y más de siete millones sumando cinco servicios a lo largo de dos días. La cifra impresiona y, a la vez, engaña si se lee como una medida de gravedad. Downdetector no mide paquetes perdidos ni disponibilidad: cuenta a personas que acudieron a una web a decir que algo no funcionaba. Es un termómetro de atención y de dependencia, no un instrumento de red.

## Qué coronó el ranking

El top global de 2026 tiene tres miembros por encima del millón de reportes en un solo día: Microsoft, YouTube y Meta. La caída de YouTube de febrero reunió 2,77 millones; la de Meta de junio, 1,56 millones, con Facebook aportando unos 831.000. El siguiente escalón queda muy por debajo: Discord, en mayo, rondó los 767.000. Por regiones, el patrón se repite con matices. En Estados Unidos, tras Microsoft (2,26 millones de reportes locales), aparece Verizon con 1,99 millones el 14 de enero y T-Mobile con un fallo de llamadas y mensajes el 27 de julio. En Europa, después de Microsoft (1,2 millones), figuran PlayStation Network (567.000 el 24 de julio) y Spotify (538.000 el 12 de mayo). En Asia-Pacífico, Microsoft lidera con 716.000 y OpenAI entra en la lista con 77.000 el 6 de agosto. En Latinoamérica manda YouTube (348.000) y aparecen tres bancos; en Oriente Medio y África, Microsoft (94.000) y Nedbank (19.000).

## Qué mide un reporte

Conviene leer la letra pequeña. Ookla analizó del 1 de enero al 15 de noviembre, ordenó cada incidente por su día más activo en UTC y agrupó como una sola caída los servicios de una misma empresa que fallaron con menos de una hora de diferencia. Los recuentos son personas que visitaron Downdetector para reportar un problema, no el total de afectados, y existen salvaguardas para limitar reportes repetidos del mismo usuario. La propia metodología admite el sesgo: un servicio con 2.500 millones de usuarios mensuales, como YouTube, tiene una base enorme de posibles quejosos; otro más pequeño puede sufrir un fallo igual de severo y generar menos ruido. Además, los incidentes con el 90% o más de reportes de un solo país se sacan del ranking global y pasan al regional, y los reportes de países en conflicto quedan fuera. Nada de eso invalida los datos; delimita qué pregunta responden.

> «Los recuentos reflejan cuántos usuarios acudieron a Downdetector a reportar un problema, no el número total de personas afectadas», precisa la metodología de Ookla.

## La caída que se hizo global

El caso de Microsoft ilustra por qué el tamaño de un fallo ya no se mide en servidores, sino en dependencias encadenadas. Según Al Jazeera, en una hora Downdetector registró reportes desde 74 países y territorios. Se vieron afectados sistemas gubernamentales de Singapur y Japón, las comunicaciones del Tribunal Supremo de Filipinas y, en Australia, la agencia de inteligencia y la policía federal. También sufrieron integraciones de terceros: herramientas de OpenAI y Anthropic que se apoyan en servicios de Microsoft. Microsoft no ha publicado una causa raíz; sí descartó un ciberataque, habló de servidores que dejaron de estar disponibles y aclaró que la carga elevada no venía de un aumento de tráfico. Mientras tanto, los reintentos de los clientes y la reincorporación de servidores pueden realimentar la saturación, el patrón clásico de una caída que se muerde la cola.

## La paradoja de la escala

El detalle más incómodo del informe no es el podio, sino la tendencia. Ookla señala que las grandes caídas no son necesariamente más frecuentes que hace años, pero las mayores son cada vez mayores: las de 2025 acumularon alrededor de diez veces más reportes que las mayores de 2022. El único sector donde los picos significativos se volvieron más habituales entre 2022 y 2025 fue la banca y el consumo financiero, y este año esa huella aparece en Europa (Revolut), Latinoamérica (BBVA, Banco do Brasil, Santander) y África (Nedbank). La lectura razonable es que la consolidación hace que un solo fallo alcance a más gente a la vez: menos proveedores, más usuarios por proveedor, más procesos compartidos.

## Dónde mirar antes de alarmarse

Un ranking de reportes no sirve para comparar la ingeniería de dos empresas. Un fallo breve en un servicio muy usado puede superar a una avería prolongada en uno de nicho; una caída de madrugada local genera menos visitas que la misma a media mañana. Tampoco distingue entre un error de configuración, un fallo de capacidad o un despliegue defectuoso: para eso hacen falta los informes post-incidente, que Microsoft y otros publican con retraso y a veces con detalle desigual. Lo que sí permite el informe es comparar el alcance geográfico y la duración relativa: el episodio de Microsoft estuvo unas 20 horas por encima del 20% de su pico de reportes, más del doble que cualquier otro del top diez global.

## La métrica que hay que vigilar

El indicador útil no es el número absoluto de reportes, sino su normalización y su contexto:

- **Reportes por millón de usuarios:** sin denominador, la cifra solo mide tamaño de audiencia.
- **Duración sobre umbral:** horas por encima del 20% del pico, como hace Ookla.
- **Radio de impacto:** países y sectores afectados; un fallo que cruza gobiernos, banca y hospitales no es una anécdota.
- **Tiempo hasta la recuperación completa,** no hasta el primer mensaje de «hemos restaurado el servicio».

Además, conviene contrastar el pulso ciudadano con mediciones activas —sondas propias, datos de BGP o de disponibilidad— y con informes post-incidente que expliquen la causa y las medidas. La pregunta honesta no es «¿fue el mayor apagón del año?», sino «¿cuánta gente depende de un único proveedor para correo, identidad y pagos, y cuánto tarda ese proveedor en recuperarse?». Los reportes suben cuando algo falla; la resiliencia se demuestra cuando vuelve.
