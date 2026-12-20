(function () {
  "use strict";

  const GAP = 8;
  const MARGIN = 16;

  function init() {
    const refs = document.querySelectorAll(".article-content a.footnote-ref");
    if (!refs.length) return;

    const popup = document.createElement("div");
    popup.className = "footnote-popup prose dark:prose-invert";
    popup.setAttribute("role", "tooltip");
    popup.setAttribute("aria-hidden", "true");
    document.body.appendChild(popup);

    function show(ref) {
      const hash = ref.hash.slice(1);
      if (!hash) return;

      let footnote;
      try {
        footnote = document.getElementById(decodeURIComponent(hash));
      } catch {
        return;
      }
      if (!footnote) return;

      // Avoid duplicating IDs since we're copying a footnote that already exists in the file
      const clone = footnote.cloneNode(true);
      clone.querySelectorAll(".footnote-backref").forEach((el) => el.remove());
      clone.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
      popup.replaceChildren(...clone.childNodes);

      // Reset coordinates before measuring so width: max-content is not corrupted by the prior position.
      popup.style.left = "0px";
      popup.style.top = "0px";

      const rect = ref.getBoundingClientRect();
      const maxLeft = document.documentElement.clientWidth - popup.offsetWidth - MARGIN;
      const left = Math.max(MARGIN, Math.min(rect.left + rect.width / 2 - popup.offsetWidth / 2, maxLeft));
      const spaceBelow = window.innerHeight - rect.bottom - GAP;
      const top =
        spaceBelow < popup.offsetHeight && rect.top - GAP > spaceBelow
          ? rect.top - popup.offsetHeight - GAP
          : rect.bottom + GAP;

      popup.style.left = `${left + window.scrollX}px`;
      popup.style.top = `${Math.max(MARGIN, top) + window.scrollY}px`;
      popup.classList.add("is-visible");
      popup.setAttribute("aria-hidden", "false");
    }

    function hide() {
      popup.classList.remove("is-visible");
      popup.setAttribute("aria-hidden", "true");
    }

    // Only for hovering and keyboard tabbing/focus. Clicking jumps to the footnote.
    refs.forEach((ref) => {
      ref.addEventListener("pointerenter", (e) => {
        if (e.pointerType !== "touch") show(ref);
      });
      ref.addEventListener("pointerleave", hide);
      ref.addEventListener("focus", () => {
        if (ref.matches(":focus-visible")) show(ref);
      });
      ref.addEventListener("blur", hide);
      ref.addEventListener("click", hide);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") hide();
    });
  }

  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();
