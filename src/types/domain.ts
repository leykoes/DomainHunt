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

// 기본 검색: 가장 인기 있는 20개 TLD (API 1회 호출)
export const DEFAULT_TLDS: string[] = [
  'com', 'net', 'org', 'io', 'co',
  'app', 'dev', 'ai', 'me', 'xyz',
  'tech', 'site', 'online', 'store', 'cloud',
  'info', 'biz', 'pro', 'shop', 'design',
];

// Load More: 추가 TLD 목록 (30개씩 로드, Name.com 지원 전체)
export const EXTENDED_TLDS: string[] = [
  'art', 'studio', 'blog', 'media', 'life',
  'live', 'fun', 'world', 'club', 'social',
  'team', 'network', 'news', 'space', 'one',
  'email', 'work', 'top', 'us', 'uk',
  'ca', 'de', 'digital', 'codes', 'software',
  'systems', 'agency', 'solutions', 'global', 'business',
  'academy', 'accountants', 'actor', 'apartments', 'asia',
  'attorney', 'auction', 'band', 'bar', 'beer',
  'best', 'bet', 'bike', 'bingo', 'black',
  'blue', 'bot', 'boutique', 'broker', 'build',
  'builders', 'cab', 'cafe', 'cam', 'camera',
  'camp', 'capital', 'car', 'cards', 'care',
  'careers', 'casa', 'cash', 'casino', 'catering',
  'cc', 'center', 'ceo', 'chat', 'cheap',
  'christmas', 'church', 'city', 'claims', 'cleaning',
  'click', 'clinic', 'clothing', 'coach', 'coffee',
  'college', 'community', 'company', 'computer', 'condos',
  'construction', 'consulting', 'contact', 'contractors', 'cooking',
  'cool', 'country', 'coupons', 'courses', 'credit',
  'creditcard', 'cricket', 'cruises', 'dance', 'dating',
  'deals', 'degree', 'delivery', 'democrat', 'dental',
  'dentist', 'diamonds', 'diet', 'direct', 'directory',
  'discount', 'doctor', 'dog', 'domains', 'download',
  'earth', 'eco', 'education', 'energy', 'engineer',
  'engineering', 'enterprises', 'equipment', 'estate', 'events',
  'exchange', 'expert', 'exposed', 'express', 'fail',
  'faith', 'family', 'fan', 'fans', 'farm',
  'fashion', 'film', 'finance', 'financial', 'fish',
  'fishing', 'fit', 'fitness', 'flights', 'florist',
  'flowers', 'football', 'forex', 'forsale', 'foundation',
  'fund', 'furniture', 'futbol', 'fyi', 'gallery',
  'game', 'games', 'garden', 'gift', 'gifts',
  'gives', 'glass', 'gmbh', 'gold', 'golf',
  'graphics', 'gratis', 'green', 'gripe', 'group',
  'guide', 'guru', 'hair', 'haus', 'health',
  'healthcare', 'help', 'hockey', 'holdings', 'holiday',
  'homes', 'horse', 'hospital', 'host', 'hosting',
  'house', 'how', 'icu', 'immo', 'immobilien',
  'industries', 'ink', 'institute', 'insure', 'international',
  'investments', 'irish', 'jewelry', 'jobs', 'juegos',
  'kaufen', 'kim', 'kitchen', 'kiwi', 'land',
  'lat', 'law', 'lawyer', 'lease', 'legal',
  'lgbt', 'lighting', 'limited', 'limo', 'link',
  'loan', 'loans', 'lol', 'london', 'love',
  'ltd', 'luxe', 'luxury', 'maison', 'management',
  'market', 'marketing', 'mba', 'memorial', 'men',
  'menu', 'miami', 'mobi', 'moda', 'moe',
  'mom', 'money', 'monster', 'mortgage', 'movie',
  'name', 'navy', 'ninja', 'nyc', 'observer',
  'ooo', 'organic', 'page', 'paris', 'partners',
  'parts', 'party', 'pet', 'photo', 'photography',
  'photos', 'pics', 'pictures', 'pink', 'pizza',
  'place', 'plumbing', 'plus', 'poker', 'press',
  'productions', 'promo', 'properties', 'property', 'protection',
  'pub', 'quest', 'racing', 'realty', 'recipes',
  'red', 'rehab', 'reisen', 'rent', 'rentals',
  'repair', 'report', 'republican', 'rest', 'restaurant',
  'review', 'reviews', 'rich', 'rip', 'rocks',
  'rodeo', 'run', 'sale', 'salon', 'sarl',
  'school', 'schule', 'science', 'security', 'services',
  'shoes', 'shopping', 'show', 'singles', 'ski',
  'soccer', 'solar', 'spot', 'storage', 'stream',
  'study', 'style', 'supplies', 'supply', 'support',
  'surf', 'surgery', 'tax', 'taxi', 'technology',
  'tel', 'tennis', 'theater', 'theatre', 'tickets',
  'tips', 'tires', 'today', 'tools', 'tours',
  'town', 'toys', 'trade', 'trading', 'training',
  'travel', 'tube', 'tv', 'university', 'uno',
  'vacations', 'vegas', 'ventures', 'vet', 'viajes',
  'video', 'villas', 'vin', 'vip', 'vision',
  'vodka', 'vote', 'voyage', 'watch', 'webcam',
  'website', 'wedding', 'wiki', 'win', 'wine',
  'works', 'wtf', 'yoga', 'zone',
  // ccTLDs
  'ac', 'ag', 'at', 'be', 'ch', 'cl', 'cn',
  'co.uk', 'com.br', 'com.cn', 'com.mx', 'com.tw',
  'cz', 'dk', 'es', 'eu', 'fi', 'fr',
  'gg', 'gr', 'hk', 'hu', 'id', 'ie',
  'il', 'im', 'in', 'it', 'jp', 'ke',
  'kr', 'la', 'li', 'lt', 'lu', 'lv',
  'mx', 'my', 'nl', 'no', 'nz', 'pe',
  'ph', 'pl', 'pm', 'pt', 're', 'ro',
  'ru', 'sc', 'se', 'sg', 'sh', 'si',
  'so', 'sx', 'tc', 'tf', 'th', 'tl',
  'to', 'tr', 'tw', 'ua', 'uy', 'vc',
  'vg', 'wf', 'ws', 'yt', 'za',
];

// Load More 페이지 크기
export const LOAD_MORE_SIZE = 30;

// 하위 호환
export const TLD_CONFIG: Record<string, { priority: number; basePrice: number; category: string }> = Object.fromEntries(
  DEFAULT_TLDS.map((tld, i) => [tld, { priority: i + 1, basePrice: 10, category: 'default' }])
);

export const SUPPORTED_TLDS = DEFAULT_TLDS;
