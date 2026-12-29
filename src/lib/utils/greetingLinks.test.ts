import assert from 'node:assert/strict';
import { test } from 'node:test';

import { decryptLegacyText } from './decryptLegacyText.ts';
import { openGreeting, sealGreeting } from './greetingToken.ts';

process.env.SECRET_PASSPHRASE = 'local-baseline-pass';

// Produced by the crypto-js implementation that created every link shared
// before greetingToken. If this fails, those links are broken.
const legacyFields = [
  {
    plain: 'Nathan',
    encrypted: 'U2FsdGVkX18C0jLfGgw3HC7XIFi3CCWV2gzvBi1V8GYMl32',
  },
  {
    plain: 'Joyeux Noël & 新年快乐 🎄 100% + more/again?',
    encrypted:
      'U2FsdGVkX1xMl3Jkg0Eb2kzXPavzpcqpuHbcVe3EngMe98LT0rsUC7BPmZNjfduTosVL15ivBxpoye213DsvEbxMl3JkdaDeNPMnJcZyrhd7gs76kPor21LdPor21LdHQMl32',
  },
  {
    plain: 'A friend',
    encrypted: 'U2FsdGVkX190VqKMwYBtRpEWEx8afoOFqihyA8hS2F0Ml32',
  },
];

const greeting = {
  name: 'Zoë & Søren',
  message: '新年快乐 🎄 100% + more/again?',
  from: null,
};

test('links shared before the token format still decrypt', () => {
  for (const { plain, encrypted } of legacyFields) {
    assert.equal(decryptLegacyText(encrypted), plain);
  }
});

test('an unreadable legacy field is dropped instead of crashing the page', () => {
  const [{ encrypted }] = legacyFields;
  for (const text of ['', 'garbage', '%', encrypted.slice(0, 30)]) {
    assert.equal(decryptLegacyText(text), null);
  }
});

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
