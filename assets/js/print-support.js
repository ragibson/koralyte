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
    closedDetails.forEach((details) => {
      details.open = false;
    });
    closedDetails = [];
  });
})();
