'use client';

import { DomainResult, PriceRange } from '@/types/domain';
import DomainResultCard from './DomainResultCard';
import { useI18n } from '@/i18n/context';

interface ResultListProps {
  results: DomainResult[];
  showAvailableOnly: boolean;
  priceRange: PriceRange;
}

export default function ResultList({
  results,
  showAvailableOnly,
  priceRange,
}: ResultListProps) {
  const { t } = useI18n();

  const filteredResults = results.filter((result) => {
    if (showAvailableOnly) {
      const availableStatuses = ['available', 'premium', 'auction'];
      if (!availableStatuses.includes(result.status)) {
        return false;
      }
    }

    const price = result.price || result.premiumPrice || result.auctionPrice;
    if (price) {
      if (price < priceRange.min || price > priceRange.max) {
        return false;
      }
    }

    return true;
  });

  if (results.length === 0) {
    return null;
  }

  if (filteredResults.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400">
          {t('results.noMatch')}
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {filteredResults.map((result) => (
        <DomainResultCard key={result.domain} result={result} />
      ))}
    </div>
  );
}

export function getFilteredCount(
  results: DomainResult[],
  showAvailableOnly: boolean,
  priceRange: PriceRange
): number {
  return results.filter((result) => {
    if (showAvailableOnly) {
      const availableStatuses = ['available', 'premium', 'auction'];
      if (!availableStatuses.includes(result.status)) {
        return false;
      }
    }

    const price = result.price || result.premiumPrice || result.auctionPrice;
    if (price) {
      if (price < priceRange.min || price > priceRange.max) {
        return false;
      }
    }

    return true;
  }).length;
}
