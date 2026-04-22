/* =============================================
   RESTAURANT WEBSITE – script.js
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── NAVBAR SCROLL ─── */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ─── MOBILE HAMBURGER ─── */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  // Close mobile menu when a link is clicked
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });

  /* ─── HERO SLIDER ─── */
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  let currentSlide = 0;
  let autoSlideTimer;

  function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  function nextSlide() { goToSlide(currentSlide + 1); }
  function prevSlide() { goToSlide(currentSlide - 1); }

  function startAutoSlide() {
    autoSlideTimer = setInterval(nextSlide, 5000);
  }
  function resetAutoSlide() {
    clearInterval(autoSlideTimer);
    startAutoSlide();
  }

  document.getElementById('nextSlide').addEventListener('click', () => { nextSlide(); resetAutoSlide(); });
  document.getElementById('prevSlide').addEventListener('click', () => { prevSlide(); resetAutoSlide(); });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { goToSlide(i); resetAutoSlide(); });
  });

  // Touch / swipe support
  let touchStartX = 0;
  const heroEl = document.querySelector('.hero');
  heroEl.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  heroEl.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? nextSlide() : prevSlide();
      resetAutoSlide();
    }
  }, { passive: true });

  startAutoSlide();

  /* ─── MENU TABS ─── */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const menuContents = document.querySelectorAll('.menu-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabBtns.forEach(b => b.classList.remove('active'));
      menuContents.forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const el = document.getElementById(target);
      if (el) {
        el.classList.add('active');
        // Animate menu items
        el.querySelectorAll('.menu-item').forEach((item, i) => {
          item.style.opacity = '0';
          item.style.transform = 'translateY(20px)';
          setTimeout(() => {
            item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          }, i * 60);
        });
      }
    });
  });

  /* ─── SCROLL REVEAL ─── */
  const revealEls = document.querySelectorAll(
    '.about-grid, .service-card, .specialty-text, .specialty-image, ' +
    '.section-header, .menu-tabs, .menu-grid, .gallery-item, ' +
    '.chef-card, .blog-card, .testimonial-left, .testimonial-right, ' +
    '.contact-item, .stat, .book-inner'
  );

  revealEls.forEach(el => el.classList.add('reveal'));

  // Add directional variants
  document.querySelectorAll('.about-images, .specialty-text, .testimonial-left, .chef-info')
    .forEach(el => { el.classList.remove('reveal'); el.classList.add('reveal-left'); });
  document.querySelectorAll('.about-text, .specialty-image, .testimonial-right, .chef-photo')
    .forEach(el => { el.classList.remove('reveal'); el.classList.add('reveal-right'); });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    .forEach(el => revealObserver.observe(el));

  /* ─── SERVICE CARDS STAGGER ─── */
  const serviceObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const cards = entry.target.querySelectorAll('.service-card');
        cards.forEach((card, i) => {
          card.style.opacity = '0';
          card.style.transform = 'translateY(30px)';
          setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease, background 0.35s, box-shadow 0.35s';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, i * 120);
        });
        serviceObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  const servicesGrid = document.querySelector('.services-grid');
  if (servicesGrid) serviceObserver.observe(servicesGrid);

  /* ─── STATS COUNTER ─── */
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.stat-num').forEach(numEl => {
          const target = parseInt(numEl.dataset.target, 10);
          const duration = 1800;
          const step = Math.ceil(target / (duration / 16));
          let current = 0;
          const timer = setInterval(() => {
            current = Math.min(current + step, target);
            numEl.textContent = current.toLocaleString();
            if (current >= target) clearInterval(timer);
          }, 16);
        });
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  const statsStrip = document.querySelector('.stats-strip');
  if (statsStrip) statsObserver.observe(statsStrip);

  /* ─── BLOG CARD STAGGER ─── */
  const blogObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.blog-card').forEach((card, i) => {
          card.style.opacity = '0';
          card.style.transform = 'translateY(40px)';
          setTimeout(() => {
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease, box-shadow 0.35s';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, i * 150);
        });
        blogObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  const blogGrid = document.querySelector('.blog-grid');
  if (blogGrid) blogObserver.observe(blogGrid);

  /* ─── GALLERY ITEMS STAGGER ─── */
  const galleryObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.gallery-item').forEach((item, i) => {
          item.style.opacity = '0';
          setTimeout(() => {
            item.style.transition = 'opacity 0.5s ease';
            item.style.opacity = '1';
          }, i * 100);
        });
        galleryObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  const galleryGrid = document.querySelector('.gallery-grid');
  if (galleryGrid) galleryObserver.observe(galleryGrid);

  /* ─── BOOKING FORM HANDLER ─── */
  window.handleBooking = function(btn) {
    const form = btn.closest('.book-form');
    const name = form.querySelector('input[type="text"]').value.trim();
    const email = form.querySelector('input[type="email"]').value.trim();

    if (!name) { showToast('Please enter your name.', 'error'); return; }
    if (!email || !email.includes('@')) { showToast('Please enter a valid email address.', 'error'); return; }

    btn.textContent = 'Booking...';
    btn.disabled = true;

    setTimeout(() => {
      showToast('🎉 Your table has been booked! We\'ll be in touch shortly.', 'success');
      form.querySelectorAll('input, textarea').forEach(el => el.value = '');
      btn.textContent = 'Book Table';
      btn.disabled = false;
    }, 1400);
  };

  /* ─── TOAST NOTIFICATION ─── */
  function showToast(message, type = 'success') {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed;
      bottom: 32px;
      left: 50%;
      transform: translateX(-50%) translateY(60px);
      background: ${type === 'success' ? '#2d7a4f' : '#c0392b'};
      color: white;
      padding: 14px 28px;
      font-family: 'Lato', sans-serif;
      font-size: 0.93rem;
      font-weight: 700;
      letter-spacing: 0.04em;
      z-index: 9999;
      box-shadow: 0 10px 40px rgba(0,0,0,0.3);
      transition: transform 0.4s cubic-bezier(0.4,0,0.2,1), opacity 0.4s ease;
      opacity: 0;
      max-width: 90vw;
      text-align: center;
    `;
    document.body.appendChild(toast);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        toast.style.transform = 'translateX(-50%) translateY(0)';
        toast.style.opacity = '1';
      });
    });
    setTimeout(() => {
      toast.style.transform = 'translateX(-50%) translateY(60px)';
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 400);
    }, 3500);
  }

  /* ─── SMOOTH SCROLL FOR ANCHOR LINKS ─── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 72; // navbar height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ─── PARALLAX on CTA banners ─── */
  const parallaxEls = document.querySelectorAll('.cta-banner, .book-section');
  const onParallax = () => {
    parallaxEls.forEach(el => {
      const rect = el.getBoundingClientRect();
      const speed = 0.3;
      const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * speed;
      el.style.backgroundPositionY = `calc(50% + ${offset}px)`;
    });
  };
  window.addEventListener('scroll', onParallax, { passive: true });

});
