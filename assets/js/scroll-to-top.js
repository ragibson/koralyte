(function () {
  "use strict";

  function init() {
    const button = document.getElementById("scroll-to-top");
    if (!button) return;

    function updateVisibility() {
      const visible = window.scrollY > window.innerHeight * 0.5;
      button.inert = !visible;
      button.classList.toggle("translate-y-0", visible);
      button.classList.toggle("opacity-100", visible);
      button.classList.toggle("translate-y-4", !visible);
      button.classList.toggle("opacity-0", !visible);
    }

    window.addEventListener("scroll", updateVisibility, { passive: true });
    updateVisibility();
  }

  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();
