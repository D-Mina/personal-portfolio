/* ============================================
   Portfolio Site Scripts
   ============================================ */

/* ---------- Helpers ---------- */
function debounce(fn, ms) {
  var t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}

/* ---------- Dark/Light Theme Toggle ---------- */
function initTheme() {
  const btn = document.getElementById("theme-toggle-button");
  const html = document.documentElement;
  if (!btn) return;

  function apply(isDark) {
    html.classList.toggle("dark", isDark);
    btn.setAttribute("aria-pressed", String(isDark));
  }

  const saved = localStorage.getItem("theme-mode");
  apply(saved !== "light");

  btn.addEventListener("click", () => {
    const isDark = !html.classList.contains("dark");
    apply(isDark);
    localStorage.setItem("theme-mode", isDark ? "dark" : "light");
  });
}

/* ---------- Mobile Menu ---------- */
function initMobileMenu() {
  const navLinks = document.querySelector(".nav-links");
  const container = document.querySelector("#header .container");
  if (!navLinks || !container) return;

  const btn = document.createElement("button");
  btn.className =
    "mobile-menu-btn lg:hidden text-slate-900 dark:text-white text-2xl focus:outline-none";
  btn.setAttribute("aria-label", "فتح القائمة");
  btn.setAttribute("type", "button");
  btn.innerHTML = '<i class="fa-solid fa-bars"></i>';
  container.appendChild(btn);

  btn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    const icon = btn.querySelector("i");
    const isOpen = navLinks.classList.contains("active");
    icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
    btn.setAttribute("aria-label", isOpen ? "إغلاق القائمة" : "فتح القائمة");
  });

  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      navLinks.classList.remove("active");
      btn.querySelector("i").className = "fa-solid fa-bars";
      btn.setAttribute("aria-label", "فتح القائمة");
    }),
  );
}

/* ---------- Scroll Spy (تفعيل الرابط النشط في القائمة) ---------- */
function initScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const links = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!sections.length || !links.length) return;

  function update() {
    var current = "";
    sections.forEach((s) => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    links.forEach((l) =>
      l.classList.toggle("active", l.getAttribute("href") === `#${current}`),
    );
  }

  window.addEventListener("scroll", debounce(update, 50));
  update();
}

/* ---------- Portfolio Filter ---------- */
function initPortfolioFilter() {
  const filters = document.querySelectorAll(".portfolio-filter");
  const items = document.querySelectorAll(".portfolio-item");
  if (!filters.length || !items.length) return;

  filters.forEach((f) =>
    f.addEventListener("click", function () {
      const filter = this.getAttribute("data-filter");

      filters.forEach((x) => {
        x.classList.remove(
          "active",
          "bg-linear-to-r",
          "from-primary",
          "to-secondary",
          "text-white",
          "shadow-lg",
          "shadow-primary/50",
        );
        x.classList.add(
          "bg-white",
          "dark:bg-slate-800",
          "text-slate-600",
          "dark:text-slate-300",
          "border",
          "border-slate-300",
          "dark:border-slate-700",
        );
        x.setAttribute("aria-pressed", "false");
      });
      this.classList.remove(
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300",
        "border",
        "border-slate-300",
        "dark:border-slate-700",
      );
      this.classList.add(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
        "shadow-lg",
        "shadow-primary/50",
      );
      this.setAttribute("aria-pressed", "true");

      items.forEach((it) => {
        it.style.transition = "opacity .3s ease, transform .3s ease";
        it.style.opacity = "0";
        it.style.transform = "scale(0.85)";
      });

      setTimeout(() => {
        items.forEach((it) => {
          const cat = it.getAttribute("data-category");
          it.style.display =
            filter === "all" || cat === filter ? "block" : "none";
        });
        setTimeout(() => {
          items.forEach((it) => {
            const cat = it.getAttribute("data-category");
            if (filter === "all" || cat === filter) {
              it.style.opacity = "1";
              it.style.transform = "scale(1)";
            }
          });
        }, 50);
      }, 250);
    }),
  );
}

