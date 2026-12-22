/* Seja um revendedor — Scroll suave, máscaras, validação e confirmação do formulário comercial */
import { initLayout } from "../components/layout.js";
import { bindMasks, validateRequiredFields } from "../utils/forms.js";

function initRevendedorForm() {
  bindMasks(document);

  document.getElementById("scroll-to-revendedor")?.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("form-revendedor")?.scrollIntoView({ behavior: "smooth" });
  });

  const form = document.getElementById("revendedor-form");
  const success = document.getElementById("revendedor-success");
  const resetBtn = document.getElementById("revendedor-reset");
  if (!form || !success) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateRequiredFields(form)) return;
    form.hidden = true;
    success.hidden = false;
  });

  resetBtn?.addEventListener("click", () => {
    form.reset();
    success.hidden = true;
    form.hidden = false;
  });
}

initLayout();
initRevendedorForm();
