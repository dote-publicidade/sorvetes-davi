/* Produtos (Listagem Figma) — Carrega produtos.json (Todos por padrão) e alterna banners, categorias, subfiltros e busca */
import { initLayout } from "../components/layout.js";
import { renderCatalogCard } from "../components/sabor-card.js";
import { loadProdutos } from "../data/infos.js";
import { esc } from "../utils/dom.js";

const VALID_CATS = ["todos", "picoles", "sorvetes", "acai"];

const BANNER_CONFIG = {
  todos: {
    docTitle: "Produtos — Sorvetes Davi"
  },
  picoles: {
    docTitle: "Picolés — Produtos · Sorvetes Davi",
    titleLines: ["Tem picolé pra", "cada hora do dia."],
    subtitle:
      "Ao leite, cremoso, de fruta, recheado, especiais e paleta mexicana. 28 sabores pra escolher.",
    img: "./assets/produtos/categoria-picoles.png",
    imgClass: "pr-banner__img--picoles",
    imgAlt: "Picolés Sorvetes Davi de abacaxi, chocolate e groselha"
  },
  sorvetes: {
    docTitle: "Sorvetes — Produtos · Sorvetes Davi",
    titleLines: ["Pote cheio,", "família feliz."],
    subtitle:
      "29 sabores em vários tamanhos, do potinho de 200 ml ao balde de 10 litros pra sorveterias.",
    img: "./assets/produtos/categoria-sorvetes.png",
    imgClass: "pr-banner__img--sorvetes",
    imgAlt: "Potes de sorvete Sorvetes Davi"
  },
  acai: {
    docTitle: "Açaí — Produtos · Sorvetes Davi",
    titleLines: ["Açaí do jeito", "que você gosta."],
    subtitle:
      "Puro, com morango, com iogurte, com leitinho ou trufado. Cremoso e gelado na medida.",
    img: "./assets/produtos/categoria-acai.png",
    imgClass: "pr-banner__img--acai",
    imgAlt: "Pote e tigela de açaí cremoso Sorvetes Davi"
  }
};

/* Subfiltros idênticos ao componente "Tipos Produtos" do Figma (14066:1272) */
const SUBFILTERS_BY_CAT = {
  todos: [],
  picoles: ["Todos", "Ao leite", "Cremosos", "Fruta", "Recheados", "Especiais", "Paletas Mexicanas"],
  sorvetes: ["Todos", "200ml", "370ml", "1,8 L", "2 L", "5 L", "10 L"],
  acai: ["Todos", "200ml", "1 L", "5 L", "10 L"]
};

function normalizeText(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function normalizeCompact(str) {
  return normalizeText(str).replace(/\s+/g, "");
}

function getCategoryFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const raw = (params.get("categoria") || "todos").toLowerCase();
  return VALID_CATS.includes(raw) ? raw : "todos";
}

