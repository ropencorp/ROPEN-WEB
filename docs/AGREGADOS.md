# Agregados respecto del prototipo

Decisiones nuestras que no están en `docs/prototipo/index.html`. Se anotan para que no parezcan deriva: cada una tiene un motivo y quién la aprobó.

## Fase 4 · Soluciones

- **Grilla de nubes en 5×2** en pantallas anchas (desde 1280 px) y 2 columnas en tablet. El `auto-fit` del prototipo dejaba 4+4+2.
- **La ventana devuelve el foco** a la tarjeta o al nodo del diagrama que la abrió.

## Fase 6 · Stack

- **Cada tecla cierra con una acción** en el panel. Aprobado el 2026-12-03.
  - Las 10 nubes muestran "Ver en detalle →", que abre la misma ventana de la Fase 4 (CloudDialog). Sin eso la sección era un callejón sin salida.
  - Las otras 8 (Claude, Apex y LWC, SAP, NetSuite, Odoo, Tango, Conexa, Flows) muestran "Hablemos de {nombre} →", que lleva a #contact. Así el panel tiene el mismo cierre en todas las teclas y no se lee como que a algunas les falta algo.
  - Dato: `cloud` en `src/data/stack.ts`. Panel: `src/components/sections/stack.tsx`.
- **Atajos de letras acotados a #stack en pantalla.** En el prototipo funcionaban en toda la página. Se ignoran al escribir en un campo, con una ventana abierta o con Ctrl, Alt o Cmd. En la Fase 10 se vuelven globales con su interruptor.
- **La pista no anuncia funciones que no existen.** Se quitó "Los números 1 a 6 te llevan a cada sección" hasta la Fase 10. La parte de arrastrar y doble clic solo aparece si el teclado 3D está activo.
- **Calidad del 3D medida, no solo detectada.** Además de la detección por memoria y núcleos (`src/lib/device-tier.ts`, con el valor por defecto de cada navegador escrito en el código), la escena mide los primeros 90 cuadros y baja sola a calidad liviana si van lentos. En Safari y Firefox no existe `deviceMemory`, así que sin la medición la detección no vería nada.
- **Respaldo si falla el 3D.** Sin WebGL, o si el chunk de three no carga, queda el teclado CSS con sus 18 botones. Con el 3D activo, esos botones siguen disponibles para teclado y lectores de pantalla.
