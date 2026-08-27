import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getPayloadClient } from '@/lib/payload';
import { Badge } from '@/ui/Badge';
import { formatDate } from '@/lib/utils';
import { Prose, extractHeadings } from '@/lib/richtext';
import { CTABand } from '@/components/sections/CTABand';
import { Calendar, Clock, ArrowLeft, ArrowUpRight, User } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

async function getPostBySlug(slug: string) {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({ collection: 'posts', where: { slug: { equals: slug } }, limit: 1 });
  return docs[0] ?? null;
}

export async function generateStaticParams() {
  const payload = await getPayloadClient();
  const { docs: posts } = await payload.find({ collection: 'posts', limit: 100 });
  return posts.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: 'Article Not Found' };

  return {
    title: `${post.title} | TechCentera Insights`,
    description: post.excerpt,
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [post.author.name],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const payload = await getPayloadClient();
  const { docs: allPosts } = await payload.find({ collection: 'posts', sort: '-date', limit: 100 });
  const relatedPosts = allPosts.filter(p => p.slug !== slug).slice(0, 3);

  const headings = extractHeadings(post.content);

  // JSON-LD Article schema
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      '@type': 'Person',
      name: post.author.name,
      jobTitle: post.author.role,
    },
    publisher: {
      '@type': 'Organization',
      name: 'TechCentera',
      url: 'https://techcentera.com',
    },
  };

  return (
    <div className="space-y-16 md:space-y-24 pb-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* ARTICLE HEADER */}
      <section className="relative pt-12 md:pt-20 overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted hover:text-accent transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Publications
          </Link>

          <div className="flex items-center gap-3">
            <Badge variant="accent">{post.category}</Badge>
            <span className="text-xs text-ink-subtle font-mono">·</span>
            <span className="text-xs text-ink-muted font-mono flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {formatDate(post.date)}
            </span>
            <span className="text-xs text-ink-subtle font-mono">·</span>
            <span className="text-xs text-ink-muted font-mono flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink leading-[1.12]">
            {post.title}
          </h1>

          {/* Author Row */}
          <div className="flex items-center gap-3.5 pt-4 border-t border-border">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/15 border border-accent/30 text-accent font-bold text-xs font-mono">
              {post.author.name
                .split(' ')
                .map(n => n[0])
                .join('')}
            </div>
            <div>
              <p className="text-sm font-bold text-ink">{post.author.name}</p>
              <p className="text-xs text-ink-muted font-mono">{post.author.role}</p>
            </div>
          </div>
        </div>
      </section>

      {/* TWO-COLUMN LAYOUT: STICKY TOC LEFT, PROSE CONTENT RIGHT */}
      <section className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sticky TOC Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-28 space-y-4 rounded-2xl border border-border bg-surface-raised p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-ink font-mono">
              Table of Contents
            </p>
            <nav className="space-y-2 text-xs">
              {headings.map((h) => (
                <a
                  key={h.id}
                  href={`#${h.id}`}
                  className="block text-ink-muted hover:text-accent transition-colors leading-relaxed line-clamp-2"
                >
                  {h.title}
                </a>
              ))}
            </nav>
          </aside>

          {/* Prose Content */}
          <article className="lg:col-span-9 max-w-3xl space-y-8 text-base md:text-lg text-ink-muted leading-relaxed">
            <Prose content={post.content} />

            {/* Author Bio Box */}
            <div className="mt-16 rounded-3xl border border-border bg-surface-raised p-8 flex items-start gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent/20 border border-accent/40 text-accent font-bold text-sm font-mono">
                <User className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-ink">{post.author.name}</h3>
                <p className="text-xs text-ink-subtle font-mono">{post.author.role} at TechCentera</p>
                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed pt-1">
                  Specializing in governed enterprise AI systems, deterministic pipeline orchestration, and legacy ERP interoperability architectures.
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* RELATED POSTS (3 Cards) */}
      {relatedPosts.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 md:px-12 space-y-8 border-t border-border pt-16">
          <div className="space-y-2">
            <Badge variant="accent">Continue Reading</Badge>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink">Related Publications</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map(p => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group rounded-2xl border border-border bg-surface-raised p-6 card-hover-effect hover:border-accent/40 space-y-3"
              >
                <Badge variant="outline">{p.category}</Badge>
                <h3 className="text-lg font-bold text-ink group-hover:text-accent transition-colors leading-snug">
                  {p.title}
                </h3>
                <p className="text-xs text-ink-muted line-clamp-2 leading-relaxed">
                  {p.excerpt}
                </p>
                <div className="pt-2 text-xs text-accent font-semibold flex items-center gap-1">
                  <span>Read Article</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* CTA BAND */}
      <CTABand
        title="Transform Your Operations with Governed Architecture"
        description="Book a technical discovery session to explore custom AI and software for your enterprise."
      />
    </div>
  );
}
