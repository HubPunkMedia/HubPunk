---
title: 'Thinking Machines abre Inkling Interaction: un modelo que escucha, mira y actúa mientras habla'
description: 'Thinking Machines Lab abre en EE. UU. una vista previa gratuita de Inkling Interaction, un modelo de 410.000 millones de parámetros totales y 11.600 millones activos que mantiene la conversación en tiempo real mientras lanza tareas en ramas paralelas. Los números son de la empresa, el acceso es limitado y sus propios límites son la parte más honesta del anuncio.'
pubDate: 2026-12-20T13:05:00Z
category: ai
translationKey: thinking-machines-inkling-interaction
image: /images/thinking-machines-inkling-interaction.png
imageAlt: 'Ilustración neón de un núcleo de IA verde sobre fondo oscuro, rodeado de ondas de audio cian, marcos de vídeo magenta y ramas luminosas que se bifurcan y vuelven al flujo principal'
sources:
  - title: 'Thinking Machines Lab — Introducing Inkling Interaction'
    url: 'https://thinkingmachines.ai/news/inkling-interaction/'
  - title: 'TechCrunch — Thinking Machines launches its real-time AI model in limited preview'
    url: 'https://techcrunch.com/2026/12/17/thinking-machines-launches-its-real-time-ai-model-in-limited-preview-about-seven-months-after-first-showing-it/'
draft: false
---

Thinking Machines Lab abrió el 17 de diciembre una vista previa pública de Inkling Interaction, un modelo de voz, vídeo y pantalla compartida que escucha y responde a la vez, decide cuándo intervenir y lanza tareas en segundo plano mientras sigue hablando. El anuncio cumple una promesa de mayo: la empresa de Mira Murati presentó entonces un prototipo de «modelos de interacción» y prometió una vista previa limitada en unos meses. Siete meses después hay demostración web gratuita, pero solo en Estados Unidos, para mayores de 18 años y con 15 sesiones diarias de seis minutos. La interfaz de programación sigue en manos de unos pocos socios. Los titulares piden calma.

## Qué se puede probar hoy

Para entrar en el playground hay que verificar un medio de pago, aunque la empresa asegura que no cobrará: puede quedar una retención temporal. La cámara está apagada por defecto y las sesiones se graban para seguridad, con la promesa de que no se usan para entrenar modelos. Los artefactos creados —gráficos, páginas, modelos 3D— duran solo lo que dura la sesión y no se pueden exportar.

- **Modelo:** familia Inkling 2, unos 410.000 millones de parámetros totales y 11.600 millones activos; en mayo el prototipo tenía 276.000 millones, según TechCrunch.
- **Acceso:** demo web gratuita en EE. UU. para mayores de 18 años; 15 sesiones al día de hasta seis minutos.
- **API:** vista previa para socios de diseño y lista de espera; acceso general «en los próximos meses».

## Cómo funciona: micro-turnos y ramas paralelas

La idea de fondo es que la interactividad no sea una capa que envuelva a un modelo de turnos, sino parte del modelo. El sistema trabaja con micro-turnos: cada 200 milisegundos procesa una trama con dos tokens de audio de entrada y de salida, la mitad que en mayo. Para vídeo usa un codificador de percepción; para audio, el esquema dMel.

El entrenamiento se reforzó en lo que suele faltar en tiempo real: datos de conversación simultánea multiplicados por cuatro hasta 400.000 millones de tokens y un ajuste intermedio de 500.000 millones con contexto largo. La empresa separó las leyes de escala en dos preguntas —qué dice el modelo y cuándo lo dice—: la diferencia entre interrumpir sin motivo y callar cuando toca.

El mecanismo más interesante es la decodificación paralela. El flujo principal —escuchar, mirar y hablar— nunca se detiene para escribir una llamada a herramienta. El modelo gasta un token y bifurca una rama de su árbol de cómputo por referencia, sin copiar el contexto. Esa rama ejecuta una tarea con herramientas del Protocolo de Contexto de Modelo (MCP) o arranca una sesión en un modelo de respaldo, y fusiona el resultado cuando llega. Puede mantener varias sesiones agenticas a la vez y coordinarlas entre sí. En el playground, el respaldo es Inkling 2 Small, de 594.000 millones de parámetros totales y razonamiento bajo.

