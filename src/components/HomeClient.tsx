'use client';

import { useState, useCallback, useEffect } from 'react';
import SearchBar from '@/components/SearchBar';
import FilterPanel from '@/components/FilterPanel';
import ResultList, { getFilteredCount } from '@/components/ResultList';
import { DomainResult, PriceRange } from '@/types/domain';
import { useI18n } from '@/i18n/context';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function HomeClient() {
  const { t } = useI18n();
  const [mounted, setMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<DomainResult[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [searchedQueries, setSearchedQueries] = useState<string[]>([]);
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);
  const [priceRange, setPriceRange] = useState<PriceRange>({ min: 0, max: 9999 });
  const [error, setError] = useState<string | null>(null);
  const [errorParams, setErrorParams] = useState<Record<string, string>>({});

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSearch = useCallback(async (query: string) => {
    if (searchedQueries.includes(query.toLowerCase())) {
      return;
    }

    setIsLoading(true);
    setError(null);
    setErrorParams({});

    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'error.search');
        setErrorParams(data.errorParams || {});
        return;
      }

      setResults((prev) => {
        const existingDomains = new Set(prev.map((r) => r.domain));
        const newResults = data.results.filter(
          (r: DomainResult) => !existingDomains.has(r.domain)
        );
        return [...newResults, ...prev];
      });

      setSuggestions(data.suggestions || []);
      setSearchedQueries((prev) => [...prev, query.toLowerCase()]);
    } catch {
      setError('error.network');
    } finally {
      setIsLoading(false);
    }
  }, [searchedQueries]);

  const handleClearResults = useCallback(() => {
    setResults([]);
    setSuggestions([]);
    setSearchedQueries([]);
    setError(null);
    setErrorParams({});
  }, []);

  const filteredCount = getFilteredCount(results, showAvailableOnly, priceRange);

  return (
    <>
      {/* Language Switcher */}
      <div className="fixed top-4 end-4 z-50">
        <LanguageSwitcher />
      </div>

      {/* Hero Section - replaces server-rendered static content after hydration */}
      <section className={`
        transition-all duration-500 ease-out
        ${results.length > 0 ? 'py-8' : 'py-20 sm:py-32'}
      `}>
        <div className="container mx-auto px-4">
          <div className={`
            text-center mb-8 transition-all duration-500
            ${results.length > 0 ? 'scale-90' : ''}
          `}>
            <h1 className={`
              font-bold text-gray-900 dark:text-white mb-3
              transition-all duration-500
              ${results.length > 0 ? 'text-2xl sm:text-3xl' : 'text-4xl sm:text-5xl lg:text-6xl'}
            `}>
              <span className="text-blue-600">Domain</span>Hunt
            </h1>
            <p className={`
              text-gray-600 dark:text-gray-400 max-w-2xl mx-auto
              transition-all duration-500
              ${results.length > 0 ? 'text-sm' : 'text-lg sm:text-xl'}
            `}>
              {results.length > 0
                ? t('hero.subtitleWithResults')
                : t('hero.subtitle')}
            </p>
          </div>

          <SearchBar
            onSearch={handleSearch}
            isLoading={isLoading}
            suggestions={suggestions}
            onSuggestionClick={handleSearch}
          />

          {error && (
            <div className="max-w-2xl mx-auto mt-4 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
              <p className="text-red-600 dark:text-red-400 text-center">{t(error, errorParams)}</p>
            </div>
          )}

          {results.length === 0 && !isLoading && (
            <div className="max-w-2xl mx-auto mt-12 text-center">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                  <div className="text-2xl mb-2">🔍</div>
                  <p className="text-gray-600 dark:text-gray-400">{t('features.searchTlds')}</p>
                </div>
                <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                  <div className="text-2xl mb-2">💰</div>
                  <p className="text-gray-600 dark:text-gray-400">{t('features.realtimePrice')}</p>
                </div>
                <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                  <div className="text-2xl mb-2">⚡</div>
                  <p className="text-gray-600 dark:text-gray-400">{t('features.fastSearch')}</p>
                </div>
                <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                  <div className="text-2xl mb-2">✨</div>
                  <p className="text-gray-600 dark:text-gray-400">{t('features.smartSuggestions')}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Results Section */}
      {results.length > 0 && (
        <section className="pb-12">
          <div className="container mx-auto px-4">
            <FilterPanel
              showAvailableOnly={showAvailableOnly}
              onShowAvailableOnlyChange={setShowAvailableOnly}
              priceRange={priceRange}
              onPriceRangeChange={setPriceRange}
              onClearResults={handleClearResults}
              resultCount={results.length}
              filteredCount={filteredCount}
            />

            {searchedQueries.length > 0 && (
              <div className="mb-4 flex flex-wrap gap-2 items-center">
                <span className="text-sm text-gray-500 dark:text-gray-400">{t('results.searchedTerms')}</span>
                {searchedQueries.map((q) => (
                  <span
                    key={q}
                    className="px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full"
                  >
                    {q}
                  </span>
                ))}
              </div>
            )}

            <ResultList
              results={results}
              showAvailableOnly={showAvailableOnly}
              priceRange={priceRange}
            />
          </div>
        </section>
      )}

      {/* Footer - i18n version */}
      {mounted && (
        <footer className="py-8 border-t border-gray-200 dark:border-gray-800">
          <div className="container mx-auto px-4 text-center text-sm text-gray-500 dark:text-gray-400">
            <p>{t('footer.tagline')}</p>
            <p className="mt-1">{t('footer.supportedTlds')}</p>
          </div>
        </footer>
      )}
    </>
  );
}
