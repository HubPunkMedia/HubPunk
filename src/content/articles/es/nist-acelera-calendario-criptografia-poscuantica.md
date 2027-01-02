---
title: 'NIST adelanta el calendario poscuántico: P-256 y Ed25519 quedan prohibidos desde 2028 y el resto de la clave pública clásica desde 2033'
description: 'El 30 de diciembre, cinco organismos de EE. UU. publicaron un comunicado conjunto que identifica qué algoritmos migrar primero a criptografía poscuántica, y NIST reescribió su calendario de transición: las curvas de menos de 384 bits quedan obsoletas ya y prohibidas desde 2028; RSA y P-384, desde 2029; todo lo vulnerable a cuántica, previsto para 2033. Los nuevos estados y fechas sustituyen a SP 800-131A y NIST IR 8547 y se publican en una página con catálogo legible por máquina.'
pubDate: 2027-01-02T16:15:00Z
category: quantum
translationKey: nist-pqc-transition-timelines
image: /images/nist-pqc-transition-timelines.png
imageAlt: 'Ilustración neón en cian y magenta sobre fondo oscuro: una línea temporal luminosa con cuatro hitos en la que una llave y un candado clásicos se deshacen en partículas y se recomponen como una estructura reticular cristalina'
sources:
  - title: 'NIST CSRC — Accelerating Cryptographic Algorithm Transition Timelines (30 de diciembre de 2026)'
    url: 'https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition'
  - title: 'NIST — USG Follow-Up Joint Statement on Post Quantum Cryptography (30 de diciembre de 2026)'
    url: 'https://www.nist.gov/news-events/news/usg-follow-joint-statement-post-quantum-cryptography'
draft: false
---

El 30 de diciembre, cinco organismos del Gobierno de Estados Unidos —la Oficina del Director Nacional de Inteligencia, la Oficina del Director Nacional de Cibernética, la NSA, la CISA y NIST— publicaron un comunicado conjunto que identifica qué algoritmos deben migrarse primero a criptografía poscuántica (PQC). El mismo día, NIST publicó su calendario de transición revisado, una página que asigna a cada algoritmo aprobado un estado y las fechas en que cambia, y que sustituye a las guías de SP 800-131A y NIST IR 8547. La lectura rápida: P-256 y Ed25519 dejan de ser aceptables en doce meses. La completa exige entender qué significan «obsoleto», «prohibido» y «uso heredado».

## Un calendario en cuatro fechas

NIST resume el cambio en cuatro hitos:

- **Ahora:** la criptografía de curva elíptica sobre curvas de menos de 384 bits —P-224, P-256, Ed25519, K-233, B-233, K-283 y B-283— queda obsoleta, y NIST recomienda migrar ya. Diffie-Hellman y MQV de campo finito con parámetros tipo FIPS 186 quedan prohibidos.
- **Después del 31 de diciembre de 2027:** esas curvas quedan prohibidas, salvo para uso heredado: verificar firmas y recalcular claves de información ya protegida.
- **Después del 31 de diciembre de 2028:** el resto de algoritmos de clave pública vulnerables a cuántica, como RSA y las curvas de 384 bits o más (P-384, P-521, Ed448), quedan obsoletos.
- **Después del 31 de diciembre de 2032:** está previsto que todos los algoritmos de clave pública vulnerables a cuántica queden prohibidos con carácter general.

La página cubre 78 algoritmos, desglosados por parámetros y por uso, y ofrece un catálogo legible por máquina en JSON y CSV (versión 0.1.0) que las organizaciones pueden integrar en su inventario.

## Dos relojes, no uno

La razón declarada combina dos presiones: el avance hacia un ordenador cuántico criptográficamente relevante y los avances criptanalíticos revelados recientemente por laboratorios de frontera de superinteligencia de Estados Unidos, que afectan a los algoritmos de clave pública tradicionales. El comunicado del 2 de diciembre ya hablaba de hallazgos matemáticos que suponen un riesgo para parte de esa criptografía; el del 30 mantiene la evaluación y le añade urgencia.

