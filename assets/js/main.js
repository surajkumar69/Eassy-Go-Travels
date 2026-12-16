/* ==========================================================================
   EASSY GO TRAVELS - Interactive Static Site Controller
   ========================================================================== */

(function () {
  "use strict";

  const data = window.EASSY_GO_DATA;
  if (!data) return;

  const WA_BASE = `https://wa.me/${data.business.whatsappNumber}`;

  function waUrl(message) {
    return `${WA_BASE}?text=${encodeURIComponent(message)}`;
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function iconSvg(name) {
    const attrs =
      'viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
    const map = {
      whatsapp: `<svg ${attrs}><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
      passport: `<svg ${attrs}><rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 17h6"/></svg>`,
      visa: `<svg ${attrs}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="m9 15 2 2 4-4"/></svg>`,
      forex: `<svg ${attrs}><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>`,
      luggage: `<svg ${attrs}><rect x="6" y="7" width="12" height="14" rx="2"/><path d="M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/></svg>`,
      cruise: `<svg ${attrs}><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/><path d="M10 10V4h4v6"/></svg>`,
      hotel: `<svg ${attrs}><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>`,
      plane: `<svg ${attrs}><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>`,
      globe: `<svg ${attrs}><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
      map: `<svg ${attrs}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
      compass: `<svg ${attrs}><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
      mountain: `<svg ${attrs}><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>`,
      student: `<svg ${attrs}><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
      heart: `<svg ${attrs}><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
      check: `<svg ${attrs}><polyline points="20 6 9 17 4 12"/></svg>`,
      star: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
      arrow: `<svg ${attrs}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`
    };
    return map[name] || map.globe;
  }

  /* ---------- Sticky Header & Mobile Menu ---------- */
  function initMobileNav() {
    const header = document.querySelector(".site-header");
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-drawer");

    if (header) {
      const updateScrolled = () => {
        header.classList.toggle("scrolled", window.scrollY > 10);
      };
      updateScrolled();
      window.addEventListener("scroll", updateScrolled, { passive: true });
    }

    if (!toggleBtn || !drawer) return;

    const closeDrawer = () => {
      drawer.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", "false");
    };

    toggleBtn.addEventListener("click", () => {
      const isOpen = drawer.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDrawer();
    });

    document.addEventListener("click", (e) => {
      if (header && !header.contains(e.target)) closeDrawer();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024) closeDrawer();
    });
  }

  /* ---------- Hero Slideshow ---------- */
  function initHeroSlides() {
    const slides = Array.from(document.querySelectorAll(".hero-slide"));
    const dots = Array.from(document.querySelectorAll(".hero-dot"));
    if (slides.length <= 1) return;

    let current = 0;
    let timer = null;

    function showSlide(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("active", i === current));
      dots.forEach((d, i) => d.classList.toggle("active", i === current));
    }

    function startTimer() {
      stopTimer();
      timer = setInterval(() => showSlide(current + 1), 5500);
    }

    function stopTimer() {
      if (timer) clearInterval(timer);
    }

    dots.forEach((dot, idx) => {
      dot.addEventListener("click", () => {
        showSlide(idx);
        startTimer();
      });
    });

    startTimer();
  }

  /* ---------- Services Renderer ---------- */
  function initServices() {
    const grid = document.getElementById("services-grid");
    if (!grid) return;

    const filterBtns = Array.from(
      document.querySelectorAll('[data-filter-group="services"]')
    );

    function render(category) {
      const items =
        !category || category === "All"
          ? data.services
          : data.services.filter((s) => s.category === category);

      grid.innerHTML = items
        .map((service) => {
          const msg = `Hello EASSY GO TRAVELS, I would like to enquire about your "${service.title}" service. Please share details.`;
          return `
            <article class="card">
              <div class="card-media">
                <img src="${escapeHtml(service.image)}" alt="${escapeHtml(service.title)} – EASSY GO TRAVELS" loading="lazy" />
                <span class="card-tag">${escapeHtml(service.category)}</span>
              </div>
              <div class="card-body">
                <div class="card-title-row">
                  <span class="service-icon-badge">${iconSvg(service.icon)}</span>
                  <h3 class="card-title">${escapeHtml(service.title)}</h3>
                </div>
                <p class="card-desc">${escapeHtml(service.shortDescription)}</p>
                <div class="card-actions">
                  <a href="${waUrl(msg)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
                    ${iconSvg("whatsapp")} Enquire Now
                  </a>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        render(btn.getAttribute("data-filter-value"));
      });
    });

    render("All");
  }

  /* ---------- Destinations Renderer ---------- */
  function initDestinations() {
    const grid = document.getElementById("destinations-grid");
    if (!grid) return;

    const filterBtns = Array.from(
      document.querySelectorAll('[data-filter-group="destinations"]')
    );

    function render(region) {
      const items =
        !region || region === "All"
          ? data.destinations
          : data.destinations.filter((d) => d.region === region);

      grid.innerHTML = items
        .map((dest) => {
          const waMsg = `Hello EASSY GO TRAVELS, I would like to explore holiday packages for ${dest.name}. Please share options.`;
          return `
            <article class="card">
              <div class="card-media">
                <img src="${escapeHtml(dest.image)}" alt="${escapeHtml(dest.name)} travel destination – EASSY GO TRAVELS" loading="lazy" />
                <span class="card-tag ${dest.region === "International" ? "sky" : ""}">${escapeHtml(dest.region)}</span>
              </div>
              <div class="card-body">
                <h3 class="card-title" style="margin-bottom: 0.45rem;">${escapeHtml(dest.name)}</h3>
                <p class="card-desc">${escapeHtml(dest.shortDescription)}</p>
                <div class="card-actions">
                  <a href="packages.html?destination=${encodeURIComponent(dest.slug)}" class="btn btn-royal btn-sm">
                    Explore Package ${iconSvg("arrow")}
                  </a>
                  <a href="${waUrl(waMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-royal btn-sm" aria-label="WhatsApp enquiry for ${escapeHtml(dest.name)}">
                    ${iconSvg("whatsapp")} Enquire
                  </a>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        render(btn.getAttribute("data-filter-value"));
      });
    });

    const params = new URLSearchParams(window.location.search);
    const initialRegion = params.get("region");
    if (initialRegion === "India" || initialRegion === "International") {
      filterBtns.forEach((b) =>
        b.classList.toggle(
          "active",
          b.getAttribute("data-filter-value") === initialRegion
        )
      );
      render(initialRegion);
    } else {
      render("All");
    }
  }

  /* ---------- Holiday Packages Renderer ---------- */
  function initPackages() {
    const grid = document.getElementById("packages-grid");
    if (!grid) return;

    const featuredOnly = grid.getAttribute("data-featured-only") === "true";
    const filterBtns = Array.from(
      document.querySelectorAll('[data-filter-group="packages"]')
    );
    const filterNote = document.getElementById("packages-filter-note");
    const params = new URLSearchParams(window.location.search);
    let destinationFilter = params.get("destination") || "";

    function render(category) {
      let items = featuredOnly
        ? data.packages.filter((p) => p.featured)
        : data.packages.slice();

      if (destinationFilter) {
        const matched = items.filter(
          (p) =>
            p.destinationSlug.toLowerCase() === destinationFilter.toLowerCase() ||
            p.destinationName.toLowerCase().includes(destinationFilter.toLowerCase())
        );
        if (matched.length > 0) {
          items = matched;
        }
        if (filterNote) {
          filterNote.innerHTML = `Showing packages for <strong>${escapeHtml(destinationFilter)}</strong> &nbsp;·&nbsp; <a href="packages.html" style="color: var(--royal-800); text-decoration: underline;">View all packages</a>`;
          filterNote.style.display = "block";
        }
      } else if (filterNote) {
        filterNote.style.display = "none";
      }

      if (category && category !== "All") {
        items = items.filter((p) => p.category === category);
      }

      if (items.length === 0) {
        grid.innerHTML = `
          <div class="card" style="grid-column: 1 / -1; padding: 2rem; text-align: center;">
            <h3 class="card-title">Custom Package Available</h3>
            <p class="card-desc" style="max-width: 560px; margin: 0.5rem auto 1rem;">
              No pre-listed package matched that exact filter, but our team can customize any domestic or international itinerary for you.
            </p>
            <div>
              <a href="${waUrl("Hello EASSY GO TRAVELS, I would like a customized holiday package.")}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
                ${iconSvg("whatsapp")} Request Custom Package
              </a>
            </div>
          </div>
        `;
        return;
      }

      grid.innerHTML = items
        .map((pkg) => {
          const waMsg = `Hello EASSY GO TRAVELS, I am interested in the "${pkg.title}" (${pkg.duration}) holiday package. Please share itinerary details and price.`;
          const highlightsHtml = pkg.highlights
            .map((h) => `<li>${iconSvg("check")}<span>${escapeHtml(h)}</span></li>`)
            .join("");
          const hasItinerary = Array.isArray(pkg.fullItinerary) && pkg.fullItinerary.length > 0;

          return `
            <article class="card">
              <div class="card-media">
                <img src="${escapeHtml(pkg.image)}" alt="${escapeHtml(pkg.title)} – ${escapeHtml(pkg.destinationName)}" loading="lazy" />
                <span class="card-tag ${pkg.region === "International" ? "sky" : ""}">${escapeHtml(pkg.category)}</span>
              </div>
              <div class="card-body">
                <div class="card-meta-row">
                  <span>${escapeHtml(pkg.duration)}</span>
                  <span class="price-badge">${escapeHtml(pkg.priceLabel || "Contact for Price")}</span>
                </div>
                <h3 class="card-title" style="margin-bottom: 0.5rem;">${escapeHtml(pkg.title)}</h3>
                <p class="card-desc">${escapeHtml(pkg.shortItinerary)}</p>
                <ul class="highlights-list">${highlightsHtml}</ul>
                <div class="card-actions">
                  ${
                    hasItinerary
                      ? `<button type="button" class="btn btn-outline-royal btn-sm view-itinerary-btn" data-pkg-id="${escapeHtml(pkg.id)}">View Itinerary</button>`
                      : ""
                  }
                  <a href="${waUrl(waMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
                    ${iconSvg("whatsapp")} Enquire on WhatsApp
                  </a>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      grid.querySelectorAll(".view-itinerary-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const pkgId = btn.getAttribute("data-pkg-id");
          const pkg = data.packages.find((p) => p.id === pkgId);
          if (pkg) openItineraryModal(pkg);
        });
      });
    }

    function ensureItineraryModal() {
      let modal = document.getElementById("itinerary-modal");
      if (modal) return modal;
      modal = document.createElement("div");
      modal.id = "itinerary-modal";
      modal.className = "itinerary-modal";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-hidden", "true");
      modal.innerHTML = `
        <div class="itinerary-modal-card">
          <div class="itinerary-modal-head">
            <span id="itinerary-modal-meta" style="font-size:0.78rem;font-weight:700;color:#bae6fd;text-transform:uppercase;letter-spacing:0.06em;"></span>
            <h3 id="itinerary-modal-title"></h3>
            <span id="itinerary-modal-sub" style="font-size:0.86rem;color:#e0f2fe;"></span>
            <button type="button" id="itinerary-modal-close" class="lightbox-close" aria-label="Close itinerary modal">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
          <div id="itinerary-modal-body" class="itinerary-modal-body"></div>
          <div class="itinerary-modal-foot">
            <span class="price-badge" id="itinerary-modal-price">Contact for Price</span>
            <a id="itinerary-modal-wa" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
              ${iconSvg("whatsapp")} Enquire This Package on WhatsApp
            </a>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      const close = () => {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
      };
      modal.querySelector("#itinerary-modal-close").addEventListener("click", close);
      modal.addEventListener("click", (e) => {
        if (e.target === modal) close();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") close();
      });
      return modal;
    }

    function openItineraryModal(pkg) {
      const modal = ensureItineraryModal();
      modal.querySelector("#itinerary-modal-meta").textContent = `${pkg.category} · ${pkg.duration}`;
      modal.querySelector("#itinerary-modal-title").textContent = pkg.title;
      modal.querySelector("#itinerary-modal-sub").textContent = pkg.destinationName;
      modal.querySelector("#itinerary-modal-price").textContent = pkg.priceLabel || "Contact for Price";

      const waMsg = `Hello EASSY GO TRAVELS, I am interested in the "${pkg.title}" (${pkg.duration}) package. Please share pricing and booking details.`;
      modal.querySelector("#itinerary-modal-wa").href = waUrl(waMsg);

      const daysHtml = (pkg.fullItinerary || [])
        .map(
          (step) => `
            <div class="itinerary-day-card">
              <span class="itinerary-day-badge">${escapeHtml(step.day)}</span>
              <h4>${escapeHtml(step.title)}</h4>
              <p>${escapeHtml(step.description)}</p>
            </div>
          `
        )
        .join("");

      const notesHtml =
        Array.isArray(pkg.itineraryNotes) && pkg.itineraryNotes.length > 0
          ? `
            <div class="itinerary-notes-box">
              <strong>Important Notes &amp; Exclusions</strong>
              <ul>
                ${pkg.itineraryNotes.map((n) => `<li>${escapeHtml(n)}</li>`).join("")}
              </ul>
            </div>
          `
          : "";

      modal.querySelector("#itinerary-modal-body").innerHTML = daysHtml + notesHtml;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        destinationFilter = "";
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        render(btn.getAttribute("data-filter-value"));
      });
    });

    render("All");
  }

  /* ---------- Customer Testimonials & Feedback ---------- */
  function initTestimonials() {
    const grid = document.getElementById("reviews-grid");
    if (grid) {
      const reviews = Array.isArray(data.testimonials) ? data.testimonials : [];
      if (reviews.length > 0) {
        grid.innerHTML = reviews
          .map((item) => {
            const stars = Array.from({ length: item.rating || 5 })
              .map(() => iconSvg("star"))
              .join("");
            return `
              <article class="review-card">
                <div class="stars-row" aria-label="${item.rating || 5} out of 5 stars">${stars}</div>
                <p style="margin: 0; color: var(--ink-700); font-size: 0.94rem;">"${escapeHtml(item.reviewText)}"</p>
                <div style="margin-top: auto; padding-top: 0.75rem; border-top: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; gap: 0.5rem;">
                  <div>
                    <strong style="display: block; font-size: 0.92rem;">${escapeHtml(item.customerName)}</strong>
                    <span style="font-size: 0.78rem; color: var(--ink-500);">${escapeHtml(item.serviceUsed)}</span>
                  </div>
                  <span style="font-size: 0.76rem; color: var(--ink-500);">${escapeHtml(item.date)}</span>
                </div>
              </article>
            `;
          })
          .join("");
      } else {
        const placeholders = [
          {
            label: "Placeholder Layout — Awaiting Verified Review",
            service: "International Holiday Packages",
            note: "Genuine customer feedback about international holiday planning and coordination will appear here once shared by our travellers."
          },
          {
            label: "Placeholder Layout — Awaiting Verified Review",
            service: "Flight & Hotel Bookings",
            note: "Verified traveller experiences regarding flight reservations, resort stays, and travel support will be published here."
          },
          {
            label: "Placeholder Layout — Awaiting Verified Review",
            service: "Passport & Tourist Visa Assistance",
            note: "Authentic reviews from customers assisted with passports, tourist visas, and forex services will be showcased here."
          }
        ];

        grid.innerHTML = placeholders
          .map(
            (p) => `
              <article class="review-card placeholder-card">
                <span class="placeholder-badge">${escapeHtml(p.label)}</span>
                <p style="margin: 0; color: var(--ink-600); font-size: 0.92rem;">${escapeHtml(p.note)}</p>
                <div style="margin-top: auto; padding-top: 0.75rem; border-top: 1px dashed #cbd5e1; font-size: 0.8rem; color: var(--royal-800); font-weight: 600;">
                  Service Category: ${escapeHtml(p.service)}
                </div>
              </article>
            `
          )
          .join("");
      }
    }

    // Google Review Button
    const googleBtn = document.getElementById("google-review-btn");
    const googleNote = document.getElementById("google-review-note");
    if (googleBtn) {
      const url = (data.business.googleReviewUrl || "").trim();
      if (url) {
        googleBtn.setAttribute("href", url);
        googleBtn.setAttribute("target", "_blank");
        googleBtn.setAttribute("rel", "noopener noreferrer");
      } else {
        googleBtn.addEventListener("click", (e) => {
          e.preventDefault();
          if (googleNote) {
            googleNote.textContent =
              "Official Google Review link will be enabled once the Google Business Profile URL is added. You can share your feedback directly via WhatsApp in the meantime!";
            googleNote.style.color = "var(--royal-800)";
            googleNote.style.fontWeight = "600";
          }
        });
      }
    }
  }

  /* ---------- Gallery & Lightbox ---------- */
  function initGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;

    const filterBtns = Array.from(
      document.querySelectorAll('[data-filter-group="gallery"]')
    );
    const lightbox = document.getElementById("gallery-lightbox");
    const lbImg = document.getElementById("lightbox-img");
    const lbTitle = document.getElementById("lightbox-title");
    const lbLocation = document.getElementById("lightbox-location");
    const lbClose = document.getElementById("lightbox-close");

    function openLightbox(item) {
      if (!lightbox || !lbImg) return;
      lbImg.src = item.image;
      lbImg.alt = item.alt || item.title;
      if (lbTitle) lbTitle.textContent = item.title;
      if (lbLocation) lbLocation.textContent = `${item.location} · ${item.category}`;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
    }

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lightbox) {
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });

    function render(category) {
      const items =
        !category || category === "All"
          ? data.gallery
          : data.gallery.filter((g) => g.category === category);

      grid.innerHTML = items
        .map(
          (g, idx) => `
            <button type="button" class="gallery-item" data-gallery-idx="${idx}" aria-label="View ${escapeHtml(g.title)} in lightbox">
              <img src="${escapeHtml(g.image)}" alt="${escapeHtml(g.alt)}" loading="lazy" />
              <div class="gallery-caption">
                <strong>${escapeHtml(g.title)}</strong>
                <span>${escapeHtml(g.location)} · ${escapeHtml(g.category)}</span>
              </div>
            </button>
          `
        )
        .join("");

      grid.querySelectorAll(".gallery-item").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = Number(btn.getAttribute("data-gallery-idx"));
          if (items[i]) openLightbox(items[i]);
        });
      });
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        render(btn.getAttribute("data-filter-value"));
      });
    });

    render("All");
  }

  /* ---------- Interactive Static Enquiry Forms ---------- */
  function initForms() {
    // 1. Hero Travel Enquiry Form
    const heroForm = document.getElementById("hero-enquiry-form");
    const heroFeedback = document.getElementById("hero-form-feedback");

    if (heroForm && heroFeedback) {
      heroForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(heroForm);
        const destination = String(fd.get("destination") || "").trim();
        const departureCity = String(fd.get("departureCity") || "").trim();
        const travelDate = String(fd.get("travelDate") || "").trim();
        const travellers = String(fd.get("travellers") || "2").trim();
        const travelType = String(fd.get("travelType") || "Holiday Package").trim();

        if (!destination || !departureCity) {
          heroFeedback.className = "form-feedback error show";
          heroFeedback.textContent =
            "Please enter both your preferred destination and departure city.";
          return;
        }

        const msg = [
          "Hello EASSY GO TRAVELS, I would like to enquire about a trip:",
          `• Destination: ${destination}`,
          `• Departure City: ${departureCity}`,
          `• Travel Date: ${travelDate || "Flexible"}`,
          `• Travellers: ${travellers}`,
          `• Travel Type: ${travelType}`,
          "Please share available options and assistance."
        ].join("\n");

        const link = waUrl(msg);
        heroFeedback.className = "form-feedback success show";
        heroFeedback.innerHTML = `
          <strong>Enquiry Ready!</strong> Click below to send your details directly to our travel desk on WhatsApp:
          <div style="margin-top: 0.65rem; display: flex; flex-wrap: wrap; gap: 0.5rem;">
            <a href="${link}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
              ${iconSvg("whatsapp")} Send Enquiry on WhatsApp
            </a>
          </div>
        `;
        window.open(link, "_blank", "noopener,noreferrer");
      });
    }

    // 2. Contact Page / Section Enquiry Form
    const contactForm = document.getElementById("contact-enquiry-form");
    const contactFeedback = document.getElementById("contact-form-feedback");

    if (contactForm && contactFeedback) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(contactForm);
        const name = String(fd.get("name") || "").trim();
        const phone = String(fd.get("phone") || "").trim();
        const email = String(fd.get("email") || "").trim();
        const service = String(fd.get("service") || "Holiday Packages").trim();
        const message = String(fd.get("message") || "").trim();

        if (!name || !phone || !message) {
          contactFeedback.className = "form-feedback error show";
          contactFeedback.textContent =
            "Please fill in your name, phone number, and travel enquiry details.";
          return;
        }

        const fullMessage = [
          "Hello EASSY GO TRAVELS, I have a travel enquiry:",
          `• Name: ${name}`,
          `• Phone: ${phone}`,
          email ? `• Email: ${email}` : null,
          `• Service / Package: ${service}`,
          `• Message: ${message}`
        ]
          .filter(Boolean)
          .join("\n");

        const whatsappLink = waUrl(fullMessage);
        const mailtoLink = `mailto:${data.business.email}?subject=${encodeURIComponent(
          `Travel Enquiry: ${service} - ${name}`
        )}&body=${encodeURIComponent(fullMessage)}`;

        contactFeedback.className = "form-feedback success show";
        contactFeedback.innerHTML = `
          <strong>Thank you, ${escapeHtml(name)}!</strong> Choose how you would like to send your enquiry to EASSY GO TRAVELS:
          <div style="margin-top: 0.7rem; display: flex; flex-wrap: wrap; gap: 0.55rem;">
            <a href="${whatsappLink}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
              ${iconSvg("whatsapp")} Send via WhatsApp
            </a>
            <a href="${mailtoLink}" class="btn btn-outline-royal btn-sm">
              Send via Email
            </a>
          </div>
        `;
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initMobileNav();
    initHeroSlides();
    initServices();
    initDestinations();
    initPackages();
    initTestimonials();
    initGallery();
    initForms();
  });
})();
