(function () {
  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function initCounters() {
    var counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;
    if (prefersReducedMotion()) return;

    var played = false;
    function play() {
      if (played) return;
      played = true;
      var duration = 1150;
      var start = null;

      function tick(now) {
        if (start === null) start = now;
        var elapsed = now - start;
        for (var i = 0; i < counters.length; i++) {
          var el = counters[i];
          var target = parseInt(el.getAttribute("data-count"), 10);
          var suffix = el.getAttribute("data-suffix") || "";
          var delay = i * 90;
          var progress = Math.min(Math.max((elapsed - delay) / duration, 0), 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(target * eased) + suffix;
        }
        if (elapsed < duration + counters.length * 90) {
          requestAnimationFrame(tick);
        } else {
          for (var j = 0; j < counters.length; j++) {
            var c = counters[j];
            c.textContent = c.getAttribute("data-count") + (c.getAttribute("data-suffix") || "");
          }
        }
      }

      requestAnimationFrame(tick);
    }

    var host = document.querySelector(".home-signal") || counters[0];
    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            play();
            observer.disconnect();
            break;
          }
        }
      }, { threshold: 0.35 });
      observer.observe(host);
    } else {
      play();
    }
  }

  function initReveals() {
    var els = document.querySelectorAll("[data-reveal]");
    if (!els.length) return;
    if (!("IntersectionObserver" in window) || prefersReducedMotion()) return;

    var groups = document.querySelectorAll("[data-reveal-group]");
    for (var g = 0; g < groups.length; g++) {
      var children = groups[g].children;
      var index = 0;
      for (var c = 0; c < children.length; c++) {
        if (children[c].hasAttribute && children[c].hasAttribute("data-reveal")) {
          children[c].style.setProperty("--reveal-delay", Math.min(index, 7) * 70 + "ms");
          index++;
        }
      }
    }

    document.documentElement.classList.add("js-reveal");
    var observer = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add("is-visible");
          observer.unobserve(entries[i].target);
        }
      }
    }, { threshold: 0.04, rootMargin: "0px 0px -5% 0px" });
    for (var e = 0; e < els.length; e++) observer.observe(els[e]);
  }

  function initSectionAnimations() {
    var career = document.querySelector(".cv-grid");
    var about = document.querySelector(".about-band");
    if (!career && !about) return;

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      if (career) career.classList.add("is-live");
      if (about) about.classList.add("is-live");
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (!entries[i].isIntersecting) continue;
        entries[i].target.classList.add("is-live");
        observer.unobserve(entries[i].target);
      }
    }, { threshold: 0.25 });
    if (career) observer.observe(career);
    if (about) observer.observe(about);
  }

  function initReadingProgress() {
    var header = document.querySelector(".md-header");
    var article = document.querySelector(".article-sheet");
    if (!header || !article) return;

    var bar = document.createElement("div");
    bar.className = "reading-progress";
    bar.setAttribute("aria-hidden", "true");
    var fill = document.createElement("span");
    bar.appendChild(fill);
    header.appendChild(bar);

    var ticking = false;
    function update() {
      ticking = false;
      var headerH = header.offsetHeight;
      var rect = article.getBoundingClientRect();
      var docTop = rect.top + window.scrollY;
      var start = docTop - headerH;
      var end = docTop + article.offsetHeight - (window.innerHeight - headerH);
      var progress = (window.scrollY - start) / Math.max(1, end - start);
      progress = Math.max(0, Math.min(1, progress));
      fill.style.transform = "scaleX(" + progress + ")";
    }
    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  function buildToc() {
    var article = document.querySelector(".blog-article__content");
    var aside = document.querySelector(".blog-toc");
    var nav = document.getElementById("blog-toc-nav");
    if (!article || !aside || !nav) return;

    var headings = article.querySelectorAll("h2, h3");
    if (!headings.length) return;

    var root = document.createElement("ul");
    var currentSub = null;
    var byId = {};

    headings.forEach(function (heading) {
      if (!heading.id) return;
      var link = document.createElement("a");
      link.href = "#" + heading.id;
      link.textContent = heading.textContent.replace(/\s+/g, " ").trim();
      var item = document.createElement("li");
      item.appendChild(link);

      if (heading.tagName === "H3") {
        if (!currentSub) {
          currentSub = document.createElement("ul");
          if (root.lastElementChild) root.lastElementChild.appendChild(currentSub);
        }
        currentSub.appendChild(item);
      } else {
        currentSub = null;
        root.appendChild(item);
      }
      byId[heading.id] = link;
    });

    if (!root.children.length) return;
    nav.appendChild(root);
    aside.hidden = false;

    if (!("IntersectionObserver" in window)) return;
    var observer = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          var id = entries[i].target.id;
          Object.keys(byId).forEach(function (key) {
            byId[key].classList.toggle("is-active", key === id);
          });
          break;
        }
      }
    }, { rootMargin: "-96px 0px -68% 0px", threshold: 0 });
    headings.forEach(function (heading) {
      if (heading.id) observer.observe(heading);
    });
  }

  function init() {
    initCounters();
    initReveals();
    initSectionAnimations();
    initReadingProgress();
    buildToc();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
