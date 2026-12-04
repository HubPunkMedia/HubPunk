---
title: 'Cloudflare adelanta a 2027 su red poscuántica: el cifrado ya está, la autenticación es el problema'
description: 'Cloudflare moverá toda su plataforma a criptografía poscuántica en 2027, dos años antes de lo previsto, tras el aviso de la NSA, la CISA y la ONCD. El cifrado TLS ya cubre el 73% de las conexiones, pero los certificados siguen siendo clásicos: ahí está el verdadero cuello de botella.'
pubDate: 2026-12-04T19:00:45Z
category: networks
translationKey: cloudflare-pqc-2027
image: /images/cloudflare-pqc-2027.png
imageAlt: 'Ilustración abstracta de una red global migrando a criptografía poscuántica: un escudo de nodos cian y magenta sobre un globo oscuro, con un árbol de certificados hexagonales y paquetes cifrados recorriendo fibras luminosas'
sources:
  - title: 'Cloudflare Blog — Project Quantum Leap: Cloudflare will be fully post-quantum in 2027'
    url: 'https://blog.cloudflare.com/project-quantum-leap/'
  - title: 'MLQ.ai — Cloudflare moves its fully post-quantum deadline up two years to 2027'
    url: 'https://mlq.ai/news/cloudflare-moves-its-fully-post-quantum-deadline-up-two-years-to-2027/'
draft: false
---

El 3 de diciembre de 2026, Cloudflare anunció que toda su plataforma —productos e infraestructura interna— será «completamente poscuántica» en 2027, dos años antes del objetivo de 2029 fijado apenas un año atrás. El titular invita a leerlo como una carrera contra los ordenadores cuánticos, pero lo interesante no es la fecha: es el orden de las tareas. Cloudflare migra el cifrado desde 2019 y presume de que el 73% de las conexiones humanas a su red ya viajan protegidas con algoritmos poscuánticos. Lo que aún no ha cambiado son los certificados que prueban con quién hablas. El anuncio admite, en el fondo, que la mitad fácil está hecha y la difícil apenas empieza.

## Qué cambia exactamente

El compromiso tiene cuatro hitos concretos. A finales de 2026, los componentes clave —como su autoridad de certificación interna— deben soportar criptografía poscuántica. En el primer trimestre de 2027, Cloudflare quiere estar lista para emitir certificados poscuánticos basados en árboles de Merkle (MTC, por sus siglas en inglés). En el segundo trimestre, las interfaces internas y de cliente deben aceptar tokens JWT poscuánticos y conexiones TLS y SSH cifradas y autenticadas con criptografía poscuántica. Y a lo largo de 2027, todos los productos y su infraestructura deben quedar «completamente poscuánticos», y exigirá a sus proveedores críticos usar estos algoritmos.

El detalle importa porque «completamente poscuántico» es una afirmación de alcance limitado: describe los sistemas que Cloudflare controla, no la Internet entera. La mayoría de las conexiones criptográficas implican a más de una parte, y la compañía admite que necesitará a los organismos de estandarización, a otros proveedores y al software libre para que la transición funcione.

## Por qué se adelanta

La razón original era el ordenador cuántico, capaz en teoría de romper la criptografía de clave pública basada en RSA y curvas elípticas. La segunda, según Cloudflare, es la investigación acelerada por inteligencia artificial. Cita su propio análisis de riesgo y la declaración conjunta que la NSA, la CISA y la Oficina del Director Nacional de Ciberespacio publicaron el 2 de diciembre, un texto más matizado de lo que sugiere el revuelo:

> «Los avances recientes no representan una amenaza inmediata y generalizada para esa criptografía», admite la declaración, que aun así pide a la industria y al Gobierno «actualizar con celeridad nuestra infraestructura digital».

