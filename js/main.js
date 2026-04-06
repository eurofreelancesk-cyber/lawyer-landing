(function () {
  "use strict";

  var header = document.querySelector("header.site-header");
  var toggle = document.querySelector(".nav-toggle");

  function closeNav() {
    if (!toggle || !header) return;
    toggle.setAttribute("aria-expanded", "false");
    header.classList.remove("is-nav-open");
    document.body.classList.remove("nav-open");
  }

  function setNavOpen(open) {
    if (!toggle || !header) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    header.classList.toggle("is-nav-open", open);
    document.body.classList.toggle("nav-open", open);
  }

  if (toggle && header && document.getElementById("site-nav")) {
    toggle.addEventListener("click", function () {
      setNavOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
  }

  document.addEventListener("click", function (e) {
    if (
      header &&
      header.classList.contains("is-nav-open") &&
      !header.contains(e.target)
    ) {
      closeNav();
    }

    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var href = a.getAttribute("href");
    if (!href || href.length < 2) return;
    var id = decodeURIComponent(href.slice(1));
    var el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    closeNav();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeNav();
  });

  window.addEventListener("resize", function () {
    if (window.matchMedia("(min-width: 880px)").matches) closeNav();
  });

  var faqRoot = document.querySelector("#faq dl");
  if (faqRoot) {
    faqRoot.addEventListener("click", function (e) {
      var btn = e.target.closest && e.target.closest(".faq__trigger");
      if (!btn || !faqRoot.contains(btn)) return;
      var open = btn.getAttribute("aria-expanded") !== "true";
      var panelId = btn.getAttribute("aria-controls");
      var panel = panelId ? document.getElementById(panelId) : null;

      faqRoot.querySelectorAll(".faq__trigger").forEach(function (other) {
        if (other === btn) return;
        other.setAttribute("aria-expanded", "false");
        var oid = other.getAttribute("aria-controls");
        var opanel = oid ? document.getElementById(oid) : null;
        if (opanel) opanel.hidden = true;
      });

      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (panel) panel.hidden = !open;
    });
  }

  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  if (form && status) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.classList.remove("is-error");
      status.textContent = "";
      status.hidden = true;

      var name = form.querySelector("#client-name");
      var phone = form.querySelector("#client-phone");
      var message = form.querySelector("#client-message");

      function fail(msg, focusEl) {
        status.textContent = msg;
        status.classList.add("is-error");
        status.hidden = false;
        if (focusEl && focusEl.focus) focusEl.focus();
      }

      if (!name || !name.value.trim()) {
        fail("Вкажіть ім’я.", name);
        return;
      }
      var digits = phone ? phone.value.replace(/\D/g, "") : "";
      if (digits.length < 9) {
        fail("Вкажіть телефон: щонайменше 9 цифр (наприклад, мобільний без коду країни).", phone);
        return;
      }
      if (!message || !message.value.trim()) {
        fail("Коротко опишіть запит або ситуацію.", message);
        return;
      }

      status.classList.remove("is-error");
      status.textContent =
        "Дякую за звернення. Повідомлення отримано; зв’яжуся з вами найближчим робочим часом.";
      status.hidden = false;
      form.reset();
    });
  }
})();
