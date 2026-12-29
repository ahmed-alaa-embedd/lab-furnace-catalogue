(() => {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const products = [
    {
      id: "muffle-furnace", name: "Muffle Furnace", category: "furnaces", categoryLabel: "FURNACE",
      image: "assets/muffle-furnace.svg", alt: "Illustration of a front-loading laboratory muffle furnace",
      summary: "Electric furnace family for high-temperature laboratory processes, ashing and material testing.",
      detail: "Muffle furnaces are used when samples need to be heated inside an insulated chamber. The right selection depends on the working temperature, chamber dimensions, sample load, heating profile and controller requirements."
    },
    {
      id: "Digital-hot-plate", name: "Digital hot plate", category: "heating", categoryLabel: "BENCHTOP HEATING",
      image: "assets/Digital-hot-plate.svg", alt: "Illustration of a laboratory electric digital hot plate",
      summary: "Bench-top surface heating for routine laboratory sample preparation and heating tasks with smart digital interface.",
      detail: "Hot plates are selected according to the required surface dimensions, temperature range, heating power, control method and the vessels used in the application. Confirm compatibility between the vessel and the selected heating surface."
    },
    {
      id: "hot-plate", name: "Laboratory Hot Plate", category: "heating", categoryLabel: "BENCHTOP HEATING",
      image: "assets/hot-plate.svg", alt: "Illustration of a laboratory electric hot plate",
      summary: "Bench-top surface heating for routine laboratory sample preparation and heating tasks.",
      detail: "Hot plates are selected according to the required surface dimensions, temperature range, heating power, control method and the vessels used in the application. Confirm compatibility between the vessel and the selected heating surface."
    },
    {
      id: "drying-oven", name: "Drying Oven", category: "ovens", categoryLabel: "OVEN",
      image: "assets/drying-oven.svg", alt: "Illustration of a laboratory drying oven",
      summary: "Enclosed heated chamber for drying, conditioning and temperature-controlled sample work.",
      detail: "Choose a drying oven based on chamber volume, temperature range, temperature uniformity, airflow arrangement, shelf layout and electrical supply. The required operating conditions should be confirmed before selecting a model."
    },
    {
      id: "heating-mantle", name: "Heating Mantle", category: "heating", categoryLabel: "BENCHTOP HEATING",
      image: "assets/heating-mantle.svg", alt: "Illustration of a laboratory heating mantle and flask",
      summary: "Heating support for compatible round-bottom laboratory flasks and vessels.",
      detail: "Heating mantles are normally selected by flask capacity, vessel geometry, heating control and operating requirements. Confirm the intended flask size and whether a separate controller is required."
    },
    {
      id: "water-bath", name: "Laboratory Water Bath", category: "ovens", categoryLabel: "BATH",
      image: "assets/water-bath.svg", alt: "Illustration of a laboratory thermostatic water bath",
      summary: "Temperature-controlled water bath for samples and vessels that require gentle, even heating.",
      detail: "Water baths can vary in bath capacity, temperature range, temperature stability, lid arrangement and circulation options. The bath size and vessel layout should match the intended application."
    }
  ];

  const grid = document.getElementById("product-grid");
  const searchInput = document.getElementById("product-search");
  const emptyState = document.getElementById("empty-state");
  const modal = document.getElementById("product-modal");
  const toast = document.getElementById("toast");
  let activeFilter = "all";
  let lastFocusedElement = null;
  let toastTimer = null;

  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  function applyBusinessConfig() {
    const brand = (config.brandName || "YOUR COMPANY").trim();
    document.querySelectorAll("[data-brand]").forEach((node) => node.textContent = brand);
    document.title = `${brand} | Laboratory Heating Equipment`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", `${brand} — laboratory electric heating equipment catalogue and quotation enquiries.`);

    const phoneDisplay = (config.phoneDisplay || "").trim();
    const email = (config.email || "").trim();
    document.querySelectorAll("[data-phone-display]").forEach((node) => node.textContent = phoneDisplay || "Add phone number in config.js");
    document.querySelectorAll("[data-email-display]").forEach((node) => node.textContent = email || "Add email address in config.js");
    document.getElementById("year").textContent = new Date().getFullYear();
  }

  function productCard(product) {
    return `
      <article class="product-card">
        <button class="product-image-button" type="button" data-open-product="${escapeHTML(product.id)}" aria-label="View ${escapeHTML(product.name)} details">
          <span class="product-image-bg"></span>
          <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.alt)}" loading="lazy">
          <span class="image-open-icon" aria-hidden="true">↗</span>
        </button>
        <div class="product-card-body">
          <div class="product-card-meta"><span>${escapeHTML(product.categoryLabel)}</span><span class="product-number">LAB / ${String(products.indexOf(product) + 1).padStart(2, "0")}</span></div>
          <h3>${escapeHTML(product.name)}</h3>
          <p>${escapeHTML(product.summary)}</p>
          <div class="product-card-footer">
            <button class="text-button" type="button" data-open-product="${escapeHTML(product.id)}">View details <span>↗</span></button>
            <span class="card-arrow" aria-hidden="true">→</span>
          </div>
        </div>
      </article>`;
  }

  function renderProducts() {
    const query = searchInput.value.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesFilter = activeFilter === "all" || product.category === activeFilter;
      const matchesQuery = !query || `${product.name} ${product.summary} ${product.detail} ${product.categoryLabel}`.toLowerCase().includes(query);
      return matchesFilter && matchesQuery;
    });
    grid.innerHTML = filtered.map(productCard).join("");
    emptyState.hidden = filtered.length > 0;
    grid.hidden = filtered.length === 0;
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 4200);
  }

  function openProduct(productId) {
    const product = products.find((item) => item.id === productId);
    if (!product) return;
    lastFocusedElement = document.activeElement;
    document.getElementById("modal-image").src = product.image;
    document.getElementById("modal-image").alt = product.alt;
    document.getElementById("modal-category").textContent = product.categoryLabel;
    document.getElementById("modal-title").textContent = product.name;
    document.getElementById("modal-description").textContent = product.detail;
    document.getElementById("modal-quote").dataset.product = product.name;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modal.querySelector(".modal-close").focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") lastFocusedElement.focus();
  }

  function getWhatsAppUrl(message) {
    const number = String(config.whatsappNumber || "").replace(/\D/g, "");
    if (!number) return null;
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  }

  function sendToWhatsApp(message) {
    const url = getWhatsAppUrl(message);
    if (!url) {
      showToast("Add your WhatsApp number in config.js before using enquiries.");
      return false;
    }
    window.open(url, "_blank", "noopener,noreferrer");
    return true;
  }

  document.querySelectorAll(".filter-chip").forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      document.querySelectorAll(".filter-chip").forEach((chip) => {
        const selected = chip === button;
        chip.classList.toggle("is-active", selected);
        chip.setAttribute("aria-pressed", String(selected));
      });
      renderProducts();
    });
  });

  searchInput.addEventListener("input", renderProducts);
  document.getElementById("clear-search").addEventListener("click", () => {
    searchInput.value = "";
    activeFilter = "all";
    document.querySelectorAll(".filter-chip").forEach((chip) => {
      const selected = chip.dataset.filter === "all";
      chip.classList.toggle("is-active", selected);
      chip.setAttribute("aria-pressed", String(selected));
    });
    renderProducts();
    searchInput.focus();
  });

  grid.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open-product]");
    if (trigger) openProduct(trigger.dataset.openProduct);
  });

  modal.querySelector(".modal-close").addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => { if (event.target === modal) closeModal(); });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
    if (event.key === "Tab" && !modal.hidden) {
      const focusable = [...modal.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])')];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  document.getElementById("modal-quote").addEventListener("click", (event) => {
    const productName = event.currentTarget.dataset.product || "Selected product";
    event.preventDefault();
    closeModal();
    document.getElementById("enquiry-product").value = productName;
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("enquiry-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const name = String(values.get("name") || "").trim();
    const phone = String(values.get("phone") || "").trim();
    const product = String(values.get("product") || "Not sure yet").trim();
    const message = String(values.get("message") || "").trim();
    const enquiry = [
      `Hello ${config.brandName || ""}, I would like to enquire about laboratory heating equipment.`,
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Equipment: ${product}`,
      `Application / requirements: ${message || "To be discussed"}`
    ].join("\n");
    if (sendToWhatsApp(enquiry)) {
      document.getElementById("form-feedback").textContent = "Your enquiry message has been prepared in WhatsApp. Review it and press Send there.";
      form.reset();
    } else {
      document.getElementById("form-feedback").textContent = "The form is ready, but the business WhatsApp number has not been configured yet.";
    }
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.getElementById("main-nav");
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    menuToggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
    mainNav.classList.toggle("is-open", !expanded);
  });
  mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }));

  applyBusinessConfig();
  renderProducts();
})();
