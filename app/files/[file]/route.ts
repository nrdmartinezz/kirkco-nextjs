import { notFound } from 'next/navigation';
import { isRemovedFile } from '@/lib/legacy-redirects.mjs';

type FileRouteProps = {
  params: Promise<{ file: string }>;
};

export async function GET(_request: Request, { params }: FileRouteProps) {
  const { file } = await params;
  if (!isRemovedFile('files', file)) notFound();
  return new Response(null, { status: 410 });
}
