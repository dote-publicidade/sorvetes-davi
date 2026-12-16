/* Utilitários DOM compartilhados: escape HTML, scroll reveal, contadores e lightbox */

export function esc(str) {
  return String(str || "").replace(/[&<>"]/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;"
  }[c]));
}

export function initReveal(root = document) {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = root.querySelectorAll(".reveal");
  if (!targets.length) return;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  targets.forEach((el) => io.observe(el));
}

export function initCounters(root = document) {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nodes = root.querySelectorAll("[data-counter]");
  if (!nodes.length || prefersReduced) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.counter, 10);
        const suffix = el.dataset.suffix || "";
        const duration = 1100;
        const start = performance.now();

        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = `${Math.round(eased * target)}${suffix}`;
          if (progress < 1) requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
        observer.unobserve(el);
      });
    },
    { threshold: 0.35 }
  );

  nodes.forEach((el) => observer.observe(el));
}

export function initLightbox(root = document) {
  const lightbox = document.getElementById("dv-lightbox");
  const lightboxImg = document.getElementById("dv-lightbox-img");
  const lightboxCaption = document.getElementById("dv-lightbox-caption");
  const lightboxClose = document.getElementById("dv-lightbox-close");
  if (!lightbox || !lightboxImg || !lightboxCaption) return;

  function open(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption || "";
    lightboxCaption.textContent = caption || "";
    lightbox.hidden = false;
    requestAnimationFrame(() => lightbox.classList.add("is-open"));
    lightboxClose?.focus();
  }

  function close() {
    lightbox.classList.remove("is-open");
    window.setTimeout(() => {
      if (!lightbox.classList.contains("is-open")) lightbox.hidden = true;
    }, 220);
  }

  lightboxClose?.addEventListener("click", close);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("is-open")) close();
  });

  root.querySelectorAll("[data-lightbox-src]").forEach((btn) => {
    btn.addEventListener("click", () => open(btn.dataset.lightboxSrc, btn.dataset.lightboxCaption));
  });
}
