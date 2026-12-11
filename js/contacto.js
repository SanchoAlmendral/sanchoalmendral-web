/* Contacto: comprueba el formulario y lo envía a tu correo con Web3Forms. */
(() => {
  const form = document.getElementById("f");
  const aviso = document.getElementById("note");
  const boton = form.querySelector(".send");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    aviso.classList.remove("ok");

    /* 1. Comprobar que está todo bien rellenado */
    const falta = [...form.querySelectorAll("[required]")].find((el) =>
      el.type === "checkbox" ? !el.checked : !el.value.trim() || (el.type === "email" && !/^\S+@\S+\.\S+$/.test(el.value))
    );
    if (falta) {
      aviso.textContent = falta.type === "checkbox"
        ? "Falta aceptar la política de privacidad."
        : "Revisa el campo «" + form.querySelector('label[for="' + falta.id + '"]').textContent.trim() + "».";
      falta.focus();
      return;
    }

    /* 2. Enviar */
    boton.disabled = true;
    aviso.textContent = "Enviando…";
    try {
      const datos = Object.fromEntries(new FormData(form));
      delete datos.botcheck;
      if (form.querySelector(".trampa").checked) datos.botcheck = true;
      const r = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(datos),
      });
      const res = await r.json();
      if (!r.ok || !res.success) throw new Error(res.message || "error");
      form.reset();
      aviso.classList.add("ok");
      aviso.textContent = "¡Gracias! Tu mensaje ha llegado. Te responderé lo antes posible.";
    } catch (err) {
      aviso.textContent = "No se ha podido enviar. Inténtalo de nuevo o escribe a info@sanchoalmendral.com.";
    } finally {
      boton.disabled = false;
    }
  });
})();
