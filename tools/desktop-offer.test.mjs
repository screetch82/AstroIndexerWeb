import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const homepage = read('index.html');
const download = read('download.html');

test('only Professional is offered for purchase after the trial', () => {
    // Load the actual dictionaries, including the download page's overrides.
    const window = {};
    const document = { readyState: 'loading', addEventListener() {} };
    runInNewContext(read('js/languages.js'), { window, document });
    const dictionary = [...download.matchAll(/<script>([\s\S]*?)<\/script>/g)]
        .find(([, body]) => body.includes('window.translations'));
    runInNewContext(dictionary[1], { window });
    for (const lang of ['en', 'de', 'es']) {
        const { hero, pricing, download } = window.translations[lang];
        assert.equal(pricing.professional.price.replace(/\D/g, ''), '89', lang);
        for (const text of [hero.priceTeaser, download.upsell.text]) {
            assert.ok(text.includes(pricing.professional.price), lang + ' ' + text);
            assert.match(text, /Professional/);
            assert.doesNotMatch(text, /49/);
        }
        assert.match(pricing.personal.duration, /planned|geplant|previsto/i);
    }
    assert.equal(homepage.match(/data-i18n="hero.priceTeaser"/g)?.length, 2);
    assert.doesNotMatch(homepage.split('id="pricing"')[0] + download, /(?:€|&euro;)49|49\s*€/);
    assert.equal(homepage.match(/onclick="openPaddleCheckout\(\)"/g)?.length, 1);
    assert.match(homepage, /onclick="openPaddleCheckout\(\)" data-i18n="pricing.professional.cta"/);
});

test('each Mac FAQ matches the Apple silicon and macOS 26+ downloads', () => {
    const requirements = read('faq.html').match(/<strong>macOS<\/strong>.*?<\/li>/g);
    assert.equal(requirements.length, 3);
    for (const text of requirements) {
        assert.match(text, /26.*Apple/);
        assert.match(text, /Intel.*(?:not supported|nicht unterstützt|no son compatibles)/);
    }
    for (const html of [homepage, download]) assert.match(html, /Apple silicon.*macOS 26\+/);
});

test('terms and license distinguish planned Standard from Professional in both languages', () => {
    for (const page of ['agb.html', 'eula.html']) {
        const html = read(page);
        assert.match(html, /Only (?:AstroIndexer )?Professional is currently available for purchase\. Standard is planned\./);
        assert.match(html, /Derzeit ist nur (?:AstroIndexer )?Professional erh&auml;ltlich\. Standard ist geplant\./);
    }
});

function simulateCheckout(html, url) {
    const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
        .find(([, body]) => body.includes('function openPaddleCheckout('))[1];
    const calls = [];
    const button = {};
    const page = {
        window: { location: new URL(url) }, URLSearchParams,
        document: { documentElement: { lang: 'de' }, querySelector: () => button },
        Paddle: {
            Initialize: ({ token }) => calls.push(token.split('_')[0]),
            Checkout: { open: opts => calls.push(opts) },
        },
    };
    runInNewContext(script, page);
    page.openPaddleCheckout();
    return { calls, button };
}

test('the published Professional checkout stays live regardless of query parameters', () => {
    for (const html of [read('index.source.html'), homepage]) {
        for (const query of ['', '?paddleEnv=sandbox', '?paddle=sandbox&lang=de']) {
            const { calls } = simulateCheckout(html, 'https://astroindexer.com/' + query);
            assert.equal(calls.length, 2);
            assert.equal(calls[0], 'live');
            const { items, settings } = calls[1];
            assert.equal(items.length, 1);
            assert.equal(items[0].priceId, 'pri_01ksnfa6p0zb9qp5f3mt33qpwn');
            assert.equal(items[0].quantity, 1);
            assert.equal(settings.locale, 'de');
            assert.equal(settings.successUrl, 'https://astroindexer.com/thank-you.html');
        }
    }
});