/* ---------- Testimonials Carousel ---------- */
function initCarousel() {
  const track = document.getElementById("testimonials-carousel");
  const next = document.getElementById("next-testimonial");
  const prev = document.getElementById("prev-testimonial");
  const indicators = document.querySelectorAll(".carousel-indicator");
  const cards = document.querySelectorAll(".testimonial-card");
  if (!track || cards.length === 0) return;

  var idx = 0;
  const total = cards.length;

  function perView() {
    return window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3;
  }
  function maxIdx() {
    return total - perView();
  }

  function render() {
    const v = perView();
    const max = maxIdx();
    if (idx > max) idx = max;
    if (idx < 0) idx = 0;
    track.style.transform = `translateX(${idx * (100 / v)}%)`;

    indicators.forEach((dot, i) => {
      const on = i === idx;
      dot.classList.toggle("bg-accent", on);
      dot.classList.toggle("scale-125", on);
      dot.classList.toggle("bg-slate-400", !on);
      dot.classList.toggle("dark:bg-slate-600", !on);
      dot.setAttribute("aria-selected", String(on));
    });
  }

  next &&
    next.addEventListener("click", () => {
      idx = idx < maxIdx() ? idx + 1 : 0;
      render();
    });
  prev &&
    prev.addEventListener("click", () => {
      idx = idx > 0 ? idx - 1 : maxIdx();
      render();
    });
  indicators.forEach((dot, i) =>
    dot.addEventListener("click", () => {
      idx = Math.min(i, maxIdx());
      render();
    }),
  );

  window.addEventListener("resize", debounce(render, 150));
  render();
}

/* ---------- زر العودة للأعلى ---------- */
function initScrollTop() {
  const btn = document.getElementById("scroll-to-top");
  if (!btn) return;

  window.addEventListener(
    "scroll",
    debounce(() => {
      const show = window.scrollY > 300;
      btn.classList.toggle("opacity-0", !show);
      btn.classList.toggle("invisible", !show);
      btn.classList.toggle("opacity-100", show);
      btn.classList.toggle("visible", show);
    }, 100),
  );

  btn.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" }),
  );
}

/* ---------- القوائم المخصصة (نوع المشروع / الميزانية) ---------- */
function initCustomSelects() {
  document.querySelectorAll(".custom-select").forEach((sel) => {
    const selectedText = sel.querySelector(".selected-text");
    const chevron = sel.querySelector(".fa-chevron-down");
    const options = sel.nextElementSibling;
    if (!selectedText || !options) return;

    sel.addEventListener("click", (e) => {
      e.stopPropagation();
      document.querySelectorAll(".custom-options").forEach((o) => {
        if (o !== options) o.classList.add("hidden");
      });
      const willOpen = options.classList.contains("hidden");
      options.classList.toggle("hidden");
      chevron.style.transform = willOpen ? "rotate(180deg)" : "rotate(0deg)";
      sel.setAttribute("aria-expanded", String(willOpen));
    });

    options.querySelectorAll(".custom-option").forEach((opt) =>
      opt.addEventListener("click", (e) => {
        e.stopPropagation();
        selectedText.textContent = opt.getAttribute("data-value");
        selectedText.classList.remove(
          "text-slate-400",
          "text-slate-500",
          "dark:text-slate-400",
        );
        selectedText.classList.add("text-slate-800", "dark:text-white");
        options.classList.add("hidden");
        chevron.style.transform = "rotate(0deg)";
        sel.setAttribute("aria-expanded", "false");
      }),
    );
  });

  document.addEventListener("click", () => {
    document
      .querySelectorAll(".custom-options")
      .forEach((o) => o.classList.add("hidden"));
    document
      .querySelectorAll(".custom-select")
      .forEach((s) => s.setAttribute("aria-expanded", "false"));
  });
}

/* ---------- إعدادات الخط والألوان ---------- */
const themeColors = [
  {
    name: "Purple Blue",
    primary: "#6366f1",
    secondary: "#8b5cf6",
    accent: "#ec4899",
  },
  {
    name: "Pink Orange",
    primary: "#ec4899",
    secondary: "#f97316",
    accent: "#fb923c",
  },
  {
    name: "Green Emerald",
    primary: "#10b981",
    secondary: "#059669",
    accent: "#34d399",
  },
  {
    name: "Blue Cyan",
    primary: "#3b82f6",
    secondary: "#06b6d4",
    accent: "#22d3ee",
  },
  {
    name: "Red Rose",
    primary: "#ef4444",
    secondary: "#f43f5e",
    accent: "#fb7185",
  },
  {
    name: "Amber Orange",
    primary: "#f59e0b",
    secondary: "#ea580c",
    accent: "#fbbf24",
  },
];

