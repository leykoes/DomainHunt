import type { Metadata } from "next";
import { I18nProvider } from "@/i18n/context";
import JsonLd from "@/components/JsonLd";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL('https://domainhunt.is-ready.app'),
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
    url: 'https://domainhunt.is-ready.app',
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
    canonical: 'https://domainhunt.is-ready.app',
    languages: {
      'en': 'https://domainhunt.is-ready.app',
      'ko': 'https://domainhunt.is-ready.app',
      'es': 'https://domainhunt.is-ready.app',
      'zh': 'https://domainhunt.is-ready.app',
      'fr': 'https://domainhunt.is-ready.app',
      'it': 'https://domainhunt.is-ready.app',
      'ar': 'https://domainhunt.is-ready.app',
      'hi': 'https://domainhunt.is-ready.app',
      'x-default': 'https://domainhunt.is-ready.app',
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
