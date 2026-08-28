  // ---------- Live clock ----------
  const clockEl = document.getElementById('clock');
  const formatter = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  function tickClock() { clockEl.textContent = 'CUP ' + formatter.format(new Date()); }
  tickClock();
  setInterval(tickClock, 1000);

  // ---------- Mobile menu ----------
  const navToggle = document.getElementById('navToggle');
  const mobilePanel = document.getElementById('mobilePanel');
  const iconMenu = document.getElementById('iconMenu');
  const iconClose = document.getElementById('iconClose');
  const navToggleLabel = document.getElementById('navToggleLabel');
  let menuOpen = false;

  navToggle.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobilePanel.classList.toggle('open', menuOpen);
    navToggle.setAttribute('aria-expanded', String(menuOpen));
    iconMenu.style.display = menuOpen ? 'none' : '';
    iconClose.style.display = menuOpen ? '' : 'none';
    navToggleLabel.textContent = menuOpen ? 'Close' : 'Menu';
  });

  document.querySelectorAll('.mobile-links a').forEach((link) => {
    link.addEventListener('click', () => {
      menuOpen = false;
      mobilePanel.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      iconMenu.style.display = '';
      iconClose.style.display = 'none';
      navToggleLabel.textContent = 'Menu';
    });
  });

  // ---------- Video switcher ----------
  const videos = [document.getElementById('video-0'), document.getElementById('video-1')];
  const buttons = document.querySelectorAll('.role-link');
  const nameDot = document.getElementById('nameDot');
  let activeIndex = 0;
  let soundOn = false;

  function applyAudioState() {
    videos.forEach((v, i) => { v.muted = !(soundOn && i === activeIndex); });
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeIndex = Number(btn.dataset.index);
      videos.forEach((v, i) => v.classList.toggle('active', i === activeIndex));
      buttons.forEach((b) => b.classList.toggle('active', b === btn));
      applyAudioState();

      const isAccent = activeIndex === 0;
      nameDot.classList.toggle('dot-accent', isAccent);
      nameDot.classList.toggle('dot-white', !isAccent);
    });
  });

  // ---------- Sound toggle ----------
  const soundToggle = document.getElementById('soundToggle');
  const iconMuted = document.getElementById('iconMuted');
  const iconUnmuted = document.getElementById('iconUnmuted');
  const soundLabel = document.getElementById('soundLabel');

  soundToggle.addEventListener('click', () => {
    soundOn = !soundOn;
    applyAudioState();
    soundToggle.setAttribute('aria-pressed', String(soundOn));
    soundToggle.setAttribute('aria-label', soundOn ? 'ปิดเสียง' : 'เปิดเสียง');
    iconMuted.style.display = soundOn ? 'none' : '';
    iconUnmuted.style.display = soundOn ? '' : 'none';
    soundLabel.textContent = soundOn ? 'ปิดเสียง' : 'เปิดเสียง';

    // A user gesture is required by browsers to allow audio playback,
    // so (re)play the active video here as well.
    videos[activeIndex].play().catch(() => {});
  });

  // ---------- Reveal on load (IntersectionObserver-based, threshold 0.35) ----------
  const revealTargets = [document.getElementById('heroName'), document.getElementById('heroPara'), document.getElementById('heroCta')];
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });
    revealTargets.forEach((el) => observer.observe(el));
  }
