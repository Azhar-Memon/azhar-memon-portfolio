(() => {
    const root = document.documentElement;
    const themeButton = document.querySelector('.theme-toggle');
    const savedTheme = localStorage.getItem('azhar-theme');

    if (savedTheme === 'dark' || savedTheme === 'light') {
        root.dataset.theme = savedTheme;
    }

    const updateThemeButton = () => {
        if (!themeButton) return;
        const isDark = root.dataset.theme === 'dark';
        themeButton.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
        themeButton.innerHTML = isDark ? '<span aria-hidden="true">☀</span>' : '<span aria-hidden="true">☾</span>';
    };

    updateThemeButton();
    themeButton?.addEventListener('click', () => {
        root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
        localStorage.setItem('azhar-theme', root.dataset.theme);
        updateThemeButton();
    });

    const navToggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.nav-links');
    navToggle?.addEventListener('click', () => {
        const expanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!expanded));
        nav?.classList.toggle('is-open', !expanded);
    });

    const search = document.querySelector('#project-search');
    const filters = [...document.querySelectorAll('.filter-chip')];
    const projectItems = [...document.querySelectorAll('.project-item')];
    const noProjects = document.querySelector('#no-projects');
    let activeFilter = 'all';

    const filterProjects = () => {
        const query = search?.value.trim().toLowerCase() ?? '';
        let visibleCount = 0;
        projectItems.forEach((item) => {
            const matchesFilter = activeFilter === 'all' || item.dataset.category === activeFilter;
            const matchesQuery = (item.dataset.search ?? '').includes(query);
            const visible = matchesFilter && matchesQuery;
            item.hidden = !visible;
            if (visible) visibleCount += 1;
        });
        if (noProjects) noProjects.hidden = visibleCount > 0;
    };

    filters.forEach((button) => {
        button.addEventListener('click', () => {
            activeFilter = button.dataset.filter ?? 'all';
            filters.forEach((filter) => {
                const active = filter === button;
                filter.classList.toggle('is-active', active);
                filter.setAttribute('aria-pressed', String(active));
            });
            filterProjects();
        });
    });
    search?.addEventListener('input', filterProjects);

    const form = document.querySelector('#contact-form');
    form?.addEventListener('submit', (event) => {
        event.preventDefault();
        const fields = [...form.querySelectorAll('input[required], textarea[required]')];
        fields.forEach((field) => {
            field.setCustomValidity(field.value.trim() ? '' : 'Please complete this field.');
        });
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        const data = new FormData(form);
        const subject = encodeURIComponent(data.get('subject'));
        const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`);
        window.location.href = `mailto:memonazhar49@gmail.com?subject=${subject}&body=${body}`;
    });

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    document.querySelectorAll('[data-tilt]').forEach((card) => {
        card.addEventListener('pointermove', (event) => {
            if (event.pointerType === 'touch') return;
            const bounds = card.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width - 0.5;
            const y = (event.clientY - bounds.top) / bounds.height - 0.5;
            card.style.setProperty('--tilt-x', `${-y * 5}deg`);
            card.style.setProperty('--tilt-y', `${x * 7}deg`);
        });
        card.addEventListener('pointerleave', () => {
            card.style.setProperty('--tilt-x', '0deg');
            card.style.setProperty('--tilt-y', '0deg');
        });
    });
})();
