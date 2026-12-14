document.addEventListener('DOMContentLoaded', () => {
  // Native dialogs provide focus trapping, Escape dismissal and an inert background.
  const mediaDialogs = document.querySelectorAll('.media-dialog');
  const gameplayVideo = document.getElementById('gameplayVideo');
  const gameplayDialog = document.getElementById('gameplayDialog');
  gameplayDialog.addEventListener('close', () => gameplayVideo.removeAttribute('src'));
  let mediaOpener = null;
  document.querySelectorAll('[data-media-dialog]').forEach((button) => {
    button.addEventListener('click', () => {
      mediaOpener = button;
      const dialog = document.getElementById(button.dataset.mediaDialog);
      dialog.showModal();
      if (dialog === gameplayDialog) gameplayVideo.src = gameplayVideo.dataset.src;
      document.body.classList.add('media-dialog-open');
    });
  });
  mediaDialogs.forEach((dialog) => {
    dialog.querySelector('[data-close-dialog]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      const bounds = dialog.getBoundingClientRect();
      if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
    });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('media-dialog-open');
      if (mediaOpener) mediaOpener.focus();
    });
  });
  const projectScreenshotSlides = (folder, files, projectName) =>
    files.map((file, index) => ({
      src: encodeURI(`assets/תמונות פרוייקטים/${folder}/${file}`),
      alt: `${projectName} — צילום מסך ${index + 1} מתוך ${files.length}`
    }));

  const gallerySlides = {
    market: projectScreenshotSlides('יום בשוק', [
      'Screenshot 2026-12-14 at 19.36.27.png',
      'Screenshot 2026-12-14 at 19.36.40.png',
      'Screenshot 2026-12-14 at 19.36.55.png',
      'Screenshot 2026-12-14 at 19.38.54.png',
      'Screenshot 2026-12-14 at 19.39.11.png',
      'Screenshot 2026-12-14 at 19.39.40.png'
    ], 'יום בשוק'),
    flight: projectScreenshotSlides('הטיסה הראשונה שלי', [
      'Screenshot 2026-12-14 at 19.00.02.png',
      'Screenshot 2026-12-14 at 19.00.10.png',
      'Screenshot 2026-12-14 at 19.00.28.png',
      'Screenshot 2026-12-14 at 19.00.41.png',
      'Screenshot 2026-12-14 at 19.01.08.png',
      'Screenshot 2026-12-14 at 19.01.35.png',
      'Screenshot 2026-12-14 at 19.02.40.png'
    ], 'הטיסה הראשונה שלי'),
    learningGame: projectScreenshotSlides('למידה זה שם המשחק', [
      'Screenshot 2026-12-14 at 19.14.32.png',
      'Screenshot 2026-12-14 at 19.14.58.png',
      'Screenshot 2026-12-14 at 19.15.14.png',
      'Screenshot 2026-12-14 at 19.16.21.png'
    ], 'למידה זה שם המשחק'),
    copyclick: projectScreenshotSlides('מיקרו קופי', [
      'Screenshot 2026-12-14 at 19.10.30.png',
      'Screenshot 2026-12-14 at 19.11.04.png',
      'Screenshot 2026-12-14 at 19.11.19.png',
      'Screenshot 2026-12-14 at 19.11.37.png',
      'Screenshot 2026-12-14 at 19.11.57.png',
      'Screenshot 2026-12-14 at 19.12.21.png'
    ], 'מיקרו־קופי'),
    mitchabrim: projectScreenshotSlides('מתחברים', [
      'Screenshot 2026-12-14 at 19.24.18-Photoroom.png',
      'Screenshot 2026-12-14 at 19.26.16-Photoroom.png',
      'Screenshot 2026-12-14 at 19.26.25-Photoroom.png',
      'Screenshot 2026-12-14 at 19.26.37-Photoroom.png',
      'Screenshot 2026-12-14 at 19.26.48-Photoroom.png',
      'Screenshot 2026-12-14 at 19.26.56-Photoroom.png',
      '_-Photoroom.png'
    ], 'מתחברים')
  };

  document.querySelectorAll('[data-gallery]').forEach((dialog) => {
    const slides = gallerySlides[dialog.dataset.gallery];
    const image = dialog.querySelector('.media-gallery img');
    const status = dialog.querySelector('[data-gallery-status]');
    let index = 0;

    function renderGallerySlide() {
      const slide = slides[index];
      image.src = slide.src;
      image.alt = slide.alt;
      image.classList.toggle('gallery-image-cropped', Boolean(slide.cropped));
      image.classList.remove('gallery-sprite');
      image.style.width = '';
      image.style.transform = '';
      status.textContent = `תמונה ${index + 1} מתוך ${slides.length}`;
    }

    function moveGallery(step) {
      index = (index + step + slides.length) % slides.length;
      renderGallerySlide();
    }

    renderGallerySlide();

    dialog.querySelector('[data-gallery-previous]').addEventListener('click', () => moveGallery(-1));
    dialog.querySelector('[data-gallery-next]').addEventListener('click', () => moveGallery(1));
    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        moveGallery(event.key === 'ArrowLeft' ? 1 : -1);
      }
    });
  });

  /* ==========================================
     2. ISRAELI STANDARD 5568 ACCESSIBILITY MENU
     ========================================== */
  const a11yToggle = document.getElementById('a11yToggle');
  const a11yPanel = document.getElementById('a11yPanel');
  const a11yClose = document.getElementById('a11yClose');
  const a11yButtons = Array.from(document.querySelectorAll('.a11y-btn'));
  const a11yStatementBtn = document.getElementById('a11yStatementBtn');
  const a11yStatementContent = document.getElementById('a11yStatementContent');

  let fontScale = 100;

  function togglePanel(forceOpen) {
    const isOpen = typeof forceOpen === 'boolean' ? forceOpen : a11yPanel.hasAttribute('hidden');
    if (isOpen) {
      a11yPanel.removeAttribute('hidden');
      a11yToggle.setAttribute('aria-expanded', 'true');
      a11yClose.focus();
    } else {
      a11yPanel.setAttribute('hidden', '');
      a11yToggle.setAttribute('aria-expanded', 'false');
      a11yToggle.focus();
    }
  }

  if (a11yToggle && a11yPanel) {
    a11yToggle.addEventListener('click', () => togglePanel());
  }

  if (a11yClose) {
    a11yClose.addEventListener('click', () => togglePanel(false));
  }

  if (a11yStatementBtn && a11yStatementContent) {
    a11yStatementBtn.addEventListener('click', () => {
      const isHidden = a11yStatementContent.hasAttribute('hidden');
      if (isHidden) {
        a11yStatementContent.removeAttribute('hidden');
        a11yStatementBtn.setAttribute('aria-expanded', 'true');
      } else {
        a11yStatementContent.setAttribute('hidden', '');
        a11yStatementBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Close accessibility menu on Escape key or outside click
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && a11yPanel && !a11yPanel.hasAttribute('hidden')) {
      togglePanel(false);
    }
  });

  document.addEventListener('click', (e) => {
    const widget = document.getElementById('a11yWidget');
    if (widget && !widget.contains(e.target) && a11yPanel && !a11yPanel.hasAttribute('hidden')) {
      a11yPanel.setAttribute('hidden', '');
      a11yToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Handle accessibility feature toggles
  a11yButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.getAttribute('data-action');

      switch (action) {
        case 'font-increase':
          if (fontScale < 130) {
            fontScale += 10;
            document.documentElement.style.fontSize = `${fontScale}%`;
          }
          btn.setAttribute('aria-pressed', fontScale > 100 ? 'true' : 'false');
          break;

        case 'font-decrease':
          if (fontScale > 90) {
            fontScale -= 10;
            document.documentElement.style.fontSize = `${fontScale}%`;
          }
          btn.setAttribute('aria-pressed', fontScale < 100 ? 'true' : 'false');
          break;

        case 'high-contrast': {
          const active = document.body.classList.toggle('a11y-high-contrast');
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
          break;
        }

        case 'grayscale': {
          const active = document.documentElement.classList.toggle('a11y-grayscale');
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
          break;
        }

        case 'highlight-links': {
          const active = document.body.classList.toggle('a11y-highlight-links');
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
          break;
        }

        case 'readable-font': {
          const active = document.body.classList.toggle('a11y-readable-font');
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
          break;
        }

        case 'stop-animations': {
          const active = document.body.classList.toggle('a11y-stop-animations');
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
          break;
        }

        case 'reset':
          fontScale = 100;
          document.documentElement.style.fontSize = '100%';
          document.documentElement.classList.remove('a11y-grayscale');
          document.body.classList.remove(
            'a11y-high-contrast',
            'a11y-highlight-links',
            'a11y-readable-font',
            'a11y-stop-animations'
          );
          a11yButtons.forEach((b) => {
            if (b.hasAttribute('aria-pressed')) {
              b.setAttribute('aria-pressed', 'false');
            }
          });
          break;
      }
    });
  });

  /* ==========================================
     3. APPLE-STYLE SCROLL REVEAL & PARALLAX
     ========================================== */
  const revealGroups = [
    { selector: '.hero-name', delay: 40 },
    { selector: '.hero-title', delay: 130 },
    { selector: '.hero-subtitle', delay: 230 },
    { selector: '.hero-cta-btn', delay: 320 },
    { selector: '.section-title', delay: 0 },
    { selector: '.section-subtitle', delay: 60 },
    { selector: '.tool-card', stagger: 95 },
    { selector: '.exp-item', stagger: 130 },
    { selector: '.exp-divider', delay: 100 },
    { selector: '.footer-title', delay: 0 },
    { selector: '.footer-email', delay: 60 }
  ];

  const revealTargets = [];

  revealGroups.forEach(({ selector, delay = 0, stagger = 0 }) => {
    const elements = document.querySelectorAll(selector);
    elements.forEach((el, index) => {
      el.classList.add('apple-reveal');
      const totalDelay = delay + index * stagger;
      if (totalDelay > 0) {
        el.style.setProperty('--reveal-delay', `${totalDelay}ms`);
      }
      revealTargets.push(el);
    });
  });

  if ('IntersectionObserver' in window) {
    const footerEl = document.querySelector('.footer');
    const footerChildren = footerEl
      ? Array.from(footerEl.querySelectorAll('.apple-reveal'))
      : [];

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Reveal once: scrolling back must never hide cards or headings again.
          if (!entry.isIntersecting) return;
          if (entry.target === footerEl) {
            footerChildren.forEach((el) => el.classList.add('is-revealed'));
          } else {
            entry.target.classList.add('is-revealed');
          }
          revealObserver.unobserve(entry.target);
        });
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -15px 0px'
      }
    );

    revealTargets.forEach((el) => {
      if (!footerChildren.includes(el)) {
        revealObserver.observe(el);
      }
    });

    if (footerEl) {
      revealObserver.observe(footerEl);
    }
  } else {
    revealTargets.forEach((el) => el.classList.add('is-revealed'));
  }

});
