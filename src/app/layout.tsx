
import type { Metadata } from 'next';
import './globals.css';
import localFont from 'next/font/local';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/components/theme-provider';
import { cn } from '@/lib/utils';
import { Analytics } from '@vercel/analytics/react';

// Local fallback fonts, used as CSS variable base during build.
// Fraunces + Inter are loaded via Google Fonts <link> in <head> and
// override these via CSS custom properties in globals.css.
const fontHeadline = localFont({
  src: [
    { path: '../../public/fonts/Ananias.ttf', weight: '400', style: 'normal' },
    { path: '../../public/fonts/Ananias Bold.ttf', weight: '700', style: 'normal' },
  ],
  variable: '--font-headline-fb',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
});

const fontBody = localFont({
  src: [{ path: '../../public/fonts/Ananias.ttf', weight: '400', style: 'normal' }],
  variable: '--font-body-fb',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:9002'),
  title: 'Rich Bartlett | Product and UX Designer',
  description:
    'Portfolio of Rich Bartlett, a product and UX designer in Adelaide, Australia, with a background in learning design. Research, prototyping and accessible digital products that people can actually use.',
  // Tab/app icons come from the app/ file convention (favicon.ico, icon0.svg,
  // icon1.png, apple-icon.png): Next emits the <link> tags for them.
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="msvalidate.01" content="F0DB3F2938BA0B6100F08D7C9110118C" />
        <meta name="msapplication-TileColor" content="#1A3C34" />
        <meta name="theme-color" content="#FAFAF8" />
        <meta name="apple-mobile-web-app-title" content="Rich Bartlett" />
        {/* Fraunces + Inter loaded via Google Fonts, overrides CSS fallback vars */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300..700&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={cn(
          'min-h-screen bg-background font-body antialiased',
          fontBody.variable,
          fontHeadline.variable
        )}
      >
        <ThemeProvider>
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <Toaster />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
