
(() => {
  const body = document.body;
  const langToggle = document.getElementById('langToggle');
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  let language = 'en';

  const setLanguage = (next) => {
    language = next;
    body.classList.toggle('hindi', language === 'hi');
    document.documentElement.lang = language;

    document.querySelectorAll('[data-en][data-hi]').forEach(el => {
      const value = el.getAttribute(
        language === 'hi' ? 'data-hi' : 'data-en'
      );
      if (el.tagName === 'H1' || el.tagName === 'H2') {
        el.innerHTML = value.replace(/\n/g, '<br>');
      } else {
        el.textContent = value;
      }
    });

    langToggle.textContent =
      language === 'en' ? 'हिंदी' : 'English';
  };

  langToggle.addEventListener('click', () =>
    setLanguage(language === 'en' ? 'hi' : 'en')
  );

  menuToggle.addEventListener('click', () => {
    const opened = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(opened));
    menuToggle.textContent = opened ? '✕' : '☰';
  });

  nav.querySelectorAll('a').forEach(link =>
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = '☰';
    })
  );

  document.getElementById('year').textContent =
    new Date().getFullYear();

  document.getElementById('contactForm')
    .addEventListener('submit', (event) => {
      event.preventDefault();

      const form = new FormData(event.currentTarget);
      const name = String(form.get('name') || '').trim();
      const email = String(form.get('email') || '').trim();
      const message = String(form.get('message') || '').trim();

      const subject = encodeURIComponent(
        'SHUGYA WEALTH website enquiry'
      );

      const bodyText = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`
      );

      window.location.href =
        `mailto:hello@your-domain.example?subject=${subject}&body=${bodyText}`;

      document.getElementById('formNote').textContent =
        language === 'hi'
          ? 'लॉन्च से पहले अपना आधिकारिक ईमेल जोड़ें।'
          : 'Add your official email before launch.';
    });
})();
