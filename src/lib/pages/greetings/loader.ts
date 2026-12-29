import {
  type GreetingsTemplateProps,
  isOccasion,
} from 'lib/components/GreetingsTemplates/types';
import { getTemplateImage } from 'lib/utils/getTemplateImage';
import { openGreeting } from 'lib/utils/greetingToken';
import type { GetServerSideProps } from 'next';

export const getServerSideProps: GetServerSideProps<
  GreetingsTemplateProps
  // biome-ignore lint/suspicious/useAwait: gssp
> = async ({ query }) => {
  const greeting = typeof query.g === 'string' ? openGreeting(query.g) : null;

  // A link can outlive the occasion it was made for.
  if (!(greeting && isOccasion(greeting.occasion))) {
    return { notFound: true };
  }

  return {
    props: { ...greeting, imageSrc: getTemplateImage(greeting.occasion) },
  };
};
