/**
 * SaptapadiVows & 3D 120-Language Spiral Rose —
 * 1) Chapter 5 interactive 7 Sacred Vows cycler + embedded 3D Love Rose medallion (mobile & desktop)
 * 2) Background 3D Spiral Love Roses flanking the wedding card on desktop and framing mobile
 */
(function () {
  'use strict';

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
  const havanStage = document.getElementById('havan-fire-stage');
  const pheraEmbersWrap = document.getElementById('havan-seven-embers');
  const pheraEmbers = pheraEmbersWrap ? Array.from(pheraEmbersWrap.querySelectorAll('.phera-ember')) : [];

  if (vowPill) {
    let vowIndex = 0;
    const setVow = (idx) => {
      vowIndex = (idx + VOW_BLESSINGS.length) % VOW_BLESSINGS.length;
      const item = VOW_BLESSINGS[vowIndex];
      if (vowLangEl) vowLangEl.textContent = item.lang;
      if (vowTextEl) vowTextEl.textContent = item.text;
      vowDots.forEach((dot, i) => dot.classList.toggle('is-active', i === vowIndex));
      pheraEmbers.forEach((ember, i) => ember.classList.toggle('is-active', i === vowIndex));
    };

    setVow(0);
    let vowTimer = window.setInterval(() => setVow(vowIndex + 1), 4200);

    const advanceVow = () => {
      window.clearInterval(vowTimer);
      setVow(vowIndex + 1);
      vowTimer = window.setInterval(() => setVow(vowIndex + 1), 4800);
    };

    vowPill.addEventListener('click', advanceVow);
    if (havanStage) havanStage.addEventListener('click', advanceVow);
  }

  // ---------- Part 2: 120 Languages "I love you" Sculpted Spiral 3D Rose ----------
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

  const gateOverlay = document.getElementById('invitation-gate');
  const bgContainer = document.getElementById('bg-love-rose-wrap');
  const bgCanvas = document.getElementById('bg-love-rose-canvas');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function createLoveRibbonTexture() {
    const w = 1024;
    const h = 1024;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');

    const bgGrad = ctx.createLinearGradient(0, h, 0, 0);
    bgGrad.addColorStop(0, '#4f0820');
    bgGrad.addColorStop(0.35, '#8e133e');
    bgGrad.addColorStop(0.75, '#c72a5e');
    bgGrad.addColorStop(1, '#f4729e');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    ctx.font = '600 15px "Noto Serif Devanagari", "Segoe UI", Georgia, sans-serif';
    ctx.textBaseline = 'middle';

    const rowHeight = 20;
    const totalRows = Math.floor(h / rowHeight);
    let phrasePtr = 0;

    for (let r = 0; r < totalRows; r++) {
      const y = r * rowHeight + 10;
      const vNorm = 1 - r / totalRows;
      if (vNorm > 0.85) {
        ctx.fillStyle = '#fff9fc';
      } else if (vNorm > 0.56) {
        ctx.fillStyle = '#ffe2ef';
      } else if (vNorm > 0.25) {
        ctx.fillStyle = '#ffc2dc';
      } else {
        ctx.fillStyle = '#f598be';
      }

      let x = -((r * 47) % 130);
      while (x < w + 130) {
        const item = LOVE_120[phrasePtr % LOVE_120.length];
        phrasePtr++;
        const chunk = item.text + ' · ';
        ctx.fillText(chunk, x, y);
        x += ctx.measureText(chunk).width;
      }
    }

    return c;
  }

  /**
   * Sculpted individual cupped rose petal geometry (narrow base -> broad rounded lip with outward curl)
   */
  function createRosePetalGeometry(THREE, t) {
    const segU = 16;
    const segV = 18;
    const widthMax = 0.34 + t * 0.62;
    const length = 0.58 + t * 0.78;
    const cupDepth = 0.12 + t * 0.18;
    const lipCurl = 0.08 + Math.pow(t, 1.2) * 0.26;

    const positions = [];
    const uvs = [];
    const indices = [];

    for (let iv = 0; iv <= segV; iv++) {
      const v = iv / segV; // 0 = attached petal base, 1 = curved outer tip
      // Teardrop / heart rose-petal silhouette width profile
      const silhouette = Math.sin(Math.pow(v, 0.72) * Math.PI * 0.94);
      const halfW = widthMax * 0.5 * (0.14 + 0.86 * silhouette);

      for (let iu = 0; iu <= segU; iu++) {
        const u = iu / segU; // 0..1 across width
        const uCentered = (u - 0.5) * 2; // -1..1

        const x = uCentered * halfW;
        // Center cleft dip on upper rim gives genuine rose petal heart shape
        const notch = Math.pow(v, 3.2) * Math.exp(-uCentered * uCentered * 14) * 0.045;
        const y = v * length - notch;

        // Lateral cupping inward around the bud + outward curl at the petal's upper rim
        const lateralCup = (1 - uCentered * uCentered) * cupDepth * Math.sin(v * Math.PI * 0.88);
        const longitudinalArch = Math.sin(v * Math.PI * 0.72) * (0.08 + t * 0.12);
        const topCurl = Math.pow(Math.max(0, v - 0.52) / 0.48, 2) * lipCurl;
        const z = lateralCup + longitudinalArch + topCurl;

        positions.push(x, y, z);
        uvs.push(u, v);
      }
    }

    const row = segU + 1;
    for (let iv = 0; iv < segV; iv++) {
      for (let iu = 0; iu < segU; iu++) {
        const a = iv * row + iu;
        const b = a + 1;
        const c = (iv + 1) * row + iu;
        const d = c + 1;
        indices.push(a, b, c);
        indices.push(b, d, c);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  /**
   * Builds one complete 46-petal Fibonacci spiral 3D rose mesh group.
   */
  function buildSpiralLoveRose(THREE, texture) {
    const group = new THREE.Group();
    const petalCount = 46;
    const goldenAngle = 2.39996323;

    // Tiny emerald inner bud core
    const bud = new THREE.Mesh(
      new THREE.SphereGeometry(0.085, 16, 16),
      new THREE.MeshStandardMaterial({
        color: 0x2ec474,
        emissive: new THREE.Color(0x0d5c31),
        emissiveIntensity: 0.55,
        roughness: 0.4
      })
    );
    bud.position.set(0, 0.24, 0);
    group.add(bud);

    const petals = [];
    for (let i = 0; i < petalCount; i++) {
      const t = i / (petalCount - 1);
      const geo = createRosePetalGeometry(THREE, t);

      const mat = new THREE.MeshStandardMaterial({
        map: texture,
        emissiveMap: texture,
        emissive: new THREE.Color(0xc4285a),
        emissiveIntensity: 0.2 + t * 0.26,
        roughness: 0.55,
        metalness: 0.05,
        side: THREE.DoubleSide
      });

      const petalMesh = new THREE.Mesh(geo, mat);
      const angle = i * goldenAngle;
      const baseRadius = 0.045 + Math.pow(t, 1.05) * 0.62;
      const baseTilt = 0.24 + Math.pow(t, 0.85) * 0.98;

      const holder = new THREE.Group();
      holder.rotation.y = angle;

      petalMesh.position.set(0, -0.08 + (1 - t) * 0.14, baseRadius);
      petalMesh.rotation.x = baseTilt;

      holder.add(petalMesh);
      group.add(holder);
      petals.push({ mesh: petalMesh, baseTilt, t });
    }

    return { group, petals };
  }

  let sharedTexture = null;
  function getSharedLoveTexture(THREE) {
    if (!sharedTexture) {
      sharedTexture = new THREE.CanvasTexture(createLoveRibbonTexture());
      sharedTexture.wrapS = THREE.RepeatWrapping;
      sharedTexture.wrapT = THREE.ClampToEdgeWrapping;
      sharedTexture.anisotropy = 4;
    }
    return sharedTexture;
  }

  let scrollTargetRot = 0;
  let scrollSmoothRot = 0;
  window.addEventListener(
    'scroll',
    () => {
      scrollTargetRot = window.scrollY * 0.0008;
    },
    { passive: true }
  );

  // ---------- Scene A: Full-Viewport Background Flanking Roses (Desktop + Mobile) ----------
  function initBgThreeJS() {
    if (!bgContainer || !bgCanvas || !window.THREE) return false;
    const THREE = window.THREE;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: bgCanvas, alpha: true, antialias: true });
    } catch (_) {
      return false;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 3.6, 3.9);
    camera.lookAt(0, 0.18, 0);

    scene.add(new THREE.AmbientLight(0xffe6ef, 0.72));
    const keyLight = new THREE.DirectionalLight(0xfff5e8, 1.35);
    keyLight.position.set(2, 6, 4);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0xff7aa8, 1.5, 20);
    rimLight.position.set(0, 3.5, -3);
    scene.add(rimLight);

    const tex = getSharedLoveTexture(THREE);
    const leftRose = buildSpiralLoveRose(THREE, tex);
    const rightRose = buildSpiralLoveRose(THREE, tex);
    const mobileRose = buildSpiralLoveRose(THREE, tex);

    scene.add(leftRose.group);
    scene.add(rightRose.group);
    scene.add(mobileRose.group);

    // Subtle floating stardust
    const dustCount = 95;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 10;
      dustPos[i * 3 + 1] = Math.random() * 3 - 0.6;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dust = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({ color: 0xc89236, size: 0.036, transparent: true, opacity: 0.35 })
    );
    scene.add(dust);

    let isDesktopLayout = window.innerWidth >= 960;

    function layoutBgRoses() {
      const w = bgContainer.clientWidth || window.innerWidth;
      const h = bgContainer.clientHeight || window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      isDesktopLayout = w >= 960;
      if (isDesktopLayout) {
        // Compute exact center of each visible side margin outside the 650px wedding card
        const dist = camera.position.length();
        const halfHeightWorld = Math.tan((camera.fov * Math.PI) / 360) * dist;
        const halfWidthWorld = halfHeightWorld * camera.aspect;
        const cardHalfPx = 325;
        const wingWidthPx = Math.max(80, w * 0.5 - cardHalfPx);
        const wingCenterPx = cardHalfPx + wingWidthPx * 0.5;
        const xOffset = (wingCenterPx / (w * 0.5)) * halfWidthWorld;

        const wingHalfWorld = (wingWidthPx / w) * halfWidthWorld;
        const roseScale = Math.max(0.38, Math.min(0.86, (wingHalfWorld * 0.95) / 1.92));

        leftRose.group.visible = true;
        rightRose.group.visible = true;
        mobileRose.group.visible = false;

        leftRose.group.position.set(-xOffset, 0.08, 0.15);
        leftRose.group.scale.setScalar(roseScale);
        leftRose.group.rotation.z = -0.18;
        leftRose.group.rotation.x = 0.22;

        rightRose.group.position.set(xOffset, 0.08, 0.15);
        rightRose.group.scale.setScalar(roseScale);
        rightRose.group.rotation.z = 0.18;
        rightRose.group.rotation.x = 0.22;
      } else {
        leftRose.group.visible = false;
        rightRose.group.visible = false;
        mobileRose.group.visible = true;
        mobileRose.group.position.set(0, 0.1, 0);
        mobileRose.group.scale.setScalar(0.95);
        mobileRose.group.rotation.x = 0.26;
      }
    }

    layoutBgRoses();
    window.addEventListener('resize', layoutBgRoses);

    let clockT = 0;
    let baseSpin = 0;
    let renderedStatic = false;

    function animateBg() {
      window.requestAnimationFrame(animateBg);
      const cardVisible =
        !gateOverlay ||
        gateOverlay.classList.contains('opening') ||
        gateOverlay.classList.contains('fading-out');
      if (!cardVisible) return;
      if (reduceMotion && renderedStatic) return;

      clockT += 0.016;
      if (!reduceMotion) baseSpin += 0.0022;
      scrollSmoothRot += (scrollTargetRot - scrollSmoothRot) * 0.08;

      if (isDesktopLayout) {
        leftRose.group.rotation.y = baseSpin + scrollSmoothRot;
        rightRose.group.rotation.y = -baseSpin - scrollSmoothRot + 1.2;
      } else {
        mobileRose.group.rotation.y = baseSpin + scrollSmoothRot;
      }

      if (!reduceMotion) dust.rotation.y = clockT * 0.025;
      renderer.render(scene, camera);
      renderedStatic = true;
    }
    animateBg();
    return true;
  }

  // ---------- 2D Canvas Rose Fallback ----------
  function drawPetalRose2D(ctx, cx, cy, maxR, rot) {
    const count = 34;
    const goldenAngle = 2.39996;
    for (let i = count - 1; i >= 0; i--) {
      const t = i / (count - 1);
      const angle = i * goldenAngle + rot;
      const dist = maxR * (0.08 + t * 0.56);
      const pw = maxR * (0.18 + t * 0.24);
      const ph = maxR * (0.22 + t * 0.28);

      ctx.save();
      ctx.translate(cx + Math.cos(angle) * dist, cy + Math.sin(angle) * dist);
      ctx.rotate(angle + Math.PI / 2);

      const grad = ctx.createLinearGradient(0, ph * 0.4, 0, -ph * 0.6);
      grad.addColorStop(0, '#6a0e2e');
      grad.addColorStop(0.65, '#c7285c');
      grad.addColorStop(1, '#ff9dbb');

      ctx.beginPath();
      ctx.moveTo(0, ph * 0.35);
      ctx.bezierCurveTo(-pw, ph * 0.1, -pw * 0.9, -ph * 0.55, 0, -ph * 0.65);
      ctx.bezierCurveTo(pw * 0.9, -ph * 0.55, pw, ph * 0.1, 0, ph * 0.35);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 240, 246, 0.72)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }

    ctx.fillStyle = '#29b86c';
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(4, maxR * 0.055), 0, Math.PI * 2);
    ctx.fill();
  }

  function initFallbackCanvas(targetContainer, targetCanvas, dualSide) {
    if (!targetContainer || !targetCanvas) return;
    const ctx = targetCanvas.getContext('2d');
    let rot = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = targetContainer.clientWidth || window.innerWidth;
      const h = targetContainer.clientHeight || window.innerHeight;
      targetCanvas.width = w * dpr;
      targetCanvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    function draw() {
      const cardVisible =
        !gateOverlay ||
        gateOverlay.classList.contains('opening') ||
        gateOverlay.classList.contains('fading-out');
      if (cardVisible) {
        const w = targetContainer.clientWidth || window.innerWidth;
        const h = targetContainer.clientHeight || window.innerHeight;
        ctx.clearRect(0, 0, w, h);
        if (!reduceMotion) rot += 0.004;

        if (dualSide && w >= 960) {
          const wingCenter = Math.max(90, (w - 650) * 0.25);
          const r = Math.min(wingCenter * 0.92, h * 0.28);
          drawPetalRose2D(ctx, wingCenter, h * 0.5, r, rot);
          drawPetalRose2D(ctx, w - wingCenter, h * 0.5, r, -rot);
        } else {
          drawPetalRose2D(ctx, w * 0.5, h * 0.5, Math.min(w, h) * 0.44, rot);
        }
      }
      window.requestAnimationFrame(draw);
    }
    draw();
  }

  window.addEventListener('load', () => {
    if (!initBgThreeJS()) {
      initFallbackCanvas(bgContainer, bgCanvas, true);
    }
  });
})();
