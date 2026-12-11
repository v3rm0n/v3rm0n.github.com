(function () {
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-site-nav]");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  document.querySelectorAll("[data-copy-email]").forEach(function (btn) {
    var defaultLabel = btn.querySelector("[data-copy-label]");
    var originalText = defaultLabel ? defaultLabel.textContent : btn.textContent;
    var timer;

    btn.addEventListener("click", function () {
      var email = btn.getAttribute("data-copy-email");
      if (!email) return;

      var onSuccess = function () {
        if (defaultLabel) {
          defaultLabel.textContent = "Copied " + email;
        }
        clearTimeout(timer);
        timer = setTimeout(function () {
          if (defaultLabel) {
            defaultLabel.textContent = originalText;
          }
        }, 2200);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(onSuccess).catch(function () {
          window.location.href = "mailto:" + email;
        });
      } else {
        window.location.href = "mailto:" + email;
      }
    });
  });

  var yearEl = document.querySelector("[data-current-year]");
  if (yearEl) {
    var year = new Date().getFullYear();
    if (year >= 2026) {
      yearEl.textContent = String(year);
    }
  }
})();
