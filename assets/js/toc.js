(function () {
  "use strict";

  const SCROLL_OFFSET_RATIO = 0.33;
  const TOC_SELECTOR = "#TableOfContents";
  const ANCHOR_SELECTOR = ".heading-anchor-target";
  const TOC_LINK_SELECTOR = 'a[href^="#"]';
  const NESTED_LIST_SELECTOR = "li ul";
  const ACTIVE_CLASS = "active";
  let isJumpingToAnchor = false;

  function safeDecode(value) {
    try {
      return decodeURIComponent(value);
    } catch {
      return value;
    }
  }

  function getAnchorScrollTop(anchor) {
    const scrollMargin = parseFloat(getComputedStyle(anchor).scrollMarginTop) || 0;
    return anchor.getBoundingClientRect().top + window.scrollY - scrollMargin;
  }

  function getActiveAnchorId(anchors, tocIds, offsetRatio) {
    // hash fallback for pages that are so short they never scroll
    const canScroll = document.documentElement.scrollHeight > window.innerHeight + 1;
    if (!canScroll) {
      const fromHash = safeDecode(window.location.hash.slice(1));
      if (fromHash && tocIds.has(fromHash)) return fromHash;
    }

    const threshold = window.scrollY + window.innerHeight * offsetRatio;

    if (isJumpingToAnchor) {
      for (let i = 0; i < anchors.length; i++) {
        const anchor = anchors[i];
        const top = getAnchorScrollTop(anchor);
        if (Math.abs(window.scrollY - top) < 100) {
          return anchor.id;
        }
      }
    }

    for (let i = anchors.length - 1; i >= 0; i--) {
      const top = getAnchorScrollTop(anchors[i]);
      if (top <= threshold) {
        return anchors[i].id;
      }
    }
    return anchors[0]?.id || "";
  }

  function updateTOC({ toc, anchors, links, tocIds, scrollOffset, collapseInactive }) {
    const activeId = getActiveAnchorId(anchors, tocIds, scrollOffset);
    if (!activeId) return;

    links.forEach((link) => {
      const isActive = safeDecode(link.getAttribute("href").slice(1)) === activeId;
      link.classList.toggle(ACTIVE_CLASS, isActive);

      if (collapseInactive) {
        const ul = link.closest("li")?.querySelector("ul");
        if (ul) ul.style.display = isActive ? "" : "none";
      }
    });

    if (collapseInactive) {
      const activeLink = toc.querySelector(`a[href="#${CSS.escape(activeId)}"]`);
      let el = activeLink;
      while (el && el !== toc) {
        if (el.tagName === "UL") el.style.display = "";
        if (el.tagName === "LI") el.querySelector("ul")?.style.setProperty("display", "");
        el = el.parentElement;
      }
    }
  }

  function initTOC() {
    const toc = document.querySelector(TOC_SELECTOR);
    if (!toc) return;

    const collapseInactive = toc.dataset.collapse === "true";
    const links = [...toc.querySelectorAll(TOC_LINK_SELECTOR)];
    const tocIds = new Set(links.map((link) => safeDecode(link.getAttribute("href").slice(1))));
    const anchors = [...document.querySelectorAll(ANCHOR_SELECTOR)].filter((anchor) => tocIds.has(anchor.id));

    if (collapseInactive) {
      toc.querySelectorAll(NESTED_LIST_SELECTOR).forEach((ul) => (ul.style.display = "none"));
    }

    links.forEach((link) => {
      link.addEventListener("click", () => {
        isJumpingToAnchor = true;
      });
    });

    const config = {
      toc,
      anchors,
      links,
      tocIds,
      scrollOffset: SCROLL_OFFSET_RATIO,
      collapseInactive,
    };

    window.addEventListener("scroll", () => updateTOC(config), { passive: true });
    window.addEventListener("hashchange", () => updateTOC(config), { passive: true });

    updateTOC(config);
  }

  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", initTOC) : initTOC();
})();
