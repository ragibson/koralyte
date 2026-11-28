(function () {
  "use strict";

  function setupDesktopDropdowns() {
    document.querySelectorAll(".nested-menu").forEach((menu) => {
      const trigger = menu.querySelector("[aria-haspopup]");
      if (!trigger) return;
      const setExpanded = (expanded) => {
        trigger.setAttribute("aria-expanded", expanded ? "true" : "false");
      };
      menu.addEventListener("mouseenter", () => {
        setExpanded(true);
      });
      menu.addEventListener("mouseleave", () => {
        setExpanded(false);
      });
      menu.addEventListener("focusin", () => {
        setExpanded(true);
      });
      menu.addEventListener("focusout", (event) => {
        if (!menu.contains(event.relatedTarget)) setExpanded(false);
      });
      menu.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          if (document.activeElement && menu.contains(document.activeElement)) {
            document.activeElement.blur();
          }
          setExpanded(false);
        }
      });
    });
  }

  function init() {
    const mobileMenu = document.getElementById("mobile-menu");
    if (mobileMenu) {
      window.matchMedia("(min-width: 48rem)").addEventListener("change", (event) => {
        if (event.matches && mobileMenu.matches(":popover-open")) mobileMenu.hidePopover();
      });
    }

    setupDesktopDropdowns();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
