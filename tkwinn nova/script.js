// tkwinn interactions
document.querySelectorAll('#y').forEach(el => el.textContent = new Date().getFullYear());

const menuBtn = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu');
if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    const open = menu.classList.toggle('show');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
}

const cookie = document.getElementById('cookie');
const cookieAccept = document.getElementById('cookie-accept');
if (cookie && cookieAccept) {
  cookieAccept.addEventListener('click', () => cookie.classList.add('hide'));
}
