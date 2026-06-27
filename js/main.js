// ==================== MAIN JS - Yogyakarta Nusantara Digital City ====================

document.addEventListener('DOMContentLoaded', function () {

  // ── 1. Navbar scroll shrink ──
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    });
  }

  // ── 2. Hero bg ken-burns ──
  const heroBg = document.getElementById('heroBg');
  if (heroBg) {
    window.addEventListener('load', () => heroBg.classList.add('loaded'));
  }

  // ── 3. Smooth scroll for anchor links ──
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ── 4. Reveal on scroll ──
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting)
        setTimeout(() => entry.target.classList.add('visible'), i * 100);
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // ── 5. Language toggle (shared across all pages) ──
  let currentLang = localStorage.getItem('lang') || 'id';

  window.setLang = function (lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);

    const btnID = document.getElementById('btnID');
    const btnEN = document.getElementById('btnEN');
    if (btnID) btnID.classList.toggle('active', lang === 'id');
    if (btnEN) btnEN.classList.toggle('active', lang === 'en');

    document.querySelectorAll('[data-id][data-en]').forEach(el => {
      el.innerHTML = el.getAttribute('data-' + lang);
    });
  };

  // Apply saved language on load
  window.setLang(currentLang);

  // Keyboard shortcut: Ctrl/Cmd + L
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'l') {
      e.preventDefault();
      window.setLang(currentLang === 'id' ? 'en' : 'id');
    }
  });

  // ── 6. Back to top button ──
  const backToTop = document.createElement('button');
  backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
  backToTop.setAttribute('aria-label', 'Back to top');
  backToTop.style.cssText = `
    position: fixed; bottom: 2rem; right: 2rem;
    width: 2.75rem; height: 2.75rem;
    border: 1px solid rgba(201,168,76,0.5);
    background: rgba(8,7,10,0.85);
    backdrop-filter: blur(12px);
    color: #c9a84c;
    border-radius: 2px;
    display: flex; align-items: center; justify-content: center;
    font-size: 0.85rem;
    cursor: pointer;
    opacity: 0; visibility: hidden;
    transition: opacity 0.35s, visibility 0.35s, transform 0.35s, background 0.25s;
    z-index: 200;
  `;
  document.body.appendChild(backToTop);

  backToTop.addEventListener('mouseenter', () => {
    backToTop.style.background = '#c9a84c';
    backToTop.style.color = '#08070a';
  });
  backToTop.addEventListener('mouseleave', () => {
    backToTop.style.background = 'rgba(8,7,10,0.85)';
    backToTop.style.color = '#c9a84c';
  });

  window.addEventListener('scroll', () => {
    const show = window.scrollY > 500;
    backToTop.style.opacity    = show ? '1' : '0';
    backToTop.style.visibility = show ? 'visible' : 'hidden';
    backToTop.style.transform  = show ? 'translateY(0)' : 'translateY(12px)';
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ── 7. Console signature ──
  console.log(
    '%cYogyakarta Nusantara Digital City ✦',
    'color:#c9a84c; font-family:"Cormorant Garamond",serif; font-size:16px; font-weight:700;'
  );

});