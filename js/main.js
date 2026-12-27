/* ==========================================================================
   WEB DATA HOSTING - MAIN JAVASCRIPT
   Modular scripts for navigation, template filtering, preview modal,
   InstaPay handle copying, contact form, and USD/EGP currency toggle.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initDynamicYear();
  initTemplateFilters();
  initPreviewModal();
  initCopyHandle();
  initContactForm();
  initCurrencySwitcher();
});

/* === 1. MOBILE NAVIGATION TOGGLE === */
function initMobileNav() {
  const toggleBtn = document.querySelector(".mobile-nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (!toggleBtn || !nav) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

/* === 2. AUTO-UPDATE FOOTER YEAR === */
function initDynamicYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* === 3. TEMPLATES CATEGORY FILTER === */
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

/* === 4. TEMPLATE LIVE PREVIEW MODAL === */
function initPreviewModal() {
  const modal = document.getElementById("preview-modal");
  const triggers = document.querySelectorAll(".preview-trigger");
  if (!modal || !triggers.length) return;

  const titleEl = document.getElementById("modal-title");
  const categoryEl = document.getElementById("modal-category");
  const descEl = document.getElementById("modal-desc");
  const paletteEl = document.getElementById("modal-palette");
  const visualStage = document.getElementById("modal-visual");
  const selectLink = document.getElementById("modal-select-link");
  const closeBtns = [
    document.getElementById("modal-close-btn"),
    document.getElementById("modal-cancel-btn")
  ];

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".template-card");
      const previewClone = card.querySelector(".template-preview").cloneNode(true);

      titleEl.textContent = btn.dataset.title;
      categoryEl.textContent = btn.dataset.category;
      descEl.textContent = btn.dataset.desc;
      paletteEl.textContent = btn.dataset.palette;
      selectLink.href = `contact.html?template=${encodeURIComponent(btn.dataset.title)}`;

      visualStage.innerHTML = "";
      visualStage.appendChild(previewClone);

      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  };

  closeBtns.forEach((btn) => btn && btn.addEventListener("click", closeModal));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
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

    const subject = encodeURIComponent(`[Web Data Hosting] ${service} - ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}`);
    window.location.href = `mailto:webdatahosting@mail.ru?subject=${subject}&body=${body}`;

    feedback.className = "form-feedback success";
    feedback.textContent = "Your email client has been opened to send your inquiry to webdatahosting@mail.ru.";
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
