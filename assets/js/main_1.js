// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Mobile nav toggle =====
const navToggle = document.getElementById('navToggle');
const paths = document.getElementById('paths');
navToggle?.addEventListener('click', () => {
  paths.classList.toggle('open');
});
paths?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => paths.classList.remove('open'));
});

// ===== Hero status "systemctl status" typing effect =====
const statusLines = [
  '● moiz.service - Muhammad Moiz',
  '   Loaded: BS Cloud Computing, Hamdard University',
  '   Active: active (available) since now',
  '     Docs: github.com/themoizcodes',
  '     Main: full-stack dev → DevOps/Cloud engineer',
  '    Focus: AWS · Linux · Automation · Infrastructure'
];

const statusBody = document.getElementById('statusBody');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function typeStatus() {
  if (!statusBody) return;
  if (reduceMotion) {
    statusBody.textContent = statusLines.join('\n');
    return;
  }
  let lineIndex = 0;
  let charIndex = 0;
  let output = '';

  function tick() {
    if (lineIndex >= statusLines.length) return;
    const line = statusLines[lineIndex];
    if (charIndex <= line.length) {
      statusBody.textContent = output + line.slice(0, charIndex);
      charIndex++;
      setTimeout(tick, 14);
    } else {
      output += line + '\n';
      lineIndex++;
      charIndex = 0;
      setTimeout(tick, 120);
    }
  }
  tick();
}

// Start typing when hero panel is visible
const statusPanel = document.getElementById('statusPanel');
if (statusPanel) {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        typeStatus();
        obs.disconnect();
      }
    });
  }, { threshold: 0.3 });
  obs.observe(statusPanel);
}

// ===== Scroll reveal =====
const revealEls = document.querySelectorAll('.section-head, .about-grid, .skills-grid, .projects-grid, .log-entry, .edu-grid, .resume-cta, .contact-grid');
revealEls.forEach(el => el.classList.add('reveal-el'));

const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObs.observe(el));

// ===== To-top button =====
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 500) toTop.classList.add('show');
  else toTop.classList.remove('show');
});
toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== Active nav link on scroll =====
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.path-link');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const rect = sec.getBoundingClientRect();
    if (rect.top <= 120 && rect.bottom >= 120) current = sec.id;
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === `#${current}` ? 'var(--text)' : '';
  });
});

// ===== Contact form (static — no backend wired up) =====
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  formStatus.textContent = 'This form isn\'t connected to a backend yet — email me directly for now.';
});
