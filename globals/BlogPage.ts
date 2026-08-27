import type { GlobalConfig } from 'payload';
import { heroField, ctaField } from './fields';

export const BlogPage: GlobalConfig = {
  slug: 'blogPage',
  access: {
    read: () => true,
  },
  fields: [
    heroField(),
    {
      name: 'categories',
      type: 'array',
      required: true,
      fields: [{ name: 'name', type: 'text', required: true }],
    },
    ctaField(),

    // Shared UI chrome for the /blog/[slug] post pages
    { name: 'postBackLabel', type: 'text', required: true },
    { name: 'postTocLabel', type: 'text', required: true },
    { name: 'postAuthorSuffix', type: 'text', required: true, admin: { description: 'Appended after the author role, e.g. " at TechCentera".' } },
    { name: 'postContinueReadingBadge', type: 'text', required: true },
    { name: 'postRelatedHeading', type: 'text', required: true },
    { name: 'postReadArticleLabel', type: 'text', required: true },
    {
      name: 'postCta',
      type: 'group',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea', required: true },
      ],
    },
  ],
};
