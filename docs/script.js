// Mobile navigation toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.querySelector('i').className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.querySelector('i').className = 'fa-solid fa-bars';
  });
});

// Back-to-top button visibility
const backToTop = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('show', window.scrollY > 500);
}, { passive: true });

// Reveal sections as they enter the viewport
const revealTargets = document.querySelectorAll(
  '.service-card, .programme-card, .step, .qual-card, .timeline li, .info-card, .stat, .about-img, .section-head'
);
revealTargets.forEach((el) => el.classList.add('reveal'));

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealTargets.forEach((el) => observer.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add('visible'));
}

// Contact form: opens the visitor's email client with the enquiry pre-filled
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = `Consultation enquiry: ${data.get('programme')}`;
  const body = [
    `Name: ${data.get('name')}`,
    `Email: ${data.get('email')}`,
    `Programme: ${data.get('programme')}`,
    '',
    data.get('message'),
  ].join('\n');

  window.location.href = `mailto:oswaltisha5@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  status.textContent = 'Thank you! Your email app should open with your message ready to send.';
  form.reset();
});

// Current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Solid header once the visitor scrolls past the top of the hero
const header = document.querySelector('.site-header');
const setHeader = () => header.classList.toggle('solid', window.scrollY > 40);
window.addEventListener('scroll', setHeader, { passive: true });
setHeader();

// Dark mode button
const themeButton = document.querySelector('.theme-toggle');
const root = document.documentElement;
const showTheme = () => {
  const dark = root.classList.contains('dark');
  themeButton.setAttribute('aria-pressed', String(dark));
  themeButton.querySelector('i').className = dark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
};
themeButton.addEventListener('click', () => {
  const dark = root.classList.toggle('dark');
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
  showTheme();
});
showTheme();

// Salad bowl rolls from the hero into its place as the visitor scrolls
const flyer = document.querySelector('.flyer');
const slot = document.querySelector('.plate-slot');
const plate = document.querySelector('.plate');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mix = (a, b, t) => a + (b - a) * t;

const moveBowl = () => {
  const end = slot.getBoundingClientRect();
  const vw = document.documentElement.clientWidth;
  const vh = window.innerHeight;
  const wide = vw > 860;
  // scroll distance at which the slot reaches the middle of the screen
  const landing = end.top + window.scrollY + end.height / 2 - vh / 2;
  const p = calm ? 1 : Math.min(1, Math.max(0, window.scrollY / landing));
  const t = p * p * (3 - 2 * p);
  const startSize = wide ? Math.min(vw * 0.32, 440) : 140;
  const size = mix(startSize, end.width, t) * (1 - 0.35 * Math.sin(Math.PI * p));
  const x = mix(wide ? vw * 0.77 : vw * 0.75, end.left + end.width / 2, t);
  const y = mix(wide ? vh * 0.5 : vh * 0.85, end.top + end.height / 2, t);
  flyer.style.width = flyer.style.height = `${size}px`;
  flyer.style.transform = `translate(${x - size / 2}px, ${y - size / 2}px) rotate(${calm ? 0 : p * 360}deg)`;
  // on phones the hero is full of text, so the bowl fades in after scrolling starts
  flyer.style.opacity = wide ? 1 : Math.min(1, p * 3);
  plate.classList.toggle('landed', p > 0.9);
};
window.addEventListener('scroll', moveBowl, { passive: true });
window.addEventListener('resize', moveBowl);
window.addEventListener('load', moveBowl);
moveBowl();
