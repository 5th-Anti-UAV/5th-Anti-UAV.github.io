const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
const challenge = document.getElementById('challenge');
const boards = document.getElementById('boards');
function closeNav(){
  boards.open = challenge.open = false;
  nav.classList.remove('visible');
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', () => {
  if(nav.classList.contains('visible')) return closeNav();
  nav.classList.add('visible');
  menu.setAttribute('aria-expanded', 'true');
});
document.addEventListener('click', e => {
  if(!e.target.closest('header') || e.target.closest('nav a')) closeNav();
});
document.addEventListener('keydown', e => {
  if(e.key !== 'Escape') return;
  const target = [boards, challenge].find(d => d.open);
  if(target) {
    target.open = false;
    target.querySelector('summary').focus();
  } else if(nav.classList.contains('visible')) {
    closeNav();
    menu.focus();
  }
});
challenge.addEventListener('toggle', () => { if(!challenge.open) boards.open = false; });
document.querySelectorAll('.clip').forEach(btn => {
  const im = btn.querySelector('img');
  const still = im.src;
  btn.addEventListener('click', () => {
    const play = btn.getAttribute('aria-pressed') !== 'true';
    im.src = play ? btn.dataset.file : still;
    btn.setAttribute('aria-pressed', String(play));
    btn.querySelector('span').textContent = play ? '■ Stop' : '▶ Play';
  });
});

