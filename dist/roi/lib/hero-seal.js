/* Reversible SVG draw/fill choreography. One MotionValue preserves the current
 * pose through reversals; the message remains outside every animated group. */
export function mountHeroSeal(svg, { motion }) {
    const outlines = [...svg.querySelectorAll('[data-seal-outline]')];
    const fills = [...svg.querySelectorAll('[data-seal-fill]')];
    const message = svg.querySelector('[data-seal-message]');
    if (!outlines.length || !fills.length || !message || fills.some(group => group.contains(message)))
        throw new Error('Seal requires contours, fills and an independently readable message.');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const progress = motion.motionValue(reduced.matches ? 1 : 0);
    const split = 2 / 3;
    let visible;
    let entering = true;
    let animation;
    const clamp = value => Math.max(0, Math.min(1, value));
    const ease = value => 1 - Math.pow(1 - value, 3);
    for (const path of outlines) {
        path.setAttribute('pathLength', '1');
        path.style.strokeDasharray = '1';
    }
    function render(value) {
        const stroke = ease(clamp(value / split));
        const fill = ease(clamp((value - split) / (1 - split)));
        outlines.forEach(path => { path.style.strokeDashoffset = String(1 - stroke); });
        fills.forEach(group => { group.style.opacity = String(fill); });
        svg.dataset.sealProgress = String(value);
        svg.dataset.sealState = reduced.matches || value >= 1 ? 'visible' : value <= 0 ? 'hidden' : entering ? value < split ? 'drawing' : 'filling' : value > split ? 'emptying' : 'erasing';
    }
    const unsubscribe = progress.on('change', render);
    render(progress.get());
    function transition(nextVisible) {
        visible = nextVisible;
        entering = nextVisible;
        animation?.stop();
        if (reduced.matches) {
            progress.set(1);
            render(1);
            return;
        }
        const target = nextVisible ? 1 : 0;
        const distance = Math.abs(target - progress.get());
        render(progress.get());
        if (!distance)
            return;
        animation = motion.animate(progress, target, {
            duration: distance * (nextVisible ? 1.05 : .8), ease: 'linear',
        });
    }
    // The inset viewport starts exit while the medal is still visibly on screen.
    // Hysteresis prevents toggling around a single intersection threshold.
    const observer = new IntersectionObserver(entries => {
        const entry = entries[0];
        const next = visible ? entry.isIntersecting && entry.intersectionRatio > .65 : entry.isIntersecting && entry.intersectionRatio >= .85;
        if (next !== visible)
            transition(next);
    }, { rootMargin: '-12% 0px -4% 0px', threshold: [0, .65, .85, 1] });
    observer.observe(svg);
    const onPreferenceChange = () => {
        animation?.stop();
        if (reduced.matches) {
            progress.set(1);
            render(1);
        }
        else
            transition(Boolean(visible));
    };
    reduced.addEventListener('change', onPreferenceChange);
    return {
        getProgress: () => progress.get(),
        getState: () => svg.dataset.sealState,
        destroy() {
            observer.disconnect();
            animation?.stop();
            unsubscribe();
            reduced.removeEventListener('change', onPreferenceChange);
            outlines.forEach(path => { path.style.strokeDashoffset = '0'; });
            fills.forEach(group => { group.style.opacity = '1'; });
            progress.destroy();
        },
    };
}
