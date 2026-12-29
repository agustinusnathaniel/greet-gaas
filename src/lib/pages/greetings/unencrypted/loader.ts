import { isOccasion } from 'lib/components/GreetingsTemplates/types';
import { getQueryText } from 'lib/utils/getQueryText';
import { getTemplateImage } from 'lib/utils/getTemplateImage';
import type { GetServerSideProps } from 'next';

import type { UnencryptedGreetingPageProps } from './types';

export const getServerSideProps: GetServerSideProps<
  UnencryptedGreetingPageProps
  // biome-ignore lint/suspicious/useAwait: gssp
> = async ({ query, params }) => {
  const occasion = params?.occasion;

  if (!isOccasion(occasion)) {
    return { notFound: true };
  }

  return {
    props: {
      name: getQueryText(query.name),
      message: getQueryText(query.message),
      from: getQueryText(query.from),
      occasion,
      imageSrc: getTemplateImage(occasion),
    },
  };
};