function renderThemeColors() {
  const grid = document.getElementById("theme-colors-grid");
  if (!grid) return;
  grid.innerHTML = themeColors
    .map(
      (c) =>
        `<button class="w-12 h-12 rounded-full transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm theme-swatch" title="${c.name}" aria-label="${c.name}" type="button" data-primary="${c.primary}" data-secondary="${c.secondary}" data-accent="${c.accent}" style="background: linear-gradient(135deg, ${c.primary}, ${c.secondary})"></button>`,
    )
    .join("");
}

function initSettings() {
  const sidebar = document.getElementById("settings-sidebar");
  const toggle = document.getElementById("settings-toggle");
  const close = document.getElementById("close-settings");
  const resetBtn = document.getElementById("reset-settings");
  if (!sidebar || !toggle) return;

  function open() {
    sidebar.classList.remove("translate-x-full");
    sidebar.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true");
    toggle.style.right = "20rem";
  }
  function shut() {
    sidebar.classList.add("translate-x-full");
    sidebar.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-expanded", "false");
    toggle.style.right = "0";
  }

  toggle.addEventListener("click", open);
  close && close.addEventListener("click", shut);
  document.addEventListener("click", (e) => {
    if (
      !sidebar.contains(e.target) &&
      !toggle.contains(e.target) &&
      !sidebar.classList.contains("translate-x-full")
    )
      shut();
  });

  function setFont(key) {
    document.body.classList.remove(
      "font-tajawal",
      "font-cairo",
      "font-alexandria",
    );
    document.body.classList.add(`font-${key}`);

    document.querySelectorAll(".font-option").forEach((btnEl) => {
      const active = btnEl.getAttribute("data-font") === key;
      btnEl.classList.toggle("active", active);
      btnEl.classList.toggle("border-primary", active);
      btnEl.classList.toggle("bg-slate-50", active);
      btnEl.classList.toggle("dark:bg-slate-800", active);
      btnEl.setAttribute("aria-checked", String(active));
    });
    localStorage.setItem("selectedFont", key);
  }

  document
    .querySelectorAll(".font-option")
    .forEach((btnEl) =>
      btnEl.addEventListener("click", () =>
        setFont(btnEl.getAttribute("data-font")),
      ),
    );

  function setColors(primary, secondary, accent) {
    document.documentElement.style.setProperty("--color-primary", primary);
    document.documentElement.style.setProperty("--color-secondary", secondary);
    document.documentElement.style.setProperty("--color-accent", accent);
  }

  function bindSwatches() {
    document.querySelectorAll(".theme-swatch").forEach((sw) => {
      sw.addEventListener("click", () => {
        const p = sw.getAttribute("data-primary");
        const s = sw.getAttribute("data-secondary");
        const a = sw.getAttribute("data-accent");
        setColors(p, s, a);
        document
          .querySelectorAll(".theme-swatch")
          .forEach((x) =>
            x.classList.remove("ring-2", "ring-primary", "ring-offset-2"),
          );
        sw.classList.add("ring-2", "ring-primary", "ring-offset-2");
        localStorage.setItem(
          "selectedTheme",
          JSON.stringify({ primary: p, secondary: s, accent: a }),
        );
      });
    });
  }

  renderThemeColors();
  bindSwatches();

  resetBtn &&
    resetBtn.addEventListener("click", () => {
      localStorage.removeItem("selectedTheme");
      localStorage.removeItem("selectedFont");
      setFont("tajawal");
      setColors("#6366f1", "#8b5cf6", "#ec4899");
      document
        .querySelectorAll(".theme-swatch")
        .forEach((x) =>
          x.classList.remove("ring-2", "ring-primary", "ring-offset-2"),
        );
      shut();
    });

  const savedFont = localStorage.getItem("selectedFont");
  setFont(savedFont || "tajawal");

  const savedTheme = localStorage.getItem("selectedTheme");
  if (savedTheme) {
    try {
      const t = JSON.parse(savedTheme);
      setColors(t.primary, t.secondary, t.accent);
      const match = [...document.querySelectorAll(".theme-swatch")].find(
        (x) => x.getAttribute("data-primary") === t.primary,
      );
      if (match) match.classList.add("ring-2", "ring-primary", "ring-offset-2");
    } catch (e) {
      /* ignore corrupted saved theme */
    }
  }
}

