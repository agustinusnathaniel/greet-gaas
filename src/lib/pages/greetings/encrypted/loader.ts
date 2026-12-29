import { isOccasion } from 'lib/components/GreetingsTemplates/types';
import { getQueryText } from 'lib/utils/getQueryText';
import { getTemplateImage } from 'lib/utils/getTemplateImage';
import { openGreeting } from 'lib/utils/greetingToken';
import type { GetServerSideProps } from 'next';

import type { EncryptedGreetingPageProps } from './types';

export const getServerSideProps: GetServerSideProps<
  EncryptedGreetingPageProps
  // biome-ignore lint/suspicious/useAwait: gssp
> = async ({ query, params }) => {
  const occasion = params?.occasion;

  if (!isOccasion(occasion)) {
    return { notFound: true };
  }

  const token = getQueryText(query.g);
  const greeting = token && openGreeting(token);

  if (!greeting) {
    return { notFound: true };
  }

  return {
    props: { ...greeting, occasion, imageSrc: getTemplateImage(occasion) },
  };
};
