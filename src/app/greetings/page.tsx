import GreetingsTemplate from 'lib/components/GreetingsTemplates';
import { occasionTemplates } from 'lib/components/GreetingsTemplates/templates';
import {
  type GreetingSearchParams,
  readGreeting,
} from 'lib/pages/greetings/readGreeting';
import { createMetadata, getOgImageUrl } from 'lib/utils/createMetadata';
import { getTemplateImage } from 'lib/utils/getTemplateImage';

type GreetingsPageProps = {
  searchParams: GreetingSearchParams;
};

export const generateMetadata = async ({
  searchParams,
}: GreetingsPageProps) => {
  const { occasion, name, message } = await readGreeting(searchParams);
  const { title: occasionTitle, language } = occasionTemplates[occasion];
  const isIndonesian = language === 'id';
  const title = `${isIndonesian ? 'Halo' : 'Hello'} ${name}, ${occasionTitle}`;
  const description = isIndonesian
    ? `${occasionTitle} Ucapan untuk ${name}`
    : `${occasionTitle} greetings for ${name}`;

  return createMetadata({
    title,
    description,
    ogImage: getOgImageUrl(title, message ?? undefined),
    ogImageAlt: `${description} og-image`,
  });
};

const GreetingsPage = async ({ searchParams }: GreetingsPageProps) => {
  const greeting = await readGreeting(searchParams);

  return (
    <GreetingsTemplate
      {...greeting}
      imageSrc={getTemplateImage(greeting.occasion)}
    />
  );
};

export default GreetingsPage;
