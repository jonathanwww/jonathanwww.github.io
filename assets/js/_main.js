/* ==========================================================================
   Various functions that we want to use within the template
   ========================================================================== */

/*jslint es6 */
'use strict';

// Constants for CDNs
const PLOTLY_URL = "https://cdn.jsdelivr.net/npm/plotly.js@3.6.0/dist/plotly.min.js";
const MERMAID_URL = "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs";

// Detect OS/browser preference
const browserPref = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

// Determine the computed theme, which can be "dark" or "light".
function determineComputedTheme() {
  let themeSetting = localStorage.getItem("theme");
  themeSetting = (themeSetting != "dark" && themeSetting != "light" && themeSetting != "system") ? "system" : themeSetting;

  if (themeSetting != "system") {
    return themeSetting;
  }
  return browserPref ? "dark" : "light";
}

// Set the theme on page load or when explicitly called.
function setTheme(theme) {
  const use_theme = theme || determineComputedTheme();

  if (use_theme === "dark") {
    $("html").attr("data-theme", "dark");
    $("#theme-icon").removeClass("fa-sun").addClass("fa-moon");
  } else if (use_theme === "light") {
    $("html").removeAttr("data-theme");
    $("#theme-icon").removeClass("fa-moon").addClass("fa-sun");
  }
}

// Toggle the theme manually
function toggleTheme() {
  const current_theme = $("html").attr("data-theme");
  const new_theme = current_theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", new_theme);
  setTheme(new_theme);
  redrawPlotly();
}

// Defer the loading of Mermaid to only if there is a field on the page to be rendered
let mermaidElements = document.querySelectorAll("pre>code.language-mermaid");
if (mermaidElements.length > 0) {
  document.addEventListener("readystatechange", function () {
    const moduleScript = document.createElement('script');
    moduleScript.type = 'module';
    moduleScript.textContent = `
      import mermaid from '${MERMAID_URL}';
      mermaid.initialize({startOnLoad:true, theme:'default'});
      await mermaid.run({querySelector:'code.language-mermaid'});
    `;
    document.body.appendChild(moduleScript);
  });
}

/* ==========================================================================
   Plotly integration script
   ========================================================================== */

let plotlyElements = document.querySelectorAll("pre>code.language-plotly");
if (plotlyElements.length > 0) {
  document.addEventListener("readystatechange", function () {
    if (document.readyState !== "complete") {
      return;
    }

    const script = document.createElement('script');
    script.src = PLOTLY_URL;
    script.async = true;

    script.onload = function () {
      plotlyElements.forEach(function (elem) {
        let jsonData = JSON.parse(elem.textContent);
        elem.parentElement.classList.add("hidden");

        let chartElement = document.createElement("div");
        elem.parentElement.after(chartElement);

        const theme = (determineComputedTheme() === "dark") ? plotlyDarkLayout : plotlyLightLayout;
        if (jsonData.layout) {
          jsonData.layout.template = (jsonData.layout.template) ? { ...theme, ...jsonData.layout.template } : theme;
        } else {
          jsonData.layout = { template: theme };
        }
        Plotly.react(chartElement, jsonData.data, jsonData.layout);
      });
    };

    document.head.appendChild(script);
  });
}

function redrawPlotly() {
  plotlyElements.forEach(function (elem) {
    let jsonData = JSON.parse(elem.textContent);
    let chartElement = $(elem).parent().next().get(0);
    const theme = (determineComputedTheme() === "dark") ? plotlyDarkLayout : plotlyLightLayout;
    if (jsonData.layout) {
      jsonData.layout.template = (jsonData.layout.template) ? { ...theme, ...jsonData.layout.template } : theme;
    } else {
      jsonData.layout = { template: theme };
    }
    Plotly.react(chartElement, jsonData.data, jsonData.layout);
  });
}

/* ==========================================================================
   Helper for heading permalinks
   ========================================================================== */

function setupHeadingPermalinks(root) {
  const scope = root || document;
  scope.querySelectorAll(":is(.page__content, .archive) :is(h1, h2, h3, h4, h5, h6)[id]").forEach(function (heading) {
    const link = heading.firstElementChild;
    if (link && link.matches("a[href^='#']:empty") && link.getAttribute("href") === "#" + heading.id) {
      link.classList.add("heading-permalink");
      link.setAttribute("aria-label", "Permalink");
      heading.appendChild(link);
    }
  });
}

/* ==========================================================================
   Smooth PJAX navigation with simultaneous page-to-page slide
   ========================================================================== */

