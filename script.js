/**
 * Mohammad Arshad Siddiqui — Portfolio Interaction Engine
 * Crafted with Hallmark Floor rules, Impeccable accessibility, and Taste Skill restraint.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const menuBtn = document.getElementById('menu-btn');
  const mainNav = document.getElementById('main-nav');

  if (menuBtn && mainNav) {
    const closeMenu = (restoreFocus = false) => {
      if (!mainNav.classList.contains('nav-open')) return;
      menuBtn.setAttribute('aria-expanded', 'false');
      mainNav.classList.remove('nav-open');
      document.body.classList.remove('no-scroll');
      if (restoreFocus) menuBtn.focus();
    };

    menuBtn.addEventListener('click', () => {
      const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!isExpanded));
      mainNav.classList.toggle('nav-open');
      document.body.classList.toggle('no-scroll', !isExpanded);
    });

    // Close mobile nav when clicking a link
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => closeMenu());
    });

    // Close on Escape key or outside click
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu(true);
    });

    document.addEventListener('click', (e) => {
      if (
        mainNav.classList.contains('nav-open') &&
        !mainNav.contains(e.target) &&
        !menuBtn.contains(e.target)
      ) {
        closeMenu();
      }
    });

    // Clear mobile drawer state if resized to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) closeMenu();
    }, { passive: true });
  }

  // 2. Header blur & shadow on scroll
  const header = document.querySelector('.site-header');
  if (header) {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  // 3. Smooth copy email to clipboard
  const copyEmailBtns = document.querySelectorAll('[data-copy-email]');
  copyEmailBtns.forEach(btn => {
    const originalHTML = btn.innerHTML;
    let resetTimer = null;

    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      const email = btn.getAttribute('data-copy-email') || 'arshadid135@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        if (resetTimer) clearTimeout(resetTimer);
        btn.innerHTML = '<span>COPIED TO CLIPBOARD ✓</span>';
        resetTimer = setTimeout(() => {
          btn.innerHTML = originalHTML;
          resetTimer = null;
        }, 2200);
      } catch (err) {
        window.location.href = `mailto:${email}`;
      }
    });
  });
});
