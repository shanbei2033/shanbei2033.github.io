// A straight-on tile grid. Solid stacks share the same columns and bottom row;
// only the number of visible squares in each stack changes.
(() => {
    'use strict';
    const canvas = document.getElementById('data-tide');
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const disabled = window.matchMedia('(forced-colors: active)');
    let width = 0, height = 0, pitch = 0, columnPitch = 0, side = 0, columns = 0, rows = 0, left = 0, bottom = 0;
    let level = 0, swell = 0, raf = 0, phase = 0, last = 0, nextPulse = .7, pulses = [], frameMs = 50;
    let color = '#8cbfff';
    const clamp = (n, min, max) => Math.max(min, Math.min(n, max));

    function updateColor() {
        color = getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim() || '#8cbfff';
    }
    function layout() {
        width = Math.round(canvas.clientWidth);
        height = Math.round(canvas.clientHeight);
        if (!width || !height) return;
        const mobile = width < 620;
        pitch = mobile ? 11 : 15;
        side = pitch - 3;
        columnPitch = pitch + 3;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
        columns = Math.ceil(width / columnPitch);
        rows = Math.floor(height / pitch);
        left = Math.round((width - (columns - 1) * columnPitch - side) / 2);
        bottom = height - side - 2;
        level = clamp(Math.round(rows * .265), 6, 19);
        swell = clamp(Math.round(rows * .083), 2, 7);
        frameMs = 1000 / (mobile ? 18 : 24);
        updateColor();
        paint();
    }
    function paint() {
        ctx.clearRect(0, 0, width, height);
        if (!width || !height || disabled.matches) return;
        ctx.fillStyle = color;
        for (let column = 0; column < columns; column++) {
            const x = left + column * columnPitch;
            const u = column / Math.max(1, columns - 1);
            const slow = Math.sin(u * 12.5 - phase * 2.05 + .25);
            const fast = Math.sin(u * 23.5 + phase * 1.21 + .75);
            let kick = 0;
            for (const pulse of pulses) {
                const age = (phase - pulse.start) / pulse.life;
                if (age < 0 || age > 1) continue;
                const d = Math.abs(u - pulse.center) / pulse.radius;
                if (d >= 1) continue;
                const envelope = Math.pow(Math.sin(Math.PI * Math.pow(age, .73)), 2);
                kick += (1 - d * d) ** 2 * envelope * pulse.lift;
            }
            const count = clamp(Math.round(level + swell * (.78 * slow + .22 * fast) + kick), 1, rows);
            const edge = Math.pow(Math.abs(2 * u - 1), 1.35);
            const fill = .18 + .065 * edge;
            ctx.globalAlpha = fill;
            for (let row = 0; row < count - 1; row++) ctx.fillRect(x, bottom - row * pitch, side, side);
            // One flat, slightly brighter row makes the stepped edge easier to read.
            ctx.globalAlpha = fill + .12;
            ctx.fillRect(x, bottom - (count - 1) * pitch, side, side);
        }
        ctx.globalAlpha = 1;
    }
    function frame(now) {
        raf = 0;
        if (document.hidden || motion.matches || disabled.matches) return;
        if (!last || now - last >= frameMs - 1) {
            if (last) phase += Math.min((now - last) / 1000, .1);
            last = now;
            pulses = pulses.filter(p => phase - p.start < p.life);
            if (phase >= nextPulse) {
                pulses.push({ start: phase, center: .08 + Math.random() * .84, radius: .075 + Math.random() * .10,
                    lift: 3 + Math.random() * 5, life: .7 + Math.random() * .8 });
                nextPulse = phase + 1.0 + Math.random() * 1.4;
            }
            paint();
        }
        raf = requestAnimationFrame(frame);
    }
    function sync() {
        if (raf) cancelAnimationFrame(raf);
        raf = 0; last = 0;
        if (motion.matches) { phase = 0; pulses = []; nextPulse = .7; }
        paint();
        if (!document.hidden && !motion.matches && !disabled.matches) raf = requestAnimationFrame(frame);
    }
    function listen(query) {
        if (query.addEventListener) query.addEventListener('change', sync);
        else query.addListener(sync);
    }
    listen(motion); listen(disabled);
    document.addEventListener('visibilitychange', sync);
    if ('ResizeObserver' in window) new ResizeObserver(layout).observe(canvas);
    else window.addEventListener('resize', layout, { passive: true });
    new MutationObserver(() => {
        updateColor();
        paint();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });
    layout(); sync();
})();
