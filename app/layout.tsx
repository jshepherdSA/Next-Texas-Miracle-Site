import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { MotionProvider } from '@/components/motion-provider';
import { site } from '@/lib/content';
import './globals.css';

const arvo = localFont({
  variable: '--font-arvo',
  display: 'swap',
  src: [
    { path: './fonts/Arvo-Regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/Arvo-Bold.woff2', weight: '700', style: 'normal' },
  ],
});

const openSans = localFont({
  variable: '--font-open-sans',
  display: 'swap',
  src: [
    {
      path: './fonts/OpenSans-Variable.woff2',
      weight: '300 800',
      style: 'normal',
    },
    {
      path: './fonts/OpenSans-Italic-Variable.woff2',
      weight: '300 800',
      style: 'italic',
    },
  ],
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} | ${site.parent}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: site.name,
    description: site.description,
    siteName: site.name,
    type: 'website',
    locale: 'en_US',
  },
};

export const viewport: Viewport = {
  themeColor: '#25317b',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${arvo.variable} ${openSans.variable}`}>
      <body className="min-h-svh">
        <a
          href="#main"
          className="sr-only z-100 text-label font-bold text-on-action focus:not-sr-only focus:fixed! focus:top-4 focus:left-4 focus:rounded-full focus:bg-action focus:px-6 focus:py-3"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
