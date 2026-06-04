/* =====================================================================
   Arvensis Solusi Indonesia - Catalog page logic
   Filter by category · Live search · Pagination · Empty state
   Requires: products.js, icons.js
   ===================================================================== */

(function () {
  "use strict";

  const grid = document.getElementById("productGrid");
  if (!grid) return;

  const searchInput = document.getElementById("searchInput");
  const filterList = document.getElementById("filterList");
  const countEl = document.getElementById("catalogCount");
  const paginationEl = document.getElementById("pagination");
  const PER_PAGE = 6;

  let state = {
    category: "all",
    query: "",
    page: 1,
  };

  /* ---------- Sync state -> URL (so refresh keeps the view) ---------- */
  function syncURL() {
    const params = new URLSearchParams();
    if (state.category !== "all") params.set("category", state.category);
    if (state.query.trim() !== "") params.set("q", state.query.trim());
    if (state.page > 1) params.set("page", String(state.page));
    const qs = params.toString();
    const url = qs ? `?${qs}` : location.pathname;
    history.replaceState(null, "", url);
  }

  /* ---------- Build category filters ---------- */
  function buildFilters() {
    const counts = { all: PRODUCTS.length };
    CATEGORIES.forEach((c) => {
      counts[c.id] = PRODUCTS.filter((p) => p.category === c.id).length;
    });

    const items = [{ id: "all", name: "Semua Produk" }, ...CATEGORIES];
    filterList.innerHTML = items
      .map(
        (c) => `
        <button class="filter-chip${c.id === state.category ? " active" : ""}"
                data-cat="${c.id}">
          <span>${c.name}</span>
          <span class="count">${counts[c.id]}</span>
        </button>`
      )
      .join("");

    filterList.querySelectorAll(".filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.cat;
        state.page = 1;
        filterList
          .querySelectorAll(".filter-chip")
          .forEach((b) => b.classList.toggle("active", b === btn));
        render();
        // auto-close filter drawer on mobile
        document.getElementById("filters")?.classList.remove("open");
      });
    });
  }

  /* ---------- Filtering ---------- */
  function getFiltered() {
    const q = state.query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchCat =
        state.category === "all" || p.category === state.category;
      const matchQuery =
        q === "" ||
        p.title.toLowerCase().includes(q) ||
        p.short.toLowerCase().includes(q) ||
        getCategoryName(p.category).toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }

  /* ---------- Card template ---------- */
  function cardHTML(p) {
    return `
      <article class="p-card reveal">
        <a class="p-card__media" href="product-detail.html?id=${p.id}" aria-label="${p.title}">
          <span class="p-card__cat">${getCategoryName(p.category)}</span>
          ${productMediaInner(p)}
        </a>
        <div class="p-card__body">
          <h3>${p.title}</h3>
          <p>${p.short}</p>
          <a class="p-card__link" href="product-detail.html?id=${p.id}">
            Lihat Detail ${(window.ICONS && ICONS.arrowRight) || ""}
          </a>
        </div>
      </article>`;
  }

  /* ---------- Empty state ---------- */
  function emptyHTML() {
    return `
      <div class="empty-state">
        <div class="empty-state__ic">${(window.ICONS && ICONS.search) || ""}</div>
        <h3>Produk tidak ditemukan</h3>
        <p>Coba ubah kata kunci atau pilih kategori lain.</p>
        <button class="btn btn--ghost" id="resetFilters">Reset Filter</button>
      </div>`;
  }

  /* ---------- Pagination ---------- */
  function renderPagination(total) {
    const pages = Math.ceil(total / PER_PAGE);
    if (pages <= 1) {
      paginationEl.innerHTML = "";
      return;
    }

    let html = `<button data-page="prev" ${
      state.page === 1 ? "disabled" : ""
    } aria-label="Sebelumnya">${(window.ICONS && ICONS.chevronLeft) || "‹"}</button>`;

    for (let i = 1; i <= pages; i++) {
      html += `<button data-page="${i}" class="${
        i === state.page ? "active" : ""
      }">${i}</button>`;
    }

    html += `<button data-page="next" ${
      state.page === pages ? "disabled" : ""
    } aria-label="Berikutnya">${(window.ICONS && ICONS.chevronRight) || "›"}</button>`;

    paginationEl.innerHTML = html;

    paginationEl.querySelectorAll("button[data-page]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.dataset.page;
        if (val === "prev") state.page = Math.max(1, state.page - 1);
        else if (val === "next") state.page = Math.min(pages, state.page + 1);
        else state.page = Number(val);
        render();
        grid.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  /* ---------- Reveal newly injected cards ---------- */
  function revealCards() {
    const els = grid.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      els.forEach((el, i) => {
        el.style.transitionDelay = `${Math.min(i * 0.06, 0.4)}s`;
        io.observe(el);
      });
    } else {
      els.forEach((el) => el.classList.add("in"));
    }
  }

  /* ---------- Main render ---------- */
  function render() {
    const filtered = getFiltered();
    const total = filtered.length;

    // count label
    countEl.innerHTML =
      total === 0
        ? "Tidak ada produk"
        : `Menampilkan <strong>${total}</strong> produk`;

    if (total === 0) {
      grid.innerHTML = emptyHTML();
      paginationEl.innerHTML = "";
      syncURL();
      document.getElementById("resetFilters")?.addEventListener("click", () => {
        state = { category: "all", query: "", page: 1 };
        if (searchInput) searchInput.value = "";
        buildFilters();
        render();
      });
      return;
    }

    // clamp page
    const pages = Math.ceil(total / PER_PAGE);
    if (state.page > pages) state.page = pages;

    const start = (state.page - 1) * PER_PAGE;
    const pageItems = filtered.slice(start, start + PER_PAGE);

    grid.innerHTML = pageItems.map(cardHTML).join("");
    renderPagination(total);
    revealCards();
    syncURL();
  }

  /* ---------- Search (debounced) ---------- */
  if (searchInput) {
    let t;
    searchInput.addEventListener("input", (e) => {
      clearTimeout(t);
      t = setTimeout(() => {
        state.query = e.target.value;
        state.page = 1;
        render();
      }, 220);
    });
  }

  /* ---------- Mobile filter drawer ---------- */
  const filtersToggle = document.getElementById("filtersToggle");
  if (filtersToggle) {
    filtersToggle.addEventListener("click", () => {
      document.getElementById("filters")?.classList.toggle("open");
    });
  }

  /* ---------- Deep link: read ?category= & ?q= & ?page= on load ---------- */
  const params = new URLSearchParams(location.search);
  const preCat = params.get("category");
  if (preCat && (preCat === "all" || CATEGORIES.some((c) => c.id === preCat))) {
    state.category = preCat;
  }
  const preQuery = params.get("q");
  if (preQuery) {
    state.query = preQuery;
    if (searchInput) searchInput.value = preQuery;
  }
  const prePage = parseInt(params.get("page"), 10);
  if (!Number.isNaN(prePage) && prePage > 0) {
    state.page = prePage;
  }

  /* ---------- Init ---------- */
  buildFilters();
  render();
})();
