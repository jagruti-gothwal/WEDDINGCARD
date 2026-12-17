/**
 * WeddingRose3D — Top-down interactive 3D Rose woven from "I love you" 22,000 times
 * across 120 languages using seamless concentric ruffled petal whorls.
 * Tapping the petals opens the rose and reveals the wedding card.
 */
(function () {
  'use strict';

  // 120 Languages for "I love you"
  const LOVE_120 = [
    { lang: 'English', text: 'I love you' },
    { lang: 'Hindi', text: 'मैं तुमसे प्यार करता हूँ' },
    { lang: 'Rajasthani', text: 'म्हैं थानै प्यार करूँ हूँ' },
    { lang: 'Garhwali', text: 'मैं त्वे से प्यार करदु' },
    { lang: 'Sanskrit', text: 'अहं त्वां स्निह्यामि' },
    { lang: 'Urdu', text: 'میں تم سے محبت کرتا ہوں' },
    { lang: 'Punjabi', text: 'ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ' },
    { lang: 'Gujarati', text: 'હું તને પ્રેમ કરું છું' },
    { lang: 'Marathi', text: 'मी तुझ्यावर प्रेम करतो' },
    { lang: 'Bengali', text: 'আমি তোমায় ভালোবাসি' },
    { lang: 'Tamil', text: 'நான் உன்னை காதலிக்கிறேன்' },
    { lang: 'Telugu', text: 'నేను నిన్ను ప్రేమిస్తున్నాను' },
    { lang: 'Kannada', text: 'ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ' },
    { lang: 'Malayalam', text: 'ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു' },
    { lang: 'Odia', text: 'ମୁଁ ତୁମକୁ ଭଲପାଏ' },
    { lang: 'Assamese', text: 'মই তোমাক ভাল পাওঁ' },
    { lang: 'Nepali', text: 'म तिमीलाई माया गर्छु' },
    { lang: 'Maithili', text: 'हम अहाँ सँ प्रेम करैत छी' },
    { lang: 'Kashmiri', text: 'بہ چھس ژے سیتھ محبت کران' },
    { lang: 'Konkani', text: 'हांव तुजेर मोग करतां' },
    { lang: 'Sindhi', text: 'مان توهان سان پيار ڪريان ٿو' },
    { lang: 'Manipuri', text: 'ঐহাক্না নঙবু নুংশি' },
    { lang: 'Bhojpuri', text: 'हम तोहरा से प्यार करीला' },
    { lang: 'Dogri', text: 'में तुसें गी प्यार करदां' },
    { lang: 'French', text: "Je t'aime" },
    { lang: 'Spanish', text: 'Te quiero' },
    { lang: 'Italian', text: 'Ti amo' },
    { lang: 'Portuguese', text: 'Eu te amo' },
    { lang: 'German', text: 'Ich liebe dich' },
    { lang: 'Dutch', text: 'Ik hou van jou' },
    { lang: 'Russian', text: 'Я тебя люблю' },
    { lang: 'Ukrainian', text: 'Я тебе кохаю' },
    { lang: 'Polish', text: 'Kocham Cię' },
    { lang: 'Czech', text: 'Miluji tě' },
    { lang: 'Slovak', text: 'Ľúbim ťa' },
    { lang: 'Hungarian', text: 'Szeretlek' },
    { lang: 'Romanian', text: 'Te iubesc' },
    { lang: 'Bulgarian', text: 'Обичам те' },
    { lang: 'Greek', text: "Σ' αγαπώ" },
    { lang: 'Turkish', text: 'Seni seviyorum' },
    { lang: 'Arabic', text: 'أحبك' },
    { lang: 'Persian', text: 'دوستت دارم' },
    { lang: 'Hebrew', text: 'אני אוהב אותך' },
    { lang: 'Japanese', text: '愛してる' },
    { lang: 'Korean', text: '사랑해' },
    { lang: 'Mandarin', text: '我爱你' },
    { lang: 'Cantonese', text: '我愛你' },
    { lang: 'Thai', text: 'ฉันรักคุณ' },
    { lang: 'Vietnamese', text: 'Anh yêu em' },
    { lang: 'Indonesian', text: 'Aku cinta kamu' },
    { lang: 'Malay', text: 'Saya cinta padamu' },
    { lang: 'Filipino', text: 'Mahal kita' },
    { lang: 'Burmese', text: 'ချစ်တယ်' },
    { lang: 'Khmer', text: 'ខ្ញុំស្រលាញ់អ្នក' },
    { lang: 'Lao', text: 'ຂ້ອຍຮັກເຈົ້າ' },
    { lang: 'Sinhala', text: 'මම ඔයාට ආදරෙයි' },
    { lang: 'Mongolian', text: 'Би чамд хайртай' },
    { lang: 'Tibetan', text: 'ང་ཁྱེད་རང་ལ་དགའ་པོ་ཡོད' },
    { lang: 'Kazakh', text: 'Мен сені сүйемін' },
    { lang: 'Uzbek', text: 'Men seni sevaman' },
    { lang: 'Azerbaijani', text: 'Mən səni sevirəm' },
    { lang: 'Georgian', text: 'მიყვარხარ' },
    { lang: 'Armenian', text: 'Ես քեզ սիրում եմ' },
    { lang: 'Swedish', text: 'Jag älskar dig' },
    { lang: 'Norwegian', text: 'Jeg elsker deg' },
    { lang: 'Danish', text: 'Jeg elsker dig' },
    { lang: 'Finnish', text: 'Minä rakastan sinua' },
    { lang: 'Icelandic', text: 'Ég elska þig' },
    { lang: 'Estonian', text: 'Ma armastan sind' },
    { lang: 'Latvian', text: 'Es tevi mīlu' },
    { lang: 'Lithuanian', text: 'Aš tave myliu' },
    { lang: 'Irish', text: 'Gráim thú' },
    { lang: 'Scottish Gaelic', text: 'Tha gaol agam ort' },
    { lang: 'Welsh', text: "Rwy'n dy garu di" },
    { lang: 'Catalan', text: "T'estimo" },
    { lang: 'Basque', text: 'Maite zaitut' },
    { lang: 'Galician', text: 'Quérote' },
    { lang: 'Croatian', text: 'Volim te' },
    { lang: 'Serbian', text: 'Волим те' },
    { lang: 'Slovenian', text: 'Ljubim te' },
    { lang: 'Albanian', text: 'Të dua' },
    { lang: 'Macedonian', text: 'Те сакам' },
    { lang: 'Belarusian', text: 'Я цябе кахаю' },
    { lang: 'Maltese', text: 'Inħobbok' },
    { lang: 'Luxembourgish', text: 'Ech hunn dech gär' },
    { lang: 'Esperanto', text: 'Mi amas vin' },
    { lang: 'Latin', text: 'Te amo' },
    { lang: 'Swahili', text: 'Nakupenda' },
    { lang: 'Zulu', text: 'Ngiyakuthanda' },
    { lang: 'Xhosa', text: 'Ndiyakuthanda' },
    { lang: 'Afrikaans', text: 'Ek het jou lief' },
    { lang: 'Amharic', text: 'እወድሻለሁ' },
    { lang: 'Yoruba', text: 'Mo nifẹ rẹ' },
    { lang: 'Igbo', text: "A hụrụ m gị n'anya" },
    { lang: 'Hausa', text: 'Ina son ka' },
    { lang: 'Somali', text: 'Waan ku jeclahay' },
    { lang: 'Malagasy', text: 'Tiako ianao' },
    { lang: 'Shona', text: 'Ndinokuda' },
    { lang: 'Chichewa', text: 'Ndimakukonda' },
    { lang: 'Kinyarwanda', text: 'Ndagukunda' },
    { lang: 'Hawaiian', text: 'Aloha au iā ʻoe' },
    { lang: 'Maori', text: 'Aroha ahau ki a koe' },
    { lang: 'Samoan', text: 'Ou te alofa ia te oe' },
    { lang: 'Tahitian', text: 'Ua here vau ia oe' },
    { lang: 'Fijian', text: 'Au domoni iko' },
    { lang: 'Quechua', text: 'Kuyayki' },
    { lang: 'Guarani', text: 'Rohayhu' },
    { lang: 'Nahuatl', text: 'Nimitztlazohtla' },
    { lang: 'Cherokee', text: 'ᎬᎨᏳᎢ' },
    { lang: 'Navajo', text: 'Ayóóʼííníshní' },
    { lang: 'Pashto', text: 'زه تا سره مینه لرم' },
    { lang: 'Kurdish', text: 'Ez ji te hez dikim' },
    { lang: 'Tajik', text: 'Ман туро дӯст медорам' },
    { lang: 'Kyrgyz', text: 'Мен сени сүйөм' },
    { lang: 'Turkmen', text: 'Men seni söýýärin' },
    { lang: 'Bosnian', text: 'Volim te' },
    { lang: 'Corsican', text: 'Ti tengu caru' },
    { lang: 'Occitan', text: "T'aimi" },
    { lang: 'Frisian', text: 'Ik hâld fan dy' },
    { lang: 'Sundanese', text: 'Abdi bogoh ka anjeun' }
  ];

  // ---------- Part 1: Chapter 5 Saptapadi 7 Sacred Vows Pill ----------
  const VOW_BLESSINGS = [
    { lang: 'Vow I · Union', text: 'ब्योळी जगरुती अर ब्योळा अनुराग — एक जीवन, एक संगम' },
    { lang: 'Vow II · Strength', text: 'हर सुख-दुख में संग चलेंगे, बने रहेंगे एक-दूजे का संबल' },
    { lang: 'Vow III · Grace', text: 'पधारो म्हारे आंगन — प्रेम, समृद्धि और मुस्कान के साथ' },
    { lang: 'Vow IV · Family', text: 'दो परिवारों का स्नेह, आशीर्वाद और अटूट अपनापन' },
    { lang: 'Vow V · Harmony', text: 'सप्तपदी — सात फेरों और सात वचनों का पावन बंधन' },
    { lang: 'Vow VI · Joy', text: 'हंसी, संगीत और जीवन भर की मीठी यादों का वादा' },
    { lang: 'Vow VII · Forever', text: 'जन्म-जन्म का साथ — सदा के लिए एक दूजे के' }
  ];

  const vowPill = document.getElementById('rose-vow-pill');
  const vowLangEl = document.getElementById('rose-vow-lang');
  const vowTextEl = document.getElementById('rose-vow-text');
  const vowDotsWrap = document.getElementById('rose-vow-dots');
  const vowDots = vowDotsWrap ? Array.from(vowDotsWrap.querySelectorAll('span')) : [];

  if (vowPill) {
    let vowIndex = 0;
    const setVow = (idx) => {
      vowIndex = (idx + VOW_BLESSINGS.length) % VOW_BLESSINGS.length;
      const item = VOW_BLESSINGS[vowIndex];
      if (vowLangEl) vowLangEl.textContent = item.lang;
      if (vowTextEl) vowTextEl.textContent = item.text;
      vowDots.forEach((dot, i) => dot.classList.toggle('is-active', i === vowIndex));
    };
    setVow(0);
    let vowTimer = window.setInterval(() => setVow(vowIndex + 1), 4200);
    vowPill.addEventListener('click', () => {
      window.clearInterval(vowTimer);
      setVow(vowIndex + 1);
      vowTimer = window.setInterval(() => setVow(vowIndex + 1), 4800);
    });
  }

  // ---------- Part 2: Top-Down Concentric Ruffled 120-Language Love Rose ----------
  const gateOverlay = document.getElementById('invitation-gate');
  const container = document.getElementById('gate-rose-wrap');
  const canvas = document.getElementById('gate-rose-canvas');

  if (!container || !canvas) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // High-contrast glowing pink "I love you" typography ribbons on pure black velvet
  function createLoveRibbonTexture() {
    const w = 2048;
    const h = 1024;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#030002';
    ctx.fillRect(0, 0, w, h);

    ctx.font = '600 14px "Noto Serif Devanagari", "Segoe UI", Georgia, sans-serif';
    ctx.textBaseline = 'middle';

    const rowHeight = 18;
    const totalRows = Math.floor(h / rowHeight);
    let phrasePtr = 0;

    for (let r = 0; r < totalRows; r++) {
      const y = r * rowHeight + 9;
      // v = 1 is top edge (r = 0), v = 0 is bottom shadow base (r = totalRows)
      const vNorm = 1 - r / totalRows;
      if (vNorm > 0.84) {
        ctx.fillStyle = '#ffd2e7';
      } else if (vNorm > 0.56) {
        ctx.fillStyle = '#ff7db8';
      } else if (vNorm > 0.28) {
        ctx.fillStyle = '#d13677';
      } else {
        ctx.fillStyle = '#73133e';
      }

      let x = -((r * 53) % 140);
      while (x < w + 140) {
        const item = LOVE_120[phrasePtr % LOVE_120.length];
        phrasePtr++;
        const chunk = item.text + '  ·  ';
        ctx.fillText(chunk, x, y);
        x += ctx.measureText(chunk).width;
      }
    }

    return c;
  }

  // Seamless 360-degree concentric ruffled rose whorl geometry (no rectangular edges)
  function createConcentricWhorlGeometry(THREE, index, total, repeatU) {
    const t = index / (total - 1); // 0 (center star) -> 1 (outermost ruffled petals)
    const radialSegs = 200;
    const heightSegs = 22;

    const lobes = Math.round(5 + index * 0.55);
    const phase = index * 1.18;

    const rInnerBase = 0.055 + Math.pow(t, 1.15) * 1.35;
    const rFlareSpan = 0.24 + Math.pow(t, 0.92) * 1.55;
    const yBase = -0.32 + t * 0.04;
    const yHeight = 0.82 - t * 0.34;

    const lobeRadialAmp = 0.075 + t * 0.26;
    const crinkleAmp = 0.015 + Math.pow(t, 1.1) * 0.115;
    const lobeLiftAmp = 0.06 + t * 0.16;

    const positions = [];
    const uvs = [];
    const indices = [];

    for (let iy = 0; iy <= heightSegs; iy++) {
      const v = iy / heightSegs; // 0 (bottom inside) -> 1 (top ruffled crest)
      for (let ix = 0; ix <= radialSegs; ix++) {
        const u = ix / radialSegs;
        const theta = u * Math.PI * 2;

        const lobeWave = Math.sin(theta * lobes + phase);
        const crinkle1 = Math.sin(theta * (lobes * 3) + phase * 1.7);
        const crinkle2 = Math.cos(theta * (lobes * 5) - phase * 0.9);
        const crinkle = crinkle1 * 0.65 + crinkle2 * 0.35;

        // Smooth cupped outward expansion + scalloped petal lobes + fine crinkle waves
        const cupCurve = Math.pow(v, 0.72);
        const radius =
          rInnerBase +
          cupCurve * rFlareSpan +
          Math.pow(v, 1.35) * lobeRadialAmp * lobeWave +
          Math.pow(v, 1.85) * crinkleAmp * crinkle;

        const y =
          yBase +
          Math.pow(v, 0.82) * yHeight +
          Math.pow(v, 1.45) * lobeLiftAmp * lobeWave +
          Math.pow(v, 2.2) * (crinkleAmp * 0.55) * crinkle;

        const x = Math.cos(theta) * radius;
        const z = Math.sin(theta) * radius;

        positions.push(x, y, z);
        uvs.push(u * repeatU, v);
      }
    }

    const rowVerts = radialSegs + 1;
    for (let iy = 0; iy < heightSegs; iy++) {
      for (let ix = 0; ix < radialSegs; ix++) {
        const a = iy * rowVerts + ix;
        const b = a + 1;
        const c = (iy + 1) * rowVerts + ix;
        const d = c + 1;
        indices.push(a, c, b);
        indices.push(b, c, d);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  let openTarget = 0;
  let openCurrent = 0;

  function triggerCardReveal() {
    if (typeof window.openWeddingInvitation === 'function') {
      window.openWeddingInvitation(true);
    }
  }

  window.WeddingRoseGate = {
    bloomOpen: function () {
      openTarget = 1;
    },
    reset: function () {
      openTarget = 0;
      openCurrent = 0;
    }
  };

  function initThreeJS() {
    const THREE = window.THREE;
    if (!THREE) return false;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch (_) {
      return false;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      46,
      (container.clientWidth || window.innerWidth) / (container.clientHeight || window.innerHeight),
      0.1,
      100
    );
    // Steep top-down angle looking straight into the emerald center stigma & concentric ripples
    const baseCamPos = new THREE.Vector3(0, 4.45, 1.38);
    camera.position.copy(baseCamPos);
    camera.lookAt(0, 0.05, 0);

    function resize() {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener('resize', resize);

    // Rich top-rim studio lighting matching the reference image
    scene.add(new THREE.AmbientLight(0xffb5d8, 0.34));

    const topLight = new THREE.DirectionalLight(0xffd2e7, 1.35);
    topLight.position.set(1.8, 6.0, 2.2);
    scene.add(topLight);

    const rimLight = new THREE.PointLight(0xff4c98, 2.4, 18);
    rimLight.position.set(-2.2, 3.2, -2.5);
    scene.add(rimLight);

    const roseGroup = new THREE.Group();
    scene.add(roseGroup);

    const baseTexture = new THREE.CanvasTexture(createLoveRibbonTexture());
    baseTexture.wrapS = THREE.RepeatWrapping;
    baseTexture.wrapT = THREE.ClampToEdgeWrapping;
    baseTexture.anisotropy = 4;

    // Tiny emerald-green center bud/stigma (exact center detail from reference image)
    const greenBud = new THREE.Mesh(
      new THREE.SphereGeometry(0.068, 18, 18),
      new THREE.MeshStandardMaterial({
        color: 0x29b86c,
        emissive: new THREE.Color(0x0f6336),
        emissiveIntensity: 0.48,
        roughness: 0.42
      })
    );
    greenBud.position.set(0, -0.05, 0);
    roseGroup.add(greenBud);

    // 16 Seamless Concentric Ruffled Whorls
    const totalWhorls = 16;
    const whorls = [];

    for (let w = 0; w < totalWhorls; w++) {
      const t = w / (totalWhorls - 1);
      const repeatU = Math.round(2 + t * 7); // Integer wrap around 2π = zero seam
      const geo = createConcentricWhorlGeometry(THREE, w, totalWhorls, repeatU);

      // Deep shadowed inner core transitioning to bright glowing outer petal crests
      const mat = new THREE.MeshStandardMaterial({
        map: baseTexture,
        emissiveMap: baseTexture,
        emissive: new THREE.Color(0xff529b),
        emissiveIntensity: 0.36 + t * 0.56,
        roughness: 0.72,
        metalness: 0.08,
        side: THREE.DoubleSide
      });

      const mesh = new THREE.Mesh(geo, mat);
      roseGroup.add(mesh);
      whorls.push({ mesh, t });
    }

    // Subtle faint magenta star dust in the outer black space
    const dustCount = 90;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 8.5;
      dustPos[i * 3 + 1] = Math.random() * 2.5 - 0.5;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 8.5;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xff9ec7,
      size: 0.032,
      transparent: true,
      opacity: 0.45
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    // Interactive Drag-to-Orbit + Click Petals to Bloom & Reveal Card
    let isDragging = false;
    let movedDist = 0;
    let prevX = 0;
    let prevY = 0;
    let velY = 0.0022;
    let camTilt = 0;

    canvas.addEventListener('pointerdown', (e) => {
      isDragging = true;
      movedDist = 0;
      prevX = e.clientX;
      prevY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      movedDist += Math.hypot(dx, dy);
      prevX = e.clientX;
      prevY = e.clientY;
      velY = dx * 0.0065;
      roseGroup.rotation.y += velY;
      camTilt = Math.max(-0.9, Math.min(1.8, camTilt + dy * 0.008));
    });

    const onPointerEnd = () => {
      if (isDragging && movedDist < 9 && openTarget === 0) {
        triggerCardReveal();
      }
      isDragging = false;
    };
    canvas.addEventListener('pointerup', onPointerEnd);
    canvas.addEventListener('pointercancel', onPointerEnd);

    let clockT = 0;

    function animate() {
      window.requestAnimationFrame(animate);
      const gateActive = !gateOverlay || !gateOverlay.classList.contains('fading-out');
      if (!gateActive) return;

      clockT += 0.016;
      openCurrent += (openTarget - openCurrent) * 0.075;

      if (!isDragging) {
        velY += (0.002 - velY) * 0.04;
        if (!reduceMotion) {
          roseGroup.rotation.y += velY + openCurrent * 0.012;
        }
      }

      // Gentle radial breathing + dramatic petal-opening flare when clicked
      for (let i = 0; i < whorls.length; i++) {
        const w = whorls[i];
        const breath = reduceMotion ? 0 : Math.sin(clockT * 1.35 - w.t * 3.4) * 0.02;
        const flareXZ = 1 + breath + openCurrent * (0.48 + w.t * 0.95);
        const flareY = 1 - openCurrent * 0.42;
        w.mesh.scale.set(flareXZ, flareY, flareXZ);
      }

      camera.position.set(
        0,
        baseCamPos.y - camTilt * 0.45 - openCurrent * 1.25,
        baseCamPos.z + camTilt * 0.85 - openCurrent * 0.35
      );
      camera.lookAt(0, 0.04, 0);

      if (!reduceMotion) dust.rotation.y = clockT * 0.03;

      renderer.render(scene, camera);
    }
    animate();
    return true;
  }

  // Fallback Canvas2D Top-Down Woven Rose (zero WebGL dependency)
  function initCanvasFallback() {
    const ctx = canvas.getContext('2d');
    let rotY = 0;
    let movedDist = 0;
    let isDragging = false;
    let prevX = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    canvas.addEventListener('pointerdown', (e) => {
      isDragging = true;
      movedDist = 0;
      prevX = e.clientX;
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      movedDist += Math.abs(dx);
      rotY += dx * 0.01;
      prevX = e.clientX;
    });
    canvas.addEventListener('pointerup', () => {
      if (isDragging && movedDist < 9 && openTarget === 0) triggerCardReveal();
      isDragging = false;
    });

    function draw() {
      const gateOpen = !gateOverlay || !gateOverlay.classList.contains('fading-out');
      if (gateOpen) {
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        ctx.clearRect(0, 0, w, h);

        openCurrent += (openTarget - openCurrent) * 0.08;
        if (!isDragging && !reduceMotion) rotY += 0.004;

        const cx = w * 0.5;
        const cy = h * 0.5;
        const maxR = Math.min(w, h) * 0.48;

        for (let ring = 14; ring >= 1; ring--) {
          const t = ring / 14;
          const rBase = t * maxR * (1 + openCurrent * 0.8);
          const lobes = 5 + Math.floor(ring * 0.5);

          ctx.beginPath();
          for (let a = 0; a <= 180; a++) {
            const theta = (a / 180) * Math.PI * 2;
            const rr = rBase + Math.sin(theta * lobes + rotY + ring) * (6 + t * 18) + Math.sin(theta * lobes * 3) * (3 + t * 6);
            const px = cx + Math.cos(theta) * rr;
            const py = cy + Math.sin(theta) * rr;
            if (a === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fillStyle = '#050003';
          ctx.fill();
          ctx.strokeStyle = t > 0.55 ? '#ff8cc2' : '#c92e70';
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }

        ctx.fillStyle = '#29b86c';
        ctx.beginPath();
        ctx.arc(cx, cy, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      window.requestAnimationFrame(draw);
    }
    draw();
  }

  window.addEventListener('load', () => {
    if (!initThreeJS()) {
      initCanvasFallback();
    }
  });
})();
