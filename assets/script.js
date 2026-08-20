(function () {
  "use strict";

  var root = document.documentElement;
  var LANG_KEY = "rezbajka-lang";

  function applyLang(lang) {
    root.setAttribute("data-lang", lang);
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-set-lang") === lang);
    });
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (e) {
      /* storage unavailable, ignore */
    }
  }

  function initLang() {
    var stored = null;
    try {
      stored = localStorage.getItem(LANG_KEY);
    } catch (e) {
      /* storage unavailable, ignore */
    }
    var browser = (navigator.language || "").toLowerCase();
    var initial = stored || (browser.indexOf("sr") === 0 ? "sr" : "ru");
    applyLang(initial);
  }

  document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-set-lang"));
    });
  });

  initLang();

  // Menu overlay
  var menuToggleBtn = document.getElementById("menu-toggle-btn");
  var menuCloseBtn = document.getElementById("menu-close-btn");
  var menuOverlay = document.getElementById("menu-overlay");

  function openMenu() {
    menuOverlay.classList.add("is-open");
    menuToggleBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeMenu() {
    menuOverlay.classList.remove("is-open");
    menuToggleBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (menuToggleBtn) {
    menuToggleBtn.addEventListener("click", function () {
      var isOpen = menuOverlay.classList.contains("is-open");
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  if (menuCloseBtn) {
    menuCloseBtn.addEventListener("click", closeMenu);
  }

  menuOverlay.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeMenu();
    }
  });

  // Contact form — no backend is wired up yet; this only confirms locally.
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  var STATUS_TEXT = {
    ru: "Спасибо! Сообщение сохранено локально — подключите форму к своей почте или CRM, чтобы получать заявки.",
    sr: "Hvala! Poruka je sačuvana lokalno — povežite formu sa svojim mejlom ili CRM-om da biste primali upite."
  };

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var lang = root.getAttribute("data-lang") || "ru";
      status.textContent = STATUS_TEXT[lang] || STATUS_TEXT.ru;
      form.reset();
    });
  }
})();
