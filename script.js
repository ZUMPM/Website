const menuButton = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const siteHeader = document.querySelector(".site-header");

if (menuButton && primaryNav) {
  const closeMenu = ({ returnFocus = false } = {}) => {
    primaryNav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    document.body.classList.remove("navigation-open");
    if (returnFocus) menuButton.focus();
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      closeMenu();
      return;
    }
    menuButton.setAttribute("aria-expanded", "true");
    menuButton.setAttribute("aria-label", "Close navigation");
    primaryNav.classList.add("is-open");
    document.body.classList.add("navigation-open");
    const firstLink = primaryNav.querySelector("a");
    if (firstLink) firstLink.focus({ preventScroll: true });
  });

  primaryNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => closeMenu()));
  document.addEventListener("click", (event) => {
    if (primaryNav.classList.contains("is-open") && !primaryNav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (!primaryNav.classList.contains("is-open")) return;
    if (event.key === "Escape") {
      closeMenu({ returnFocus: true });
      return;
    }
    if (event.key === "Tab") {
      const links = [...primaryNav.querySelectorAll("a")];
      if (!links.length) return;
      const first = links[0];
      const last = links[links.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMenu();
  }, { passive: true });
}

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

if (siteHeader) {
  let ticking = false;
  const updateHeader = () => {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
    ticking = false;
  };
  updateHeader();
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateHeader);
  }, { passive: true });
}

const revealTargets = document.querySelectorAll(
  ".surface-item, .capability-row, .trust-points > div, .feature-block, .steps-timeline article, .security-grid article, .company-values > div, .contact-topics > div, .principle-grid > div, .usecase-list > div"
);
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -36px 0px" });
  revealTargets.forEach((target, index) => {
    target.style.transitionDelay = `${Math.min(index % 4, 3) * 55}ms`;
    target.classList.add("reveal-ready");
    observer.observe(target);
  });
}

const policyScenario = document.querySelector("#policy-scenario");
if (policyScenario) {
  const scenarios = {
    read: { status: "ALLOW", title: "Within defined scope", description: "The agent identity is recognized and the requested resource is within its approved read permissions.", kind: "allow" },
    export: { status: "REVIEW", title: "Human approval required", description: "The request involves sensitive customer information. A policy can pause execution and route the action to an authorized reviewer.", kind: "review" },
    payment: { status: "REVIEW", title: "Step-up authorization", description: "A high-impact financial action can require stronger authorization, transaction limits and a separate approval path.", kind: "review" },
    unknown: { status: "DENY", title: "Outside the approved boundary", description: "The requested external tool is not registered to this agent identity. The action should be blocked and recorded for investigation.", kind: "deny" }
  };
  const status = document.querySelector("#policy-result-status");
  const title = document.querySelector("#policy-result-title");
  const description = document.querySelector("#policy-result-description");
  const panel = document.querySelector(".policy-result");
  const renderScenario = () => {
    const result = scenarios[policyScenario.value] || scenarios.read;
    if (!status || !title || !description || !panel) return;
    status.textContent = result.status;
    title.textContent = result.title;
    description.textContent = result.description;
    panel.dataset.decision = result.kind;
  };
  policyScenario.addEventListener("change", renderScenario);
  renderScenario();
}
