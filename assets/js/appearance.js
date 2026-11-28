const sitePreference = document.documentElement.getAttribute("data-default-appearance");
const userPreference = getSavedAppearance();

function getSavedAppearance() {
  try {
    return localStorage.getItem("appearance");
  } catch {
    return null;
  }
}

function saveAppearance(appearance) {
  try {
    localStorage.setItem("appearance", appearance);
  } catch {} // switch appearance anyway
}

function clearAppearance() {
  try {
    localStorage.removeItem("appearance");
  } catch {} // can't clear it anyway
}

if ((sitePreference === "dark" && userPreference === null) || userPreference === "dark") {
  document.documentElement.classList.add("dark");
}

if (document.documentElement.getAttribute("data-auto-appearance") === "true") {
  if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches && userPreference !== "light") {
    document.documentElement.classList.add("dark");
  }
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (event) => {
    if (getSavedAppearance() !== null) return;

    if (event.matches) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  });
}

window.addEventListener("DOMContentLoaded", () => {
  const switchers = document.querySelectorAll("[data-appearance-toggle]");

  const darkLabel = document.documentElement.dataset.labelDark;
  const lightLabel = document.documentElement.dataset.labelLight;

  updateMeta();

  const updateTooltip = (targetAppearance) => {
    const label = targetAppearance === "dark" ? lightLabel : darkLabel;
    switchers.forEach((switcher) => {
      switcher.setAttribute("aria-label", label);
      switcher.setAttribute("title", label);
    });
  };

  updateTooltip(getTargetAppearance());

  switchers.forEach((switcher) => {
    switcher.addEventListener("click", () => {
      toggleDark();
      const targetAppearance = getTargetAppearance();
      saveAppearance(targetAppearance);
      updateTooltip(targetAppearance);
    });
    switcher.addEventListener("contextmenu", (event) => {
      event.preventDefault();
      clearAppearance();
    });
  });
});

var updateMeta = () => {
  var elem, style;
  elem = document.querySelector("body");
  style = getComputedStyle(elem);
  document.querySelector('meta[name="theme-color"]').setAttribute("content", style.backgroundColor);
};

var getTargetAppearance = () => {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
};

let transitionRafId = null;

var toggleDark = () => {
  if (transitionRafId !== null) {
    cancelAnimationFrame(transitionRafId);
  }

  document.documentElement.classList.add("no-transitions");
  document.documentElement.classList.toggle("dark");

  // Avoid reflows by waiting for theme change to paint before re-enabling transitions.
  transitionRafId = requestAnimationFrame(() => {
    transitionRafId = requestAnimationFrame(() => {
      updateMeta();
      document.documentElement.classList.remove("no-transitions");
      transitionRafId = null;
    });
  });
};
