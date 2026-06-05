/* =====================================================================
   Arvensis Solusi Indonesia - Global UI behaviour
   Navbar · Mobile menu · Scroll reveal · Active link · Year · Form
   ===================================================================== */

(function () {
  "use strict";

  /* ---------- Navbar scroll state ---------- */
  const nav = document.querySelector(".nav");
  if (nav && !nav.classList.contains("nav--solid")) {
    const onScroll = () => {
      nav.classList.toggle("scrolled", window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Mobile menu toggle ---------- */
  const toggle = document.querySelector(".nav__toggle");
  const menu = document.querySelector(".nav__menu");
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });

    const closeMenu = () => {
      menu.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    };

    // Delegated auto-close: close on any real navigation link tap,
    // but never on the Products parent link or its caret (handled below).
    menu.addEventListener("click", (e) => {
      const link = e.target.closest("a");
      if (!link) return;
      if (link.closest("#navProducts") && link.classList.contains("nav__link")) {
        return; // Products parent link is managed by the dropdown logic
      }
      closeMenu();
    });
  }

  /* ---------- Build Products mega dropdown ---------- */
  const mega = document.getElementById("navMega");
  const navProducts = document.getElementById("navProducts");
  if (
    mega &&
    typeof CATEGORIES !== "undefined" &&
    typeof PRODUCTS !== "undefined"
  ) {
    const icon = (key) => (window.ICONS && ICONS[key]) || "";
    const arrow = icon("arrowRight");
    const chev = icon("chevronRight");

    // Build category buttons (left) + product lists (right)
    const cats = CATEGORIES.map((c, i) => {
      const items = PRODUCTS.filter((p) => p.category === c.id);
      return { c, items, i };
    });

    const catsHTML = cats
      .map(
        ({ c, items, i }) => `
        <a class="nav__mega-cat${i === 0 ? " active" : ""}"
           href="products.html?category=${c.id}"
           data-cat="${c.id}">
          <span class="ic">${icon(c.id)}</span>
          <span class="label">${c.name}<br><small style="font-weight:500;opacity:.7;font-size:.74rem;">${items.length} products</small></span>
          <span class="chev">${chev}</span>
        </a>`
      )
      .join("");

    const panelsHTML = cats
      .map(
        ({ c, items, i }) => `
        <div class="nav__mega-products${i === 0 ? " active" : ""}" data-panel="${c.id}">
          ${items
            .map(
              (p) => `
            <a class="nav__mega-product" href="product-detail.html?id=${p.id}">
              ${arrow}<span>${p.title}</span>
            </a>`
            )
            .join("")}
          ${items.length > 1 ? `<a class="nav__mega-all" href="products.html?category=${c.id}">
            View all ${c.name} ${arrow}
          </a>` : ""}
        </div>`
      )
      .join("");

    mega.innerHTML = `
      <div class="nav__mega-cats">${catsHTML}</div>
      <div class="nav__mega-panel">${panelsHTML}</div>`;

    const catEls = mega.querySelectorAll(".nav__mega-cat");
    const panelEls = mega.querySelectorAll(".nav__mega-products");

    const activate = (id) => {
      catEls.forEach((el) =>
        el.classList.toggle("active", el.dataset.cat === id)
      );
      panelEls.forEach((el) =>
        el.classList.toggle("active", el.dataset.panel === id)
      );
    };

    // Hover/focus a category -> show its products (desktop)
    catEls.forEach((el) => {
      el.addEventListener("mouseenter", () => activate(el.dataset.cat));
      el.addEventListener("focus", () => activate(el.dataset.cat));
    });

    // Mobile: caret toggles the accordion without disabling the Products link
    const productsLink = navProducts.querySelector(".nav__link");
    const caret = navProducts.querySelector(".nav__dd-caret");
    if (caret) {
      caret.addEventListener("click", (e) => {
        if (window.matchMedia("(max-width: 860px)").matches) {
          e.preventDefault();
          e.stopPropagation();
          navProducts.classList.toggle("open");
        }
      });
    }
    // On mobile, first tap on the link opens the menu; second tap navigates
    if (productsLink) {
      productsLink.addEventListener("click", (e) => {
        if (
          window.matchMedia("(max-width: 860px)").matches &&
          !navProducts.classList.contains("open")
        ) {
          e.preventDefault();
          navProducts.classList.add("open");
        }
      });
    }
  }

  /* ---------- Highlight active nav link ---------- */
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav__link").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === path || (path === "" && href === "index.html")) {
      link.classList.add("active");
    }
    // keep Products active on detail page
    if (path === "product-detail.html" && href === "products.html") {
      link.classList.add("active");
    }
  });

  /* ---------- Scroll reveal (Intersection Observer) ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  /* ---------- Current year in footer ---------- */
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Count-up numbers (hero + about tags) ---------- */
  const countEls = document.querySelectorAll("[data-count]");
  if (countEls.length && "IntersectionObserver" in window) {
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);
    const run = (el) => {
      const target = parseFloat(el.dataset.count);
      const dur = 1400;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1);
        el.textContent = Math.round(easeOut(p) * target);
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = target;
      };
      requestAnimationFrame(tick);
    };
    const co = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            run(e.target);
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    countEls.forEach((el) => co.observe(el));
  }

  /* ---------- Pointer spotlight on cards ---------- */
  const spotlightCards = document.querySelectorAll(".s-card, .v-card, .p-card");
  if (window.matchMedia("(hover: hover)").matches) {
    spotlightCards.forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
  }

  /* ---------- Worklist hover (floating preview disabled) ---------- */
  // Cursor-following preview intentionally turned off per request.
  // Row hover styling (fill + arrow) is handled purely in CSS.

  /* ---------- Certificate modal — click "Lihat Sertifikat" ---------- */
  const certModal     = document.getElementById("certModal");
  const certModalImg  = document.getElementById("certModalImg");
  const certModalTitle = document.getElementById("certModalTitle");
  const certClose     = document.getElementById("certModalClose");
  const certBackdrop  = document.getElementById("certModalBackdrop");
  const certZoomBtn   = document.getElementById("certModalZoom");
  const certImgWrap   = document.getElementById("certModalImgWrap");

  const certSrc = {
    iso:   { src: "assets/ISO.png",              title: "ISO 13485:2016 Certificate" },
    cdakb: { src: "assets/CDAKB SERTIFIED.png",  title: "CDAKB Certificate" },
  };

  if (certModal) {
    let zoomed = false;

    const openModal = (key) => {
      const data = certSrc[key];
      if (!data) return;
      certModalImg.src = data.src;
      certModalImg.alt = data.title;
      if (certModalTitle) certModalTitle.textContent = data.title;
      zoomed = false;
      certImgWrap?.classList.remove("zoomed");
      certModal.classList.add("open");
      document.body.style.overflow = "hidden";
    };

    const closeModal = () => {
      certModal.classList.remove("open");
      document.body.style.overflow = "";
      zoomed = false;
      certImgWrap?.classList.remove("zoomed");
    };

    const toggleZoom = () => {
      zoomed = !zoomed;
      certImgWrap?.classList.toggle("zoomed", zoomed);
    };

    // button click — works on all devices
    document.querySelectorAll(".bento__cert-preview-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest("[data-cert]");
        if (card) openModal(card.dataset.cert);
      });
    });

    // click image to toggle zoom
    certImgWrap?.addEventListener("click", (e) => {
      if (e.target === certImgWrap || e.target === certModalImg) toggleZoom();
    });

    certZoomBtn?.addEventListener("click", toggleZoom);
    certClose?.addEventListener("click", closeModal);
    certBackdrop?.addEventListener("click", closeModal);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  /* ---------- Contact form validation ---------- */
  const form = document.getElementById("contactForm");
  if (form) {
    const success = document.getElementById("formSuccess");

    const setError = (field, show) => {
      const input = field.querySelector("input, textarea, select");
      const msg = field.querySelector(".error-msg");
      if (input) input.classList.toggle("invalid", show);
      if (msg) msg.classList.toggle("show", show);
    };

    const validators = {
      name: (v) => v.trim().length >= 2,
      email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
      phone: (v) => v.trim() === "" || /^[0-9+()\-\s]{6,}$/.test(v.trim()),
      subject: (v) => v.trim().length >= 1,
      message: (v) => v.trim().length >= 10,
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      form.querySelectorAll(".field").forEach((field) => {
        const input = field.querySelector("input, textarea, select");
        if (!input || !input.name) return;
        const rule = validators[input.name];
        if (rule) {
          const ok = rule(input.value);
          setError(field, !ok);
          if (!ok) valid = false;
        }
      });

      if (!valid) {
        const firstInvalid = form.querySelector(".invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Simulated submit (no backend)
      form.style.display = "none";
      if (success) {
        success.classList.add("show");
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      form.reset();
    });

    // live-clear errors
    form.querySelectorAll("input, textarea, select").forEach((input) => {
      input.addEventListener("input", () => {
        const field = input.closest(".field");
        const rule = validators[input.name];
        if (field && rule && rule(input.value)) setError(field, false);
      });
    });
  }
})();
