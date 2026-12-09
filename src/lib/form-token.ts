import { createHmac, timingSafeEqual } from 'node:crypto';

export const formTypes = ['contact', 'quote', 'request-a-quote', 'rma'] as const;

export type FormType = (typeof formTypes)[number];

const minAgeMs = 2_000;
const maxAgeMs = 12 * 60 * 60 * 1000;

export function isFormType(value: string): value is FormType {
  return formTypes.some((formType) => formType === value);
}

export function recaptchaAction(formType: FormType) {
  return formType === 'request-a-quote' ? 'request_a_quote' : formType;
}

export function signFormToken(formType: FormType, secret: string, issuedAt = Date.now()) {
  const payload = `${formType}.${issuedAt}`;
  const signature = createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${signature}`;
}

export function verifyFormToken(token: string, formType: FormType, secret: string | undefined, now = Date.now()) {
  if (!secret) return { ok: false as const, reason: 'missing-secret' as const };

  const parts = token.split('.');
  if (parts.length !== 3) return { ok: false as const, reason: 'invalid' as const };

  const [type, issuedRaw, signature] = parts;
  if (type !== formType) return { ok: false as const, reason: 'invalid' as const };

  const issuedAt = Number(issuedRaw);
  if (!Number.isInteger(issuedAt)) return { ok: false as const, reason: 'invalid' as const };

  const expected = createHmac('sha256', secret).update(`${type}.${issuedRaw}`).digest('base64url');
  const actualBytes = Buffer.from(signature);
  const expectedBytes = Buffer.from(expected);
  if (actualBytes.length !== expectedBytes.length || !timingSafeEqual(actualBytes, expectedBytes)) {
    return { ok: false as const, reason: 'invalid' as const };
  }

  const age = now - issuedAt;
  if (age < minAgeMs) return { ok: false as const, reason: 'too-fast' as const };
  if (age > maxAgeMs) return { ok: false as const, reason: 'invalid' as const };
  return { ok: true as const };
}
