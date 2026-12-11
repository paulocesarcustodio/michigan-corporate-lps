export function mountReveals() {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches)
        return () => { };
    document.documentElement.classList.add('rv');
    const groups = [
        ['main > section:not(.hero-kv) .eyebrow, main > section:not(.hero-kv) h2, main > section:not(.hero-kv) .neq', ''],
        ['main > section:not(.hero-kv) .lead, .quote, .faq-item', ''],
        ['.stats > .stat, .competency-grid > .competency, .agenda > li', 'stagger'],
        ['.portrait', 'zoom'], ['.registration-flip, .signup-countdown', 'zoom'], ['.michigan-client-grid', ''],
    ];
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting)
                return;
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
        });
    }, { threshold: .18, rootMargin: '0px 0px -6% 0px' });
    const elements = new Set();
    groups.forEach(([selector, kind]) => {
        document.querySelectorAll(selector).forEach(element => {
            if (element.closest('.hero-kv, .agenda-section'))
                return;
            elements.add(element);
            element.classList.add('reveal');
            if (kind === 'zoom')
                element.classList.add('zoom');
            if (kind === 'stagger')
                element.style.setProperty('--i', [...element.parentNode.children].indexOf(element));
            if (!element.classList.contains('in'))
                observer.observe(element);
        });
    });
    const fallback = setTimeout(() => elements.forEach(element => {
        const rect = element.getBoundingClientRect();
        if (rect.top < innerHeight && rect.bottom > 0)
            element.classList.add('in');
    }), 4000);
    return () => { observer.disconnect(); clearTimeout(fallback); document.documentElement.classList.remove('rv'); };
}
