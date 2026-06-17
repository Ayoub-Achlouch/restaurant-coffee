(function () {
  'use strict';

  // ===== Navbar scroll effect =====
  const navbar = document.getElementById('navbar');

  function handleNavScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // ===== Mobile navigation =====
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  function toggleMenu() {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  }

  hamburger.addEventListener('click', toggleMenu);

  // Close menu on link click
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    link.addEventListener('click', function () {
      if (navLinks.classList.contains('open')) {
        toggleMenu();
      }
    });
  });

  // Close menu on escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      toggleMenu();
    }
  });

  // ===== Menu tabs =====
  const tabs = document.querySelectorAll('.menu-tab');
  const grids = {
    coffee: document.getElementById('menuCoffee'),
    food: document.getElementById('menuFood'),
  };

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');

      Object.keys(grids).forEach(function (key) {
        grids[key].classList.toggle('active', key === tab.dataset.category);
      });
    });
  });

  // ===== Testimonial slider =====
  let currentSlide = 0;
  const slides = document.querySelectorAll('.testimonial-card');
  const dots = document.querySelectorAll('.dot');

  function showSlide(index) {
    slides.forEach(function (s) { s.classList.remove('active'); });
    dots.forEach(function (d) { d.classList.remove('active'); });
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
  }

  dots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      showSlide(parseInt(dot.dataset.index));
    });
  });

  // Auto-rotate testimonials
  let testimonialInterval = setInterval(function () {
    var next = (currentSlide + 1) % slides.length;
    showSlide(next);
  }, 5000);

  // Pause on hover
  document.querySelector('.testimonials-slider').addEventListener('mouseenter', function () {
    clearInterval(testimonialInterval);
  });

  document.querySelector('.testimonials-slider').addEventListener('mouseleave', function () {
    testimonialInterval = setInterval(function () {
      var next = (currentSlide + 1) % slides.length;
      showSlide(next);
    }, 5000);
  });

  // ===== Scroll-triggered counter animation =====
  var countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;
    var counters = document.querySelectorAll('.stat-number');
    countersAnimated = true;

    counters.forEach(function (counter) {
      var target = parseInt(counter.getAttribute('data-target'));
      var current = 0;
      var increment = Math.ceil(target / 60);
      var interval = setInterval(function () {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(interval);
        }
        counter.textContent = current + (target === 98 ? '%' : '+');
      }, 30);
    });
  }

  // ===== Scroll reveal (Intersection Observer) =====
  var fadeElements = document.querySelectorAll('.fade-in');

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');

        // Trigger counter animation when stat section is visible
        if (entry.target.closest('.hero-stats') || entry.target.closest('.hero')) {
          animateCounters();
        }
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px',
  });

  fadeElements.forEach(function (el) {
    observer.observe(el);
  });

  // Also trigger counters if hero is already visible on load
  if (document.querySelector('.hero').getBoundingClientRect().top < window.innerHeight) {
    setTimeout(animateCounters, 500);
  }

  // ===== Smooth anchor scroll (fallback for older browsers) =====
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        var navH = navbar.offsetHeight;
        var targetPos = target.getBoundingClientRect().top + window.pageYOffset - navH;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });

})();
