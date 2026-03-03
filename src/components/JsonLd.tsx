export default function JsonLd() {
  const webApplication = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'DomainHunt',
    url: 'https://domainhunt.is-ready.app',
    description: 'Check domain availability instantly. Search 50+ TLDs at once, compare prices, and find your perfect domain name.',
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    inLanguage: ['en', 'ko', 'es', 'zh', 'fr', 'it', 'ar', 'hi'],
    featureList: [
      'Search 50+ TLDs simultaneously',
      'Real-time domain availability checking',
      'Price comparison across registrars',
      'Premium and auction domain detection',
      'Multi-language support (8 languages)',
    ],
  };

  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'DomainHunt',
    url: 'https://domainhunt.is-ready.app',
    logo: 'https://domainhunt.is-ready.app/icon-512.png',
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'DomainHunt',
    url: 'https://domainhunt.is-ready.app',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://domainhunt.is-ready.app/?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webApplication) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  );
}
