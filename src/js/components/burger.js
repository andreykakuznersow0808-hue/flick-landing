const burger = document.querySelector('[data-burger]');
const menu = document.querySelector('[data-menu]');
burger.hidden = false;

function closeMenu() {
  burger.ariaExpanded = 'false';
}

burger.onclick = () => { burger.ariaExpanded = burger.ariaExpanded !== 'true'; };
document.addEventListener('click', ({ target }) => {
  if (!burger.contains(target)) closeMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && burger.ariaExpanded === 'true') {
    closeMenu();
    burger.focus();
  }
});
menu.parentNode.onfocusout = ({ relatedTarget }) => {
  if (!menu.parentNode.contains(relatedTarget)) closeMenu();
};
matchMedia('(width < 700px)').onchange = closeMenu;
