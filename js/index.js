const navToggle = document.querySelector('.nav-toggle');
const navigation = document.querySelector('.navigation');

if (navToggle && navigation) {
    const navigationLinks = Array.from(navigation.querySelectorAll('a[aria-label]'));
    const updateActiveNavigation = (page, syncAddress = false) => {
        const activeLink = navigationLinks.find(
            link => link.getAttribute('aria-label').toLowerCase() === page
        ) || navigationLinks[0];

        navigationLinks.forEach(link => {
            const isActive = link === activeLink;

            link.classList.toggle('active', isActive);

            if (isActive) {
                link.setAttribute('aria-current', 'location');
            } else {
                link.removeAttribute('aria-current');
            }
        });

        if (syncAddress && activeLink) {
            const destination = new URL(activeLink.getAttribute('href'), window.location.href);

            // Replace the address without adding a history entry for every scroll update.
            if (destination.pathname !== window.location.pathname || window.location.hash) {
                window.history.replaceState(window.history.state, '', destination.pathname);
            }

            document.title = `${activeLink.getAttribute('aria-label')} | E-Cafe Engineering`;
        }
    };

    navToggle.addEventListener('click', () => {
        const opened = navigation.classList.toggle('open');

        navToggle.setAttribute('aria-expanded', String(opened));
        navToggle.textContent = opened ? '×' : '☰';
    });

    navigationLinks.forEach(link => {
        link.addEventListener('click', () => {
            navigation.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
            navToggle.textContent = '☰';
            updateActiveNavigation(link.getAttribute('aria-label').toLowerCase());
        });
    });

    updateActiveNavigation('beranda');

    if ('IntersectionObserver' in window) {
        const navigationSections = [
            ['beranda', '#beranda, .gallery-section, .menu-showcase, .why-section'],
            ['informasi', '#informasi, #sejarah, #nilai, .order-flow-section, .info-collaboration'],
            ['menu', '#menu, .menu-list-section'],
            ['kontak', '#kontak, .contact-layout, .map-section']
        ].flatMap(([page, selector]) =>
            Array.from(document.querySelectorAll(selector), element => ({ page, element }))
        );

        const updateNavigationFromScroll = () => {
            const marker = window.innerHeight * 0.5;
            const currentSection = navigationSections.find(({ element }) => {
                const bounds = element.getBoundingClientRect();
                return bounds.top <= marker && bounds.bottom > marker;
            });

            if (currentSection) {
                updateActiveNavigation(currentSection.page, true);
            }
        };

        const navigationObserver = new IntersectionObserver(
            updateNavigationFromScroll,
            { rootMargin: '-25% 0px -65% 0px' }
        );

        navigationSections.forEach(({ element }) => navigationObserver.observe(element));
    }
}

document.querySelectorAll('[data-year]').forEach(item => {
    item.textContent = new Date().getFullYear();
});

const revealElements = document.querySelectorAll(
    '.gallery-section .section-heading, .gallery-card, .menu-preview-card, ' +
    '.why-photo, .why-content, .info-hero-copy, .info-hero-image, ' +
    '.info-story-image, .info-story-copy, .info-values .info-section-heading, ' +
    '.info-value-grid article, .order-flow-heading, .order-flow-step, ' +
    '.info-collab-photo, .info-collab-copy, .contact-copy, .contact-photo, ' +
    '.map-copy, .map-frame'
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
