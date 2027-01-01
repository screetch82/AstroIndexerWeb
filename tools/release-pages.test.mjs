import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const homepage = read('index.html');
const changelog = read('changelog.html');
const preview = 'https://scopetrader.com/astrophotography-organizer-astroindexer-nears-1.0/';

test('the shipping homepage links to the stable notes and dated ScopeTrader preview', () => {
    assert.ok(homepage.includes('href="changelog.html#v1-0"'));
    assert.ok(homepage.includes('href="' + preview + '"'));
    assert.ok(homepage.includes('datetime="2026-12-11"'));
    assert.ok(homepage.includes('datetime="2026-12-31"'));
    assert.doesNotMatch(homepage, /href="newsletter\/rc1\/"|>New in 1.0 Release Candidate 1</);
});

test('the 1.0 timeline links to each milestone once and uses publication dates', () => {
    const dates = {
        'v1-0': '12-31', rc7: '12-12', rc6: '11-28', rc5: '11-22',
        rc4: '09-07', rc3: '08-23', rc2: '07-24', rc1: '06-28'
    };
    let last = -1;
    for (const [id, date] of Object.entries(dates)) {
        assert.ok(changelog.includes('href="#' + id + '"'), id);
        const parts = changelog.split('id="' + id + '"');
        assert.equal(parts.length, 2, id);
        assert.ok(parts[0].length > last, id);
        last = parts[0].length;
        assert.equal(parts[1].match(/<time [^>]*datetime="([^"]+)"/)?.[1], '2026-' + date, id);
    }
    assert.ok(changelog.includes('December 31, 2026'));
    assert.ok(changelog.includes('<code>v27.14.6</code>'));
    assert.doesNotMatch(changelog, /27\.14\.[01]-rc7|github\.com\/screetch82\/AstroIndexer/);
});

test('new release and press copy can switch between all site languages', () => {
    const window = {};
    runInNewContext(read('js/languages.js'), { window, document: { readyState: 'loading', addEventListener() {} } });
    const keys = [...(homepage + changelog).matchAll(/data-i18n="((?:releases|press|features\.items\.quality)\.[^"]+)"/g)];
    assert.ok(keys.length > 0);
    for (const [, key] of keys) {
        for (const lang of ['en', 'de', 'es']) {
            const value = key.split('.').reduce((obj, part) => obj?.[part], window.translations[lang]);
            assert.ok(value?.trim(), lang + ' ' + key);
        }
    }
});

test('the opening screen and navigation expose the press coverage in German', () => {
    const intro = homepage.split('id="heroActions"')[1].split('id="heroStatement"')[0];
    assert.ok(intro.includes('href="' + preview + '"'));
    assert.ok(intro.includes('data-i18n="press.title"'));
    for (const html of [homepage, read('index.source.html')]) {
        const nav = html.match(/<nav\b[\s\S]*?<\/nav>/)[0];
        assert.match(nav, /href="#press" data-i18n="press.title"/);
        assert.equal(html.match(/id="press"/g).length, 1);
    }
});

test('a shared German press link takes priority over an old language preference', () => {
    const window = { location: new URL('https://astroindexer.com/?lang=de#press') };
    const localStorage = { getItem() { return 'en'; } };
    const document = { readyState: 'loading', addEventListener() {} };
    runInNewContext(read('js/languages.js'), { window, document, localStorage, URLSearchParams });
    const detect = () => {
        const state = { supportedLanguages: ['en', 'de', 'es'] };
        window.LanguageManager.prototype.detectLanguage.call(state);
        return state.currentLang;
    };
    assert.equal(detect(), 'de');
    assert.equal(window.translations.de.press.title, 'In der Presse');
    assert.match(window.translations.de.press.link, /ScopeTrader/);
    window.location.search = '?lang=unknown';
    assert.equal(detect(), 'en');
    window.location.search = '';
    assert.equal(detect(), 'en');
});
