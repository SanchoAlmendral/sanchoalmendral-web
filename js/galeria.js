/* Galería: visor de fotos a pantalla completa (flechas, teclado y Esc). */
(() => {
  const visor = document.getElementById("lb");
  const img = document.getElementById("lbimg");
  const pie = document.getElementById("lbcap");
  const fotos = [...document.querySelectorAll(".ph button")];
  let actual = 0;
  let antes = null;
  const FOTO = { es: "Fotografía", en: "Photo", it: "Foto" }[document.documentElement.lang] || "Fotografía";

  const mostrar = (i) => {
    actual = (i + fotos.length) % fotos.length;
    const original = fotos[actual].querySelector("img");
    const autor = fotos[actual].dataset.credit;
    img.src = original.src;
    img.alt = original.alt;
    pie.textContent = original.alt + (autor ? " · " + FOTO + ": " + autor : "");
    img.style.animation = "none";
    void img.offsetWidth; /* reinicia la animación de entrada */
    img.style.animation = "";
  };
  const abrir = (i) => {
    antes = document.activeElement;
    mostrar(i);
    visor.hidden = false;
    document.body.style.overflow = "hidden";
    visor.querySelector(".lb-x").focus();
  };
  const cerrar = () => {
    visor.hidden = true;
    document.body.style.overflow = "";
    if (antes) antes.focus();
  };

  fotos.forEach((b, i) => b.addEventListener("click", () => abrir(i)));
  visor.querySelector(".lb-x").addEventListener("click", cerrar);
  visor.querySelector(".lb-p").addEventListener("click", () => mostrar(actual - 1));
  visor.querySelector(".lb-n").addEventListener("click", () => mostrar(actual + 1));
  visor.addEventListener("click", (e) => { if (e.target === visor) cerrar(); });
  addEventListener("keydown", (e) => {
    if (visor.hidden) return;
    if (e.key === "Escape") cerrar();
    if (e.key === "ArrowLeft") mostrar(actual - 1);
    if (e.key === "ArrowRight") mostrar(actual + 1);
  });
})();
