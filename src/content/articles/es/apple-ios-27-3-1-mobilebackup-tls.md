---
title: 'Apple parchea tres fallos en iOS 27.3.1: un zero-day en las copias de seguridad y un error de TLS que llevaría desde 2018'
description: 'iOS 27.3.1 e iPadOS 27.3.1, publicados el 21 de diciembre, corrigen un zero-day en MobileBackup que Apple vincula a un «ataque extremadamente sofisticado», un fallo de validación de certificados en BoringSSL y una fuga de IP con Private Relay activado. El fallo con más titulares no es el de mayor nota.'
pubDate: 2026-12-23T19:05:00Z
category: computing
translationKey: apple-ios-2731-three-fixes
image: /images/apple-ios-2731-three-fixes.png
imageAlt: 'Ilustración neón sobre fondo oscuro de un teléfono esquemático cuyos datos fluyen hacia un gestor de copias de seguridad, con un candado roto y un certificado de TLS marcado en cian y magenta'
sources:
  - title: 'Apple — About the security content of iOS 27.3.1 and iPadOS 27.3.1'
    url: 'https://support.apple.com/en-us/150281'
  - title: 'CyberScoop — Apple patches iPhone flaws, including one suspected in targeted attacks'
    url: 'https://cyberscoop.com/apple-patches-ios-27-3-1-zero-day-cve-2026-145459-mobilebackup/'
draft: false
---

Apple publicó el lunes 21 de diciembre iOS 27.3.1 e iPadOS 27.3.1, una revisión de una sola décima que corrige tres vulnerabilidades. Dos de ellas recuerdan que un parche no se mide por el titular: la que ha ocupado portadas es un zero-day en MobileBackup (CVE-2026-145459) que Apple vincula a un «ataque extremadamente sofisticado contra individuos concretos»; la de mayor nota, en cambio, es un fallo de validación de certificados en BoringSSL (CVE-2026-114015) que, según un investigador, podría arrastrarse desde 2018. El tercero (CVE-2026-145443) permitía a una página web averiguar la IP del usuario con Private Relay activado. Los tres afectan a iPhone 11 y posteriores y a los iPad de generaciones recientes; para equipos anteriores Apple no documenta aún una versión corregida.

## Un zero-day en el gestor de copias de seguridad

CVE-2026-145459 vive en MobileBackup, el componente que maneja las copias de seguridad del dispositivo. En su ficha, Apple describe el impacto así: procesar una base de datos SQLite creada maliciosamente puede llevar a la ejecución arbitraria de código. La corrección consistió en restringir las carpetas donde se procesan bases SQLite durante la copia. Es decir, no se parcheó el motor de base de datos, sino el perímetro de qué archivos de copia se aceptan y desde dónde. Ese tipo de arreglo cambia el alcance de un fallo, no elimina la clase de error: cualquier otro analizador que lea datos de una copia sin límites claros vuelve a quedar expuesto.

Apple añade que «tiene constancia de un informe que indica que este problema podría haberse aprovechado en un ataque extremadamente sofisticado contra individuos concretos», en versiones de iOS anteriores a 27.3. La frase es deliberadamente estrecha. No nombra a los atacantes, no describe a las víctimas ni detalla cómo llegó el archivo manipulado al teléfono. Tampoco publica un indicador técnico que permita saber si un dispositivo fue comprometido antes del parche, y la ficha no ofrece alternativa a actualizar.

El fallo lo reportaron Maddie Stone, de OpenAI, y Bill Marczak, del Citizen Lab de la Escuela Munk de la Universidad de Toronto. La participación del Citizen Lab —laboratorio especializado en spyware mercenario— ha llevado a varios analistas a leer el caso como un ataque de ese tipo; es una inferencia razonable, no un dato de Apple.

## El fallo más grave del lote no es el zero-day

La misma actualización corrige CVE-2026-114015, un problema de validación de certificados en BoringSSL, la biblioteca de TLS que iOS usa para el cifrado de conexiones. La ficha de Apple reconoce que un atacante en una «posición privilegiada en la red» puede interceptar tráfico, y CyberScoop le asigna una nota de 8,1 sobre 10, la más alta de las tres.

