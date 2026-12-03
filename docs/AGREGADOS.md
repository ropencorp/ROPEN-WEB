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

## Fase 7 · Certificaciones y proceso

- **"Cómo trabajamos" promete el método, no el resultado.** El prototipo decía "con alcance y plazos cerrados". Lo cambiamos porque prometemos lo que controlamos: el alcance de una migración crece cuando se mide bien, y eso no depende de nosotros. Queda "con alcance y plazos acordados antes de empezar" (elegida el 2026-12-03): dice algo concreto y cierto, y no promete que no se muevan.
- **Paso 3 con la capacitación en condicional:** "Si lo necesitás, sumamos la capacitación a tu equipo al alcance." Es verdadera se cotice aparte o no. Si Nahuel confirma que va siempre incluida, vuelve la frase del prototipo.
- **Certificaciones: resumen con fuente pública, sin lista nominal.** No se publica la lista del prototipo. La sección muestra las dos cifras del listado de AppExchange (3 personas certificadas, 13 certificaciones), aclara que el 13 cuenta solo las alineadas a competencias y enlaza al listado. No se publica la calificación 5,00: el listado no aclara qué es el "4" de al lado. Tampoco el texto del prototipo sobre áreas (administración, arquitectura, IA…), que no tiene fuente.
- **Alternativa sin cifras, lista para usar.** Si Nahuel prefiere no destacar el 3, se ocultan las dos cifras y queda solo la línea "Certificaciones oficiales de Salesforce, verificables en nuestro listado de AppExchange", con el enlace. Cómo se hace: en `src/data/certificaciones.ts`, cambiar `export const certMostrarCifras = true;` a `false`. Es una línea y no toca nada más: la sección, el enlace y el link del menú siguen igual.
- **La lista por certificación se suma cuando Nahuel la arme**, con quién la tiene (no se muestra), quién la emitió, la fecha del chequeo de vigencia, el vencimiento y el enlace a la credencial. Las vencidas se ocultan solas.
- **Menú en español:** Inicio, Contacto, y el botón Menú / Cerrar.
