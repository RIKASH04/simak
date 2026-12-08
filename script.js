// Mobile navigation toggle
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');

if (navToggle && mobileMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Scroll reveal & skill bar fill animation
const revealSections = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add('is-visible');

      // Animate skill progress bars when Skills section enters viewport
      if (entry.target.id === 'skills') {
        entry.target.querySelectorAll('.skill-item').forEach((item) => {
          const level = item.getAttribute('data-level') || '0';
          const fill = item.querySelector('.skill-bar__fill');
          if (fill) {
            fill.style.width = `${level}%`;
          }
        });
      }

      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.12 }
);

revealSections.forEach((section) => observer.observe(section));

// Keep Contact form visual-only (prevent page reload)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
  });
}
