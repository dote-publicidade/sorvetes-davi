/* Quem somos — Linha do tempo vertical com preenchimento Morango e picolé deslizando no scroll */
import { initLayout } from "../components/layout.js";

function initTimelineScroll() {
  const timeline = document.getElementById("qs-timeline");
  const fill = document.getElementById("qs-timeline-fill");
  const picole = document.getElementById("qs-timeline-picole");
  if (!timeline || !fill || !picole) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  function update() {
    const rect = timeline.getBoundingClientRect();
    const total = timeline.offsetHeight;
    if (total <= 0) return;

    const anchorY = window.innerHeight * 0.42;
    const rawPos = anchorY - rect.top;
    const minPos = 120;
    const maxPos = Math.max(minPos, total - 130);
    const clamped = Math.min(Math.max(rawPos, minPos), maxPos);

    fill.style.height = `${clamped.toFixed(1)}px`;
    picole.style.top = `${clamped.toFixed(1)}px`;
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  update();
}

initLayout("quem-somos");
initTimelineScroll();
