/* script.js — Minimal vanilla JS (~35 lines) */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile navigation toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isOpen));
      navLinks.classList.toggle('is-open', !isOpen);
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('is-open');
      });
    });
  }

  // 2. Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-link');

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navItems.forEach(item => {
            item.classList.toggle('active', item.getAttribute('href') === `#${entry.target.id}`);
          });
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });

    sections.forEach(sec => observer.observe(sec));
  }

  // 3. Subtle reveal-on-scroll (max 300ms)
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    reveals.forEach(el => revealObserver.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('visible'));
  }

  // 4. Focus chat input when arriving at #ask
  function focusAskInput() {
    const input = document.getElementById('chat-input');
    if (input) {
      input.focus({ preventScroll: true });
    }
  }

  document.querySelectorAll('a[href="#ask"]').forEach(link => {
    link.addEventListener('click', () => {
      setTimeout(focusAskInput, 500);
    });
  });

  window.addEventListener('hashchange', () => {
    if (window.location.hash === '#ask') {
      setTimeout(focusAskInput, 300);
    }
  });

  if (window.location.hash === '#ask') {
    setTimeout(focusAskInput, 400);
  }
});
