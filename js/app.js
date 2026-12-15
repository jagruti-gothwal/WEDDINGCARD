(function () {
  'use strict';

  const music = new window.WeddingMusicEngine();

  const gate = document.getElementById('invitation-gate');
  const openWithMusicBtn = document.getElementById('open-with-music');
  const openSilentBtn = document.getElementById('open-silent');
  const musicToggleBtn = document.getElementById('music-toggle-btn');
  const prevTrackBtn = document.getElementById('prev-track-btn');
  const nextTrackBtn = document.getElementById('next-track-btn');
  const volumeSlider = document.getElementById('volume-slider');
  const customAudioInput = document.getElementById('custom-audio-input');
  const petalsToggleBtn = document.getElementById('petals-toggle-btn');
  const eqBars = document.getElementById('eq-bars');
  const trackTitleEl = document.getElementById('track-title');
  const trackSubEl = document.getElementById('track-sub');
  const progressBar = document.getElementById('scroll-progress-bar');
  const portraitParallax = document.getElementById('portrait-parallax');
  const watermarkParallax = document.getElementById('watermark-parallax');
  const ganeshaMedallion = document.getElementById('ganesha-medallion');

  // ---------- Music UI Sync ----------
  function syncMusicUI(state) {
    trackTitleEl.textContent = state.track.title;
    trackSubEl.textContent = state.isPlaying
      ? state.track.subtitle + ' • Playing'
      : state.track.subtitle + ' • Paused';
    eqBars.classList.toggle('playing', state.isPlaying);
    musicToggleBtn.setAttribute('aria-pressed', String(state.isPlaying));
  }

  music.onChange = syncMusicUI;
  syncMusicUI({ isPlaying: false, track: music.getCurrentTrack() });

  musicToggleBtn.addEventListener('click', () => {
    music.toggle();
  });

  prevTrackBtn.addEventListener('click', () => {
    music.switchTrack(-1);
    if (!music.isPlaying) music.play();
  });

  nextTrackBtn.addEventListener('click', () => {
    music.switchTrack(1);
    if (!music.isPlaying) music.play();
  });

  volumeSlider.addEventListener('input', (e) => {
    music.setVolume(Number(e.target.value));
  });

  if (customAudioInput) {
    customAudioInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) {
        music.loadCustomFile(file);
      }
    });
  }

  // ---------- Interactive 3D Mouse Tilt & Specular Glitter Sheen ----------
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) {
    const tiltCards = Array.from(document.querySelectorAll('.tilt-3d'));
    tiltCards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * 7;
        const ry = (px - 0.5) * 9;
        card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        card.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(8px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // ---------- Gold Glitter Stars, Bokeh & Rose Petals Canvas ----------
  const canvas = document.getElementById('petal-canvas');
  const ctx = canvas.getContext('2d');
  let effectsEnabled = !reduceMotion;
  let scrollBoost = 0;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  function createParticle(startRandomY) {
    const roll = Math.random();
    const kind = roll < 0.45 ? 'star' : roll < 0.72 ? 'bokeh' : 'petal';
    return {
      kind,
      x: Math.random() * window.innerWidth,
      y: startRandomY ? Math.random() * window.innerHeight : -20 - Math.random() * 60,
      size: kind === 'star' ? 2.5 + Math.random() * 4.5 : kind === 'bokeh' ? 3 + Math.random() * 5 : 5 + Math.random() * 6,
      speedY: kind === 'petal' ? 0.55 + Math.random() * 0.9 : 0.25 + Math.random() * 0.65,
      speedX: (Math.random() - 0.5) * 0.45,
      swayAmp: 0.3 + Math.random() * 0.6,
      swayFreq: 0.012 + Math.random() * 0.02,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.04 + Math.random() * 0.06,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.03,
      color: kind === 'petal'
        ? (Math.random() < 0.5 ? 'rgba(175, 28, 46, 0.72)' : 'rgba(245, 195, 92, 0.75)')
        : 'rgba(255, 234, 168, 0.9)'
    };
  }

  const particles = Array.from({ length: 65 }, () => createParticle(true));

  function burstGlitter(count) {
    if (!effectsEnabled) return;
    for (let i = 0; i < count; i++) {
      const p = createParticle(false);
      p.y = window.innerHeight * (0.25 + Math.random() * 0.35);
      p.x = window.innerWidth * (0.2 + Math.random() * 0.6);
      p.speedY = 0.8 + Math.random() * 1.6;
      p.speedX = (Math.random() - 0.5) * 3.8;
      particles.push(p);
    }
    if (particles.length > 130) {
      particles.splice(0, particles.length - 130);
    }
  }

  function drawFourPointStar(x, y, r, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#fff2be';
    ctx.beginPath();
    ctx.moveTo(0, -r * 1.6);
    ctx.quadraticCurveTo(0, 0, r * 1.6, 0);
    ctx.quadraticCurveTo(0, 0, 0, r * 1.6);
    ctx.quadraticCurveTo(0, 0, -r * 1.6, 0);
    ctx.quadraticCurveTo(0, 0, 0, -r * 1.6);
    ctx.fill();
    ctx.restore();
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    if (effectsEnabled) {
      scrollBoost *= 0.92;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += p.swayFreq;
        p.x += p.speedX + Math.sin(p.phase) * p.swayAmp;
        p.y += p.speedY + scrollBoost * 0.36;
        p.angle += p.spin;

        if (p.y > window.innerHeight + 25) {
          particles[i] = createParticle(false);
          continue;
        }

        if (p.kind === 'star') {
          const alpha = 0.3 + 0.65 * Math.abs(Math.sin(p.phase * 2.5));
          drawFourPointStar(p.x, p.y, p.size, alpha);
        } else if (p.kind === 'bokeh') {
          ctx.save();
          ctx.globalAlpha = 0.25 + 0.25 * Math.sin(p.phase * 2);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(p.size * 0.85, -p.size * 0.35, p.size * 0.75, p.size * 0.75, 0, p.size);
          ctx.bezierCurveTo(-p.size * 0.75, p.size * 0.75, -p.size * 0.85, -p.size * 0.35, 0, -p.size);
          ctx.fill();
          ctx.restore();
        }
      }
    }
    window.requestAnimationFrame(animateCanvas);
  }
  window.requestAnimationFrame(animateCanvas);

  petalsToggleBtn.addEventListener('click', () => {
    effectsEnabled = !effectsEnabled;
    petalsToggleBtn.classList.toggle('active', effectsEnabled);
    if (!effectsEnabled) {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  });

  // ---------- 3D Velvet Door Opening ----------
  function openInvitation(withAudio) {
    if (withAudio) {
      music.playTempleChime();
      window.setTimeout(() => music.play(), 280);
    }
    gate.classList.add('opening');
    document.body.classList.remove('gate-locked');
    burstGlitter(40);

    window.setTimeout(() => {
      gate.classList.add('opened');
      triggerVisibleReveals();
    }, 1150);
  }

  openWithMusicBtn.addEventListener('click', () => openInvitation(true));
  openSilentBtn.addEventListener('click', () => openInvitation(false));

  // ---------- Scroll Reveal Choreography ----------
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = Number(el.dataset.delay || 0);
          window.setTimeout(() => {
            el.classList.add('is-visible');
          }, delay);
          revealObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  function triggerVisibleReveals() {
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94 && rect.bottom > 0) {
        const delay = Number(el.dataset.delay || 0);
        window.setTimeout(() => el.classList.add('is-visible'), delay);
      }
    });
  }

  // ---------- Scroll Progress, 3D Parallax & Active Nav ----------
  const sections = Array.from(document.querySelectorAll('.section-anchor'));
  const navDots = Array.from(document.querySelectorAll('.side-nav-dot'));
  let lastScrollY = window.scrollY;
  let scrollRafPending = false;

  function updateOnScroll() {
    scrollRafPending = false;
    const scrollY = window.scrollY;
    const delta = Math.abs(scrollY - lastScrollY);
    lastScrollY = scrollY;
    scrollBoost = Math.min(9, scrollBoost + delta * 0.05);

    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(100, Math.max(0, (scrollY / maxScroll) * 100));
    progressBar.style.width = progress.toFixed(2) + '%';

    if (portraitParallax) {
      const rect = portraitParallax.getBoundingClientRect();
      const centerOffset = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
      const shiftY = Math.max(-18, Math.min(18, centerOffset * -22));
      const tiltX = Math.max(-6, Math.min(6, centerOffset * 8));
      portraitParallax.style.transform = `perspective(900px) translateY(${shiftY.toFixed(1)}px) rotateX(${tiltX.toFixed(2)}deg)`;
    }

    if (watermarkParallax) {
      const rect = watermarkParallax.getBoundingClientRect();
      const centerOffset = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
      const shiftY = Math.max(-18, Math.min(18, centerOffset * 24));
      watermarkParallax.style.transform = `translateY(${shiftY.toFixed(1)}px)`;
    }

    if (ganeshaMedallion) {
      const shift = Math.min(16, scrollY * 0.035);
      ganeshaMedallion.style.transform = `translateY(${shift.toFixed(1)}px)`;
    }

    let currentId = sections[0] ? sections[0].id : '';
    const marker = window.innerHeight * 0.42;
    sections.forEach((sec) => {
      const top = sec.getBoundingClientRect().top;
      if (top <= marker) {
        currentId = sec.id;
      }
    });
    navDots.forEach((dot) => {
      dot.classList.toggle('active', dot.dataset.section === currentId);
    });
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

  // ---------- Live Countdown to March 9, 2027, 8:00 PM IST ----------
  const targetTime = new Date('2027-03-09T20:00:00+05:30').getTime();
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-mins');
  const secsEl = document.getElementById('cd-secs');

  function updateCountdown() {
    const diff = targetTime - Date.now();
    if (diff <= 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minsEl.textContent = '00';
      secsEl.textContent = '00';
      return;
    }
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(d).padStart(2, '0');
    hoursEl.textContent = String(h).padStart(2, '0');
    minsEl.textContent = String(m).padStart(2, '0');
    secsEl.textContent = String(s).padStart(2, '0');
  }
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  // ---------- Save the Date (.ics Calendar Download) ----------
  document.getElementById('save-date-btn').addEventListener('click', () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Jagriti Anurag Wedding//EN',
      'BEGIN:VEVENT',
      'UID:haldi-mehndi-20270306@jagriti-anurag',
      'DTSTAMP:20261215T090000Z',
      'DTSTART:20270306T053000Z',
      'DTEND:20270306T163000Z',
      'SUMMARY:Jagriti & Anurag — Haldi, Mehndi & Sangeet Ceremony',
      'LOCATION:Akshay Guest House, Akshay Colony, Manch Gaon, Mount Abu (Rajasthan)',
      'DESCRIPTION:Haldi 11:00 AM | Mehndi 4:00 PM | Sangeet 6:00 PM Onwards',
      'END:VEVENT',
      'BEGIN:VEVENT',
      'UID:shubh-vivah-20270309@jagriti-anurag',
      'DTSTAMP:20261215T090000Z',
      'DTSTART:20270309T143000Z',
      'DTEND:20270309T183000Z',
      'SUMMARY:Wedding Ceremony — Ayushmati Jagriti weds Chiranjeev Anurag Negi',
      'LOCATION:Gurukul Garden, Near Sai Baba Mandir, Boundary Road, Meerut Cantt (Uttar Pradesh)',
      'DESCRIPTION:Baraat Arrival 8:00 PM | Wedding Dinner 8:00 PM',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Jagriti-Anurag-Wedding-2027.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });
})();
