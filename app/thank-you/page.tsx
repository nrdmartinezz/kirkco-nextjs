import type { Metadata } from 'next';
import { SimplePage } from '@/components/ui/SimplePage';
import { site } from '@/config/site';
import { isRmaNumber } from '@/lib/rma';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Thank you',
  description: `Kirkco Corporation received your message and will reply from ${site.business.email}.`,
  path: '/thank-you',
  noindex: true,
});

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ rma?: string | string[] }>;
}) {
  const params = await searchParams;
  const value = Array.isArray(params.rma) ? params.rma[0] : params.rma;
  const rma = value && isRmaNumber(value) ? value : '';

  return (
    <SimplePage title="Thank you">
      {rma ? (
        <>
          <p className="text-ink-base mt-4 text-lg font-semibold">Your RMA number is {rma}.</p>
          <p className="text-ink-muted mt-3">
            Write {rma} on the outside of the box and keep a copy with the unit. We will confirm the evaluation from{' '}
            {site.business.email}.
          </p>
        </>
      ) : (
        <p className="text-ink-muted mt-4">
          We received your message and will get back to you from {site.business.email}.
        </p>
      )}
    </SimplePage>
  );
}
