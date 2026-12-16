/* =========================================================
   Dream Chasers Academy - Landing interactions
   - mobile menu + submenu toggles
   - sticky header shadow
   - hero image slideshow (paused for reduced motion)
   - scroll reveal via IntersectionObserver
   - MailerLite newsletter success state
   ========================================================= */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('primary-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // Submenu accordions on small screens
    nav.querySelectorAll('.has-sub > a').forEach(function (link) {
      link.addEventListener('click', function (e) {
        if (window.matchMedia('(max-width: 980px)').matches) {
          e.preventDefault();
          var item = link.parentElement;
          var expanded = item.classList.toggle('is-expanded');
          link.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        }
      });
    });

    // Close when clicking a real link
    nav.querySelectorAll('.sub-menu a, .nav-menu > li:not(.has-sub) a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Header shadow on scroll ---------- */
  var header = document.querySelector('.header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Hero slideshow ---------- */
  var slides = document.querySelectorAll('.hero-slide');
  if (slides.length > 1 && !reduceMotion) {
    var current = 0;
    setInterval(function () {
      slides[current].classList.remove('is-active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('is-active');
    }, 6000);
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

    revealEls.forEach(function (el) { observer.observe(el); });
    // Hero content reveals immediately on load
    document.querySelectorAll('.hero .reveal').forEach(function (el) {
      requestAnimationFrame(function () { el.classList.add('is-visible'); });
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- MailerLite newsletter ---------- */
  var form = document.querySelector('.community-form');
  if (form) {
    form.addEventListener('submit', function () {
      // Native form posts to MailerLite in a new tab; show inline confirmation.
      var success = document.querySelector('.community-success');
      if (success) {
        form.hidden = true;
        success.hidden = false;
      }
    });
  }
})();
