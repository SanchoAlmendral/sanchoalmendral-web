/* Prensa, Galería y Contacto: cabecera sólida al bajar y entradas al hacer scroll. */
(() => {
  const html = document.documentElement;
  const cabecera = document.getElementById("hdr");
  const foto = document.querySelector(".photo");

  let pendiente = false;
  const alBajar = () => {
    const y = scrollY;
    if (foto) {
      const recorrido = Math.max(1, html.scrollHeight - innerHeight);
      foto.style.setProperty("--p", Math.pow(Math.min(1, y / recorrido), 1.6).toFixed(3));
    }
    cabecera.classList.toggle("solid", y > innerHeight * 0.6);
    document.body.classList.toggle("end-reached", y + innerHeight > html.scrollHeight - 60);
    pendiente = false;
  };
  addEventListener("scroll", () => { if (!pendiente) { pendiente = true; requestAnimationFrame(alBajar); } }, { passive: true });
  alBajar();

  const vigia = new IntersectionObserver((entradas) => {
    for (const e of entradas) if (e.isIntersecting) { e.target.classList.add("in"); vigia.unobserve(e.target); }
  }, { threshold: 0.15 });
  document.querySelectorAll(".rv").forEach((el) => vigia.observe(el));
})();
