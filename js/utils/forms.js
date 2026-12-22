/* Utilitários de formulário: máscaras e validação acessível */
import { esc } from "./dom.js";

export function maskPhone(value) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits.length ? `(${digits}` : "";
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function maskCnpj(value) {
  const d = value.replace(/\D/g, "").slice(0, 14);
  if (d.length <= 2) return d;
  if (d.length <= 5) return `${d.slice(0, 2)}.${d.slice(2)}`;
  if (d.length <= 8) return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5)}`;
  if (d.length <= 12) return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8)}`;
  return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8, 12)}-${d.slice(12)}`;
}

export function bindMasks(root = document) {
  root.querySelectorAll("[data-mask='phone']").forEach((input) => {
    input.addEventListener("input", () => {
      input.value = maskPhone(input.value);
    });
  });

  root.querySelectorAll("[data-mask='cnpj']").forEach((input) => {
    input.addEventListener("input", () => {
      input.value = maskCnpj(input.value);
    });
  });
}

export function setFieldError(fieldEl, message) {
  const wrap =
    fieldEl.closest(".dv-field") ||
    fieldEl.closest(".dv-campo") ||
    fieldEl.closest(".dv-aceite")?.parentElement ||
    fieldEl.closest(".ct-aceite")?.parentElement ||
    fieldEl.closest(".rv-aceite")?.parentElement;
  if (!wrap) return;
  fieldEl.setAttribute("aria-invalid", message ? "true" : "false");

  let err = wrap.querySelector("small.dv-erro");
  if (message) {
    if (!err) {
      err = document.createElement("small");
      err.className = "dv-erro";
      wrap.appendChild(err);
    }
    err.innerHTML = `<i class="ph ph-warning-circle" aria-hidden="true"></i> ${esc(message)}`;
  } else if (err) {
    err.remove();
  }
}

export function validateRequiredFields(form) {
  let valid = true;

  form.querySelectorAll("[required]").forEach((f) => {
    if (f.type === "checkbox") {
      if (!f.checked) {
        setFieldError(f, "Confirme o aceite da Política de Privacidade.");
        valid = false;
      } else {
        setFieldError(f, "");
      }
    } else if (f.type === "file") {
      if (!f.files || !f.files.length) {
        setFieldError(f, "Anexe seu currículo em PDF ou DOC (até 5 MB).");
        valid = false;
      } else {
        setFieldError(f, "");
      }
    } else if (!f.value.trim()) {
      setFieldError(f, "Preencha este campo.");
      valid = false;
    } else if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim())) {
      setFieldError(f, "Digite um e-mail válido.");
      valid = false;
    } else {
      setFieldError(f, "");
    }
  });

  return valid;
}
