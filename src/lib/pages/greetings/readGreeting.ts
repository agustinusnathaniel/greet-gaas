import { isOccasion } from 'lib/components/GreetingsTemplates/types';
import { openGreeting } from 'lib/utils/greetingToken';
import { notFound } from 'next/navigation';

export type GreetingSearchParams = Promise<{ g?: string | Array<string> }>;

export const readGreeting = async (searchParams: GreetingSearchParams) => {
  const { g } = await searchParams;
  const greeting = typeof g === 'string' ? openGreeting(g) : null;

  // A link can outlive the occasion it was made for.
  if (!(greeting && isOccasion(greeting.occasion))) {
    notFound();
  }

  return greeting;
};
