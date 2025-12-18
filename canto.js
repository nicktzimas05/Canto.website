const menuBtn = document.getElementById('menu-btn');
const navMenu = document.getElementById('nav-menu');
const header = document.getElementById('main-header');

menuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});