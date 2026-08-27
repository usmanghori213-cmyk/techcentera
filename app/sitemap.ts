import { MetadataRoute } from 'next';
import { getPayloadClient } from '@/lib/payload';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://techcentera.com';
  const payload = await getPayloadClient();
  const [{ docs: services }, { docs: posts }, { docs: pages }] = await Promise.all([
    payload.find({ collection: 'services', limit: 100 }),
    payload.find({ collection: 'posts', limit: 100 }),
    payload.find({ collection: 'pages', limit: 100 }),
  ]);

  const staticRoutes = [
    '',
    '/services',
    '/about',
    '/contact',
    '/blog',
    '/privacy',
    '/terms',
  ].map(route => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  const serviceRoutes = services.map(s => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  const blogRoutes = posts.map(p => ({
    url: `${baseUrl}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const pageRoutes = pages.map(p => ({
    url: `${baseUrl}/${p.slug}`,
    lastModified: new Date(p.updatedAt ?? Date.now()),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes, ...pageRoutes];
}