async function initCatalog() {
  const pageEl = document.getElementById("conteudo-principal");
  const bannerTodosEl = document.getElementById("pr-banner-todos");
  const bannerCatEl = document.getElementById("pr-banner-cat");
  const bannerTitleEl = document.getElementById("pr-banner-title");
  const bannerSubEl = document.getElementById("pr-banner-sub");
  const bannerImgEl = document.getElementById("pr-banner-img");
  const catButtons = Array.from(document.querySelectorAll("[data-cat-btn]"));
  const subfiltersEl = document.getElementById("pr-subfilters");
  const searchInput = document.getElementById("catalog-search-input");
  const searchClearBtn = document.getElementById("catalog-search-clear");
  const countEl = document.getElementById("catalog-count");
  const gridEl = document.getElementById("catalog-grid");
  const emptyEl = document.getElementById("catalog-empty");
  const resetBtn = document.getElementById("catalog-reset-btn");

  let allProducts = [];
  try {
    allProducts = await loadProdutos();
  } catch (err) {
    console.error("Erro ao carregar produtos.json:", err);
    if (countEl) countEl.textContent = "Não foi possível carregar o catálogo.";
    return;
  }

  let activeCat = getCategoryFromUrl();
  let activeSubfilter = "Todos";
  let currentQuery = "";

  function getItemsForCategory(catId) {
    if (catId === "todos") return [...allProducts];
    const items = allProducts.filter((p) => p.categoria === catId);
    if (catId === "sorvetes") {
      items.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
    }
    return items;
  }

  function updateUrl(catId) {
    const url = new URL(window.location.href);
    if (catId === "todos") {
      url.searchParams.delete("categoria");
    } else {
      url.searchParams.set("categoria", catId);
    }
    window.history.replaceState({ categoria: catId }, "", url.pathname + url.search);
  }

  function renderBanner(catId) {
    const cfg = BANNER_CONFIG[catId];
    pageEl.dataset.cat = catId;
    document.title = cfg.docTitle;

    if (catId === "todos") {
      bannerTodosEl.hidden = false;
      bannerCatEl.hidden = true;
      return;
    }

    bannerTodosEl.hidden = true;
    bannerCatEl.hidden = false;
    bannerTitleEl.innerHTML = cfg.titleLines.map((line) => esc(line)).join("<br />");
    bannerSubEl.textContent = cfg.subtitle;
    bannerImgEl.src = cfg.img;
    bannerImgEl.alt = cfg.imgAlt;
    bannerImgEl.className = `pr-banner__img ${cfg.imgClass}`;
  }

  function renderCategoryButtons() {
    catButtons.forEach((btn) => {
      const isCurrent = btn.dataset.catBtn === activeCat;
      btn.setAttribute("aria-pressed", isCurrent ? "true" : "false");
    });
  }

  function renderSubfilters() {
    const filters = SUBFILTERS_BY_CAT[activeCat] || [];
    if (!filters.length) {
      subfiltersEl.innerHTML = "";
      subfiltersEl.hidden = true;
      return;
    }

    subfiltersEl.hidden = false;
    subfiltersEl.innerHTML = filters
      .map(
        (label) => `
          <button
            type="button"
            class="dv-btn dv-btn--accent dv-btn--sm"
            aria-pressed="${label === activeSubfilter ? "true" : "false"}"
            data-subfilter="${esc(label)}"
          >${esc(label)}</button>
        `
      )
      .join("");
  }

  function renderGrid() {
    const baseItems = getItemsForCategory(activeCat);
    const q = normalizeText(currentQuery.trim());
    const targetSub = normalizeCompact(activeSubfilter);

    const list = baseItems.filter((item) => {
      const opcoes = item.embalagem?.opcoes || [];
      let matchSub = true;
      if (activeCat !== "todos" && activeSubfilter !== "Todos") {
        if (activeCat === "picoles") {
          matchSub = normalizeCompact(item.linha) === targetSub;
        } else {
          matchSub = opcoes.some((emb) => normalizeCompact(emb) === targetSub);
        }
      }

      const matchQuery =
        !q ||
        normalizeText(item.nome).includes(q) ||
        normalizeText(item.linha).includes(q) ||
        normalizeText(item.embalagem?.resumo).includes(q);

      return matchSub && matchQuery;
    });

    if (searchClearBtn) {
      searchClearBtn.hidden = currentQuery.length === 0;
    }

    if (!list.length) {
      gridEl.innerHTML = "";
      gridEl.hidden = true;
      emptyEl.hidden = false;
      countEl.textContent = "Nenhum sabor encontrado";
      return;
    }

    gridEl.hidden = false;
    emptyEl.hidden = true;
    countEl.textContent = `Mostrando ${list.length} ${list.length === 1 ? "sabor" : "sabores"}`;
    gridEl.innerHTML = list.map(renderCatalogCard).join("");
  }

  function selectCategory(catId, syncUrl = true) {
    if (!VALID_CATS.includes(catId)) return;
    activeCat = catId;
    activeSubfilter = "Todos";

    if (syncUrl) {
      updateUrl(catId);
    }

    renderBanner(activeCat);
    renderCategoryButtons();
    renderSubfilters();
    renderGrid();
  }

  catButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectCategory(btn.dataset.catBtn, true);
    });
  });

  subfiltersEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-subfilter]");
    if (!btn) return;
    activeSubfilter = btn.dataset.subfilter;
    subfiltersEl.querySelectorAll("[data-subfilter]").forEach((el) => {
      el.setAttribute("aria-pressed", el === btn ? "true" : "false");
    });
    renderGrid();
  });

  searchInput?.addEventListener("input", (e) => {
    currentQuery = e.target.value;
    renderGrid();
  });

  searchClearBtn?.addEventListener("click", () => {
    currentQuery = "";
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
    renderGrid();
  });

  resetBtn?.addEventListener("click", () => {
    currentQuery = "";
    if (searchInput) searchInput.value = "";
    activeSubfilter = "Todos";
    renderSubfilters();
    renderGrid();
  });

  window.addEventListener("popstate", () => {
    selectCategory(getCategoryFromUrl(), false);
  });

  selectCategory(activeCat, false);
}

initLayout("produtos");
initCatalog();
