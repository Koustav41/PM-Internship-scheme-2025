
  const langEN = document.getElementById('lang-en');
  const langHI = document.getElementById('lang-hi');
  const introHeading = document.getElementById('intro-heading');
  const introDesc = document.getElementById('intro-desc');
  const startBtn = document.getElementById('startBtn');

  const translations = {
    en: {
      introHeading: "Find Your Perfect Internship Match",
      introDesc: "Get personalized internship recommendations based on your education, skills, and preferences. Simple, fast, and designed for everyone.",
      startBtn: "Start Finding Internships",
    },
    hi: {
      introHeading: "अपना परफेक्ट इंटर्नशिप मैच खोजें",
      introDesc: "अपनी शिक्षा, कौशल और प्राथमिकताओं के आधार पर व्यक्तिगत इंटर्नशिप सिफारिशें प्राप्त करें। सरल, तेज़, और सभी के लिए डिज़ाइन किया गया।",
      startBtn: "इंटर्नशिप खोजना शुरू करें",
    }
  };

  function switchLanguage(lang) {
    if (lang === 'hi') {
      introHeading.textContent = translations.hi.introHeading;
      introDesc.textContent = translations.hi.introDesc;
      startBtn.textContent = translations.hi.startBtn;
      langHI.classList.add('active');
      langEN.classList.remove('active');
    } else {
      introHeading.textContent = translations.en.introHeading;
      introDesc.textContent = translations.en.introDesc;
      startBtn.textContent = translations.en.startBtn;
      langEN.classList.add('active');
      langHI.classList.remove('active');
    }
  }

  langEN.addEventListener('click', () => switchLanguage('en'));
  langHI.addEventListener('click', () => switchLanguage('hi'));
    
    switchLanguage('en');


