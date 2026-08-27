import type { Metadata } from 'next';
import { Badge } from '@/ui/Badge';
import { getPayloadClient } from '@/lib/payload';
import { Prose } from '@/lib/richtext';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'TechCentera Enterprise Engineering Terms of Service',
};

export default async function TermsPage() {
  const payload = await getPayloadClient();
  const termsOfService = await payload.findGlobal({ slug: 'termsOfService' });

  return (
    <div className="max-w-4xl mx-auto px-6 md:px-12 py-16 md:py-24 space-y-10">
      <div className="space-y-4">
        <Badge variant="accent">{termsOfService.badge}</Badge>
        <h1 className="text-3xl sm:text-5xl font-bold text-ink">{termsOfService.title}</h1>
        <p className="text-xs text-ink-subtle font-mono">{termsOfService.lastUpdated}</p>
      </div>

      <div className="space-y-6 text-sm sm:text-base text-ink-muted leading-relaxed">
        <Prose content={termsOfService.body} />
      </div>
    </div>
  );
}
