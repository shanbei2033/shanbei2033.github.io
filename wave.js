// Decorative segmented meters; each channel has its own independent level and timing.
// No audio source, microphone, shared wave, or perspective transforms.
(() => {
    'use strict';
    const canvas = document.getElementById('data-tide');
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const forced = window.matchMedia('(forced-colors: active)');
    let width = 0, height = 0, xp = 0, yp = 0, side = 0, bottom = 0, left = 0;
    let ceiling = 0, bars = [], raf = 0, ms = 0, last = 0, tick = 50;
    let isInView = true;
    const canRun = () => isInView && !document.hidden && !forced.matches;
    const choose = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
    const maxLevel = (n) => Math.min(n, ceiling);
    const still = (i) => 2 + ((i * 7919 ^ i * i * 163) >>> 0) % Math.max(1, ceiling - 2);
    function target() {
        const n = Math.random();
        return 1 + Math.round(n ** 1.35 * (ceiling - 1));
    }

    function layout() {
        width = Math.round(canvas.clientWidth);
        height = Math.round(canvas.clientHeight);
        if (!width || !height) return;
        const mobile = width < 620;
        yp = mobile ? 11 : 15;
        xp = yp + 3;
        side = yp - 3;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
        const count = Math.ceil(width / xp);
        left = Math.round((width - (count - 1) * xp - side) / 2);
        bottom = height - side - 2;
        ceiling = Math.max(3, Math.min(22, Math.round((height / yp) * .30)));

        const gentle = motion.matches;
        tick = gentle ? 190 : (mobile ? 56 : 42);
        bars = Array.from({ length: count }, (_, i) => {
            const level = bars[i] ? maxLevel(bars[i].level) : (gentle ? maxLevel(still(i)) : target());
            const center = maxLevel((gentle && bars[i] ? (bars[i].center ?? bars[i].level) : level));
            return {
                level, center, to: gentle ? level : target(),
                nextTarget: ms + (gentle ? choose(90, 1150) : choose(20, 830)),
                nextStep: ms + choose(15, 160)
            };
        });
        paint();
    }

    function paint() {
        ctx.clearRect(0, 0, width, height);
        if (!width || !height || forced.matches) return;
        ctx.fillStyle = '#262626';
        for (let i = 0; i < bars.length; i++) {
            const x = left + i * xp;
            for (let j = 0; j < bars[i].level; j++) ctx.fillRect(x, bottom - j * yp, side, side);
        }
        // The upper segment is brighter neutral charcoal, never tinted.
        ctx.fillStyle = '#383838';
        bars.forEach(({ level }, i) => ctx.fillRect(left + i * xp, bottom - (level - 1) * yp, side, side));
    }

    function frame(now) {
        raf = 0;
        if (!canRun()) return;
        const gentle = motion.matches;
        if (!last || now - last >= tick - 1) {
            if (last) ms += Math.min(now - last, gentle ? 225 : 105);
            last = now;
            for (const bar of bars) {
                if (ms >= bar.nextTarget) {
                    // Reduced motion is still automatic: slow independent one-step movement,
                    // bounded to one square on either side of each column's resting height.
                    bar.to = gentle ? choose(Math.max(1, bar.center - 1), Math.min(ceiling, bar.center + 1)) : target();
                    bar.nextTarget = ms + (gentle ? choose(850, 1700) : choose(220, 1050));
                    bar.nextStep = ms + (gentle ? 0 : choose(0, 100));
                }
                if (bar.level === bar.to || ms < bar.nextStep) continue;
                const diff = bar.to - bar.level;
                const step = gentle ? 1 : (diff > 0 ? choose(2, 5) : choose(1, 3));
                bar.level += Math.sign(diff) * Math.min(Math.abs(diff), step);
                bar.nextStep = ms + (gentle ? choose(560, 890) : (diff > 0 ? choose(55, 125) : choose(85, 175)));
            }
            paint();
        }
        raf = requestAnimationFrame(frame);
    }
    function sync() {
        if (raf) cancelAnimationFrame(raf);
        raf = 0; last = 0;
        paint();
        if (canRun()) raf = requestAnimationFrame(frame);
    }
    function listen(query, onChange) {
        if (query.addEventListener) query.addEventListener('change', onChange);
        else query.addListener(onChange);
    }

    listen(motion, () => {
        // Use the current level as the resting point on a live preference change.
        bars.forEach(bar => { bar.center = bar.level; });
        layout();
        sync();
    });
    listen(forced, sync);
    document.addEventListener('visibilitychange', sync);
    if ('IntersectionObserver' in window) new IntersectionObserver(([item]) => {
        if (item.isIntersecting === isInView) return;
        isInView = item.isIntersecting;
        sync();
    }).observe(canvas);
    if ('ResizeObserver' in window) new ResizeObserver(layout).observe(canvas);
    else window.addEventListener('resize', layout, { passive: true });
    layout(); sync();
})();
