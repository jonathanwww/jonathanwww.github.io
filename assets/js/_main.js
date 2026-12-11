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
   Smooth PJAX navigation with directional menu slide
   ========================================================================== */

(function () {
  if (!window.fetch || !window.history || !window.history.pushState || !window.DOMParser) {
    return;
  }

  const pageCache = new Map();
  let navSeq = 0;
  let activePath = normalizePath(window.location.pathname);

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
    if (p.startsWith("/year-archive/") || p.startsWith("/posts/") || /^\/\d{4}\//.test(p)) return 2;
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
    }
    return "fade";
  }

  function getMainContentEl(doc) {
    return doc.querySelector("#main > .page, #main > .archive");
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
        const contentEl = getMainContentEl(parsed);
        if (!contentEl) throw new Error("No main content container");
        const data = {
          title: parsed.title,
          html: contentEl.outerHTML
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
    // Close mobile dropdown if open
    $("#site-nav .hidden-links").addClass("hidden");
    $("#site-nav > .greedy-nav__toggle").removeClass("close");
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
    const currentEl = getMainContentEl(document);

    if (!currentEl) {
      window.location.href = targetUrl;
      return;
    }

    activePath = targetPath;
    updateSelectedNav(targetPath);

    const outClass = direction === "right" ? "slide-out-left" : (direction === "left" ? "slide-out-right" : "");
    const inClass = direction === "right" ? "slide-in-right" : (direction === "left" ? "slide-in-left" : "fade-in-subtle");

    const fetchPromise = fetchPage(urlObj.href);
    const exitDelay = outClass ? new Promise(function (resolve) {
      currentEl.classList.remove("slide-in-right", "slide-in-left", "fade-in-subtle");
      currentEl.classList.add(outClass);
      setTimeout(resolve, 130);
    }) : Promise.resolve();

    Promise.all([fetchPromise, exitDelay])
      .then(function (results) {
        if (seq !== navSeq) return;
        const data = results[0];
        const temp = document.createElement("div");
        temp.innerHTML = data.html;
        const nextEl = temp.firstElementChild;
        if (!nextEl) {
          window.location.href = targetUrl;
          return;
        }

        nextEl.classList.add(inClass);
        const liveCurrent = getMainContentEl(document);
        if (liveCurrent && liveCurrent.parentNode) {
          liveCurrent.parentNode.replaceChild(nextEl, liveCurrent);
        }

        document.title = data.title;
        if (pushHistory) {
          window.history.pushState({ url: urlObj.href }, data.title, urlObj.href);
        }

        setupHeadingPermalinks(nextEl);
        if (window.MathJax && window.MathJax.typesetPromise) {
          window.MathJax.typesetPromise([nextEl]);
        }

        if (urlObj.hash) {
          const anchor = document.getElementById(urlObj.hash.slice(1));
          if (anchor) {
            anchor.scrollIntoView();
          }
        } else if (window.scrollY > 0) {
          window.scrollTo({ top: 0, behavior: "instant" });
        }

        setTimeout(function () {
          nextEl.classList.remove(inClass);
        }, 260);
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
    // Seed cache with current page
    const currentEl = getMainContentEl(document);
    if (currentEl) {
      pageCache.set(normalizePath(window.location.pathname), {
        title: document.title,
        html: currentEl.outerHTML
      });
    }

    // Warm top-menu routes so tab transitions are instant
    setTimeout(function () {
      document.querySelectorAll("#site-nav a[href]").forEach(function (link) {
        try {
          const u = new URL(link.href, window.location.origin);
          if (u.origin === window.location.origin) {
            fetchPage(u.href).catch(function () {});
          }
        } catch (e) {}
      });
    }, 250);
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
