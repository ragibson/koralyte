(function () {
  "use strict";

  const links = document.querySelectorAll(".email-link");
  links.forEach((link) => {
    const encoded = link.getAttribute("data-email");
    if (!encoded) return;
    const email = atob(encoded);
    const subject = link.getAttribute("data-subject");
    let mailto = email.startsWith("mailto:") ? email : "mailto:" + email;

    if (subject) {
      mailto += (mailto.includes("?") ? "&" : "?") + "subject=" + encodeURIComponent(subject);
    }
    link.href = mailto;
  });
})();
