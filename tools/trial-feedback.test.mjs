import assert from 'node:assert/strict';
import { test } from 'node:test';
import nodemailer from 'nodemailer';
import { POST } from '../api/contact.mjs';

const origin = 'https://astroindexer.com';
const survey = { kind: 'trial-feedback-v1', usage: 'A little', purchase: 'Maybe', website: '' };

function mockMailbox(t, sendMail) {
    const oldEnv = process.env;
    process.env = { ...oldEnv, SMTP_PASS: 'fake', CONTACT_TO: 'team@example.org', ALLOWED_ORIGINS: origin };
    t.after(() => { process.env = oldEnv; });
    const messages = [];
    t.mock.method(nodemailer, 'createTransport', () => ({
        sendMail: sendMail ?? (async mail => messages.push(mail)),
    }));
    return messages;
}

function submit(body, source = origin) {
    return POST(new Request(origin + '/api/contact', {
        method: 'POST',
        headers: { Origin: source, 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    }));
}

test('survey mail is text only, addressed to support and separate from trial requests', async t => {
    const messages = mockMailbox(t);
    const feedback = 'The Gallery helped.\r\n<strong>More filters</strong>';
    for (const answers of [
        { ...survey, feedback },
        { ...survey, usage: 'No', purchase: 'No' },
        { ...survey, usage: 'Yes', purchase: 'Yes', feedback: 'x'.repeat(800) },
    ]) {
        const response = await submit(answers);
        assert.equal(response.status, 200);
        assert.deepEqual(await response.json(), { ok: true });
        assert.equal(messages.length, 1);
        const mail = messages.pop();
        assert.equal(mail.subject, 'AstroIndexer: Trial feedback');
        assert.equal(mail.to, 'team@example.org');
        assert.deepEqual(Object.keys(mail).sort(), ['from', 'subject', 'text', 'to']);
        assert.ok(mail.text.includes('Tried on own images: ' + answers.usage));
        assert.ok(mail.text.includes('Would consider buying: ' + answers.purchase));
        assert.doesNotMatch(mail.text, /Name:|Email:|Trial follow-up:|undefined/);
        if (answers.feedback) assert.ok(mail.text.includes(answers.feedback.replace('\r\n', '\n')));
    }
});

test('rejects invalid survey data and mixed contact or trial fields without sending', async t => {
    const messages = mockMailbox(t);
    for (const invalid of [
        null, [], true, 'bad', { ...survey, kind: 'trial-feedback-v2' },
        { ...survey, usage: ['Yes'] }, { ...survey, purchase: 'yes' },
        { ...survey, purchase: 'Maybe\n' }, { ...survey, usage: 'Maybe' },
        { ...survey, usage: undefined }, { ...survey, purchase: undefined },
        { ...survey, feedback: null }, { ...survey, feedback: 'x'.repeat(801) },
        { ...survey, website: [] }, { ...survey, trialFollowup: true },
        { ...survey, email: 'user@example.org', name: 'Tester', subject: 'Free Trial Request', message: 'Trial' },
    ]) {
        assert.equal((await submit(invalid)).status, 400);
    }
    assert.equal((await submit(survey, 'https://example.org')).status, 403);
    assert.equal((await submit({ ...survey, website: 'bot' })).status, 202);
    assert.equal(messages.length, 0);
});

test('failed delivery returns an error without logging survey content', async t => {
    mockMailbox(t, async mail => { throw new Error(mail.text); });
    const logs = [];
    t.mock.method(console, 'error', (...args) => logs.push(args.join(' ')));
    const response = await submit({ ...survey, feedback: 'private answer' });
    assert.equal(response.status, 502);
    assert.doesNotMatch(logs.join(' ') + await response.text(), /private answer/);
});
