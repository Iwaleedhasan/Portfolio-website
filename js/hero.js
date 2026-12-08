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

    // Subtitle phrase scrambler with smooth character reveal
    const focusEl = document.querySelector('.hero-focus');
    if (focusEl) {
      const phrases = [
        'WEB DEVELOPMENT & AI SYSTEMS',
        'ALGORITHMIC WORKFLOW ARCHITECTURE',
        'RELATIONAL & LOW-LATENCY SYSTEMS'
      ];
      const textSpan = focusEl.querySelector('.terminal-text span:nth-child(2)');
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/&';
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
      let pIdx = 0;

      function scrambleTo(target) {
        if (!textSpan) return;
        if (reduceMotion.matches) {
          textSpan.textContent = target;
          return;
        }
        let step = 0;
        const total = target.length;
        const timer = setInterval(() => {
          textSpan.textContent = target
            .split('')
            .map((ch, idx) => {
              if (ch === ' ') return ' ';
              if (idx < step) return ch;
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('');
          step += 1.2;
          if (step >= total) {
            clearInterval(timer);
            textSpan.textContent = target;
          }
        }, 28);
      }

      setInterval(() => {
        pIdx = (pIdx + 1) % phrases.length;
        scrambleTo(phrases[pIdx]);
      }, 4200);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHero);
  } else {
    initHero();
  }
})();
