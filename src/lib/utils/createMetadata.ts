import type { Metadata } from 'next';

type MetadataInput = {
  title?: string;
  description?: string;
  ogImage?: string;
  ogImageAlt?: string;
  /** Omit on greeting pages: scrapers that follow og:url would preview another page. */
  path?: string;
};

export const SITE_URL = 'https://gaas.sznm.dev';
const DEFAULT_TITLE = 'GaaS';
const DEFAULT_DESCRIPTION = 'Greetings as a Service';
const DEFAULT_OG_IMAGE_ALT = 'gaas.sznm.dev og-image';

export const getOgImageUrl = (
  heading: string,
  text = `${DEFAULT_DESCRIPTION} | ${SITE_URL}`,
) =>
  `https://og.sznm.dev/api/generate?${new URLSearchParams({
    heading,
    text,
    template: 'color',
    center: 'true',
  })}`;

export const createMetadata = ({
  title,
  description = DEFAULT_DESCRIPTION,
  ogImage = getOgImageUrl(DEFAULT_TITLE),
  ogImageAlt = DEFAULT_OG_IMAGE_ALT,
  path,
}: MetadataInput): Metadata => {
  const fullTitle = title ? `${title} | Greetings as a Service` : DEFAULT_TITLE;
  const canonical = path && `${SITE_URL}${path}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical },
    openGraph: {
      url: canonical,
      title: fullTitle,
      description,
      images: { url: ogImage, alt: ogImageAlt },
      siteName: 'GaaS',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      creator: '@sozonome',
      title: fullTitle,
      description,
      images: ogImage,
    },
  };
};
