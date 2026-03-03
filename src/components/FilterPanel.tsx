'use client';

import { PriceRange } from '@/types/domain';
import { useI18n } from '@/i18n/context';

interface FilterPanelProps {
  showAvailableOnly: boolean;
  onShowAvailableOnlyChange: (value: boolean) => void;
  priceRange: PriceRange;
  onPriceRangeChange: (range: PriceRange) => void;
  onClearResults: () => void;
  resultCount: number;
  filteredCount: number;
}

export default function FilterPanel({
  showAvailableOnly,
  onShowAvailableOnlyChange,
  priceRange,
  onPriceRangeChange,
  onClearResults,
  resultCount,
  filteredCount,
}: FilterPanelProps) {
  const { t } = useI18n();

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow-md p-4 mb-6 border border-gray-200 dark:border-gray-700">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <div className="relative">
              <input
                type="checkbox"
                checked={showAvailableOnly}
                onChange={(e) => onShowAvailableOnlyChange(e.target.checked)}
                className="sr-only"
              />
              <div
                className={`w-10 h-6 rounded-full transition-colors duration-200 ${
                  showAvailableOnly ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white shadow-md transform transition-transform duration-200 absolute top-1 ${
                    showAvailableOnly ? 'translate-x-5' : 'translate-x-1'
                  }`}
                />
              </div>
            </div>
            <span className="text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
              {t('filter.availableOnly')}
            </span>
          </label>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500 dark:text-gray-400">{t('filter.price')}</span>
            <select
              value={`${priceRange.min}-${priceRange.max}`}
              onChange={(e) => {
                const [min, max] = e.target.value.split('-').map(Number);
                onPriceRangeChange({ min, max });
              }}
              className="text-sm bg-gray-100 dark:bg-gray-800 border-0 rounded-lg
                       px-3 py-1.5 text-gray-700 dark:text-gray-300
                       focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              <option value="0-9999">{t('filter.priceAll')}</option>
              <option value="0-15">{t('filter.priceUnder15')}</option>
              <option value="0-30">{t('filter.priceUnder30')}</option>
              <option value="0-50">{t('filter.priceUnder50')}</option>
              <option value="0-100">{t('filter.priceUnder100')}</option>
              <option value="100-9999">{t('filter.priceOver100')}</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {t('filter.showing', { filtered: filteredCount, total: resultCount })}
          </span>
          <button
            onClick={onClearResults}
            className="text-sm text-red-500 hover:text-red-600 dark:hover:text-red-400
                     flex items-center gap-1 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            {t('filter.clearResults')}
          </button>
        </div>
      </div>
    </div>
  );
}
