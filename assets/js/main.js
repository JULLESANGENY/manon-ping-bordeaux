/**
 * Manon — Cours particuliers de tennis de table à Bordeaux
 * Vanilla JS interactions: mobile navigation, diagnostic selector,
 * reservation assistant, FAQ accordion, and Filippe's official voucher.
 */

(function () {
  'use strict';

  /* =========================================================================
     Configuration rapide (facile à modifier pour Manon)
     ========================================================================= */
  const COACH_CONFIG = {
    email: 'bonjour@manon-ping-bordeaux.fr',
    phoneDisplay: '06 12 34 56 78',
    filippeStorageKey: 'manon_filippe_cours_gratuit_valide_v1'
  };

  /* =========================================================================
     1. Mobile Drawer Navigation
     ========================================================================= */
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerLinks = document.querySelectorAll('.mobile-drawer__link, .mobile-drawer__cta');

  function setDrawerOpen(isOpen) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
    mobileDrawer.classList.toggle('is-open', isOpen);
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    document.body.classList.toggle('menu-open', isOpen);
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const currentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!currentlyOpen);
    });

    drawerLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });
  }

  /* =========================================================================
     2. Mobile Sticky CTA Bar (appears after hero, hides near booking)
     ========================================================================= */
  const stickyBar = document.getElementById('mobile-sticky-bar');
  const heroSection = document.getElementById('accueil');
  const bookingSection = document.getElementById('reserver');

  if (stickyBar && heroSection && bookingSection && 'IntersectionObserver' in window) {
    let heroVisible = true;
    let bookingVisible = false;

    const updateStickyVisibility = () => {
      const shouldShow = !heroVisible && !bookingVisible;
      stickyBar.classList.toggle('is-visible', shouldShow);
      stickyBar.setAttribute('aria-hidden', String(!shouldShow));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === heroSection) heroVisible = entry.isIntersecting;
          if (entry.target === bookingSection) bookingVisible = entry.isIntersecting;
        });
        updateStickyVisibility();
      },
      { threshold: 0.12 }
    );

    observer.observe(heroSection);
    observer.observe(bookingSection);
  }

  /* =========================================================================
     3. Interactive Diagnostic ("Quelle séance vous correspond ?")
     ========================================================================= */
  const RECOMMENDATIONS = {
    duo: {
      meta: 'FORMAT PARTAGÉ · 1H',
      title: 'Séance Duo sur-mesure',
      summary:
        'Partagez la table à deux (en couple, entre amis ou entre collègues) avec des exercices dynamiques, des corrections individuelles et des matchs dirigés.',
      steps: [
        { time: '00–12 min', text: 'Échauffement fluide et réglages de placement à deux' },
        { time: '12–42 min', text: 'Ateliers alternés, panier de balles et régularité coup droit / revers' },
        { time: '42–60 min', text: 'Double ou matchs à thèmes avec conseils tactiques en direct' }
      ],
      price: '56 €',
      detail: 'pour 2 joueurs (soit 28 € / pers.)',
      formFormula: 'Séance Duo — 56 € (2 joueurs / 1h)'
    },
    debutant_bases: {
      meta: 'PREMIER PAS · 1H',
      title: 'Séance Découverte & Fondamentaux',
      summary:
        'L’idéal pour partir sur de bonnes habitudes dès la première heure : tenue de raquette, posture, régularité en échange et plaisir immédiat.',
      steps: [
        { time: '00–10 min', text: 'Prise de raquette, position d’attente et jeu de jambes simple' },
        { time: '10–45 min', text: 'Échanges guidés et premiers coups droits / revers réguliers' },
        { time: '45–60 min', text: 'Premiers services efficaces et bilan personnalisé de fin de séance' }
      ],
      price: '35 €',
      detail: 'tarif 1re séance découverte (1h)',
      formFormula: 'Séance Découverte — 35 € (1h)'
    },
    technique: {
      meta: 'PROGRESSION CIBLÉE · 1H',
      title: 'Perfectionnement & Panier de balles',
      summary:
        'On isole un ou deux gestes clés (topspin, bloc, remise de service ou déplacement) pour débloquer votre jeu rapidement grâce au travail au panier.',
      steps: [
        { time: '00–10 min', text: 'Observation de vos coups naturels et diagnostic précis' },
        { time: '10–42 min', text: 'Séries au panier de balles avec correction immédiate du geste' },
        { time: '42–60 min', text: 'Enchaînements en jeu libre pour fixer le mouvement en situation réelle' }
      ],
      price: '45 €',
      detail: 'la séance (ou 40 €/h en carnet de 5)',
      formFormula: 'Séance Individuelle — 45 € (1h)'
    },
    competition: {
      meta: 'PRÉPARATION FFTT · 1H',
      title: 'Tactique, Effets & Matchs FFTT',
      summary:
        'Conçue pour franchir un palier en classement : lecture des effets, variations de services, schémas 3e balle et gestion des fins de sets serrées.',
      steps: [
        { time: '00–12 min', text: 'Mise en rythme rapide et réglages de placement sur balles coupées' },
        { time: '12–40 min', text: 'Schémas service / remise + démarrage 3e balle et contre-initiative' },
        { time: '40–60 min', text: 'Sets à thèmes (départ 7-7) et débriefing tactique concret' }
      ],
      price: '200 €',
      detail: 'Carnet 5 séances (soit 40 €/h) ou 45 € à l’unité',
      formFormula: 'Carnet 5 Séances — 200 € (40 €/h)'
    }
  };

  let selectedLevel = 'debutant';
  let selectedGoal = 'bases';

  const levelButtons = document.querySelectorAll('[data-diag-level]');
  const goalButtons = document.querySelectorAll('[data-diag-goal]');
  const recoCard = document.getElementById('diagnostic-result');
  const recoMeta = document.getElementById('reco-meta');
  const recoTitle = document.getElementById('reco-title');
  const recoSummary = document.getElementById('reco-summary');
  const recoSteps = document.getElementById('reco-steps');
  const recoPrice = document.getElementById('reco-price');
  const recoDetail = document.getElementById('reco-detail');
  const recoCta = document.getElementById('reco-cta');

  function resolveRecommendation() {
    if (selectedGoal === 'duo') return RECOMMENDATIONS.duo;
    if (selectedGoal === 'matchs' || selectedLevel === 'competiteur') return RECOMMENDATIONS.competition;
    if (selectedGoal === 'technique' || selectedLevel === 'regulier') return RECOMMENDATIONS.technique;
    return RECOMMENDATIONS.debutant_bases;
  }

  function renderRecommendation(animate) {
    if (!recoCard) return;
    const data = resolveRecommendation();

    const applyContent = () => {
      recoMeta.textContent = data.meta;
      recoTitle.textContent = data.title;
      recoSummary.textContent = data.summary;
      recoPrice.textContent = data.price;
      recoDetail.textContent = data.detail;

      recoSteps.innerHTML = '';
      data.steps.forEach((step) => {
        const li = document.createElement('li');
        const timeSpan = document.createElement('span');
        timeSpan.className = 'reco-steps__time';
        timeSpan.textContent = step.time;
        const textSpan = document.createElement('span');
        textSpan.textContent = step.text;
        li.appendChild(timeSpan);
        li.appendChild(textSpan);
        recoSteps.appendChild(li);
      });

      if (recoCta) {
        recoCta.dataset.selectFormula = data.formFormula;
        recoCta.dataset.selectLevel = selectedLevel;
      }
    };

    if (animate) {
      recoCard.classList.add('is-updating');
      window.setTimeout(() => {
        applyContent();
        recoCard.classList.remove('is-updating');
      }, 120);
    } else {
      applyContent();
    }
  }

  levelButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedLevel = btn.dataset.diagLevel;
      levelButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderRecommendation(true);
    });
  });

  goalButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedGoal = btn.dataset.diagGoal;
      goalButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderRecommendation(true);
    });
  });

  renderRecommendation(false);

  /* =========================================================================
     4. Pre-fill Booking Form from Diagnostic or Pricing Cards
     ========================================================================= */
  const formulaSelect = document.getElementById('booking-formula');
  const levelSelect = document.getElementById('booking-level');
  const formulaFieldWrap = document.getElementById('booking-formula-field');

  function selectFormulaAndScroll(formulaValue, levelValue) {
    if (formulaSelect && formulaValue) {
      formulaSelect.value = formulaValue;
      if (formulaFieldWrap) {
        formulaFieldWrap.classList.add('is-highlighted');
        window.setTimeout(() => formulaFieldWrap.classList.remove('is-highlighted'), 1600);
      }
    }
    if (levelSelect && levelValue) {
      const map = {
        debutant: 'Débutant / Loisir',
        regulier: 'Joueur régulier',
        competiteur: 'Compétiteur FFTT'
      };
      if (map[levelValue]) levelSelect.value = map[levelValue];
    }
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  document.querySelectorAll('[data-select-formula]').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      selectFormulaAndScroll(trigger.dataset.selectFormula, trigger.dataset.selectLevel || '');
    });
  });

  /* =========================================================================
     5. Booking Request Form (Static-Site Friendly: Validation + Mailto + Copy)
     ========================================================================= */
  const bookingForm = document.getElementById('booking-form');
  const bookingError = document.getElementById('booking-error');
  const bookingConfirmation = document.getElementById('booking-confirmation');
  const bookingSummaryBox = document.getElementById('booking-summary-box');
  const bookingMailtoBtn = document.getElementById('booking-mailto-btn');
  const bookingCopyBtn = document.getElementById('booking-copy-btn');
  const bookingResetBtn = document.getElementById('booking-reset-btn');
  const bookingCopyFeedback = document.getElementById('booking-copy-feedback');

  let lastSummaryText = '';

  if (bookingForm) {
    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = document.getElementById('booking-name').value.trim();
      const contact = document.getElementById('booking-contact').value.trim();
      const formula = document.getElementById('booking-formula').value;
      const level = document.getElementById('booking-level').value;
      const area = document.getElementById('booking-area').value;
      const slot = document.getElementById('booking-slot').value;
      const message = document.getElementById('booking-message').value.trim();

      if (!name || !contact) {
        bookingError.textContent =
          'Merci d’indiquer votre prénom et un numéro de téléphone ou une adresse e-mail pour que Manon puisse vous répondre.';
        bookingError.classList.add('is-visible');
        return;
      }

      bookingError.classList.remove('is-visible');

      const lines = [
        'Bonjour Manon,',
        '',
        'Je souhaiterais réserver un cours particulier de tennis de table :',
        '- Nom : ' + name,
        '- Contact : ' + contact,
        '- Formule : ' + formula,
        '- Niveau : ' + level,
        '- Secteur : ' + area,
        '- Créneau préféré : ' + slot
      ];
      if (message) {
        lines.push('- Précisions : ' + message);
      }
      lines.push('', 'À très vite à la table !');

      lastSummaryText = lines.join('\n');
      bookingSummaryBox.textContent = lastSummaryText;

      const subject = encodeURIComponent('Demande de cours de tennis de table — ' + name);
      const body = encodeURIComponent(lastSummaryText);
      bookingMailtoBtn.href = 'mailto:' + COACH_CONFIG.email + '?subject=' + subject + '&body=' + body;

      bookingForm.style.display = 'none';
      bookingConfirmation.classList.add('is-visible');
      bookingConfirmation.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  if (bookingCopyBtn) {
    bookingCopyBtn.addEventListener('click', async () => {
      if (!lastSummaryText) return;
      try {
        await navigator.clipboard.writeText(lastSummaryText);
        bookingCopyFeedback.textContent = 'Message copié ! Il ne reste plus qu’à le coller par SMS ou WhatsApp.';
      } catch (err) {
        bookingCopyFeedback.textContent = 'Sélectionnez le texte ci-dessus pour le copier.';
      }
    });
  }

  if (bookingResetBtn) {
    bookingResetBtn.addEventListener('click', () => {
      bookingConfirmation.classList.remove('is-visible');
      bookingForm.style.display = '';
      bookingCopyFeedback.textContent = '';
    });
  }

  /* =========================================================================
     6. Accessible FAQ Accordion
     ========================================================================= */
  const faqTriggers = document.querySelectorAll('.faq-trigger');

  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const panelId = trigger.getAttribute('aria-controls');
      const panel = document.getElementById(panelId);
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

      faqTriggers.forEach((other) => {
        if (other !== trigger) {
          other.setAttribute('aria-expanded', 'false');
          const otherPanel = document.getElementById(other.getAttribute('aria-controls'));
          if (otherPanel) otherPanel.classList.remove('is-open');
        }
      });

      trigger.setAttribute('aria-expanded', String(!isExpanded));
      if (panel) panel.classList.toggle('is-open', !isExpanded);
    });
  });

  /* =========================================================================
     7. Filippe's Official Free-Lesson Ticket Modal (Humorous Easter Egg)
     ========================================================================= */
  const filippeBackdrop = document.getElementById('filippe-modal-backdrop');
  const filippeModal = document.getElementById('filippe-ticket-modal');
  const openFilippeBtns = document.querySelectorAll('[data-open-filippe-modal]');
  const closeFilippeBtn = document.getElementById('filippe-modal-close');
  const validateFilippeBtn = document.getElementById('filippe-validate-btn');
  const copyProofBtn = document.getElementById('filippe-copy-proof-btn');
  const filippeCopyFeedback = document.getElementById('filippe-copy-feedback');
  const filippeStripStatus = document.getElementById('filippe-strip-status');

  function applyFilippeValidatedState(isValidated) {
    if (!filippeModal) return;
    filippeModal.classList.toggle('is-validated', isValidated);

    if (validateFilippeBtn) {
      if (isValidated) {
        validateFilippeBtn.textContent = 'C’est signé ! Filippe arrive avec sa raquette';
        validateFilippeBtn.classList.remove('btn--primary');
        validateFilippeBtn.classList.add('btn--navy');
      } else {
        validateFilippeBtn.textContent = 'Manon, valider le cours gratuit de Filippe';
      }
    }

    if (copyProofBtn) {
      copyProofBtn.hidden = !isValidated;
    }

    if (filippeStripStatus) {
      filippeStripStatus.hidden = !isValidated;
    }
  }

  // Restore validation state if Manon already clicked it on her phone
  try {
    if (window.localStorage.getItem(COACH_CONFIG.filippeStorageKey) === '1') {
      applyFilippeValidatedState(true);
    }
  } catch (e) {
    // Ignore private-mode storage restrictions
  }

  function openFilippeModal() {
    if (!filippeBackdrop) return;
    filippeBackdrop.classList.add('is-open');
    filippeBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (closeFilippeBtn) closeFilippeBtn.focus();
  }

  function closeFilippeModal() {
    if (!filippeBackdrop) return;
    filippeBackdrop.classList.remove('is-open');
    filippeBackdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  openFilippeBtns.forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      openFilippeModal();
    });
  });

  if (closeFilippeBtn) {
    closeFilippeBtn.addEventListener('click', closeFilippeModal);
  }

  if (filippeBackdrop) {
    filippeBackdrop.addEventListener('click', (event) => {
      if (event.target === filippeBackdrop) closeFilippeModal();
    });
  }

  if (validateFilippeBtn) {
    validateFilippeBtn.addEventListener('click', () => {
      applyFilippeValidatedState(true);
      try {
        window.localStorage.setItem(COACH_CONFIG.filippeStorageKey, '1');
      } catch (e) {
        // Ignore storage restrictions
      }
      if (filippeCopyFeedback) {
        filippeCopyFeedback.textContent = 'Tampon apposé ! Aucun retour arrière possible (désolé Manon).';
      }
    });
  }

  if (copyProofBtn) {
    copyProofBtn.addEventListener('click', async () => {
      const proofText =
        'C’est officiel, Manon a validé le bon : Filippe a gagné son cours particulier de tennis de table gratuit à Bordeaux ! (Code : FILIPPE-BDX-001 — interdit de rigoler sur le revers).';
      try {
        await navigator.clipboard.writeText(proofText);
        if (filippeCopyFeedback) {
          filippeCopyFeedback.textContent = 'Preuve officielle copiée ! Envoie-la directement à Filippe.';
        }
      } catch (err) {
        if (filippeCopyFeedback) {
          filippeCopyFeedback.textContent = 'Code officiel : FILIPPE-BDX-001 (à envoyer à Filippe).';
        }
      }
    });
  }

  // Global Escape key closes drawer or modal
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setDrawerOpen(false);
      closeFilippeModal();
    }
  });

  /* =========================================================================
     8. Subtle Scroll Reveal
     ========================================================================= */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-inview'));
  }
})();
