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
  /** Picks an occasion in the create form. */
  chooseOccasion: (label: string) => Promise<void>;
  /** Creates a greeting through the API and returns its link. */
  createLink: (greeting: GreetingInput) => Promise<string>;
};

/**
 * Words on screen are written out in the tests as a visitor sees them, never
 * imported from the app, so a wrong one fails.
 */
export const test = base.extend<Fixtures>({
  chooseOccasion: async ({ screen }, provide) => {
    await provide(async (label) => {
      const occasion = screen.getByRole('combobox');
      await occasion.tap();
      await screen.getByRole('option', label).tap();
      // Focus returns a moment after the list closes. Typing sooner loses it.
      await expect(occasion).toBeFocused();
    });
  },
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
