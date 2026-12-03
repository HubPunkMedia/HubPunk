---
title: 'Wi-Fi 7: la malla doméstica deja de ser un lujo'
description: 'Los primeros routers con 802.11be y operación multi-enlace convierten la cobertura total del hogar en un problema resuelto: canales de 320 MHz, latencia baja y salto automático entre bandas.'
pubDate: 2026-12-03
category: networks
translationKey: wifi7-mesh
image: /images/wifi7-mesh.png
imageAlt: 'Ilustración de una malla Wi-Fi 7: tres nodos neón enlazados por haces cian en una casa nocturna, con un haz magenta de respaldo'
sources:
  - title: 'Wi-Fi Alliance — Wi-Fi CERTIFIED 7'
    url: 'https://www.wi-fi.org/discover-wi-fi/wi-fi-certified-7'
  - title: 'IEEE 802.11be — Extremely High Throughput'
    url: 'https://standards.ieee.org/ieee/802.11be/10590/'
---

La certificación Wi-Fi CERTIFIED 7 de la Wi-Fi Alliance cerró el ciclo de lanzamiento de 802.11be, y con ella la característica que más cambia la vida doméstica: la **operación multi-enlace (MLO)**. Un dispositivo puede mantener sesiones simultáneas en 2,4, 5 y 6 GHz y repartir o duplicar tráfico entre ellas sin renegociar la conexión. No es un detalle de ficha técnica: es la diferencia entre una videollamada que se corta al pasar de la cocina al salón y una que ni se entera.

Durante años, el Wi-Fi del hogar se ha vendido en una carrera de números —más megas, más antenas, más generaciones— que rara vez se traducía en experiencia real. El problema nunca fue el pico de velocidad junto al router, sino la cola de la distribución: el dormitorio al fondo del pasillo, la terraza, el sótano. Wi-Fi 7 ataca por fin esa cola, y lo hace combinando tres piezas que por separado ya existían a medias.

## Qué cambia respecto a Wi-Fi 6E

- **Canales de 320 MHz** en la banda de 6 GHz: el doble de ancho que 6E, con tasas teóricas que superan los 40 Gbps agregados. En la práctica, el ancho importa menos por el pico y más porque hay más espacio libre donde esquivar interferencias.
- **MLO**: si una banda se congestiona o se corta, el tráfico sigue por la otra. El salto es imperceptible para videollamadas y juego en la nube, porque no hay renegociación: las sesiones ya estaban abiertas en paralelo.
- **4K-QAM**: un 20% más de datos por símbolo frente a 1024-QAM. Es una mejora condicional: solo aparece con señal limpia y cerca del punto de acceso, así que no esperes que arregle el dormitorio lejano.

La lectura conjunta es clara: 6E añadió una autopista nueva (6 GHz); 7 añade la inteligencia para usar varias autopistas a la vez y cambiar de carril sin frenar.

## La malla como producto de consumo

Los fabricantes han dejado de vender "repetidores" y venden sistemas de malla con backhaul dedicado. La combinación de MLO con un enlace inalámbrico de 6 GHz entre nodos elimina el viejo compromiso de los repetidores: perder la mitad del ancho de banda por retransmitir en la misma radio. Un repetidor clásico escucha y repite en el mismo canal, de modo que cada salto parte la capacidad; una malla con backhaul dedicado reserva una radio entera para hablar entre nodos y deja las demás para los clientes.

A eso se suma el roaming asistido: los nodos coordinan cuándo un dispositivo debe soltar un punto y agarrar otro, en lugar de dejar que el móvil se aferre a una señal moribunda porque "aún tiene una raya". El resultado medible no es un número de marketing sino dos: latencia estable bajo carga y ausencia de cortes al caminar por la casa.

> La regla práctica no cambia: cable donde se pueda, malla donde no. Wi-Fi 7 estrecha la distancia entre ambas opciones, no la borra.

Conviene además deshacer un mito: más nodos no es mejor. Una malla sobredimensionada genera interferencia propia y roaming innecesario. Dos nodos bien colocados, con backhaul cableado si la casa lo permite, superan a tres nodos apiñados en el mismo pasillo.

## Qué mirar al comprar

La etiqueta "Wi-Fi 7" no garantiza MLO en todas las bandas ni 320 MHz en todos los mercados: la regulación de 6 GHz varía por país y por potencia permitida. Conviene comprobar la ficha del fabricante y el listado de certificación de la Wi-Fi Alliance antes de pagar el sobreprecio de la generación nueva.

Tres preguntas útiles en la tienda o en la ficha web: ¿el MLO es simultáneo (varias radios a la vez) o solo conmutado (una radio que salta)? ¿el backhaul entre nodos es dedicado o compartido con los clientes? ¿los puertos cableados son de 2,5 Gbps o siguen siendo gigabit? Un router Wi-Fi 7 con puertos gigabit estrangula por cable todo lo que promete por aire: la fibra de 1 Gbps contratada no llega ni al nodo principal.

## Lo que la malla no arregla

Una malla excelente no convierte una mala conexión en buena. Tres problemas domésticos quedan fuera del alcance del estándar, y conviene resolverlos antes de gastar en la generación nueva.

El primero es el bufferbloat: cuando la línea se satura —una subida a la nube, una actualización de consola—, las colas del router disparan la latencia de todo lo demás, incluido el juego y la videollamada. Se combate con gestión activa de colas (SQM, fq_codel) en el router, no con más antenas. Muchos equipos de malla la incorporan; activarla y medir la latencia bajo carga es la mejora más barata de toda esta lista.

El segundo es la segmentación: decenas de dispositivos IoT con firmware abandonado conviven con el portátil del trabajo. Una red de invitados o una VLAN para los aparatos tontos limita el daño cuando —no si— uno se compromete. WPA3 ayuda en el aire, pero no sustituye a separar lo que no debería hablarse.

El tercero es el mantenimiento: una malla es un ordenador distribuido con superficie de ataque propia. Actualizaciones automáticas de firmware, contraseñas de administración distintas a las del Wi-Fi y desactivar la gestión remota si no se usa son higiene básica que ningún estándar nuevo trae de fábrica.

Resueltos esos tres, la malla Wi-Fi 7 hace lo que promete. Sin resolverlos, solo reparte más rápido una red que sigue teniendo los mismos agujeros.

## El parque instalado manda

Nada de esto sirve si los clientes no acompañan. MLO exige soporte en el dispositivo: los móviles y portátiles de las dos últimas generaciones lo incorporan, pero el televisor de 2021 y la consola de 2019 seguirán hablando Wi-Fi 5/6 para siempre. La malla Wi-Fi 7 mejora su vida igualmente —mejor roaming, mejor backhaul— pero no les regala las funciones nuevas.

Por eso el consejo de compra es aburrido y correcto: si tu parque de dispositivos es antiguo y tu casa pequeña, un buen Wi-Fi 6 sigue siendo la compra racional. Wi-Fi 7 merece el sobreprecio en casas grandes, con muchos clientes concurrentes y con dispositivos ya capaces de aprovecharlo. La generación no es un salto de fe: es una herramienta para un problema concreto, y conviene tener ese problema antes de comprar la solución.