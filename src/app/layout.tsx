import type { Metadata } from "next";
import { I18nProvider } from "@/i18n/context";
import JsonLd from "@/components/JsonLd";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL('https://domainhunt.com'),
  title: {
    default: 'DomainHunt - Fast & Powerful Domain Search',
    template: '%s | DomainHunt',
  },
  description: 'Check domain availability instantly. Search 50+ TLDs simultaneously, compare prices, and find your perfect domain name.',
  keywords: [
    'domain search', 'domain availability', 'domain registration',
    'domain name checker', 'bulk domain search', 'TLD search',
    '.com', '.net', '.io', '.app', '.dev', '.ai',
    'premium domains', 'domain price comparison',
  ],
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
    description: 'Check domain availability instantly. Search 50+ TLDs simultaneously and compare prices.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DomainHunt - Fast & Powerful Domain Search',
    description: 'Check domain availability instantly. Search 50+ TLDs at once.',
    creator: '@domainhunt',
  },
  verification: {
    google: 'google-site-verification-code',
  },
  alternates: {
    canonical: 'https://domainhunt.com',
    languages: {
      'en': 'https://domainhunt.com',
      'ko': 'https://domainhunt.com',
      'es': 'https://domainhunt.com',
      'zh': 'https://domainhunt.com',
      'fr': 'https://domainhunt.com',
      'it': 'https://domainhunt.com',
      'ar': 'https://domainhunt.com',
      'hi': 'https://domainhunt.com',
      'x-default': 'https://domainhunt.com',
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#2563eb" />
      </head>
      <body className="antialiased min-h-screen">
        <JsonLd />
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
