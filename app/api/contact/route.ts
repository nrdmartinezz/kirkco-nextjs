import { NextResponse } from 'next/server';
import { site } from '@/config/site';
import { isFormType, recaptchaAction, verifyFormToken, type FormType } from '@/lib/form-token';
import { clientIp, notifyBlockedLead, notifyLead, requestOrigin, requestPageUrl } from '@/lib/lead-mail';
import { findQuotedProduct, getProducts } from '@/lib/products';
import { spamBlockReason } from '@/lib/spam-lists';
import { parseQuoteCompany, parseSubmittedQuoteLines } from '@/lib/quote';
import { createRmaNumber, parseRmaPayload } from '@/lib/rma';
import { supabaseAdmin } from '@/lib/supabase';

const maxBodyBytes = 32 * 1024;

function text(value: unknown, max: number) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, max);
}

function rmaNotes(record: Record<string, unknown>) {
  const payload = record.payload;
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return '';
  const source = payload as Record<string, unknown>;
  return ['company', 'accessories', 'signature', 'printedName', 'distributor', 'serial']
    .map((key) => text(source[key], 5000))
    .filter(Boolean)
    .join('\n');
}

function quoteNotes(record: Record<string, unknown>) {
  const payload = record.payload;
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return '';
  const lines = (payload as Record<string, unknown>).lines;
  if (!Array.isArray(lines)) return '';
  return lines
    .map((line) => {
      if (!line || typeof line !== 'object' || Array.isArray(line)) return '';
      return text((line as Record<string, unknown>).notes, 5000);
    })
    .filter(Boolean)
    .join('\n');
}

function unavailable() {
  return NextResponse.json({ ok: false, message: 'Form is temporarily unavailable' }, { status: 503 });
}

function invalid(message: string) {
  return NextResponse.json({ ok: false, message }, { status: 400 });
}

function mailboxDomain(email: string) {
  return email.split('@')[1]?.trim().toLowerCase() ?? '';
}

function bareHost(value: string) {
  return value.trim().toLowerCase().replace(/:\d+$/, '').replace(/^www\./, '');
}

function requestHost(request: Request) {
  const forwarded = request.headers.get('x-forwarded-host')?.split(',')[0] ?? '';
  return bareHost(forwarded || request.headers.get('host') || '');
}

function captchaHostOk(reported: string | undefined, requestHostname: string) {
  if (!reported) return false;
  const tokenHost = bareHost(reported);
  if (!tokenHost) return false;
  if (requestHostname && tokenHost === requestHostname) return true;
  try {
    return tokenHost === bareHost(new URL(site.url).hostname);
  } catch {
    return false;
  }
}

async function recaptchaOk(token: string, remoteIp: string, formType: FormType, requestHostname: string) {
  const secret = process.env.RECAPTCHA_SECRET;
  if (!secret) return { status: 'missing-secret' as const };

  const params = new URLSearchParams({ secret, response: token });
  if (remoteIp && remoteIp !== 'unknown') params.set('remoteip', remoteIp);

  let result: {
    success?: boolean;
    score?: number;
    action?: string;
    hostname?: string;
    'error-codes'?: string[];
  };
  try {
    const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: params,
    });
    result = (await response.json()) as typeof result;
  } catch {
    console.error('reCAPTCHA failed score= action= hostname= errors=network');
    return { status: 'failed' as const };
  }

  const scoreOk = result.success && typeof result.score === 'number' && result.score >= 0.5;
  if (scoreOk && captchaHostOk(result.hostname, requestHostname) && result.action === recaptchaAction(formType)) {
    return { status: 'ok' as const, score: result.score as number };
  }

  const errors = Array.isArray(result['error-codes']) ? result['error-codes'].join(',') : '';
  console.error(
    `reCAPTCHA failed score=${typeof result.score === 'number' ? result.score : ''} action=${result.action ?? ''} hostname=${result.hostname ?? ''} errors=${errors}`,
  );
  return { status: 'failed' as const };
}

