(function () {
  "use strict";

  const root = document.documentElement;
  const sitePreference = root.getAttribute("data-default-appearance");
  const userPreference = getSavedAppearance();
  const darkMedia = window.matchMedia?.("(prefers-color-scheme: dark)");
  let transitionRafId = null;

  function getSavedAppearance() {
    try {
      return localStorage.getItem("appearance");
    } catch {
      // browser not allowing localStorage access
      return null;
    }
  }

  function saveAppearance(appearance) {
    try {
      localStorage.setItem("appearance", appearance);
    } catch {}
  }

  function clearAppearance() {
    try {
      localStorage.removeItem("appearance");
    } catch {}
  }

  function getTargetAppearance() {
    return root.classList.contains("dark") ? "dark" : "light";
  }

  function updateMeta() {
    if (!document.body) return;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.setAttribute("content", getComputedStyle(document.body).backgroundColor);
    }
  }

  function updateTooltips() {
    // Dark uses "Switch to light mode" and light uses "Switch to dark mode"
    const label = getTargetAppearance() === "dark" ? root.dataset.labelLight : root.dataset.labelDark;
    document.querySelectorAll("[data-appearance-toggle]").forEach((switcher) => {
      switcher.setAttribute("aria-label", label);
      switcher.setAttribute("title", label);
    });
  }

  function toggleDark() {
    if (transitionRafId !== null) {
      cancelAnimationFrame(transitionRafId);
    }

    root.classList.add("no-transitions");
    root.classList.toggle("dark");

    // Avoid reflows by waiting for theme change to paint before re-enabling transitions.
    transitionRafId = requestAnimationFrame(() => {
      transitionRafId = requestAnimationFrame(() => {
        updateMeta();
        root.classList.remove("no-transitions");
        transitionRafId = null;
      });
    });
  }

  // User preference from localStorage overrides the site's preference/default
  if ((sitePreference === "dark" && userPreference === null) || userPreference === "dark") {
    root.classList.add("dark");
  }

  if (root.getAttribute("data-auto-appearance") === "true" && darkMedia) {
    if (darkMedia.matches && userPreference !== "light") {
      root.classList.add("dark");
    }
    darkMedia.addEventListener("change", (event) => {
      // Intentionally checking again rather than reusing userPreference
      if (getSavedAppearance() !== null) return;
      root.classList.toggle("dark", event.matches);
      updateMeta();
      updateTooltips();
    });
  }

  window.addEventListener("DOMContentLoaded", () => {
    updateMeta();
    updateTooltips();

    document.querySelectorAll("[data-appearance-toggle]").forEach((switcher) => {
      switcher.addEventListener("click", () => {
        toggleDark();
        saveAppearance(getTargetAppearance());
        updateTooltips();
      });
      switcher.addEventListener("contextmenu", (event) => {
        event.preventDefault();
        clearAppearance();
      });
    });
  });
})();
