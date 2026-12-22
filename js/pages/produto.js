/* Ficha de Produto (Figma 14072:2035 + 14073:2353) — Alimentada por produtos.json */
import { initLayout } from "../components/layout.js";
import { renderCatalogCard } from "../components/sabor-card.js";
import { CATEGORIES, loadProdutos } from "../data/infos.js";
import { esc } from "../utils/dom.js";

/* Placeholder padrão para a foto ambientada (Slide 2) quando imagens.ambientada for null no JSON */
const DEFAULT_AMBIENT_PLACEHOLDER = "./assets/produtos/abacaxi-2l-ambientado.png";

const CAT_LABELS = {
  sorvetes: { others: "Outros Sorvetes", all: "Ver todos os Sorvetes" },
  picoles: { others: "Outros Picolés", all: "Ver todos os Picolés" },
  acai: { others: "Outros Açaís", all: "Ver todos os Açaís" }
};

function parseHex(hex) {
  const clean = String(hex || "").replace("#", "").trim();
  if (clean.length !== 6) return null;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if ([r, g, b].some(Number.isNaN)) return null;
  return { r, g, b };
}

function isReddishBackground(hex) {
  const rgb = parseHex(hex);
  if (!rgb) return false;
  return rgb.r >= 150 && rgb.r - Math.max(rgb.g, rgb.b) >= 65;
}

function hashSlug(str) {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

/* Seleciona produtos variados da mesma categoria (Picolés, Sorvetes ou Açaí) de forma determinística por sabor */
function pickVariedRelated(current, allProducts, maxCount = 9) {
  const pool = allProducts.filter((s) => s.categoria === current.categoria && s.slug !== current.slug);
  if (pool.length <= maxCount) {
    const offset = pool.length ? hashSlug(current.slug) % pool.length : 0;
    return [...pool.slice(offset), ...pool.slice(0, offset)];
  }

  const seed = hashSlug(current.slug);

  if (current.categoria === "picoles") {
    const groupsMap = new Map();
    pool.forEach((item) => {
      if (!groupsMap.has(item.linha)) groupsMap.set(item.linha, []);
      groupsMap.get(item.linha).push(item);
    });
    const groups = Array.from(groupsMap.values());
    const startGroup = seed % groups.length;
    const rotatedGroups = [...groups.slice(startGroup), ...groups.slice(0, startGroup)];

    const result = [];
    let depth = 0;
    while (result.length < maxCount) {
      let added = false;
      for (const grp of rotatedGroups) {
        if (result.length >= maxCount) break;
        if (depth < grp.length) {
          const idx = (depth + seed) % grp.length;
          const candidate = grp[idx];
          if (!result.includes(candidate)) {
            result.push(candidate);
            added = true;
          }
        }
      }
      if (!added) break;
      depth += 1;
    }
    return result;
  }

  const stride = 5;
  const start = seed % pool.length;
  const picked = [];
  const used = new Set();

  for (let i = 0; picked.length < maxCount && i < pool.length * 2; i += 1) {
    const idx = (start + i * stride) % pool.length;
    if (!used.has(idx)) {
      used.add(idx);
      picked.push(pool[idx]);
    }
  }
  return picked;
}

function getNutriRowClass(label) {
  const l = String(label || "").toLowerCase();
  if (l.includes("açúcares adicionados") || l.includes("acucares adicionados")) return "is-sub-2";
  if (
    l.includes("açúcares totais") ||
    l.includes("acucares totais") ||
    l.includes("gorduras saturadas") ||
    l.includes("gorduras trans")
  ) {
    return "is-sub-1";
  }
  return "";
}

function initSlideshow() {
  const container = document.getElementById("pd-slideshow");
  if (!container) return;

  const slides = Array.from(container.querySelectorAll("[data-slide]"));
  const dots = Array.from(container.querySelectorAll("[data-pd-dot]"));
  if (slides.length < 2) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let current = 0;
  let timerId = null;
  let userInteracted = false;

  function goTo(index, fromUser = false) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === current;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", active ? "false" : "true");
    });
    dots.forEach((dot, i) => {
      dot.setAttribute("aria-selected", i === current ? "true" : "false");
    });
    if (fromUser) {
      userInteracted = true;
      stopAuto();
    }
  }

  function stopAuto() {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function startAuto() {
    if (prefersReduced || userInteracted || timerId) return;
    timerId = window.setInterval(() => goTo(current + 1, false), 5500);
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      goTo(Number(dot.dataset.pdDot), true);
    });
  });

  container.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(current + 1, true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(current - 1, true);
    }
  });

  let touchStartX = 0;
  container.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0]?.clientX || 0;
    },
    { passive: true }
  );
  container.addEventListener(
    "touchend",
    (e) => {
      const dx = (e.changedTouches[0]?.clientX || 0) - touchStartX;
      if (Math.abs(dx) > 40) {
        goTo(dx < 0 ? current + 1 : current - 1, true);
      }
    },
    { passive: true }
  );

  container.addEventListener("mouseenter", stopAuto);
  container.addEventListener("mouseleave", startAuto);
  container.addEventListener("focusin", stopAuto);
  container.addEventListener("focusout", startAuto);

  startAuto();
}

