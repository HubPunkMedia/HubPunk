---
title: 'NGMN propone tratar la resiliencia de las redes como un ciclo continuo: energía, detección y métricas de servicio'
description: 'La alianza NGMN publica Resilient Networks, un marco que pide coordinar a operadores, organismos de normalización y administraciones para anticipar, absorber y recuperar fallos. El documento identifica la energía y la transmisión como las causas principales de avería, pero sus recomendaciones aún no son obligatorias ni comparables.'
pubDate: 2026-12-17T07:10:00Z
category: networks
translationKey: ngmn-resilient-networks
image: /images/ngmn-resilient-networks.png
imageAlt: 'Ilustración de torres de telefonía y estaciones base unidas por haces cian y líneas de energía magenta que forman un ciclo luminoso continuo sobre fondo oscuro'
sources:
  - title: 'NGMN Alliance — NGMN calls for stronger industry coordination to improve network resilience with a series of key recommendations for MNOs and SDOs'
    url: 'https://www.ngmn.org/highlight/ngmn-calls-for-stronger-industry-coordination-to-improve-network-resilience-with-a-series-of-key-recommendations-for-mnos-and-sdos.html'
  - title: 'Telecoms Tech News — NGMN framework treats resilience as a continuous cycle'
    url: 'https://www.telecomstechnews.com/news/ngmn-framework-treats-resilience-as-a-continuous-cycle/'
draft: false
---

El 15 de diciembre de 2026, la alianza Next Generation Mobile Networks (NGMN) publicó *Resilient Networks*, un documento que pide tratar la resiliencia móvil como un ciclo continuo y no como una casilla técnica. La tesis es razonable: antenas, fibra, electricidad y centros de datos forman una cadena de dependencias donde un fallo local se propaga. Pero el texto es una guía de recomendaciones; su valor dependerá de que alguien mida y publique resultados comparables.

## De la redundancia al ciclo completo

NGMN reúne a operadores y proveedores. Sostiene que la resiliencia ya no es un asunto técnico de cada operador, sino que exige coordinación entre operadores móviles (MNO), organismos de normalización (SDO), proveedores de energía, administraciones y sociedad. La crítica es pertinente: proteger cada capa por separado no evita fallos en cascada entre infraestructuras interconectadas.

El documento identifica tres amenazas recurrentes —dependencia eléctrica, vulnerabilidad de la infraestructura y fallos en cascada— y asegura que, en los últimos cinco años, la energía y la conectividad de transmisión son los mecanismos primarios de fallo más frecuentes. Es coherente con la experiencia de cortes masivos, aunque el anuncio no incluye el desglose estadístico.

El marco propone cuatro fases: anticipar riesgos, absorber, recuperar servicios críticos y adaptar la operación según lo aprendido. Para las primeras se apoya en ISO 31000 (riesgo) e ISO 22301 (continuidad). No crea un estándar nuevo; encaja piezas conocidas. El anuncio acompaña la publicación descargable con recomendaciones separadas para operadores y para organismos de normalización, sin objetivos cuantificados.

> «La resiliencia de red ha evolucionado de un objetivo técnico a una prioridad estratégica de negocio y de la sociedad», dice Laurent Leboucher, presidente del consejo de NGMN y director de tecnología de Orange.

## La energía manda entre los fallos

Las recomendaciones técnicas priorizan reforzar todas las capas, desplegar sensores, automatizar la gestión remota y endurecer la energía en los emplazamientos. Los números lo justifican. Según la guía de resiliencia del regulador británico Ofcom, una hora de respaldo eléctrico en toda la red móvil del Reino Unido costaría entre 1.100 y 2.200 millones de libras (1.400 a 2.900 millones de dólares), y un escenario de cuatro horas sube a unos 4.000 millones.

El Foro Económico Mundial estima que el riesgo climático podría costar entre el 5 % y el 10 % del EBITDA del sector con 2 °C de calentamiento, y entre el 10 % y el 15 % con 3 °C. Son horquillas de escenario, no previsiones contables, y dependen del perímetro analizado.

