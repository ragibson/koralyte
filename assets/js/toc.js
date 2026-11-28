(function () {
  "use strict";

  const SCROLL_OFFSET_RATIO = 0.33;
  const TOC_SELECTOR = "#TableOfContents";
  const ANCHOR_SELECTOR = ".heading-anchor-target";
  const TOC_LINK_SELECTOR = 'a[href^="#"]';
  const NESTED_LIST_SELECTOR = "li ul";
  const ACTIVE_CLASS = "active";
  let isJumpingToAnchor = false;

  function getAnchorScrollTop(anchor) {
    const scrollMargin = parseFloat(getComputedStyle(anchor).scrollMarginTop);
    return anchor.getBoundingClientRect().top + window.scrollY - scrollMargin;
  }

  function getActiveAnchorId(anchors, offsetRatio) {
    // hash fallback for pages that are so short they never scroll
    const canScroll = document.documentElement.scrollHeight > window.innerHeight + 1;
    if (!canScroll) {
      const fromHash = decodeURIComponent(window.location.hash.substring(1));
      const known = [...document.querySelectorAll('#TableOfContents a[href^="#"]')].map((link) =>
        decodeURIComponent(link.getAttribute("href").substring(1)),
      );
      if (fromHash && known.includes(fromHash)) return fromHash;
    }

    const threshold = window.scrollY + window.innerHeight * offsetRatio;
    const tocLinks = [...document.querySelectorAll('#TableOfContents a[href^="#"]')];
    const tocIds = new Set(tocLinks.map((link) => link.getAttribute("href").substring(1)));

    if (isJumpingToAnchor) {
      for (let i = 0; i < anchors.length; i++) {
        const anchor = anchors[i];
        if (!tocIds.has(anchor.id)) continue;
        const top = getAnchorScrollTop(anchor);
        if (Math.abs(window.scrollY - top) < 100) {
          return anchor.id;
        }
      }
    }

    for (let i = anchors.length - 1; i >= 0; i--) {
      const top = getAnchorScrollTop(anchors[i]);
      if (top <= threshold && tocIds.has(anchors[i].id)) {
        return anchors[i].id;
      }
    }
    return anchors.find((anchor) => tocIds.has(anchor.id))?.id || "";
  }

  function updateTOC({ toc, anchors, links, scrollOffset, collapseInactive }) {
    const activeId = getActiveAnchorId(anchors, scrollOffset);
    if (!activeId) return;

    links.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${activeId}`;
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
    const anchors = [...document.querySelectorAll(ANCHOR_SELECTOR)];
    const links = [...toc.querySelectorAll(TOC_LINK_SELECTOR)];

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
      scrollOffset: SCROLL_OFFSET_RATIO,
      collapseInactive,
    };

    window.addEventListener("scroll", () => updateTOC(config), { passive: true });
    window.addEventListener("hashchange", () => updateTOC(config), { passive: true });

    updateTOC(config);
  }

  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", initTOC) : initTOC();
})();
