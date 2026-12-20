(function () {
  'use strict';

  const music = new window.WeddingMusicEngine();

  const gate = document.getElementById('invitation-gate');
  const introVideo = document.getElementById('intro-hast-milap-video');
  const openWithMusicBtn = document.getElementById('open-with-music');
  const openSilentBtn = document.getElementById('open-silent');
  const replayEnvelopeBtn = document.getElementById('replay-envelope-btn');
  const musicToggleBtn = document.getElementById('music-toggle-btn');
  const footerMusicBtn = document.getElementById('footer-music-btn');
  const footerTrackNameEl = document.getElementById('footer-track-name');
  const footerVinylEl = document.getElementById('footer-vinyl');
  const footerTonearmEl = document.getElementById('footer-tonearm');
  const turntableDeck = document.getElementById('turntable-deck');
  const prevTrackBtn = document.getElementById('prev-track-btn');
  const nextTrackBtn = document.getElementById('next-track-btn');
  const volumeSlider = document.getElementById('volume-slider');
  const customAudioInput = document.getElementById('custom-audio-input');
  const petalsToggleBtn = document.getElementById('petals-toggle-btn');
  const eqBars = document.getElementById('eq-bars');
  const trackTitleEl = document.getElementById('track-title');
  const trackSubEl = document.getElementById('track-sub');
  const portraitParallax = document.getElementById('portrait-parallax');

  // ---------- Music UI Sync ----------
  function syncMusicUI(state) {
    trackTitleEl.textContent = state.track.title;
    trackSubEl.textContent = state.isPlaying
      ? state.track.subtitle + ' • Playing'
      : state.track.subtitle + ' • Paused';
    if (footerTrackNameEl) {
      footerTrackNameEl.textContent = state.track.title + (state.isPlaying ? ' • Now Playing' : '');
    }
    if (footerVinylEl) {
      footerVinylEl.classList.toggle('spinning', state.isPlaying);
    }
    if (footerTonearmEl) {
      footerTonearmEl.classList.toggle('engaged', state.isPlaying);
    }
    eqBars.classList.toggle('playing', state.isPlaying);
    musicToggleBtn.setAttribute('aria-pressed', String(state.isPlaying));
  }

  music.onChange = syncMusicUI;
  syncMusicUI({ isPlaying: false, track: music.getCurrentTrack() });

  musicToggleBtn.addEventListener('click', () => music.toggle());
  if (footerMusicBtn) {
    footerMusicBtn.addEventListener('click', () => {
      if (music.isPlaying) {
        music.switchTrack(1);
      } else {
        music.play();
      }
    });
  }
  if (turntableDeck) {
    turntableDeck.addEventListener('click', () => music.toggle());
  }
  prevTrackBtn.addEventListener('click', () => music.switchTrack(-1));
  nextTrackBtn.addEventListener('click', () => music.switchTrack(1));
  volumeSlider.addEventListener('input', (e) => music.setVolume(Number(e.target.value)));

  if (customAudioInput) {
    customAudioInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) music.loadCustomFile(file);
    });
  }

  // ---------- Rose Petals & Soft Gold Shimmer Canvas ----------
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.getElementById('petal-canvas');
  const ctx = canvas.getContext('2d');
  let petalsEnabled = !reduceMotion;
  let scrollBoost = 0;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const PETAL_COLORS = [
    'rgba(218, 72, 98, 0.7)',   // Rajasthani Gulab petal
    'rgba(242, 168, 62, 0.68)', // Marigold saffron petal
    'rgba(245, 164, 178, 0.72)', // Soft rose petal
    'rgba(222, 176, 98, 0.64)'  // Antique temple gold shimmer
  ];

  function createPetal(startRandomY) {
    const isSparkle = Math.random() < 0.25;
    return {
      isSparkle,
      x: Math.random() * window.innerWidth,
      y: startRandomY ? Math.random() * window.innerHeight : -20 - Math.random() * 60,
      size: isSparkle ? 1.8 + Math.random() * 2 : 5 + Math.random() * 5.2,
      speedY: isSparkle ? 0.25 + Math.random() * 0.45 : 0.55 + Math.random() * 0.85,
      speedX: (Math.random() - 0.5) * 0.45,
      swayAmp: 0.35 + Math.random() * 0.65,
      swayFreq: 0.012 + Math.random() * 0.018,
      phase: Math.random() * Math.PI * 2,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.03,
      color: isSparkle
        ? 'rgba(225, 185, 110, 0.72)'
        : PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)]
    };
  }

  const petals = Array.from({ length: 26 }, () => createPetal(true));

  function burstPetals(count) {
    if (!petalsEnabled) return;
    for (let i = 0; i < count; i++) {
      const p = createPetal(false);
      p.y = window.innerHeight * (0.28 + Math.random() * 0.28);
      p.x = window.innerWidth * (0.25 + Math.random() * 0.5);
      p.speedY = 0.7 + Math.random() * 1.4;
      p.speedX = (Math.random() - 0.5) * 3.2;
      petals.push(p);
    }
    if (petals.length > 72) petals.splice(0, petals.length - 72);
  }

  function animatePetals() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    if (petalsEnabled) {
      scrollBoost *= 0.92;
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.phase += p.swayFreq;
        p.x += p.speedX + Math.sin(p.phase) * p.swayAmp;
        p.y += p.speedY + scrollBoost * 0.34;
        p.angle += p.spin;

        if (p.y > window.innerHeight + 25) {
          petals[i] = createPetal(false);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = p.color;
        if (p.isSparkle) {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(p.size * 0.85, -p.size * 0.3, p.size * 0.75, p.size * 0.75, 0, p.size);
          ctx.bezierCurveTo(-p.size * 0.75, p.size * 0.75, -p.size * 0.85, -p.size * 0.3, 0, -p.size);
          ctx.fill();
        }
        ctx.restore();
      }
    }
    window.requestAnimationFrame(animatePetals);
  }
  window.requestAnimationFrame(animatePetals);

  petalsToggleBtn.addEventListener('click', () => {
    petalsEnabled = !petalsEnabled;
    petalsToggleBtn.classList.toggle('active', petalsEnabled);
    if (!petalsEnabled) ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  });

  // ---------- Full-Screen Slow-Motion Hast Milap Video & Card Reveal ----------
  const SLOW_SPEED = 0.5;
  function applySlowPlayback() {
    if (!introVideo) return;
    introVideo.defaultPlaybackRate = SLOW_SPEED;
    introVideo.playbackRate = SLOW_SPEED;
  }

  let isOpening = false;
  function ensureVideoAutoplay() {
    if (!introVideo || !gate || isOpening || gate.classList.contains('fading-out')) return;
    // Enforce all properties iOS Safari / WebViews check before allowing autoplay
    introVideo.muted = true;
    introVideo.defaultMuted = true;
    introVideo.volume = 0;
    introVideo.playsInline = true;
    introVideo.loop = true;
    introVideo.setAttribute('muted', '');
    introVideo.setAttribute('playsinline', '');
    introVideo.setAttribute('webkit-playsinline', '');

    if (introVideo.paused) {
      const playPromise = introVideo.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.then(applySlowPlayback).catch(() => {});
      }
    } else {
      applySlowPlayback();
    }
  }

  if (introVideo) {
    ensureVideoAutoplay();
    introVideo.addEventListener('loadedmetadata', ensureVideoAutoplay);
    introVideo.addEventListener('loadeddata', ensureVideoAutoplay);
    introVideo.addEventListener('canplay', ensureVideoAutoplay);
    introVideo.addEventListener('canplaythrough', ensureVideoAutoplay);
    introVideo.addEventListener('play', applySlowPlayback);
    introVideo.addEventListener('playing', applySlowPlayback);
    window.addEventListener('pageshow', ensureVideoAutoplay);
    window.addEventListener('load', ensureVideoAutoplay);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) ensureVideoAutoplay();
    });
    // iOS Low Power Mode fallback: retry silently on first touch/pointer
    document.addEventListener('touchstart', ensureVideoAutoplay, { passive: true, once: true });
    document.addEventListener('pointerdown', ensureVideoAutoplay, { passive: true, once: true });
  }

  function openInvitation(withAudio) {
    if (isOpening) return;
    isOpening = true;

    if (withAudio) music.play();

    // Beat 1: Fade HUD & burst petals
    gate.classList.add('opening');
    burstPetals(42);

    // Beat 2: Dissolve smoothly into Main Rajasthani Wedding Card
    window.setTimeout(() => {
      gate.classList.add('fading-out');
      if (introVideo) introVideo.pause();
      document.body.classList.remove('gate-locked');
      window.scrollTo(0, 0);
      triggerVisibleReveals();
      isOpening = false;
    }, 950);
  }

