import { NextResponse } from 'next/server';
import { isFormType, signFormToken } from '@/lib/form-token';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const form = new URL(request.url).searchParams.get('form') ?? '';
  if (!isFormType(form)) {
    return NextResponse.json({ ok: false, message: 'Invalid request' }, { status: 400 });
  }

  const secret = process.env.FORM_TOKEN_SECRET?.trim() ?? '';
  if (!secret) {
    return NextResponse.json({ ok: false, message: 'Form is temporarily unavailable' }, { status: 503 });
  }

  return NextResponse.json(
    { token: signFormToken(form, secret) },
    { headers: { 'cache-control': 'no-store' } },
  );
}
