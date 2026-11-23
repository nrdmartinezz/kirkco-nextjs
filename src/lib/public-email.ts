import { domainList } from '@/lib/spam-lists';

export function isPublicEmail(email: string) {
  const domain = email.split('@')[1]?.trim().toLowerCase() ?? '';
  return domainList().has(domain);
}
