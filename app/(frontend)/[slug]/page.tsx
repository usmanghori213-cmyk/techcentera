import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Badge } from '@/ui/Badge';
import { Prose } from '@/lib/richtext';
import { CTABand } from '@/components/sections/CTABand';
import { getPayloadClient } from '@/lib/payload';

interface Props {
  params: Promise<{ slug: string }>;
}

async function getPageBySlug(slug: string) {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({ collection: 'pages', where: { slug: { equals: slug } }, limit: 1 });
  return docs[0] ?? null;
}

export async function generateStaticParams() {
  const payload = await getPayloadClient();
  const { docs: pages } = await payload.find({ collection: 'pages', limit: 100 });
  return pages.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPageBySlug(slug);
  if (!page) return { title: 'Page Not Found' };

  return {
    title: page.title,
    description: page.metaDescription ?? undefined,
  };
}

export default async function DynamicPage({ params }: Props) {
  const { slug } = await params;
  const page = await getPageBySlug(slug);
  if (!page) notFound();

  const hasHero = !!page.hero?.heading;
  const hasCta = !!page.cta?.title;

  return (
    <div className="space-y-16 md:space-y-24 pb-16">
      {hasHero ? (
        <section className="relative pt-12 md:pt-20 lg:pt-28 overflow-hidden">
          <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent/15 blur-[120px] rounded-full -z-10" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <div className="max-w-4xl space-y-6">
              {page.hero?.badge && (
                <Badge variant="accent" withDot>
                  {page.hero.badge}
                </Badge>
              )}

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-ink leading-[1.06]">
                {page.hero!.heading}
              </h1>

              {page.hero?.subheading && (
                <p className="text-lg sm:text-xl text-ink-muted leading-relaxed prose-measure">
                  {page.hero.subheading}
                </p>
              )}
            </div>
          </div>
        </section>
      ) : (
        <section className="max-w-4xl mx-auto px-6 md:px-12 pt-16 md:pt-24">
          <h1 className="text-3xl sm:text-5xl font-bold text-ink">{page.title}</h1>
        </section>
      )}

      <section className="max-w-4xl mx-auto px-6 md:px-12 space-y-6 text-sm sm:text-base text-ink-muted leading-relaxed">
        <Prose content={page.body} />
      </section>

      {hasCta && <CTABand title={page.cta!.title!} description={page.cta?.description ?? undefined} />}
    </div>
  );
}
