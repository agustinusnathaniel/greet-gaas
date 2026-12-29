'use client';

import createCache from '@emotion/cache';
import { CacheProvider } from '@emotion/react';
import { useServerInsertedHTML } from 'next/navigation';
import { type ReactNode, useState } from 'react';

const createRegistry = () => {
  const cache = createCache({ key: 'css' });
  cache.compat = true;

  const previousInsert = cache.insert;
  let inserted: Array<string> = [];

  cache.insert = (...args) => {
    const [, serialized] = args;
    if (cache.inserted[serialized.name] === undefined) {
      inserted.push(serialized.name);
    }
    return previousInsert(...args);
  };

  const flush = () => {
    const names = inserted;
    inserted = [];
    return names;
  };

  return { cache, flush };
};

let browserRegistry: ReturnType<typeof createRegistry> | undefined;

const getRegistry = () => {
  if (typeof window === 'undefined') {
    return createRegistry();
  }
  // Next.js remounts the root layout after an error, and a second cache would
  // break the CSS layer order.
  browserRegistry ??= createRegistry();
  return browserRegistry;
};

/**
 * Emotion otherwise renders style tags inside the body, which breaks hydration
 * in the App Router. Follows the Chakra UI guide for Next.js.
 */
export const EmotionRegistry = ({ children }: { children: ReactNode }) => {
  const [{ cache, flush }] = useState(getRegistry);

  useServerInsertedHTML(() => {
    const names = flush();
    if (names.length === 0) {
      return null;
    }
    return (
      <style
        data-emotion={`${cache.key} ${names.join(' ')}`}
        // biome-ignore lint/security/noDangerouslySetInnerHtml: generated CSS, never user input
        dangerouslySetInnerHTML={{
          __html: names.map((name) => cache.inserted[name]).join(''),
        }}
      />
    );
  });

  return <CacheProvider value={cache}>{children}</CacheProvider>;
};
