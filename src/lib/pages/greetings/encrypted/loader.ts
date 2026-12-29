import { isOccasion } from 'lib/components/GreetingsTemplates/types';
import { decryptLegacyText } from 'lib/utils/decryptLegacyText';
import { getQueryText } from 'lib/utils/getQueryText';
import { getTemplateImage } from 'lib/utils/getTemplateImage';
import { openGreeting } from 'lib/utils/greetingToken';
import type { GetServerSideProps } from 'next';

import type { EncryptedGreetingPageProps } from './types';

const readLegacyField = (value: string | Array<string> | undefined) => {
  const text = getQueryText(value);
  return text && decryptLegacyText(text);
};

export const getServerSideProps: GetServerSideProps<
  EncryptedGreetingPageProps
  // biome-ignore lint/suspicious/useAwait: gssp
> = async ({ query, params }) => {
  const occasion = params?.occasion;

  if (!isOccasion(occasion)) {
    return { notFound: true };
  }

  const greeting =
    query.g === undefined
      ? {
          name: readLegacyField(query.name),
          message: readLegacyField(query.message),
          from: readLegacyField(query.from),
        }
      : openGreeting(getQueryText(query.g) ?? '');

  if (!greeting) {
    return { notFound: true };
  }

  return {
    props: { ...greeting, occasion, imageSrc: getTemplateImage(occasion) },
  };
};
