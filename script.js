/* ============================================================
   PORTFOLIO — MAIN SCRIPT
   Theme toggle, nav behavior, scroll animations, stat counters
   ============================================================ */

(() => {
  'use strict';

  // ── DOM refs ──────────────────────────────────────────────
  const html         = document.documentElement;
  const navbar       = document.getElementById('navbar');
  const themeToggle  = document.getElementById('theme-toggle');
  const mobileBtn    = document.getElementById('mobile-menu-btn');
  const navLinks     = document.getElementById('nav-links');
  const navAnchors   = document.querySelectorAll('.nav-link');
  const sections     = document.querySelectorAll('.section, .footer');

  // ── Theme ─────────────────────────────────────────────────
  const THEME_KEY = 'portfolio-theme';

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
  }

  // Load saved or OS preference
  const saved = localStorage.getItem(THEME_KEY);
  if (saved) {
    applyTheme(saved);
  } else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? 'dark' : 'light');
  }

  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  // ── Mobile menu ───────────────────────────────────────────
  mobileBtn.addEventListener('click', () => {
    mobileBtn.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close on link click
  navAnchors.forEach(link => {
    link.addEventListener('click', () => {
      mobileBtn.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  // ── Navbar scroll effect ─────────────────────────────────
  let lastScroll = 0;

  function handleScroll() {
    const scrollY = window.scrollY;

    // Shadow after scrolling
    if (scrollY > 10) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScroll = scrollY;
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  // ── Active nav highlighting ──────────────────────────────
  function updateActiveNav() {
    const scrollPos = window.scrollY + 150;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navAnchors.forEach(a => {
          a.classList.remove('active');
          if (a.getAttribute('href') === `#${id}`) {
            a.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // ── Scroll reveal animation ──────────────────────────────
  function initReveal() {
    // Tag elements for reveal
    const revealTargets = document.querySelectorAll(
      '.section-header, .about-paragraph, .stat-card, .timeline-content, ' +
      '.project-card, .skill-group, .education-card, .footer-text, .footer-link-card'
    );

    revealTargets.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );

    revealTargets.forEach(el => observer.observe(el));
  }

  // ── Stat counter animation ───────────────────────────────
  function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.getAttribute('data-count'), 10);
            const duration = 1200;
            const start = performance.now();

            function step(now) {
              const elapsed = now - start;
              const progress = Math.min(elapsed / duration, 1);
              // Ease out quad
              const eased = 1 - (1 - progress) * (1 - progress);
              el.textContent = Math.round(eased * target);

              if (progress < 1) {
                requestAnimationFrame(step);
              }
            }

            requestAnimationFrame(step);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(el => observer.observe(el));
  }

  // ── Smooth scroll for anchor links ───────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ── Stagger project cards on reveal ──────────────────────
  function staggerCards() {
    const cards = document.querySelectorAll('.project-card');
    cards.forEach((card, i) => {
      card.style.transitionDelay = `${i * 0.1}s`;
    });
  }

  // ── Initialize ───────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', () => {
    initReveal();
    animateCounters();
    staggerCards();
    updateActiveNav();
  });

  // Run immediately if DOM is already loaded
  if (document.readyState !== 'loading') {
    initReveal();
    animateCounters();
    staggerCards();
    updateActiveNav();
  }
})();