(function () {
  if (!window.fetch || !window.history || !window.history.pushState || !window.DOMParser) {
    return;
  }

  const pageCache = new Map();
  let navSeq = 0;
  let activePath = normalizePath(window.location.pathname);
  let activeTimer = null;

  function normalizePath(path) {
    let p = path || "/";
    p = p.replace(/\/index\.html$/i, "/");
    if (!p.startsWith("/")) {
      p = "/" + p;
    }
    if (p.length > 1 && !p.endsWith("/") && !/\.[a-z0-9]+$/i.test(p)) {
      p = p + "/";
    }
    return p;
  }

  function getRouteIndex(pathname) {
    const p = normalizePath(pathname);
    if (p === "/") return 0;
    if (p.startsWith("/publications/") || p.startsWith("/publication/")) return 1;
    if (p.startsWith("/projects/")) return 2;
    if (p.startsWith("/cv/")) return 3;
    return -1;
  }

  function getSlideDirection(fromPath, toPath) {
    const fromP = normalizePath(fromPath);
    const toP = normalizePath(toPath);
    const fromIdx = getRouteIndex(fromP);
    const toIdx = getRouteIndex(toP);

    if (fromIdx >= 0 && toIdx >= 0) {
      if (toIdx > fromIdx) return "right";
      if (toIdx < fromIdx) return "left";
      if (fromIdx === 1) {
        if (fromP === "/publications/" && toP.startsWith("/publication/")) return "right";
        if (fromP.startsWith("/publication/") && toP === "/publications/") return "left";
      }
      if (fromIdx === 2) {
        if (fromP === "/projects/" && toP.startsWith("/projects/")) return "right";
        if (fromP.startsWith("/projects/") && toP === "/projects/") return "left";
      }
    }
    return "right";
  }

  function getStageEl(doc) {
    return doc.querySelector("#main > .page-stage");
  }

  function getPanelEl(stage) {
    if (!stage) return null;
    for (let i = 0; i < stage.children.length; i++) {
      const el = stage.children[i];
      if ((el.classList.contains("page") || el.classList.contains("archive")) && !el.classList.contains("is-sliding-out")) {
        return el;
      }
    }
    return null;
  }

  function fetchPage(url) {
    const key = normalizePath(new URL(url, window.location.origin).pathname);
    if (pageCache.has(key)) {
      return Promise.resolve(pageCache.get(key));
    }
    return fetch(url, { credentials: "same-origin" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.text();
      })
      .then(function (html) {
        const parsed = new DOMParser().parseFromString(html, "text/html");
        const stage = getStageEl(parsed);
        const panel = getPanelEl(stage);
        if (!panel) throw new Error("No main content panel");
        const data = {
          title: parsed.title,
          html: panel.outerHTML
        };
        pageCache.set(key, data);
        return data;
      });
  }

  function updateSelectedNav(pathname) {
    const p = normalizePath(pathname);
    document.querySelectorAll("#site-nav .masthead__menu-item").forEach(function (item) {
      const link = item.querySelector("a[href]");
      if (!link) return;
      const href = normalizePath(new URL(link.href, window.location.origin).pathname);
      const isSelected = (href === "/") ? (p === "/") : (p === href);
      item.classList.toggle("selected", isSelected);
    });
    $("#site-nav .hidden-links").addClass("hidden");
    $("#site-nav > .greedy-nav__toggle").removeClass("close");
  }

  function cleanupStage(stage) {
    if (activeTimer) {
      clearTimeout(activeTimer);
      activeTimer = null;
    }
    if (!stage) return;
    Array.prototype.slice.call(stage.children).forEach(function (el) {
      if (el.classList.contains("is-sliding-out")) {
        el.remove();
      }
    });
    const current = getPanelEl(stage);
    if (current) {
      current.style.transition = "";
      current.style.transform = "";
      current.style.willChange = "";
    }
    stage.style.minHeight = "";
  }

  function swapContent(targetUrl, pushHistory) {
    const currentPath = activePath;
    const urlObj = new URL(targetUrl, window.location.origin);
    const targetPath = normalizePath(urlObj.pathname);

    if (currentPath === targetPath && !urlObj.hash) {
      return;
    }

    const seq = ++navSeq;
    const direction = getSlideDirection(currentPath, targetPath);
    const stage = getStageEl(document);

    if (!stage) {
      window.location.href = targetUrl;
      return;
    }

    activePath = targetPath;
    updateSelectedNav(targetPath);

    fetchPage(urlObj.href)
      .then(function (data) {
        if (seq !== navSeq) return;

        cleanupStage(stage);
        const outgoing = getPanelEl(stage);

        const temp = document.createElement("div");
        temp.innerHTML = data.html;
        const incoming = temp.firstElementChild;
        if (!incoming || !outgoing) {
          window.location.href = targetUrl;
          return;
        }

        const oldHeight = outgoing.offsetHeight;

        // Position outgoing absolutely while incoming enters from the adjacent side
        outgoing.classList.add("is-sliding-out");
        outgoing.style.position = "absolute";
        outgoing.style.top = "0";
        outgoing.style.left = "0";
        outgoing.style.width = "100%";
        outgoing.style.pointerEvents = "none";
        outgoing.style.willChange = "transform";
        outgoing.style.transform = "translateX(0)";

        const enterFrom = (direction === "right") ? "100%" : "-100%";
        const exitTo = (direction === "right") ? "-100%" : "100%";

        incoming.style.position = "relative";
        incoming.style.width = "100%";
        incoming.style.willChange = "transform";
        incoming.style.transform = "translateX(" + enterFrom + ")";

        stage.appendChild(incoming);

        const newHeight = incoming.offsetHeight;
        stage.style.minHeight = Math.max(oldHeight, newHeight) + "px";

        // Force layout reflow so both panels start from their initial offsets
        void incoming.offsetWidth;

        const slideTransition = "transform 0.32s cubic-bezier(0.22, 1, 0.36, 1)";
        outgoing.style.transition = slideTransition;
        incoming.style.transition = slideTransition;

        outgoing.style.transform = "translateX(" + exitTo + ")";
        incoming.style.transform = "translateX(0)";

        document.title = data.title;
        if (pushHistory) {
          window.history.pushState({ url: urlObj.href }, data.title, urlObj.href);
        }

        setupHeadingPermalinks(incoming);
        if (window.MathJax && window.MathJax.typesetPromise) {
          window.MathJax.typesetPromise([incoming]);
        }

        if (urlObj.hash) {
          const anchor = document.getElementById(urlObj.hash.slice(1));
          if (anchor) {
            anchor.scrollIntoView();
          }
        } else if (window.scrollY > 0) {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }

        activeTimer = setTimeout(function () {
          cleanupStage(stage);
        }, 340);
      })
      .catch(function () {
        if (seq === navSeq) {
          window.location.href = targetUrl;
        }
      });
  }

  function isEligibleLink(link, event) {
    if (!link || !link.href) return false;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return false;
    if (link.target && link.target !== "_self") return false;
    if (link.hasAttribute("download")) return false;

    const url = new URL(link.href, window.location.origin);
    if (url.origin !== window.location.origin) return false;
    if (url.pathname === window.location.pathname && url.hash) return false;
    if (/\.(pdf|zip|bib|png|jpg|jpeg|svg|xml|json)$/i.test(url.pathname)) return false;

    return true;
  }

  document.addEventListener("click", function (event) {
    const link = event.target.closest("a[href]");
    if (!isEligibleLink(link, event)) return;
    event.preventDefault();
    swapContent(link.href, true);
  });

  window.addEventListener("popstate", function () {
    swapContent(window.location.href, false);
  });

  $(document).ready(function () {
    const stage = getStageEl(document);
    const panel = getPanelEl(stage);
    if (panel) {
      pageCache.set(normalizePath(window.location.pathname), {
        title: document.title,
        html: panel.outerHTML
      });
    }

    // Prefetch top-menu pages so slides start immediately on click
    setTimeout(function () {
      document.querySelectorAll("#site-nav a[href]").forEach(function (link) {
        try {
          const u = new URL(link.href, window.location.origin);
          if (u.origin === window.location.origin) {
            fetchPage(u.href).catch(function () {});
          }
        } catch (e) {}
      });
    }, 200);
  });
})();

