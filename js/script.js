
document.addEventListener("DOMContentLoaded", () => {

  // FECHA DEL CUMPLEAÑOS: 21 DE DICIEMBRE DE 2026 A LAS 00:00
  const birthday = new Date("2026-12-21T00:00:00-06:00").getTime();

  // ELEMENTOS PRINCIPALES
  const introScreen = document.getElementById("inicio");
  const envelopeScreen = document.getElementById("envelope-screen");
  const experienceScreen = document.getElementById("experience");

  const envelope = document.getElementById("envelope");
  const envelopeButton = document.getElementById("open-envelope");

  const previewMode = new URLSearchParams(window.location.search)
    .get("preview") === "1";

  // CAMBIAR ENTRE PANTALLAS
  function showScreen(screen) {
    document.querySelectorAll(".screen").forEach((element) => {
      element.classList.remove("active");
    });

    screen.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // MOSTRAR EL SOBRE
  function showEnvelope() {
    showScreen(envelopeScreen);
  }

  // ABRIR EL REGALO
  function openBirthdayGift() {
    showScreen(experienceScreen);
  }

  // CUENTA REGRESIVA
  function updateCountdown() {
    const now = Date.now();
    const difference = birthday - now;

    if (difference <= 0) {
      showEnvelope();
      return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor(
      (difference % (1000 * 60 * 60)) / (1000 * 60)
    );
    const seconds = Math.floor(
      (difference % (1000 * 60)) / 1000
    );

    document.getElementById("days").textContent =
      String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
      String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
      String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
      String(seconds).padStart(2, "0");
  }

  // COMPORTAMIENTO INICIAL
  if (previewMode || Date.now() >= birthday) {
    showEnvelope();
  } else {
    showScreen(introScreen);
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  // ANIMACIÓN DEL SOBRE
  if (envelopeButton && envelope) {
    envelopeButton.addEventListener("click", () => {

      // Evitar abrir varias veces
      if (envelope.classList.contains("open")) {
        return;
      }

      envelope.classList.add("open");
      envelopeButton.disabled = true;

      // Mostrar el regalo después de la animación
      setTimeout(() => {
        openBirthdayGift();
      }, 1600);
    });
  }

  // VENTANA DE LAS 18 RAZONES
  const modal = document.getElementById("reasonModal");
  const modalMessage = document.getElementById("modalMessage");
  const closeModal = document.getElementById("closeModal");

  const reasonCards = document.querySelectorAll(".reason-card");

  reasonCards.forEach((card) => {
    card.addEventListener("click", () => {
      const message = card.getAttribute("data-message");

      modalMessage.textContent = message;
      modal.classList.add("show");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  // CERRAR MODAL
  function hideModal() {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
  }

  closeModal.addEventListener("click", hideModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      hideModal();
    }
  });

  // CERRAR CON ESCAPE
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("show")) {
      hideModal();
    }
  });

});
