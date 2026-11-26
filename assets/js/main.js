/**
 * Oshun Web Studio — Interactions & Logique Client
 * - Menu mobile plein ecran accessible
 * - Selecteur de devise FCFA / EUR synchronise
 * - Rendu du catalogue projets (index.html + projets.html)
 * - Formulaire devis WhatsApp / Email avec preselection ?offre=
 */
(function () {
  "use strict";

  const cfg = window.OWS_CONFIG || {};

  /* 1. Dynamic Copyright Year */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* 2. Fullscreen Opaque Mobile Menu */
  const menuToggle = document.getElementById("mobileMenuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const menuClose = document.getElementById("mobileMenuClose");

  function openDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.hidden = false;
    document.body.style.overflow = "hidden";
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "true");
    if (menuClose) menuClose.focus();
  }

  function closeDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.hidden = true;
    document.body.style.overflow = "";
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "false");
    }
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", openDrawer);
  }
  if (menuClose) {
    menuClose.addEventListener("click", closeDrawer);
  }
  if (mobileDrawer) {
    mobileDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeDrawer);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && mobileDrawer && !mobileDrawer.hidden) {
      closeDrawer();
      if (menuToggle) menuToggle.focus();
    }
  });

  /* 3. Currency Toggle (FCFA / EUR) */
  const STORAGE_KEY = "ows_currency";
  let currentCurrency = "XOF";
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved === "EUR" || saved === "XOF") currentCurrency = saved;
  } catch (_) {}

  function applyCurrency(currency) {
    currentCurrency = currency;
    try {
      sessionStorage.setItem(STORAGE_KEY, currency);
    } catch (_) {}

    document.querySelectorAll("[data-currency-btn]").forEach(function (btn) {
      const isMatch = btn.getAttribute("data-currency-btn") === currency;
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
      btn.classList.toggle("is-active", isMatch);
    });

    document.querySelectorAll("[data-price-xof][data-price-eur]").forEach(function (el) {
      el.textContent =
        currency === "EUR"
          ? el.getAttribute("data-price-eur")
          : el.getAttribute("data-price-xof");
    });

    const budgetSelect = document.getElementById("quoteBudget");
    if (budgetSelect) {
      Array.from(budgetSelect.options).forEach(function (opt) {
        const label =
          currency === "EUR"
            ? opt.getAttribute("data-label-eur")
            : opt.getAttribute("data-label-xof");
        if (label) opt.textContent = label;
      });
    }
  }

  document.querySelectorAll("[data-currency-btn]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyCurrency(btn.getAttribute("data-currency-btn"));
    });
  });
  applyCurrency(currentCurrency);

  /* 4. Render Projects (index.html & projets.html) */
  function createProjectCard(project, compact) {
    const article = document.createElement("article");
    article.className = "project-card";
    article.setAttribute("data-kind", project.kind);

    const badgeClass = project.kind === "studio" ? "badge badge-accent" : "badge";

    const highlightsHtml = !compact
      ? `<ul class="check-list">
          ${project.highlights
            .map(function (h) {
              return `<li>
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
                </svg>
                <span>${h}</span>
              </li>`;
            })
            .join("")}
        </ul>`
      : "";

    const secondaryAction = !compact
      ? `<a href="contact.html?offre=${encodeURIComponent(project.offerSlug)}" class="text-link">Un projet similaire ?</a>`
      : `<span class="project-domain">${project.domain}</span>`;

    article.innerHTML = `
      <div class="project-thumb">
        <img src="${project.image}" alt="Aperçu de ${project.name} — ${project.domain}" loading="lazy" width="960" height="600">
      </div>
      <div class="project-body">
        <div>
          <div class="project-meta mb-4">
            <span class="${badgeClass}">${project.kindLabel}</span>
            <span class="project-domain">${project.domain}</span>
          </div>
          <h3>${project.name}</h3>
          <p class="muted mt-4" style="font-size:0.9375rem;">${compact ? project.tagline : project.summary}</p>
          ${highlightsHtml ? `<div class="mt-4">${highlightsHtml}</div>` : ""}
        </div>
        <div class="project-actions">
          ${secondaryAction}
          <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
            <span>Voir en ligne</span>
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    `;
    return article;
  }

  const featuredGrid = document.getElementById("featuredProjectsGrid");
  if (featuredGrid && Array.isArray(window.OWS_PROJECTS)) {
    window.OWS_PROJECTS.filter(function (p) {
      return p.featured;
    }).forEach(function (project) {
      featuredGrid.appendChild(createProjectCard(project, true));
    });
  }

  const allProjectsGrid = document.getElementById("allProjectsGrid");
  if (allProjectsGrid && Array.isArray(window.OWS_PROJECTS)) {
    function renderCatalog(filter) {
      allProjectsGrid.innerHTML = "";
      const items = window.OWS_PROJECTS.filter(function (p) {
        return filter === "all" || p.kind === filter;
      });
      items.forEach(function (project) {
        allProjectsGrid.appendChild(createProjectCard(project, false));
      });
    }

    renderCatalog("all");

    document.querySelectorAll("[data-project-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const filter = btn.getAttribute("data-project-filter");
        document.querySelectorAll("[data-project-filter]").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        renderCatalog(filter);
      });
    });
  }

  /* 5. Founder Photo (config.js founderPhoto -> a-propos.html) */
  const founderPhoto = document.getElementById("founderPhoto");
  const founderFallback = document.getElementById("founderMonogramFallback");
  if (founderPhoto && founderFallback && cfg.founderPhoto) {
    founderPhoto.addEventListener("load", function () {
      founderPhoto.hidden = false;
      founderFallback.hidden = true;
    });
    founderPhoto.addEventListener("error", function () {
      founderPhoto.hidden = true;
      founderFallback.hidden = false;
    });
    founderPhoto.src = cfg.founderPhoto;
  }

  /* 6. Contact / Quote Form (contact.html) */
  const quoteForm = document.getElementById("quoteForm");
  if (quoteForm) {
    const offerSelect = document.getElementById("quoteOffer");
    const nameInput = document.getElementById("quoteName");
    const contactInput = document.getElementById("quoteContact");
    const budgetSelect = document.getElementById("quoteBudget");
    const briefInput = document.getElementById("quoteBrief");
    const consentInput = document.getElementById("quoteConsent");
    const formStatus = document.getElementById("formStatus");

    // Preselect offer from ?offre= query string
    try {
      const params = new URLSearchParams(window.location.search);
      const offre = params.get("offre");
      if (offre && offerSelect) {
        const matchingOption = Array.from(offerSelect.options).find(function (opt) {
          return opt.value === offre;
        });
        if (matchingOption) offerSelect.value = offre;
      }
    } catch (_) {}

    function setFieldError(inputEl, errorId, message) {
      const errEl = document.getElementById(errorId);
      if (inputEl) inputEl.classList.toggle("is-error", Boolean(message));
      if (errEl) {
        errEl.textContent = message || "";
        errEl.classList.toggle("is-visible", Boolean(message));
      }
    }

    function showFormStatus(type, msg) {
      if (!formStatus) return;
      formStatus.className = "status-banner is-visible " + (type === "error" ? "is-error" : "is-success");
      formStatus.textContent = msg;
    }

    function validateForm() {
      let valid = true;

      if (!nameInput.value.trim()) {
        setFieldError(nameInput, "errQuoteName", "Veuillez indiquer votre nom ou celui de votre entreprise.");
        valid = false;
      } else {
        setFieldError(nameInput, "errQuoteName", "");
      }

      if (!contactInput.value.trim()) {
        setFieldError(contactInput, "errQuoteContact", "Veuillez saisir votre numéro WhatsApp ou votre email.");
        valid = false;
      } else {
        setFieldError(contactInput, "errQuoteContact", "");
      }

      if (!briefInput.value.trim() || briefInput.value.trim().length < 15) {
        setFieldError(briefInput, "errQuoteBrief", "Décrivez votre besoin en quelques phrases (minimum 15 caractères).");
        valid = false;
      } else {
        setFieldError(briefInput, "errQuoteBrief", "");
      }

      if (!consentInput.checked) {
        setFieldError(null, "errQuoteConsent", "Veuillez confirmer avoir pris connaissance des conditions de traitement.");
        valid = false;
      } else {
        setFieldError(null, "errQuoteConsent", "");
      }

      return valid;
    }

    function handleSubmit(channel) {
      if (!validateForm()) {
        showFormStatus("error", "Merci de compléter les champs obligatoires signalés ci-dessus.");
        return;
      }

      const offerLabel = offerSelect.options[offerSelect.selectedIndex].text;
      const budgetLabel = budgetSelect.options[budgetSelect.selectedIndex].text;
      const refCode = "OWS-" + new Date().getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000);
      const nameVal = nameInput.value.trim();
      const contactVal = contactInput.value.trim();
      const briefVal = briefInput.value.trim();

      if (cfg.formSubmitEndpoint) {
        const fd = new FormData();
        fd.append("_subject", "Nouveau devis " + refCode + " — " + offerLabel + " — " + nameVal);
        fd.append("Reference", refCode);
        fd.append("Client", nameVal);
        fd.append("Contact", contactVal);
        fd.append("Offre", offerLabel);
        fd.append("Budget", budgetLabel);
        fd.append("Canal", channel === "whatsapp" ? "WhatsApp" : "Email");
        fd.append("Besoin", briefVal);

        fetch(cfg.formSubmitEndpoint, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: fd
        }).catch(function () {});
      }

      if (channel === "whatsapp") {
        const message = [
          "Demande de devis — " + (cfg.brandName || "Oshun Web Studio"),
          "Référence : " + refCode,
          "",
          "Client / Entreprise : " + nameVal,
          "Contact : " + contactVal,
          "Offre souhaitée : " + offerLabel,
          "Budget estimatif : " + budgetLabel,
          "",
          "Besoin :",
          briefVal,
          "",
          "Modalités : 50 % d'acompte au démarrage, 50 % à la livraison."
        ].join("\n");

        const waUrl = "https://wa.me/" + (cfg.whatsappDigits || "22373386743") + "?text=" + encodeURIComponent(message);
        window.open(waUrl, "_blank", "noopener,noreferrer");
        showFormStatus("success", "Demande préparée (" + refCode + "). Ouverture de WhatsApp en cours pour envoi direct.");
      } else {
        const subject = encodeURIComponent("Demande de devis " + refCode + " — " + offerLabel + " — " + nameVal);
        const body = encodeURIComponent([
          "Bonjour Kalifa,",
          "",
          "Je souhaite recevoir un devis pour le projet suivant :",
          "- Référence : " + refCode,
          "- Client / Entreprise : " + nameVal,
          "- Contact : " + contactVal,
          "- Offre : " + offerLabel,
          "- Budget estimatif : " + budgetLabel,
          "",
          "Description du besoin :",
          briefVal,
          "",
          "Cordialement,",
          nameVal
        ].join("\n"));

        window.location.href = "mailto:" + (cfg.email || "oshunweb@gmail.com") + "?subject=" + subject + "&body=" + body;
        showFormStatus("success", "Demande enregistrée (" + refCode + "). Ouverture de votre messagerie vers " + (cfg.email || "oshunweb@gmail.com") + ".");
      }
    }

    const btnWa = document.getElementById("submitWhatsApp");
    const btnMail = document.getElementById("submitEmail");
    if (btnWa) {
      btnWa.addEventListener("click", function () {
        handleSubmit("whatsapp");
      });
    }
    if (btnMail) {
      btnMail.addEventListener("click", function () {
        handleSubmit("email");
      });
    }
    quoteForm.addEventListener("submit", function (e) {
      e.preventDefault();
      handleSubmit("whatsapp");
    });
  }
})();