test('local and preview copies cannot start a real checkout', () => {
    for (const url of ['http://localhost:8000/', 'http://127.0.0.1/', 'https://preview.example.org/', 'file:///index.html']) {
        const { calls, button } = simulateCheckout(homepage, url);
        assert.equal(calls.length, 0, url);
        assert.equal(button.disabled, true);
    }
});

test('the Pages artifact source contains the Apple Pay association file from Paddle', () => {
    const raw = read('.well-known/apple-developer-merchantid-domain-association');
    assert.match(raw, /^[a-f0-9]+$/i);
    const association = JSON.parse(Buffer.from(raw, 'hex').toString('utf8'));
    assert.ok(association.pspId && association.signature);
});

test('all three languages distinguish the free trial, planned Standard and paid Professional', () => {
    const window = {};
    const document = { readyState: 'loading', addEventListener() {} };
    runInNewContext(read('js/languages.js'), { window, document });
    for (const [lang, { pricing, hero, download }] of Object.entries(window.translations)) {
        const { trial, personal, professional } = pricing;
        assert.match(hero.priceTeaser, /14.*10.*Professional/, lang);
        assert.match(trial.duration, /14.*(issue|Ausstellung|emisión)/, lang);
        assert.ok(trial.features.some(text => text.includes(professional.features[3])), lang);
        assert.match(trial.features.join(' '), /10 (astronomical objects|astronomische Objekte|objetos astronómicos)/i, lang);
        assert.match(trial.features.join(' '), /video|vídeo/i, lang);
        assert.match(trial.cta, /request|anfordern|solicitar/i, lang);
        assert.match(download.note, /mail|correo/i, lang);
        assert.equal(personal.price.replace(/\D/g, ''), '49', lang);
        for (const plan of [personal, professional]) {
            assert.match(plan.features.join(' '), /3 (devices|Geräten?|dispositivos)/, lang);
        }
        assert.doesNotMatch(JSON.stringify(pricing), /full feature access|voll(er|em) (Funktionsumfang|Zugriff)|acceso completo/i, lang);
    }
});

test('the trial request and installation steps stay available after download and purchase', () => {
    for (const html of [homepage, read('index.source.html'), download]) {
        const buttons = html.match(/<button[^>]+data-i18n="pricing.trial.cta"[^>]*>/g);
        assert.equal(buttons.length, html === download ? 1 : 2);
        for (const button of buttons) assert.match(button, /openContactForm\('Free Trial Request'\)/);
    }
    const thanks = read('thank-you.html');
    for (const page of [download, thanks]) {
        const window = {};
        const document = { readyState: 'loading', addEventListener() {} };
        runInNewContext(read('js/languages.js'), { window, document });
        const strings = [...page.matchAll(/<script>([\s\S]*?)<\/script>/g)]
            .find(([, body]) => body.includes('window.translations'));
        runInNewContext(strings[1], { window });
        for (const lang of ['en', 'de', 'es']) {
            const translations = window.translations[lang];
            for (const [, key] of page.matchAll(/data-i18n="((?:download|thanks)\.[^"]+)"/g)) {
                assert.ok(key.split('.').reduce((obj, part) => obj?.[part], translations), lang + ' ' + key);
            }
            assert.match(JSON.stringify(page === thanks ? translations.thanks : translations.download), /\.json/i, lang);
        }
    }
    assert.doesNotMatch(thanks, /within a few minutes|innerhalb weniger Minuten|includes your key/i);
});

test('archived pages cannot direct customers to obsolete installers', () => {
    const archive = read('newsletter/rc1/index.html');
    assert.match(archive, /archive/i);
    assert.doesNotMatch(archive, />Update to RC1<|>Download AstroIndexer 1\.0 RC1</);
    assert.match(read('index_backup.html'), /http-equiv="refresh" content="0;\s*url=\//i);
});
