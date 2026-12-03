// Módulo sin "use client": el layout (componente de servidor) importa bootScript como texto.

/** Clave de sessionStorage: el preloader se muestra una vez por sesión. */
export const BOOT_KEY = "rc-boot";

/**
 * Script que corre antes del primer pintado (va en el <head>): si el preloader
 * ya se vio en esta sesión o el usuario pide menos movimiento, marca <html>
 * con data-boot="skip" y el CSS lo oculta sin parpadeo.
 */
export const bootScript = `try{if(sessionStorage.getItem("${BOOT_KEY}")==="1"||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.boot="skip"}catch(e){}`;
