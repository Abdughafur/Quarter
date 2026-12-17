/* Чоряк — Landing experience script
   Vanilla JavaScript, no dependencies. Landing-only behavior. */
(function () {
  "use strict";

  window.__ldReady = true;

  var doc = document;
  var root = doc.documentElement;
  function slice(list) {
    return Array.prototype.slice.call(list);
  }
  var reduceQuery = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;
  var reduced = !!(reduceQuery && reduceQuery.matches);
  var lowPower =
    typeof navigator.hardwareConcurrency === "number" &&
    navigator.hardwareConcurrency > 0 &&
    navigator.hardwareConcurrency <= 2;

  var observers = [];
  var listeners = [];
  var scrollFrame = 0;

  function on(target, type, handler, options) {
    target.addEventListener(type, handler, options);
    listeners.push([target, type, handler, options]);
  }

  function observe(observer) {
    observers.push(observer);
    return observer;
  }

  function safeMatches(query) {
    return !!(window.matchMedia && window.matchMedia(query).matches);
  }

  /* ---------- Scroll reveals ---------- */

  var revealEls = slice(doc.querySelectorAll(".ld-reveal"));
  var pendingReveals = revealEls.slice();

  function markRevealed(el) {
    if (el.classList.contains("is-in")) return;
    el.classList.add("is-in");
    var index = pendingReveals.indexOf(el);
    if (index !== -1) pendingReveals.splice(index, 1);
  }

  function revealAll() {
    revealEls.forEach(function (el) {
      el.classList.add("is-in");
    });
    pendingReveals.length = 0;
  }

  if (!("IntersectionObserver" in window) || reduced) {
    revealAll();
  } else {
    var revealObs = observe(
      new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            markRevealed(entry.target);
            observer.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -7% 0px", threshold: 0.08 }
      )
    );
    revealEls.forEach(function (el) {
      revealObs.observe(el);
    });
  }

  /* ---------- Animated sample counters ---------- */

  var counters = slice(doc.querySelectorAll("[data-count-to]"));

  function finalCount(el) {
    var value = parseFloat(el.getAttribute("data-count-to"));
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    if (!isFinite(value)) return;
    el.textContent = value.toFixed(decimals);
  }

  function runCounter(el) {
    var value = parseFloat(el.getAttribute("data-count-to"));
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    if (!isFinite(value) || reduced) {
      finalCount(el);
      return;
    }
    var started = 0;
    var duration = 1250;
    function tick(now) {
      if (reduced) {
        finalCount(el);
        return;
      }
      if (!started) started = now;
      var progress = Math.min((now - started) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = (value * eased).toFixed(decimals);
      if (progress < 1) {
        window.requestAnimationFrame(tick);
      } else {
        finalCount(el);
      }
    }
    window.requestAnimationFrame(tick);
  }

  if (!("IntersectionObserver" in window) || reduced) {
    counters.forEach(finalCount);
  } else {
    var countObs = observe(
      new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            observer.unobserve(entry.target);
            runCounter(entry.target);
          });
        },
        { threshold: 0.45 }
      )
    );
    counters.forEach(function (el) {
      countObs.observe(el);
    });
  }

  /* ---------- Sticky student story steps ---------- */

  var stepRoot = doc.querySelector("[data-steps]");
  var stepVisual = doc.querySelector("[data-student-visual]");

  if (stepRoot && stepVisual && "IntersectionObserver" in window) {
    var steps = slice(stepRoot.querySelectorAll(".ld-step"));
    var activeStep = stepVisual.getAttribute("data-step") || "1";

    var setStep = function (value) {
      if (!value || value === activeStep) return;
      activeStep = value;
      stepVisual.setAttribute("data-step", value);
      steps.forEach(function (step) {
        step.classList.toggle("is-active", step.getAttribute("data-step") === value);
      });
    };

    var stepObs = observe(
      new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) setStep(entry.target.getAttribute("data-step"));
          });
        },
        { rootMargin: "-42% 0px -48% 0px", threshold: 0 }
      )
    );
    steps.forEach(function (step) {
      stepObs.observe(step);
    });

    var studentsSection = doc.querySelector("#students");
    if (studentsSection) {
      var sectionStepObs = observe(
        new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) setStep("1");
            });
          },
          { rootMargin: "-12% 0px -78% 0px", threshold: 0 }
        )
      );
      sectionStepObs.observe(studentsSection);
    }
  }

  /* ---------- Theme preview (real light / dark screenshots) ---------- */

  var previewButtons = slice(doc.querySelectorAll("[data-theme-preview]"));
  var themeImg = doc.querySelector("[data-theme-image]");
  var themeStage = doc.querySelector("[data-theme-preview-stage]");
  var preloaded = {};

  function preloadImage(src) {
    if (!src || preloaded[src]) return;
    preloaded[src] = true;
    var img = new Image();
    img.decoding = "async";
    img.src = src;
  }

  if (previewButtons.length && themeImg) {
    previewButtons.forEach(function (button) {
      on(button, "click", function () {
        var mode = button.getAttribute("data-theme-preview");
        previewButtons.forEach(function (item) {
          var active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", active ? "true" : "false");
        });
        var target =
          mode === "dark"
            ? themeImg.getAttribute("data-dark-src")
            : themeImg.getAttribute("data-light-src");
        if (target && themeImg.getAttribute("src") !== target) {
          preloadImage(target);
          themeImg.setAttribute("src", target);
        }
        themeImg.setAttribute(
          "alt",
          mode === "dark"
            ? "Намунаи бахши Вазифаҳо дар мавзӯи торик."
            : "Намунаи бахши Вазифаҳо дар мавзӯи равшан."
        );
        if (themeStage) themeStage.setAttribute("data-theme-preview-stage", mode);
      });
    });

    if ("IntersectionObserver" in window) {
      var themeObs = observe(
        new IntersectionObserver(
          function (entries, observer) {
            entries.forEach(function (entry) {
              if (!entry.isIntersecting) return;
              preloadImage(themeImg.getAttribute("data-dark-src"));
              preloadImage(themeImg.getAttribute("data-light-src"));
              observer.disconnect();
            });
          },
          { rootMargin: "300px 0px" }
        )
      );
      var themePreview = themeImg.closest(".ld-theme-preview") || themeImg;
      themeObs.observe(themePreview);
    }
  }

  /* ---------- Mobile menu ---------- */

  var menuBtn = doc.querySelector("[data-menu-toggle]");
  var mobileMenu = doc.querySelector("[data-mobile-menu]");

  function setMenu(open, returnFocus) {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Пӯшидани меню" : "Кушодани меню");
    if (open) {
      mobileMenu.hidden = false;
      root.classList.add("ld-menu-open");
      var firstLink = mobileMenu.querySelector("a, button");
      if (firstLink) firstLink.focus({ preventScroll: true });
    } else {
      mobileMenu.hidden = true;
      root.classList.remove("ld-menu-open");
      if (returnFocus) menuBtn.focus({ preventScroll: true });
    }
  }

  if (menuBtn && mobileMenu) {
    on(menuBtn, "click", function () {
      setMenu(mobileMenu.hidden, false);
    });

    on(mobileMenu, "click", function (event) {
      var link = event.target.closest ? event.target.closest("a") : null;
      if (link) setMenu(false, false);
    });

    on(doc, "click", function (event) {
      if (mobileMenu.hidden || !event.target.closest) return;
      if (
        event.target.closest("[data-mobile-menu]") ||
        event.target.closest("[data-menu-toggle]")
      ) {
        return;
      }
      setMenu(false, false);
    });

    on(doc, "keydown", function (event) {
      if (mobileMenu.hidden) return;
      if (event.key === "Escape") {
        event.preventDefault();
        setMenu(false, true);
        return;
      }
      if (event.key !== "Tab") return;
      var focusables = [menuBtn].concat(
        slice(mobileMenu.querySelectorAll("a[href], button:not([disabled])"))
      );
      var index = focusables.indexOf(doc.activeElement);
      if (index === -1) return;
      if (event.shiftKey && index === 0) {
        event.preventDefault();
        focusables[focusables.length - 1].focus();
      } else if (!event.shiftKey && index === focusables.length - 1) {
        event.preventDefault();
        focusables[0].focus();
      }
    });
  }

  /* ---------- Interactive tasks + calendar sample ---------- */

  var demo = doc.querySelector("[data-task-demo]");

  function initTaskDemo(container) {
    var calGrid = container.querySelector(".ld-cal-grid");
    var dayTitle = container.querySelector("[data-demo-day-title]");
    var dayCount = container.querySelector("[data-demo-day-count]");
    var tasksEl = container.querySelector("[data-demo-tasks]");
    var statusEl = container.querySelector("[data-demo-status]");
    if (!calGrid || !dayTitle || !dayCount || !tasksEl) return;

    var MONTH = 11;
    var YEAR = 2026;
    var DAYS = 31;
    var selectedDay = 22;
    var tasks = [
      {
        id: "t1",
        title: "Кори санҷишӣ",
        desc: "Санҷиши мавзӯъҳои гузашта.",
        cls: "10А",
        date: 22,
        status: "active",
        movable: true
      },
      {
        id: "t2",
        title: "Таҳияи нақшаи дарс",
        desc: "Нақшаи дарси навбатӣ барои синфи 10А.",
        cls: "10А",
        date: 24,
        status: "active"
      },
      {
        id: "t3",
        title: "Санҷиши мавзӯи нав",
        desc: "Баррасии вазифаи хонагӣ.",
        cls: "11Б",
        date: 18,
        status: "finished"
      }
    ];

    function tasksOn(day) {
      return tasks.filter(function (task) {
        return task.date === day;
      });
    }

    function daySummary(day) {
      var list = tasksOn(day);
      var active = 0;
      var done = 0;
      list.forEach(function (task) {
        if (task.status === "finished") done += 1;
        else active += 1;
      });
      if (!list.length) return day + " декабр, вазифа нест";
      var parts = [];
      if (active) parts.push(active + " вазифаи фаъол");
      if (done) parts.push(done + " вазифаи анҷомшуда");
      return day + " декабр, " + parts.join(", ");
    }

    function renderCalendar() {
      var fragment = doc.createDocumentFragment();
      var firstWeekday = (new Date(YEAR, MONTH, 1).getDay() + 6) % 7;
      var i;
      for (i = 0; i < firstWeekday; i += 1) {
        var blank = doc.createElement("span");
        blank.className = "ld-cal-blank";
        blank.setAttribute("aria-hidden", "true");
        fragment.appendChild(blank);
      }
      for (i = 1; i <= DAYS; i += 1) {
        var list = tasksOn(i);
        var hasActive = list.some(function (task) {
          return task.status !== "finished";
        });
        var hasDone = list.some(function (task) {
          return task.status === "finished";
        });
        var button = doc.createElement("button");
        button.type = "button";
        button.className = "ld-cal-day";
        button.setAttribute("data-demo-day", String(i));
        button.setAttribute("aria-pressed", i === selectedDay ? "true" : "false");
        button.setAttribute("aria-label", daySummary(i));
        if (i === selectedDay) button.classList.add("is-selected");
        if (hasActive) button.classList.add("has-active");
        if (hasDone) button.classList.add("has-done");
        button.textContent = String(i);
        fragment.appendChild(button);
      }
      calGrid.replaceChildren(fragment);
    }

    function renderTasks() {
      var list = tasksOn(selectedDay);
      dayTitle.textContent = selectedDay + " декабр";
      dayCount.textContent = list.length + " вазифа";
      tasksEl.replaceChildren();

      if (!list.length) {
        var empty = doc.createElement("p");
        empty.className = "ld-demo-empty";
        empty.textContent = "Барои ин рӯз вазифа нест. Рӯзи дигарро интихоб кунед.";
        tasksEl.appendChild(empty);
        return;
      }

      var fragment = doc.createDocumentFragment();
      list.forEach(function (task) {
        var finished = task.status === "finished";
        var card = doc.createElement("article");
        card.className = "ld-demo-task" + (finished ? " is-finished" : "");

        var check = doc.createElement("button");
        check.type = "button";
        check.className = "ld-demo-check";
        check.setAttribute("role", "checkbox");
        check.setAttribute("aria-checked", finished ? "true" : "false");
        check.setAttribute(
          "aria-label",
          (finished ? "Барқарор кардани вазифа: " : "Анҷомшуда қайд кардан: ") + task.title
        );
        check.setAttribute("data-demo-toggle", task.id);
        check.innerHTML =
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

        var body = doc.createElement("div");
        body.className = "ld-demo-task-body";

        var title = doc.createElement("h4");
        title.textContent = task.title;
        body.appendChild(title);

        if (task.desc) {
          var desc = doc.createElement("p");
          desc.textContent = task.desc;
          body.appendChild(desc);
        }

        var meta = doc.createElement("div");
        meta.className = "ld-demo-meta";
        var date = doc.createElement("span");
        date.textContent = task.date + " декабр";
        var cls = doc.createElement("span");
        cls.textContent = task.cls;
        meta.appendChild(date);
        meta.appendChild(cls);
        body.appendChild(meta);

        if (task.movable) {
          var move = doc.createElement("button");
          move.type = "button";
          move.className = "ld-demo-move";
          move.setAttribute("data-demo-move", task.id);
          move.textContent =
            task.date === 22 ? "Ивази сана: 23 декабр →" : "Бозгардондан ба 22 декабр";
          body.appendChild(move);
        }

        card.appendChild(check);
        card.appendChild(body);
        fragment.appendChild(card);
      });
      tasksEl.appendChild(fragment);
    }

    function renderAll() {
      renderCalendar();
      renderTasks();
    }

    function findTask(id) {
      for (var i = 0; i < tasks.length; i += 1) {
        if (tasks[i].id === id) return tasks[i];
      }
      return null;
    }

    function setStatus(text) {
      if (statusEl) statusEl.textContent = text;
    }

    on(container, "click", function (event) {
      if (!event.target.closest) return;

      var dayButton = event.target.closest("[data-demo-day]");
      if (dayButton) {
        selectedDay = parseInt(dayButton.getAttribute("data-demo-day"), 10);
        renderAll();
        var list = tasksOn(selectedDay);
        setStatus(
          list.length
            ? "Рӯзи " + selectedDay + " декабр интихоб шуд."
            : "Рӯзи " + selectedDay + " декабр интихоб шуд. Вазифа нест."
        );
        return;
      }

      var toggleButton = event.target.closest("[data-demo-toggle]");
      if (toggleButton) {
        var task = findTask(toggleButton.getAttribute("data-demo-toggle"));
        if (!task) return;
        task.status = task.status === "finished" ? "active" : "finished";
        renderAll();
        setStatus(
          task.status === "finished"
            ? "«" + task.title + "» анҷомшуда қайд шуд. Тақвим низ навсозӣ шуд."
            : "«" + task.title + "» ба вазифаҳои фаъол баргардонда шуд."
        );
        return;
      }

      var moveButton = event.target.closest("[data-demo-move]");
      if (moveButton) {
        var moving = findTask(moveButton.getAttribute("data-demo-move"));
        if (!moving) return;
        moving.date = moving.date === 22 ? 23 : 22;
        selectedDay = moving.date;
        renderAll();
        setStatus(
          "«" +
            moving.title +
            "» ба " +
            moving.date +
            " декабр гузашт. Тақвим низ навсозӣ шуд."
        );
      }
    });

    renderAll();
  }

  if (demo) initTaskDemo(demo);

  /* ---------- Header state, active nav, restrained parallax ---------- */

  var header = doc.querySelector("[data-header]");
  var headerInner = doc.querySelector(".ld-header-inner");
  var navLinks = slice(doc.querySelectorAll("[data-nav-link]"));
  var themeEls = slice(doc.querySelectorAll("[data-header-theme]"));
  var parallaxEls = slice(doc.querySelectorAll("[data-parallax]"));
  var themeRanges = [];
  var sectionRanges = [];
  var parallaxRanges = [];
  var lastParallaxActive = null;

  function parallaxActive() {
    return !reduced && !lowPower && window.innerWidth >= 768;
  }

  function measure() {
    var scrollY = window.pageYOffset || doc.documentElement.scrollTop || 0;
    themeRanges = themeEls
      .map(function (el) {
        var rect = el.getBoundingClientRect();
        if (!rect.height) return null;
        return {
          top: rect.top + scrollY,
          bottom: rect.bottom + scrollY,
          theme: el.getAttribute("data-header-theme")
        };
      })
      .filter(Boolean);

    sectionRanges = navLinks
      .map(function (link) {
        var id = (link.getAttribute("href") || "").replace("#", "");
        var section = id ? doc.getElementById(id) : null;
        if (!section) return null;
        var rect = section.getBoundingClientRect();
        return {
          top: rect.top + scrollY,
          bottom: rect.bottom + scrollY,
          link: link
        };
      })
      .filter(Boolean);

    parallaxRanges = parallaxEls.map(function (el) {
      var rect = el.getBoundingClientRect();
      return {
        el: el,
        center: rect.top + scrollY + rect.height / 2,
        speed: parseFloat(el.getAttribute("data-parallax")) || 0,
        last: null
      };
    });
  }

  function clearParallax() {
    parallaxRanges.forEach(function (item) {
      item.el.style.removeProperty("--ld-py");
      item.last = null;
    });
  }

  function updateOnScroll() {
    var scrollY = window.pageYOffset || doc.documentElement.scrollTop || 0;
    var viewport = window.innerHeight || doc.documentElement.clientHeight || 0;
    var headerHeight = headerInner ? headerInner.offsetHeight : 72;

    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 8);

      var probe = scrollY + headerHeight * 0.55;
      var currentTheme = "light";
      for (var t = 0; t < themeRanges.length; t += 1) {
        var range = themeRanges[t];
        if (probe >= range.top && probe < range.bottom) currentTheme = range.theme;
      }
      var isDark = currentTheme === "dark";
      if (header.classList.contains("ld-header--dark") !== isDark) {
        header.classList.toggle("ld-header--dark", isDark);
      }
    }

    var navProbe = scrollY + headerHeight + (viewport - headerHeight) * 0.35;
    var activeLink = null;
    for (var s = 0; s < sectionRanges.length; s += 1) {
      var sec = sectionRanges[s];
      if (navProbe >= sec.top && navProbe < sec.bottom) activeLink = sec.link;
    }
    navLinks.forEach(function (link) {
      var active = link === activeLink;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });

    var canParallax = parallaxActive();
    if (canParallax) {
      for (var p = 0; p < parallaxRanges.length; p += 1) {
        var item = parallaxRanges[p];
        var raw = (scrollY + viewport / 2 - item.center) * item.speed;
        var offset = Math.max(-18, Math.min(18, raw));
        var value = offset.toFixed(1) + "px";
        if (item.last !== value) {
          item.el.style.setProperty("--ld-py", value);
          item.last = value;
        }
      }
    } else if (lastParallaxActive !== false) {
      clearParallax();
    }
    lastParallaxActive = canParallax;
  }

  var revealTimer = 0;
  function checkPendingReveals() {
    if (!pendingReveals.length) return;
    var viewport = window.innerHeight || doc.documentElement.clientHeight || 0;
    for (var i = pendingReveals.length - 1; i >= 0; i -= 1) {
      var el = pendingReveals[i];
      var rect = el.getBoundingClientRect();
      if (!rect.width && !rect.height) continue;
      if (rect.top < viewport * 0.96) markRevealed(el);
    }
  }

  var scrollTicking = false;
  function requestScrollUpdate() {
    if (scrollTicking) return;
    scrollTicking = true;
    scrollFrame = window.requestAnimationFrame(function () {
      scrollTicking = false;
      updateOnScroll();
    });
    window.clearTimeout(revealTimer);
    revealTimer = window.setTimeout(checkPendingReveals, 80);
  }

  var resizeFrame = 0;
  var resizeTimer = 0;

  on(
    window,
    "scroll",
    requestScrollUpdate,
    { passive: true }
  );

  on(
    window,
    "resize",
    function () {
      if (window.innerWidth >= 980 && mobileMenu && !mobileMenu.hidden) {
        setMenu(false, false);
      }
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        window.cancelAnimationFrame(resizeFrame);
        resizeFrame = window.requestAnimationFrame(function () {
          measure();
          updateOnScroll();
        });
      }, 120);
    },
    { passive: true }
  );

  on(window, "load", function () {
    measure();
    updateOnScroll();
  });

  function handleReducedChange(event) {
    reduced = event.matches;
    if (reduced) {
      revealAll();
      counters.forEach(finalCount);
      clearParallax();
      lastParallaxActive = false;
    }
    requestScrollUpdate();
  }

  if (reduceQuery) {
    if (reduceQuery.addEventListener) {
      reduceQuery.addEventListener("change", handleReducedChange);
      listeners.push([reduceQuery, "change", handleReducedChange, undefined]);
    } else if (reduceQuery.addListener) {
      reduceQuery.addListener(handleReducedChange);
      listeners.push([reduceQuery, "__legacy__", handleReducedChange, undefined]);
    }
  }

  /* ---------- Init + cleanup ---------- */

  var main = doc.getElementById("main");
  if (main && !main.hasAttribute("tabindex")) main.setAttribute("tabindex", "-1");

  measure();
  updateOnScroll();

  on(window, "pagehide", function () {
    observers.forEach(function (observer) {
      try {
        observer.disconnect();
      } catch (error) {
        /* no-op */
      }
    });
    listeners.forEach(function (entry) {
      var target = entry[0];
      var type = entry[1];
      var handler = entry[2];
      var options = entry[3];
      if (type === "__legacy__") {
        if (target.removeListener) target.removeListener(handler);
        return;
      }
      try {
        target.removeEventListener(type, handler, options);
      } catch (error2) {
        /* no-op */
      }
    });
    listeners.length = 0;
    window.cancelAnimationFrame(scrollFrame);
    window.cancelAnimationFrame(resizeFrame);
    window.clearTimeout(resizeTimer);
    window.clearTimeout(revealTimer);
  });
})();
