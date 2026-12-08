// Hero Section Interactions: 3D Tilt, Kinetic Scrambler, Intro Reveal & Navigation Menu
(function() {
  function initHero() {
    const hero = document.querySelector('.hero');
    const portrait = document.querySelector('.hero-portrait-link');

    // Reveal hero headline immediately
    if (hero) {
      hero.setAttribute('data-hero-intro', 'done');
      hero.removeAttribute('data-hero-intro-pending');
    }

    // 3D Card tilt on mouse move over hero (desktop only)
    if (portrait && hero) {
      const mobileBp = window.matchMedia('(max-width: 700px)');
      hero.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse' || mobileBp.matches) return;
        const rect = portrait.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const rotateY = ((e.clientX - centerX) / (window.innerWidth / 2)) * 14;
        const rotateX = -((e.clientY - centerY) / (window.innerHeight / 2)) * 14;

        portrait.style.transform = `translate(-50%) perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });

      hero.addEventListener('pointerleave', () => {
        if (mobileBp.matches) {
          portrait.style.transform = '';
          return;
        }
        portrait.style.transform = 'translate(-50%) perspective(800px) rotateX(0deg) rotateY(0deg)';
      });
    }

    // Navigation Menu Dialog Toggle
    const navTrigger = document.querySelector('.nav-menu-trigger');
    const navDialog = document.getElementById('navigation-panel');
    const navClose = document.querySelector('.nav-panel-close');

    if (navTrigger && navDialog) {
      function openNav() {
        if (typeof navDialog.showModal === 'function') {
          navDialog.showModal();
        } else {
          navDialog.setAttribute('open', '');
        }
        navTrigger.setAttribute('aria-expanded', 'true');
      }

      function closeNav() {
        if (typeof navDialog.close === 'function') {
          navDialog.close();
        } else {
          navDialog.removeAttribute('open');
        }
        navTrigger.setAttribute('aria-expanded', 'false');
      }

      navTrigger.addEventListener('click', (e) => {
        e.preventDefault();
        openNav();
      });

      if (navClose) {
        navClose.addEventListener('click', (e) => {
          e.preventDefault();
          closeNav();
        });
      }

      navDialog.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
          closeNav();
        });
      });

      navDialog.addEventListener('click', (e) => {
        if (e.target === navDialog) {
          closeNav();
        }
      });
    }

    // Smooth scrolling for internal anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (!targetId || targetId === '#') {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // Intro Splash Dismissal (auto after ~2s or Skip Intro button)
    const introSplash = document.getElementById('intro-splash');
    const introSkipBtn = document.getElementById('intro-skip-btn');
    if (introSplash) {
      let dismissed = false;
      function dismissIntro() {
        if (dismissed) return;
        dismissed = true;
        introSplash.classList.add('is-hidden');
        setTimeout(() => {
          introSplash.style.display = 'none';
        }, 600);
      }
      if (introSkipBtn) {
        introSkipBtn.addEventListener('click', dismissIntro);
      }
      setTimeout(dismissIntro, 2000);
    }

    // Subtitle typewriter + backspace animation (matches clean terminal cursor)
    const focusEl = document.querySelector('.hero-focus');
    if (focusEl) {
      const phrases = [
        'RESPONSIVE WEB INTERFACES',
        'ALGORITHMIC SOFTWARE',
        'RELATIONAL & WEB SYSTEMS',
        'FULL-STACK & AI APPS'
      ];
      const textSpan = focusEl.querySelector('.terminal-phrase') || focusEl.querySelector('.terminal-text span:nth-child(2)');
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

      if (textSpan && !reduceMotion.matches) {
        let pIdx = 0;
        let charIdx = phrases[0].length;
        let deleting = false;
        textSpan.textContent = phrases[0];

        function tickTypewriter() {
          const current = phrases[pIdx];
          if (!deleting) {
            if (charIdx < current.length) {
              charIdx += 1;
              textSpan.textContent = current.slice(0, charIdx);
              setTimeout(tickTypewriter, 55);
            } else {
              deleting = true;
              setTimeout(tickTypewriter, 1900);
            }
          } else {
            if (charIdx > 0) {
              charIdx -= 1;
              textSpan.textContent = current.slice(0, charIdx);
              setTimeout(tickTypewriter, 32);
            } else {
              deleting = false;
              pIdx = (pIdx + 1) % phrases.length;
              setTimeout(tickTypewriter, 260);
            }
          }
        }

        setTimeout(() => {
          deleting = true;
          tickTypewriter();
        }, 2200);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHero);
  } else {
    initHero();
  }
})();
