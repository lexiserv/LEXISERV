import type {Metadata} from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import GoogleAnalyticsLoader from '@/components/GoogleAnalyticsLoader';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'LEXISERV | Premium Legal Documentation & Compliance Platform',
  description: 'Pro, affordable and reliable legal documentation, registration, and compliance services for individuals, businesses and NRI clients across India.',
  metadataBase: new URL('https://lexiserv.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'LEXISERV | Premium Legal Documentation & Compliance Platform',
    description: 'Simplifying documentation, registrations and Indian/NRI compliance with transparency, speed, and premium support.',
    url: 'https://lexiserv.com',
    siteName: 'LEXISERV',
    images: [
      {
        url: 'https://picsum.photos/seed/lexiserv/1200/630',
        width: 1200,
        height: 630,
        alt: 'LEXISERV Compliance Hub',
      }
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LEXISERV | Premium Legal Documentation & Compliance Platform',
    description: 'Simplifying documentation, registrations and Indian/NRI compliance.',
    images: ['https://picsum.photos/seed/lexiserv/1200/630'],
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${spaceGrotesk.variable}`}>
       <body suppressHydrationWarning className="bg-brand-dark text-brand-gray-light antialiased selection:bg-brand-gold/20 selection:text-white">
        {children}
        <GoogleAnalyticsLoader />
      </body>
    </html>
  );
}
