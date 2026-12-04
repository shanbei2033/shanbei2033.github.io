const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {
    DEFAULT_CONFIG, DEFAULT_QUOTE, normalizeConfig, safeUrl, loadConfig, buildStructuredData, watchImage, loadQuote, formatRuntime
} = require('../script.js');

const root = path.join(__dirname, '..');
const config = JSON.parse(fs.readFileSync(path.join(root, 'config.json'), 'utf8'));
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

test('offline defaults match the published configuration and its enabled links', () => {
    assert.deepEqual(normalizeConfig(DEFAULT_CONFIG), normalizeConfig(config));
    const normalized = normalizeConfig(config);
    for (const social of normalized.socials) assert.ok(html.includes(`href="${social.url}"`));
    assert.ok(html.includes(`<h1 id="main-title">${normalized.heading.mainTitle}</h1>`));
    assert.ok(html.includes(`<title>${normalized.pageTitle}</title>`));
    assert.ok(html.includes(`@${normalized.name}</p>`));
});

test('static structured data works without JavaScript and agrees with the configured identity', () => {
    const json = html.match(/<script id="schema-data" type="application\/ld\+json">([\s\S]*?)<\/script>/)[1];
    assert.deepEqual(JSON.parse(json), buildStructuredData(normalizeConfig(config)));
});

test('all canonical and discovery URLs use the deployed CNAME', () => {
    const domain = fs.readFileSync(path.join(root, 'CNAME'), 'utf8').trim();
    assert.equal(new URL(config.url).hostname, domain);
    for (const file of ['index.html', 'robots.txt', 'sitemap.xml', 'script.js']) {
        const contents = fs.readFileSync(path.join(root, file), 'utf8');
        assert.ok(contents.includes(domain), file);
        assert.ok(!contents.includes('www.sb33.tech'), file);
        assert.ok(!contents.includes('blog.sb33.tech'), file);
    }
});

test('disabled links are omitted and an explicitly empty list stays empty', () => {
    assert.equal(normalizeConfig(config).socials.length, 4);
    assert.deepEqual(normalizeConfig({ socials: [] }).socials, []);
    assert.deepEqual(normalizeConfig({ socials: [{ enabled: false, name: 'Hidden', url: 'https://example.com' }] }).socials, []);
});

test('invalid and script URLs cannot become profile, social or email links', () => {
    for (const value of ['javascript:alert(1)', 'data:text/html,test', '//example.com', 'https://user:secret@example.com']) {
        assert.equal(safeUrl(value, true), null);
    }
    assert.equal(safeUrl('mailto:test@example.com', true), 'mailto:test@example.com');
    assert.equal(safeUrl('mailto:test@example.com'), null);
    assert.equal(normalizeConfig({ url: 'javascript:alert(1)' }).url, DEFAULT_CONFIG.url);
    assert.deepEqual(normalizeConfig({ socials: [{ name: 'Invalid', url: 'javascript:alert(1)' }, null] }).socials, []);
});

test('legacy headings and valid custom links remain configurable', () => {
    const normalized = normalizeConfig({
        title: 'Legacy heading', name: 'another-author', bio: '', heading: { subTitle: '' },
        github: { showContributions: false },
        socials: [{ name: 'Portfolio', url: 'https://example.org', icon: 'custom' }]
    });
    assert.equal(normalized.heading.mainTitle, 'Legacy heading');
    assert.equal(normalized.heading.subTitle, '');
    assert.equal(normalized.bio, '');
    assert.equal(normalized.github.username, 'another-author');
    assert.equal(normalized.github.showContributions, false);
    assert.deepEqual(normalized.socials, [{ name: 'Portfolio', url: 'https://example.org/', icon: 'website' }]);
});

test('malformed optional fields do not prevent the profile from loading', () => {
    for (const input of [null, [], 'invalid', { heading: null, github: [], seo: 1, theme: null, socials: 2 }]) {
        const normalized = normalizeConfig(input);
        assert.ok(normalized.heading.mainTitle);
        assert.equal(normalized.github.showContributions, true);
        assert.equal(normalized.socials.length, 4);
    }
    assert.equal(normalizeConfig({ github: { username: '../bad-user' } }).github.username, 'shanbei2033');
});

test('theme values are applied only as valid hex colors', () => {
    const theme = normalizeConfig({ theme: { primaryColor: '#abc', backgroundColor: 'url(example)', textColor: 42 } }).theme;
    assert.equal(theme.primaryColor, '#abc');
    assert.equal(theme.backgroundColor, DEFAULT_CONFIG.theme.backgroundColor);
    assert.equal(theme.textColor, DEFAULT_CONFIG.theme.textColor);
    assert.equal(theme.mode, 'dark');
});

