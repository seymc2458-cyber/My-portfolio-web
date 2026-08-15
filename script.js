/* ==========================================================================
   PORTFOLIO SCRIPT
   Handles: mobile nav toggle, light/dark theme toggle (persisted),
   active nav-link highlighting on scroll, back-to-top visibility,
   footer year, and a basic contact-form submit handler.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------- Footer year ---------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------- Mobile nav toggle ---------------- */
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close mobile nav after tapping a link
    nav.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------------- Theme toggle (persisted in localStorage) ---------------- */
  const themeToggle = document.getElementById('theme-toggle');
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('portfolio-theme');

  if (savedTheme) {
    root.setAttribute('data-theme', savedTheme);
  } else {
    // Respect the visitor's OS-level preference on first visit
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    root.setAttribute('data-theme', prefersLight ? 'light' : 'dark');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('portfolio-theme', next);
    });
  }

  /* ---------------- Active nav-link highlighting on scroll ---------------- */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

    sections.forEach(section => observer.observe(section));
  }

  /* ---------------- Back-to-top button visibility ---------------- */
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    const toggleBackToTop = () => {
      backToTop.style.opacity = window.scrollY > 480 ? '1' : '0.35';
    };
    toggleBackToTop();
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
  }

  /* ---------------- Sticky header shadow on scroll ---------------- */
  const header = document.getElementById('site-header');
  if (header) {
    const toggleHeaderShadow = () => {
      header.style.boxShadow = window.scrollY > 8 ? 'var(--shadow-md)' : 'none';
    };
    toggleHeaderShadow();
    window.addEventListener('scroll', toggleHeaderShadow, { passive: true });
  }

  /* ---------------- Contact form (outline only — no backend wired up) ----------------
     To make this actually send messages once deployed on Vercel, wire it to:
       - a form backend like Formspree / Getform (change the fetch URL below), or
       - a Vercel Serverless Function at /api/contact that sends email via
         a provider such as Resend or SendGrid.
     For now it just validates and shows a confirmation message. */
  const form = document.getElementById('contact-form');
  const formNote = document.getElementById('form-note');

  if (form && formNote) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        formNote.textContent = 'Please fill in every field before sending.';
        formNote.style.color = 'var(--danger)';
        return;
      }

      // Placeholder success state — replace with a real fetch() call to your
      // form backend or Vercel API route when you wire this up.
      formNote.textContent = 'Thanks! Your message has been noted (connect a form backend to actually deliver it).';
      formNote.style.color = 'var(--accent-2)';
      form.reset();
    });
  }
});
