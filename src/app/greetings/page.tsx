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
  const occasionTitle = occasionTemplates[occasion].title;
  const title = `Hello ${name}, ${occasionTitle}`;
  const description = `${occasionTitle} greetings for ${name}`;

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
