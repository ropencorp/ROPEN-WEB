# Hallazgos

Problemas de contenido encontrados durante el traspaso del prototipo, con lo que se decidió.

## Regla: los datos del prototipo necesitan fuente

Todo lo que venga de `docs/prototipo` y parezca un dato —una cifra, un identificador, un nombre de cliente, un testimonio— necesita fuente antes de publicarse. El prototipo lo escribió alguien para que se viera bien, no para que fuera cierto.

Ya pasó dos veces en la Fase 5 (las cifras y los números de proceso del caso SIREX, abajo). Se aplica en cada fase **antes de construir, no después**: el plan de cada fase lista los datos que toma del prototipo y cuáles tienen fuente; los que no la tienen quedan fuera hasta confirmarlos.

## 2026-12-03 · Cifras del caso SIREX que no cierran con la propia página

El prototipo (`docs/prototipo/index.html`) mostraba cuatro cifras en el caso SIREX Bios. Dos se contradicen con el contenido que tienen al lado:

| Cifra del titular | Lo que muestra la página | Diferencia |
|---|---|---|
| 5 criterios de aprobación en un solo flujo | El paso 2 del flujo enumera 4: límite de crédito, días de atraso, condición de venta y deuda del médico | Falta un criterio o sobra uno en la cifra |
| 11 procesos de Tango integrados | La terminal muestra 8 procesos (7 sincronizaciones y el envío del pedido) | Faltan 3 procesos o la cifra está inflada |

En una página cuyo objetivo es dar confianza técnica, un número que se contradice con el contenido de al lado hace más daño que no tener el número.

Las otras dos cifras (12 sincronizaciones programadas y 0 recarga manual de pedidos en el ERP) tampoco tienen fuente fuera del prototipo.

**Decisión:** ninguna cifra se publica hasta confirmarla con quien llevó el proyecto. El bloque de cifras no se muestra (`stats: []` en `src/data/casos.ts`, con los valores del prototipo anotados en un comentario).

## 2026-12-03 · Números de proceso en la terminal simulada

La terminal del caso SIREX mostraba números de proceso de Tango (2117, 952, 87, 10348, 17668, 12205, 17953 y 19845) y el alias de org `SIREX_PROD`. Salieron del prototipo, sin otra fuente. No se pudo confirmar si son identificadores estándar del producto Tango o datos internos de la instalación de SIREX.

**Decisión:** se quitaron los números de proceso y el alias hasta confirmarlo. Si son internos del cliente, la etiqueta "simulación" no alcanza: sería publicar datos internos de un cliente. La terminal conserva los nombres de las entidades y los códigos de tabla de Tango (GVA14, GVA23, STA11, GVA10, GVA21): son del esquema de Tango, iguales en toda instalación, no datos de SIREX (confirmado).
