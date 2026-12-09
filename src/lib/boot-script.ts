export const INTRO_SEEN_KEY = "jp:intro-seen";

/**
 * Inlined in <head>, runs before first paint:
 *  - adds html.js (enables the split-text FOUC guard in globals.css)
 *  - skips the preloader on repeat visits in this session, or for reduced-motion users.
 */
export const bootScript = `(function(){try{var d=document.documentElement;d.classList.add('js');if(sessionStorage.getItem('${INTRO_SEEN_KEY}')||matchMedia('(prefers-reduced-motion: reduce)').matches){d.setAttribute('data-preloaded','')}}catch(e){}})();`;
