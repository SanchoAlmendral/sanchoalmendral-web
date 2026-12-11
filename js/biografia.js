/* Biografía: foto que se apaga al bajar, cabecera sólida, entradas al hacer scroll,
   batuta «GO TO TOP» y aviso «desliza». */
(() => {
  const html = document.documentElement;
  const body = document.body;
  const cabecera = document.getElementById("hdr");
  const arriba = document.getElementById("top");
  const foto = document.querySelector(".photo");
  const trazo = arriba.querySelector(".lit");

  let pendiente = false;
  const alBajar = () => {
    const y = scrollY;
    const recorrido = html.scrollHeight - innerHeight;
    foto.style.setProperty("--p", Math.min(1, y / (innerHeight * 1.4)).toFixed(3));
    cabecera.classList.toggle("solid", y > innerHeight * 0.6);
    body.classList.toggle("end-reached", y + innerHeight > html.scrollHeight - 60);
    /* la batuta se «enciende» según bajas. El trazo se pone aquí, en cada fotograma, sin variables
       ni transición CSS: así Safari lo pinta siempre (antes se quedaba claro mientras hacías scroll). */
    trazo.style.strokeDashoffset = (48 - 48 * (recorrido > 0 ? y / recorrido : 0)).toFixed(2);
    pendiente = false;
  };
  addEventListener("scroll", () => { if (!pendiente) { pendiente = true; requestAnimationFrame(alBajar); } }, { passive: true });
  addEventListener("resize", alBajar);
  alBajar();

  /* cada sección entra al aparecer en pantalla */
  const vigia = new IntersectionObserver((entradas) => {
    for (const e of entradas) if (e.isIntersecting) { e.target.classList.add("in"); vigia.unobserve(e.target); }
  }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".sec, .end, .hero").forEach((s) => vigia.observe(s));
  requestAnimationFrame(() => document.getElementById("hero").classList.add("in"));

  /* GO TO TOP: la batuta despega y la página sube */
  arriba.addEventListener("click", () => {
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!quieto) {
      arriba.classList.add("launch");
      setTimeout(() => arriba.classList.remove("launch"), 800);
    }
    scrollTo({ top: 0, behavior: quieto ? "auto" : "smooth" });
    document.querySelector(".logo").focus({ preventScroll: true });
  });

  /* aviso «desliza»: desaparece al bajar por primera vez y no vuelve en esta visita */
  const aviso = document.querySelector(".hero .cue");
  if (aviso) {
    let visto = false;
    try { visto = sessionStorage.getItem("cueSeen") === "1"; } catch (e) {}
    if (visto) aviso.classList.add("gone");
    else {
      const quitar = () => {
        if (scrollY <= 40) return;
        aviso.classList.add("gone");
        try { sessionStorage.setItem("cueSeen", "1"); } catch (e) {}
        removeEventListener("scroll", quitar);
      };
      addEventListener("scroll", quitar, { passive: true });
    }
  }
})();
