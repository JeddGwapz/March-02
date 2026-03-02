/* ═══════════════════════════════════════════════════════════════════════════
   Crystal Prompter — Main Frontend JavaScript
   ═══════════════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ── State ──────────────────────────────────────────────────────────────────
  let translateWidgetReady = false;

  window.googleTranslateElementInit = function () {
    if (!window.google || !window.google.translate || !window.google.translate.TranslateElement) return;
    const host = document.getElementById('google_translate_element');
    if (!host) return;

    host.innerHTML = '';
    new window.google.translate.TranslateElement(
      {
        pageLanguage: 'en',
        includedLanguages: 'en,ko',
        autoDisplay: false
      },
      'google_translate_element'
    );

    translateWidgetReady = true;
  };

  // ── DOM Ready ───────────────────────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', function () {
    initReloadToHome();
    initThemeToggle();
    initLanguageToggle();
    initNavbar();
    initParticles();
    initScrollAnimations();
    initMediaTabs();
    initPricingToggle();
    initContactForm();
    initEmailPlatformPicker();
    initProductCardPopup();
    initProductDetailSlides();
    initSocialLinkPopups();
    initNewsletterForm();
    initPrompterAnimation();
    trackPageVisit();
  });

  function initThemeToggle() {
    const toggle = document.getElementById('themeToggle');
    if (!toggle) return;

    const sunIcon = toggle.querySelector('.theme-icon-sun');
    const moonIcon = toggle.querySelector('.theme-icon-moon');
    const storageKey = 'cp_theme_mode';
    const pageRoot = document.documentElement;

    const applyThemeMode = (mode) => {
      const isRelax = mode === 'relax';
      pageRoot.classList.toggle('relax-theme', isRelax);
      document.body.classList.toggle('relax-theme', isRelax);
      toggle.classList.toggle('is-moon', isRelax);

      if (sunIcon) sunIcon.classList.toggle('hidden', isRelax);
      if (moonIcon) moonIcon.classList.toggle('hidden', !isRelax);

      const label = isRelax ? 'Switch to default theme' : 'Switch to inverted theme';
      toggle.setAttribute('aria-label', label);
      toggle.setAttribute('title', label);
    };

    let savedMode = 'default';
    try {
      savedMode = localStorage.getItem(storageKey) || 'default';
    } catch (_) {
      savedMode = 'default';
    }
    applyThemeMode(savedMode === 'relax' ? 'relax' : 'default');

    toggle.addEventListener('click', () => {
      const isRelax = pageRoot.classList.contains('relax-theme');
      const nextMode = isRelax ? 'default' : 'relax';
      applyThemeMode(nextMode);

      try {
        localStorage.setItem(storageKey, nextMode);
      } catch (_) {
        // Ignore storage write errors
      }
    });
  }

  function initLanguageToggle() {
    const toggle = document.getElementById('languageToggle');
    if (!toggle) return;

    const globalIcon = toggle.querySelector('.lang-icon-global');
    const koreaIcon = toggle.querySelector('.lang-icon-korea');
    let nextLanguage = 'en';

    const updateToggleUi = () => {
      const englishNext = nextLanguage === 'en';

      if (globalIcon) globalIcon.classList.toggle('hidden', !englishNext);
      if (koreaIcon) koreaIcon.classList.toggle('hidden', englishNext);

      const ariaText = englishNext
        ? 'Switch website text to English'
        : 'Switch website text to Korean';
      toggle.setAttribute('aria-label', ariaText);
      toggle.setAttribute('title', ariaText);
    };

    updateToggleUi();

    toggle.addEventListener('click', async () => {
      const selectedLanguage = nextLanguage;
      toggle.disabled = true;

      const applied = await applyGoogleLanguage(selectedLanguage);

      toggle.disabled = false;
      if (!applied) return;

      nextLanguage = selectedLanguage === 'en' ? 'ko' : 'en';
      updateToggleUi();
    });
  }

  async function waitForGoogleTranslateCombo(timeoutMs = 7000) {
    const started = Date.now();

    return new Promise((resolve) => {
      const probe = () => {
        const combo = document.querySelector('.goog-te-combo');
        if (combo) {
          resolve(combo);
          return;
        }

        if (Date.now() - started > timeoutMs) {
          resolve(null);
          return;
        }

        setTimeout(probe, 120);
      };

      probe();
    });
  }

  async function applyGoogleLanguage(lang) {
    const targetLang = lang === 'ko' ? 'ko' : 'en';
    setGoogleTranslateCookie(targetLang);

    if (!translateWidgetReady && typeof window.googleTranslateElementInit === 'function') {
      window.googleTranslateElementInit();
    }

    const combo = await waitForGoogleTranslateCombo();
    if (!combo) {
      return false;
    }

    const optionValues = Array.from(combo.options).map((option) => String(option.value || '').trim());
    let comboValue = targetLang;

    if (!optionValues.includes(comboValue)) {
      if (targetLang === 'en') {
        comboValue = optionValues.includes('') ? '' : (optionValues[0] || 'en');
      } else {
        comboValue = optionValues.find((value) => /^ko(?:-|$)/i.test(value)) || 'ko';
      }
    }

    if (combo.value !== comboValue) combo.value = comboValue;

    combo.dispatchEvent(new Event('change'));
    document.documentElement.setAttribute('lang', targetLang);
    return true;
  }

  function setGoogleTranslateCookie(lang) {
    const cookieValue = lang === 'ko' ? '/en/ko' : '/en/en';
    const maxAge = 60 * 60 * 24 * 365;
    const hostname = window.location.hostname || '';

    document.cookie = `googtrans=${cookieValue};path=/;max-age=${maxAge}`;

    if (hostname && hostname !== 'localhost' && /^\d+\.\d+\.\d+\.\d+$/.test(hostname) === false) {
      const parts = hostname.split('.');
      if (parts.length >= 2) {
        const rootDomain = `.${parts.slice(-2).join('.')}`;
        document.cookie = `googtrans=${cookieValue};domain=${rootDomain};path=/;max-age=${maxAge}`;
      }
    }
  }

  function initReloadToHome() {
    const navEntry = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || null;
    const isReload = navEntry
      ? navEntry.type === 'reload'
      : (performance.navigation && performance.navigation.type === 1);

    if (!isReload) return;

    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }

    const resetToHome = () => {
      if (window.location.hash) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }

      window.scrollTo({ top: 0, behavior: 'auto' });

      const homeLink = document.querySelector('.nav-link[href="#home"]');
      document.querySelectorAll('.nav-link').forEach((link) => link.classList.remove('active'));
      if (homeLink) homeLink.classList.add('active');
    };

    resetToHome();
    window.addEventListener('load', resetToHome, { once: true });
  }

  // ════════════════════════════════════════════════════════════════
  // NAVBAR
  // ════════════════════════════════════════════════════════════════
  function initNavbar() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const allNavLinks = document.querySelectorAll('.nav-link');

    // Scroll effect
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
      updateActiveNav();
    }, { passive: true });

    // Hamburger toggle
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    // Close menu on link click
    allNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target)) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
      }
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const navHeight = navbar.offsetHeight;
          const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });
  }

  function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    let current = '';

    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 120 && rect.bottom >= 120) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  // ════════════════════════════════════════════════════════════════
  // PARTICLES
  // ════════════════════════════════════════════════════════════════
  function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    const colors = ['#6c63ff', '#00d4ff', '#f5576c', '#ffffff'];
    const count = 25;

    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      const size = Math.random() * 4 + 1;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const left = Math.random() * 100;
      const duration = Math.random() * 15 + 10;
      const delay = Math.random() * 15;

      particle.style.cssText = `
        width: ${size}px; height: ${size}px;
        background: ${color};
        left: ${left}%;
        animation-duration: ${duration}s;
        animation-delay: -${delay}s;
      `;
      container.appendChild(particle);
    }
  }

  // ════════════════════════════════════════════════════════════════
  // SCROLL ANIMATIONS
  // ════════════════════════════════════════════════════════════════
  function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    const animatableSelectors = [
      '.feature-card', '.step-card', '.price-card',
      '.testimonial-card', '.video-card', '.photo-card'
    ];

    animatableSelectors.forEach(selector => {
      document.querySelectorAll(selector).forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s`;
        observer.observe(el);
      });
    });
  }

  // ════════════════════════════════════════════════════════════════
  // MEDIA TABS
  // ════════════════════════════════════════════════════════════════
  function initMediaTabs() {
    const tabs = document.querySelectorAll('.media-tab');
    const videosTab = document.getElementById('videosTab');
    const photosTab = document.getElementById('photosTab');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const tabName = tab.getAttribute('data-tab');
        if (tabName === 'videos') {
          videosTab.classList.remove('hidden');
          photosTab.classList.add('hidden');
        } else {
          videosTab.classList.add('hidden');
          photosTab.classList.remove('hidden');
        }
      });
    });
  }

  // ════════════════════════════════════════════════════════════════
  // PRICING TOGGLE
  // ════════════════════════════════════════════════════════════════
  function initPricingToggle() {
    const toggle = document.getElementById('billingToggle');
    const monthlyLabel = document.getElementById('monthlyLabel');
    const yearlyLabel = document.getElementById('yearlyLabel');
    const priceValues = document.querySelectorAll('.price-value');

    if (!toggle) return;

    toggle.addEventListener('change', () => {
      const isYearly = toggle.checked;
      monthlyLabel.classList.toggle('active', !isYearly);
      yearlyLabel.classList.toggle('active', isYearly);

      priceValues.forEach(el => {
        const monthlyText = el.getAttribute('data-monthly-label');
        const yearlyText = el.getAttribute('data-yearly-label');

        if (monthlyText !== null || yearlyText !== null) {
          el.textContent = isYearly
            ? (yearlyText || monthlyText || '')
            : (monthlyText || yearlyText || '');
          return;
        }

        const monthly = parseFloat(el.getAttribute('data-monthly'));
        const yearly = parseFloat(el.getAttribute('data-yearly'));
        const value = isYearly ? yearly : monthly;
        if (Number.isFinite(value)) {
          el.textContent = value === 0 ? '0' : value.toFixed(2);
        }
      });
    });
  }

  // ════════════════════════════════════════════════════════════════
  // CONTACT FORM
  // ════════════════════════════════════════════════════════════════
  function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = document.getElementById('submitContactBtn');
      const btnText = btn.querySelector('.btn-text');
      const btnLoading = btn.querySelector('.btn-loading');
      const alert = document.getElementById('contactAlert');

      // Show loading
      btnText.classList.add('hidden');
      btnLoading.classList.remove('hidden');
      btn.disabled = true;

      const data = {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        subject: form.subject.value.trim(),
        message: form.message.value.trim(),
      };

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
        const json = await res.json();

        alert.classList.remove('hidden', 'error', 'success');
        if (res.ok) {
          alert.classList.add('success');
          alert.textContent = '✅ ' + json.message;
          form.reset();
        } else {
          alert.classList.add('error');
          alert.textContent = '❌ ' + (json.error || 'Something went wrong.');
        }
      } catch (err) {
        alert.classList.remove('hidden');
        alert.classList.add('error');
        alert.textContent = '❌ Network error. Please try again.';
      } finally {
        btnText.classList.remove('hidden');
        btnLoading.classList.add('hidden');
        btn.disabled = false;
        setTimeout(() => alert.classList.add('hidden'), 5000);
      }
    });
  }

  // ════════════════════════════════════════════════════════════════
  // EMAIL PLATFORM PICKER
  // ════════════════════════════════════════════════════════════════
  function initEmailPlatformPicker() {
    const picker = document.getElementById('emailPlatformPicker');
    const toggle = document.getElementById('emailPickerToggle');
    const modal = document.getElementById('emailPlatformModal');
    const closeBtn = document.getElementById('emailPlatformClose');

    if (!picker || !toggle || !modal || !closeBtn) return;

    const closeModal = () => {
      modal.classList.add('hidden');
      modal.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('email-modal-open');
    };

    const openModal = () => {
      modal.classList.remove('hidden');
      modal.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('email-modal-open');
    };

    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeModal();
      } else {
        openModal();
      }
    });

    closeBtn.addEventListener('click', closeModal);

    modal.querySelectorAll('a.email-platform-card').forEach((link) => {
      link.addEventListener('click', () => {
        closeModal();
      });
    });

    modal.addEventListener('click', (e) => {
      if (e.target.closest('[data-close-email-modal="true"]')) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    });
  }

  function getProductModalByKey(modalKey) {
    const key = String(modalKey || '').trim();
    if (!key) return null;
    return document.querySelector(`[data-product-modal="${key}"]`);
  }

  function openProductModal(modal) {
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('product-modal-open');
  }

  function closeProductModal(modal) {
    if (!modal) return;
    modal.classList.remove('open');
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('product-modal-open');

    const frame = modal.querySelector('.product-modal-video iframe');
    if (frame) {
      const src = frame.getAttribute('src') || '';
      frame.setAttribute('src', src);
    }
  }

  function initProductCardPopup() {
    const triggers = document.querySelectorAll('[data-product-modal-target]');
    if (!triggers.length) return;

    const getModalFromTrigger = (trigger) => {
      const modalKey = trigger.getAttribute('data-product-modal-target');
      return getProductModalByKey(modalKey);
    };

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        openProductModal(getModalFromTrigger(trigger));
      });

      trigger.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        openProductModal(getModalFromTrigger(trigger));
      });
    });

    document.querySelectorAll('.product-modal').forEach((modal) => {
      modal.addEventListener('click', (e) => {
        if (e.target.closest('[data-close-product-modal="true"]') || e.target.closest('.product-modal-close')) {
          closeProductModal(modal);
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const openModal = document.querySelector('.product-modal.open');
      if (openModal) closeProductModal(openModal);
    });
  }

  function initProductDetailSlides() {
    const sliders = document.querySelectorAll('.product-detail-slider[data-autoplay="true"]');
    if (!sliders.length) return;

    sliders.forEach((slider) => {
      const slides = Array.from(slider.querySelectorAll('.product-detail-slide'));
      if (slides.length <= 1) return;

      let currentIndex = slides.findIndex((slide) => slide.classList.contains('is-active'));
      if (currentIndex < 0) currentIndex = 0;

      slides.forEach((slide, idx) => {
        slide.classList.toggle('is-active', idx === currentIndex);
      });

      const showNextSlide = () => {
        slides[currentIndex].classList.remove('is-active');
        currentIndex = (currentIndex + 1) % slides.length;
        slides[currentIndex].classList.add('is-active');
      };

      let timer = setInterval(showNextSlide, 5000);

      slider.addEventListener('mouseenter', () => {
        clearInterval(timer);
      });

      slider.addEventListener('mouseleave', () => {
        clearInterval(timer);
        timer = setInterval(showNextSlide, 5000);
      });
    });
  }

  function initSocialLinkPopups() {
    const socialLinks = document.querySelectorAll('.social-link[data-popup-url]');
    if (!socialLinks.length) return;

    socialLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        const url = link.getAttribute('data-popup-url');
        if (!url) return;

        e.preventDefault();

        const popupWidth = Math.min(window.innerWidth - 32, 560);
        const popupHeight = Math.min(window.innerHeight - 48, 720);
        const left = Math.max(0, Math.floor((window.screen.width - popupWidth) / 2));
        const top = Math.max(0, Math.floor((window.screen.height - popupHeight) / 2));
        const features = `popup=yes,width=${popupWidth},height=${popupHeight},left=${left},top=${top},noopener,noreferrer`;
        const popup = window.open(url, '_blank', features);

        // Popup can be blocked on some browsers/devices, so fallback to normal tab open.
        if (!popup) {
          window.open(url, '_blank', 'noopener,noreferrer');
        } else {
          popup.focus();
        }
      });
    });
  }

  // ════════════════════════════════════════════════════════════════
  // NEWSLETTER FORM
  // ════════════════════════════════════════════════════════════════
  function initNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = document.getElementById('newsletterEmail');
      const alert = document.getElementById('newsletterAlert');
      const email = input.value.trim();

      try {
        const res = await fetch('/api/subscribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        });
        const json = await res.json();

        alert.classList.remove('hidden', 'success', 'error');
        alert.classList.add(res.ok ? 'success' : 'error');
        alert.textContent = res.ok ? '✅ ' + json.message : '❌ ' + json.error;
        if (res.ok) input.value = '';
      } catch {
        alert.classList.remove('hidden');
        alert.classList.add('error');
        alert.textContent = '❌ Network error. Please try again.';
      }
      setTimeout(() => alert.classList.add('hidden'), 4000);
    });
  }

  // ════════════════════════════════════════════════════════════════
  // PROMPTER ANIMATION (Hero)
  // ════════════════════════════════════════════════════════════════
  function initPrompterAnimation() {
    const lines = document.querySelectorAll('.prompter-text p');
    if (!lines.length) return;

    let currentLine = 0;

    setInterval(() => {
      lines.forEach(l => l.classList.remove('active-line'));
      currentLine = (currentLine + 1) % lines.length;
      lines[currentLine].classList.add('active-line');
    }, 1800);
  }

  // ════════════════════════════════════════════════════════════════
  // TRACK PAGE VISIT
  // ════════════════════════════════════════════════════════════════
  function trackPageVisit() {
    const sid = getOrCreateSessionId();
    fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId: sid, page: window.location.pathname }),
    }).catch(() => {});
  }

  function getOrCreateSessionId() {
    let sid = sessionStorage.getItem('cp_session');
    if (!sid) {
      sid = 'anon_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
      sessionStorage.setItem('cp_session', sid);
    }
    return sid;
  }
})();
