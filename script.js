// ============================================
//  PORTFOLIO - script.js
//  Hikmah Khaliq Abdillah Putra
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // ============================================
  // PARTICLES BACKGROUND
  // ============================================
  const particlesContainer = document.getElementById('particles-container');
  const particleCount = 35;

  function createParticle() {
    const particle = document.createElement('div');
    particle.classList.add('particle');

    const size = Math.random() * 3 + 1;
    const x = Math.random() * 100;
    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * 10;
    const drift = (Math.random() - 0.5) * 200;
    const colors = ['#7c3aed', '#a855f7', '#c084fc', '#22d3ee', '#ec4899'];
    const color = colors[Math.floor(Math.random() * colors.length)];

    particle.style.cssText = `
      left: ${x}%;
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      --drift: ${drift}px;
      box-shadow: 0 0 ${size * 2}px ${color};
    `;

    particlesContainer.appendChild(particle);

    // Remove and recreate after animation
    setTimeout(() => {
      particle.remove();
      createParticle();
    }, (duration + delay) * 1000);
  }

  for (let i = 0; i < particleCount; i++) {
    createParticle();
  }

  // ============================================
  // TYPING EFFECT
  // ============================================
  const texts = [
    'Full-Stack Developer',
    'Mobile Developer (Flutter)',
    'PHP Laravel Developer',
    'Creative Problem Solver',
    'IT Student @ Telkom Surabaya',
  ];

  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let isPaused = false;

  const typingEl = document.getElementById('typingText');

  function typeText() {
    if (!typingEl) return;

    const currentText = texts[textIndex];

    if (isPaused) {
      isPaused = false;
      setTimeout(typeText, 500);
      return;
    }

    if (!isDeleting) {
      typingEl.textContent = currentText.slice(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentText.length) {
        isPaused = true;
        isDeleting = true;
        setTimeout(typeText, 2000);
        return;
      }
    } else {
      typingEl.textContent = currentText.slice(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        setTimeout(typeText, 400);
        return;
      }
    }

    const speed = isDeleting ? 60 : 100;
    setTimeout(typeText, speed);
  }

  setTimeout(typeText, 800);

  // ============================================
  // NAVBAR SCROLL EFFECT
  // ============================================
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function handleScroll() {
    // Scrolled class
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link highlight
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // ============================================
  // MOBILE MENU TOGGLE
  // ============================================
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  navToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.contains('open');
    navToggle.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', String(!isOpen));
    mobileMenu.classList.toggle('open');
    mobileMenu.style.display = 'block';
    mobileMenu.setAttribute('aria-hidden', String(isOpen));
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.classList.remove('open');
      mobileMenu.setAttribute('aria-hidden', 'true');
    });
  });

  // ============================================
  // SCROLL REVEAL ANIMATIONS
  // ============================================
  const revealObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px',
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger children if parent has class
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 0);
        revealObserver.unobserve(entry.target);
      }
    });
  }, revealObserverOptions);

  // Apply reveal to section headers
  document.querySelectorAll('.section-header, .about-grid, .edu-card, .contact-card, .framework-card').forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
  });

  // Staggered skill cards
  document.querySelectorAll('.skill-card').forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = `opacity 0.5s ease ${i * 0.07}s, transform 0.5s ease ${i * 0.07}s`;
  });

  const skillsSection = document.getElementById('skills');
  const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.skill-card').forEach(card => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        });

        // Animate skill bars
        setTimeout(() => {
          document.querySelectorAll('.skill-bar').forEach(bar => {
            const targetWidth = bar.style.getPropertyValue('--width') || bar.getAttribute('style').match(/--width:\s*([^;]+)/)?.[1];
            if (targetWidth) {
              bar.style.width = targetWidth;
            }
          });
        }, 400);

        skillsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  if (skillsSection) skillsObserver.observe(skillsSection);

  // Timeline items
  document.querySelectorAll('.timeline-item').forEach((item, i) => {
    item.style.transitionDelay = `${i * 0.15}s`;

    const timelineObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          timelineObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    timelineObserver.observe(item);
  });

  // ============================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ============================================
  // ABOUT SECTION - Counter Animation
  // ============================================
  const statNumbers = document.querySelectorAll('.stat-number');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.textContent.replace('+', ''));
        let count = 0;
        const duration = 1200;
        const increment = target / (duration / 16);

        const timer = setInterval(() => {
          count += increment;
          if (count >= target) {
            el.textContent = target + '+';
            clearInterval(timer);
          } else {
            el.textContent = Math.floor(count) + '+';
          }
        }, 16);

        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => counterObserver.observe(el));

  // ============================================
  // HOVER PARALLAX ON PROFILE IMAGE
  // ============================================
  const profileWrapper = document.querySelector('.profile-wrapper');

  if (profileWrapper) {
    document.addEventListener('mousemove', (e) => {
      const rect = profileWrapper.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const offsetX = (e.clientX - centerX) / window.innerWidth;
      const offsetY = (e.clientY - centerY) / window.innerHeight;

      profileWrapper.style.transform = `perspective(600px) rotateY(${offsetX * 8}deg) rotateX(${-offsetY * 8}deg)`;
    });

    document.addEventListener('mouseleave', () => {
      profileWrapper.style.transform = 'perspective(600px) rotateY(0deg) rotateX(0deg)';
    });
  }

  // ============================================
  // CONTACT CARDS - Glow on hover
  // ============================================
  document.querySelectorAll('.contact-card').forEach(card => {
    card.addEventListener('mouseenter', (e) => {
      const clr = getComputedStyle(card).getPropertyValue('--clr').trim();
      card.style.boxShadow = `0 12px 40px rgba(0, 0, 0, 0.3), 0 0 30px ${clr}33`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.boxShadow = '';
    });
  });

  // ============================================
  // CURSOR GLOW EFFECT
  // ============================================
  const cursorGlow = document.createElement('div');
  cursorGlow.style.cssText = `
    position: fixed;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(ellipse, rgba(124, 58, 237, 0.06), transparent 70%);
    pointer-events: none;
    z-index: 0;
    transform: translate(-50%, -50%);
    transition: left 0.15s ease, top 0.15s ease;
  `;
  document.body.appendChild(cursorGlow);

  document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
  });

  // ============================================
  // INITIAL ANIMATIONS TRIGGER
  // ============================================
  // Add reveal class to appropriate elements after page load
  const aboutGrid = document.querySelector('.about-grid');
  if (aboutGrid) {
    const aboutObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const left = entry.target.querySelector('.about-image-side');
          const right = entry.target.querySelector('.about-text-side');
          if (left) {
            left.classList.add('reveal-left');
            setTimeout(() => left.classList.add('visible'), 100);
          }
          if (right) {
            right.classList.add('reveal-right');
            setTimeout(() => right.classList.add('visible'), 250);
          }
          aboutObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    aboutObserver.observe(aboutGrid);
  }

  // ============================================
  // PORTFOLIO - Play Button (Thumbnail → iFrame)
  // ============================================
  document.querySelectorAll('.play-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const videoId = btn.getAttribute('data-videoid');
      const thumbnail = btn.closest('.video-thumbnail');
      const iframeContainer = document.getElementById(`iframe-${videoId}`);

      if (!thumbnail || !iframeContainer) return;

      // Get the iframe and set its src to trigger autoplay
      const iframe = iframeContainer.querySelector('iframe');
      if (iframe && !iframe.src) {
        iframe.src = iframe.getAttribute('data-src');
      }

      // Swap thumbnail out, iframe in
      thumbnail.style.opacity = '0';
      thumbnail.style.pointerEvents = 'none';
      setTimeout(() => {
        thumbnail.style.display = 'none';
        iframeContainer.style.display = 'block';
        iframeContainer.style.opacity = '0';
        requestAnimationFrame(() => {
          iframeContainer.style.transition = 'opacity 0.4s ease';
          iframeContainer.style.opacity = '1';
        });
      }, 300);
    });
  });

  // Also allow clicking anywhere on the thumbnail overlay
  document.querySelectorAll('.video-thumbnail').forEach(thumb => {
    thumb.addEventListener('click', (e) => {
      // Only trigger if not clicking directly on the button (avoid double-fire)
      if (!e.target.closest('.play-btn')) {
        const playBtn = thumb.querySelector('.play-btn');
        if (playBtn) playBtn.click();
      }
    });
  });

  // Scroll reveal for video cards (staggered)
  document.querySelectorAll('.video-card').forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease ${i * 0.15}s, transform 0.6s ease ${i * 0.15}s`;

    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          cardObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    cardObserver.observe(card);
  });

  // ============================================
  // WEB PROJECTS - Lightbox & dot indicators
  // ============================================

  // Screenshot map: project-id → [img-src, caption][]
  const projectScreenshots = {
    absensi: [
      { src: 'screenshots/absensi-dashboard.png', caption: 'Sistem Absensi Siswa — Dashboard Statistik Kehadiran | SMP GIKI 2 Surabaya' },
      { src: 'screenshots/absensi-login.png',     caption: 'Sistem Absensi Siswa — Halaman Login | SMP GIKI 2 Surabaya' },
    ],
    maju: [
      { src: 'screenshots/maju-sejahtera.png', caption: 'Website PT Maju Sejahtera — Landing Page' },
    ],
    toraja: [
      { src: 'screenshots/explore-toraja-home.png',   caption: 'Explore Toraja — Beranda Platform Wisata' },
      { src: 'screenshots/explore-toraja-detail.png', caption: 'Explore Toraja — Detail Destinasi & Pemesanan Tiket' },
    ],
  };

  const lightbox      = document.getElementById('lightbox');
  const lightboxImg   = document.getElementById('lightboxImg');
  const lightboxCap   = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev  = document.getElementById('lightboxPrev');
  const lightboxNext  = document.getElementById('lightboxNext');

  let currentProject = null;
  let currentIdx     = 0;

  function openLightbox(projectKey, idx = 0) {
    const shots = projectScreenshots[projectKey];
    if (!shots) return;
    currentProject = projectKey;
    currentIdx     = idx;
    showLightboxSlide();
    lightbox.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function showLightboxSlide() {
    const shots = projectScreenshots[currentProject];
    if (!shots) return;
    const shot = shots[currentIdx];
    lightboxImg.src    = shot.src;
    lightboxImg.alt    = shot.caption;
    lightboxCap.textContent = shot.caption;

    // Trigger re-animation
    lightboxImg.style.animation = 'none';
    requestAnimationFrame(() => {
      lightboxImg.style.animation = '';
    });

    lightboxPrev.disabled = (currentIdx === 0);
    lightboxNext.disabled = (currentIdx === shots.length - 1);

    // Sync dots for the current project card
    document.querySelectorAll(`.screen-dot[data-project="${currentProject}"]`).forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIdx);
    });
  }

  function closeLightbox() {
    lightbox.style.display = 'none';
    document.body.style.overflow = '';
  }

  // Preview buttons open lightbox
  document.querySelectorAll('.preview-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openLightbox(btn.getAttribute('data-project'), 0);
    });
  });

  // Clicking the preview area also opens lightbox
  document.querySelectorAll('.web-project-preview').forEach(preview => {
    preview.addEventListener('click', (e) => {
      if (!e.target.closest('.preview-btn') && !e.target.closest('.screen-dot')) {
        const card    = preview.closest('.web-project-card');
        const dotArea = preview.querySelector('.screen-dot.active');
        const project = dotArea ? dotArea.getAttribute('data-project') : null;
        const idx     = dotArea ? parseInt(dotArea.getAttribute('data-idx')) : 0;
        if (project) openLightbox(project, idx);
      }
    });
  });

  // Dot indicator — switch preview thumbnail + sync lightbox
  document.querySelectorAll('.screen-dot').forEach(dot => {
    dot.addEventListener('click', (e) => {
      e.stopPropagation();
      const project = dot.getAttribute('data-project');
      const idx     = parseInt(dot.getAttribute('data-idx'));
      const shots   = projectScreenshots[project];
      if (!shots) return;

      // Update card thumbnail
      const card  = dot.closest('.web-project-card');
      const img   = card ? card.querySelector('.web-project-img') : null;
      if (img) img.src = shots[idx].src;

      // Update dot active state
      document.querySelectorAll(`.screen-dot[data-project="${project}"]`).forEach((d, i) => {
        d.classList.toggle('active', i === idx);
      });

      // Update lightbox if open
      if (lightbox.style.display !== 'none' && currentProject === project) {
        currentIdx = idx;
        showLightboxSlide();
      }
    });
  });

  // Lightbox controls
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev)  lightboxPrev.addEventListener('click', () => { currentIdx--; showLightboxSlide(); });
  if (lightboxNext)  lightboxNext.addEventListener('click', () => { currentIdx++; showLightboxSlide(); });

  // Click backdrop to close
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // Escape key closes lightbox
  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.style.display === 'none') return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft'  && !lightboxPrev.disabled) { currentIdx--; showLightboxSlide(); }
    if (e.key === 'ArrowRight' && !lightboxNext.disabled) { currentIdx++; showLightboxSlide(); }
  });

  // Scroll reveal for web project cards (staggered)
  document.querySelectorAll('.web-project-card').forEach((card, i) => {
    card.style.opacity   = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease ${i * 0.15}s, transform 0.6s ease ${i * 0.15}s`;

    const wpObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity   = '1';
          entry.target.style.transform = 'translateY(0)';
          wpObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    wpObserver.observe(card);
  });

  console.log('%c🚀 Portfolio by Hikmah Khaliq Abdillah Putra', 'color: #a855f7; font-size: 14px; font-weight: bold;');
  console.log('%c💻 Teknologi Informasi - Universitas Telkom Surabaya', 'color: #22d3ee; font-size: 12px;');
});


