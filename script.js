/* ============================================================
   BRAID BAR — script.js
   Animations, mobile menu, sticky header, scroll effects
   ============================================================ */

(function () {
  'use strict';

  /* ── DOM REFS ── */
  const header      = document.getElementById('site-header');
  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobile-menu');
  const backToTop   = document.getElementById('backToTop');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  /* ────────────────────────────────────────────
     1. STICKY HEADER — add .scrolled class
  ──────────────────────────────────────────── */
  function onScroll() {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Back to top visibility
    if (window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Run once on load

  /* ────────────────────────────────────────────
     2. MOBILE MENU TOGGLE
  ──────────────────────────────────────────── */
  function openMenu() {
    mobileMenu.classList.add('open');
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    mobileMenu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = '';
  }

  function closeMenu() {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', function () {
    const isOpen = mobileMenu.classList.contains('open');
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close menu when a link is clicked
  mobileLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Close menu on outside click
  document.addEventListener('click', function (e) {
    if (
      mobileMenu.classList.contains('open') &&
      !mobileMenu.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      closeMenu();
    }
  });

  // Close menu on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      closeMenu();
      hamburger.focus();
    }
  });

  /* ────────────────────────────────────────────
     3. SMOOTH SCROLL — anchor links
  ──────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerHeight = header.offsetHeight;
        const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
    });
  });

  /* ────────────────────────────────────────────
     4. INTERSECTION OBSERVER — fade animations
  ──────────────────────────────────────────── */
  const animatedEls = document.querySelectorAll('.fade-in, .fade-up');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -48px 0px',
      }
    );

    animatedEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback for browsers without IntersectionObserver
    animatedEls.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ────────────────────────────────────────────
     5. BACK TO TOP BUTTON
  ──────────────────────────────────────────── */
  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ────────────────────────────────────────────
     6. HERO PARALLAX (subtle)
  ──────────────────────────────────────────── */
  const heroImg = document.querySelector('.hero-img');

  if (heroImg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let ticking = false;

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          const scrollY = window.scrollY;
          const heroHeight = document.querySelector('.hero').offsetHeight;
          if (scrollY < heroHeight) {
            const offset = scrollY * 0.35;
            heroImg.style.transform = 'translateY(' + offset + 'px)';
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ────────────────────────────────────────────
     7. SERVICE CARD — stagger on scroll
  ──────────────────────────────────────────── */
  // Re-assign stagger delays based on card index within each visible group
  document.querySelectorAll('.services-grid').forEach(function (grid) {
    const cards = grid.querySelectorAll('.service-card');
    cards.forEach(function (card, index) {
      card.style.transitionDelay = (index * 0.08) + 's';
    });
  });

  /* ────────────────────────────────────────────
     8. GALLERY HOVER — keyboard accessible
  ──────────────────────────────────────────── */
  document.querySelectorAll('.gallery-item').forEach(function (item) {
    item.setAttribute('tabindex', '0');

    item.addEventListener('focus', function () {
      this.querySelector('.gallery-overlay').style.opacity = '1';
    });

    item.addEventListener('blur', function () {
      this.querySelector('.gallery-overlay').style.opacity = '';
    });
  });

  /* ────────────────────────────────────────────
     9. ACTIVE NAV LINK — highlight on scroll
  ──────────────────────────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-desktop a[href^="#"]');

  function updateActiveNav() {
    const scrollPos = window.scrollY + header.offsetHeight + 80;

    sections.forEach(function (section) {
      const top    = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id     = section.getAttribute('id');
      const link   = document.querySelector('.nav-desktop a[href="#' + id + '"]');

      if (link) {
        if (scrollPos >= top && scrollPos < bottom) {
          navLinks.forEach(function (l) { l.classList.remove('active-nav'); });
          link.classList.add('active-nav');
        }
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // Inject active nav style
  const activeStyle = document.createElement('style');
  activeStyle.textContent = '.nav-desktop a.active-nav { color: var(--accent) !important; } .nav-desktop a.active-nav::after { transform: scaleX(1) !important; }';
  document.head.appendChild(activeStyle);

  /* ────────────────────────────────────────────
     10. LAZY IMAGE LOADING FALLBACK
  ──────────────────────────────────────────── */
  if ('loading' in HTMLImageElement.prototype) {
    // Native lazy loading supported — nothing needed
  } else {
    // Polyfill: load all lazy images immediately
    document.querySelectorAll('img[loading="lazy"]').forEach(function (img) {
      img.src = img.src;
    });
  }

  /* ────────────────────────────────────────────
     11. PHONE LINK TRACKING (GA-ready)
  ──────────────────────────────────────────── */
  document.querySelectorAll('a[href^="tel:"]').forEach(function (link) {
    link.addEventListener('click', function () {
      if (typeof gtag !== 'undefined') {
        gtag('event', 'phone_click', {
          event_category: 'engagement',
          event_label: 'braid_bar_phone',
        });
      }
    });
  });

  /* ────────────────────────────────────────────
     12. INIT — trigger animations for
         elements already in view on load
  ──────────────────────────────────────────── */
  function triggerInViewOnLoad() {
    animatedEls.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add('visible');
      }
    });
  }

  // Slight delay to allow CSS to settle
  setTimeout(triggerInViewOnLoad, 100);

})();
