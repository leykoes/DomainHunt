import { DomainResult, AvailabilityStatus, TLD_CONFIG, DEFAULT_TLDS, EXTENDED_TLDS, LOAD_MORE_SIZE } from '@/types/domain';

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

/**
 * Name.com API에 도메인 배치 요청
 * @throws Error('RATE_LIMIT') on HTTP 429
 */
async function fetchBatch(domainNames: string[], auth: string): Promise<NameComResult[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(NAMECOM_API, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ domainNames }),
    });

    clearTimeout(timer);

    if (res.status === 429) {
      throw new Error('RATE_LIMIT');
    }

    if (!res.ok) {
      const body = await res.text().catch(() => '');
      throw new Error(`Name.com API error: ${res.status} ${body}`);
    }

    const data = await res.json();
    return data.results || [];
  } catch (err) {
    clearTimeout(timer);
    throw err;
  }
}

/**
 * 도메인 검색 (페이지네이션 지원)
 *
 * @param name - 검색할 도메인 이름 (예: "myapp")
 * @param priorityTld - 우선 표시할 TLD (예: "io") — 사용자가 myapp.io 형태로 입력 시
 * @param page - 페이지 번호 (0: 기본 20개, 1+: 추가 30개씩)
 * @returns { results, hasMore, totalTlds }
 */
export async function searchDomains(
  name: string,
  priorityTld?: string,
  page: number = 0,
): Promise<{ results: DomainResult[]; hasMore: boolean; totalTlds: number }> {
  const username = process.env.NAMECOM_USERNAME;
  const token = process.env.NAMECOM_TOKEN;

  if (!username || !token) {
    throw new Error('NAMECOM_CREDENTIALS_MISSING');
  }

  // 페이지별 TLD 결정
  let tldsToCheck: string[];

  if (page === 0) {
    // 기본 검색: 20개 TLD
    tldsToCheck = [...DEFAULT_TLDS];
  } else {
    // Load More: EXTENDED_TLDS에서 30개씩
    const start = (page - 1) * LOAD_MORE_SIZE;
    tldsToCheck = EXTENDED_TLDS.slice(start, start + LOAD_MORE_SIZE);
  }

  // 우선 TLD 처리 (page 0에서만)
  if (page === 0 && priorityTld) {
    // 기본 목록에 있으면 제거 후 맨 앞에
    const idx = tldsToCheck.indexOf(priorityTld);
    if (idx !== -1) {
      tldsToCheck.splice(idx, 1);
    }
    tldsToCheck.unshift(priorityTld);
  }

  if (tldsToCheck.length === 0) {
    return { results: [], hasMore: false, totalTlds: DEFAULT_TLDS.length + EXTENDED_TLDS.length };
  }

  const domainNames = tldsToCheck.map(tld => `${name}.${tld}`);
  const auth = Buffer.from(`${username}:${token}`).toString('base64');

  // Name.com API 배치 한도 50개 → 분할 (30개라 보통 1회)
  const BATCH_SIZE = 50;
  const allResults: NameComResult[] = [];

  for (let i = 0; i < domainNames.length; i += BATCH_SIZE) {
    const batch = domainNames.slice(i, i + BATCH_SIZE);
    const results = await fetchBatch(batch, auth);
    allResults.push(...results);
  }

  // Map API results
  const domainResults = allResults.map(mapResult);

  // Add 'unknown' for any TLDs missing from response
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

  // Sort: priority TLD first, then by config priority, then alphabetical
  domainResults.sort((a, b) => {
    const tldA = a.tld.replace('.', '');
    const tldB = b.tld.replace('.', '');

    if (priorityTld) {
      if (tldA === priorityTld) return -1;
      if (tldB === priorityTld) return 1;
    }

    const priorityA = TLD_CONFIG[tldA]?.priority || 999;
    const priorityB = TLD_CONFIG[tldB]?.priority || 999;
    if (priorityA !== priorityB) return priorityA - priorityB;
    return tldA.localeCompare(tldB);
  });

  // hasMore 계산
  const totalExtendedPages = Math.ceil(EXTENDED_TLDS.length / LOAD_MORE_SIZE);
  const hasMore = page < totalExtendedPages;
  const totalTlds = DEFAULT_TLDS.length + EXTENDED_TLDS.length;

  return { results: domainResults, hasMore, totalTlds };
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
