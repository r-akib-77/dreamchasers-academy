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
  var mobileQuery = window.matchMedia('(max-width: 1024px)');

  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle('is-open', open);
      document.body.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    toggle.addEventListener('click', function () {
      setOpen(!nav.classList.contains('is-open'));
    });

    // Submenu accordions on small screens
    nav.querySelectorAll('.has-sub > a').forEach(function (link) {
      link.addEventListener('click', function (e) {
        if (mobileQuery.matches) {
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
        setOpen(false);
      });
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });

    // Reset state when leaving the mobile breakpoint
    var onBreakpoint = function (e) {
      if (!e.matches) {
        setOpen(false);
        nav.querySelectorAll('.has-sub.is-expanded').forEach(function (item) {
          item.classList.remove('is-expanded');
        });
      }
    };
    if (mobileQuery.addEventListener) {
      mobileQuery.addEventListener('change', onBreakpoint);
    } else if (mobileQuery.addListener) {
      mobileQuery.addListener(onBreakpoint);
    }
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
