/* Fale conosco — Segmentação de assunto com redirecionamento e envio validado */
import { initLayout } from "../components/layout.js";
import { bindMasks, validateRequiredFields } from "../utils/forms.js";

function initContactForm() {
  bindMasks(document);

  const topicBtns = Array.from(document.querySelectorAll("#contact-topics .dv-chip"));
  const redirectRevender = document.getElementById("redirect-revender");
  const redirectTrabalhar = document.getElementById("redirect-trabalhar");
  const form = document.getElementById("contato-form");
  const success = document.getElementById("contato-success");

  topicBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      topicBtns.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
      const topic = btn.dataset.topic;

      if (redirectRevender) redirectRevender.hidden = topic !== "revender";
      if (redirectTrabalhar) redirectTrabalhar.hidden = topic !== "trabalhar";
      if (form) form.hidden = topic === "revender" || topic === "trabalhar";
    });
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateRequiredFields(form)) return;
    form.hidden = true;
    if (success) success.hidden = false;
  });
}

initLayout("contato");
initContactForm();
