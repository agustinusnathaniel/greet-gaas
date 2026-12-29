import { SITE_URL } from 'lib/utils/createMetadata';
import type { MetadataRoute } from 'next';

const sitemap = (): MetadataRoute.Sitemap => [
  { url: SITE_URL },
  { url: `${SITE_URL}/create` },
];

export default sitemap;
