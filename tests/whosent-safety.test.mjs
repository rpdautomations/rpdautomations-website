import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../whosent.html', import.meta.url), 'utf8');

test('shared card keys are allow-listed against fictional presets', () => {
  assert.match(html, /Object\.hasOwn\(presets,params\.get\('card'\)\)/);
});

test('share URL contains only preset key, greeting index and simulated-gift flag', () => {
  const start = html.indexOf("$('share').onclick=");
  const end = html.indexOf("$('invite').onclick=", start);
  assert.ok(start >= 0 && end > start, 'share handler should be present');
  const handler = html.slice(start, end);
  assert.match(handler, /searchParams\.set\('card',key\)/);
  assert.match(handler, /searchParams\.set\('g',\$\('shareGreeting'\)\.value\)/);
  assert.match(handler, /searchParams\.set\('gift',\$\('shareGift'\)\.checked\?'1':'0'\)/);
  assert.doesNotMatch(handler, /data\.(?:n|c|m)\b/, 'sender name, clues and message must not be serialised');
});

test('shared gift is explicitly a simulation without redemption value', () => {
  assert.match(html, /Simulated gift only\. No monetary value or redemption code\./);
});

test('feedback describes local counters as unverified, not analytics', () => {
  assert.match(html, /Local session counts \(self-reported, not verified analytics\)/);
});

test('recipient can skip the guessing journey and still reveal the card', () => {
  assert.match(html, /\$\('skip'\)\.onclick=\(\)=>reveal\(false\)/);
  assert.match(html, /id="reveal" hidden/);
  assert.match(html, /id="message" class="message"|class="message" id="message"/);
});

test('sender guesses provide letter-position feedback without exposing the answer early', () => {
  assert.match(html, /function mark\(guess,answer\)/);
  assert.match(html, /marks\[i\]='exact'/);
  assert.match(html, /marks\[i\]='near'/);
  assert.match(html, /Array\(answer\.length\)\.fill\('absent'\)/);
  assert.match(html, /id="rows" aria-live="polite"/);
});

test('recipient has a direct unwanted-content reporting route', () => {
  assert.match(html, /Report unwanted content/);
  assert.match(html, /mailto:rpdautomations@gmail\.com\?subject=WhoSent%20demo%20report/);
});

test('public URL input cannot supply a sender name, clues or private message', () => {
  assert.match(html, /params\.has\('card'\)/);
  assert.match(html, /Object\.hasOwn\(presets,params\.get\('card'\)\)\?params\.get\('card'\):'friend'/);
  assert.doesNotMatch(html, /params\.get\('(name|sender|clue|message|msg)'\)/);
});

test('mobile and keyboard accessibility essentials remain present', () => {
  assert.match(html, /name="viewport"/);
  assert.match(html, /:focus-visible/);
  assert.match(html, /prefers-reduced-motion:reduce/);
  assert.match(html, /aria-live="polite"/);
  assert.match(html, /<label for="guess">/);
});
