// script.js - Profunk Audio - Clean & Optimized

document.addEventListener('DOMContentLoaded', () => {
  console.log('Profunk Audio website loaded successfully!');

  // ==================== HEADER SCROLL EFFECT ====================
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      header.style.background = 'rgba(255, 255, 255, 0.98)';
      header.style.backdropFilter = 'blur(12px)';
    } else {
      header.style.background = '#FFFFFF';
      header.style.backdropFilter = 'blur(12px)';
    }
  });

  // ==================== PLAY BUTTON TOGGLE (Audio Cards) ====================
  document.querySelectorAll('.play-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      this.classList.toggle('playing');
      this.classList.toggle('paused');
    });
  });

  // ==================== FILTER BUTTONS ====================
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('settings-btn')) {
        showNotification('Settings panel opening soon...');
        return;
      }
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // ==================== EXPLOSION CARDS SELECTION ====================
  document.querySelectorAll('.explosion-grid .card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.explosion-grid .card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      showNotification('Category selected: Explosion Sounds');
    });
  });

  // ==================== HERO VIDEO AUTO PLAY/PAUSE ====================
  const heroVideo = document.querySelector('.hero-video');
  if (heroVideo) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        entry.isIntersecting ? heroVideo.play() : heroVideo.pause();
      });
    }, { threshold: 0.5 });
    observer.observe(heroVideo);
  }

  // ==================== AUDIO CARD FOOTER BUTTONS ====================
  document.querySelectorAll('.footer-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (btn.querySelector('.download-icon')) {
        showNotification('Download started...');
      } else if (btn.querySelector('.more-icon')) {
        showNotification('More options coming soon');
      } else if (btn.querySelector('.info-icon')) {
        showNotification('Sound info: High-quality royalty-free SFX');
      }
    });
  });

  // ==================== SPEAKER ICON (Volume Preview) ====================
  document.querySelectorAll('.speaker-icon').forEach(icon => {
    icon.addEventListener('click', () => {
      showNotification('Volume preview (coming soon)');
    });
  });

  // ==================== ANIME PACK CARDS ====================
  document.querySelectorAll('.anime-card').forEach(card => {
    const downloadBtn = card.querySelector('.download-btn');
    const readMoreBtn = card.querySelector('.read-more-btn');

    if (downloadBtn) {
      downloadBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showNotification('Downloading 80 Anime Tones Pack...');
      });
    }

    if (readMoreBtn) {
      readMoreBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showNotification('Opening pack details...');
      });
    }

    card.addEventListener('click', () => {
      showNotification('Navigating to Anime Tones pack...');
      // window.location.href = '/packs/anime-tones';
    });
  });

  // ==================== BANNER BUTTON (Access Music) ====================
  const bannerBtn = document.querySelector('.banner .btn');
  if (bannerBtn) {
    bannerBtn.addEventListener('click', () => {
      showNotification('Redirecting to Royalty-Free Music Library...');
      // setTimeout(() => window.location.href = '/music', 1000);
    });
  }

  // ==================== SMOOTH SCROLL FOR ANCHOR LINKS ====================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 90,
          behavior: 'smooth'
        });
      }
    });
  });

  // ==================== TOAST NOTIFICATION SYSTEM (Beautiful & Modern) ====================
  function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'profunk-notification';
    notification.innerHTML = `
      <span>${message}</span>
      <div class="progress-bar"></div>
    `;
    
    Object.assign(notification.style, {
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      background: '#1D1F2C',
      color: 'white',
      padding: '16px 24px',
      borderRadius: '12px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
      zIndex: '10000',
      minWidth: '300px',
      fontFamily: "'Inter', sans-serif",
      fontSize: '14px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      transform: 'translateX(400px)',
      opacity: '0',
      transition: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    });

    document.body.appendChild(notification);

    // Trigger entrance animation
    requestAnimationFrame(() => {
      notification.style.transform = 'translateX(0)';
      notification.style.opacity = '1';
      notification.querySelector('.progress-bar').style.width = '100%';
    });

    // Auto remove after 3 seconds
    setTimeout(() => {
      notification.style.transform = 'translateX(400px)';
      notification.style.opacity = '0';
      setTimeout(() => notification.remove(), 400);
    }, 3000);
  }

  // Add notification styles once
  if (!document.querySelector('#profunk-notification-styles')) {
    const style = document.createElement('style');
    style.id = 'profunk-notification-styles';
    style.textContent = `
      .profunk-notification {
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255,255,255,0.1);
      }
      .profunk-notification .progress-bar {
        position: absolute;
        bottom: 0;
        left: 0;
        height: 3px;
        background: var(--accent, #00ff88);
        width: 0;
        transition: width 3s linear;
        border-radius: 0 0 12px 12px;
      }
    `;
    document.head.appendChild(style);
  }
});