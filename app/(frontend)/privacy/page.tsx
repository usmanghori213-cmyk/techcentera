import type { Metadata } from 'next';
import { Badge } from '@/ui/Badge';
import { getPayloadClient } from '@/lib/payload';
import { Prose } from '@/lib/richtext';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'TechCentera Enterprise Data Privacy & Security Commitments',
};

export default async function PrivacyPage() {
  const payload = await getPayloadClient();
  const privacyPolicy = await payload.findGlobal({ slug: 'privacyPolicy' });

  return (
    <div className="max-w-4xl mx-auto px-6 md:px-12 py-16 md:py-24 space-y-10">
      <div className="space-y-4">
        <Badge variant="accent">{privacyPolicy.badge}</Badge>
        <h1 className="text-3xl sm:text-5xl font-bold text-ink">{privacyPolicy.title}</h1>
        <p className="text-xs text-ink-subtle font-mono">{privacyPolicy.lastUpdated}</p>
      </div>

      <div className="space-y-6 text-sm sm:text-base text-ink-muted leading-relaxed">
        <Prose content={privacyPolicy.body} />
      </div>
    </div>
  );
}