El texto no desglosa qué hallazgo afecta a qué familia, pero el orden de las fechas encaja con esa doble presión: las curvas pequeñas caen primero y RSA conserva un año más de aceptabilidad. NIST, mientras tanto, afirma que ha evaluado la investigación reciente y mantiene su confianza en sus estándares: ML-KEM (FIPS 203), ML-DSA (FIPS 204) y SLH-DSA (FIPS 205) siguen siendo aceptables para todos los usos.

## Qué significan «obsoleto», «prohibido» y «uso heredado»

El estado no depende solo del algoritmo, sino del uso. Un mismo P-256 puede estar obsoleto para firmar, prohibido para establecer claves nuevas y seguir siendo válido para verificar. NIST define cuatro estados: aceptable, obsoleto (puede usarse, con un riesgo que la parte que confía debe evaluar), prohibido y uso heredado (prohibido para aplicar protección nueva —cifrar, firmar, establecer claves—, pero permitido para procesar información ya protegida). Ese matiz evita que el cambio rompa la base instalada: desde 2028 se podrá verificar una firma antigua con P-256, pero no generar una nueva.

Hay además una válvula de escape: cuando la firma o el establecimiento de claves queden prohibidos, el esquema clásico podrá seguir siendo un componente de una firma dual o de un establecimiento de claves compuesto, por ejemplo combinado con ML-KEM, siempre que otro componente esté aprobado. Es la puerta de los despliegues híbridos.

> «Esta llamada a acelerar la migración a PQC debe tratarse con un mayor sentido de urgencia y priorización», afirma el comunicado conjunto.

## Qué priorizar: la lista del comunicado

El comunicado concreta cuatro familias: DSA, los grupos de Diffie-Hellman obsoletos (como los grupos IKE 22, 23 y 24), la criptografía de curva elíptica basada en emparejamientos y la de curvas de campo primo distintas de P-384 o P-521, como ECDH P-256, ECDSA P-256 o Ed25519. Las tres primeras son, según el texto, las más vulnerables y deben mitigarse de inmediato: reconfigurando a criptografía aprobada, aplicando controles compensatorios o añadiendo capas de protección hasta que llegue la actualización. Para el resto, el criterio es de prioridad y no de calendario: primero los activos de alto valor, y después factores como la confidencialidad a largo plazo de datos sensibles, las claves que sostienen la infraestructura de confianza, la exposición (un sistema accesible desde internet antes que uno interno) y el tiempo necesario para la transición.

Como paso intermedio, el texto recomienda migrar a algoritmos aún aprobados por NIST, y recuerda a los sistemas de seguridad nacional que deben ir a CNSA 2.0, o a CNSA 1.0 mientras las implementaciones de 2.0 no sean posibles. El comunicado cita además la Orden Ejecutiva 14412, firmada en junio de 2026.

## Lo que no dice

Conviene no leer de más. NIST no afirma que exista un ordenador cuántico capaz de romper RSA; dice que el progreso hacia uno criptográficamente relevante, junto con los avances de los laboratorios de frontera, hace la migración más urgente. Tampoco cambia nada en la criptografía simétrica: AES (FIPS 197), SHA-2 y SHA-3 siguen siendo aceptables para todos los usos. El calendario de las funciones hash con 112 bits de resistencia a colisiones —SHA-1 fuera de las firmas, SHA-224, SHA-512/224, SHA3-224— es otro reloj: obsoletas ahora, prohibidas desde 2031 para proteger y uso heredado para verificar.

Dos avisos sobre la forma. El plazo de 2032 dice «está previsto», no «quedará»: es un plan, y NIST se reserva revisarlo. Además, los estados y fechas de una página web sustituyen a los de dos documentos normativos y se actualizarán a medida que se evalúen nuevos resultados.

## La métrica que hay que vigilar

La primera señal es la versión del catálogo: hoy 0.1.0. Cada cambio de versión y cada movimiento de fechas indica que NIST ha reevaluado el riesgo, y las organizaciones que integren el catálogo en su inventario heredarán esos cambios sin tocar un estándar. La segunda es el plazo de 2032: si pasa de «previsto» a fecha firme. La tercera, más práctica, es la penetración de los esquemas híbridos en TLS, IPsec y firma de código, porque la excepción del establecimiento compuesto es lo que permite migrar sin romper nada. Y la cuarta es la proporción de certificados, claves SSH y firmas que siguen en P-256 o Ed25519: es el plazo más corto del calendario y el que más superficie tiene.
