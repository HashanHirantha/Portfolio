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

  const typedEl = document.getElementById('typed-text');
  if (typedEl) {
    const roles = [
      'Full-Stack Developer',
      'Cloud Computing Enthusiast',
      'DevOps Explorer',
      'CS Undergraduate',
      'Open Source Contributor'
    ];
    new TypeWriter(typedEl, roles, 2200);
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

  /* ---------- 3. Active Nav Link Tracking on Scroll ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.topbar-nav a');

  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 180;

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

  /* ---------- 4. Mobile Menu Toggle ---------- */
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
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

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      if (current === 'light') {
        const prevPalette = localStorage.getItem('portfolio-palette') || 'blue';
        applyPalette(prevPalette);
        if (themeIcon) themeIcon.textContent = '☀️';
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
        if (themeIcon) themeIcon.textContent = '🌙';
      }
    });
  }

  /* ---------- 7. Parallax Watermark "PORTFOLIO" on Scroll ---------- */
  const giantWatermark = document.getElementById('giantWatermark');
  if (giantWatermark) {
    window.addEventListener('scroll', () => {
      const scroll = window.scrollY;
      const heroSection = document.getElementById('hero');
      const heroHeight = heroSection ? heroSection.offsetHeight : 800;
      if (scroll < heroHeight) {
        const isMobile = window.innerWidth <= 768;
        const scaleY = isMobile ? 1.45 : 1.85;
        giantWatermark.style.transform = `translateX(-50%) translateY(${scroll * 0.08}px) scale(1, ${scaleY})`;
        // Fade out as the user leaves the home page so it stays cleanly within the home hero
        giantWatermark.style.opacity = `${Math.max(0, 1 - (scroll / (heroHeight * 0.55)))}`;
      } else {
        giantWatermark.style.opacity = '0';
      }
    }, { passive: true });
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
          const offset = 80;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      } catch (err) {
        // Safe fallback
      }
    });
  });

  /* ---------- 10. Floating Back-to-Top Button ---------- */
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }, { passive: true });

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

  /* ---------- 12. CV Button Feedback ---------- */
  const cvBtn = document.getElementById('download-cv');
  if (cvBtn) {
    cvBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

});
