// A single projected surface: each tile keeps its place in the lattice.
// Neighbors share a wave phase; a local pulse occasionally lifts a small patch.
(() => {
    'use strict';
    const canvas = document.getElementById('data-tide');
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const disabled = window.matchMedia('(forced-colors: active)');
    let points = [], width = 0, height = 0, amplitude = 0, raf = 0;
    let phase = 0, lastDraw = 0, nextPulse = 2, pulses = [], frameMs = 1000 / 30;
    let color = '#8cbfff';

    function layout() {
        width = Math.round(canvas.clientWidth);
        height = Math.round(canvas.clientHeight);
        if (!width || !height) return;
        const mobile = width < 620;
        frameMs = 1000 / (mobile ? 24 : 30);
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
        color = getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim() || '#8cbfff';
        const rows = mobile ? 20 : 27;
        const pitch = Math.max(mobile ? 10 : 12, width / 100);
        const half = Math.ceil(width / pitch / 2) + 3;
        amplitude = Math.min(mobile ? 62 : 119, height * (mobile ? .077 : .134));
        points = [];
        for (let row = 0; row < rows; row++) {
            const depth = row / (rows - 1);
            const perspective = .71 + .61 * depth;
            const dy = Math.pow(depth, 1.28);
            const n = Math.ceil(half / perspective) + 2;
            for (let column = -n; column <= n; column++) {
                const x = width / 2 + (column + row * .14) * pitch * perspective;
                if (x < -5 || x > width + 5) continue;
                const u = (x - width / 2) / Math.max(width, mobile ? 480 : 980);
                const ripplePhase = 6.7 * u + 3.25 * depth;
                const crossPhase = 10.6 * u - 3.7 * depth + .55;
                const radial = Math.min(1, Math.abs(2 * x / width - 1));
                const edge = Math.pow(Math.sin(Math.PI * (row + 1) / (rows + 1)), .63);
                const y = height * (mobile ? .52 : .40) + dy * Math.min(height * .34, mobile ? 205 : 320)
                    - u * Math.min(width * .11, 126);
                points.push({ x, y, u, depth, edge,
                    sin1: Math.sin(ripplePhase), cos1: Math.cos(ripplePhase),
                    sin2: Math.sin(crossPhase), cos2: Math.cos(crossPhase),
                    light: (.20 + .80 * Math.pow(radial, 1.12)) * (.40 + .60 * depth),
                    size: (mobile ? 1.3 : 1.45) + Math.pow(depth, 1.2) * (mobile ? 2.4 : 3.7) });
            }
        }
        paint();
    }

    function paint() {
        ctx.clearRect(0, 0, width, height);
        if (disabled.matches) return;
        const a = phase * .51 + .28, b = phase * -.34 + .42;
        const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
        ctx.fillStyle = color;
        for (const p of points) {
            const primary = p.sin1 * ca + p.cos1 * sa;
            const secondary = p.sin2 * cb + p.cos2 * sb;
            let jump = 0;
            for (const e of pulses) {
                const age = (phase - e.start) / e.life;
                if (age <= 0 || age >= 1) continue;
                const dx = (p.u-e.u)/e.radius, dz = (p.depth-e.z)/.20;
                const r2 = dx * dx + dz * dz;
                if (r2 < 5) jump += Math.exp(-1.5 * r2) * Math.pow(Math.sin(Math.PI * age), 2) * e.strength;
            }
            const wave = .68 * primary + .32 * secondary;
            const cy = p.y - amplitude * (wave + jump);
            // Suppress the middle behind copy, without laying a visible box over the page.
            ctx.globalAlpha = Math.min(.82, p.edge * p.light *
                (.34 + .30 * (wave + 1) / 2 + .28 * jump));
            const side = p.size * (1 + Math.max(wave, 0) * .12 + jump * .13);
            ctx.fillRect(p.x - side / 2, cy - side / 2, side, side);
        }
        ctx.globalAlpha = 1;
    }

    function frame(now) {
        raf = 0;
        if (document.hidden || motion.matches || disabled.matches) return;
        if (!lastDraw || now - lastDraw >= frameMs - 1) {
            if (lastDraw) phase += Math.min((now - lastDraw) / 1000, .1);
            lastDraw = now;
            pulses = pulses.filter(e => phase - e.start < e.life);
            if (phase >= nextPulse) {
                pulses.push({ start: phase, u: (Math.random() - .5) * .94,
                    z: .12 + Math.random() * .74, radius: .07 + Math.random() * .065,
                    strength: .38 + Math.random() * .27, life: 1.0 + Math.random() * .85 });
                nextPulse = phase + 1.9 + Math.random() * 2.3;
            }
            paint();
        }
        raf = requestAnimationFrame(frame);
    }
    function sync() {
        if (raf) cancelAnimationFrame(raf);
        raf = 0; lastDraw = 0;
        if (motion.matches) { phase = 0; pulses = []; nextPulse = 2; }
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
    // Use the owner's runtime-configured accent even if config.json resolves after this script.
    new MutationObserver(() => {
        color = getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim() || '#8cbfff';
        if (motion.matches) paint();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });
    layout(); sync();
})();
