# Plan de traspaso: prototipo de la home → sitio Next.js de Ropencorp

Referencia visual y funcional: `docs/prototipo/index.html` (abrirlo en el navegador).
Es un prototipo en HTML/JS puro. No se copia tal cual: se porta a componentes React
usando las convenciones del repo (Tailwind con tokens HSL, framer-motion, componentes en `src/components`).

Rama de trabajo: `mejoras-web`. Nunca commitear ni mergear a `main`.
Al terminar cada fase: probar con `npm run dev`, mostrar el resultado, hacer un commit y esperar confirmación antes de seguir.

## Dónde retomamos (2026-12-03)

**Estado.** Fases 0 a 7 hechas y en `origin/mejoras-web` (última: `cf12d56`, Fase 7). La Fase 8 tiene el plan propuesto y está frenada: no se construye hasta que estén contestadas las cinco preguntas de abajo.

**Hotfix que mergea el usuario (nadie más toca `main`):**
- `hotfix-about` (`3e6deeb`): baja /about con 301. Probado en https://hotfix-about.ropencorp.pages.dev
- `hotfix-contacto` (`af280e1`): el formulario manda a `config.email` en vez de `tu-email@ropencorp.com` y se saca el link Newsletter que iba a google.com.ar. Probado en https://hotfix-contacto.ropencorp.pages.dev. El `mailto` roto está en el código desde el 2025-07-15 y, confirmado, en producción desde el 2026-02-17.

**Espera del usuario.** Las cinco de la Fase 8:
1. La copia por correo, que sale en todos los envíos: ¿a qué dirección va? El canal propuesto es Email Routing de Cloudflare, o Resend si las Pages Functions no lo soportan.
2. ¿ROPENCORP tiene sandbox de Salesforce propio? Si no, las previews registran el envío y responden ok.
3. Los campos: "Nombre y apellido" va al apellido del Lead, "Empresa" es opcional y "Me interesa" va a la descripción. ¿Se aprueba?
4. "Te respondemos en un día hábil": ¿se queda o se reescribe?
5. Cuentas y claves: el widget de Turnstile, las variables de Cloudflare (ID de organización, clave secreta de Turnstile, dirección de la copia) y la base KV.

**Espera de Nahuel:**
- Si alguien va a escribir el newsletter. Sin eso no se construye nada; si no hay nadie, sale de la v1.
- Si la capacitación va siempre incluida. Mientras no conteste, el paso 3 queda en condicional.
- La lista por certificación, con los cinco datos (ver `src/data/certificaciones.ts`).
- Si se destaca el 3 de "personas certificadas". La alternativa es una línea (ver `docs/AGREGADOS.md`, Fase 7).
- Las cifras y el testimonio de SIREX, y la autorización de SIREX para usar su nombre, logo y cifras.

**Se puede avanzar sin esperar:**
- Verificar si las Pages Functions pueden mandar correo con Email Routing. Es investigación, sin construir.
- Armar el plan de la Fase 9 (blog y footer), aplicando la regla de fuente: el aviso de marcas y las redes.
- Armar la lista de componentes huérfanos que dejaría el formulario viejo (grep de cada uno), para mostrarla antes de borrar.

**Reglas nuevas de esta etapa:**
- Previews nunca contra un CRM real. ITPuat es de Power Systems Mfg y no se usa jamás para el sitio.
- La copia por correo sale en todos los envíos, no solo ante error.
- El ID de organización no es secreto: quien lo tenga puede saltearse nuestra función. La protección es Turnstile y el límite de envíos.
- Pruebas con un perfil de Chrome nuevo en cada corrida. Una falla intermitente se confirma repitiendo la prueba, no explicándola.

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
- Formulario de contacto conectado a Salesforce Web-to-Lead a través de una Pages Function (`functions/api/contacto.ts`): Turnstile, honeypot, límite por IP y copia por correo en todos los envíos.
- Regla: las previews nunca escriben en un CRM real. Sin sandbox propio de ROPENCORP, registran el envío en el log y responden ok.
- Si falla el envío, el usuario ve un error claro, conserva sus datos y tiene alternativas. Nunca se vacía un formulario que no salió.
- Newsletter: solo si alguien se compromete a escribirlo (lo decide Nahuel). En ese caso, con consentimiento, baja y lugar de guardado resueltos desde el arranque.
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
