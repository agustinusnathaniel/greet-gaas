import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';

import { occasionTemplates } from './templates.ts';

test('every illustration a greeting can pick exists', () => {
  const missing = Object.values(occasionTemplates)
    .flatMap(({ imageSrc }) => imageSrc)
    .filter((src) => !existsSync(`public${src}`));

  assert.deepEqual(missing, []);
});
