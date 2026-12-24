import Fuse from "../lib/fuse/fuse.min.cjs";

(function () {
  let fuse;
  const hideButton = document.getElementById("close-search-button");
  const dialog = document.getElementById("search-wrapper");
  const input = document.getElementById("search-query");
  const output = document.getElementById("search-results");

  let first;
  let last;
  let indexing = false;
  let hasResults = false;

  // Listen for events
  document.querySelectorAll("[data-search-toggle]").forEach((button) => {
    button.addEventListener("click", displaySearch);
  });
  hideButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  document.addEventListener("keydown", function (event) {
    // Forward slash to open search
    if (event.key === "/") {
      const active = document.activeElement;
      const tag = active.tagName;
      const isInputField = tag === "INPUT" || tag === "TEXTAREA" || active.isContentEditable;

      if (!dialog.open && !isInputField) {
        event.preventDefault();
        displaySearch();
      }
    }

    // Down arrow to move down results list
    // Note there are special cases before we've selected any results and when the result has no next element
    if (event.key === "ArrowDown") {
      if (dialog.open && hasResults) {
        event.preventDefault();
        if (document.activeElement === input) {
          first.focus();
        } else if (document.activeElement === last) {
          last.focus();
        } else if (output.contains(document.activeElement)) {
          document.activeElement.parentElement.nextElementSibling.firstElementChild.focus();
        }
      }
    }

    // Up arrow to move up results list, similar special cases as the down arrow block
    if (event.key === "ArrowUp") {
      if (dialog.open && hasResults) {
        event.preventDefault();
        if (document.activeElement === first) {
          input.focus();
        } else if (output.contains(document.activeElement)) {
          document.activeElement.parentElement.previousElementSibling.firstElementChild.focus();
        }
      }
    }

    // Enter to get to results
    if (event.key === "Enter") {
      if (dialog.open && hasResults) {
        event.preventDefault();
        if (document.activeElement === input) {
          first.focus();
        } else {
          document.activeElement.click();
        }
      }
    }
  });

  input.addEventListener("input", () => executeQuery(input.value));

  function displaySearch() {
    buildIndex();
    if (dialog.open) return;

    input.value = "";
    output.innerHTML = "";
    hasResults = false;
    dialog.showModal();
  }

  async function buildIndex() {
    if (fuse || indexing) return;

    indexing = true;
    try {
      const baseURL = dialog.getAttribute("data-url").replace(/\/?$/, "/");
      const response = await fetch(baseURL + "index.json");
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const data = await response.json();
      const options = {
        shouldSort: true,
        ignoreLocation: true,
        threshold: 0.0,
        keys: [
          { name: "title", weight: 0.8 },
          { name: "section", weight: 0.2 },
          { name: "summary", weight: 0.6 },
          { name: "content", weight: 0.4 },
        ],
      };
      fuse = new Fuse(data, options);
    } catch (error) {
      console.error("Failed to load the search index:", error);
      return;
    } finally {
      indexing = false;
    }

    if (dialog.open && input.value) executeQuery(input.value);
  }

  // Make sure the post titles, summaries, and so on do not get interpreted as HTML when the search results get displayed
  function escapeHTML(value) {
    return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function executeQuery(term) {
    if (!fuse) {
      // Search index is still building while the query is being typed, so we need to repeat it
      buildIndex();
      return;
    }
    // Treat blank searches as no results. Fuse actually returns everything otherwise.
    const results = term.trim() === "" ? [] : fuse.search(term);
    let resultsHTML = "";

    if (results.length > 0) {
      results.forEach(function ({ item }) {
        const externalUrl = item.externalUrl ? escapeHTML(item.externalUrl) : "";
        const meta = [item.section, item.date, item.dateUpdated]
          .filter(Boolean)
          .map(escapeHTML)
          .join('<span class="px-2 text-blue-500">&middot;</span>');
        const title = externalUrl
          ? escapeHTML(item.title) +
            '<span class="text-xs ml-2 align-middle cursor-default text-slate-400 dark:text-slate-500">' +
            externalUrl +
            "</span>"
          : escapeHTML(item.title);
        const linkconfig = externalUrl
          ? 'target="_blank" rel="noopener noreferrer" aria-describedby="search-new-tab-note" href="' +
            externalUrl +
            '"'
          : 'href="' + escapeHTML(item.permalink) + '"';
        resultsHTML =
          resultsHTML +
          `<li class="mb-2">
          <a class="flex items-center px-3 py-2 rounded-md appearance-none bg-slate-100 dark:bg-slate-700 focus:bg-blue-100 hover:bg-blue-100 dark:hover:bg-blue-900 dark:focus:bg-blue-900 focus:outline-dotted focus:outline-transparent focus:outline-2" 
          ${linkconfig}>
            <div class="grow">
              <div class="-mb-1 font-bold">
                ${title}
              </div>
              <div class="text-sm text-slate-500 dark:text-slate-400">${meta}</div>
              <div class="text-sm italic">${escapeHTML(item.summary || "")}</div>
            </div>
            <div class="ml-2 text-slate-500">&rarr;</div>
          </a>
        </li>`;
      });
      hasResults = true;
    } else {
      resultsHTML = "";
      hasResults = false;
    }

    output.innerHTML = resultsHTML;
    if (hasResults) {
      first = output.firstElementChild.firstElementChild;
      last = output.lastElementChild.firstElementChild;
    }
  }
})();
