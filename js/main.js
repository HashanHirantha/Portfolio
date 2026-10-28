/* ============================================
   HASHAN HIRANTHA — Portfolio JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. Typed Text Animation ---------- */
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

      let typeSpeed = this.isDeleting ? 40 : 80;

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
    const words = [
      'Full-Stack Developer',
      'Cloud Computing Enthusiast',
      'DevOps Explorer',
      'CS Undergraduate',
      'Open Source Contributor'
    ];
    new TypeWriter(typedEl, words, 2200);
  }

  /* ---------- 2. Navbar Scroll Effect ---------- */
  const navbar = document.querySelector('.navbar');
  const handleNavScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleNavScroll);

  /* ---------- 3. Active Section Tracking ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar-links a');

  const updateActiveLink = () => {
    const scrollPos = window.scrollY + 200;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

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
  window.addEventListener('scroll', updateActiveLink);

  /* ---------- 4. Mobile Menu ---------- */
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------- 5. Theme Toggle ---------- */
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle?.querySelector('.theme-icon');
  const savedTheme = localStorage.getItem('theme') || 'dark';

  document.documentElement.setAttribute('data-theme', savedTheme);
  if (themeIcon) themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      if (themeIcon) themeIcon.textContent = next === 'dark' ? '☀️' : '🌙';
    });
  }

  /* ---------- 6. Scroll Reveal Animation ---------- */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ---------- 7. Counter Animation ---------- */
  const counters = document.querySelectorAll('[data-count]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'));
        const suffix = el.getAttribute('data-suffix') || '';
        let current = 0;
        const increment = target / 50;
        const duration = 1600;
        const stepTime = duration / 50;

        const updateCounter = () => {
          current += increment;
          if (current >= target) {
            el.textContent = target + suffix;
          } else {
            el.textContent = Math.ceil(current) + suffix;
            setTimeout(updateCounter, stepTime);
          }
        };

        updateCounter();
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => counterObserver.observe(el));

  /* ---------- 8. Timeline Toggle ---------- */
  const timelineToggleBtns = document.querySelectorAll('.timeline-toggle-btn');
  const timelinePanels = document.querySelectorAll('.timeline-panel');

  timelineToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-target');

      timelineToggleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      timelinePanels.forEach(panel => {
        panel.classList.remove('active');
        if (panel.getAttribute('data-panel') === target) {
          panel.classList.add('active');
        }
      });
    });
  });

  /* ---------- 9. Smooth Scroll ---------- */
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
        // Ignored for invalid selectors
      }
    });
  });

  /* ---------- 10. Back to Top ---------- */
  const backToTop = document.querySelector('.back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
      backToTop?.classList.add('visible');
    } else {
      backToTop?.classList.remove('visible');
    }
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 11. Contact Form ---------- */
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.querySelector('.form-success');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      /* Collect form data */
      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData.entries());
      console.log('Form submitted:', data);

      /* Show success message */
      contactForm.style.display = 'none';
      if (formSuccess) formSuccess.classList.add('show');

      /* Reset after delay */
      setTimeout(() => {
        contactForm.reset();
        contactForm.style.display = 'flex';
        formSuccess.classList.remove('show');
      }, 5000);
    });
  }

  /* ---------- 12. Hero Staggered Animation ---------- */
  const heroElements = document.querySelectorAll('.hero-animate');
  heroElements.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    setTimeout(() => {
      el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 200 + i * 120);
  });

  /* ---------- 13. Parallax Background Text ---------- */
  const bgText = document.querySelector('.hero-bg-text');
  if (bgText) {
    window.addEventListener('scroll', () => {
      const scroll = window.scrollY;
      bgText.style.transform = `translate(-50%, calc(-50% + ${scroll * 0.15}px))`;
    });
  }

});
