import type { Metadata } from 'next';
import { JetMixPage } from '@/components/services/JetMixPage';
import { buildMetadata } from '@/lib/seo';

const description =
  'Kirkco evaluates, repairs, and rebuilds Blaser JetMix cutting fluid blending units at its Monroe, NC facility. Request an RMA before you ship.';

export const metadata: Metadata = buildMetadata({
  title: 'Blaser JetMix Repair and Rebuild | Kirkco',
  description,
  titleExact: true,
  path: '/rebuild-repair/blaser-jetmix',
  image: '/images/services/jetmix-hero.png',
  imageAlt: 'Cutting fluid flooding a circular saw blade during a metal cutting operation',
});

export default function Page() {
  return <JetMixPage />;
}
