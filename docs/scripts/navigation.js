const hamburger = document.querySelector('.hamburger-button');
const navigation = document.querySelector('#site-navigation');
const links = [...navigation.querySelectorAll('a')];
const concept = navigation.querySelector('a[href="#concept"]');

function setMenu(open) {
  navigation.classList.toggle('open', open);
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', String(open));
}

function updateCurrentLocation() {
  const current = links.find(link => link.hash === location.hash) ?? concept;
  for (const link of links) {
    const isCurrent = link === current;
    link.closest('li').classList.toggle('active', isCurrent);
    if (isCurrent) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

hamburger.addEventListener('click', () => setMenu(hamburger.getAttribute('aria-expanded') === 'false'));
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && hamburger.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    hamburger.focus();
  }
});
window.addEventListener('hashchange', updateCurrentLocation);
updateCurrentLocation();
