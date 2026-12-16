/* Layout global: injeta parciais HTML (header/footer) e ativa navegação, drawer mobile, cookies e reveal */
import { initCounters, initLightbox, initReveal } from "../utils/dom.js";

async function loadPartial(selector, url) {
  const host = document.querySelector(selector);
  if (!host) return;
  const res = await fetch(url);
  if (!res.ok) return;
  host.outerHTML = await res.text();
}

function initHeader(activeNav) {
  const headerEl = document.getElementById("site-header");
  if (!headerEl) return;

  if (activeNav) {
    headerEl.querySelectorAll("[data-nav]").forEach((el) => {
      if (el.dataset.nav === activeNav) {
        el.setAttribute("aria-current", "page");
      }
    });
  }

  const syncScroll = () => headerEl.classList.toggle("is-scrolled", window.scrollY > 28);
  window.addEventListener("scroll", syncScroll, { passive: true });
  syncScroll();

  const dropdownItems = Array.from(headerEl.querySelectorAll("[data-dropdown]"));
  dropdownItems.forEach((item) => {
    const btn = item.querySelector("button");
    if (!btn) return;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !item.classList.contains("is-open");
      dropdownItems.forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector("button")?.setAttribute("aria-expanded", "false");
      });
      item.classList.toggle("is-open", willOpen);
      btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
  });

  document.addEventListener("click", () => {
    dropdownItems.forEach((item) => {
      item.classList.remove("is-open");
      item.querySelector("button")?.setAttribute("aria-expanded", "false");
    });
  });

  const mobileDrawer = document.getElementById("mobile-drawer");
  const openMenuBtn = document.getElementById("mobile-menu-open");
  const closeMenuBtn = document.getElementById("mobile-menu-close");

  function openDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.hidden = false;
    requestAnimationFrame(() => mobileDrawer.classList.add("is-open"));
    openMenuBtn?.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    closeMenuBtn?.focus();
  }

  function closeDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove("is-open");
    openMenuBtn?.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    window.setTimeout(() => {
      if (!mobileDrawer.classList.contains("is-open")) mobileDrawer.hidden = true;
    }, 260);
  }

  openMenuBtn?.addEventListener("click", openDrawer);
  closeMenuBtn?.addEventListener("click", closeDrawer);
  mobileDrawer?.addEventListener("click", (e) => {
    if (e.target.closest("a")) closeDrawer();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDrawer();
      dropdownItems.forEach((item) => {
        item.classList.remove("is-open");
        item.querySelector("button")?.setAttribute("aria-expanded", "false");
      });
    }
  });
}

function initCookieBanner() {
  const cookieBanner = document.getElementById("cookie-banner");
  if (!cookieBanner) return;
  if (window.localStorage.getItem("dv_cookie_consent")) return;

  cookieBanner.hidden = false;
  const dismiss = (choice) => {
    window.localStorage.setItem("dv_cookie_consent", choice);
    cookieBanner.hidden = true;
  };
  document.getElementById("cookie-accept")?.addEventListener("click", () => dismiss("all"));
  document.getElementById("cookie-essential")?.addEventListener("click", () => dismiss("essential"));
}

export async function initLayout(activeNav = "") {
  await Promise.all([
    loadPartial("[data-partial='header']", "./partials/header.html"),
    loadPartial("[data-partial='footer']", "./partials/footer.html")
  ]);

  initHeader(activeNav);
  initCookieBanner();
  initReveal(document);
  initCounters(document);
  initLightbox(document);
}
