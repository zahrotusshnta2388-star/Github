const navToggle = document.querySelector('.nav-toggle');
const navigation = document.querySelector('.navigation');

if (navToggle && navigation) {
    navToggle.addEventListener('click', () => {
        const opened = navigation.classList.toggle('open');

        navToggle.setAttribute('aria-expanded', String(opened));
        navToggle.textContent = opened ? '×' : '☰';
    });

    navigation.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navigation.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
            navToggle.textContent = '☰';
        });
    });
}

document.querySelectorAll('[data-year]').forEach(item => {
    item.textContent = new Date().getFullYear();
});
