'use client';

import { useState, useEffect, useCallback } from 'react';
import { validateDomainName, parseInput } from '@/lib/domain-validator';
import { SUPPORTED_TLDS } from '@/types/domain';
import { useI18n } from '@/i18n/context';

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading?: boolean;
  suggestions?: string[];
  onSuggestionClick?: (suggestion: string) => void;
}

export default function SearchBar({
  onSearch,
  isLoading = false,
  suggestions = [],
  onSuggestionClick,
}: SearchBarProps) {
  const { t } = useI18n();
  const [query, setQuery] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [errorParams, setErrorParams] = useState<Record<string, string>>({});
  const [isFocused, setIsFocused] = useState(false);

  const validateInput = useCallback((value: string) => {
    if (!value.trim()) {
      setError(null);
      setErrorParams({});
      return true;
    }

    const parsed = parseInput(value);
    const validation = validateDomainName(parsed.name);

    if (!validation.isValid) {
      setError(validation.error || null);
      setErrorParams(validation.errorParams || {});
      return false;
    }

    if (parsed.isFullDomain && parsed.tld && !SUPPORTED_TLDS.includes(parsed.tld)) {
      setError('error.unsupportedTld');
      setErrorParams({ tld: parsed.tld });
      return false;
    }

    setError(null);
    setErrorParams({});
    return true;
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      validateInput(query);
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [query, validateInput]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || !validateInput(query) || isLoading) return;
    onSearch(query.trim());
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    if (onSuggestionClick) {
      onSuggestionClick(suggestion);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div
          className={`
            relative flex items-center bg-white dark:bg-gray-900
            rounded-2xl shadow-lg border-2 transition-all duration-200
            ${isFocused ? 'border-blue-500 shadow-blue-100 dark:shadow-blue-900/20' : 'border-gray-200 dark:border-gray-700'}
            ${error ? 'border-red-400' : ''}
          `}
        >
          <div className="pl-5 pr-3 text-gray-400">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={t('search.placeholder')}
            className="flex-1 py-4 px-2 bg-transparent text-lg outline-none text-gray-900 dark:text-white placeholder-gray-400"
            disabled={isLoading}
            autoComplete="off"
            spellCheck={false}
          />
          <button
            type="submit"
            disabled={isLoading || !!error || !query.trim()}
            className={`
              mr-2 px-6 py-2.5 rounded-xl font-medium text-white
              transition-all duration-200 flex items-center gap-2
              ${
                isLoading || !!error || !query.trim()
                  ? 'bg-gray-300 dark:bg-gray-600 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 active:scale-95'
              }
            `}
          >
            {isLoading ? (
              <>
                <svg
                  className="animate-spin h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                {t('search.loading')}
              </>
            ) : (
              t('search.button')
            )}
          </button>
        </div>

        {error && (
          <p className="mt-2 text-sm text-red-500 flex items-center gap-1.5 pl-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            {t(error, errorParams)}
          </p>
        )}
      </form>

      {suggestions.length > 0 && (
        <div className="mt-4">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{t('search.suggestions')}</p>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => handleSuggestionClick(suggestion)}
                className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-800
                         text-gray-700 dark:text-gray-300 rounded-full
                         hover:bg-blue-100 dark:hover:bg-blue-900
                         hover:text-blue-700 dark:hover:text-blue-300
                         transition-colors duration-200"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
