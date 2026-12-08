import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export type SpamBlock = 'public-email' | 'spam-keyword' | 'spam-token' | 'spam-domain' | 'spam-link';

const spamDir = join(process.cwd(), 'src/content/spam');
const cache = new Map<string, string[]>();

function entries(file: string) {
  const cached = cache.get(file);
  if (cached) return cached;

  let lines: string[] = [];
  try {
    lines = readFileSync(join(spamDir, file), 'utf8')
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('#'));
  } catch {
    lines = [];
  }

  cache.set(file, lines);
  return lines;
}

function domainSet(file: string) {
  return new Set(entries(file).map((domain) => domain.toLowerCase()));
}

export function publicDomains() {
  return domainSet('public-domains.txt');
}

function trustedDomains() {
  return domainSet('trusted-domains.txt');
}

function disposableDomains() {
  return domainSet('domains.txt');
}

export function normalizeSpamText(value: string) {
  return value
    .normalize('NFKC')
    .replace(/[\u200B-\u200D\uFEFF\u00AD]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function deobfuscateForTokenScan(normalized: string) {
  const mapped = normalized.replace(/[01345@]/g, (char) => {
    if (char === '0') return 'o';
    if (char === '1') return 'i';
    if (char === '3') return 'e';
    if (char === '4') return 'a';
    if (char === '5') return 's';
    return 'a';
  });
  return mapped
    .replace(/[^a-z0-9\s]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasToken(haystack: string, token: string) {
  const pattern = new RegExp(`(?:^|[^a-z0-9])${escapeRegExp(token)}(?:[^a-z0-9]|$)`, 'i');
  return pattern.test(haystack);
}

function phrases() {
  return entries('keywords.txt').map((phrase) => normalizeSpamText(phrase));
}

function tokens() {
  return entries('tokens.txt').map((token) => normalizeSpamText(token));
}

function linkCount(text: string) {
  return text.match(/https?:\/\/\S+|www\.\S+/gi)?.length ?? 0;
}

function mailboxDomain(email: string) {
  return email.split('@')[1]?.trim().toLowerCase() ?? '';
}

export function spamBlockReason(input: { email: string; message: string; notes: string }): SpamBlock | null {
  const domain = mailboxDomain(input.email);
  if (domain && publicDomains().has(domain)) return 'public-email';
  if (domain && !trustedDomains().has(domain) && disposableDomains().has(domain)) return 'spam-domain';

  const scanned = normalizeSpamText([input.message, input.notes].join('\n'));
  for (const phrase of phrases()) {
    if (phrase && scanned.includes(phrase)) return 'spam-keyword';
  }

  const tokenText = deobfuscateForTokenScan(scanned);
  for (const token of tokens()) {
    if (token && hasToken(tokenText, deobfuscateForTokenScan(token))) return 'spam-token';
  }

  if (linkCount(scanned) >= 3) return 'spam-link';
  return null;
}
