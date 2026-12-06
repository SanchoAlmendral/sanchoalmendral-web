/* Contacto: comprobación del formulario (prototipo: todavía no envía). */
(() => {
  const form = document.getElementById("f");
  const aviso = document.getElementById("note");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const falta = [...form.querySelectorAll("[required]")].find((el) =>
      el.type === "checkbox" ? !el.checked : !el.value.trim() || (el.type === "email" && !/^\S+@\S+\.\S+$/.test(el.value))
    );
    aviso.classList.remove("ok");
    if (falta) {
      aviso.textContent = falta.type === "checkbox"
        ? "Falta aceptar la política de privacidad."
        : "Revisa el campo «" + form.querySelector('label[for="' + falta.id + '"]').textContent.trim() + "».";
      falta.focus();
      return;
    }
    aviso.classList.add("ok");
    aviso.textContent = "Esto es un prototipo: el formulario se conectará a tu correo al publicar la web. Por ahora, escribe a sanchoalmendral@gmail.com.";
  });
})();
