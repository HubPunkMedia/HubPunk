---
title: 'Wi-Fi 8: la fiabilidad se vende antes de que el estándar esté cerrado'
description: 'Routers y pasarelas basados en borradores de Wi-Fi 8 llegan al mercado mientras el IEEE 802.11bn sigue resolviendo comentarios hacia 2028. Qué promete de verdad la ultra alta fiabilidad (UHR) y cómo separar el avance técnico del escaparate.'
pubDate: 2026-12-03T17:26:26Z
category: networks
translationKey: wifi8-uhr
image: /images/wifi8-uhr.png
imageAlt: 'Ilustración de varios puntos de acceso Wi-Fi 8 coordinados: haces cian y magenta que se cruzan sobre una ciudad nocturna oscura, con nodos brillantes que mantienen enlaces estables'
sources:
  - title: 'IEEE P802.11 — Task Group BN (UHR) status update'
    url: 'https://www.ieee802.org/11/Reports/tgbn_update.htm'
  - title: 'Wi-Fi NOW — UPDATED: Wi-Fi 8 tracker: silicon, ISP deployments, routers & client devices'
    url: 'https://wifinowglobal.com/resources/updated-wi-fi-8-tracker-silicon-isp-deployments-routers-client-devices/'
---

En algunos mercados ya se venden routers y sistemas de malla anunciados como **Wi-Fi 8**, y varios operadores de banda ancha empiezan a mostrar pasarelas propias con esa etiqueta. Conviene saber qué hay detrás de la caja: esos equipos se apoyan en borradores de la especificación IEEE 802.11bn, no en un estándar cerrado ni en una certificación. La Wi-Fi Alliance aún no ha lanzado un programa Wi-Fi CERTIFIED 8, y el grupo de trabajo del IEEE continúa resolviendo comentarios con la aprobación final fijada para marzo de 2028. El producto va por delante del papel. Eso no lo descalifica, pero obliga a leer la etiqueta con otra vara de medir.

## Qué es UHR y qué no es

Wi-Fi 8 es el nombre comercial que se da a la enmienda IEEE 802.11bn, bautizada **Ultra High Reliability (UHR)**. A diferencia de generaciones anteriores, cuyo titular era casi siempre más velocidad, esta se define por objetivos de fiabilidad medibles y ya fijados en el proyecto: al menos un modo capaz de aumentar el rendimiento un 25% a un mismo nivel de relación señal-interferencia-ruido (rate-vs-range) frente a Wi-Fi 7; reducir un 25% la latencia del percentil 95; y recortar un 25% la pérdida de tramas (MPDU) en un escenario dado, sobre todo en las transiciones entre puntos de acceso. Añade además mecanismos para bajar el consumo de los puntos de acceso —incluidos los móviles— y mejorar el enlace directo entre dispositivos, todo manteniendo compatibilidad con los equipos antiguos en 2,4, 5 y 6 GHz.

La diferencia de enfoque importa: no hablamos de una banda nueva ni de canales más anchos, sino de la cola de la distribución. Los números que se prometen son de latencia y de pérdida en el borde de celda, no de velocidad punta junto al router.

## Cómo se fabrica fiabilidad

La fiabilidad no aparece por arte de magia; se consigue coordinando mejor un medio compartido y cada vez más congestionado. La especificación acumula mecanismos que atacan justo ese problema:

- **Coordinación multi-AP (MAPC):** los puntos de acceso comparten horarios y haces para no pisarse. Incluye reutilización espacial coordinada (Co-SR), conformación de haces coordinada (Co-BF), TDMA coordinado y ventanas de servicio programadas (R-TWT) para el tráfico sensible a la latencia.
- **Acceso por canales secundarios (NPCA) y preemption:** cuando el canal primario está ocupado, se transmite por los secundarios, y el tráfico urgente puede adelantar al de fondo.
- **Mejoras de roaming:** el objetivo explícito de recortar la pérdida de tramas se concentra en el momento en que un dispositivo cambia de punto de acceso, el punto más frágil de cualquier red densa.
- **Ajustes de capa física:** preámbulo y formato de trama, esquemas de modulación y codificación (por ejemplo, LDPC duplicado) y unidades de recurso distribuidas que suben la eficiencia con señal débil.

