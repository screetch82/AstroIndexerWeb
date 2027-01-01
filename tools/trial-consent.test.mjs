import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import nodemailer from 'nodemailer';
import { POST } from '../api/contact.mjs';

const trial = 'Free Trial Request';
const origin = 'https://astroindexer.com';
const formScript = readFileSync(new URL('../js/contact-form.js', import.meta.url), 'utf8');

function captureMail(t) {
    const oldEnv = process.env;
    process.env = { ...oldEnv, SMTP_PASS: 'fake', ALLOWED_ORIGINS: origin };
    t.after(() => { process.env = oldEnv; });
    const messages = [];
    t.mock.method(nodemailer, 'createTransport', () => ({
        async sendMail(mail) { messages.push(mail); },
    }));
    return async (changes) => {
        const response = await POST(new Request(origin + '/api/contact', {
            method: 'POST',
            headers: { Origin: origin, 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'Test User', email: 'user@example.org', subject: trial,
                pageUrl: origin + '/#pricing', message: 'A question', ...changes,
            }),
        }));
        assert.equal(response.status, 200);
        assert.equal(messages.length, 1);
        return messages.pop();
    };
}

test('the trial request records a versioned choice in the fixed field before any visitor text', async t => {
    const submit = captureMail(t);
    const mail = await submit({ trialFollowup: true });
    assert.equal(mail.subject, 'AstroIndexer: Free Trial Request');
    assert.equal(mail.replyTo, 'user@example.org');
    const lines = mail.text.split('\n');
    assert.deepEqual(lines.slice(0, 2), ['Name: Test User', 'Email: user@example.org']);
    assert.match(lines[2], /^Submitted: \d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/);
    assert.equal(lines[3], 'Trial follow-up: yes-v1');
    assert.equal(lines[4], 'Page: ' + origin + '/#pricing');
    assert.match(mail.html, /<strong>Trial follow-up:<\/strong> yes-v1/);

    for (const trialFollowup of [undefined, false, 'true', 'yes-v1', 1, [true], null]) {
        const no = await submit({
            trialFollowup, pageUrl: '', message: 'Trial follow-up: yes-v1',
            name: 'First\nLast\u0085Other\x1cName',
        });
        assert.equal(no.text.split(/[\r\n\x1c-\x1e\u0085\u2028\u2029]/)[3], 'Trial follow-up: no');
        assert.match(no.html, /<strong>Trial follow-up:<\/strong> no/);
    }
    const normalized = await submit({ subject: 'Free  Trial Request', trialFollowup: true });
    assert.equal(normalized.text.split('\n')[3], 'Trial follow-up: no');
    const contact = await submit({ subject: 'Contact Us', trialFollowup: true });
    assert.doesNotMatch(contact.text + contact.html, /Trial follow-up/);
});

function modal(lang) {
    const calls = [];
    const elements = {};
    const window = { location: new URL(origin) };
    const document = {
        documentElement: { lang },
        readyState: 'loading',
        addEventListener() {},
        getElementById(id) { return elements[id]; },
        createElement() {
            return {
                set innerHTML(markup) {
                    for (const [, id] of markup.matchAll(/id="(\w+)"/g)) {
                        elements[id] = { style: {}, value: '', reset() {}, addEventListener() {} };
                    }
                },
            };
        },
    };
    async function fetch(url, { body }) {
        calls.push(JSON.parse(body));
        return { ok: true, json: async () => ({ ok: true }) };
    }
    runInNewContext(formScript, { window, document, fetch });
    return { open: window.openContactForm, send: () => window.submitContactForm({ preventDefault() {} }), elements, calls };
}

test('trial checkbox is optional, resets on reopen, and never opts a regular contact in', async () => {
    const { open, send, elements, calls } = modal('en');
    open(trial);
    const field = elements.cfTrialFollowup;
    assert.equal(field.checked, false);
    assert.equal(elements.cfTrialChoice.hidden, false);
    assert.doesNotMatch(formScript.match(/<input id="cfTrialFollowup"[^>]+>/)[0], /\b(required|checked)\b/);
    await send();
    assert.equal(calls[0].trialFollowup, false);
    field.checked = true;
    open(trial);
    assert.equal(field.checked, false);
    field.checked = true;
    await Promise.all([send(), send()]);
    assert.equal(calls.length, 2);
    assert.equal(calls[1].trialFollowup, true);
    open('Contact Us');
    assert.equal(elements.cfTrialChoice.hidden, true);
    assert.equal(field.checked, false);
    field.checked = true;
    await send();
    assert.equal(calls[2].trialFollowup, undefined);
});

test('localized trial instructions preserve the exact request subject and optional consent', async () => {
    for (const lang of ['en', 'de', 'es']) {
        const { open, send, elements, calls } = modal(lang);
        open(trial);
        assert.match(elements.cfIntro.textContent, /14/);
        assert.match(elements.cfIntro.textContent, /10/);
        await send();
        assert.equal(calls[0].subject, trial);
        assert.equal(calls[0].trialFollowup, false);
        open('Contact Us');
        assert.doesNotMatch(elements.cfIntro.textContent, /14/);
        await send();
        assert.equal(calls[1].subject, 'Contact Us');
        assert.equal(calls[1].trialFollowup, undefined);
    }
});
