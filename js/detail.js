/* =====================================================================
   Arvensis Solusi Indonesia - Product Detail renderer
   Reads ?id=... · renders product · shows related items
   Requires: products.js, icons.js
   ===================================================================== */

(function () {
  "use strict";

  const root = document.getElementById("detailRoot");
  if (!root) return;

  const params = new URLSearchParams(location.search);
  const id = params.get("id");
  const product = id ? getProductById(id) : null;

  /* ---------- Not found ---------- */
  if (!product) {
    root.innerHTML = `
      <div class="empty-state" style="max-width:560px;margin-inline:auto;">
        <div class="empty-state__ic">${ICONS.search}</div>
        <h3>Produk tidak ditemukan</h3>
        <p>Produk yang Anda cari mungkin sudah dipindahkan atau tidak tersedia.</p>
        <a class="btn btn--mint" href="products.html">Kembali ke Katalog</a>
      </div>`;
    return;
  }

  document.title = `${product.title} · Arvensis Solusi Indonesia`;

  const glyph = ICONS[product.category] || "";

  /* Split a spec string "Label: value" into {label, value}. */
  function parseSpec(s) {
    const idx = s.indexOf(":");
    if (idx === -1) return { label: "", value: s.trim() };
    return { label: s.slice(0, idx).trim(), value: s.slice(idx + 1).trim() };
  }

  /* Key Features = first few specs, shown as highlight cards (Mindray-style). */
  const featureItems = product.specs.slice(0, 4).map(parseSpec);
  const featuresHTML = featureItems
    .map(
      (f) => `
      <div class="kf-card">
        <span class="kf-card__ic">${glyph}</span>
        <div class="kf-card__txt">
          ${f.label ? `<span class="kf-card__label">${f.label}</span>` : ""}
          <span class="kf-card__value">${f.value}</span>
        </div>
      </div>`
    )
    .join("");

  /* Full specifications list */
  const specsHTML = product.specs
    .map((s) => {
      const { label, value } = parseSpec(s);
      return `<li>${ICONS.check}<span>${
        label ? `<strong>${label}:</strong> ` : ""
      }${value}</span></li>`;
    })
    .join("");

  /* ---------- Hero media: gallery (multiple) or single/icon ---------- */
  const images = getProductImages(product);

  root.innerHTML = `
    <a class="detail-back reveal" href="products.html">${ICONS.arrowLeft} Kembali ke Katalog</a>

    <!-- Benefit-driven hero -->
    <div class="pd-hero">
      <div class="pd-hero__info reveal">
        <span class="detail__cat">${ICONS.tag} ${getCategoryName(product.category)}</span>
        <h1>${product.title}</h1>
        <p class="pd-hero__tagline">${product.short}</p>
        <div class="pd-hero__actions">
          <a class="btn btn--mint" href="contact.html">Request Quote ${ICONS.arrowRight}</a>
          <a class="btn btn--ghost" href="#spesifikasi">Lihat Spesifikasi</a>
        </div>
      </div>
      <div class="pd-hero__media reveal" data-delay="1" id="pdHeroMedia">
        ${images.length > 1 ? "" : productMediaInner(product)}
      </div>
    </div>

    <!-- Overview -->
    <div class="pd-section reveal">
      <div class="pd-section__head">
        <span class="eyebrow">Overview</span>
        <h2>Tentang produk</h2>
      </div>
      <div class="pd-overview">
        <p>${product.description}</p>
      </div>
    </div>

    <!-- Key Features (highlight cards) -->
    <div class="pd-section reveal">
      <div class="pd-section__head">
        <span class="eyebrow">Key Features</span>
        <h2>Sorotan utama</h2>
      </div>
      <div class="kf-grid">${featuresHTML}</div>
    </div>

    <!-- Full specifications (full width, below Key Features) -->
    <div class="pd-section reveal" id="spesifikasi">
      <div class="detail__specs">
        <h4>Spesifikasi Lengkap</h4>
        <ul>${specsHTML}</ul>
      </div>
    </div>

    <!-- CTA (paling bawah, setelah spesifikasi) -->
    <div class="pd-section reveal">
      <div class="detail__cta">
        <span class="hero__grid-bg"></span>
        <h3>Tertarik dengan produk ini?</h3>
        <p>Hubungi tim kami untuk informasi ketersediaan, dokumentasi, dan penawaran harga.</p>
        <div class="detail__cta-actions">
          <a class="btn btn--mint" href="contact.html">Request Quote ${ICONS.arrowRight}</a>
          <a class="btn btn--light" href="products.html">Lihat Produk Lain</a>
        </div>
      </div>
    </div>`;

  /* ---------- Related products (same category) ---------- */
  const relatedWrap = document.getElementById("relatedGrid");
  if (relatedWrap) {
    const related = PRODUCTS.filter(
      (p) => p.category === product.category && p.id !== product.id
    ).slice(0, 3);

    const pool =
      related.length > 0
        ? related
        : PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

    relatedWrap.innerHTML = pool
      .map(
        (p, i) => `
        <article class="p-card reveal" data-delay="${i + 1}">
          <a class="p-card__media" href="product-detail.html?id=${p.id}" aria-label="${p.title}">
            <span class="p-card__cat">${getCategoryName(p.category)}</span>
            ${productMediaInner(p)}
          </a>
          <div class="p-card__body">
            <h3>${p.title}</h3>
            <p>${p.short}</p>
            <a class="p-card__link" href="product-detail.html?id=${p.id}">Lihat Detail ${ICONS.arrowRight}</a>
          </div>
        </article>`
      )
      .join("");
  }

  /* ---------- Image gallery slider (built via DOM, swipe-enabled) ---------- */
  if (images.length > 1) {
    const host = document.getElementById("pdHeroMedia");
    host.classList.add("pd-hero__media--gallery");

    const gallery = document.createElement("div");
    gallery.className = "pd-gallery";
    gallery.tabIndex = 0;

    const viewport = document.createElement("div");
    viewport.className = "pd-gallery__viewport";

    const track = document.createElement("div");
    track.className = "pd-gallery__track";

    images.forEach((src, i) => {
      const slide = document.createElement("div");
      slide.className = "pd-gallery__slide";
      const img = document.createElement("img");
      img.src = src;
      img.alt = `${product.title} — foto ${i + 1}`;
      if (i > 0) img.loading = "lazy";
      slide.appendChild(img);
      track.appendChild(slide);
    });

    const prev = document.createElement("button");
    prev.className = "pd-gallery__nav pd-gallery__nav--prev";
    prev.setAttribute("aria-label", "Sebelumnya");
    prev.innerHTML = ICONS.chevronLeft;

    const next = document.createElement("button");
    next.className = "pd-gallery__nav pd-gallery__nav--next";
    next.setAttribute("aria-label", "Berikutnya");
    next.innerHTML = ICONS.chevronRight;

    const dotsWrap = document.createElement("div");
    dotsWrap.className = "pd-gallery__dots";

    const thumbsWrap = document.createElement("div");
    thumbsWrap.className = "pd-gallery__thumbs";

    const dots = [];
    const thumbs = [];
    images.forEach((src, i) => {
      const dot = document.createElement("button");
      dot.className = "pd-gallery__dot" + (i === 0 ? " active" : "");
      dot.setAttribute("aria-label", `Foto ${i + 1}`);
      dot.addEventListener("click", () => goTo(i));
      dotsWrap.appendChild(dot);
      dots.push(dot);

      const thumb = document.createElement("button");
      thumb.className = "pd-gallery__thumb" + (i === 0 ? " active" : "");
      const tImg = document.createElement("img");
      tImg.src = src;
      tImg.alt = "";
      tImg.loading = "lazy";
      thumb.appendChild(tImg);
      thumb.addEventListener("click", () => goTo(i));
      thumbsWrap.appendChild(thumb);
      thumbs.push(thumb);
    });

    viewport.appendChild(track);
    viewport.appendChild(prev);
    viewport.appendChild(next);
    gallery.appendChild(viewport);
    gallery.appendChild(dotsWrap);
    gallery.appendChild(thumbsWrap);
    host.appendChild(gallery);

    let index = 0;
    const total = images.length;

    function goTo(i) {
      index = (i + total) % total;
      track.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach((d, k) => d.classList.toggle("active", k === index));
      thumbs.forEach((t, k) => t.classList.toggle("active", k === index));
    }

    prev.addEventListener("click", () => goTo(index - 1));
    next.addEventListener("click", () => goTo(index + 1));
    gallery.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") goTo(index - 1);
      if (e.key === "ArrowRight") goTo(index + 1);
    });

    // swipe / drag
    let startX = 0;
    let dragging = false;
    const start = (x) => {
      startX = x;
      dragging = true;
    };
    const end = (x) => {
      if (!dragging) return;
      const dx = x - startX;
      if (Math.abs(dx) > 45) goTo(index + (dx < 0 ? 1 : -1));
      dragging = false;
    };
    viewport.addEventListener("touchstart", (e) => start(e.touches[0].clientX), { passive: true });
    viewport.addEventListener("touchend", (e) => end(e.changedTouches[0].clientX));
    viewport.addEventListener("mousedown", (e) => start(e.clientX));
    window.addEventListener("mouseup", (e) => end(e.clientX));
  }

  /* ---------- Reveal injected content ---------- */
  const els = document.querySelectorAll(".reveal");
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
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
  } else {
    els.forEach((el) => el.classList.add("in"));
  }
})();
