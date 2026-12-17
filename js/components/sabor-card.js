/* Componente reutilizável de card de sabor para catálogo, relacionados e carrossel da Home */
import { esc } from "../utils/dom.js";

const REAL_PHOTOS = {
  "picoles/abacaxi": {
    src: "./assets/figma/card-picole-abacaxi.png",
    cls: "pr-card__photo"
  },
  "sorvetes/abacaxi": {
    src: "./assets/figma/pd-abacaxi-2l-transparente.png",
    cls: "pr-card__photo pr-card__photo--pote"
  },
  "sorvetes/tentacao": {
    src: "./assets/figma/card-tentacao-2l.png",
    cls: "pr-card__photo pr-card__photo--pote"
  }
};

export function renderCatalogCard(sabor) {
  const href = `./produto.html?categoria=${encodeURIComponent(sabor.categoria)}&sabor=${encodeURIComponent(sabor.slug)}`;
  const key = `${sabor.categoria}/${sabor.slug}`;
  const isPicole = sabor.categoria === "picoles";
  const realPhoto = REAL_PHOTOS[key];

  let visual;
  if (realPhoto) {
    visual = `<img class="${realPhoto.cls}" src="${realPhoto.src}" alt="${esc(sabor.nome)}" loading="lazy" />`;
  } else if (isPicole) {
    visual = `<span class="dv-picole pr-card__picole" style="--massa: var(--massa-${sabor.cor})" role="img" aria-label="Picolé ${esc(sabor.nome)} (${esc(sabor.linha)}, ${esc(sabor.formato)})"></span>`;
  } else {
    visual = `<davi-embalagem class="pr-card__emb" tipo="${sabor.embTipo}" sabor="${sabor.cor}" nome="${esc(sabor.nome)}" volume="${esc(sabor.embVolume)}"></davi-embalagem>`;
  }

  const badge10L = sabor.exclusivo10L
    ? `<span class="pr-card__badge">Só em sorveterias · 10 L</span>`
    : "";

  return `
    <a class="pr-card" href="${href}">
      <div class="pr-card__stage">
        <span class="pr-card__d" style="--card-bg: var(--sabor-${sabor.cor})" aria-hidden="true"></span>
        ${badge10L}
        ${visual}
      </div>
      <div class="pr-card__info">
        <strong class="pr-card__name">${esc(sabor.nome)}</strong>
        <small class="pr-card__meta">${esc(sabor.formatoResumo)}</small>
      </div>
    </a>
  `;
}

export function renderSaborCard(sabor) {
  const href = `./produto.html?categoria=${encodeURIComponent(sabor.categoria)}&sabor=${encodeURIComponent(sabor.slug)}`;
  const isPicole = sabor.categoria === "picoles";

  const visual = isPicole
    ? `<span class="dv-picole" style="--massa: var(--massa-${sabor.cor})" role="img" aria-label="Picolé ${esc(sabor.nome)} (${esc(sabor.linha)}, ${esc(sabor.formato)})"></span>`
    : `<davi-embalagem tipo="${sabor.embTipo}" sabor="${sabor.cor}" nome="${esc(sabor.nome)}" volume="${esc(sabor.embVolume)}"></davi-embalagem>`;

  const badge10L = sabor.exclusivo10L
    ? `<span class="dv-sabor__badge">Só em sorveterias · 10 L</span>`
    : "";

  return `
    <a class="dv-sabor" href="${href}">
      <span class="dv-d" style="--fundo: var(--sabor-${sabor.cor})">
        ${badge10L}
        ${visual}
      </span>
      <strong>${esc(sabor.nome)}</strong>
      <small>${esc(sabor.formatoResumo)}</small>
      <span class="dv-sabor__ver">Ver detalhes <span class="dv-i dv-i--arrow-right" aria-hidden="true"></span></span>
    </a>
  `;
}

export function renderHomeCarouselCard(sabor) {
  const href = `./produto.html?categoria=${encodeURIComponent(sabor.categoria)}&sabor=${encodeURIComponent(sabor.slug)}`;
  const isPicole = sabor.categoria === "picoles";

  const visual = isPicole
    ? `<span class="dv-picole fg-sabor-card__picole" style="--massa: var(--massa-${sabor.cor})" role="img" aria-label="${esc(sabor.nome)}"></span>`
    : `<davi-embalagem class="fg-sabor-card__emb" tipo="${sabor.embTipo}" sabor="${sabor.cor}" nome="${esc(sabor.nome)}" volume="${esc(sabor.embVolume)}"></davi-embalagem>`;

  const label = isPicole
    ? `Picolé de ${sabor.nome}`
    : sabor.exclusivo10L
      ? `${sabor.nome} 10L`
      : `${sabor.nome} ${sabor.embVolume}`;

  return `
    <a class="fg-sabor-card" href="${href}">
      <div class="fg-sabor-card__stage">
        <span class="fg-sabor-card__d" style="--card-bg: var(--sabor-${sabor.cor})"></span>
        ${visual}
      </div>
      <strong>${esc(label)}</strong>
    </a>
  `;
}
