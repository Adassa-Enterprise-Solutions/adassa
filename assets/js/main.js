
/**
 * ADASSA Enterprise Solutions
 * Main website JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.nav-toggle');
    const navigation = document.querySelector('#primary-navigation');

    if (!menuToggle || !navigation) {
        return;
    }

    const closeMenu = () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation menu');
        navigation.classList.remove('is-open');
    };

    const openMenu = () => {
        menuToggle.setAttribute('aria-expanded', 'true');
        menuToggle.setAttribute('aria-label', 'Close navigation menu');
        navigation.classList.add('is-open');
    };

    menuToggle.addEventListener('click', () => {
        const isExpanded =
                menuToggle.getAttribute('aria-expanded') === 'true';

        if (isExpanded) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    navigation.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeMenu();
            menuToggle.focus();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 1100) {
            closeMenu();
        }
    });
});
