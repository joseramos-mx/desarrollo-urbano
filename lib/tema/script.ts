/**
 * Se ejecuta en <head> antes de pintar la página, para aplicar el tema
 * guardado (o el del sistema) sin que se vea un parpadeo de tema claro.
 */
export const SCRIPT_TEMA = `(function(){try{var t=localStorage.getItem('tema');var d=t?t==='oscuro':window.matchMedia('(prefers-color-scheme: dark)').matches;var r=document.documentElement;r.classList.toggle('dark',d);r.style.colorScheme=d?'dark':'light';}catch(e){}})();`;
