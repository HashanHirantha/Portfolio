/* ==========================================================================
   HASHAN HIRANTHA — PORTFOLIO JAVASCRIPT
   Interactions: Typewriter, Scroll Parallax, Number Counters, Dual Theme & Palette
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. TypeWriter Effect for Hero Subtitle ---------- */
  class TypeWriter {
    constructor(element, words, waitTime = 2000) {
      this.element = element;
      this.words = words;
      this.waitTime = waitTime;
      this.wordIndex = 0;
      this.charIndex = 0;
      this.isDeleting = false;
      this.type();
    }

    type() {
      const current = this.words[this.wordIndex];

      if (this.isDeleting) {
        this.charIndex--;
      } else {
        this.charIndex++;
      }

      this.element.textContent = current.substring(0, this.charIndex);

      let typeSpeed = this.isDeleting ? 35 : 75;

      if (!this.isDeleting && this.charIndex === current.length) {
        typeSpeed = this.waitTime;
        this.isDeleting = true;
      } else if (this.isDeleting && this.charIndex === 0) {
        this.isDeleting = false;
        this.wordIndex = (this.wordIndex + 1) % this.words.length;
        typeSpeed = 400;
      }

      setTimeout(() => this.type(), typeSpeed);
    }
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const typedEl = document.getElementById('typed-text');
  if (typedEl) {
    const roles = [
      'Cloud-Native & DevOps Explorer',
      'Docker & CI/CD Builder',
      'CS Undergraduate @ USJ',
      'Open Source Contributor',
      'Full-Stack Web Architect'
    ];
    if (prefersReducedMotion) {
      typedEl.textContent = roles[0];
    } else {
      new TypeWriter(typedEl, roles, 2200);
    }
  }

  /* ---------- 2. Topbar Scroll Blur & Border ---------- */
  const topbar = document.getElementById('topbar');
  const handleScroll = () => {
    if (window.scrollY > 40) {
      topbar.classList.add('scrolled');
    } else {
      topbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ---------- 3. Active Nav Link Tracking on Scroll ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.topbar-nav a, .mobile-menu a');

  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 180;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;

    if (atBottom && sections.length > 0) {
      const lastId = sections[sections.length - 1].getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${lastId}`);
      });
      return;
    }

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };
  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  /* ---------- 4. Mobile Menu Toggle ---------- */
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileToggle && mobileMenu) {
    const closeMobileMenu = () => {
      mobileMenu.classList.remove('active');
      mobileToggle.classList.remove('active');
      mobileToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('active');
      mobileToggle.classList.toggle('active', isOpen);
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
        closeMobileMenu();
      }
    });
  }

  /* ---------- 5. Palette Toggle: Electric Blue <-> Crimson Red (Rayhan Style) ---------- */
  const paletteToggle = document.getElementById('palette-toggle');
  const savedPalette = localStorage.getItem('portfolio-palette') || 'blue';

  const applyPalette = (palette) => {
    if (palette === 'red') {
      document.documentElement.setAttribute('data-palette', 'red');
      if (paletteToggle) {
        paletteToggle.style.background = '#e11d48';
        paletteToggle.title = 'Current: Crimson Red (Click for Electric Blue)';
      }
    } else {
      document.documentElement.setAttribute('data-palette', 'blue');
      if (paletteToggle) {
        paletteToggle.style.background = '#3b82f6';
        paletteToggle.title = 'Current: Electric Blue (Click for Crimson Red)';
      }
    }
    localStorage.setItem('portfolio-palette', palette);
  };

  applyPalette(savedPalette);

  if (paletteToggle) {
    paletteToggle.addEventListener('click', () => {
      const current = localStorage.getItem('portfolio-palette') || 'blue';
      const next = current === 'blue' ? 'red' : 'blue';
      applyPalette(next);
    });
  }

  /* ---------- 6. Theme Toggle: Dark / Light Mode ---------- */
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';

  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeIcon) themeIcon.textContent = theme === 'light' ? '🌙' : '☀️';
    localStorage.setItem('portfolio-theme', theme);
  };

  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      applyTheme(current === 'light' ? 'dark' : 'light');
    });
  }

  /* ---------- 7. Parallax Watermark "PORTFOLIO" on Scroll ---------- */
  const giantWatermark = document.getElementById('giantWatermark');
  if (giantWatermark) {
    const updateWatermark = () => {
      const scroll = window.scrollY;
      const heroSection = document.getElementById('hero');
      const heroHeight = heroSection ? heroSection.offsetHeight : 800;
      const vw = window.innerWidth;
      const scaleY = vw <= 560 ? 1.35 : (vw <= 768 ? 1.4 : 1.55);
      const translateY = prefersReducedMotion ? 0 : scroll * 0.08;

      if (scroll < heroHeight) {
        giantWatermark.style.transform = `translateX(-50%) translateY(${translateY}px) scale(1, ${scaleY})`;
        // Fade out as the user leaves the home page so it stays cleanly within the home hero
        giantWatermark.style.opacity = `${Math.max(0, 1 - (scroll / (heroHeight * 0.55)))}`;
      } else {
        giantWatermark.style.opacity = '0';
      }
    };

    window.addEventListener('scroll', updateWatermark, { passive: true });
    window.addEventListener('resize', updateWatermark, { passive: true });
    updateWatermark();
  }

  /* ---------- 8. Animated Stat Counters ---------- */
  const statNumbers = document.querySelectorAll('.hero-stat-num[data-target]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target'), 10);
        let count = 0;
        const duration = 1500;
        const step = target / 40;
        const stepTime = duration / 40;

        const timer = setInterval(() => {
          count += step;
          if (count >= target) {
            el.textContent = `${target}+`;
            clearInterval(timer);
          } else {
            el.textContent = `${Math.ceil(count)}+`;
          }
        }, stepTime);

        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => counterObserver.observe(el));

  /* ---------- 9. Smooth Scroll with Error Protection ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') {
        if (href === '#') e.preventDefault();
        return;
      }
      try {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const offset = window.innerWidth <= 768 ? 64 : 80;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
          if (this.id === 'download-cv') {
            const msgField = document.getElementById('message');
            const nameField = document.getElementById('name');
            if (msgField && !msgField.value.trim()) {
              msgField.value = 'Hi Hashan, I would like to request a copy of your CV.';
            }
            if (nameField) {
              setTimeout(() => nameField.focus({ preventScroll: true }), 450);
            }
          }
        }
      } catch (err) {
        // Safe fallback
      }
    });
  });

  /* ---------- 10. Floating Back-to-Top Button ---------- */
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    const toggleBackToTop = () => {
      if (window.scrollY > 500) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    };
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 11. Contact Form Interactive Handler ---------- */
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData.entries());
      console.log('Inquiry submitted:', data);

      contactForm.style.display = 'none';
      if (formSuccess) formSuccess.classList.add('show');

      setTimeout(() => {
        contactForm.reset();
        contactForm.style.display = 'block';
        if (formSuccess) formSuccess.classList.remove('show');
      }, 5000);
    });
  }

});
