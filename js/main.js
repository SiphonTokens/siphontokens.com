/* SiphonTokens — site behaviour. Content lives in data.js. */

(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const ICON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.2-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z"/></svg>';
  const ICON_ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  /* ---------- nav ---------- */
  const toggle = $(".nav-toggle");
  const links = $(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  const here = location.pathname.split("/").pop() || "index.html";
  $$(".nav-links a[href]").forEach((a) => {
    const target = a.getAttribute("href");
    if (target === here || (here === "" && target === "index.html")) a.setAttribute("aria-current", "page");
  });

  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  if (typeof SITE !== "undefined") {
    $$("[data-youtube]").forEach((a) => (a.href = SITE.youtube));
  }

  /* ---------- videos ---------- */
  // Uploads pulled from YouTube automatically (js/videos-auto.js), with any tweaks from VIDEOS in data.js.
  const ALL_VIDEOS = (() => {
    const manual = typeof VIDEOS !== "undefined" ? VIDEOS : [];
    const auto = typeof AUTO_VIDEOS !== "undefined" ? AUTO_VIDEOS : [];
    const tweaks = new Map(manual.filter((v) => v.id).map((v) => [v.id, v]));
    const fromYouTube = auto.map((v) => ({ category: "Lessons", ...v, ...(tweaks.get(v.id) || {}) }));
    const autoIds = new Set(auto.map((v) => v.id));
    const extra = manual.filter((v) => !v.id || !autoIds.has(v.id));
    return [...fromYouTube, ...extra].filter((v) => !v.hide);
  })();
  const shortDate = (iso) => {
    const d = iso ? new Date(iso) : null;
    return d && !isNaN(d) ? d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) : "";
  };

  function videoCard(v) {
    const live = Boolean(v.id);
    const thumb = live
      ? `<div class="video-thumb">
           <img src="https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/hqdefault.jpg" alt="" loading="lazy">
           <div class="play"><span>${ICON_PLAY}</span></div>
           ${v.duration ? `<span class="duration">${esc(v.duration)}</span>` : ""}
         </div>`
      : `<div class="video-thumb placeholder">
           <span class="badge">Coming soon</span>
           <img src="assets/logo-160.png" alt="" loading="lazy">
         </div>`;
    const body = `<div class="video-body">
        <div class="video-meta"><span>${esc(v.category)}</span>${v.level ? `<span class="level">· ${esc(v.level)}</span>` : ""}${shortDate(v.published) ? `<span class="level">· ${esc(shortDate(v.published))}</span>` : ""}</div>
        <h3>${esc(v.title)}</h3>
        <p>${esc(v.description)}</p>
      </div>`;
    return live
      ? `<button type="button" class="video-card" data-video="${esc(v.id)}" data-title="${esc(v.title)}">${thumb}${body}</button>`
      : `<article class="video-card">${thumb}${body}</article>`;
  }

  const comingSoon = (title, text, withSubscribe) =>
    `<div class="empty-state">
       <h3>${title}</h3>
       <p>${text}</p>
       ${withSubscribe && typeof SITE !== "undefined"
         ? `<a class="btn btn-youtube" href="${esc(SITE.youtube)}" target="_blank" rel="noopener">Subscribe on YouTube</a>`
         : ""}
     </div>`;

  function renderVideos(container, list) {
    if (!ALL_VIDEOS.length) {
      container.innerHTML = comingSoon("Videos coming soon", "Our first lessons are on the way.<br>Subscribe so you don't miss them.", true);
      return;
    }
    container.innerHTML = list.length
      ? list.map(videoCard).join("")
      : `<div class="empty-state">No videos match that yet.<br>Try another topic.</div>`;
  }

  // Home page: latest 3
  const latest = $("#latest-videos");
  if (latest) renderVideos(latest, ALL_VIDEOS.slice(0, 3));

  // Videos page: filters + search
  const library = $("#video-library");
  if (library) {
    const filterBox = $("#video-filters");
    const search = $("#video-search");
    if (!ALL_VIDEOS.length) filterBox.closest(".toolbar").hidden = true;
    const cats = ["All", ...new Set(ALL_VIDEOS.map((v) => v.category).filter(Boolean))];
    let active = "All";

    filterBox.innerHTML = cats
      .map((c) => `<button type="button" class="filter${c === "All" ? " active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`)
      .join("");

    const apply = () => {
      const q = (search.value || "").trim().toLowerCase();
      const list = ALL_VIDEOS.filter((v) => {
        if (active !== "All" && v.category !== active) return false;
        if (!q) return true;
        return [v.title, v.description, v.category, v.level].join(" ").toLowerCase().includes(q);
      });
      renderVideos(library, list);
    };

    filterBox.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter");
      if (!btn) return;
      active = btn.dataset.cat;
      $$(".filter", filterBox).forEach((b) => b.classList.toggle("active", b === btn));
      apply();
    });
    search.addEventListener("input", apply);
    apply();
  }

  /* ---------- video modal ---------- */
  const modal = $("#video-modal");
  if (modal) {
    const frame = $(".modal-frame", modal);
    const title = $(".modal-title", modal);
    let lastFocus = null;

    const open = (id, t) => {
      lastFocus = document.activeElement;
      frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0"
        title="${esc(t)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
      title.textContent = t;
      modal.classList.add("open");
      document.body.style.overflow = "hidden";
      $(".modal-close", modal).focus();
    };
    const close = () => {
      modal.classList.remove("open");
      frame.innerHTML = "";
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
    };

    document.addEventListener("click", (e) => {
      const card = e.target.closest("[data-video]");
      if (card) return open(card.dataset.video, card.dataset.title || "");
      if (e.target === modal || e.target.closest(".modal-close")) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) close();
    });
  }

  /* ---------- store ---------- */
  function productCard(p) {
    const affiliate = p.type === "affiliate";
    const initials = p.name.split(/\s+/).filter((w) => /^[A-Za-z]/.test(w)).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
    const button = p.link
      ? `<a class="btn ${affiliate ? "btn-ghost" : "btn-primary"}" href="${esc(p.link)}" target="_blank" rel="${affiliate ? "sponsored noopener" : "noopener"}">${esc(p.cta || "Get it")} ${ICON_ARROW}</a>`
      : `<span class="btn btn-ghost is-disabled" aria-disabled="true">Coming soon</span>`;
    return `<article class="card product${affiliate ? " affiliate" : ""}">
      <div class="product-top">
        <div class="product-icon" aria-hidden="true">${esc(initials)}</div>
        <span class="product-tag">${affiliate ? "Recommended" : "SiphonTokens"}</span>
      </div>
      <div>
        <h3>${esc(p.name)}</h3>
        ${p.tagline ? `<p class="tagline">${esc(p.tagline)}</p>` : ""}
      </div>
      <p class="desc">${esc(p.description)}</p>
      ${p.features && p.features.length ? `<ul>${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
      <div class="product-foot">
        <div class="price">${esc(p.price)}${p.priceNote ? `<small>${esc(p.priceNote)}</small>` : ""}</div>
        ${button}
      </div>
    </article>`;
  }

  const featured = $("#featured-products");
  if (featured && typeof PRODUCTS !== "undefined") {
    const picks = PRODUCTS.filter((p) => p.featured).slice(0, 3);
    featured.innerHTML = picks.length
      ? picks.map(productCard).join("")
      : comingSoon("Store opening soon", "Our tools and software are in the works.<br>Check back soon.", false);
  }

  const store = $("#store-grid");
  if (store && typeof PRODUCTS !== "undefined") {
    const tabs = $("#store-filters");
    if (!PRODUCTS.length) tabs.closest(".toolbar").hidden = true;
    const disclosure = $(".disclosure");
    if (disclosure && !PRODUCTS.some((p) => p.type === "affiliate")) disclosure.hidden = true;
    const render = (type) => {
      const list = type === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.type === type);
      store.innerHTML = list.length
        ? list.map(productCard).join("")
        : PRODUCTS.length
          ? `<div class="empty-state">Nothing here yet.<br>Check back soon.</div>`
          : comingSoon("Store opening soon", "Our tools and software are in the works.<br>Check back soon.", false);
    };
    tabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter");
      if (!btn) return;
      $$(".filter", tabs).forEach((b) => b.classList.toggle("active", b === btn));
      render(btn.dataset.type);
    });
    render("all");
  }

  /* ---------- copy email ---------- */
  $$("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        const old = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => (btn.textContent = old), 1600);
      } catch (_) {
        location.href = "mailto:" + btn.dataset.copy;
      }
    });
  });

  /* ---------- reveal on scroll ---------- */
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      }),
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }
})();
