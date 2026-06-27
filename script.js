const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('nav');

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

const triggers = [...document.querySelectorAll('[data-target]')];

function setActive(targetId) {
  triggers.forEach(trigger => trigger.classList.toggle('active', trigger.dataset.target === targetId));
}

function openService(trigger) {
  const targetId = trigger.dataset.target;
  const target = document.getElementById(targetId);
  if (!target) return;
  setActive(targetId);
  target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  target.classList.add('highlight');
  window.setTimeout(() => target.classList.remove('highlight'), 1200);
}

triggers.forEach(trigger => {
  trigger.addEventListener('mouseenter', () => setActive(trigger.dataset.target));
  trigger.addEventListener('focus', () => setActive(trigger.dataset.target));
  trigger.addEventListener('click', () => openService(trigger));
  trigger.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openService(trigger);
    }
  });
});

document.querySelector('.bike-stage').addEventListener('mouseleave', () => setActive(null));
