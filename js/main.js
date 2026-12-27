/* ==========================================================================
   WEB DATA HOSTING - MAIN JAVASCRIPT
   Central config loader, mobile navigation, dynamic footer year,
   template filtering, InstaPay handle copy, contact form, and USD/EGP toggle.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initSiteConfig();
  initMobileNav();
  initDynamicYear();
  initTemplateFilters();
  initCopyHandle();
  initContactForm();
  initCurrencySwitcher();
});

/* === 1. CENTRAL CONFIG & SECURE LINK INJECTOR === */
function initSiteConfig() {
  if (typeof SITE_CONFIG === "undefined") return;

  const fullEmail = `${SITE_CONFIG.emailUser}@${SITE_CONFIG.emailDomain}`;
  const whatsappUrl = `https://wa.me{SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(SITE_CONFIG.whatsappDefaultMsg)}`;

  const linkMap = {
    email: { href: `mailto:${fullEmail}`, text: fullEmail, external: false },
    whatsapp: { href: whatsappUrl, text: "@webdatahosting", external: true },
    vk: { href: SITE_CONFIG.vkUrl, text: `VK: ${SITE_CONFIG.vkHandle}`, external: true },
    instagram: { href: SITE_CONFIG.instagramUrl, text: `Instagram: ${SITE_CONFIG.instagramHandle}`, external: true }
  };

  document.querySelectorAll("[data-link]").forEach((el) => {
    const key = el.dataset.link;
    const item = linkMap[key];
    if (!item) return;

    el.href = item.href;
    if (!el.textContent.trim()) {
      el.textContent = item.text;
    }
    if (item.external) {
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    }
  });

  document.querySelectorAll('[data-text="instapay"]').forEach((el) => {
    el.textContent = SITE_CONFIG.instapayHandle;
  });

  document.querySelectorAll('[data-copy-config="instapay"]').forEach((btn) => {
    btn.dataset.copy = SITE_CONFIG.instapayHandle;
  });

  const mapFrame = document.querySelector('[data-map="location"]');
  if (mapFrame && SITE_CONFIG.googleMapEmbedUrl) {
    mapFrame.src = SITE_CONFIG.googleMapEmbedUrl;
  }
}

/* === 2. MOBILE NAVIGATION TOGGLE === */
function initMobileNav() {
  const toggleBtn = document.querySelector(".mobile-nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (!toggleBtn || !nav) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

/* === 3. AUTO-UPDATE FOOTER YEAR === */
function initDynamicYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* === 4. TEMPLATES CATEGORY FILTER === */
function initTemplateFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".template-card");
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      cards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !matches);
      });
    });
  });
}

/* === 5. INSTAPAY COPY HANDLE BUTTON === */
function initCopyHandle() {
  const copyButtons = document.querySelectorAll(".copy-btn");
  if (!copyButtons.length) return;

  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const textToCopy = btn.dataset.copy;
      const originalText = btn.textContent;

      try {
        await navigator.clipboard.writeText(textToCopy);
        btn.textContent = "Copied!";
        setTimeout(() => {
          btn.textContent = originalText;
        }, 2000);
      } catch {
        btn.textContent = textToCopy;
      }
    });
  });
}

/* === 6. CONTACT FORM & URL PRE-FILL === */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const feedback = document.getElementById("form-feedback");
  const messageField = document.getElementById("message");
  const serviceField = document.getElementById("service");

  const params = new URLSearchParams(window.location.search);
  const selectedTemplate = params.get("template");
  const selectedPlan = params.get("plan");

  if (selectedTemplate && messageField) {
    serviceField.value = "Template Customization";
    messageField.value = `Hello Web Data Hosting, I would like to request a website using the "${selectedTemplate}" theme.`;
  } else if (selectedPlan && messageField) {
    serviceField.value = "Web Hosting Only";
    messageField.value = `Hello Web Data Hosting, I am interested in the ${selectedPlan.toUpperCase()} hosting plan.`;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("full-name").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = serviceField.value;
    const message = messageField.value.trim();

    if (!name || !email || !message) {
      feedback.className = "form-feedback error";
      feedback.textContent = "Please fill in your name, email address, and message.";
      return;
    }

    const targetEmail = typeof SITE_CONFIG !== "undefined"
      ? `${SITE_CONFIG.emailUser}@${SITE_CONFIG.emailDomain}`
      : "webdatahosting@mail.ru";

    const subject = encodeURIComponent(`[Web Data Hosting] ${service} - ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}`);
    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;

    feedback.className = "form-feedback success";
    feedback.textContent = `Your email client has been opened to send your inquiry to ${targetEmail}.`;
    form.reset();
  });
}

/* === 7. USD / EGP CURRENCY SWITCHER === */
function initCurrencySwitcher() {
  const buttons = document.querySelectorAll(".currency-btn");
  const amounts = document.querySelectorAll(".price .amount");
  const symbols = document.querySelectorAll(".price [data-symbol]");
  if (!buttons.length || !amounts.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const isEGP = btn.dataset.currency === "EGP";
      symbols.forEach((sym) => {
        sym.textContent = isEGP ? "EGP " : "$";
      });
      amounts.forEach((amt) => {
        amt.textContent = isEGP ? amt.dataset.egp : amt.dataset.usd;
      });
    });
  });
}
