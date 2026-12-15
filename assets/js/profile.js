const follow = document.querySelector('.author__urls-wrapper button');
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
