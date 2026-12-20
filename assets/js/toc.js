(function () {
  "use strict";

  const SCROLL_OFFSET_RATIO = 0.33;
  const SCROLL_SETTLE_DELAY = 150;
  const TOC_SELECTOR = "#TableOfContents";
  const ANCHOR_SELECTOR = ".heading-anchor-target";
  const TOC_LINK_SELECTOR = 'a[href^="#"]';
  const NESTED_LIST_SELECTOR = "li ul";
  const ACTIVE_CLASS = "active";
  const SCROLL_KEYS = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "]);

  function safeDecode(value) {
    try {
      return decodeURIComponent(value);
    } catch {
      return value;
    }
  }

  function getAnchorScrollTop(anchor) {
    // When the page jumps to a heading, it leaves scrollMarginTop room above it, so we need to adjust accordingly.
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

    for (let i = anchors.length - 1; i >= 0; i--) {
      const top = getAnchorScrollTop(anchors[i]);
      if (top <= threshold) {
        return anchors[i].id;
      }
    }
    return anchors[0]?.id || "";
  }

  function updateTOC(config) {
    const { toc, anchors, links, tocIds, scrollOffset, collapseInactive, jumpTargetId } = config;
    const activeId = jumpTargetId || getActiveAnchorId(anchors, tocIds, scrollOffset);
    if (!activeId || activeId === config.activeId) return;
    config.activeId = activeId;

    let activeLink;
    links.forEach((link) => {
      const isActive = safeDecode(link.getAttribute("href").slice(1)) === activeId;
      link.classList.toggle(ACTIVE_CLASS, isActive);
      if (isActive && !activeLink) {
        activeLink = link;
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }

      if (collapseInactive) {
        const ul = link.closest("li")?.querySelector("ul");
        if (ul) ul.style.display = isActive ? "" : "none";
      }
    });

    if (collapseInactive) {
      // Open parent groups of a hidden heading when it becomes active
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

    const config = {
      toc,
      anchors,
      links,
      tocIds,
      scrollOffset: SCROLL_OFFSET_RATIO,
      collapseInactive,
      activeId: "",
      jumpTargetId: "",
    };
    let jumpEndTimer;

    function endJump() {
      clearTimeout(jumpEndTimer);
      config.jumpTargetId = "";
    }

    // We're going to keep a clicked heading marked during the scroll unless the user scrolls or clicks a different heading
    function onScroll() {
      if (config.jumpTargetId) {
        clearTimeout(jumpEndTimer);
        jumpEndTimer = setTimeout(endJump, SCROLL_SETTLE_DELAY);
      }
      updateTOC(config);
    }

    links.forEach((link) => {
      link.addEventListener("click", (event) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }
        // Avoid highlighting intermediate headings if we're currently scrolling to a specific one
        config.jumpTargetId = safeDecode(link.getAttribute("href").slice(1));
        onScroll();
      });
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", () => {
      if (config.jumpTargetId && config.jumpTargetId !== safeDecode(window.location.hash.slice(1))) endJump();
      updateTOC(config);
    });
    window.addEventListener("wheel", endJump, { passive: true });
    window.addEventListener("pointerdown", endJump, { passive: true });
    window.addEventListener("keydown", (event) => {
      if (!event.defaultPrevented && SCROLL_KEYS.has(event.key)) endJump();
    });

    updateTOC(config);
  }

  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", initTOC) : initTOC();
})();