En lo colaborativo, NGMN pide alerta temprana y comunicación pública, marcos de riesgo y continuidad entrelazados; en financiación, compartición de infraestructuras y seguros de transferencia de riesgo. El documento resume cinco bloques técnicos:

- Endurecimiento integral de todas las capas.
- Sensores y monitorización continua de emplazamientos.
- Automatización y gestión remota.
- Resiliencia energética: baterías, respaldo y gestión de carga.
- Gestión inteligente del sitio, incluida telemetría de antenas y haces.

## NAVT: medir servicio, no solo energía

Una aportación concreta es la métrica NAVT (*Network Availability Throughput*). Divide el rendimiento medio diario por usuario medido tras un evento entre el objetivo de referencia. Mide pérdida de servicio en el sitio, no la tensión de la batería; NGMN concluye que la disponibilidad de energía por sí sola no basta para orientar inversiones.

El modelo de predicción tiene tres capas: estado de energía (suministro horario del emplazamiento), conectividad (retorno y dispositivos según topología y enlaces) y servicio (cobertura entre estaciones, probabilidad de migración de usuarios y rendimiento frente al objetivo). Conviene notar que es una métrica de resultado —servicio percibido— y no de medios, lo que facilita comparar operadores si se aplica la misma definición. Depende de topología actualizada y modelos de tráfico del operador; sin transparencia, la NAVT es difícil de auditar desde fuera.

## Hainan, Mayotte y una maleta de rescate

El documento incluye ejemplos con cifras. En Hainan (China), NGMN atribuye el 73 % de las averías a la deflexión de antenas y asegura que la telemetría con ajuste remoto tridimensional del haz redujo la identificación del sitio de 2,5 horas a 10 minutos, y la recuperación de 4,5 horas a 10 minutos. Es prometedor, pero proviene de un solo caso y de la propia alianza, sin serie independiente.

En Mayotte, un camión reconvertido en unidad móvil con baterías solares habilitó cobertura inalámbrica para rescate. Una maleta (*Safety Case*) establece conectividad segura en 30 minutos con cortafuegos, antena satelital y router multisim con gestión remota. La «rebanada de energía» —priorizar radios esenciales y desconectar cargas secundarias cuando baja la batería— es otro mecanismo útil ante cortes prolongados. Como contexto, se citan el programa 6G-FISRE (Oulu y KTH) y la Trusted Tech Alliance, lanzada en febrero de 2026 por 16 empresas: señales de agenda, no pruebas.

## Lo que falta: obligación y comparabilidad

Para los organismos de normalización, NGMN pide metodologías comunes para describir eventos dañinos, normas armonizadas de indicadores, directrices para endurecer la seguridad física, cibernética y de datos, y estándares de gestión de datos de sensores. También recomienda compartir infraestructuras y transferir el riesgo mediante seguros.

Todo sigue siendo voluntario: no hay objetivos vinculantes, ni obligación de publicar tiempos de recuperación, ni una metodología de coste-beneficio común. El riesgo es acabar en una lista de comprobación autodeclarada donde cada operador elige sus métricas y el sector parece resiliente sin verificación externa.

## La métrica que hay que vigilar

El indicador decisivo no es el número de recomendaciones, sino si los operadores publican NAVT y tiempos de recuperación desglosados por causa —energía, transmisión, ciberataque— con metodología auditable. Conviene seguir cuánto respaldo eléctrico contratan por emplazamiento crítico, su coste por hora frente al tráfico perdido y si los reguladores incorporan estas métricas a sus exigencias. El marco tampoco fija un calendario de adopción ni un umbral mínimo aceptable. Si aparecen datos comparables en los próximos trimestres, el marco tendrá dientes; si solo hay casos ilustrativos, quedará en un buen diagnóstico sin tratamiento obligatorio.
