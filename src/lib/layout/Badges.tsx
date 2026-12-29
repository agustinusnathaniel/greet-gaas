import { Grid, Image, Link } from '@chakra-ui/react';

const badgeUrl = (theme: 'light' | 'dark') =>
  `https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=279696&theme=${theme}`;

const badgeProps = {
  alt: 'GaaS - Greetings as a Service | Product Hunt',
  height: { base: '32px', md: '40px' },
  loading: 'lazy',
} as const;

// CSS picks the badge because the server cannot know the theme, and React does
// not correct a mismatched src while hydrating.
const Badges = () => {
  return (
    <Grid width="full" gap={2} marginY={2}>
      <Link
        href="https://www.producthunt.com/posts/gaas?utm_source=badge-featured&utm_medium=badge&utm_souce=badge-gaas"
        target="_blank"
        margin={['auto', 'auto', '0 0 0 auto']}
      >
        <Image
          src={badgeUrl('light')}
          _dark={{ display: 'none' }}
          {...badgeProps}
        />
        <Image
          src={badgeUrl('dark')}
          _light={{ display: 'none' }}
          {...badgeProps}
        />
      </Link>
    </Grid>
  );
};

export default Badges;
