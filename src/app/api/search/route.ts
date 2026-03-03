import { NextRequest, NextResponse } from 'next/server';
import { searchDomains, generateSuggestions } from '@/lib/domain-service';
import { validateDomainName, parseInput } from '@/lib/domain-validator';
import { SUPPORTED_TLDS } from '@/types/domain';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get('q');

  if (!query) {
    return NextResponse.json(
      { error: 'error.enterQuery' },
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
    const results = await searchDomains(parsed.name, priorityTld);
    const suggestions = generateSuggestions(parsed.name);

    return NextResponse.json({
      query: parsed.name,
      priorityTld,
      results,
      suggestions,
      timestamp: Date.now(),
    });
  } catch (error) {
    if (error instanceof Error && error.message === 'NAMECOM_CREDENTIALS_MISSING') {
      return NextResponse.json(
        { error: 'error.apiKeyMissing' },
        { status: 503 }
      );
    }
    console.error('Domain search error:', error);
    return NextResponse.json(
      { error: 'error.searchError' },
      { status: 500 }
    );
  }
}
