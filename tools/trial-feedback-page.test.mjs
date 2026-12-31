import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import nodemailer from 'nodemailer';
import { POST } from '../api/contact.mjs';

const script = readFileSync(new URL('../js/trial-feedback.js', import.meta.url), 'utf8');
const page = readFileSync(new URL('../trial-feedback.html', import.meta.url), 'utf8');

function load(fetch) {
    const button = {};
    let submit;
    const survey = {
        hidden: true,
        querySelector: () => button,
        addEventListener(event, fn) { assert.equal(event, 'submit'); submit = fn; },
    };
    const elements = { survey, error: {}, thanks: { hidden: true, focus() {} } };
    const fields = { usage: 'A little', feedback: 'Sorting frames', purchase: 'Maybe', website: '' };
    runInNewContext(script, {
        document: { getElementById: id => elements[id] },
        FormData: class { get(key) { return fields[key]; } },
        fetch,
    });
    assert.equal(survey.hidden, false);
    return { ...elements, button, submit: () => submit({ preventDefault() {} }) };
}

test('two required choices, optional comment and no identity fields', () => {
    assert.match(page, /<script defer src="js\/trial-feedback.js"/);
    for (const [name, choices] of [['usage', ['Yes', 'A little', 'No']], ['purchase', ['Yes', 'Maybe', 'No']]]) {
        const radios = [...page.matchAll(/type="radio" name="([^"]+)" value="([^"]+)" required/g)];
        assert.deepEqual(radios.filter(r => r[1] === name).map(r => r[2]), choices);
    }
    assert.match(page, /<textarea name="feedback" rows="3" maxlength="800" placeholder=/);
    assert.doesNotMatch(page, /name="(?:name|email|license|trialFollowup)"/);
});

test('one click or two rapid clicks deliver one feedback message through the contact API', async t => {
    const sent = [];
    const env = process.env;
    process.env = { ...env, SMTP_PASS: 'fake', ALLOWED_ORIGINS: 'https://astroindexer.com' };
    t.after(() => { process.env = env; });
    t.mock.method(nodemailer, 'createTransport', () => ({ async sendMail(mail) { sent.push(mail); } }));
    const ui = load(async (url, opts) => {
        assert.equal(url, 'https://astro-indexer-web.vercel.app/api/contact');
        assert.equal(opts.credentials, 'omit');
        assert.equal(opts.referrerPolicy, 'no-referrer');
        opts.headers.Origin = 'https://astroindexer.com';
        return POST(new Request(url, opts));
    });
    await Promise.all([ui.submit(), ui.submit()]);
    assert.equal(sent.length, 1);
    assert.equal(sent[0].subject, 'AstroIndexer: Trial feedback');
    assert.match(sent[0].text, /A little[\s\S]+Maybe[\s\S]+Sorting frames/);
    assert.equal(ui.survey.hidden, true);
    assert.equal(ui.thanks.hidden, false);
});

test('unconfirmed results keep the form available without automatic retries', async () => {
    for (const status of [200, 202, 502, null]) {
        let calls = 0;
        const ui = load(async () => {
            calls++;
            if (!status) throw new Error('offline');
            return { status, json: async () => ({ ok: status === 202 }) };
        });
        await ui.submit();
        assert.equal(calls, 1);
        assert.equal(ui.survey.hidden, false);
        assert.equal(ui.button.disabled, false);
        assert.equal(ui.thanks.hidden, true);
        assert.match(ui.error.textContent, /couldn’t confirm/);
    }
});
