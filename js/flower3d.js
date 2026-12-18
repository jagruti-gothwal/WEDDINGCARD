/**
 * SaptapadiVows — Interactive 7 Sacred Vows cycler for Chapter 5.
 */
(function () {
  'use strict';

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

  if (!vowPill) return;

    let vowIndex = 0;
    function setVow(idx) {
      vowIndex = (idx + VOW_BLESSINGS.length) % VOW_BLESSINGS.length;
      const item = VOW_BLESSINGS[vowIndex];
      if (vowLangEl) vowLangEl.textContent = item.lang;
      if (vowTextEl) vowTextEl.textContent = item.text;
      vowDots.forEach((dot, i) => dot.classList.toggle('is-active', i === vowIndex));
    }

      setVow(0);
      let vowTimer = window.setInterval(() => setVow(vowIndex + 1), 4200);

      vowPill.addEventListener('click', () => {
        window.clearInterval(vowTimer);
        setVow(vowIndex + 1);
        vowTimer = window.setInterval(() => setVow(vowIndex + 1), 4800);
      });
    })();