/* ==========================================================================
   Actions that should occur when the page has been fully loaded
   ========================================================================== */

$(document).ready(function () {
  setupHeadingPermalinks(document);

  const scssLarge = 925;

  // If the user hasn't chosen a theme, follow the OS preference
  setTheme();
  window.matchMedia('(prefers-color-scheme: dark)')
    .addEventListener("change", function (e) {
      if (!localStorage.getItem("theme")) {
        setTheme(e.matches ? "dark" : "light");
      }
    });

  // Enable the theme toggle
  $('#theme-toggle').on('click', toggleTheme);

  // Copy BibTeX button (delegated so it works after PJAX page slides)
  document.addEventListener('click', function (event) {
    const btn = event.target.closest('[data-copy-bibtex]');
    if (!btn) return;
    const bibtex = btn.getAttribute('data-copy-bibtex');
    if (!bibtex) return;

    function showCopied() {
      const label = btn.querySelector('span');
      const icon = btn.querySelector('i');
      if (label) label.textContent = 'Copied!';
      if (icon) {
        icon.classList.remove('fa-quote-right');
        icon.classList.add('fa-check');
      }
      setTimeout(function () {
        if (label) label.textContent = 'Copy BibTeX';
        if (icon) {
          icon.classList.remove('fa-check');
          icon.classList.add('fa-quote-right');
        }
      }, 1800);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(bibtex).then(showCopied).catch(function () {});
    } else {
      const ta = document.createElement('textarea');
      ta.value = bibtex;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showCopied();
      } catch (e) {}
      document.body.removeChild(ta);
    }
  });

  // Follow menu drop down (mobile sidebar)
  $(".author__urls-wrapper button").on("click", function () {
    $(".author__urls").fadeToggle("fast", function () {});
    $(".author__urls-wrapper button").toggleClass("open");
  });

  // Restore the follow menu if toggled on a window resize
  jQuery(window).on('resize', function () {
    if ($('.author__urls.social-icons').css('display') == 'none' && $(window).width() >= scssLarge) {
      $(".author__urls").css('display', 'block');
    }
  });
});
