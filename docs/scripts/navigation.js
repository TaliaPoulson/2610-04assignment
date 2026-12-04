const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#site-navigation');
const menuLinks = [...navigation.querySelectorAll('a')];

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
}

function updateCurrentLocation() {
  const current = menuLinks.find(link => link.hash === window.location.hash) ?? menuLinks[0];
  for (const link of menuLinks) {
    if (link === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') === 'false'));
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});
window.addEventListener('hashchange', updateCurrentLocation);
updateCurrentLocation();
