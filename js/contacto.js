/* Contacto: comprueba el formulario y lo envía a tu correo con Web3Forms. */
(() => {
  const form = document.getElementById("f");
  const aviso = document.getElementById("note");
  const boton = form.querySelector(".send");

  /* mensajes en el idioma de la página */
  const TEXTOS = {
    es: {
      privacidad: "Falta aceptar la política de privacidad.",
      campo: (c) => "Revisa el campo «" + c + "».",
      enviando: "Enviando…",
      ok: "¡Gracias! Tu mensaje ha llegado. Te responderé lo antes posible.",
      error: "No se ha podido enviar. Inténtalo de nuevo o escribe a info@sanchoalmendral.com.",
    },
    en: {
      privacidad: "Please accept the privacy policy.",
      campo: (c) => "Please check the “" + c + "” field.",
      enviando: "Sending…",
      ok: "Thank you! Your message has arrived. I will reply as soon as possible.",
      error: "The message could not be sent. Please try again or write to info@sanchoalmendral.com.",
    },
    it: {
      privacidad: "Devi accettare l’informativa sulla privacy.",
      campo: (c) => "Controlla il campo «" + c + "».",
      enviando: "Invio in corso…",
      ok: "Grazie! Il tuo messaggio è arrivato. Ti risponderò il prima possibile.",
      error: "Non è stato possibile inviare il messaggio. Riprova o scrivi a info@sanchoalmendral.com.",
    },
  };
  const T = TEXTOS[document.documentElement.lang] || TEXTOS.es;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    aviso.classList.remove("ok");

    /* 1. Comprobar que está todo bien rellenado */
    const falta = [...form.querySelectorAll("[required]")].find((el) =>
      el.type === "checkbox" ? !el.checked : !el.value.trim() || (el.type === "email" && !/^\S+@\S+\.\S+$/.test(el.value))
    );
    if (falta) {
      aviso.textContent = falta.type === "checkbox"
        ? T.privacidad
        : T.campo(form.querySelector('label[for="' + falta.id + '"]').textContent.trim());
      falta.focus();
      return;
    }

    /* 2. Enviar */
    boton.disabled = true;
    aviso.textContent = T.enviando;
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
      aviso.textContent = T.ok;
    } catch (err) {
      aviso.textContent = T.error;
    } finally {
      boton.disabled = false;
    }
  });
})();