Es decir: no hay un pánico justificado, pero tampoco margen para la complacencia. El razonamiento de fondo es el «cosecha ahora, descifra después»: un adversario puede grabar hoy tráfico cifrado y guardarlo hasta disponer de un criptoanálisis capaz de abrirlo. Por eso el tráfico que debe seguir siendo confidencial durante años necesita protección poscuántica ya, y por eso Cloudflare priorizó el cifrado. Los estándares del NIST que sostienen esta migración —ML-KEM para el intercambio de claves y ML-DSA o SLH-DSA para las firmas— son esquemas de retícula y de hash ya publicados, no prototipos.

## Cifrar no es autenticar

Casi todos los titulares se saltan esta distinción. El cifrado protege *qué* envías; la autenticación demuestra *a quién*. Cloudflare actualizó primero el cifrado a propósito, porque el riesgo de grabación existe desde hoy. La autenticación podía esperar mientras llegara antes de que alguien pudiera romperla. La investigación acelerada por IA cambió ese cálculo, y sustituir la autenticación de toda la Internet lleva años, no meses.

El problema es que los certificados poscuánticos son mucho más grandes. Una firma ML-DSA ocupa miles de bytes frente a las decenas de una ECDSA, y una cadena poscuántica puede inflar el saludo TLS hasta extremos incómodos para la latencia y para dispositivos modestos. Ese sobrecoste hace lenta la migración de la infraestructura de clave pública (WebPKI). El 73% de conexiones cifradas mide solo la mitad del problema, el intercambio de claves; la otra mitad, los certificados que validan la identidad del servidor, sigue anclada en RSA y curvas elípticas.

## El cuello de botella: la WebPKI

Para atacar esa mitad, Cloudflare apuesta por los certificados de árbol de Merkle. La idea es que la autoridad de certificación firme una única raíz que agrupa muchos certificados, y que cada servidor entregue su hoja más una prueba de pertenencia al árbol, en lugar de una firma individual enorme. Así se reparte el coste de la firma poscuántica entre miles de certificados y el saludo TLS vuelve a tamaños manejables. Cloudflare pilotó el formato con Chrome este año y promete emitir los primeros MTC a principios de 2027, de forma gratuita, para todos los nombres alojados en su red.

El obstáculo es que un certificado solo sirve si el navegador lo acepta y si el resto de autoridades lo reconocen. Los MTC son un borrador del IETF, no un estándar cerrado, y su adopción depende de navegadores, sistemas operativos y otras autoridades de certificación que no rinden cuentas a Cloudflare. A eso se suman los servidores de origen, los dispositivos industriales y el internet de las cosas, muchos de ellos con firmware que nadie volverá a tocar. La fecha de 2027 es un compromiso de una empresa sobre su propia plataforma, no una garantía de que el ecosistema entero la acompañe.

## Qué significa si no eres Cloudflare

A sus clientes les ofrece atajos: Cloudflare Tunnel cifra el tramo hasta el origen, Cloudflare One soporta acuerdo de claves poscuántico en sus conexiones SASE y Access cubre el acceso administrativo por SSH. Pero esa protección cubre el segmento que pasa por Cloudflare, no los extremos. Si tu origen sigue usando RSA y tu cliente no negocia un grupo poscuántico, el eslabón débil persiste. La migración poscuántica no se compra como un interruptor: se planifica por tramos, empezando por inventariar dónde se usan RSA y curvas elípticas.

## La métrica que hay que vigilar

El indicador útil no será el comunicado, sino tres cifras verificables. Primera, qué porcentaje de conexiones están *autenticadas* y no solo cifradas con criptografía poscuántica: ese número, hoy muy inferior al 73%, mide el avance real. Segunda, cuántos MTC se emiten y cuántos navegadores y autoridades los aceptan en producción, no en un piloto. Tercera, si la fecha de 2027 se cumple y si una auditoría externa confirma el «completamente poscuántico».

Hasta que existan esas mediciones, la pregunta honesta no es «¿está Cloudflare a salvo de los cuánticos?», sino «¿qué tramo de mi tráfico sigue autenticándose con criptografía que un ordenador cuántico podrá romper?». El escepticismo aquí no va contra la tecnología, que es sólida, sino contra la prisa por venderla como una meta cumplida antes de que lo esté.
