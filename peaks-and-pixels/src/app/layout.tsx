import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import './smooth-transitions.css';
import { ThemeProvider } from '@/components/theme-provider';
import { LoadingProvider } from '@/contexts/loading-context';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL('https://peaksandpixels.com'),
  title: {
    default: 'Peaks & Pixels | Mountain Photography Tours in North Macedonia',
    template: '%s | Peaks & Pixels'
  },
  description: 'Experience breathtaking mountain photography adventures across North Macedonia. Professional guided tours for sunrise, sunset, and multi-day expeditions. Book your adventure today!',
  keywords: [
    'mountain photography',
    'North Macedonia tours',
    'photography adventure',
    'sunrise tours',
    'sunset photography',
    'Mavrovo',
    'Lake Ohrid',
    'hiking tours',
    'adventure travel',
    'landscape photography'
  ],
  authors: [{ name: 'Peaks & Pixels' }],
  creator: 'Peaks & Pixels',
  publisher: 'Peaks & Pixels',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://peaksandpixels.com',
    siteName: 'Peaks & Pixels',
    title: 'Peaks & Pixels | Mountain Photography Tours',
    description: 'Experience breathtaking mountain photography adventures across North Macedonia',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Peaks & Pixels - Mountain Photography Tours',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Peaks & Pixels | Mountain Photography Tours',
    description: 'Experience breathtaking mountain photography adventures',
    creator: '@peaksandpixels',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  // icons: {
  //   icon: [
  //     { url: '/favicon.ico' },
  //     { url: '/icon-16x16.png', sizes: '16x16', type: 'image/png' },
  //     { url: '/icon-32x32.png', sizes: '32x32', type: 'image/png' },
  //   ],
  //   apple: [
  //     { url: '/apple-icon.png' },
  //   ],
  // },
  // manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable} data-scroll-behavior="smooth">
      <head>
        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <LoadingProvider>
            {children}
          </LoadingProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
