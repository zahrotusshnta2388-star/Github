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

const revealElements = document.querySelectorAll(
    '.info-hero-copy, .info-hero-image, .info-story-image, .info-story-copy, ' +
    '.info-section-heading, .info-value-grid article, .info-specialty-copy, ' +
    '.info-food-photos figure, .info-collab-photo, .info-collaboration h2, ' +
    '.info-collaboration h2 + p'
);

if ('IntersectionObserver' in window) {
    revealElements.forEach(element => element.classList.add('scroll-reveal'));

    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            } else {
                entry.target.classList.remove('is-visible');
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(element => revealObserver.observe(element));
} else {
    revealElements.forEach(element => element.classList.add('is-visible'));
}
