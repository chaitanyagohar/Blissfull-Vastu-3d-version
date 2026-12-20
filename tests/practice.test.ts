import test from 'node:test';
import assert from 'node:assert/strict';
import { LINES, LOSHU, readDate } from '../lib/numerology';
import { bookHref, emailHref, whatsappHref } from '../lib/links';
import { publicConfig } from '../lib/config.mjs';

test('the eight Lo Shu lines sum to fifteen', () => {
  assert.equal(LINES.length, 8);
  for (const line of LINES) assert.equal(line.reduce((sum, i) => sum + LOSHU[i], 0), 15);
});

test('the calculator handles leap years, zeroes and repeated digits', () => {
  const result = readDate('2000-02-29');
  assert.deepEqual(result, { root: 2, destiny: 6, counts: [0,0,3,0,0,0,0,0,0,1] });
});

test('birth dates are checked against the local calendar', () => {
  const today = new Date(2026, 0, 5, 1);
  for (const invalid of ['2026-01-06', '1900-02-29', '2023-02-29', '2023-04-31', '1899-12-31', '', '00-00-00']) {
    assert.equal(readDate(invalid, today), null);
  }
  assert.ok(readDate('2026-01-05', today));
});

test('a preview needs no contact details, live mode fails closed', () => {
  const preview = publicConfig();
  assert.equal(preview.stage, 'preview');
  assert.ok(Object.values(preview.contact).every(v => v === null));
  const url = 'https://practice.example';
  assert.throws(() => publicConfig({ live: 'true', url }));
  assert.throws(() => publicConfig({ live: 'true', whatsapp: '+919876543210' }));
  assert.equal(publicConfig({ live: 'true', url, email: 'book@practice.example.org' }).url, url);
});

test('reject unsafe links, invalid phone numbers and placeholder contact data', () => {
  for (const bookingUrl of ['javascript:alert(1)', 'http://practice.org', 'https://u:p@practice.org', 'https://www.example.com']) {
    assert.throws(() => publicConfig({ bookingUrl }));
  }
  for (const phone of ['+91 00000 00000', '12345', '12345678;foo']) assert.throws(() => publicConfig({ phone }));
  for (const email of ['hello@example.com', 'x@a.in\ncc:b@x.net', 'a@b.in?subject=hi']) assert.throws(() => publicConfig({ email }));
});

test('outbound messages are encoded once and service deep links contain no personal data', () => {
  const message = 'Hindi & English? आदाब #3';
  const config = publicConfig({ whatsapp: '+91 98765 43210', email: 'hello@practice.example.org' });
  const wa = new URL(whatsappHref(message, config.contact.whatsapp)!);
  assert.equal(wa.origin + wa.pathname, 'https://wa.me/919876543210');
  assert.equal(wa.searchParams.get('text'), message);
  assert.equal(new URL(emailHref(message, config.contact.email)!).searchParams.get('body'), message);
  assert.equal(bookHref('numerology'), '/contact?service=numerology');
});
