const navbar = document.querySelector('.navbar');
const menuButton = document.querySelector('.menu-button');

// Darken the navbar once the page is scrolled.
const updateNavbar = () => navbar.classList.toggle('onscroll', window.scrollY > 0);
window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar();

// Mobile menu: the button toggles it, any other click or Escape closes it.
document.addEventListener('click', (event) => {
  const open = menuButton.contains(event.target) && menuButton.getAttribute('aria-expanded') === 'false';
  menuButton.setAttribute('aria-expanded', open);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    menuButton.setAttribute('aria-expanded', false);
  }
});
