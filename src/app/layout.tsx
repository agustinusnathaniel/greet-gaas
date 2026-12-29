import { Provider } from 'lib/components/ui/provider';
import Layout from 'lib/layout';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

const APP_NAME = 'Greetings as a Service (GaaS)';

export const metadata: Metadata = {
  applicationName: APP_NAME,
  appleWebApp: { capable: true, statusBarStyle: 'default', title: APP_NAME },
  formatDetection: { telephone: false },
  icons: { shortcut: 'https://sznm.dev/app_icons/greet-gaas.svg' },
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  minimumScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
};

const RootLayout = ({ children }: { children: ReactNode }) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Provider>
          <Layout>{children}</Layout>
        </Provider>
      </body>
    </html>
  );
};

export default RootLayout;
