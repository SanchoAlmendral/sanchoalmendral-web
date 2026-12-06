/* =========================================================================
   Código común a todas las páginas
   1. El título grande nunca se sale de la pantalla.
   2. Menú del móvil.
   ========================================================================= */

/* 1. Si el título (h1) no cabe en su caja, se reduce lo justo. */
(() => {
  const h1 = document.querySelector("h1");
  if (!h1) return;
  const ajustar = () => {
    h1.style.removeProperty("font-size");
    const caja = h1.parentElement;
    const cs = getComputedStyle(caja);
    const sitio = caja.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const rango = document.createRange();
    rango.selectNodeContents(h1);
    const ancho = rango.getBoundingClientRect().width;
    if (ancho > sitio) {
      const tam = parseFloat(getComputedStyle(h1).fontSize);
      h1.style.setProperty("font-size", (tam * sitio / ancho) * 0.97 + "px", "important");
    }
  };
  ajustar();
  if (document.fonts) document.fonts.ready.then(ajustar);
  addEventListener("resize", ajustar);
})();

/* 2. Menú del móvil.
   - El botón abre y cierra el panel; Esc también lo cierra.
   - Al tocar otra página, el menú no se cierra sobre la página vieja: la nueva carga
     con el menú ya abierto (clase html.mfrom, puesta en el <head>) y se recoge encima. */
(() => {
  const html = document.documentElement;
  const body = document.body;
  const btn = document.querySelector(".mbtn");
  const panel = document.getElementById("mpanel");
  if (!btn || !panel) return;

  const lamina = panel.querySelector(".mwipe");
  const fijar = () => getComputedStyle(lamina).transform; /* obliga al navegador a aplicar los estilos ya */

  /* con el menú ya abierto, la lámina se queda sin inclinar (textos nítidos) */
  const reposar = () => { if (body.classList.contains("menu-open")) panel.classList.add("mreposo"); };
  lamina.addEventListener("transitionend", (e) => { if (e.target === lamina) reposar(); });

  const poner = (abierto) => {
    if (!abierto && panel.classList.contains("mreposo")) {
      /* vuelve a la inclinación de «abierto» sin animar, y desde ahí se recoge */
      html.classList.add("mquieto");
      panel.classList.remove("mreposo");
      fijar();
      html.classList.remove("mquieto");
      fijar();
    }
    body.classList.toggle("menu-open", abierto);
    btn.setAttribute("aria-expanded", abierto);
    btn.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    panel.inert = !abierto;
    panel.setAttribute("aria-hidden", !abierto);
    if (abierto) {
      panel.classList.remove("mreposo");
      if (parseFloat(getComputedStyle(lamina).transitionDuration) === 0) reposar();
    }
  };

  /* cambiar de estado sin animación */
  const sinAnimar = (fn) => {
    html.classList.add("mquieto");
    fn();
    requestAnimationFrame(() => requestAnimationFrame(() => html.classList.remove("mquieto")));
  };

  /* ¿venimos de tocar una página en el menú? */
  let desdeMenu = false;
  try {
    desdeMenu = sessionStorage.getItem("mnav") === "1";
    sessionStorage.removeItem("mnav");
  } catch (e) {}

  if (desdeMenu && html.classList.contains("mfrom")) {
    poner(true);
    /* se espera a que la foto principal y la tipografía estén listas debajo (máximo 0,6 s) */
    const fotos = [...document.querySelectorAll("img")]
      .slice(0, 2)
      .filter((i) => !i.complete)
      .map((i) => new Promise((ok) => { i.addEventListener("load", ok, { once: true }); i.addEventListener("error", ok, { once: true }); }));
    const listo = Promise.all([document.fonts ? document.fonts.ready : 0, ...fotos]);
    Promise.race([listo, new Promise((ok) => setTimeout(ok, 600))]).then(() =>
      requestAnimationFrame(() => {
        html.classList.remove("mfrom");
        requestAnimationFrame(() => requestAnimationFrame(() => poner(false)));
      })
    );
  } else {
    html.classList.remove("mfrom");
    poner(false);
  }

  btn.addEventListener("click", (e) => {
    const abrir = !body.classList.contains("menu-open");
    poner(abrir);
    /* con teclado, el foco pasa al primer enlace */
    if (abrir && e.detail === 0) setTimeout(() => panel.querySelector("a").focus({ preventScroll: true }), 200);
  });

  panel.querySelectorAll(".mnav a").forEach((a) =>
    a.addEventListener("click", () => {
      if (a.hasAttribute("aria-current")) return poner(false);
      try { sessionStorage.setItem("mnav", "1"); } catch (e) {}
    })
  );

  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && body.classList.contains("menu-open")) {
      poner(false);
      btn.focus();
    }
  });
  matchMedia("(min-width: 761px)").addEventListener("change", (e) => { if (e.matches) poner(false); });
  /* al volver con «atrás», la página aparece con el menú cerrado */
  addEventListener("pagehide", () => sinAnimar(() => poner(false)));
  addEventListener("pageshow", (e) => { if (e.persisted) sinAnimar(() => poner(false)); });
})();
