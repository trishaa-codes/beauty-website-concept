/* ==========================================
   GLOW BEAUTY STUDIO – Interactivity
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Sticky navbar ---------- */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (window.scrollY > 40) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');

    // Back to top
    const backTop = document.getElementById('backTop');
    if (window.scrollY > 600) backTop.classList.add('visible');
    else backTop.classList.remove('visible');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav toggle ---------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  // Close on link click
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ---------- Back to top ---------- */
  document.getElementById('backTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Scroll reveal (IntersectionObserver) ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => io.observe(el));

  /* ---------- Testimonials carousel ---------- */
  const track = document.getElementById('testimonialTrack');
  const dotsWrap = document.getElementById('tDots');
  const prevBtn = document.querySelector('.t-prev');
  const nextBtn = document.querySelector('.t-next');

  if (track && dotsWrap) {
    const cards = Array.from(track.children);
    let perView = getPerView();
    let pageCount = Math.max(1, Math.ceil(cards.length / perView));
    let current = 0;

    function getPerView() {
      if (window.innerWidth <= 720) return 1;
      if (window.innerWidth <= 1024) return 2;
      return 3;
    }

    function buildDots() {
      dotsWrap.innerHTML = '';
      for (let i = 0; i < pageCount; i++) {
        const b = document.createElement('button');
        b.setAttribute('aria-label', `Go to slide ${i + 1}`);
        if (i === 0) b.classList.add('active');
        b.addEventListener('click', () => goTo(i));
        dotsWrap.appendChild(b);
      }
    }

    function goTo(idx) {
      current = (idx + pageCount) % pageCount;
      const cardWidth = cards[0].getBoundingClientRect().width + 28; // gap
      track.scrollTo({ left: cardWidth * perView * current, behavior: 'smooth' });
      Array.from(dotsWrap.children).forEach((d, i) => {
        d.classList.toggle('active', i === current);
      });
    }

    prevBtn.addEventListener('click', () => goTo(current - 1));
    nextBtn.addEventListener('click', () => goTo(current + 1));

    // Recalculate on resize
    window.addEventListener('resize', () => {
      const newPerView = getPerView();
      if (newPerView !== perView) {
        perView = newPerView;
        pageCount = Math.max(1, Math.ceil(cards.length / perView));
        current = 0;
        buildDots();
        track.scrollTo({ left: 0 });
      }
    });

    buildDots();

    // Auto-rotate
    let auto = setInterval(() => goTo(current + 1), 6000);
    [track, prevBtn, nextBtn].forEach(el => {
      el.addEventListener('mouseenter', () => clearInterval(auto));
      el.addEventListener('mouseleave', () => {
        clearInterval(auto);
        auto = setInterval(() => goTo(current + 1), 6000);
      });
    });
  }

  /* ---------- Booking form ---------- */
  const form = document.getElementById('booking');
  const status = document.getElementById('formStatus');

  if (form) {
    // Set min date = today
    const dateInput = document.getElementById('bf-date');
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.min = today;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      status.className = 'form-status';
      status.textContent = '';

      // simple validation
      const required = form.querySelectorAll('[required]');
      let valid = true;
      required.forEach(input => {
        if (!input.value.trim()) {
          valid = false;
          input.style.borderColor = '#b76e79';
        } else {
          input.style.borderColor = '';
        }
      });

      if (!valid) {
        status.textContent = 'Please fill in all required fields.';
        status.classList.add('error');
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
      submitBtn.disabled = true;

      // Simulate submit
      setTimeout(() => {
        const name = form.querySelector('#bf-name').value.split(' ')[0];
        status.textContent = `Thank you, ${name}! Your appointment request has been received. We'll confirm by email within 24 hours.`;
        status.classList.add('success');
        form.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

        // Clear status after a while
        setTimeout(() => {
          status.textContent = '';
          status.className = 'form-status';
        }, 8000);
      }, 1100);
    });
  }

  /* ---------- Smooth scroll polyfill for older browsers ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ---------- Subtle parallax on hero ---------- */
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg && window.matchMedia('(min-width: 1024px)').matches) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < window.innerHeight) {
        heroBg.style.transform = `translateY(${y * 0.3}px) scale(${1 + y * 0.0003})`;
      }
    }, { passive: true });
  }
});
