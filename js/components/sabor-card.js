/* Componente unificado de card de produto com forma D (.dv-flavor-card) — Home, Produtos e Relacionados */
import { esc } from "../utils/dom.js";

export function renderFlavorCard(produto, { centered = false, showMeta = true, customLabel = null } = {}) {
  const href = `./produto.html?categoria=${encodeURIComponent(produto.categoria)}&sabor=${encodeURIComponent(produto.slug)}`;
  const isPicole = produto.categoria === "picoles";
  const emb = produto.embalagem || {};
  const fotoTransparente = produto.imagens?.transparente;

  let visual;
  if (fotoTransparente) {
    const cls = isPicole ? "dv-flavor-card__photo" : "dv-flavor-card__photo dv-flavor-card__photo--pote";
    visual = `<img class="${cls}" src="${esc(fotoTransparente)}" alt="${esc(produto.nome)}" loading="lazy" />`;
  } else if (isPicole) {
    visual = `<span class="dv-picole dv-flavor-card__picole" style="--massa: var(--massa-${produto.cor})" role="img" aria-label="Picolé ${esc(produto.nome)} (${esc(produto.linha)}, ${esc(emb.volume || "70 ml")})"></span>`;
  } else {
    visual = `<davi-embalagem class="dv-flavor-card__emb" tipo="${esc(emb.tipo || "pote")}" sabor="${esc(produto.cor)}" nome="${esc(produto.nome)}" volume="${esc(emb.volume || "2 L")}"></davi-embalagem>`;
  }

  const badge10L =
    showMeta && emb.exclusivo10L
      ? `<span class="dv-flavor-card__badge">Só em sorveterias · 10 L</span>`
      : "";

  const label = customLabel ?? produto.nome;
  const metaHtml = showMeta && emb.resumo
    ? `<small class="dv-flavor-card__meta">${esc(emb.resumo)}</small>`
    : "";

  return `
    <a class="dv-flavor-card${centered ? " dv-flavor-card--center" : ""}" href="${href}">
      <div class="dv-flavor-card__stage">
        <span class="dv-flavor-card__d" style="--card-bg: var(--sabor-${produto.cor})" aria-hidden="true"></span>
        ${badge10L}
        ${visual}
      </div>
      <div class="dv-flavor-card__info">
        <strong class="dv-flavor-card__name">${esc(label)}</strong>
        ${metaHtml}
      </div>
    </a>
  `;
}

export function renderCatalogCard(produto) {
  return renderFlavorCard(produto, { centered: false, showMeta: true });
}

export function renderHomeCarouselCard(produto) {
  const isPicole = produto.categoria === "picoles";
  const emb = produto.embalagem || {};
  const customLabel = isPicole
    ? `Picolé de ${produto.nome}`
    : emb.exclusivo10L
      ? `${produto.nome} 10L`
      : `${produto.nome} ${emb.volume || ""}`.trim();

  return renderFlavorCard(produto, { centered: true, showMeta: false, customLabel });
}
