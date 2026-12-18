document.addEventListener('DOMContentLoaded', () => {
    // Theme toggle
    const themeBtn = document.getElementById('themeBtn');
    const root = document.documentElement;

    const applyTheme = (theme) => {
        root.setAttribute('data-theme', theme);
        try { localStorage.setItem('theme', theme); } catch (e) {}
    };

    themeBtn?.addEventListener('click', () => {
        const current = root.getAttribute('data-theme') || 'dark';
        applyTheme(current === 'dark' ? 'light' : 'dark');
    });

    // Navbar scroll + active section
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[data-scroll]');

    const updateActiveNav = () => {
        if (!sections.length) return;
        let current = '';
        sections.forEach(sec => {
            if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    };

    window.addEventListener('scroll', () => {
        navbar?.classList.toggle('scrolled', window.scrollY > 20);
        updateActiveNav();
    }, { passive: true });

    // Mobile menu with aria-expanded + outside click close
    const burger = document.getElementById('burger');
    const mobileMenu = document.getElementById('mobileMenu');

    const closeMenu = () => {
        burger?.classList.remove('open');
        mobileMenu?.classList.remove('open');
        burger?.setAttribute('aria-expanded', 'false');
    };

    burger?.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = burger.classList.toggle('open');
        mobileMenu?.classList.toggle('open', isOpen);
        burger.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', (e) => {
        if (mobileMenu?.classList.contains('open') &&
            !mobileMenu.contains(e.target) &&
            !burger?.contains(e.target)) {
            closeMenu();
        }
    });

    // Smooth scroll
    document.querySelectorAll('[data-scroll]').forEach(el => {
        el.addEventListener('click', (e) => {
            const href = el.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    closeMenu();
                }
            }
        });
    });

    // Project filter (exact token match so "java" never matches "javascript")
    const filterBtns = document.querySelectorAll('.filter-bar .filter-btn');
    const projectCards = document.querySelectorAll('#projectsGrid .project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = (btn.dataset.filter || 'tous').toLowerCase();

            projectCards.forEach(card => {
                const tags = (card.dataset.tags || '').toLowerCase().split(/\s+/).filter(Boolean);
                const show = filter === 'tous' || tags.includes(filter);
                card.classList.toggle('hidden', !show);
            });
        });
    });
});
