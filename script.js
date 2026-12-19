(() => {
    'use strict';

    const DEFAULT_CONFIG = {
        pageTitle: 'SB33 — 个人主页',
        heading: { mainTitle: 'MILKY33', subTitle: '' },
        name: 'shanbei2033',
        displayName: 'SB33',
        bio: '',
        url: 'https://milky.isroot.in/',
        seo: {
            description: 'SB33（shanbei2033）的个人主页，在这里找到我的博客、开源代码与社交账号。',
            keywords: 'SB33, shanbei2033, 博客, GitHub, Vibe Coding',
            author: 'shanbei2033',
            twitter: '@sea60988321'
        },
        github: { username: 'shanbei2033', showContributions: true },
        site: { startDate: '2026-02-08' },
        hitokoto: { enabled: true, customQuotes: [] },
        socials: [
            { name: '博客', icon: 'blog', url: 'https://blog.arctus.tech/', enabled: true },
            { name: 'GitHub', icon: 'github', url: 'https://github.com/shanbei2033', enabled: true },
            { name: 'X', icon: 'x', url: 'https://x.com/sea60988321', enabled: true },
            { name: '邮箱', icon: 'email', url: 'mailto:lhb363363@foxmail.com', enabled: true }
        ],
        theme: {
            mode: 'dark',
            primaryColor: '#8CBFFF',
            backgroundColor: '#0B0E13',
            textColor: '#F2F4F7',
            secondaryColor: '#A2ACBA',
            borderColor: '#242B36'
        }
    };

    const SOCIAL_ICONS = new Set(['blog', 'github', 'x', 'email', 'telegram', 'youtube', 'instagram', 'linkedin', 'discord', 'website']);
    const SVG_NS = 'http://www.w3.org/2000/svg';
    const DEFAULT_QUOTE = { content: 'Stay hungry, stay foolish.', author: 'Steve Jobs' };

    function asObject(value) {
        return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    }

    function text(value, fallback = '') {
        return typeof value === 'string' && value.trim() ? value.trim() : fallback;
    }

    function safeUrl(value, allowEmail = false) {
        try {
            const url = new URL(text(value));
            if (url.protocol === 'mailto:') return allowEmail && url.pathname ? url.href : null;
            return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password ? url.href : null;
        } catch {
            return null;
        }
    }

    function normalizeConfig(input) {
        const config = asObject(input);
        const heading = asObject(config.heading);
        const github = asObject(config.github);
        const seo = asObject(config.seo);
        const theme = asObject(config.theme);
        const site = asObject(config.site);
        const hitokoto = asObject(config.hitokoto);
        const name = text(config.name, DEFAULT_CONFIG.name).replace(/^@/, '');
        const displayName = text(config.displayName, text(heading.mainTitle, name));
        const username = text(github.username, name);
        const socials = Array.isArray(config.socials) ? config.socials : DEFAULT_CONFIG.socials;

        return {
            pageTitle: text(config.pageTitle, `${displayName} — 个人主页`),
            heading: {
                mainTitle: text(heading.mainTitle, text(config.title, displayName)),
                subTitle: typeof heading.subTitle === 'string' ? heading.subTitle.trim() : DEFAULT_CONFIG.heading.subTitle
            },
            name,
            displayName,
            bio: typeof config.bio === 'string' ? config.bio.trim() : DEFAULT_CONFIG.bio,
            url: safeUrl(config.url) || DEFAULT_CONFIG.url,
            seo: Object.fromEntries(Object.entries(DEFAULT_CONFIG.seo).map(([key, fallback]) => [key, text(seo[key], fallback)])),
            github: {
                username: /^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i.test(username) ? username : DEFAULT_CONFIG.github.username,
                showContributions: github.showContributions !== false
            },
            site: {
                startDate: typeof site.startDate === 'string' ? site.startDate.trim() : DEFAULT_CONFIG.site.startDate
            },
            hitokoto: {
                enabled: hitokoto.enabled !== false,
                customQuotes: normalizeQuotes(hitokoto.customQuotes)
            },
            socials: socials.map(asObject).filter(social => social.enabled !== false).map(social => ({
                name: text(social.name),
                icon: SOCIAL_ICONS.has(social.icon) ? social.icon : 'website',
                url: safeUrl(social.url, true)
            })).filter(social => social.name && social.url),
            theme: Object.fromEntries(Object.entries(DEFAULT_CONFIG.theme).map(([key, fallback]) => [
                key, key !== 'mode' && typeof theme[key] === 'string' && /^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(theme[key]) ? theme[key] : fallback
            ]))
        };
    }

    async function loadConfig(fetcher = fetch) {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 4000);
        try {
            const response = await fetcher('config.json?v=milky33-1', { signal: controller.signal, cache: 'no-cache' });
            if (!response.ok) throw new Error(`Configuration HTTP ${response.status}`);
            const config = await response.json();
            if (!config || typeof config !== 'object' || Array.isArray(config)) throw new Error('Invalid configuration');
            return normalizeConfig({ ...DEFAULT_CONFIG, ...config });
        } catch {
            return normalizeConfig(DEFAULT_CONFIG);
        } finally {
            clearTimeout(timeout);
        }
    }

    function buildStructuredData(config) {
        return {
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: config.name,
            alternateName: config.displayName,
            url: config.url,
            description: [config.heading.subTitle, config.bio].filter(Boolean).join(' · ') || config.seo.description,
            sameAs: config.socials.filter(social => !social.url.startsWith('mailto:')).map(social => social.url)
        };
    }

    function updateMetadata(config) {
        document.title = config.pageTitle;
        const metadata = {
            description: config.seo.description,
            keywords: config.seo.keywords,
            author: config.seo.author,
            'theme-color': config.theme.backgroundColor,
            'og:title': config.pageTitle,
            'og:description': config.seo.description,
            'og:url': config.url,
            'og:site_name': config.displayName,
            'profile:username': config.name,
            'twitter:title': config.pageTitle,
            'twitter:description': config.seo.description,
            'twitter:url': config.url,
            'twitter:creator': config.seo.twitter
        };
        for (const [name, content] of Object.entries(metadata)) {
            const element = document.querySelector(`meta[name="${name}"], meta[property="${name}"]`);
            if (element) element.content = content;
        }
        document.querySelector('link[rel="canonical"]').href = config.url;
        document.getElementById('schema-data').textContent = JSON.stringify(buildStructuredData(config));
    }

    function renderSocials(socials) {
        const navigation = document.getElementById('socials-container');
        const links = socials.map(social => {
            const link = document.createElement('a');
            link.className = 'social-link';
            link.href = social.url;
            if (!social.url.startsWith('mailto:')) {
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
            }
            const icon = document.createElementNS(SVG_NS, 'svg');
            icon.setAttribute('class', 'icon');
            icon.setAttribute('aria-hidden', 'true');
            const use = document.createElementNS(SVG_NS, 'use');
            use.setAttribute('href', `#icon-${social.icon}`);
            icon.append(use);
            const label = document.createElement('span');
            label.textContent = social.name;
            link.append(icon, label);
            return link;
        });
        navigation.replaceChildren(...links);
        navigation.hidden = links.length === 0;
    }

    function applyConfig(config) {
        document.getElementById('main-title').textContent = config.heading.mainTitle;
        document.getElementById('user-handle').textContent = `@${config.name}`;
        const bio = document.getElementById('user-bio');
        bio.replaceChildren();
        if (config.heading.subTitle) bio.append(config.heading.subTitle);
        if (config.heading.subTitle && config.bio) {
            const separator = document.createElement('span');
            separator.className = 'bio-divider';
            separator.setAttribute('aria-hidden', 'true');
            separator.textContent = '·';
            bio.append(' ', separator, ' ');
        }
        bio.append(config.bio);
        bio.hidden = !config.heading.subTitle && !config.bio;
        renderSocials(config.socials);
        updateMetadata(config);

        const themeProperties = { primaryColor: '--color-accent', backgroundColor: '--color-bg', textColor: '--color-text', secondaryColor: '--color-muted', borderColor: '--color-border' };
        for (const [key, property] of Object.entries(themeProperties)) document.documentElement.style.setProperty(property, config.theme[key]);

        const siteLink = document.getElementById('site-link');
        siteLink.href = config.url;
        siteLink.textContent = new URL(config.url).host;
    }

    // Settle once: a late response must not replace a failure or leave a pending timer.
    function watchImage(image, source, onState, timeoutMs = 8000) {
        let settled = false;
        const settle = state => {
            if (settled) return;
            settled = true;
            clearTimeout(timeout);
            image.onload = null;
            image.onerror = null;
            if (state === 'error') image.removeAttribute('src');
            onState(state);
        };
        const timeout = setTimeout(() => settle('error'), timeoutMs);
        image.onload = () => settle(image.naturalWidth > 0 ? 'loaded' : 'error');
        image.onerror = () => settle('error');
        onState('loading');
        image.src = source;
        if (image.complete && image.naturalWidth > 0) settle('loaded');
    }

    function loadContributions(github) {
        const section = document.getElementById('contributions');
        section.hidden = !github.showContributions;
        if (!github.showContributions) return;

        const image = document.createElement('img');
        image.id = 'github-contributions';
        image.className = 'chart-image';
        image.width = 663;
        image.height = 104;
        image.decoding = 'async';
        const scroller = document.getElementById('chart-scroll');
        scroller.replaceChildren(image);
        const status = document.getElementById('chart-status');
        const statusText = document.getElementById('chart-status-text');
        const fallback = document.getElementById('chart-fallback');
        const hint = document.getElementById('chart-hint');
        const profileUrl = `https://github.com/${github.username}`;
        document.querySelectorAll('[data-github-link]').forEach(link => { link.href = profileUrl; });
        image.alt = `${github.username} 的 GitHub 贡献记录`;

        const fitChart = () => {
            const overflows = scroller.scrollWidth > scroller.clientWidth;
            scroller.tabIndex = overflows ? 0 : -1;
            scroller.scrollLeft = overflows ? scroller.scrollWidth : 0;
            hint.hidden = !overflows;
        };

        watchImage(image, `https://ghchart.rshah.org/${github.username}`, state => {
            status.hidden = state === 'loaded';
            scroller.hidden = state !== 'loaded';
            fallback.hidden = state === 'loading';
            if (state === 'loading') statusText.textContent = '正在读取贡献记录…';
            if (state === 'error') statusText.textContent = '贡献图暂时不可用';
            if (state === 'loaded') {
                fitChart();
                if (typeof ResizeObserver !== 'undefined') {
                    new ResizeObserver(fitChart).observe(scroller);
                } else {
                    window.addEventListener('resize', fitChart, { passive: true });
                }
            }
        });
    }

    function normalizeQuotes(quotes) {
        if (!Array.isArray(quotes)) return [];
        return quotes.map(asObject).map(quote => ({
            content: text(quote.content, text(quote.text)),
            author: text(quote.author, text(quote.from))
        })).filter(quote => quote.content);
    }

    async function loadQuote(hitokoto, fetcher = fetch, random = Math.random) {
        if (!hitokoto.enabled) return null;
        const quotes = [...normalizeQuotes(hitokoto.customQuotes)];
        if (fetcher) {
            const controller = new AbortController();
            const timeout = setTimeout(() => controller.abort(), 4000);
            try {
                const response = await fetcher('quotes.json', { signal: controller.signal });
                if (response.ok) quotes.push(...normalizeQuotes(await response.json()));
            } catch {
                // Keep the static quote or the owner's custom collection available offline.
            } finally {
                clearTimeout(timeout);
            }
        }
        return quotes.length ? quotes[Math.floor(random() * quotes.length)] : DEFAULT_QUOTE;
    }

    async function showHitokoto(hitokoto) {
        const figure = document.getElementById('hitokoto');
        figure.hidden = !hitokoto.enabled;
        if (!hitokoto.enabled) return;
        const quote = await loadQuote(hitokoto, window.location.protocol === 'file:' ? null : fetch);
        document.getElementById('hitokoto-text').textContent = quote.content;
        const source = document.getElementById('hitokoto-from');
        source.textContent = quote.author ? `— ${quote.author}` : '';
        source.hidden = !quote.author;
    }

    function formatRuntime(startDate, now = Date.now()) {
        const start = Date.parse(startDate);
        if (!Number.isFinite(start) || !Number.isFinite(now)) return null;
        const elapsed = Math.max(0, Math.floor((now - start) / 1000));
        const days = Math.floor(elapsed / 86400);
        const hours = String(Math.floor(elapsed % 86400 / 3600)).padStart(2, '0');
        const minutes = String(Math.floor(elapsed % 3600 / 60)).padStart(2, '0');
        const seconds = String(elapsed % 60).padStart(2, '0');
        return `${days} 天 ${hours} 小时 ${minutes} 分 ${seconds} 秒`;
    }

    function startRuntime(site) {
        const display = document.getElementById('runtime-display');
        const initial = formatRuntime(site.startDate);
        display.hidden = initial === null;
        if (initial === null) return;
        document.getElementById('runtime-label').textContent = '本站已运行';
        const value = document.getElementById('runtime-value');
        value.textContent = initial;
        // Not an aria-live region: screen readers should not announce every second.
        setInterval(() => { value.textContent = formatRuntime(site.startDate); }, 1000);
    }

    async function initialize() {
        const config = window.location.protocol === 'file:' ? normalizeConfig(DEFAULT_CONFIG) : await loadConfig();
        applyConfig(config);
        startRuntime(config.site);
        showHitokoto(config.hitokoto);
        loadContributions(config.github);
    }

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = { DEFAULT_CONFIG, DEFAULT_QUOTE, safeUrl, normalizeConfig, loadConfig, buildStructuredData, watchImage, loadQuote, formatRuntime };
    }
    if (typeof document !== 'undefined') initialize();
})();