async function quotePayload(record: Record<string, unknown>) {
  const submitted = parseSubmittedQuoteLines(
    record.payload && typeof record.payload === 'object' && 'lines' in record.payload
      ? (record.payload as { lines?: unknown }).lines
      : undefined,
  );
  if (!submitted) return { ok: false as const, message: 'Check the products on your quote.' };

  const company = parseQuoteCompany(
    record.payload && typeof record.payload === 'object' && 'company' in record.payload
      ? (record.payload as { company?: unknown }).company
      : undefined,
  );
  if (!company.ok) return company;

  const products = await getProducts();
  const lines = [];
  for (const line of submitted) {
    const product = findQuotedProduct(products, line.slug);
    if (!product) return { ok: false as const, message: 'That product is not available.' };
    lines.push({ slug: product.slug, title: product.title, qty: line.qty, ...(line.notes ? { notes: line.notes } : {}) });
  }

  return { ok: true as const, payload: { lines, company: company.company } };
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get('content-length'));
  if (Number.isFinite(contentLength) && contentLength > maxBodyBytes) return invalid('Invalid request');

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return invalid('Invalid request');
  }

  if (!body || typeof body !== 'object') {
    return invalid('Invalid request');
  }

  const record = body as Record<string, unknown>;
  if (text(record.company_website, 200) || text(record.department, 200)) return NextResponse.json({ ok: true });

  const formType = text(record.form_type, 40);
  const name = text(record.name, 200);
  const email = text(record.email, 320);
  const phone = text(record.phone, 40);
  const message = text(record.message, 5000);

  if (!isFormType(formType) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return invalid('Check the name, email, and message.');
  }

  if (formType !== 'quote' && (!name || !message)) {
    return invalid('Check the name, email, and message.');
  }

  if (formType === 'quote' && !name) {
    return invalid('Check the name, company email, and company.');
  }

  const tokenVerdict = verifyFormToken(text(record.form_token, 500), formType, process.env.FORM_TOKEN_SECRET?.trim());
  if (!tokenVerdict.ok && tokenVerdict.reason === 'missing-secret') return unavailable();
  if (!tokenVerdict.ok && tokenVerdict.reason === 'too-fast') return invalid('Please wait a moment and try again.');
  if (!tokenVerdict.ok) return invalid('Refresh the page and try again.');

  let score: number | undefined;
  if (site.recaptchaSiteKey) {
    const verdict = await recaptchaOk(text(record.recaptcha, 4000), clientIp(request), formType, requestHost(request));
    if (verdict.status === 'missing-secret') return unavailable();
    if (verdict.status === 'failed') return invalid('Verification failed');
    score = verdict.score;
  }

  const notes = formType === 'quote' ? quoteNotes(record) : formType === 'rma' ? rmaNotes(record) : '';
  const blocked = spamBlockReason({ email, message, notes });
  if (blocked && blocked !== 'public-email') {
    console.info(`form-spam reason=${blocked} form=${formType} domain=${mailboxDomain(email)}`);
    return NextResponse.json({ ok: true });
  }

  let payload: Record<string, unknown> = {};
  let rmaNumber = '';
  if (blocked) {
    const submitted = record.payload;
    const raw =
      submitted && typeof submitted === 'object' && !Array.isArray(submitted)
        ? (submitted as Record<string, unknown>)
        : {};
    payload = { ...raw, blocked };
  } else if (formType === 'quote') {
    let parsed;
    try {
      parsed = await quotePayload(record);
    } catch {
      return unavailable();
    }
    if (!parsed.ok) return invalid(parsed.message);
    payload = parsed.payload;
  } else if (formType === 'rma') {
    const parsed = parseRmaPayload(record.payload);
    if (parsed.ok === false) return invalid(parsed.message);
    rmaNumber = createRmaNumber();
    payload = { ...parsed.payload, rmaNumber };
  }

  let supabase;
  try {
    supabase = supabaseAdmin();
  } catch {
    return unavailable();
  }

  const { error } = await supabase.from('submissions').insert({
    form_type: formType,
    name,
    email,
    phone: phone || null,
    message,
    payload,
  });

  if (error) {
    console.error(error.message);
    return NextResponse.json({ ok: false, message: 'Something went wrong. Please try again.' }, { status: 500 });
  }

  const lead = {
    formType,
    name,
    email,
    phone,
    message,
    payload,
    ip: clientIp(request),
    origin: requestOrigin(request),
    pageUrl: requestPageUrl(request),
    score,
  };

  if (blocked) {
    await notifyBlockedLead(lead);
    return NextResponse.json({ ok: true });
  }

  await notifyLead(lead);

  return NextResponse.json(rmaNumber ? { ok: true, rma: rmaNumber } : { ok: true });
}
