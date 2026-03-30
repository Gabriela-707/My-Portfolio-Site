// ========================================
//  THEME TOGGLE
// ========================================
const html = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');

// On load: use saved preference, or fall back to OS preference
const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
html.setAttribute('data-theme', savedTheme || (prefersDark ? 'dark' : 'light'));

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// ========================================
//  MOBILE NAV TOGGLE
// ========================================
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  navToggle.classList.toggle('active');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('active');
  });
});

// ========================================
//  ACTIVE NAV LINK ON SCROLL
// ========================================
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => a.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);

sections.forEach(section => sectionObserver.observe(section));

// ========================================
//  CONTACT FORM
// ========================================
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const submitBtn = document.getElementById('submit-btn');
  const btnText = submitBtn.querySelector('.btn-text');
  const btnLoading = submitBtn.querySelector('.btn-loading');
  const successMsg = contactForm.querySelector('.form-success');
  const errorMsg = contactForm.querySelector('.form-error');

  // Loading state
  btnText.hidden = true;
  btnLoading.hidden = false;
  submitBtn.disabled = true;
  successMsg.hidden = true;
  errorMsg.hidden = true;

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: new FormData(contactForm),
    });
    const data = await res.json();

    if (data.success) {
      successMsg.hidden = false;
      contactForm.reset();
    } else {
      errorMsg.hidden = false;
    }
  } catch {
    errorMsg.hidden = false;
  } finally {
    btnText.hidden = false;
    btnLoading.hidden = true;
    submitBtn.disabled = false;
  }
});

// ========================================
//  FADE-IN ON SCROLL
// ========================================
const fadeEls = document.querySelectorAll('.fade-in');

const fadeObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

fadeEls.forEach(el => fadeObserver.observe(el));

// ========================================
//  EMAIL COPY TO CLIPBOARD
// ========================================
const emailLink = document.getElementById('email-copy');

emailLink.addEventListener('click', (e) => {
  e.preventDefault();
  const email = emailLink.dataset.email;
  navigator.clipboard.writeText(email).then(() => {
    const original = emailLink.textContent;
    emailLink.textContent = 'Copied!';
    setTimeout(() => { emailLink.textContent = original; }, 2700);
  });
});
