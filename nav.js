(function () {
    const button = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav-links');
    if (!button || !nav) return;

    function closeMenu() {
        nav.classList.remove('active');
        button.classList.remove('active');
        button.setAttribute('aria-expanded', 'false');
    }

    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', function (event) {
        event.stopPropagation();
        const isOpen = nav.classList.toggle('active');
        button.classList.toggle('active', isOpen);
        button.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', function (event) {
        if (!event.target.closest('.navbar')) closeMenu();
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') closeMenu();
    });
})();
