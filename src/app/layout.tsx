import type { Metadata } from "next";
import { I18nProvider } from "@/i18n/context";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL('https://domainhunt.com'),
  title: {
    default: 'DomainHunt - Fast & Powerful Domain Search',
    template: '%s | DomainHunt',
  },
  description: 'Check domain availability quickly. Search 20+ TLDs simultaneously, compare prices, and find your perfect domain.',
  keywords: ['domain search', 'domain availability', 'domain registration', 'TLD', '.com', '.io', '.app', '.ai'],
  authors: [{ name: 'DomainHunt' }],
  creator: 'DomainHunt',
  publisher: 'DomainHunt',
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
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['ko_KR', 'es_ES', 'zh_CN', 'fr_FR', 'it_IT', 'ar_SA', 'hi_IN'],
    url: 'https://domainhunt.com',
    siteName: 'DomainHunt',
    title: 'DomainHunt - Fast & Powerful Domain Search',
    description: 'Check domain availability quickly. Search 20+ TLDs simultaneously and compare prices.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'DomainHunt - Domain Search',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DomainHunt - Fast & Powerful Domain Search',
    description: 'Check domain availability quickly.',
    images: ['/og-image.png'],
    creator: '@domainhunt',
  },
  verification: {
    google: 'google-site-verification-code',
  },
  alternates: {
    canonical: 'https://domainhunt.com',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#2563eb" />
      </head>
      <body className="antialiased min-h-screen">
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