if (gate) {
  gate.addEventListener('click', () => openInvitation(true));
}
if (openWithMusicBtn) {
  openWithMusicBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    openInvitation(true);
  });
}
if (openSilentBtn) {
  openSilentBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    openInvitation(false);
  });
}

  if (replayEnvelopeBtn) {
    replayEnvelopeBtn.addEventListener('click', () => {
      gate.classList.remove('opening', 'fading-out');
      document.body.classList.add('gate-locked');
      if (introVideo) {
        introVideo.currentTime = 0;
        ensureVideoAutoplay();
      }
      window.scrollTo(0, 0);
    });
  }

// ---------- Scroll Reveal & Loop Timeline Drawing ----------
const revealEls = Array.from(document.querySelectorAll('.reveal'));
const journeyBand = document.querySelector('.journey-band');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        if (el.classList.contains('journey-band')) {
          el.classList.add('route-drawn');
        } else {
          const delay = Number(el.dataset.delay || 0);
          window.setTimeout(() => el.classList.add('is-visible'), delay);
        }
        revealObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
);

revealEls.forEach((el) => revealObserver.observe(el));
if (journeyBand) revealObserver.observe(journeyBand);

function triggerVisibleReveals() {
  revealEls.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94 && rect.bottom > 0) {
      const delay = Number(el.dataset.delay || 0);
      window.setTimeout(() => el.classList.add('is-visible'), delay);
    }
  });
}

