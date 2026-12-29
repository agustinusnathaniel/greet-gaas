import { expect } from 'e2e';

import { describe, test } from './support/test';

const greeting = { occasion: 'christmas', name: 'Ana' };

describe('the encrypt endpoint', () => {
  test.each([
    { reason: 'an unknown occasion', body: { ...greeting, occasion: 'nope' } },
    { reason: 'a blank name', body: { ...greeting, name: '   ' } },
    {
      reason: 'a message over 1000 characters',
      body: { ...greeting, customMessage: 'a'.repeat(1001) },
    },
  ])('refuses $reason', async ({ body }, { request }) => {
    const response = await request.post('/api/encrypt', { json: body });

    expect(response.status).toBe(400);
  });

  test('refuses a body over 16 KB, counted in bytes', async ({ request }) => {
    const response = await request.post('/api/encrypt', {
      json: { ...greeting, padding: '😀'.repeat(5000) },
    });

    expect(response.status).toBe(413);
  });
});
