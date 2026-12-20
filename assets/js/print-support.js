(function () {
  "use strict";
  let closedDetails = [];
  window.addEventListener("beforeprint", () => {
    const allDetails = document.querySelectorAll("details:not([open])");
    allDetails.forEach((details) => {
      details.open = true;
      closedDetails.push(details);
    });
  });
  window.addEventListener("afterprint", () => {
    // We're only closing the <details> blocks that we opened above
    closedDetails.forEach((details) => {
      details.open = false;
    });
    closedDetails = [];
  });
})();
