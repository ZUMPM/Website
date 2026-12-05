const menuButton = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (menuButton && primaryNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });

  document.addEventListener("click", (event) => {
    if (!primaryNav.contains(event.target) && !menuButton.contains(event.target)) {
      primaryNav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) {
      primaryNav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
      primaryNav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      menuButton.focus();
    }
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

const revealTargets = document.querySelectorAll(
  ".surface-item, .capability-row, .trust-points > div, .feature-block, .steps-timeline article, .security-grid article, .company-values article, .contact-topics > div"
);

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((target) => {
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
    status.textContent = result.status;
    title.textContent = result.title;
    description.textContent = result.description;
    panel.dataset.decision = result.kind;
  };
  policyScenario.addEventListener("change", renderScenario);
  renderScenario();
}


