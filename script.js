// Utility: clamp and smooth count-up

function animateCount(el, duration = 1200) {

  const target = Number(el.getAttribute('data-count') || '0');

  const start = 0;

  const startTime = performance.now();

  function frame(now) {

    const p = Math.min(1, (now - startTime) / duration);

    const eased = 1 - Math.pow(1 - p, 3);

    el.textContent = Math.round(start + (target - start) * eased).toLocaleString();

    if (p < 1) requestAnimationFrame(frame);

  }

  requestAnimationFrame(frame);

}

document.addEventListener('DOMContentLoaded', () => {

  // Year

  const yearEl = document.getElementById('year');

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle

  const navToggle = document.getElementById('navToggle');

  const navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {

    navToggle.addEventListener('click', () => {

      const open = navMenu.classList.toggle('open');

      navToggle.setAttribute('aria-expanded', String(open));

    });

    // Close menu when clicking a link (mobile)

    navMenu.querySelectorAll('a').forEach(a => {

      a.addEventListener('click', () => {

        navMenu.classList.remove('open');

        navToggle.setAttribute('aria-expanded', 'false');

      });

    });

  }

  // Theme toggle with localStorage

  const themeToggle = document.getElementById('themeToggle');

  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

  const savedTheme = localStorage.getItem('theme');

  const root = document.body;

  root.setAttribute('data-theme', savedTheme || (prefersDark ? 'dark' : 'light'));

  if (themeToggle) {

    themeToggle.addEventListener('click', () => {

      const current = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';

      root.setAttribute('data-theme', current);

      localStorage.setItem('theme', current);

      themeToggle.setAttribute('aria-pressed', String(current === 'dark'));

    });

  }

  // Animate stats when visible

  const statEls = document.querySelectorAll('.stat-value');

  const observer = new IntersectionObserver((entries, obs) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        animateCount(entry.target, 1200);

        obs.unobserve(entry.target);

      }

    });

  }, { threshold: 0.4 });

  statEls.forEach(el => observer.observe(el));

  // Back to top

  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {

    const show = window.scrollY > 600;

    backToTop.classList.toggle('show', show);

  });

  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Basic contact form validation (client-side only)

  const form = document.getElementById('contactForm');

  const status = document.getElementById('formStatus');

  function setError(field, message = '') {

    const small = field.parentElement.querySelector('.error');

    if (small) small.textContent = message;

  }

  function validateEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  }

  if (form) {

    form.addEventListener('submit', (e) => {

      e.preventDefault();

      const name = form.name;

      const email = form.email;

      const message = form.message;

      let ok = true;

      if (!name.value.trim()) { setError(name, 'Name is required.'); ok = false; } else setError(name);

      if (!validateEmail(email.value)) { setError(email, 'Enter a valid email.'); ok = false; } else setError(email);

      if (!message.value.trim()) { setError(message, 'Message cannot be empty.'); ok = false; } else setError(message);

      if (!ok) { status.textContent = 'Please correct the errors above.'; return; }

      // Simulated send

      status.textContent = 'Sending...';

      setTimeout(() => {

        status.textContent = 'Message sent! (This is a demo—wire this to your backend or email service.)';

        form.reset();

      }, 800);

    });

  }

});