/**
 * ==============================================================================
 * PORTAFOLIO PERSONAL - LÓGICA DE CONTACTO (contact.js)
 * Archivo cargado exclusivamente en contact.html.
 * Funcionalidades:
 * 1. Copiar dirección de correo al portapapeles con retroalimentación visual.
 * 2. Validación completa de campos en el navegador (cliente).
 * 3. Envío del mensaje mediante cliente de correo (mailto:).
 * 4. Envío del mensaje mediante API de WhatsApp (wa.me).
 * ==============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  // Configuración de datos de contacto reales
  const CONTACT_CONFIG = {
    email: "rutheliza1203@gmail.com",
    whatsappNumber: "593963363659"
  };

  initCopyEmail(CONTACT_CONFIG.email);
  initContactForm(CONTACT_CONFIG);
});

/**
 * 1. Copiar Correo al Portapapeles
 * Utiliza la API moderna de portapapeles (navigator.clipboard) y da feedback al usuario.
 */
function initCopyEmail(emailToCopy) {
  const copyBtn = document.getElementById("copy-email-btn");
  if (!copyBtn) return;

  const originalText = copyBtn.textContent;

  copyBtn.addEventListener("click", async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        // Método moderno para entornos seguros (HTTPS o localhost)
        await navigator.clipboard.writeText(emailToCopy);
      } else {
        // Método de respaldo para navegadores antiguos
        const tempInput = document.createElement("input");
        tempInput.value = emailToCopy;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }

      // Cambiar texto del botón para confirmar copia
      copyBtn.textContent = "¡Correo copiado!";
      copyBtn.classList.add("btn-primary");
      copyBtn.classList.remove("btn-outline");

      // Restaurar el texto original después de 2.5 segundos
      setTimeout(() => {
        copyBtn.textContent = originalText;
        copyBtn.classList.remove("btn-primary");
        copyBtn.classList.add("btn-outline");
      }, 2500);
    } catch (err) {
      console.error("Error al copiar al portapapeles:", err);
      alert("No se pudo copiar automáticamente. El correo es: " + emailToCopy);
    }
  });
}

/**
 * 2. Validación y Envíos del Formulario (Correo y WhatsApp)
 */
function initContactForm(config) {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  const whatsappBtn = document.getElementById("send-whatsapp-btn");

  if (!form) return;

  // Manejo del envío principal por Correo Electrónico (Submit del formulario)
  form.addEventListener("submit", (event) => {
    event.preventDefault(); // Evita recargar la página

    const formData = getAndValidateFormData();
    if (!formData) return; // Si la validación falla, se detiene

    // Construcción de la URL mailto
    const emailSubject = `[Portafolio Web] ${formData.subject}`;
    const emailBody = `Hola, mi nombre es ${formData.name}.\n\n` +
      `Mi correo de contacto es: ${formData.email}\n\n` +
      `Mensaje:\n${formData.message}\n\n` +
      `--\nEnviado desde el formulario de contacto del Portafolio Web.`;

    const mailtoUrl = `mailto:${config.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

    showFeedback("success", "Abriendo tu cliente de correo predeterminado... ¡Gracias por comunicarte!");

    // Abrir el cliente de correo del usuario
    window.location.href = mailtoUrl;
  });

  // Manejo del envío por WhatsApp
  if (whatsappBtn) {
    whatsappBtn.addEventListener("click", () => {
      const formData = getAndValidateFormData();
      if (!formData) return; // Si la validación falla, se detiene

      // Construcción del mensaje para WhatsApp
      const waText = `*Nuevo mensaje desde el Portafolio Web*\n\n` +
        `👤 *Nombre:* ${formData.name}\n` +
        `📧 *Correo:* ${formData.email}\n` +
        `📌 *Asunto:* ${formData.subject}\n\n` +
        `💬 *Mensaje:*\n${formData.message}`;

      const whatsappUrl = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(waText)}`;

      showFeedback("success", "Redirigiendo a WhatsApp Web / App para enviar tu mensaje...");

      // Abrir WhatsApp en una nueva pestaña
      window.open(whatsappUrl, "_blank");
    });
  }

  /**
   * Obtiene y valida los valores de los campos del formulario.
   * Retorna un objeto con los datos limpios si todo es válido, o null si hay errores.
   */
  function getAndValidateFormData() {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");

    const name = nameInput ? nameInput.value.trim() : "";
    const email = emailInput ? emailInput.value.trim() : "";
    const subject = subjectInput ? subjectInput.value.trim() : "";
    const message = messageInput ? messageInput.value.trim() : "";

    // 1. Validar que no haya campos vacíos
    if (!name || !email || !subject || !message) {
      showFeedback("error", "Por favor completa todos los campos del formulario.");
      return null;
    }

    // 2. Validar formato de correo electrónico con expresión regular
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showFeedback("error", "Por favor ingresa un correo electrónico válido (ejemplo: nombre@dominio.com).");
      if (emailInput) emailInput.focus();
      return null;
    }

    // 3. Validar longitud mínima del mensaje
    if (message.length < 10) {
      showFeedback("error", "El mensaje debe tener al menos 10 caracteres para ser descriptivo.");
      if (messageInput) messageInput.focus();
      return null;
    }

    return { name, email, subject, message };
  }

  /**
   * Muestra un mensaje informativo (éxito o error) en el contenedor de feedback
   */
  function showFeedback(type, message) {
    if (!feedback) return;

    feedback.textContent = message;
    feedback.className = "form-feedback"; // Resetear clases previas

    if (type === "error") {
      feedback.classList.add("alert-error");
    } else if (type === "success") {
      feedback.classList.add("alert-success");
    }
  }
}
