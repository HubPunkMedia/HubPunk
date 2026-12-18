---
title: 'AT&T paga 59 millones a 43 estados por dos fugas de datos: falló lo básico'
description: 'AT&T pagará 59 millones de dólares y acepta endurecer su seguridad tras dos brechas que expusieron datos de más de 70 millones de clientes y registros de llamadas de unos 110 millones. El acuerdo señala fallos poco exóticos: avisos tardíos, credenciales robadas y autenticación multifactor sin activar.'
pubDate: 2026-12-18T19:05:00Z
category: networks
translationKey: att-59m-data-breach-settlement
image: /images/att-59m-data-breach-settlement.png
imageAlt: 'Ilustración neón de un nodo de telecomunicaciones cian y magenta sobre fondo oscuro, con candados hexagonales y registros de llamadas como ondas luminosas'
sources:
  - title: 'California Attorney General — Attorney General Bonta Secures $59 Million in Settlement from AT&T Over Data Breaches Involving Customer Data'
    url: 'https://oag.ca.gov/news/press-releases/attorney-general-bonta-secures-59-million-settlement-att-over-data-breaches'
  - title: 'The Hill — AT&T to dish out $59 million to states in data breach lawsuits'
    url: 'https://thehill.com/regulation/court-battles/6289030-att-data-breach-settlement/'
draft: false
---

El 17 de diciembre, una coalición de 43 fiscales generales estatales anunció un acuerdo de 59 millones de dólares con AT&T por dos brechas de datos reveladas en 2024. California recibirá 6,32 millones en sanciones civiles y el resto se repartirá entre los estados. La operadora se compromete además a una lista de obligaciones de seguridad —auditorías de proveedores, cifrado en plataformas de terceros, autenticación multifactor y formación anual— que suenan a manual básico. Ese es precisamente el problema: lo que faltaba era básico.

## Qué dice el acuerdo

La coalición la lideran Maryland, Nueva York, Texas e Illinois, según The Hill, y la forman 42 estados más California. No es una multa federal ni una condena penal: es un acuerdo extrajudicial que combina un pago y obligaciones de conducta supervisadas por los propios estados. California concreta que sus 6,32 millones son sanciones civiles; el reparto del resto no se desglosa.

Las dos brechas se conocieron en 2024. La primera salió a la luz en abril, después de que un investigador comprobase que los códigos de acceso cifrados del conjunto filtrado se descifraban con facilidad, lo que llevó a AT&T a restablecerlos. La segunda se divulgó en julio e implicaba metadatos de llamadas y mensajes. Las reclamaciones cerraban el 18 de diciembre y los pagos no se esperan antes de 2027.

## Dos fugas con mecanismos distintos

La primera brecha es más antigua de lo que sugiere su divulgación. Entre junio de 2019 y mayo de 2020, unos atacantes robaron más de 70 millones de registros, en su mayoría de antiguos clientes, con nombres, fechas de nacimiento, direcciones de facturación, correos, teléfonos y cerca de 39 millones de números de Seguridad Social. La información estuvo a la venta en la web oscura desde 2020 y reapareció en pedazos hasta 2024. Según la fiscal de Nueva York, Letitia James, AT&T sostuvo hasta 2024 que los datos no procedían de sus sistemas, de modo que los clientes no recibieron aviso a tiempo.

La segunda es un incidente de acceso en la nube. En abril de 2024, unos atacantes usaron credenciales robadas por phishing para entrar en una cuenta de AT&T en un servicio de almacenamiento externo. De allí extrajeron los metadatos de llamadas y mensajes —números, duración, hora— de casi todos sus clientes inalámbricos: unos 110 millones de personas, incluidos abonados de otras operadoras que cursan tráfico por su red. La fiscalía californiana señala que la empresa no había activado la autenticación multifactor en ese servicio.

## El fallo no fue exótico

Ninguna de las dos historias requiere un ataque sofisticado ni un cero día. La primera es un problema de inventario y de respuesta: un conjunto de datos que llevaba años circulando, que la empresa negó reconocer y sobre el que no avisó a tiempo. La segunda es un control de acceso: una contraseña de empleado obtenida por phishing, una cuenta de nube sin segundo factor y unos metadatos almacenados sin cifrar en un tercero. La acusación californiana añade que la política de privacidad de AT&T contenía afirmaciones falsas o engañosas sobre la solidez de sus salvaguardas.

Los metadatos de llamadas no incluyen el contenido de las conversaciones, y la empresa lo repite cuando puede. Pero quién llama a quién y cuánto dura dibuja una red de contactos útil para ingeniería social, localización aproximada y fraude de SIM. Que estén en un almacenamiento externo sin generar y revisar alertas es una decisión de arquitectura, no una mala suerte.

## Las obligaciones que firma

El acuerdo le exige un programa de seguridad completo y un plan escrito de respuesta a incidentes. Según California y Oregón, debe:

- Auditar y vigilar a los proveedores que manejan datos de clientes.
- Generar y revisar alertas sobre amenazas potenciales.
- Cifrar los datos almacenados en plataformas de terceros.
- Exigir autenticación multifactor a determinados empleados.
- Formar a su plantilla contra phishing e ingeniería social cada año.
- Hacer pruebas de penetración y gestión de vulnerabilidades basadas en riesgo.
- Limitar y registrar quién accede a los datos personales.

Nada de eso es tecnología emergente: son controles que cualquier auditor pediría a una empresa mediana y que en una operadora con más de cien millones de clientes deberían ser el suelo. ¿Por qué hicieron falta 43 fiscales y dos años para fijarlos por escrito?

> «Las empresas que manejan las comunicaciones privadas de millones de estadounidenses tienen el deber de proteger la información personal de sus clientes», dijo Letitia James. «AT&T no protegió los datos sensibles de sus clientes y luego los mantuvo a oscuras cuando se filtraron en línea».

AT&T dijo a Reuters que había acordado resolver el asunto y que hace «inversiones sustanciales» para evitar incidentes similares. Ni admisión de responsabilidad ni explicación de por qué el segundo factor estaba apagado.

## Una cifra que engaña

Los titulares se quedan con los 59 millones, pero la aritmética ayuda a rebajar el ruido. Repartidos entre 43 estados salen unos 1,37 millones por estado. Frente al daño, los 39 millones de números de Seguridad Social expuestos equivalen a unos 1,5 dólares por número; los registros de llamadas de 110 millones de clientes, a medio dólar por afectado. No hay multa federal adicional en los documentos citados ni verificación independiente del cumplimiento más allá de los propios fiscales.

Un acuerdo con 43 estados no es una indemnización automática: exige reclamar y los pagos llegan tarde. Para quien cambió de operadora o nunca recibió aviso, un cheque de pocos dólares no arregla el riesgo de identidad.

## La métrica que hay que vigilar

El indicador útil no es el importe del acuerdo, sino tres cifras verificables en los próximos informes y auditorías. Primera, la cobertura real de la autenticación multifactor y del cifrado en plataformas de terceros, con porcentajes y no con adjetivos. Segunda, el tiempo medio entre la detección de un incidente y el aviso a los clientes: la acusación de retraso es la parte más grave del expediente. Tercera, si los estados publican un mecanismo de seguimiento y auditoría independiente, o si dentro de dos años todo queda en una nota de prensa.

La lección es incómodamente simple: las brechas que cuestan millones no siempre entran por un fallo exótico, sino por una cuenta de nube sin segundo factor y un archivo que la empresa se negó a reconocer como suyo. El acuerdo de AT&T pone precio a esa negligencia; la métrica que importa es si deja de repetirse.
