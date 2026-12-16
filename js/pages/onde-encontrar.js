/* Onde encontrar — Filtro por cidade na lista de pontos de venda */
import { initLayout } from "../components/layout.js";

function initCityFilter() {
  const select = document.getElementById("city-select");
  const groups = Array.from(document.querySelectorAll("[data-city-group]"));
  if (!select) return;

  select.addEventListener("change", () => {
    const val = select.value;
    groups.forEach((g) => {
      const show = val === "todas" || g.dataset.cityGroup === val;
      g.hidden = !show;
      if (val !== "todas" && show) g.open = true;
    });
  });
}

initLayout("onde-encontrar");
initCityFilter();