// ---------- Smooth Parallax on Scroll ----------
let lastScrollY = window.scrollY;
let scrollRafPending = false;

function updateOnScroll() {
  scrollRafPending = false;
  const scrollY = window.scrollY;
  const delta = Math.abs(scrollY - lastScrollY);
  lastScrollY = scrollY;
  scrollBoost = Math.min(8, scrollBoost + delta * 0.045);

    if (portraitParallax) {
      const rect = portraitParallax.getBoundingClientRect();
      const centerOffset = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
      const shiftY = Math.max(-14, Math.min(14, centerOffset * -18));
      portraitParallax.style.transform = `translateY(${shiftY.toFixed(1)}px)`;
    }
  }

window.addEventListener(
  'scroll',
  () => {
    if (!scrollRafPending) {
      scrollRafPending = true;
      window.requestAnimationFrame(updateOnScroll);
    }
  },
  { passive: true }
);

// ---------- Live 3D Flipping Countdown to March 9, 2027, 8:00 PM IST ----------
const targetTime = new Date('2027-03-09T20:00:00+05:30').getTime();
const daysEl = document.getElementById('cd-days');
const hoursEl = document.getElementById('cd-hours');
const minsEl = document.getElementById('cd-mins');
const secsEl = document.getElementById('cd-secs');
const reduceMotionTimer = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function setFlipUnit(el, nextValue) {
  if (!el) return;
  if (el.dataset.val === undefined || reduceMotionTimer) {
    el.dataset.val = nextValue;
    el.textContent = nextValue;
    return;
  }
  if (el.dataset.val === nextValue) return;
  el.dataset.val = nextValue;

  const card = el.closest('.cd-col');
  if (!card) {
    el.textContent = nextValue;
    return;
  }

  card.classList.remove('is-flipping');
  void card.offsetWidth;
  card.classList.add('is-flipping');

  window.setTimeout(() => {
    el.textContent = nextValue;
  }, 200);

  window.setTimeout(() => {
    card.classList.remove('is-flipping');
  }, 470);
}

function updateCountdown() {
  const diff = targetTime - Date.now();
  if (diff <= 0) {
    setFlipUnit(daysEl, '00');
    setFlipUnit(hoursEl, '00');
    setFlipUnit(minsEl, '00');
    setFlipUnit(secsEl, '00');
    return;
  }
  setFlipUnit(daysEl, String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, '0'));
  setFlipUnit(hoursEl, String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, '0'));
  setFlipUnit(minsEl, String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, '0'));
  setFlipUnit(secsEl, String(Math.floor((diff / 1000) % 60)).padStart(2, '0'));
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

// ---------- Save the Date (.ics Calendar Download) ----------
document.getElementById('save-date-btn').addEventListener('click', () => {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Jagruti Anurag Wedding//EN',
    'BEGIN:VEVENT',
    'UID:haldi-mehndi-20270306@jagruti-anurag',
    'DTSTAMP:20261215T090000Z',
    'DTSTART:20270306T053000Z',
    'DTEND:20270306T163000Z',
    'SUMMARY:Jagruti & Anurag — Haldi, Mehndi & Sangeet Ceremony',
    'LOCATION:Akshay Guest House, Akshay Colony, Manch Gaon, Mount Abu (Rajasthan)',
    'DESCRIPTION:Haldi 11:00 AM | Mehndi 4:00 PM | Sangeet 6:00 PM Onwards',
    'END:VEVENT',
    'BEGIN:VEVENT',
    'UID:shubh-vivah-20270309@jagruti-anurag',
    'DTSTAMP:20261215T090000Z',
    'DTSTART:20270309T143000Z',
    'DTEND:20270309T183000Z',
    'SUMMARY:Wedding Ceremony — Ayushmati Jagruti weds Chiranjeev Anurag Negi',
    'LOCATION:Gurukul Garden, Near Sai Baba Mandir, Boundary Road, Meerut Cantt (Uttar Pradesh)',
    'DESCRIPTION:Baraat Arrival 8:00 PM | Wedding Dinner 8:00 PM',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Jagruti-Anurag-Wedding-2027.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
});
}) ();
