(function() {
  function getLanguage() {
    return localStorage.getItem('radha_lang') || 'en';
  }

  function setLanguage(lang) {
    localStorage.setItem('radha_lang', lang);
    
    // Toggle body class
    if (lang === 'hi') {
      document.body.classList.remove('lang-en');
      document.body.classList.add('lang-hi');
    } else {
      document.body.classList.remove('lang-hi');
      document.body.classList.add('lang-en');
    }

    // Show/hide elements based on lang
    var enElements = document.querySelectorAll('[data-lang="en"]');
    var hiElements = document.querySelectorAll('[data-lang="hi"]');

    enElements.forEach(function(el) {
      if (lang === 'en') {
        el.style.display = el.tagName === 'SPAN' ? 'inline' : 'block';
      } else {
        el.style.display = 'none';
      }
    });

    hiElements.forEach(function(el) {
      if (lang === 'hi') {
        el.style.display = el.tagName === 'SPAN' ? 'inline' : 'block';
      } else {
        el.style.display = 'none';
      }
    });

    updateButtons(lang);
  }

  function updateButtons(lang) {
    var btns = document.querySelectorAll('.lang-switch-btn');
    btns.forEach(function(btn) {
      if (btn.classList.contains('hi')) {
        btn.style.display = lang === 'en' ? 'inline-block' : 'none';
      }
      if (btn.classList.contains('en')) {
        btn.style.display = lang === 'hi' ? 'inline-block' : 'none';
      }
    });
  }

  window.toggleLanguage = function() {
    var current = getLanguage();
    var next = current === 'hi' ? 'en' : 'hi';
    setLanguage(next);
  };

  document.addEventListener('DOMContentLoaded', function() {
    setLanguage(getLanguage());
  });
})();