Alex Radocea, fundador de Supernetworks, publicó el 21 de diciembre un análisis del mecanismo: si el certificado de hoja (el primero de la cadena) no se puede analizar, el bucle continúa y se acepta un certificado inválido. Es la misma familia de errores que el histórico «gotofail» de 2014. Radocea estima que el fallo podría estar presente en dispositivos en producción desde 2018, cuando BoringSSL pasó a ser la opción por defecto, lo que amplía la ventana de exposición. Apple no confirma esa antigüedad. La ficha atribuye el hallazgo a Substrate, con informes posteriores de Jeffrey Crowell y Tyler Nighswander (Codex Security de OpenAI y Anthropic Research, respectivamente) y de Katherine Joan Leaver.

Por qué importa más que un zero-day puntual: un error de validación de certificados no necesita un archivo raro ni un objetivo escogido. Basta con situar al atacante en medio de la conexión —una red Wi-Fi gestionada, un portal cautivo, un operador— para que el cliente TLS acepte una identidad falsa sin avisar. Apple corrigió el problema abortando la validación cuando el certificado de hoja falla; el arreglo no se limita a las versiones citadas en la ficha de iOS.

## Private Relay: la IP que se escapa

El tercer fallo, CVE-2026-145443, está en WebKit y su impacto es distinto: una web puede determinar la dirección IP del usuario con Private Relay activado, el proxificado de iCloud+. Apple lo zanja como un problema de divulgación de información resuelto con una mejor gestión de estado, sin detallar el vector. El hallazgo es de Talal Haj Bakry y Tommy Mysk, de Mysk Inc. Según CyberScoop, el comportamiento se había corregido en agosto y resurgió en iOS 27.3 la semana anterior, un patrón de regresión que conviene seguir.

## «Ataque extremadamente sofisticado»: qué dice y qué no

La fórmula aparece en Apple cada vez que se enfrenta a campañas localizadas, no masivas. Lo que la ficha afirma: existe un informe de explotación contra individuos concretos y el fallo se corrigió restringiendo el uso de SQLite durante las copias. Lo que no afirma: identidad o motivación de los atacantes, número de víctimas, país, ni si CVE-2026-145459 se encadenó con otro error. Tampoco hay mitigación intermedia: sin parche, no hay consejo.

El contexto ayuda a leer el alcance. Durante 2026 Apple ha cerrado otros fallos explotados en campañas dirigidas, como un error de corrupción de memoria en febrero o un zero-day en CoreGraphics planificado en septiembre. La novedad de esta actualización no es la vigilancia de un objetivo concreto, sino que, en el mismo paquete, viaja un fallo de TLS con nota 8,1 y una ventana de exposición que un investigador eleva a ocho años. Cuando conviven un cero-día para espiar a una persona y un error de certificados al alcance de cualquiera, el orden de prioridad no debería venir dado por el titular.

## Qué conviene vigilar

- El catálogo de CISA: el zero-day se añadió a su registro de vulnerabilidades explotadas el 22 de diciembre, con plazo de remediación para agencias federales de EE. UU. el 25. Es un indicador de urgencia, no de volumen real de ataques.
- Si Citizen Lab, OpenAI o Substrate publican análisis con indicadores: cómo llegó la base SQLite al dispositivo y si hubo cadena con otro fallo.
- Si Apple confirma o refuta la estimación de 2018 para BoringSSL, y si el arreglo llega a macOS, watchOS o visionOS.
- La regresión de Private Relay en las próximas betas, y cuántos zero-days de iOS se documentan en 2026.

La métrica honesta no es «parcheado» o «no parcheado», sino cuántos dispositivos quedan fuera del alcance de la versión corregida y cuántos días pasan hasta que Apple publica el retroporte. Un zero-day para vigilar a una persona es grave; un certificado que deja de verificar la identidad de la contraparte es grave para todos los que no actualicen.
