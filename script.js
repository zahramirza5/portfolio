/* ==========================================================================
   Zahra Yousuf — Portfolio Interactions & Scroll Motion
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Scroll Progress, Active Nav Link & Subtle Parallax
     ------------------------------------------------------------------------ */
  const scrollProgress = document.getElementById('scrollProgress');
  const navLinks = document.querySelectorAll('.nav-link');
  const trackedSections = document.querySelectorAll('main section[id]');
  const parallaxEls = document.querySelectorAll('[data-parallax]');

  function onScroll() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min((scrollY / docHeight) * 100, 100) : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    if (!prefersReducedMotion && window.innerWidth > 960) {
      parallaxEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const speed = parseFloat(el.dataset.parallax || '0');
        const offset = (rect.top - window.innerHeight * 0.5) * speed;
        el.style.transform = `translateY(${offset.toFixed(1)}px)`;
      });
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window && trackedSections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -48% 0px' }
    );
    trackedSections.forEach((sec) => navObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerClose = document.getElementById('drawerClose');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-drawer-cta');

  function setDrawerOpen(isOpen) {
    if (!mobileDrawer || !drawerBackdrop || !menuToggle) return;
    mobileDrawer.classList.toggle('open', isOpen);
    drawerBackdrop.classList.toggle('open', isOpen);
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (menuToggle) menuToggle.addEventListener('click', () => setDrawerOpen(true));
  if (drawerClose) drawerClose.addEventListener('click', () => setDrawerOpen(false));
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', () => setDrawerOpen(false));
  mobileLinks.forEach((link) => link.addEventListener('click', () => setDrawerOpen(false)));

  /* ------------------------------------------------------------------------
     3. Reveal Animations & Skill Bars
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-right');
  const skillFills = document.querySelectorAll('.skill-fill');

  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -32px 0px' }
    );
    revealEls.forEach((el) => revealObs.observe(el));

    const skillObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.width = `${entry.target.dataset.width || 0}%`;
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    skillFills.forEach((bar) => skillObs.observe(bar));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    skillFills.forEach((bar) => {
      bar.style.width = `${bar.dataset.width || 0}%`;
    });
  }

  /* ------------------------------------------------------------------------
     4. Project Category Filtering
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-pill');
  const projectCards = document.querySelectorAll('.project-card-editorial');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const show = filter === 'all' || categories.includes(filter);
        card.classList.toggle('hidden-card', !show);
      });
    });
  });

  /* ------------------------------------------------------------------------
     5. Case Study Modal (Real Live Production Sites)
     ------------------------------------------------------------------------ */
  const caseStudies = {
    finrubah: {
      category: 'WORDPRESS • ELEMENTOR • UAE FINTECH',
      title: 'FinRubah Solutions',
      result: 'Live Production Website — finrubah.ae',
      url: 'https://finrubah.ae/',
      service: 'WordPress Website Development',
      challenge:
        'FinRubah needed a credible digital presence in the UAE to explain AI e-invoicing and VAT compliance clearly to SMEs and turn visitors into product demos.',
      solution:
        'Developed on WordPress & Elementor with custom navy/orange branding, a Request a Demo popup trigger, a 5-step process breakdown, ERP integration highlights, and an interactive FAQ accordion.',
      deliverables: [
        'WordPress + Elementor Build',
        'Request a Demo Popup Funnel',
        '5-Step Process & ERP Section',
        'Interactive FAQ & Map Footer'
      ]
    },
    maagencies: {
      category: 'WORDPRESS • ELEMENTOR • CORPORATE LOGISTICS',
      title: 'M.A. Agencies',
      result: 'Live Production Website — maagencies.net',
      url: 'http://maagencies.net/',
      service: 'Business Websites',
      challenge:
        'A Karachi-based clearing, forwarding, and shipping provider needed an authoritative corporate site showcasing certifications, service reach, and direct contact channels.',
      solution:
        'Crafted a clean WordPress & Elementor corporate website featuring a top contact header, port logistics hero banner, ISO certification highlight, and service metric blocks.',
      deliverables: [
        'Corporate WordPress Layout',
        'Elementor Service Sections',
        'ISO & Metrics Presentation',
        'Responsive Mobile Experience'
      ]
    },
    purenest: {
      category: 'WORDPRESS • ELEMENTOR • LIFESTYLE',
      title: 'PureNest',
      result: 'Live Showcase — purenest2.webdemodesigns.com',
      url: 'https://purenest2.webdemodesigns.com/',
      service: 'Elementor Website Design',
      challenge:
        'Needed a modern, welcoming website layout with clear brand storytelling and smooth visual flow on all screen sizes.',
      solution:
        'Built with WordPress & Elementor using clean responsive containers, balanced typography, and intuitive page sections.',
      deliverables: [
        'WordPress + Elementor Design',
        'Mobile-First Breakpoints',
        'Clean Visual Hierarchy',
        'Easy Admin Content Editing'
      ]
    },
    virtuoso: {
      category: 'WORDPRESS • ELEMENTOR • CONSULTING (AUSTRALIA)',
      title: 'Virtuoso Consulting',
      result: 'Live Website — virtuosoconsulting.zamtechsolutions.com.au',
      url: 'https://virtuosoconsulting.zamtechsolutions.com.au/',
      service: 'Business Websites',
      challenge:
        'An Australian consulting practice needed a high-trust business website that clearly communicates advisory value and invites client inquiries.',
      solution:
        'Crafted a structured WordPress & Elementor site with authoritative typography, clean service sections, and prominent consultation call-to-actions.',
      deliverables: [
        'Corporate Consulting UI',
        'Elementor Custom Layout',
        'Responsive Mobile Polish',
        'Lead Inquiry Pathways'
      ]
    },
    jpod: {
      category: 'WORDPRESS • BUSINESS WEBSITE',
      title: 'JPod Enterprises',
      result: 'Live Showcase — jpodenterprises1.webdemodesigns.com',
      url: 'https://jpodenterprises1.webdemodesigns.com/',
      service: 'Business Websites',
      challenge:
        'Required a dependable business website layout highlighting core enterprise services with clean navigation and responsive styling.',
      solution:
        'Developed a responsive WordPress business website engineered for clarity, fast browsing, and straightforward content updates.',
      deliverables: [
        'WordPress Business Layout',
        'Responsive Service Sections',
        'Clear Call-to-Action Flow',
        'Cross-Browser QA'
      ]
    },
    implementationiq: {
      category: 'WORDPRESS • ELEMENTOR • B2B CONSULTING',
      title: 'Implementation IQ',
      result: 'Live Website — implementationiq.com',
      url: 'https://implementationiq.com/',
      service: 'WordPress Website Development',
      challenge:
        'Needed a polished B2B web presence to present strategy and implementation solutions clearly to executive buyers.',
      solution:
        'Built on WordPress & Elementor with clean enterprise styling, modular service blocks, and responsive mobile optimization.',
      deliverables: [
        'B2B WordPress Architecture',
        'Elementor Modular Design',
        'On-Page SEO Structure',
        'Scalable Page Templates'
      ]
    },
    hostingerbuild: {
      category: 'WORDPRESS • ELEMENTOR • CUSTOM SHOWCASE',
      title: 'Featured Client Build',
      result: 'Live Site — blueviolet-dolphin-609966.hostingersite.com',
      url: 'https://blueviolet-dolphin-609966.hostingersite.com/',
      service: 'Landing Page Design',
      challenge:
        'Needed a pixel-accurate, responsive WordPress build with modern visual sections and seamless cross-device usability.',
      solution:
        'Developed cleanly on WordPress & Elementor with fast page structure, consistent branding, and conversion-friendly CTAs.',
      deliverables: [
        'Custom Elementor Layout',
        'Responsive UI & Typography',
        'Mobile Optimization',
        'Clean Content Handover'
      ]
    },
    makkahpharmacy: {
      category: 'WORDPRESS • HEALTHCARE & PHARMACY',
      title: 'Makkah Pharmacy',
      result: 'Live Website — makkahpharmacy.com',
      url: 'https://makkahpharmacy.com/',
      service: 'Business Websites',
      challenge:
        'A pharmacy and healthcare provider needed an approachable, easy-to-navigate website for patients seeking services and contact details.',
      solution:
        'Delivered a clean, responsive WordPress healthcare website with straightforward navigation, service clarity, and simple admin updates.',
      deliverables: [
        'WordPress Healthcare Build',
        'Patient-Friendly Navigation',
        'Mobile-First Responsiveness',
        'Easy Store & Info Updates'
      ]
    }
  };

  const projectModal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalDismissBtn = document.getElementById('modalDismissBtn');
  const modalInquireBtn = document.getElementById('modalInquireBtn');
  const modalLiveLink = document.getElementById('modalLiveLink');
  const serviceSelect = document.getElementById('serviceSelect');
  let selectedModalService = '';

  function openModal(key) {
    const data = caseStudies[key];
    if (!data || !projectModal) return;

    document.getElementById('modalCategory').textContent = data.category;
    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalResult').textContent = data.result;
    document.getElementById('modalChallenge').textContent = data.challenge;
    document.getElementById('modalSolution').textContent = data.solution;

    if (modalLiveLink) {
      modalLiveLink.href = data.url;
    }

    const listEl = document.getElementById('modalDeliverables');
    listEl.innerHTML = '';
    data.deliverables.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      listEl.appendChild(li);
    });

    selectedModalService = data.service;
    projectModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!projectModal) return;
    projectModal.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.openProject));
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalDismissBtn) modalDismissBtn.addEventListener('click', closeModal);
  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeModal();
    });
  }
  if (modalInquireBtn) {
    modalInquireBtn.addEventListener('click', () => {
      if (serviceSelect && selectedModalService) {
        serviceSelect.value = selectedModalService;
      }
      closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      setDrawerOpen(false);
    }
  });

  /* ------------------------------------------------------------------------
     6. Service Pre-selection
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.select-service-btn').forEach((el) => {
    el.addEventListener('click', () => {
      const chosen = el.dataset.service;
      if (serviceSelect && chosen) {
        serviceSelect.value = chosen;
        const serviceErr = document.getElementById('serviceError');
        if (serviceErr) serviceErr.textContent = '';
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. Toast, Email Copy, Quick Footer Email & Main Contact Form
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const contactEmailText = document.getElementById('contactEmailText');
  if (copyEmailBtn && contactEmailText) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = contactEmailText.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email copied: ' + email);
      } catch {
        showToast(email);
      }
    });
  }

  const quickEmailForm = document.getElementById('quickEmailForm');
  const quickEmailInput = document.getElementById('quickEmailInput');
  const clientEmailInput = document.getElementById('clientEmail');

  if (quickEmailForm && quickEmailInput) {
    quickEmailForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = quickEmailInput.value.trim();
      if (!val) return;
      if (clientEmailInput) clientEmailInput.value = val;
      quickEmailInput.value = '';
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      showToast('Email pre-filled in the project form below!');
    });
  }

  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const formSuccessText = document.getElementById('formSuccessText');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // FormSubmit only works when the portfolio is served over HTTP/HTTPS.
      // Never open a mailto link here: the visitor must submit the form to
      // Zahra's configured recipient, not compose an email to themselves.
      if (window.location.protocol === 'file:') {
        if (formSuccess && formSuccessText) {
          formSuccess.hidden = false;
          formSuccessText.textContent = 'This local file preview cannot send inquiries. Open the deployed website (https://...) or run the local preview server, then submit again. The inquiry will be sent to zahrayousufmirza@gmail.com.';
        }
        showToast('Open the website through its live URL or a local web server to send an inquiry.');
        return;
      }

      const nameInput = document.getElementById('clientName');
      const emailInput = document.getElementById('clientEmail');
      const msgInput = document.getElementById('projectMessage');

      const nameErr = document.getElementById('nameError');
      const emailErr = document.getElementById('emailError');
      const serviceErr = document.getElementById('serviceError');
      const msgErr = document.getElementById('messageError');

      let valid = true;

      if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
        nameErr.textContent = 'Please enter your name.';
        valid = false;
      } else {
        nameErr.textContent = '';
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
        emailErr.textContent = 'Please enter a valid email address.';
        valid = false;
      } else {
        emailErr.textContent = '';
      }

      if (!serviceSelect.value) {
        serviceErr.textContent = 'Please select a service.';
        valid = false;
      } else {
        serviceErr.textContent = '';
      }

      if (!msgInput.value.trim() || msgInput.value.trim().length < 10) {
        msgErr.textContent = 'Please share a short summary of your project.';
        valid = false;
      } else {
        msgErr.textContent = '';
      }

      if (!valid) return;

      // When opened directly as a local HTML file (file://), FormSubmit
      // cannot process the request. Open a pre-filled email instead so the
      // visitor can still contact Zahra. On a hosted website, use FormSubmit.
      if (window.location.protocol === 'file:') {
        const subject = encodeURIComponent('New portfolio inquiry for Zahra Yousuf');
        const body = encodeURIComponent(
          `Name: ${nameInput.value.trim()}\n` +
          `Email: ${emailInput.value.trim()}\n` +
          `Service: ${serviceSelect.value}\n` +
          `Timeline: ${document.getElementById('budgetSelect').value}\n\n` +
          `Project details:\n${msgInput.value.trim()}`
        );
        showToast('Opening your email app to send this inquiry…');
        window.location.href = `mailto:zahrayousufmirza@gmail.com?subject=${subject}&body=${body}`;
        return;
      }

      // On a hosted website, submit through FormSubmit. The recipient must
      // confirm FormSubmit's one-time activation email before delivery is live.
      showToast('Sending your inquiry…');
      contactForm.submit();
    });
  }

  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