function initRelatedCarousel() {
  const track = document.getElementById("product-related-grid");
  const prevBtn = document.getElementById("pd-rel-prev");
  const nextBtn = document.getElementById("pd-rel-next");
  if (!track || !prevBtn || !nextBtn) return;

  const updateArrows = () => {
    const maxScroll = track.scrollWidth - track.clientWidth;
    prevBtn.disabled = track.scrollLeft <= 4;
    nextBtn.disabled = maxScroll <= 4 || track.scrollLeft >= maxScroll - 4;
  };

  const scrollByCard = (dir) => {
    const firstCard = track.querySelector(".dv-flavor-card");
    const step = firstCard ? firstCard.getBoundingClientRect().width + 16 : 320;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  prevBtn.addEventListener("click", () => scrollByCard(-1));
  nextBtn.addEventListener("click", () => scrollByCard(1));
  track.addEventListener("scroll", updateArrows, { passive: true });
  window.addEventListener("resize", updateArrows, { passive: true });

  requestAnimationFrame(updateArrows);
}

async function initProductDetail() {
  const shell = document.getElementById("product-detail-shell");
  const notFound = document.getElementById("product-not-found");

  let allProducts = [];
  try {
    allProducts = await loadProdutos();
  } catch (err) {
    console.error("Erro ao carregar produtos.json:", err);
  }

  const params = new URLSearchParams(window.location.search);
  const catId = params.get("categoria");
  const slug = params.get("sabor");
  const produto = allProducts.find((p) => p.categoria === catId && p.slug === slug);

  if (!produto) {
    document.body.classList.remove("has-sticky-cta");
    if (shell) shell.hidden = true;
    if (notFound) notFound.hidden = false;
    return;
  }

  const cat = CATEGORIES[produto.categoria];
  const labels = CAT_LABELS[produto.categoria] || { others: "Outros sabores", all: "Ver todos" };
  const isPicole = produto.categoria === "picoles";
  const catHref = `./produtos.html?categoria=${cat.id}`;
  const emb = produto.embalagem || {};
  const imgs = produto.imagens || {};

  document.title = `${produto.nome} (${cat.nome}) — Sorvetes Davi`;

  // 1. Fundo colorido do sabor + contraste WCAG AA automático
  const banner = document.getElementById("product-hero-banner");
  banner.style.backgroundColor = `var(--sabor-${produto.cor})`;
  const hex = getComputedStyle(document.documentElement)
    .getPropertyValue(`--sabor-${produto.cor}`)
    .trim();

  if (hex) {
    if (window.SorvetesDavi?.contrastColor) {
      const ink = window.SorvetesDavi.contrastColor(hex);
      if (ink === "#FFFFFF") {
        banner.style.color = "#FFF8F5";
        banner.classList.add("dv-escuro");
      } else {
        banner.style.color = "#532B1E";
      }
    }
    if (isReddishBackground(hex)) {
      banner.classList.add("pd-hero--red-bg");
    }
  }

  // 2. Slideshow: Slide 1 (recorte transparente) e Slide 2 (foto ambientada / placeholder)
  const mainPanel = document.getElementById("product-view-main");
  if (imgs.transparente) {
    const imgCls = isPicole ? "pd-cutout-img pd-cutout-img--picole" : "pd-cutout-img";
    mainPanel.innerHTML = `<img class="${imgCls}" src="${esc(imgs.transparente)}" alt="${esc(produto.nome)} Sorvetes Davi" />`;
  } else if (isPicole) {
    mainPanel.innerHTML = `<span class="dv-picole pd-cutout-picole" style="--massa: var(--massa-${produto.cor})" role="img" aria-label="Picolé ${esc(produto.nome)}"></span>`;
  } else {
    mainPanel.innerHTML = `<davi-embalagem class="pd-cutout-emb" tipo="${esc(emb.tipo || "pote")}" sabor="${esc(produto.cor)}" nome="${esc(produto.nome)}" volume="${esc(emb.volume || "2 L")}"></davi-embalagem>`;
  }

  const ambientImg = document.getElementById("product-ambient-img");
  if (ambientImg) {
    ambientImg.src = imgs.ambientada || DEFAULT_AMBIENT_PLACEHOLDER;
    ambientImg.alt = `Foto ambientada de ${produto.nome} Sorvetes Davi`;
  }

  initSlideshow();

  // 3. Textos, apresentações, selo ANVISA e CTAs
  const catLink = document.getElementById("product-cat-link");
  catLink.href = catHref;
  catLink.textContent = isPicole ? `${cat.nome} · ${produto.linha}` : cat.nome;

  document.getElementById("product-title").textContent = produto.nome;
  document.getElementById("product-desc").textContent = produto.descricao;

  const badge10L = document.getElementById("product-badge-10l");
  if (badge10L) badge10L.hidden = !emb.exclusivo10L;

  document.getElementById("product-chips").innerHTML = (emb.opcoes || [])
    .map((opcao) => `<span class="pd-size">${esc(opcao)}</span>`)
    .join("");

  const anvisaWrap = document.getElementById("product-anvisa");
  if (anvisaWrap) anvisaWrap.hidden = !produto.seloAcucar;

  const secCta = document.getElementById("product-sec-cta");
  secCta.href = catHref;
  secCta.textContent = labels.others;

  // 4. Informações técnicas abertas (Ingredientes, Tabela Nutricional, Conservação, Alérgicos)
  document.getElementById("product-ingredients").textContent = produto.ingredientes;
  document.getElementById("product-portion").textContent = `Porção: ${produto.tabelaNutricional.porcao}`;
  document.getElementById("product-conservation").textContent = produto.conservacao;
  document.getElementById("product-allergens").textContent = produto.alergicos;

  document.getElementById("product-nutri-body").innerHTML = produto.tabelaNutricional.linhas
    .map((linha) => {
      const rowCls = getNutriRowClass(linha.nutriente);
      return `
        <tr${rowCls ? ` class="${rowCls}"` : ""}>
          <td>${esc(linha.nutriente)}</td>
          <td>${esc(linha.por100g)}</td>
          <td>${esc(linha.porcao)}</td>
          <td>${esc(linha.vd)}</td>
        </tr>
      `;
    })
    .join("");

  // 5. Você também vai gostar — produtos variados da mesma categoria + carrossel
  const relLink = document.getElementById("product-related-link");
  relLink.href = catHref;
  relLink.textContent = labels.all;

  const related = pickVariedRelated(produto, allProducts, 9);
  document.getElementById("product-related-grid").innerHTML = related.map(renderCatalogCard).join("");
  initRelatedCarousel();
}

initLayout("produtos");
initProductDetail();
