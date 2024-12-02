const btnHamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.modal-menu');
const navItem = document.querySelectorAll('.nav__item');
const body = document.body;

const closeMenu = () => {
    btnHamburger.classList.remove('cross');
    navMenu.classList.remove('show');
    body.classList.remove('no-scroll');
};

btnHamburger.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    btnHamburger.classList.toggle('cross');
    navMenu.classList.toggle('show');
    body.classList.toggle('no-scroll');
});

navMenu.addEventListener('click', (event) => {
    if (event.target.closest('.nav__item')) {
        closeMenu();
    }
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        closeMenu();
    }
});
