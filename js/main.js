/* ==========================================================================
   WEB DATA HOSTING - MAIN JAVASCRIPT
   Modular scripts for navigation, template filtering, preview modal,
   InstaPay handle copying, and contact form handling.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initDynamicYear();
  initTemplateFilters();
  initPreviewModal();
  initCopyHandle();
  initContactForm();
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

  // Pre-fill message if user clicked a template or hosting plan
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

    // Opens user's mail client pre-addressed to webdatahosting@mail.ru
    const subject = encodeURIComponent(`[Web Data Hosting] ${service} - ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}`);
    window.location.href = `mailto:webdatahosting@mail.ru?subject=${subject}&body=${body}`;

    feedback.className = "form-feedback success";
    feedback.textContent = "Your email client has been opened to send your inquiry to webdatahosting@mail.ru.";
    form.reset();
  });
}
/* === 7. ENGLISH / ARABIC LANGUAGE SWITCHER === */
function initLanguageSwitcher() {
  const toggleBtn = document.getElementById("lang-toggle");
  if (!toggleBtn) return;

  const translations = {
    ar: {
      nav_home: "الرئيسية",
      nav_templates: "القوالب",
      nav_contact: "تواصل معنا",
      nav_cta: "ابدأ الآن",
      hero_badge: "استقرار 99.9% وتصميم احترافي",
      hero_title: "انطلق بسرعة وتوسّع بذكاء مع Web Data Hosting",
      hero_sub: "نصمم مواقع إلكترونية سريعة ومتجاوبة مع الجوال ونستضيفها على خوادم سحابية فائقة السرعة لنمنح عملك حضوراً رقمياً متكاملاً.",
      hero_btn_templates: "تصفح القوالب",
      hero_btn_start: "ابدأ مشروعك",
      trust_ssl: "شهادة أمان SSL مجانية",
      trust_support: "دعم فني متواصل 24/7",
      trust_nvme: "تخزين NVMe فائق السرعة",
      srv_eyebrow: "خدماتنا",
      srv_title: "كل ما تحتاجه للانطلاق على الإنترنت",
      srv_sub: "اختر تصميماً مخصصاً لموقعك أو استضافة سحابية سريعة أو باقة متكاملة تناسب نشاطك.",
      srv1_title: "تصميم وتطوير المواقع",
      srv1_desc: "مواقع مصممة خصيصاً للسرعة والوضوح وجذب العملاء—سواء من الصفر أو بتخصيص أحد قوالبنا الجاهزة.",
      srv1_f1: "تصميم واجهات عصرية تعكس هوية علامتك",
      srv1_f2: "توافق كامل 100% مع جميع الهواتف والشاشات",
      srv1_f3: "تهيئة تقنية لمحركات البحث وسرعة تحميل عالية",
      srv1_f4: "كود نظيف ومنظم يسهل تعديله مستقبلاً",
      srv1_link: "استكشف قوالب المواقع ←",
      srv2_title: "خدمات استضافة المواقع",
      srv2_desc: "بنية تحتية قوية تضمن بقاء موقعك سريعاً وآمناً ومتاحاً لزوارك على مدار الساعة.",
      srv2_f1: "ضمان وقت تشغيل واستقرار بنسبة 99.9%",
      srv2_f2: "شهادات أمان SSL مجانية وتلقائية",
      srv2_f3: "أقراص تخزين NVMe SSD لأداء فوري",
      srv2_f4: "نسخ احتياطي يومي وحماية من الهجمات",
      srv2_link: "عرض باقات الاستضافة ←",
      price_eyebrow: "أسعار واضحة",
      price_title: "باقات استضافة مرنة وقابلة للتوسع",
      price_sub: "ادفع بسهولة عبر إنستاباي بالجنيه المصري أو التحويل الدولي بالدولار.",
      plan1_name: "البداية (Starter)",
      plan1_desc: "مثالية للمواقع الشخصية ومعارض الأعمال وصفحات الهبوط.",
      plan2_name: "الأعمال (Business)",
      plan2_desc: "مصممة للشركات النامية والمتاجر الإلكترونية.",
      plan3_name: "المؤسسات (Enterprise)",
      plan3_desc: "أقصى سرعة وموارد مخصصة للمواقع ذات الزيارات العالية.",
      popular_badge: "الأكثر طلباً",
      per_month: "/ شهرياً",
      plan1_btn: "اختر الباقة",
      plan2_btn: "اختر باقة الأعمال",
      plan3_btn: "اختر باقة المؤسسات",
      cta_title: "هل أنت مستعد لإطلاق موقعك؟",
      cta_sub: "اختر قالباً جاهزاً أو تواصل مع فريقنا في المعادي، القاهرة للحصول على عرض سعر.",
      cta_btn1: "عرض القوالب",
      cta_btn2: "تواصل معنا",
      footer_desc: "استضافة سحابية موثوقة وتصميم مواقع احترافي — المعادي، القاهرة، مصر.",
      footer_nav: "روابط سريعة",
      footer_connect: "قنوات التواصل"
    }
  };

  // Store default English strings automatically
  const enDefaults = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    enDefaults[el.dataset.i18n] = el.innerHTML;
  });

  let currentLang = "en";

  toggleBtn.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "ar" : "en";
    const isArabic = currentLang === "ar";

    document.documentElement.lang = currentLang;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
    toggleBtn.textContent = isArabic ? "English" : "العربية";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      el.innerHTML = isArabic ? (translations.ar[key] || enDefaults[key]) : enDefaults[key];
    });
  });
}

/* === 8. USD / EGP CURRENCY SWITCHER === */
function initCurrencySwitcher() {
  const buttons = document.querySelectorAll(".currency-btn");
  const amounts = document.querySelectorAll(".price .amount");
  const symbols = document.querySelectorAll(".price [data-symbol]");
  if (!buttons.length || !amounts.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const currency = btn.dataset.currency;
      const isEGP = currency === "EGP";

      symbols.forEach((sym) => {
        sym.textContent = isEGP ? "EGP " : "$";
      });

      amounts.forEach((amt) => {
        amt.textContent = isEGP ? amt.dataset.egp : amt.dataset.usd;
      });
    });
  });
}

