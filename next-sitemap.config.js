/** @type {import('next-sitemap').IConfig} */
const NextSitemapConfig = {
  siteUrl: 'https://gaas.sznm.dev',
  generateRobotsTxt: true,
  exclude: ['/greetings'],
};

module.exports = NextSitemapConfig;