A diferencia del esquema «sistema 1 / sistema 2», aquí rama y flujo comparten árbol y se decodifican en paralelo, con compactación asíncrona de contexto.

> «La interactividad debería formar parte del propio modelo y no ser un andamiaje externo», resume la empresa en su nota.

## Los números: quién los mide

La tabla es de la empresa y conviene leer la letra pequeña. Inkling Interaction aparece en dos modos: autónomo y con modelo de respaldo. En el índice de voz a voz de Artificial Analysis marca 86,9 y 87,4 frente a 86,6 de Gemini 4 Live. TechCrunch señala el matiz: gana por tres décimas, pero empieza a hablar más tarde, unos 0,55 segundos frente a 0,41.

En agentes de voz con herramientas, τ-Voice 2.0 marca 78,9 y 88,4 según el modo; τ-Banking cae a 12,4 sin respaldo y sube a 34,0 con él. En vídeo e interacción, QIVD llega a 80,9 e InteractionBench a 48,9 frente a 31,3 del modelo comparable. Varias celdas rivales las midió la propia Thinking Machines con sus interfaces públicas, y la nota lo marca con asterisco: son resultados de empresa.

## Los límites que la propia empresa reconoce

La sección de limitaciones, escrita sin maquillaje, es la parte más útil. El modelo suele esperar a que el usuario termine de hablar antes de actuar, aunque la intención ya esté clara, porque el entrenamiento por refuerzo aprendió a equilibrar rapidez con llamadas innecesarias. En cadenas largas de herramientas dependientes —verificar identidad, subir un límite, registrar un beneficiario, mover dinero, disputar cargos— pierde el rastro de las dependencias si trabaja solo.

El playground limita el vídeo a una imagen por segundo, así que puede perder movimientos rápidos; el modelo y la API admiten tasas mayores. Cuando el texto es solo parcialmente legible, puede inventarlo en lugar de decir que no lo ve. Y el salto entre modos es la mejor advertencia: las tareas difíciles mejoran mucho con respaldo, de modo que el «modelo en tiempo real» es a menudo la puerta de entrada a otro sistema. Sesiones de seis minutos y artefactos no exportables confirman que el playground es una vitrina.

## La promesa y su contexto

Inkling Interaction demuestra una arquitectura defendible: un modelo continuo que escucha, mira y habla, y que delega trabajo sin congelar la conversación. Tiene usos plausibles —tutores que corrigen en directo, asistentes clínicos que callan, guías en pantalla, robots por MCP— y la empresa ha sido explícita sobre el despliegue por etapas y las voces de referencia para evitar suplantaciones.

Alrededor hay ruido: una valoración en torno a 40.000 millones de dólares frente a los 50.000 que se rumoreaban, bajas de cofundadores y una película sobre la crisis de OpenAI. Murati declaró a Wired que espera ganarse la confianza «haciendo de forma consistente lo que digo que voy a hacer». Es una promesa de método, no una prueba de producto.

## La métrica que hay que vigilar

La cifra que importa no es 86,9 contra 86,6, sino tres cosas comprobables cuando abra la API. Primera, cuántas tareas se inician antes de que el usuario termine de hablar. Segunda, la latencia del audio en sesiones largas con varias ramas activas: medio segundo medido en preguntas claras no dice nada de una conversación de una hora. Tercera, la tasa de errores al leer texto poco nítido y al encadenar herramientas dependientes sin respaldo.

Si esas métricas se publican con independencia y se sostienen, Inkling Interaction será el primer término de comparación para una nueva clase de modelos; si llegan solo las buenas, habrá que preguntar cuánto de «tiempo real» hay en la demo y cuánto de turno disfrazado.
