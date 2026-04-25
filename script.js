/* ============================================================
   RAJAPERUMAL PORTFOLIO — JavaScript
   ============================================================ */

'use strict';

/* ─── CUSTOM CURSOR ──────────────────────────────────────── */
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!cursor || !follower) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();
})();

/* ─── NAVBAR SCROLL ──────────────────────────────────────── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ─── MOBILE MENU ────────────────────────────────────────── */
(function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
})();

/* ─── SCROLL REVEAL ──────────────────────────────────────── */
(function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

  elements.forEach(el => observer.observe(el));
})();

/* ─── SKILL BAR ANIMATION ────────────────────────────────── */
(function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const width = fill.getAttribute('data-width');
        setTimeout(() => { fill.style.width = width + '%'; }, 200);
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.5 });

  fills.forEach(fill => observer.observe(fill));
})();

/* ─── 3D TILT EFFECT ─────────────────────────────────────── */
(function initTiltCards() {
  const cards = document.querySelectorAll('.tilt-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width  / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) *  10;

      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(8px)`;
      card.style.transition = 'transform 0.05s linear';

      // Highlight shimmer
      const shine = `radial-gradient(circle at ${x}px ${y}px, rgba(245,197,24,0.08) 0%, transparent 60%)`;
      card.style.backgroundImage = shine;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0) rotateY(0) translateZ(0)';
      card.style.transition = 'transform 0.5s cubic-bezier(0.4,0,0.2,1)';
      card.style.backgroundImage = '';
    });
  });
})();

/* ─── HERO PARALLAX (mouse movement) ────────────────────── */
(function initHeroParallax() {
  const codeCard = document.getElementById('codeCard');
  const orb1 = document.querySelector('.hero-orb-1');
  const orb2 = document.querySelector('.hero-orb-2');
  if (!codeCard) return;

  document.addEventListener('mousemove', e => {
    const { innerWidth: W, innerHeight: H } = window;
    const dx = (e.clientX / W - 0.5) * 2; // -1 to 1
    const dy = (e.clientY / H - 0.5) * 2;

    codeCard.style.transform = `perspective(1200px) rotateX(${dy * -4}deg) rotateY(${dx * 6}deg)`;
    if (orb1) orb1.style.transform = `translate(${dx * 20}px, ${dy * 20}px)`;
    if (orb2) orb2.style.transform = `translate(${dx * -15}px, ${dy * -15}px)`;
  });
})();

/* ─── COUNTER ANIMATION ──────────────────────────────────── */
(function initCounters() {
  const stats = document.querySelectorAll('.stat-num');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el  = entry.target;
        const end = parseInt(el.textContent.replace(/\D/g, ''));
        const suffix = el.textContent.replace(/[0-9]/g, '');
        let start = 0;
        const duration = 1500;
        const step = Math.ceil(end / (duration / 16));

        const timer = setInterval(() => {
          start += step;
          if (start >= end) { start = end; clearInterval(timer); }
          el.textContent = start + suffix;
        }, 16);

        observer.unobserve(el);
      }
    });
  }, { threshold: 0.8 });

  stats.forEach(el => observer.observe(el));
})();

/* ─── CONTACT FORM ───────────────────────────────────────── */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const btn  = form.querySelector('.btn-primary');
    const orig = btn.innerHTML;

    btn.innerHTML = '<span style="display:flex;align-items:center;gap:8px">⏳ Sending...</span>';
    btn.disabled  = true;

    setTimeout(() => {
      btn.innerHTML = '<span style="display:flex;align-items:center;gap:8px">✅ Message Sent!</span>';
      btn.style.background = '#28c840';
      form.reset();

      setTimeout(() => {
        btn.innerHTML = orig;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    }, 1500);
  });
})();

/* ─── SMOOTH ACTIVE NAV ──────────────────────────────────── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        links.forEach(link => {
          link.style.color = link.getAttribute('href') === `#${id}`
            ? 'var(--yellow)' : '';
        });
      }
    });
  }, { threshold: 0.45 });

  sections.forEach(sec => observer.observe(sec));
})();

/* ─── PAGE LOAD ANIMATION ────────────────────────────────── */
(function initPageLoad() {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';

  window.addEventListener('load', () => {
    document.body.style.opacity = '1';
  });
})();

/* ─── SERVICE CARD ENTER ANIMATION ──────────────────────── */
(function initServiceHover() {
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      const icon = card.querySelector('.service-icon');
      if (icon) {
        icon.style.transform = 'scale(1.2) rotate(-5deg)';
        icon.style.transition = 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1)';
      }
    });
    card.addEventListener('mouseleave', () => {
      const icon = card.querySelector('.service-icon');
      if (icon) { icon.style.transform = ''; }
    });
  });
})();

/* ─── TIMELINE REVEAL ────────────────────────────────────── */
(function initTimelineReveal() {
  const items = document.querySelectorAll('.timeline-item');
  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateX(0)';
        }, i * 150);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  items.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(20px)';
    item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(item);
  });
})();