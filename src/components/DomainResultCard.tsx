'use client';

import React from 'react';
import { DomainResult, AvailabilityStatus } from '@/types/domain';
import { useI18n } from '@/i18n/context';

interface DomainResultCardProps {
  result: DomainResult;
}

const statusStyles: Record<AvailabilityStatus, {
  bgColor: string;
  textColor: string;
  borderColor: string;
  icon: React.ReactElement;
}> = {
  available: {
    bgColor: 'bg-green-50 dark:bg-green-900/20',
    textColor: 'text-green-700 dark:text-green-400',
    borderColor: 'border-green-200 dark:border-green-800',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
      </svg>
    ),
  },
  unavailable: {
    bgColor: 'bg-gray-50 dark:bg-gray-800/50',
    textColor: 'text-gray-500 dark:text-gray-400',
    borderColor: 'border-gray-200 dark:border-gray-700',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
      </svg>
    ),
  },
  premium: {
    bgColor: 'bg-purple-50 dark:bg-purple-900/20',
    textColor: 'text-purple-700 dark:text-purple-400',
    borderColor: 'border-purple-200 dark:border-purple-800',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ),
  },
  auction: {
    bgColor: 'bg-pink-50 dark:bg-pink-900/20',
    textColor: 'text-pink-700 dark:text-pink-400',
    borderColor: 'border-pink-200 dark:border-pink-800',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1.323l3.954 1.582 1.599-.8a1 1 0 01.894 1.79l-1.233.616 1.738 5.42a1 1 0 01-.285 1.05A3.989 3.989 0 0115 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.715-5.349L11 6.477V16h2a1 1 0 110 2H7a1 1 0 110-2h2V6.477L6.237 7.582l1.715 5.349a1 1 0 01-.285 1.05A3.989 3.989 0 015 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.738-5.42-1.233-.617a1 1 0 01.894-1.788l1.599.799L9 4.323V3a1 1 0 011-1z" clipRule="evenodd" />
      </svg>
    ),
  },
  reserved: {
    bgColor: 'bg-amber-50 dark:bg-amber-900/20',
    textColor: 'text-amber-700 dark:text-amber-400',
    borderColor: 'border-amber-200 dark:border-amber-800',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
      </svg>
    ),
  },
  unknown: {
    bgColor: 'bg-gray-50 dark:bg-gray-800/50',
    textColor: 'text-gray-500 dark:text-gray-400',
    borderColor: 'border-gray-200 dark:border-gray-700',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
      </svg>
    ),
  },
};

function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export default function DomainResultCard({ result }: DomainResultCardProps) {
  const { t } = useI18n();
  const config = statusStyles[result.status];
  const isClickable = result.status !== 'unavailable' && result.status !== 'unknown';
  const statusLabel = t(`status.${result.status}`);

  const price = result.price || result.premiumPrice || result.auctionPrice;

  return (
    <div
      className={`
        group p-4 rounded-xl border-2 transition-all duration-200
        ${config.bgColor} ${config.borderColor}
        ${isClickable ? 'hover:shadow-md hover:scale-[1.02] cursor-pointer' : 'opacity-60'}
      `}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className={config.textColor}>{config.icon}</span>
          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-lg">
              {result.name}
              <span className="text-blue-600 dark:text-blue-400">{result.tld}</span>
            </p>
            <p className={`text-sm ${config.textColor}`}>{statusLabel}</p>
          </div>
        </div>

        <div className="text-right">
          {price && (
            <p className={`font-bold text-lg ${
              result.status === 'available'
                ? 'text-green-600 dark:text-green-400'
                : result.status === 'premium'
                ? 'text-purple-600 dark:text-purple-400'
                : result.status === 'auction'
                ? 'text-pink-600 dark:text-pink-400'
                : 'text-gray-500'
            }`}>
              {formatPrice(price)}
              {result.status === 'auction' && (
                <span className="text-xs font-normal ml-1">~</span>
              )}
            </p>
          )}
          {result.status === 'available' && (
            <span className="text-xs text-gray-500 dark:text-gray-400">{t('price.perYear')}</span>
          )}
          {result.status === 'premium' && (
            <span className="text-xs text-purple-500 dark:text-purple-400">{t('price.premium')}</span>
          )}
          {result.status === 'auction' && (
            <span className="text-xs text-pink-500 dark:text-pink-400">{t('price.startingBid')}</span>
          )}
        </div>
      </div>
    </div>
  );
}
