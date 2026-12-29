import Head from 'next/head';

export type MetaProps = {
  title?: string;
  description?: string;
  ogImage?: string;
  ogImageAlt?: string;
  /** Omit on greeting pages: scrapers that follow og:url would preview another page. */
  path?: string;
};

const SITE_URL = 'https://gaas.sznm.dev';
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

const Meta = ({
  title,
  description = DEFAULT_DESCRIPTION,
  ogImage = getOgImageUrl(DEFAULT_TITLE),
  ogImageAlt = DEFAULT_OG_IMAGE_ALT,
  path,
}: MetaProps) => {
  const fullTitle = title ? `${title} | Greetings as a Service` : DEFAULT_TITLE;
  const canonical = path && `${SITE_URL}${path}`;
  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {canonical && <link rel="canonical" href={canonical} />}
      {canonical && <meta property="og:url" content={canonical} />}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content={ogImageAlt} />
      <meta property="og:site_name" content="GaaS" />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content="@sozonome" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Head>
  );
};

export default Meta;
