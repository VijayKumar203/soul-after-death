(() => {
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const progress = document.getElementById('readingProgress');
  const year = document.getElementById('year');
  const motionToggle = document.getElementById('motionToggle');
  const cosmicDust = document.getElementById('cosmicDust');
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (year) year.textContent = new Date().getFullYear();

  // Mobile menu.
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation');
      });
    });
  }

  // Scroll progress bar.
  const updateProgress = () => {
    if (!progress) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progress.style.width = `${Math.min(100, Math.max(0, percent))}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // Perspective tabs.
  const tabs = Array.from(document.querySelectorAll('.perspective-tab'));
  const panels = Array.from(document.querySelectorAll('.perspective-panel'));
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const panelId = tab.dataset.panel;
      tabs.forEach((item) => {
        const selected = item === tab;
        item.classList.toggle('active', selected);
        item.setAttribute('aria-selected', String(selected));
        item.setAttribute('tabindex', selected ? '0' : '-1');
      });
      panels.forEach((panel) => {
        const selected = panel.id === panelId;
        panel.hidden = !selected;
        panel.classList.toggle('active', selected);
      });
    });
    tab.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const current = tabs.indexOf(tab);
      let next = current;
      if (event.key === 'ArrowRight') next = (current + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      tabs[next].focus();
      tabs[next].click();
    });
  });

  // Add a gentle star field to the page background.
  if (cosmicDust && !reduceMotion) {
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 34; i += 1) {
      const star = document.createElement('span');
      star.style.setProperty('--x', `${(i * 37 + 11) % 100}%`);
      star.style.setProperty('--y', `${(i * 61 + 7) % 100}%`);
      star.style.setProperty('--particle-size', `${i % 7 === 0 ? 4 : 2}px`);
      star.style.setProperty('--duration', `${10 + (i % 9) * 1.7}s`);
      star.style.setProperty('--delay', `${-(i % 13)}s`);
      star.style.setProperty('--drift', `${(i % 2 ? 1 : -1) * (10 + (i % 6) * 6)}px`);
      star.style.setProperty('--particle-opacity', `${0.2 + (i % 5) * 0.12}`);
      fragment.appendChild(star);
    }
    cosmicDust.appendChild(fragment);
  }

  // Mark chosen content blocks for scroll-in / scroll-out choreography.
  const revealSelectors = [
    '.section-heading', '.intro-grid > *', '.sleep-stage', '.sleep-insight', '.science-note',
    '.vedanta-visual', '.vedanta-copy', '.comparison-table-wrap', '.perspective-tabs',
    '.gentle-reminder', '.journey-step', '.journey-aside', '.caution-note', '.loka-label',
    '.loka-item', '.loka-divider', '.loka-note', '.cycle-card', '.reflection-box', '.faq-item',
    '.source-list a', '.closing-content > *'
  ];
  revealSelectors.forEach((selector) => {
    document.querySelectorAll(selector).forEach((element) => {
      if (!element.hasAttribute('data-reveal')) element.setAttribute('data-reveal', 'up');
    });
  });

  // Side-to-side choreography: left-column widgets enter from the left,
  // right-column widgets enter from the right, and paired cards alternate.
  const setReveal = (selector, direction) => {
    document.querySelectorAll(selector).forEach((element) => {
      element.setAttribute('data-reveal', direction);
    });
  };
  setReveal('#deep-sleep .sleep-timeline', 'left');
  setReveal('#deep-sleep .sleep-insight', 'right');
  setReveal('#vedanta .vedanta-visual', 'left');
  setReveal('#vedanta .vedanta-copy', 'right');
  setReveal('#after-death .section-heading', 'left');
  setReveal('#after-death .perspective-tabs', 'right');
  setReveal('#journey .journey-track', 'left');
  setReveal('#journey .journey-aside', 'right');
  setReveal('#lokas .upper-lokas', 'left');
  setReveal('#lokas .lower-lokas', 'right');
  setReveal('#lokas .loka-divider', 'zoom');
  setReveal('#questions .section-heading', 'left');
  setReveal('#questions .faq-list', 'right');
  setReveal('#sources .sources-top > div', 'left');
  setReveal('#sources .sources-top > p', 'right');
  document.querySelectorAll('#deep-sleep .sleep-stage, #journey .journey-step, #karma .cycle-card').forEach((element, index) => {
    element.setAttribute('data-reveal', index % 2 === 0 ? 'left' : 'right');
  });

  // Small floating side widgets create a living, two-sided cosmic frame in every scene.
  const cosmicLabels = [
    ['AWARENESS', '✧', 'SOUL'], ['THE SELF', 'ॐ', 'ĀTMAN'], ['KARMA', '✦', 'ACTION'],
    ['REBIRTH', '♾', 'CYCLE'], ['WISDOM', '☼', 'GĪTĀ'], ['MOKSHA', '✺', 'FREEDOM']
  ];
  document.querySelectorAll('main > section').forEach((section, index) => {
    if (section.classList.contains('hero')) return;
    const [leftLabel, leftSymbol, leftSub] = cosmicLabels[index % cosmicLabels.length];
    const [rightLabel, rightSymbol, rightSub] = cosmicLabels[(index + 3) % cosmicLabels.length];
    [[ 'left', leftLabel, leftSymbol, leftSub ], [ 'right', rightLabel, rightSymbol, rightSub ]].forEach(([side, label, symbol, sub], sideIndex) => {
      const widget = document.createElement('div');
      widget.className = `cosmic-side-widget cosmic-side-widget-${side}`;
      widget.setAttribute('aria-hidden', 'true');
      const glyph = document.createElement('span');
      glyph.className = 'cosmic-widget-glyph';
      glyph.textContent = symbol;
      const caption = document.createElement('span');
      caption.className = 'cosmic-widget-caption';
      caption.textContent = label;
      const subcaption = document.createElement('span');
      subcaption.className = 'cosmic-widget-subcaption';
      subcaption.textContent = sub;
      widget.append(glyph, caption, subcaption);
      widget.style.setProperty('--widget-delay', `${-((index * 1.3) + (sideIndex * 2.1))}s`);
      section.appendChild(widget);
    });
  });

  // Stagger items inside repeated lists so they cascade into view.
  document.querySelectorAll('.sleep-stage, .journey-step, .loka-item, .cycle-card, .faq-item, .source-list a, .gita-answer').forEach((element, index) => {
    element.style.setProperty('--reveal-delay', `${Math.min(index % 7, 6) * 75}ms`);
  });

  // A small radial sparkle burst around selected headings, rather than large or distracting explosions.
  const burstTargets = document.querySelectorAll('.hero h1, .section-heading h2, .gita-opening-card h3, .closing-content h2');
  burstTargets.forEach((heading) => {
    heading.classList.add('burst-trigger');
  });
  const fireBurst = (heading) => {
    if (!heading || heading.dataset.burstDone === 'true' || reduceMotion) return;
    heading.dataset.burstDone = 'true';
    heading.classList.add('burst-fired');
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 14; i += 1) {
      const particle = document.createElement('span');
      particle.className = 'burst-particle';
      particle.setAttribute('aria-hidden', 'true');
      particle.style.setProperty('--angle', `${(360 / 14) * i}deg`);
      particle.style.setProperty('--distance', `${34 + (i % 4) * 13}px`);
      particle.style.setProperty('--burst-delay', `${(i % 5) * 22}ms`);
      fragment.appendChild(particle);
    }
    heading.appendChild(fragment);
    window.setTimeout(() => {
      heading.querySelectorAll('.burst-particle').forEach((particle) => particle.remove());
    }, 1700);
  };

  // If motion is not requested, keep every block visible and avoid animated observers.
  if (!reduceMotion && 'IntersectionObserver' in window) {
    document.body.classList.add('motion-ready');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const visible = entry.isIntersecting && entry.intersectionRatio >= 0.08;
        entry.target.classList.toggle('is-inview', visible);
        if (visible) {
          const burst = entry.target.matches('.burst-trigger') ? entry.target : entry.target.querySelector('.burst-trigger');
          if (burst) fireBurst(burst);
          if (entry.target.matches('.hero')) {
            const heroHeading = entry.target.querySelector('.burst-trigger');
            if (heroHeading) fireBurst(heroHeading);
          }
        }
      });
    }, { threshold: [0, 0.08, 0.25], rootMargin: '0px 0px -7% 0px' });

    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
    burstTargets.forEach((heading) => observer.observe(heading));

    // The hero starts in view, so animate its title immediately.
    const heroHeading = document.querySelector('.hero h1');
    if (heroHeading) window.setTimeout(() => fireBurst(heroHeading), 500);
  }

  // A tiny parallax shift in the hero star layer as the reader moves down the page.
  const heroStars = document.querySelector('.hero-stars');
  let scrollFrame = 0;
  if (heroStars && !reduceMotion) {
    window.addEventListener('scroll', () => {
      if (scrollFrame) return;
      scrollFrame = window.requestAnimationFrame(() => {
        const shift = Math.min(window.scrollY * 0.12, 95);
        heroStars.style.translate = `0 ${shift}px`;
        scrollFrame = 0;
      });
    }, { passive: true });
  }

  // Give visitors a one-click way to stop all decorative motion.
  if (motionToggle) {
    if (reduceMotion) {
      motionToggle.hidden = true;
    } else {
      motionToggle.addEventListener('click', () => {
        const paused = document.body.classList.toggle('motion-paused');
        motionToggle.setAttribute('aria-pressed', String(paused));
        motionToggle.setAttribute('aria-label', paused ? 'Resume animations' : 'Pause animations');
        const label = motionToggle.querySelector('.motion-label');
        const icon = motionToggle.querySelector('.motion-icon');
        if (label) label.textContent = paused ? 'Resume motion' : 'Pause motion';
        if (icon) icon.textContent = paused ? '▶' : 'Ⅱ';
      });
    }
  }
})();