El reto no es la aritmética, sino la coordinación. En una red con múltiples redes solapadas (OBSS), decidir quién cede el turno consume tiempo y puede añadir sobrecarga; y todo debe convivir con dispositivos antiguos sin romper la compatibilidad. Por eso el borrador acumula miles de comentarios.

> Una etiqueta «Wi-Fi 8» en la caja no es una certificación: mientras el estándar no esté cerrado, lo que se compra es una promesa con fecha por confirmar.

## El calendario real

Vale la pena mirar el reloj del IEEE. La versión D2.0 del borrador pasó su ronda de votación del grupo de trabajo en julio de 2026. En la reunión de septiembre de 2026 en Kona se resolvieron alrededor de 1.850 comentarios y se generó la D2.1. En el pleno de noviembre de 2026 en Bangkok, con once sesiones y cerca de 90 documentos de resolución, se resolvieron unos 800 de los 8.045 comentarios pendientes, con temas que van desde MAPC y NPCA hasta seguridad, preámbulo y roaming. La siguiente ronda, la D3.0, tiene votación prevista para enero de 2027; la primera votación de la SA (D4.0) para mayo de 2027; y la aprobación final del grupo de trabajo y del comité ejecutivo del 802 para marzo de 2028, con el cierre de RevCom y SASB en mayo de 2028.

Traducido: falta más de un año para la votación técnica decisiva y cerca de año y medio para la aprobación final. La certificación de la Wi-Fi Alliance, cuando llegue, vendrá después. Un equipo basado en borrador no puede reclamar conformidad con un estándar que aún cambia, y sus funciones pueden diferir de las del producto final.

## Qué significa para comprar o desplegar

Para quien necesita fiabilidad hoy, la respuesta sensata no es esperar a una etiqueta. La mayor parte de la mejora disponible viene del diseño, no de la generación: cablear el backhaul siempre que se pueda, dimensionar bien la densidad de puntos de acceso, planificar canales y usar los 6 GHz donde existan, activar la gestión activa de colas (SQM, fq_codel) para domar el bufferbloat, y desplegar WPA3. Un Wi-Fi 7 bien montado resuelve más problemas reales que un Wi-Fi 8 de primera hornada mal desplegado.

Las ventajas de UHR se concentrarán donde la densidad y la latencia duelen de verdad: recintos con mucha gente, entornos empresariales e industriales, realidad extendida, juego en la nube y vídeo interactivo, y escenarios con muchas redes solapadas. En una casa pequeña con pocos clientes hay poco que ganar y sí riesgo de pagar por funciones que el firmware no entrega o que aún no son interoperables entre fabricantes. Además, gran parte del beneficio exige que el otro extremo —el móvil, el portátil— también soporte las funciones nuevas, y eso llega con años de retraso.

## La métrica que hay que vigilar

El indicador útil no es el logo de la caja, sino tres cosas. Primero, el lanzamiento de un programa Wi-Fi CERTIFIED 8 y, sobre todo, qué pruebas incluye: una certificación que no mida el percentil 95 de latencia ni la pérdida en el borde de celda no dice gran cosa. Segundo, los números publicados de cola: latencia p95 bajo carga, pérdida de tramas durante el roaming y rendimiento a bajo SINR en entornos con redes solapadas. Tercero, la interoperabilidad real de la coordinación multi-AP entre fabricantes distintos, que es donde los borradores suelen pinchar.

Mientras no haya cifras medidas y reproducibles de esas colas, la pregunta honesta no es «¿cuándo llega Wi-Fi 8?», sino «¿qué número de latencia mejora, de forma sostenida y en más de un banco de pruebas?». Hasta entonces, escepticismo tanto con el escaparate como con el titular.
