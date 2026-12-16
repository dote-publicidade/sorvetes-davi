/* Trabalhe conosco — Validação de anexo (5 MB), máscaras e confirmação de candidatura */
import { initLayout } from "../components/layout.js";
import { bindMasks, setFieldError, validateRequiredFields } from "../utils/forms.js";

function initCareersForm() {
  bindMasks(document);

  document.getElementById("scroll-to-curriculo")?.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("form-curriculo")?.scrollIntoView({ behavior: "smooth" });
  });

  const fileInput = document.getElementById("curriculo-file");
  const fileLabel = document.getElementById("file-drop-label");

  fileInput?.addEventListener("change", () => {
    const file = fileInput.files?.[0];
    if (!file) {
      if (fileLabel) fileLabel.textContent = "Clique para selecionar seu currículo";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setFieldError(fileInput, "O arquivo ultrapassa 5 MB. Envie uma versão menor.");
      fileInput.value = "";
      if (fileLabel) fileLabel.textContent = "Clique para selecionar seu currículo";
    } else {
      setFieldError(fileInput, "");
      if (fileLabel) fileLabel.textContent = `Arquivo selecionado: ${file.name}`;
    }
  });

  const form = document.getElementById("trabalhe-form");
  const success = document.getElementById("trabalhe-success");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateRequiredFields(form)) return;
    form.hidden = true;
    if (success) success.hidden = false;
  });
}

initLayout("contato");
initCareersForm();
