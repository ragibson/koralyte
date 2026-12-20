(function () {
  "use strict";

  // These button words come from head.html, which come from i18n
  const scriptBundle = document.getElementById("script-bundle");
  const copyText = scriptBundle?.getAttribute("data-copy") || "Copy";
  const copiedText = scriptBundle?.getAttribute("data-copied") || "Copied";

  function createCopyButton(highlightWrapper) {
    const button = document.createElement("button");
    button.className = "copy-button";
    button.type = "button";
    button.textContent = copyText;
    button.addEventListener("click", () => copyCodeToClipboard(button, highlightWrapper));
    // We need the button first so chroma-layout.css can leave room for it
    highlightWrapper.insertBefore(button, highlightWrapper.firstChild);
  }

  // Fallback method for copying when the Clipboard API is not available or blocked by the browser
  function copyWithTextarea(codeToCopy, highlightWrapper) {
    const previousFocus = document.activeElement;
    const textArea = document.createElement("textarea");
    textArea.readOnly = true;
    textArea.className = "copy-textarea";
    textArea.value = codeToCopy;
    highlightWrapper.insertBefore(textArea, highlightWrapper.firstChild);

    try {
      textArea.focus({ preventScroll: true });
      // Literally select the text and try to execute copy. Note that execCommand is deprecated.
      textArea.select();
      return document.execCommand("copy");
    } catch (_) {
      return false;
    } finally {
      textArea.remove();
      previousFocus?.focus({ preventScroll: true });
    }
  }

  async function copyCodeToClipboard(button, highlightWrapper) {
    const codeToCopy = getCodeText(highlightWrapper);

    try {
      await navigator.clipboard.writeText(codeToCopy);
    } catch (_) {
      if (!copyWithTextarea(codeToCopy, highlightWrapper)) return;
    }

    button.textContent = copiedText;
    setTimeout(() => {
      button.textContent = copyText;
    }, 2000);
  }

  // Have to copy ONLY the code, excluding line numbers or titles (if they exist), so there are a few cases to handle here
  function getCodeText(highlightWrapper) {
    const highlightDiv = highlightWrapper.querySelector(".highlight");
    if (!highlightDiv) return "";

    const codeBlock = highlightDiv.querySelector("code");
    if (!codeBlock) return "";

    const inlineLines = codeBlock.querySelectorAll(".cl"); // line numbers inside the code
    const tableCodeCell = highlightDiv.querySelector(".lntable .lntd:last-child code"); // line numbers in a column on the side

    if (inlineLines.length > 0) {
      // Remove newlines to avoid extra blank lines in the copy
      const cleanedLines = Array.from(inlineLines).map((line) => line.textContent.replace(/\n$/, ""));
      return cleanedLines.join("\n");
    }

    if (tableCodeCell) {
      return tableCodeCell.textContent.trim();
    }

    return codeBlock.textContent.trim();
  }

  function init() {
    document.querySelectorAll(".highlight-wrapper").forEach((highlightWrapper) => createCopyButton(highlightWrapper));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
