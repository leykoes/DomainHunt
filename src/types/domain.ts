export type AvailabilityStatus =
  | 'available'      // 등록 가능
  | 'unavailable'    // 등록 불가능 (이미 등록됨)
  | 'premium'        // 프리미엄 가격
  | 'auction'        // 옥션 참여 가능
  | 'reserved'       // 예약됨
  | 'unknown';       // 확인 불가

export interface DomainResult {
  domain: string;           // 전체 도메인 (예: example.com)
  tld: string;              // TLD (예: .com)
  name: string;             // 도메인 이름 (예: example)
  status: AvailabilityStatus;
  price?: number;           // 예상 등록 가격 (USD)
  premiumPrice?: number;    // 프리미엄 가격 (해당되는 경우)
  auctionPrice?: number;    // 옥션 시작 가격 (해당되는 경우)
  registrar?: string;       // 등록 대행사
}

export interface SearchResult {
  query: string;
  results: DomainResult[];
  timestamp: number;
}

export interface PriceRange {
  min: number;
  max: number;
}

// 기본 검색 시 조회할 인기 TLD 목록 (최대 50개 = Name.com API 배치 한도)
// 특정 TLD 검색 (예: myapp.photography)은 이 목록과 무관하게 Name.com이 지원하는 모든 TLD 사용 가능
export const TLD_CONFIG: Record<string, { priority: number; basePrice: number; category: string }> = {
  // Classic (5)
  'com':        { priority: 1,  basePrice: 13,  category: 'classic' },
  'net':        { priority: 2,  basePrice: 16,  category: 'classic' },
  'org':        { priority: 3,  basePrice: 7,   category: 'classic' },
  'info':       { priority: 4,  basePrice: 5,   category: 'classic' },
  'biz':        { priority: 5,  basePrice: 12,  category: 'classic' },

  // Tech (10)
  'io':         { priority: 6,  basePrice: 54,  category: 'tech' },
  'app':        { priority: 7,  basePrice: 18,  category: 'tech' },
  'dev':        { priority: 8,  basePrice: 17,  category: 'tech' },
  'ai':         { priority: 9,  basePrice: 180, category: 'tech' },
  'tech':       { priority: 10, basePrice: 14,  category: 'tech' },
  'cloud':      { priority: 11, basePrice: 40,  category: 'tech' },
  'digital':    { priority: 12, basePrice: 3,   category: 'tech' },
  'codes':      { priority: 13, basePrice: 12,  category: 'tech' },
  'software':   { priority: 14, basePrice: 20,  category: 'tech' },
  'systems':    { priority: 15, basePrice: 22,  category: 'tech' },

  // Business (10)
  'co':         { priority: 16, basePrice: 18,  category: 'business' },
  'store':      { priority: 17, basePrice: 3,   category: 'business' },
  'shop':       { priority: 18, basePrice: 3,   category: 'business' },
  'online':     { priority: 19, basePrice: 3,   category: 'business' },
  'site':       { priority: 20, basePrice: 3,   category: 'business' },
  'business':   { priority: 21, basePrice: 4,   category: 'business' },
  'agency':     { priority: 22, basePrice: 8,   category: 'business' },
  'solutions':  { priority: 23, basePrice: 6,   category: 'business' },
  'global':     { priority: 24, basePrice: 60,  category: 'business' },
  'pro':        { priority: 25, basePrice: 5,   category: 'business' },

  // Creative (5)
  'design':     { priority: 26, basePrice: 20,  category: 'creative' },
  'art':        { priority: 27, basePrice: 6,   category: 'creative' },
  'studio':     { priority: 28, basePrice: 22,  category: 'creative' },
  'blog':       { priority: 29, basePrice: 6,   category: 'creative' },
  'media':      { priority: 30, basePrice: 8,   category: 'creative' },

  // Personal (5)
  'me':         { priority: 31, basePrice: 13,  category: 'personal' },
  'life':       { priority: 32, basePrice: 3,   category: 'personal' },
  'live':       { priority: 33, basePrice: 4,   category: 'personal' },
  'fun':        { priority: 34, basePrice: 5,   category: 'personal' },
  'world':      { priority: 35, basePrice: 6,   category: 'personal' },

  // Community (5)
  'club':       { priority: 36, basePrice: 7,   category: 'community' },
  'social':     { priority: 37, basePrice: 12,  category: 'community' },
  'team':       { priority: 38, basePrice: 8,   category: 'community' },
  'network':    { priority: 39, basePrice: 8,   category: 'community' },
  'news':       { priority: 40, basePrice: 18,  category: 'community' },

  // Country codes (5)
  'us':         { priority: 41, basePrice: 8,   category: 'country' },
  'uk':         { priority: 42, basePrice: 10,  category: 'country' },
  'ca':         { priority: 43, basePrice: 17,  category: 'country' },
  'de':         { priority: 44, basePrice: 20,  category: 'country' },
  'xyz':        { priority: 45, basePrice: 2,   category: 'country' },

  // Other popular (5)
  'space':      { priority: 46, basePrice: 5,   category: 'generic' },
  'one':        { priority: 47, basePrice: 31,  category: 'generic' },
  'email':      { priority: 48, basePrice: 10,  category: 'generic' },
  'work':       { priority: 49, basePrice: 3,   category: 'generic' },
  'top':        { priority: 50, basePrice: 15,  category: 'generic' },
};

export const SUPPORTED_TLDS = Object.keys(TLD_CONFIG);
