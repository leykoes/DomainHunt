import { DomainResult, AvailabilityStatus, TLD_CONFIG, SUPPORTED_TLDS } from '@/types/domain';

/**
 * Domain availability service using Name.com API.
 *
 * Requires environment variables:
 *   NAMECOM_USERNAME - Name.com account username
 *   NAMECOM_TOKEN    - Name.com API token
 *
 * Get API credentials (free):
 *   1. Create account at https://www.name.com
 *   2. Go to Account → API Token Management
 *   3. Generate a token
 */

const NAMECOM_API = 'https://api.name.com/core/v1/domains:checkAvailability';
const TIMEOUT_MS = 15000;

interface NameComResult {
  domainName: string;
  sld: string;
  tld: string;
  purchasable: boolean;
  premium?: boolean;
  purchasePrice?: number;
  renewalPrice?: number;
  purchaseType?: string;
  reason?: string;
}

function mapResult(r: NameComResult): DomainResult {
  let status: AvailabilityStatus;

  if (!r.purchasable) {
    status = 'unavailable';
  } else if (r.premium) {
    status = 'premium';
  } else if (r.purchaseType?.startsWith('aftermarket')) {
    status = 'auction';
  } else {
    status = 'available';
  }

  return {
    domain: r.domainName,
    tld: `.${r.tld}`,
    name: r.sld,
    status,
    ...(status === 'available' && r.purchasePrice != null
      ? { price: Math.round(r.purchasePrice) }
      : {}),
    ...(status === 'premium' && r.purchasePrice != null
      ? { premiumPrice: Math.round(r.purchasePrice) }
      : {}),
    ...(status === 'auction' && r.purchasePrice != null
      ? { auctionPrice: Math.round(r.purchasePrice) }
      : {}),
  };
}

export async function searchDomains(
  name: string,
  priorityTld?: string,
): Promise<DomainResult[]> {
  const username = process.env.NAMECOM_USERNAME;
  const token = process.env.NAMECOM_TOKEN;

  if (!username || !token) {
    throw new Error('NAMECOM_CREDENTIALS_MISSING');
  }

  const tldsToCheck = [...SUPPORTED_TLDS];
  if (priorityTld) {
    if (tldsToCheck.includes(priorityTld)) {
      tldsToCheck.splice(tldsToCheck.indexOf(priorityTld), 1);
    }
    // 항상 우선 TLD를 맨 앞에 (기본 목록에 없는 TLD도 포함)
    tldsToCheck.unshift(priorityTld);
  }

  const domainNames = tldsToCheck.map(tld => `${name}.${tld}`);

  try {
    const auth = Buffer.from(`${username}:${token}`).toString('base64');

    // Name.com API는 한 번에 50개까지만 가능 → 배치 처리
    const BATCH_SIZE = 50;
    const allResults: NameComResult[] = [];

    for (let i = 0; i < domainNames.length; i += BATCH_SIZE) {
      const batch = domainNames.slice(i, i + BATCH_SIZE);
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

      const res = await fetch(NAMECOM_API, {
        method: 'POST',
        signal: controller.signal,
        headers: {
          Authorization: `Basic ${auth}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ domainNames: batch }),
      });

      clearTimeout(timer);

      if (!res.ok) {
        const body = await res.text().catch(() => '');
        throw new Error(`Name.com API error: ${res.status} ${body}`);
      }

      const data = await res.json();
      allResults.push(...(data.results || []));
    }

    const results: NameComResult[] = allResults;

    // Map API results
    const domainResults = results.map(mapResult);

    // Add 'unknown' for any TLDs missing from the response
    const returnedDomains = new Set(domainResults.map(r => r.domain));
    for (const domain of domainNames) {
      if (!returnedDomains.has(domain)) {
        const [sld, ...tldParts] = domain.split('.');
        const tld = tldParts.join('.');
        domainResults.push({
          domain,
          tld: `.${tld}`,
          name: sld,
          status: 'unknown',
        });
      }
    }

    // Sort: priority TLD first, then by TLD_CONFIG priority
    domainResults.sort((a, b) => {
      const tldA = a.tld.replace('.', '');
      const tldB = b.tld.replace('.', '');

      if (priorityTld) {
        if (tldA === priorityTld) return -1;
        if (tldB === priorityTld) return 1;
      }

      const priorityA = TLD_CONFIG[tldA]?.priority || 999;
      const priorityB = TLD_CONFIG[tldB]?.priority || 999;
      return priorityA - priorityB;
    });

    return domainResults;
  } catch (err) {
    throw err;
  }
}

export function generateSuggestions(query: string): string[] {
  const suggestions: string[] = [];
  const baseWord = query.toLowerCase().replace(/[^a-z0-9]/g, '');

  if (baseWord.length < 2) return suggestions;

  const prefixes = ['get', 'my', 'the', 'go', 'try', 'use', 'hey'];
  prefixes.forEach(prefix => {
    if (!baseWord.startsWith(prefix)) {
      suggestions.push(`${prefix}${baseWord}`);
    }
  });

  const suffixes = ['app', 'hq', 'io', 'hub', 'lab', 'now', 'pro'];
  suffixes.forEach(suffix => {
    if (!baseWord.endsWith(suffix)) {
      suggestions.push(`${baseWord}${suffix}`);
    }
  });

  suggestions.push(`${baseWord}s`);
  suggestions.push(`${baseWord}123`);
  suggestions.push(`${baseWord}24`);

  return [...new Set(suggestions)].slice(0, 8);
}
