import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV === 'development';

const projectsListUrl = process.env.NEXT_PUBLIC_PROJECTS_LIST_URL;
const projectsListOrigin = projectsListUrl
  ? new URL(projectsListUrl).origin
  : '';

// Inline scripts stay allowed because next-themes sets the theme before first
// paint and nonces would force the static pages to render on every request.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data: https:",
  `connect-src 'self' ${projectsListOrigin}${isDev ? ' ws:' : ''}`.trim(),
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Nothing uses next/image, so the optimizer endpoint is only attack surface.
  images: { unoptimized: true },
  headers: async () => [
    {
      source: '/:path*',
      headers: [
        { key: 'Content-Security-Policy', value: contentSecurityPolicy },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        {
          key: 'Permissions-Policy',
          value: 'camera=(), microphone=(), geolocation=()',
        },
      ],
    },
    {
      source: '/:path*.svg',
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=86400, stale-while-revalidate=2592000',
        },
      ],
    },
    {
      // Greetings are personal, so keep shared links out of search results.
      source: '/greetings/:path*',
      headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
    },
  ],
};

export default nextConfig;
