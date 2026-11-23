import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export type SpamBlock = 'public-email' | 'spam-keyword' | 'spam-token';

const spamDir = join(process.cwd(), 'src/content/spam');

function entries(file: string) {
  try {
    return readFileSync(join(spamDir, file), 'utf8')
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('#'));
  } catch {
    return [];
  }
}

export function domainList() {
  return new Set(entries('domains.txt').map((domain) => domain.toLowerCase()));
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasToken(haystack: string, token: string) {
  const pattern = new RegExp(`(?:^|[^a-z0-9])${escapeRegExp(token)}(?:[^a-z0-9]|$)`, 'i');
  return pattern.test(haystack);
}

export function spamBlockReason(input: {
  email: string;
  name: string;
  phone: string;
  message: string;
  company: string;
}): SpamBlock | null {
  const domain = input.email.split('@')[1]?.trim().toLowerCase() ?? '';
  if (domain && domainList().has(domain)) return 'public-email';

  const haystack = [input.name, input.email, input.phone, input.message, input.company].join('\n');
  const lowered = haystack.toLowerCase();
  for (const keyword of entries('keywords.txt')) {
    if (lowered.includes(keyword.toLowerCase())) return 'spam-keyword';
  }
  for (const token of entries('tokens.txt')) {
    if (hasToken(haystack, token)) return 'spam-token';
  }
  return null;
}
