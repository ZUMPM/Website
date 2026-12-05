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
    const open = menuButton.getAttribute("aria-expanded") === "true";
    if (open) {
      closeMenu();
      return;
    }
    menuButton.setAttribute("aria-expanded", "true");
    menuButton.setAttribute("aria-label", "Close navigation");
    primaryNav.classList.add("is-open");
    document.body.classList.add("navigation-open");
    primaryNav.querySelector("a")?.focus({ preventScroll: true });
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => closeMenu());
  });

  document.addEventListener("click", (event) => {
    if (
      primaryNav.classList.contains("is-open") &&
      !primaryNav.contains(event.target) &&
      !menuButton.contains(event.target)
    ) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (!primaryNav.classList.contains("is-open")) return;
    if (event.key === "Escape") {
      closeMenu({ returnFocus: true });
      return;
    }
    if (event.key !== "Tab") return;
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
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMenu();
  }, { passive: true });
}

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

if (siteHeader) {
  let scheduled = false;
  const updateHeader = () => {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
    scheduled = false;
  };
  updateHeader();
  window.addEventListener("scroll", () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(updateHeader);
  }, { passive: true });
}

const policyScenario = document.querySelector("#policy-scenario");
if (policyScenario) {
  const scenarios = {
    read: {
      status: "ALLOW",
      title: "Within defined scope",
      description: "The agent identity is recognized and the requested resource is within its approved read permissions.",
      kind: "allow"
    },
    export: {
      status: "REVIEW",
      title: "Human approval required",
      description: "The request involves sensitive customer information. A policy can pause execution and route the action to an authorized reviewer.",
      kind: "review"
    },
    payment: {
      status: "REVIEW",
      title: "Step-up authorization",
      description: "A high-impact financial action can require stronger authorization, transaction limits and a separate approval path.",
      kind: "review"
    },
    unknown: {
      status: "DENY",
      title: "Outside the approved boundary",
      description: "The requested external tool is not registered to this agent identity. The action should be blocked and recorded for investigation.",
      kind: "deny"
    }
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

/* Persistent appearance preference */
(() => {
  const root = document.documentElement;
  const toggle = document.querySelector(".theme-toggle");
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const systemPreference = window.matchMedia("(prefers-color-scheme: dark)");
  const readPreference = () => {
    try {
      const saved = localStorage.getItem("cyber-theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {}
    return systemPreference.matches ? "dark" : "light";
  };
  const applyTheme = (theme, persist = false) => {
    const next = theme === "dark" ? "dark" : "light";
    root.dataset.theme = next;
    if (toggle) {
      const dark = next === "dark";
      toggle.setAttribute("aria-pressed", String(dark));
      toggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
      toggle.title = dark ? "Switch to light mode" : "Switch to dark mode";
    }
    if (metaTheme) metaTheme.setAttribute("content", next === "dark" ? "#0b100d" : "#f7f8f5");
    if (persist) {
      try { localStorage.setItem("cyber-theme", next); } catch (_) {}
    }
  };
  applyTheme(readPreference());
  toggle?.addEventListener("click", () => {
    applyTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
  });
  systemPreference.addEventListener?.("change", (event) => {
    let hasSavedPreference = false;
    try { hasSavedPreference = localStorage.getItem("cyber-theme") === "light" || localStorage.getItem("cyber-theme") === "dark"; } catch (_) {}
    if (!hasSavedPreference) applyTheme(event.matches ? "dark" : "light");
  });
  window.addEventListener("storage", (event) => {
    if (event.key === "cyber-theme") applyTheme(event.newValue === "dark" ? "dark" : event.newValue === "light" ? "light" : (systemPreference.matches ? "dark" : "light"));
  });
})();
