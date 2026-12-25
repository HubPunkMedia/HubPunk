---
title: 'La FCC abre la consulta para que los cables submarinos declaren incidentes de seguridad en 72 horas: a quién obliga y qué falta por decidir'
description: 'El aviso DA 26-1377 somete a comentarios cómo aplicar la notificación de incidentes adoptada en junio para los titulares de licencias de cables submarinos exentos de la revisión del Ejecutivo: 72 horas para el primer informe, 15 días para el detallado, portal web y confidencialidad. Las reglas aún no están en vigor y la definición de «intento significativo» se deja en manos de una lista de factores.'
pubDate: 2026-12-25T16:20:00Z
category: networks
translationKey: fcc-submarine-cable-incident-reporting
image: /images/fcc-submarine-cable-incident-reporting.png
imageAlt: 'Ilustración neón de un cable submarino cian y magenta cruzando el fondo marino oscuro hasta una estación de amarre, con un portal de notificación luminoso y nodos de incidentes conectados por haces de luz'
sources:
  - title: 'FCC — Public Safety and Homeland Security Bureau seeks comment on implementation of incident reporting requirement for certain submarine cable applicants and licensees (DA 26-1377)'
    url: 'https://docs.fcc.gov/public/attachments/DA-26-1377A1.pdf'
  - title: 'SubTel Forum — FCC Seeks Comment on Cable Security Reporting'
    url: 'https://subtelforum.com/fcc-submarine-cable-incident-reporting-consultation/'
draft: false
---

El 22 de diciembre la Oficina de Seguridad Pública y Seguridad Nacional de la Comisión Federal de Comunicaciones de EE. UU. (FCC) publicó el aviso DA 26-1377, que abre comentarios sobre cómo aplicar la obligación de notificar incidentes de seguridad en cables submarinos. La obligación se adoptó en junio como condición para las licencias que se libren de la revisión del Ejecutivo; el aviso propone la maquinaria —portal, campos, plazos— y qué cuenta como «intento significativo» de intrusión. Las reglas no están todavía en vigor.

## La condición que se aprobó en junio

El 25 de junio de 2026, en su segundo informe y orden sobre licencias de cables submarinos (FCC 26-42, expedientes OI 24-523 y MD 24-524), la Comisión fijó diez estándares de seguridad nacional: la solicitud que los cumpla queda presumiblemente exenta de la revisión del Ejecutivo, que hace el Comité de Evaluación de la Participación Extranjera en el Sector de Telecomunicaciones —Justicia, Defensa y Seguridad Nacional, con Estado y Comercio como asesores—. Uno de esos estándares obliga al solicitante a certificar, y al titular a garantizar, que comunicará a la FCC y al Comité, en 72 horas, cualquier indicio razonable de acceso no autorizado, interrupción o corrupción del cable, sus servidores de gestión o sus servicios, o de un intento significativo. Siguen un informe detallado a los 15 días y la obligación de aportar información hasta que concluya la evaluación.

El aviso repite que esas reglas «no están todavía en vigor»: pide comentarios sobre la implementación, no sobre el marco. Y el marco solo alcanza a quien se acoge a la exención; muchos licenciatarios actuales siguen bajo acuerdos de mitigación con el Ejecutivo, que no son públicos.

## El portal y los campos

Los informes iniciales, de seguimiento y suplementarios irían a un portal web nuevo con cuentas nominativas. La FCC y el Comité verían cada parte en el momento de subirlo, con sello de tiempo, sin reenvíos manuales. El aviso descarta adaptar NORS, ICFS o el portal de brechas de CPNI y pregunta por autenticación multifactor o correo cifrado de respaldo.

Los informes serían presumiblemente confidenciales: revelarían vulnerabilidades, configuraciones y la propia existencia de una intrusión a un adversario que aún no sabe que fue detectado. Firmaría un responsable de seguridad y cumplimiento designado, o un directivo con criterio técnico que justifique su ausencia. Los campos siguen el modelo del CIRCIA, el futuro reglamento de notificación cibernética de CISA, con añadidos propios del cable: proveedores terceros y centros de operación de red, equipos terminales de línea submarina, titulares de derechos irrenunciables de uso, acceso físico a estación de amarre, arquetas de playa y centros de operaciones, cortes, compromiso de datos y modificación no autorizada.

