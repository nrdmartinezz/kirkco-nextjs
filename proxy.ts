import { NextResponse, type NextRequest } from 'next/server';

const indexableHosts = new Set(['kirkcocorp.com', 'www.kirkcocorp.com']);

function requestHost(request: NextRequest) {
  const forwarded = request.headers.get('x-forwarded-host')?.split(',')[0] ?? '';
  const host = (forwarded || request.nextUrl.hostname || '').trim().toLowerCase();
  return host.replace(/:\d+$/, '');
}

export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  if (!indexableHosts.has(requestHost(request))) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }
  return response;
}