test('failed HTTP, network and JSON requests return the same usable defaults', async () => {
    const expected = normalizeConfig(DEFAULT_CONFIG);
    for (const fetcher of [
        async () => ({ ok: false, status: 503 }),
        async () => { throw new Error('Offline'); },
        async () => ({ ok: true, json: async () => { throw new SyntaxError('Malformed JSON'); } }),
        async () => ({ ok: true, json: async () => null })
    ]) assert.deepEqual(await loadConfig(fetcher), expected);
});

test('configuration fetch honors the disabled chart and explicit share title', async () => {
    const result = await loadConfig(async () => ({ ok: true, json: async () => ({ pageTitle: 'Custom profile', github: { showContributions: false } }) }));
    assert.equal(result.github.showContributions, false);
    assert.equal(result.pageTitle, 'Custom profile');
    assert.equal(result.url, 'https://milky.isroot.in/');
});

test('disabled quotes make no request and custom quotes survive a failed local collection', async () => {
    let requests = 0;
    const failedFetch = async () => { requests++; throw new Error('Offline'); };
    assert.equal(await loadQuote({ enabled: false }, failedFetch), null);
    assert.equal(requests, 0);
    const quote = { content: 'A personal line.', author: 'SB33' };
    assert.deepEqual(await loadQuote({ enabled: true, customQuotes: [quote] }, failedFetch), quote);
    assert.equal(requests, 1);
});

test('quotes accept legacy fields, skip malformed entries and combine the two collections', async () => {
    const custom = { content: 'Custom line', author: 'Owner' };
    const options = { enabled: true, customQuotes: [null, custom] };
    const fetcher = async () => ({ ok: true, json: async () => [null, {}, { content: '' }, { text: 'Local line', from: 'Source' }] });
    assert.deepEqual(await loadQuote(options, fetcher, () => 0), custom);
    assert.deepEqual(await loadQuote(options, fetcher, () => 0.99), { content: 'Local line', author: 'Source' });
});

test('missing, empty and malformed quote collections retain a readable fallback', async () => {
    const options = { enabled: true, customQuotes: [] };
    for (const fetcher of [
        null,
        async () => ({ ok: false, status: 404 }),
        async () => ({ ok: true, json: async () => [] }),
        async () => ({ ok: true, json: async () => { throw new SyntaxError('Invalid JSON'); } })
    ]) assert.deepEqual(await loadQuote(options, fetcher), DEFAULT_QUOTE);
});

test('uptime preserves the original UTC date semantics and rolls over days correctly', () => {
    assert.equal(formatRuntime('2026-02-08', Date.parse('2026-02-09T01:01:01Z')), '1 天 01 小时 01 分 01 秒');
    assert.equal(formatRuntime('2026-02-08', Date.parse('2026-02-08T23:59:59Z')), '0 天 23 小时 59 分 59 秒');
    assert.equal(formatRuntime('2026-02-08', Date.parse('2026-02-09T00:00:00Z')), '1 天 00 小时 00 分 00 秒');
    assert.equal(formatRuntime('2026-02-08', Date.parse('2026-02-07T00:00:00Z')), '0 天 00 小时 00 分 00 秒');
    assert.equal(formatRuntime('invalid'), null);
    assert.equal(formatRuntime(''), null);
});

function fakeImage(complete = false) {
    return { complete, naturalWidth: complete ? 663 : 0, removeAttribute(name) { delete this[name]; } };
}

test('contribution success clears listeners and cannot subsequently fail', async () => {
    const image = fakeImage();
    const states = [];
    watchImage(image, 'https://example.com/chart.svg', state => states.push(state), 20);
    const lateError = image.onerror;
    image.naturalWidth = 663;
    image.onload();
    lateError();
    await new Promise(resolve => setTimeout(resolve, 30));
    assert.deepEqual(states, ['loading', 'loaded']);
    assert.equal(image.onerror, null);
});

test('cached contribution images do not remain stuck in loading state', () => {
    const states = [];
    watchImage(fakeImage(true), 'https://example.com/chart.svg', state => states.push(state));
    assert.deepEqual(states, ['loading', 'loaded']);
});

test('contribution network errors remove the failed request and retain the fallback state', () => {
    const image = fakeImage();
    const states = [];
    watchImage(image, 'https://example.com/chart.svg', state => states.push(state));
    image.onerror();
    assert.deepEqual(states, ['loading', 'error']);
    assert.equal(image.src, undefined);
    assert.equal(image.onload, null);
});

test('a stalled contribution request times out once and ignores late success', async () => {
    const image = fakeImage();
    const states = [];
    watchImage(image, 'https://example.com/chart.svg', state => states.push(state), 10);
    const lateSuccess = image.onload;
    await new Promise(resolve => setTimeout(resolve, 25));
    image.naturalWidth = 663;
    lateSuccess();
    assert.deepEqual(states, ['loading', 'error']);
    assert.equal(image.src, undefined);
});
