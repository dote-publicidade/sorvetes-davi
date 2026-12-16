/* Ficha de Produto — Hidrata produto.html com o sabor de ?categoria=...&sabor=... */
import { initLayout } from "../components/layout.js";
import { renderSaborCard } from "../components/sabor-card.js";
import { CATEGORIES, SABORES } from "../data/sabores.js";
import { esc } from "../utils/dom.js";

function initProductDetail() {
  const params = new URLSearchParams(window.location.search);
  const catId = params.get("categoria");
  const slug = params.get("sabor");
  const sabor = SABORES.find((s) => s.categoria === catId && s.slug === slug);

  const shell = document.getElementById("product-detail-shell");
  const notFound = document.getElementById("product-not-found");

  if (!sabor) {
    document.body.classList.remove("has-sticky-cta");
    if (shell) shell.hidden = true;
    if (notFound) notFound.hidden = false;
    return;
  }

  const cat = CATEGORIES[sabor.categoria];
  const isPicole = sabor.categoria === "picoles";
  const catHref = `./produtos.html?categoria=${cat.id}`;

  document.title = `${sabor.nome} (${cat.nome}) — Sorvetes Davi`;

  // Topo colorido + contraste WCAG AA automático
  const banner = document.getElementById("product-hero-banner");
  banner.style.background = `var(--sabor-${sabor.cor})`;
  const hex = getComputedStyle(document.documentElement).getPropertyValue(`--sabor-${sabor.cor}`).trim();
  if (hex && window.SorvetesDavi?.contrastColor) {
    const ink = window.SorvetesDavi.contrastColor(hex);
    banner.style.color = ink;
    if (ink === "#FFFFFF") {
      banner.classList.add("dv-escuro");
      const secCta = document.getElementById("product-sec-cta");
      secCta?.classList.remove("dv-botao--contorno");
      secCta?.classList.add("dv-botao--contorno-claro");
    }
  }

  // Breadcrumb e textos principais
  document.getElementById("bc-root").href = catHref;
  const bcCat = document.getElementById("bc-cat");
  bcCat.href = catHref;
  bcCat.textContent = cat.nome;
  document.getElementById("bc-name").textContent = sabor.nome;

  document.getElementById("product-eyebrow").textContent = `${cat.nome} · ${sabor.linha}`;
  document.getElementById("product-title").textContent = sabor.nome;
  document.getElementById("product-desc").textContent = sabor.desc;

  const secCta = document.getElementById("product-sec-cta");
  secCta.href = catHref;
  secCta.textContent = `Ver outros ${cat.nome.toLowerCase()}`;

  const badge10L = document.getElementById("product-badge-10l");
  if (badge10L) badge10L.hidden = !sabor.exclusivo10L;

  document.getElementById("product-chips").innerHTML = sabor.embalagens
    .map((emb) => `<span class="product-info__chip">${esc(emb)}</span>`)
    .join("");

  const anvisaWrap = document.getElementById("product-anvisa");
  if (anvisaWrap) anvisaWrap.hidden = !sabor.seloAcucar;

  // Visualizações (Principal e Alternativa)
  const mainPanel = document.getElementById("product-view-main");
  const altPanel = document.getElementById("product-view-alt");

  mainPanel.innerHTML = isPicole
    ? `<span class="dv-picole" style="--massa: var(--massa-${sabor.cor})" role="img" aria-label="Picolé ${esc(sabor.nome)}"></span>`
    : `<davi-embalagem tipo="${sabor.embTipo}" sabor="${sabor.cor}" nome="${esc(sabor.nome)}" volume="${esc(sabor.embVolume)}"></davi-embalagem>`;

  altPanel.innerHTML = isPicole
    ? `<davi-embalagem tipo="picole" sabor="${sabor.cor}" nome="${esc(sabor.nome)}" volume="${esc(sabor.formato)}"></davi-embalagem>`
    : `<span class="dv-bola" style="--massa: var(--massa-${sabor.cor})" role="img" aria-label="Textura cremosa do sabor ${esc(sabor.nome)}"></span>`;

  document.getElementById("toggle-main-label").textContent = isPicole ? "Sem embalagem" : "Embalagem";
  document.getElementById("toggle-alt-label").textContent = isPicole ? "Com embalagem" : "Textura / Bola";

  const toggleBtns = Array.from(document.querySelectorAll("[data-view-mode]"));
  toggleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.viewMode;
      toggleBtns.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
      mainPanel.hidden = mode !== "main";
      altPanel.hidden = mode !== "alt";
    });
  });

  // Dados técnicos
  document.getElementById("product-allergens").textContent = sabor.alergicos;
  document.getElementById("product-ingredients").textContent = sabor.ingredientes;
  document.getElementById("product-portion").textContent = sabor.nutricional.porcao;
  document.getElementById("product-conservation").textContent = sabor.conservacao;
  document.getElementById("product-nutri-body").innerHTML = sabor.nutricional.linhas
    .map(
      ([nome, cem, porc, vd]) => `
      <tr>
        <td>${esc(nome)}</td>
        <td>${esc(cem)}</td>
        <td>${esc(porc)}</td>
        <td>${esc(vd)}</td>
      </tr>
    `
    )
    .join("");

  // Relacionados
  const relLink = document.getElementById("product-related-link");
  relLink.href = catHref;
  relLink.textContent = `Ver todos em ${cat.nome}`;

  const related = SABORES.filter((s) => s.categoria === sabor.categoria && s.slug !== sabor.slug).slice(0, 4);
  document.getElementById("product-related-grid").innerHTML = related.map(renderSaborCard).join("");
}

initLayout("produtos");
initProductDetail();
