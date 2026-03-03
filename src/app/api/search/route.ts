import { NextRequest, NextResponse } from 'next/server';
import { searchDomains, generateSuggestions } from '@/lib/domain-service';
import { validateDomainName, parseInput } from '@/lib/domain-validator';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get('q');
  const page = parseInt(searchParams.get('page') || '0', 10);

  if (!query) {
    return NextResponse.json(
      { error: 'error.enterQuery' },
      { status: 400 }
    );
  }

  if (isNaN(page) || page < 0) {
    return NextResponse.json(
      { error: 'error.invalidPage' },
      { status: 400 }
    );
  }

  const parsed = parseInput(query);

  const validation = validateDomainName(parsed.name);
  if (!validation.isValid) {
    return NextResponse.json(
      { error: validation.error, errorParams: validation.errorParams },
      { status: 400 }
    );
  }

  // 특정 TLD 검색 시 Name.com이 지원하는 모든 TLD 허용
  let priorityTld: string | undefined;
  if (parsed.isFullDomain && parsed.tld) {
    priorityTld = parsed.tld;
  }

  try {
    const { results, hasMore, totalTlds } = await searchDomains(parsed.name, priorityTld, page);
    const suggestions = page === 0 ? generateSuggestions(parsed.name) : [];

    return NextResponse.json({
      query: parsed.name,
      priorityTld,
      results,
      suggestions,
      hasMore,
      totalTlds,
      page,
      timestamp: Date.now(),
    });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === 'NAMECOM_CREDENTIALS_MISSING') {
        return NextResponse.json(
          { error: 'error.apiKeyMissing' },
          { status: 503 }
        );
      }
      if (error.message === 'RATE_LIMIT') {
        return NextResponse.json(
          { error: 'error.rateLimit' },
          { status: 429 }
        );
      }
    }
    console.error('Domain search error:', error);
    return NextResponse.json(
      { error: 'error.searchError' },
      { status: 500 }
    );
  }
}
