/* H&M Electrical Services — site scripts */

(function() {
  'use strict';

  // Mobile menu toggle
  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      const icon = toggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('ti-menu-2');
        icon.classList.toggle('ti-x');
      }
    });
    // Close menu when clicking a link
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => links.classList.remove('open'));
    });
  }

  // Scroll-triggered reveals
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
    reveals.forEach(el => io.observe(el));
  } else {
    // Fallback: make everything visible
    reveals.forEach(el => el.classList.add('visible'));
  }

  // Contact form via Formspree (works once endpoint is set)
  // To activate: sign up free at formspree.io, replace YOUR_FORM_ID below
  const forms = document.querySelectorAll('form[data-form="contact"]');
  forms.forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const original = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Sending…';

      const formData = new FormData(form);
      const endpoint = form.getAttribute('action');

      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });
        if (res.ok) {
          form.style.display = 'none';
          // Find the success message that's a sibling/within the same parent
          const success = form.parentElement.querySelector('.form-success');
          if (success) success.classList.add('show');
        } else {
          throw new Error('submission failed');
        }
      } catch (err) {
        btn.disabled = false;
        btn.textContent = original;
        alert('Sorry — something went wrong. Please call us directly at 269-720-1018.');
      }
    });
  });
})();
