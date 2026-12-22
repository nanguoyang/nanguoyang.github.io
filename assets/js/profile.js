const follow = document.querySelector('.author__urls-wrapper button');
if (follow) {
  function setOpen(open) {
    follow.setAttribute('aria-expanded', String(open));
    follow.classList.toggle('open', open);
  }
  follow.addEventListener('click', () => setOpen(follow.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', event => {
    if (!follow.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && follow.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      follow.focus();
    }
  });
}

const menu = document.querySelector('.menu-toggle');
function setMenuOpen(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('close', open);
}
menu.addEventListener('click', () => setMenuOpen(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenuOpen(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menu.focus();
  }
});
