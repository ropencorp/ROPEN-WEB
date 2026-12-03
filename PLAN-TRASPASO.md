# Plan de traspaso: prototipo de la home → sitio Next.js de Ropencorp

Referencia visual y funcional: `docs/prototipo/index.html` (abrirlo en el navegador).
Es un prototipo en HTML/JS puro. No se copia tal cual: se porta a componentes React
usando las convenciones del repo (Tailwind con tokens HSL, framer-motion, componentes en `src/components`).

Rama de trabajo: `mejoras-web`. Nunca commitear ni mergear a `main`.
Al terminar cada fase: probar con `npm run dev`, mostrar el resultado, hacer un commit y esperar confirmación antes de seguir.

## Reglas
- Los datos van en archivos de `src/data/` (nubes, stack, casos, certificaciones), no hardcodeados dentro de los componentes.
- Respetar `prefers-reduced-motion` en todas las animaciones, como hace el prototipo.
- Todo efecto pesado (Three.js, canvas de estrellas) se carga del lado del cliente con `next/dynamic` y `ssr: false`, y se pausa cuando no está a la vista.
- No publicar clientes de ejemplo: la lista `DEMO` del prototipo son empresas ficticias. En el sitio real solo van clientes confirmados.
- No usar logos de marcas de terceros salvo los oficiales de partner.

## Fase 0: preparación
- `git pull` en `mejoras-web` y confirmar que el árbol esté limpio.
- Guardar el prototipo en `docs/prototipo/index.html`, solo como referencia (no se sirve en el sitio).

## Fase 1: base visual y limpieza del template
- Paleta del logo como tokens en `globals.css`: navy `#1F3A5F`, azul `#5B8AB8`, teal `#3FB8AF`, celeste `#A9C4DD`. Reemplazar `--brand` naranja.
- Fondo oscuro único (`#04070E`) con el componente `Starfield` (canvas de estrellas con parallax de scroll y mouse).
- Fuentes: Archivo Black para títulos (ya está), Space Grotesk y Inter. Quitar el import muerto de Inter en `layout.tsx` o empezar a usarlo.
- Barra de progreso de scroll.
- Reemplazar el preloader actual por el del prototipo (logo que se dibuja, una vez por sesión).
- Quitar restos del template: `nyan-cat`, `easter-eggs`, `realtime/online-users`, `realtime/remote-cursors`, `funny-theme-toggle`, `logos/aceternity`, la escena Spline del teclado y la sección `skills` / "hint: press a key".

## Fase 2: hero
- Título, bajada y botones del prototipo.
- Componente `HubDiagram`: Salesforce al centro, nubes a la izquierda, ERP a la derecha, IA arriba, con flujos animados. Interactivo: hover resalta el camino y muestra qué dato viaja; clic abre la nube o lleva al stack.

## Fase 3: clientes
- Mover `ClientsCarousel` justo debajo del hero, como franja compacta.

## Fase 4: soluciones y nubes
- Tres pilares (Salesforce, IA, ERP).
- Grilla de 10 nubes (`CloudCard`) con inclinación 3D y brillo que sigue al mouse.
- `CloudDialog` con carrusel de 3 diapositivas (qué resuelve, cómo lo implementamos, con qué se conecta) y la fila de clientes reales que la usan.
- Datos en `src/data/clouds.ts`.

## Fase 5: caso SIREX
- Flujo en 4 pasos, cifras con conteo animado (11, 12, 5, 0) y la terminal de integración simulada.
- Estructura de datos lista para sumar más casos (`src/data/casos.ts`).

## Fase 6: stack 3D
- Teclado 3D con Three.js (portar la escena del prototipo; carga diferida). 18 teclas con ícono, sigla y letra.
- Letras del teclado físico aprietan teclas; arrastrar con el mouse lo gira, con inercia; doble clic lo centra; gira con el scroll.
- Versión liviana en equipos de gama baja y CSS de respaldo si no hay WebGL.

## Fase 7: certificaciones y proceso
- Certificaciones con badges y contador (cifra real a confirmar).
- "Cómo trabajamos" en 4 pasos.

## Fase 8: contacto y newsletter
- Formulario de contacto conectado a Salesforce Web-to-Lead.
- Newsletter conectado al destino que se defina.
- Links reales de WhatsApp, LinkedIn, Instagram y AppExchange.

## Fase 9: blog y footer
- Sección Blog "Próximamente" debajo del contacto (la ruta `/blog` ya existe).
- Footer de 4 columnas con redes, newsletter y aviso de marcas.

## Fase 10: interacción
- Cursor propio (solo puntero fino), panel de atajos 1–6 con interruptor, buscador Ctrl+K y la mascota Nube.

## Fase 11: SEO, accesibilidad y rendimiento
- Páginas `/soluciones/[nube]` con el contenido de cada ventana.
- Datos estructurados (schema.org Organization) y metadatos por página.
- Revisión con Lighthouse: rendimiento, accesibilidad y SEO.
- Preparar el selector ES/EN (i18n) como siguiente proyecto.

## Datos que tiene que pasar Ropencorp
- Clientes reales por nube (reemplazan la lista `DEMO`).
- Cantidad de certificaciones y consultores.
- 2 o 3 casos más con problema, solución y resultado.
- URLs de redes, número de WhatsApp y link de AppExchange.
- Destino del newsletter (Salesforce, Account Engagement, Mailchimp u otro).
