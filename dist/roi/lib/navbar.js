/* Existing Motion effects adapted to React effect lifetimes.
 * Speaker Magnet derives from React Bits by David Haz.
 * Attribution and licenses: public/assets/vendor/. */
import * as Motion from 'motion';
import { createScope } from './scope.js';
export function mountNavbar() {
    const scope = createScope();
    'use strict';
    const navbar = document.querySelector('.executive-navbar');
    const body = document.querySelector('.executive-nav-body');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = matchMedia('(max-width: 800px)');
    let previousScroll = Math.max(0, window.scrollY);
    let directionOrigin = previousScroll;
    let direction = 0;
    let compact = previousScroll > 100;
    let hidden = false;
    let progress = compact ? 1 : 0;
    let spring = null;
    let fullWidth = 0;
    function measureWidth() {
        const style = getComputedStyle(navbar);
        const available = navbar.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
        fullWidth = Math.min(available, parseFloat(getComputedStyle(body).maxWidth) || available);
    }
    measureWidth();
    function renderProgress(value = progress) {
        progress = value;
        const pixelRatio = window.devicePixelRatio || 1;
        // Move both edges by whole device pixels so centered digits never alternate
        // between neighboring subpixel positions while the navbar contracts.
        const inset = mobile.matches ? 0 : Math.round(fullWidth * .06 * progress * pixelRatio) / pixelRatio;
        body.style.width = `${fullWidth - 2 * inset}px`;
        body.style.transform = `translateY(${Math.round(6 * progress * pixelRatio) / pixelRatio}px)`;
    }
    function resize() {
        spring?.stop();
        if (reducedMotion.matches)
            renderProgress(compact ? 1 : 0);
        else
            spring = Motion.animate(progress, compact ? 1 : 0, {
                type: 'spring', stiffness: 200, damping: 50, onUpdate: renderProgress,
            });
    }
    function setCompact(value) {
        if (value === compact)
            return;
        compact = value;
        body.dataset.compact = String(compact);
        resize();
    }
    function setHidden(value) {
        if (value === hidden)
            return;
        hidden = value;
        navbar.dataset.hidden = String(hidden);
    }
    function onScroll() {
        const current = Math.max(0, window.scrollY);
        const nextDirection = Math.sign(current - previousScroll);
        if (nextDirection && nextDirection !== direction) {
            directionOrigin = previousScroll;
            direction = nextDirection;
        }
        previousScroll = current;
        setCompact(current > 100);
        if (current <= 100)
            setHidden(false);
        else if (Math.abs(current - directionOrigin) > 12)
            setHidden(nextDirection > 0);
    }
    body.dataset.compact = String(compact);
    renderProgress();
    // Focus moves from the logo to #topo after anchor scrolling. Persist the
    // finished entrance so that focus leaving the navbar cannot replay its fade.
    const finishEntrance = () => { body.dataset.entered = 'true'; };
    scope.listen(body, 'animationend', event => {
        if (event.target === body && event.animationName === 'hero-fade-enter')
            finishEntrance();
    });
    scope.listen(navbar, 'focusin', () => { finishEntrance(); setHidden(false); });
    if (reducedMotion.matches)
        finishEntrance();
    scope.listen(window, 'scroll', onScroll, { passive: true });
    scope.listen(window, 'resize', () => { measureWidth(); renderProgress(); }, { passive: true });
    scope.listen(reducedMotion, 'change', resize);
    scope.add(() => spring?.stop());
    return () => scope.dispose();
}
