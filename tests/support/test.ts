import { test as base } from '@e2e-dev/web';
import { expect } from 'e2e';

export { describe } from '@e2e-dev/web';

export type GreetingInput = {
  occasion: string;
  name: string;
  customMessage?: string;
  from?: string;
};

type Fixtures = {
  /** Creates a greeting through the API and returns its link. */
  createLink: (greeting: GreetingInput) => Promise<string>;
};

/**
 * Words on screen are written out in the tests as a visitor sees them, never
 * imported from the app, so a wrong one fails.
 */
export const test = base.extend<Fixtures>({
  createLink: async ({ request }, provide) => {
    await provide(async (greeting) => {
      const response = await request.post('/api/encrypt', { json: greeting });
      expect(response).toBeOK();
      const { token } = (await response.json()) as { token: string };
      return `/greetings?g=${token}`;
    });
  },
});

export const phone = { width: 390, height: 844 };
