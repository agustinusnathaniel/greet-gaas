import { Box, Grid, Heading, Image, Link, Text } from '@chakra-ui/react';
import MotionBox from 'lib/components/MotionBox';
import Meta, { getOgImageUrl } from 'lib/layout/Meta';

import { occasionTemplates } from './templates';
import type { GreetingsTemplateProps } from './types';

type OccasionWrapperProps = Pick<
  GreetingsTemplateProps,
  'occasion' | 'imageSrc'
>;

const imageSize = {
  base: 200,
  sm: 300,
};

const OccasionWrapper = ({ occasion, imageSrc }: OccasionWrapperProps) => {
  const selectedOccasionTemplate = occasionTemplates[occasion];

  return (
    <Grid gap={4} marginX={[0, 16, 32]} marginBottom={8}>
      <Heading fontFamily="heading" size="3xl">
        {selectedOccasionTemplate.title}
      </Heading>

      <MotionBox
        animate={{ y: 20 }}
        transition={{ repeat: Infinity, duration: 2, repeatType: 'reverse' }}
        display="flex"
        justifyContent="center"
      >
        <Image
          src={imageSrc}
          width={imageSize}
          height={imageSize}
          alt="illustration"
        />
      </MotionBox>

      {selectedOccasionTemplate.assetSource &&
        (selectedOccasionTemplate.assetSource.url ? (
          <Link
            href={selectedOccasionTemplate.assetSource.url}
            target="_blank"
            rel="noopener noreferrer"
            fontSize="xs"
            justifyContent="center"
          >
            Illustration by {selectedOccasionTemplate.assetSource.name}
          </Link>
        ) : (
          <Text fontSize="xs">
            Illustration by {selectedOccasionTemplate.assetSource.name}
          </Text>
        ))}
    </Grid>
  );
};

const GreetingsTemplate = ({
  occasion,
  name,
  message,
  from,
  imageSrc,
}: GreetingsTemplateProps) => {
  const selectedOccasionTemplate = occasionTemplates[occasion];

  const greetingTitle = name
    ? `Hello ${name}, ${selectedOccasionTemplate.title}`
    : selectedOccasionTemplate.title;
  const description = name
    ? `${selectedOccasionTemplate.title} greetings for ${name}`
    : `${selectedOccasionTemplate.title} greetings`;

  return (
    <>
      <Meta
        title={greetingTitle}
        description={description}
        ogImage={getOgImageUrl(greetingTitle, message ?? undefined)}
        ogImageAlt={`${description} og-image`}
      />
      <Grid textAlign="center" gap={2}>
        {name && (
          <Text fontSize="lg">
            Hello{' '}
            <Text as="span" textTransform="capitalize">
              {name}
            </Text>
            ,
          </Text>
        )}

        <OccasionWrapper occasion={occasion} imageSrc={imageSrc} />

        {message && <Text fontSize="sm">{message}</Text>}

        {from && (
          <Box marginTop={4}>
            <Text fontSize="xs">from:</Text>
            <Text>{from}</Text>
          </Box>
        )}
      </Grid>
    </>
  );
};

export default GreetingsTemplate;
