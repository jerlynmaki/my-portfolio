// Mobile menu: the hamburger button opens and closes the nav links on small screens.

const button = document.querySelector('.menu-button');
const menu = document.getElementById('nav-list');
const label = button ? button.querySelector('.visually-hidden') : null;
// Same breakpoint as the CSS: from 768 px the links show in a row and the button is hidden
const desktop = window.matchMedia('(min-width: 768px)');

function isOpen() {
  return button.getAttribute('aria-expanded') === 'true';
}

function openMenu() {
  button.setAttribute('aria-expanded', 'true');
  label.textContent = 'Close menu';
  menu.classList.add('is-open');
  // Stops the page behind the menu from scrolling
  document.documentElement.classList.add('menu-open');
}

function closeMenu(returnFocus) {
  button.setAttribute('aria-expanded', 'false');
  label.textContent = 'Open menu';
  menu.classList.remove('is-open');
  document.documentElement.classList.remove('menu-open');
  if (returnFocus) {
    button.focus();
  }
}

if (button && menu && label) {
  button.addEventListener('click', () => {
    if (isOpen()) {
      closeMenu(false);
    } else {
      openMenu();
    }
  });

  // Clicking a link closes the menu; the page then scrolls to that section
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a') && isOpen()) {
      closeMenu(false);
    }
  });

  // Esc closes the menu and puts keyboard focus back on the button
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      closeMenu(true);
    }
  });

  // Widening the window to tablet/desktop size closes the menu
  desktop.addEventListener('change', (event) => {
    if (event.matches && isOpen()) {
      closeMenu(false);
    }
  });
}
