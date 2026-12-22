/* Fale conosco (Contato Figma 14090:2721) — 4 painéis por tópico, validação e mapa Leaflet da Loja/Fábrica */
import { initLayout } from "../components/layout.js";
import { bindMasks, validateRequiredFields } from "../utils/forms.js";

const FACTORY_COORDS = [-20.5784, -47.3792];

function initContactForm() {
  bindMasks(document);

  const topicBtns = Array.from(document.querySelectorAll("#contact-topics [data-topic]"));
  const panels = Array.from(document.querySelectorAll("[data-topic-panel]"));
  const forms = Array.from(document.querySelectorAll("[data-contact-form]"));
  const success = document.getElementById("contato-success");
  const resetBtn = document.getElementById("contato-reset");

  let activeTopic = "consumidor";

  function showTopic(topic) {
    activeTopic = topic;

    topicBtns.forEach((btn) => {
      const isActive = btn.dataset.topic === topic;
      btn.setAttribute("aria-pressed", String(isActive));
      btn.setAttribute("aria-selected", String(isActive));
    });

    panels.forEach((panel) => {
      panel.hidden = panel.dataset.topicPanel !== topic;
    });

    if (success) success.hidden = true;
  }

  topicBtns.forEach((btn) => {
    btn.addEventListener("click", () => showTopic(btn.dataset.topic));
  });

  forms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateRequiredFields(form)) return;
      panels.forEach((panel) => {
        panel.hidden = true;
      });
      if (success) success.hidden = false;
    });
  });

  resetBtn?.addEventListener("click", () => {
    forms.forEach((form) => form.reset());
    showTopic(activeTopic);
  });

  showTopic("consumidor");
}

function initFactoryMap() {
  const mapEl = document.getElementById("ct-map");
  if (!mapEl || !window.L) return;

  const map = window.L.map(mapEl, {
    center: FACTORY_COORDS,
    zoom: 16,
    scrollWheelZoom: false
  });

  window.L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>'
  }).addTo(map);

  const pinIcon = window.L.divIcon({
    className: "",
    html: `<div class="dv-pin dv-pin--oficial"></div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -32]
  });

  const popupHtml = `
    <div>
      <p class="dv-popup__title">Sorvetes Davi</p>
      <p class="dv-popup__city">Loja e Fábrica · Franca - SP</p>
      <p class="dv-popup__addr">Rua Madre Maria Vilac, 2.010 · Jardim Aeroporto III · CEP 14404-260</p>
      <a
        class="dv-popup__link"
        href="https://www.google.com/maps/dir/?api=1&destination=-20.5784,-47.3792"
        target="_blank"
        rel="noopener noreferrer"
      >
        Como chegar
      </a>
    </div>
  `;

  window.L.marker(FACTORY_COORDS, { icon: pinIcon })
    .addTo(map)
    .bindPopup(popupHtml, { maxWidth: 260 })
    .openPopup();
}

initLayout("contato");
initContactForm();
initFactoryMap();
