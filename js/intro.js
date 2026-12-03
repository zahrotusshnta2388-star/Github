(() => {
    // Track internal page changes so the welcome intro does not replay between pages.
    const navigationKey = 'ecafe-home-internal-navigation';
    const navigationEntries = performance.getEntriesByType('navigation');
    const navigationType = navigationEntries.length > 0 ? navigationEntries[0].type : '';
    const internalDestination = sessionStorage.getItem(navigationKey);

    if (internalDestination) {
        sessionStorage.removeItem(navigationKey);
    }

    document.addEventListener('click', event => {
        if (!(event.target instanceof Element) || event.defaultPrevented) {
            return;
        }

        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
            return;
        }

        const link = event.target.closest('a[href]');

        if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) {
            return;
        }

        const destination = new URL(link.href, window.location.href);

        if (
            destination.origin === window.location.origin &&
            destination.pathname !== window.location.pathname
        ) {
            sessionStorage.setItem(navigationKey, destination.pathname);
        }
    });

    const intro = document.querySelector('[data-site-intro]');

    if (!intro) {
        return;
    }

    const isHistoryNavigation = navigationType === 'back_forward';
    const isInternalNavigation = internalDestination === window.location.pathname;

    if (isHistoryNavigation || isInternalNavigation) {
        intro.remove();
        return;
    }

    intro.classList.add('is-active');

    const dismiss = () => {
        if (intro.classList.contains('is-closing')) {
            return;
        }

        window.clearTimeout(timer);
        intro.classList.add('is-closing');
        window.setTimeout(() => intro.remove(), 450);
    };

    const timer = window.setTimeout(dismiss, 4000);
    const skipButton = intro.querySelector('.intro-skip');

    if (skipButton) {
        skipButton.addEventListener('click', dismiss);
    }

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            dismiss();
        }
    });
})();
