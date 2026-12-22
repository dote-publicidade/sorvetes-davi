/* Home — Animação Smart Animate do Banner (3 variantes), duplicação do marquee e carrossel Bola ou Palito */
import { initLayout } from "../components/layout.js";
import { renderHomeCarouselCard } from "../components/sabor-card.js";
import { FEATURED_CAROUSEL_KEYS, loadProdutos } from "../data/infos.js";

const BANNER_CTAS = [
  "./produtos.html?categoria=sorvetes",
  "./produtos.html?categoria=picoles",
  "./produtos.html?categoria=acai"
];

function initBanner() {
  const banner = document.getElementById("fg-banner");
  if (!banner) return;

  const ctaBtn = document.getElementById("fg-banner-cta");
  const dImgs = Array.from(banner.querySelectorAll("[data-d-variant]"));
  const prods = Array.from(banner.querySelectorAll("[data-prod]"));
  const dots = Array.from(banner.querySelectorAll("[data-banner-dot]"));
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let current = 0;
  let paused = false;

  function applyVariant(nextIdx, immediate = false) {
    const prevIdx = current;
    current = nextIdx;
    const queuedIdx = (nextIdx + 1) % 3;
    const exitingIdx = (nextIdx + 2) % 3;

    banner.dataset.variant = String(nextIdx);
    if (ctaBtn) ctaBtn.href = BANNER_CTAS[nextIdx];

    dImgs.forEach((img, i) => img.classList.toggle("is-active", i === nextIdx));
    dots.forEach((d, i) => d.setAttribute("aria-selected", i === nextIdx ? "true" : "false"));

    prods.forEach((el, i) => {
      const wasExiting = el.classList.contains("is-exiting");
      const willBeQueued = i === queuedIdx;

      if (immediate || (wasExiting && willBeQueued)) {
        el.classList.add("no-anim");
      } else {
        el.classList.remove("no-anim");
      }

      el.classList.remove("is-active", "is-queued", "is-exiting");
      if (i === nextIdx) el.classList.add("is-active");
      else if (i === queuedIdx) el.classList.add("is-queued");
      else if (i === exitingIdx || i === prevIdx) el.classList.add("is-exiting");

      if (el.classList.contains("no-anim")) {
        void el.offsetWidth;
        el.classList.remove("no-anim");
      }
    });
  }

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      if (i !== current) applyVariant(i);
    });
  });

  banner.addEventListener("mouseenter", () => { paused = true; });
  banner.addEventListener("mouseleave", () => { paused = false; });

  applyVariant(0, true);

  if (!prefersReduced) {
    window.setInterval(() => {
      if (!paused) applyVariant((current + 1) % 3);
    }, 4200);
  }
}

function initMarquee() {
  const track = document.getElementById("fg-marquee-track");
  const list = track?.querySelector("ul");
  if (!track || !list) return;

  const clone = list.cloneNode(true);
  clone.setAttribute("aria-hidden", "true");
  track.appendChild(clone);
}

async function initCarousel() {
  const carousel = document.getElementById("fg-carousel");
  const prevBtn = document.getElementById("fg-carousel-prev");
  const nextBtn = document.getElementById("fg-carousel-next");
  if (!carousel) return;

  prevBtn?.addEventListener("click", () => carousel.scrollBy({ left: -320, behavior: "smooth" }));
  nextBtn?.addEventListener("click", () => carousel.scrollBy({ left: 320, behavior: "smooth" }));

  try {
    const allProducts = await loadProdutos();
    const byKey = new Map(allProducts.map((p) => [`${p.categoria}/${p.slug}`, p]));
    const featured = FEATURED_CAROUSEL_KEYS.slice(0, 6)
      .map((key) => byKey.get(key))
      .filter(Boolean);

    carousel.insertAdjacentHTML("beforeend", featured.map(renderHomeCarouselCard).join(""));
  } catch (err) {
    console.error("Erro ao carregar destaques do carrossel:", err);
  }
}

initLayout();
initBanner();
initMarquee();
initCarousel();
