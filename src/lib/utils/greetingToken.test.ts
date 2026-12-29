import assert from 'node:assert/strict';
import { test } from 'node:test';

import { type Greeting, openGreeting, sealGreeting } from './greetingToken.ts';

process.env.SECRET_PASSPHRASE = 'test-secret';

const greeting: Greeting = {
  occasion: 'new-year',
  name: 'Zoë & Søren',
  message: '新年快乐 🎄 100% + more/again?',
  from: null,
};

test('a sealed greeting opens to the same content and is URL safe', () => {
  const token = sealGreeting(greeting);
  assert.equal(encodeURIComponent(token), token);
  assert.deepEqual(openGreeting(token), greeting);
});

test('a truncated or altered token is rejected', () => {
  const token = sealGreeting(greeting);
  const altered = (token.startsWith('A') ? 'B' : 'A') + token.slice(1);
  for (const text of ['', 'garbage', token.slice(0, -4), altered]) {
    assert.equal(openGreeting(text), null);
  }
});
