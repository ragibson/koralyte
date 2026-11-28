import Fuse from "../lib/fuse/fuse.min.cjs";

(function () {
  var fuse;
  var hideButton = document.getElementById("close-search-button");
  var wrapper = document.getElementById("search-wrapper");
  var modal = document.getElementById("search-modal");
  var input = document.getElementById("search-query");
  var output = document.getElementById("search-results");
  var first = output.firstChild;
  var last = output.lastChild;
  var searchVisible = false;
  var indexed = false;
  var hasResults = false;
  var previouslyFocused = null;

  // Listen for events
  document.querySelectorAll("[data-search-toggle]").forEach((button) => {
    button.addEventListener("click", displaySearch);
  });
  hideButton.addEventListener("click", hideSearch);
  wrapper.addEventListener("click", hideSearch);
  modal.addEventListener("click", function (event) {
    event.stopPropagation();
    event.stopImmediatePropagation();
    return false;
  });
  document.addEventListener("keydown", function (event) {
    // Forward slash to open search wrapper
    if (event.key == "/") {
      const active = document.activeElement;
      const tag = active.tagName;
      const isInputField = tag === "INPUT" || tag === "TEXTAREA" || active.isContentEditable;

      if (!searchVisible && !isInputField) {
        event.preventDefault();
        displaySearch();
      }
    }

    // Esc to close search wrapper
    if (event.key == "Escape") {
      hideSearch();
    }

    // Keep keyboard focus inside the open modal.
    if (event.key == "Tab" && searchVisible) {
      var focusable = modal.querySelectorAll('a[href], button, input, [tabindex="0"]');
      if (focusable.length > 0) {
        var firstFocusable = focusable[0];
        var lastFocusable = focusable[focusable.length - 1];
        if (!modal.contains(document.activeElement)) {
          event.preventDefault();
          firstFocusable.focus();
        } else if (event.shiftKey && document.activeElement == firstFocusable) {
          event.preventDefault();
          lastFocusable.focus();
        } else if (!event.shiftKey && document.activeElement == lastFocusable) {
          event.preventDefault();
          firstFocusable.focus();
        }
      }
    }

    // Down arrow to move down results list
    if (event.key == "ArrowDown") {
      if (searchVisible && hasResults) {
        event.preventDefault();
        if (document.activeElement == input) {
          first.focus();
        } else if (document.activeElement == last) {
          last.focus();
        } else {
          document.activeElement.parentElement.nextSibling.firstElementChild.focus();
        }
      }
    }

    // Up arrow to move up results list
    if (event.key == "ArrowUp") {
      if (searchVisible && hasResults) {
        event.preventDefault();
        if (document.activeElement == input) {
          input.focus();
        } else if (document.activeElement == first) {
          input.focus();
        } else {
          document.activeElement.parentElement.previousSibling.firstElementChild.focus();
        }
      }
    }

    // Enter to get to results
    if (event.key == "Enter") {
      if (searchVisible && hasResults) {
        event.preventDefault();
        if (document.activeElement == input) {
          first.focus();
        } else {
          document.activeElement.click();
        }
      }
    }
  });

  // Update search on each keypress
  input.onkeyup = function (event) {
    executeQuery(this.value);
  };

  function displaySearch() {
    if (!indexed) {
      buildIndex();
    }
    if (!searchVisible) {
      previouslyFocused = document.activeElement;
      document.body.style.overflow = "hidden";
      wrapper.style.visibility = "visible";
      input.focus();
      searchVisible = true;
    }
  }

  function hideSearch() {
    if (searchVisible) {
      document.body.style.overflow = "visible";
      wrapper.style.visibility = "hidden";
      input.value = "";
      output.innerHTML = "";
      if (previouslyFocused && typeof previouslyFocused.focus === "function" && document.contains(previouslyFocused)) {
        previouslyFocused.focus();
      } else if (document.activeElement) {
        document.activeElement.blur();
      }
      previouslyFocused = null;
      searchVisible = false;
    }
  }

  function fetchJSON(path, callback) {
    var httpRequest = new XMLHttpRequest();
    httpRequest.onreadystatechange = function () {
      if (httpRequest.readyState === 4) {
        if (httpRequest.status === 200) {
          var data = JSON.parse(httpRequest.responseText);
          if (callback) callback(data);
        }
      }
    };
    httpRequest.open("GET", path);
    httpRequest.send();
  }

  function buildIndex() {
    var baseURL = wrapper.getAttribute("data-url");
    baseURL = baseURL.replace(/\/?$/, "/");
    fetchJSON(baseURL + "index.json", function (data) {
      var options = {
        shouldSort: true,
        ignoreLocation: true,
        threshold: 0.0,
        includeMatches: true,
        keys: [
          { name: "title", weight: 0.8 },
          { name: "section", weight: 0.2 },
          { name: "summary", weight: 0.6 },
          { name: "content", weight: 0.4 },
        ],
      };
      fuse = new Fuse(data, options);
      indexed = true;
    });
  }

  function escapeHTML(value) {
    return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function executeQuery(term) {
    if (!indexed) {
      buildIndex();
    }
    if (!fuse) {
      return;
    }
    let results = fuse.search(term);
    let resultsHTML = "";

    if (results.length > 0) {
      results.forEach(function ({ item }) {
        var externalUrl = item.externalUrl ? escapeHTML(item.externalUrl) : "";
        var title = externalUrl
          ? escapeHTML(item.title) +
            '<span class="text-xs ml-2 align-center cursor-default text-neutral-400 dark:text-neutral-500">' +
            externalUrl +
            "</span>"
          : escapeHTML(item.title);
        var linkconfig = externalUrl
          ? 'target="_blank" rel="noopener" href="' + externalUrl + '"'
          : 'href="' + escapeHTML(item.permalink) + '"';
        resultsHTML =
          resultsHTML +
          `<li class="mb-2">
          <a class="flex items-center px-3 py-2 rounded-md appearance-none bg-neutral-100 dark:bg-neutral-700 focus:bg-primary-100 hover:bg-primary-100 dark:hover:bg-primary-900 dark:focus:bg-primary-900 focus:outline-dotted focus:outline-transparent focus:outline-2" 
          ${linkconfig} tabindex="0">
            <div class="grow">
              <div class="-mb-1 text-lg font-bold">
                ${title}
              </div>
              <div class="text-sm text-neutral-500 dark:text-neutral-400">${escapeHTML(item.section)}<span class="px-2 text-primary-500">&middot;</span>${escapeHTML(item.date || "")}</div>
              <div class="text-sm italic">${escapeHTML(item.summary || "")}</div>
            </div>
            <div class="ml-2 text-neutral-500">&rarr;</div>
          </a>
        </li>`;
      });
      hasResults = true;
    } else {
      resultsHTML = "";
      hasResults = false;
    }

    output.innerHTML = resultsHTML;
    if (results.length > 0 && output.firstChild) {
      first = output.firstChild.firstElementChild;
      last = output.lastChild.firstElementChild;
    }
  }
})();