El informe inicial solo exige lo disponible: cabe «desconocido por ahora» y las 72 horas no obligan a análisis de causa raíz ni atribución. El seguimiento de 15 días se prellena; los suplementarios son por eventos y, si hay rescate, se avisa en 24 horas.

> «Proponemos exigir que todos los informes […] se presenten ante la Comisión mediante un formulario electrónico a través de un portal web nuevo y seguro», recoge el aviso.

## El nudo: qué es un intento significativo

La orden de junio definió «acceso» y «no autorizado», pero no «intento significativo». El aviso propone tres factores y admite decisión caso por caso. Origen: las tácticas de actores persistentes avanzados o de Estados son significativas sin más indicios; el escaneo de un buscador genérico no, salvo que se asocie a ellas. Impacto potencial: se presume significativo lo dirigido a cuentas privilegiadas, interfaces controladas o componentes críticos, y los indicios de sabotaje físico u óptico —cortes intentados, degradación del tramo húmedo compatible con manipulación, asaltos a la estación de amarre, sospecha de escuchas—. Naturaleza: pesan la persistencia, la adaptación, el abuso de terceros de confianza, el phishing dirigido y las cadenas de vectores; el phishing genérico no lo sería salvo atribución estatal o sofisticada.

Ahí queda el margen: el licenciatario decide si un intento «razonablemente indica» algo. Un catálogo abierto empuja a notificar de más por prudencia o de menos por miedo a represalias, y ninguno de los dos errores se verá desde fuera.

## CIRCIA, interrupciones y el cálculo de costes

El aviso intenta encajar con el CIRCIA: campos comunes y un posible acuerdo FCC-CISA para que un solo informe valga por los dos, como permite la ley de 2022 si las obligaciones son «sustancialmente similares». También se cruza con las reglas de interrupciones (47 CFR 4.15: aviso inicial en ocho horas, partes hasta siete días tras la reparación); la FCC sostiene que sus plazos no chocan.

Su análisis de impacto calcula que la exención ahorra unos 98.000 dólares al año: de 36 expedientes remitidos entre 2023 y 2025 —doce anuales—, seis se librarían, a unos 54.400 dólares cada uno y un 30 % de ahorro. La cifra es pequeña: lo que se compra es visibilidad sobre los cables que, al quedar exentos, ya no firman un acuerdo de mitigación. La notificación sustituye al contrato como mecanismo de control.

## Lo que el aviso no resuelve

Primero, el alcance: cubre a solicitantes y licenciatarios exentos, no a todos los cables que tocan territorio estadounidense; el propio aviso pregunta si sale a cuenta un portal para pocos usuarios. Segundo, la publicidad: la confidencialidad protege a los operadores y deja al público sin cifras salvo agregados que hoy no se anuncian. Tercero, la sanción: la obligación vive en una certificación y en la condición de la licencia; no se describen penalizaciones por no informar. Y cuarto, los plazos —20 días desde la publicación en el Registro Federal, 30 para réplicas— dependen de una fecha que el documento no fija.

## Las métricas que hay que vigilar

- Entrada en vigor y si las reglas se adoptan tal como se proponen.
- Cuántas solicitudes reclaman la exención y cuántas superan los diez estándares.
- Si FCC y CISA cierran el acuerdo de «sustancialmente similares» o persiste la doble notificación.
- Si se publican recuentos agregados de informes e intentos significativos.
- Cómo se aplican los ejemplos de intento significativo y si hay expedientes por notificar tarde.

Un cable que cruza un océano solo se ve cuando falla, y repararlo exige barcos y permisos que se cuentan por semanas. Que el regulador reciba un parte en 72 horas no cambia esa física; cambia cuánto sabe el Gobierno antes del primer titular. La métrica honesta no será la norma, sino el primer informe anual: cuántos incidentes, de qué tipo y cuántos llegaron a tiempo.
