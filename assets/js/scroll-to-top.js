(function () {
  function scrollToTop() {
    const scrollToTopButton = document.getElementById("scroll-to-top");
    if (window.scrollY > window.innerHeight * 0.5) {
      scrollToTopButton.classList.remove("translate-y-4", "opacity-0");
      scrollToTopButton.classList.add("translate-y-0", "opacity-100");
    } else {
      scrollToTopButton.classList.remove("translate-y-0", "opacity-100");
      scrollToTopButton.classList.add("translate-y-4", "opacity-0");
    }
  }

  window.addEventListener("scroll", scrollToTop, { passive: true });
  window.addEventListener("load", scrollToTop);
})();
