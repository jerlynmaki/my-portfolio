// Active-section highlight: marks the nav link of the section in the middle of the screen.

const links = document.querySelectorAll('.nav-link');

// Find each section the nav links point to (#home, #about, ...)
const sections = [];
links.forEach((link) => {
  const section = document.querySelector(link.getAttribute('href'));
  if (section) {
    sections.push(section);
  }
});

function setActive(id) {
  links.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${id}`;
    link.classList.toggle('is-active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'true');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

if ('IntersectionObserver' in window && sections.length > 0) {
  // The margins shrink the watched area to a thin line across the middle of the screen,
  // so only one section counts as visible at a time.
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    { rootMargin: '-50% 0px -50% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}