/* ---------- فورم التواصل ---------- */
function initContactForm() {
  const form = document.querySelector("#contact form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    form.querySelectorAll(".error-message").forEach((m) => m.remove());
    form
      .querySelectorAll(".border-red-500")
      .forEach((m) => m.classList.remove("border-red-500"));

    var ok = true;
    const name = document.getElementById("full-name");
    const email = document.getElementById("email");
    const message = document.getElementById("project-details");
    const projectSelect = form.querySelector(
      '.custom-select[data-name="project-type"] .selected-text',
    );

    if (!name.value.trim()) {
      showError(name, "يرجى إدخال الاسم الكامل");
      ok = false;
    }
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRe.test(email.value)) {
      showError(email, "يرجى إدخال بريد إلكتروني صحيح");
      ok = false;
    }
    if (
      projectSelect &&
      (projectSelect.classList.contains("text-slate-400") ||
        projectSelect.classList.contains("text-slate-500"))
    ) {
      const wrapper = projectSelect.closest(".custom-select-wrapper");
      wrapper.querySelector(".custom-select").classList.add("border-red-500");
      showError(wrapper, "يرجى اختيار نوع المشروع");
      ok = false;
    }
    if (!message.value.trim() || message.value.trim().length < 10) {
      showError(message, "يرجى إدخال المزيد من التفاصيل");
      ok = false;
    }

    if (ok) {
      showSuccess();
      form.reset();
      form.querySelectorAll(".selected-text").forEach((s) => {
        s.classList.add("text-slate-500", "dark:text-slate-400");
        s.classList.remove("text-slate-800", "dark:text-white");
      });
      const projectTypeText = form.querySelector(
        '.custom-select[data-name="project-type"] .selected-text',
      );
      const budgetText = form.querySelector(
        '.custom-select[data-name="budget"] .selected-text',
      );
      if (projectTypeText) projectTypeText.textContent = "اختر نوع المشروع";
      if (budgetText) budgetText.textContent = "اختر الميزانية";
    }
  });

  function showError(el, msg) {
    const p = document.createElement("p");
    p.className = "error-message text-red-400 text-sm mt-1";
    p.textContent = msg;
    if (el.classList.contains("custom-select-wrapper")) el.appendChild(p);
    else {
      el.classList.add("border-red-500");
      el.parentElement.appendChild(p);
    }
  }

  function showSuccess() {
    const overlay = document.createElement("div");
    overlay.className =
      "fixed inset-0 flex items-center justify-center z-[100] bg-slate-950/80 backdrop-blur-sm px-4";
    overlay.innerHTML = `
      <div class="bg-slate-800 text-white rounded-2xl p-8 max-w-md w-full text-center border border-slate-700 shadow-2xl">
        <div class="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6"><i class="fa-solid fa-check text-4xl text-white"></i></div>
        <h3 class="text-2xl font-bold mb-3">تم إرسال رسالتك بنجاح!</h3>
        <p class="text-slate-400 mb-6">شكراً لتواصلك. سأرد عليك في أقرب وقت ممكن.</p>
        <button class="close-success bg-linear-to-r from-primary to-secondary px-8 py-3 rounded-xl font-bold hover:shadow-lg transition-all duration-300" type="button">حسناً</button>
      </div>`;
    document.body.appendChild(overlay);
    overlay
      .querySelector(".close-success")
      .addEventListener("click", () => overlay.remove());
    setTimeout(() => overlay.parentNode && overlay.remove(), 5000);
  }

  form.querySelectorAll("input, textarea").forEach((el) =>
    el.addEventListener("input", function () {
      this.classList.remove("border-red-500");
      const err = this.parentElement.querySelector(".error-message");
      if (err) err.remove();
    }),
  );
}

/* ---------- تشغيل كل حاجة بعد تحميل الصفحة ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initMobileMenu();
  initScrollSpy();
  initPortfolioFilter();
  initCarousel();
  initScrollTop();
  initCustomSelects();
  initSettings();
  initContactForm();
});
