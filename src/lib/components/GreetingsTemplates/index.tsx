import { Box, Grid, Heading, Image, Link, Text } from '@chakra-ui/react';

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
      {selectedOccasionTemplate.subTitle && (
        <Text>{selectedOccasionTemplate.subTitle}</Text>
      )}

      <Box
        animation="float 2s ease-in-out infinite alternate"
        _motionReduce={{ animation: 'none' }}
        display="flex"
        justifyContent="center"
      >
        <Image
          src={imageSrc}
          width={imageSize}
          height={imageSize}
          alt="illustration"
        />
      </Box>

      {selectedOccasionTemplate.assetSource &&
        (selectedOccasionTemplate.assetSource.url ? (
          <Link
            href={selectedOccasionTemplate.assetSource.url}
            target="_blank"
            rel="noopener noreferrer"
            fontSize="xs"
            justifyContent="center"
          >
            <span lang="en">
              Illustration by {selectedOccasionTemplate.assetSource.name}
            </span>
          </Link>
        ) : (
          <Text fontSize="xs">
            Illustration by {selectedOccasionTemplate.assetSource.name}
          </Text>
        ))}
    </Grid>
  );
};

/** The card arrives line by line. People open it once, so it can take a moment. */
const entrance = {
  '& > *': {
    animation: 'rise 400ms cubic-bezier(0.23, 1, 0.32, 1) backwards',
    _motionReduce: { animationName: 'fade-in' },
  },
  '& > :nth-child(2)': { animationDelay: '60ms' },
  '& > :nth-child(3)': { animationDelay: '140ms' },
  '& > :nth-child(4)': { animationDelay: '200ms' },
};

const GreetingsTemplate = ({
  occasion,
  name,
  message,
  from,
  imageSrc,
}: GreetingsTemplateProps) => {
  const { language } = occasionTemplates[occasion];
  const isIndonesian = language === 'id';

  return (
    <Grid lang={language} textAlign="center" gap={2} css={entrance}>
      {name && (
        <Text fontSize="lg">
          {isIndonesian ? 'Halo' : 'Hello'}{' '}
          <Text as="span" textTransform="capitalize" overflowWrap="anywhere">
            {name}
          </Text>
          ,
        </Text>
      )}

      <OccasionWrapper occasion={occasion} imageSrc={imageSrc} />

      {message && (
        <Text fontSize="sm" overflowWrap="anywhere">
          {message}
        </Text>
      )}

      {from && (
        <Box marginTop={4}>
          <Text fontSize="xs">{isIndonesian ? 'dari:' : 'from:'}</Text>
          <Text overflowWrap="anywhere">{from}</Text>
        </Box>
      )}
    </Grid>
  );
};

export default GreetingsTemplate;
