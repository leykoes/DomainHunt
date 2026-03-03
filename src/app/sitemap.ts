import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://domainhunt.is-ready.app';
  const languages = ['en', 'ko', 'es', 'zh', 'fr', 'it', 'ar', 'hi'];

  const languageAlternates = Object.fromEntries([
    ...languages.map((lang) => [lang, baseUrl]),
    ['x-default', baseUrl],
  ]);

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
      alternates: {
        languages: languageAlternates,
      },
    },
  ];
}
