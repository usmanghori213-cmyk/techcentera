import type { CollectionConfig } from 'payload';
import { lexicalEditor } from '@payloadcms/richtext-lexical';

const RESERVED_SLUGS = ['about', 'services', 'blog', 'contact', 'privacy', 'terms', 'admin', 'api'];

export const Pages: CollectionConfig = {
  slug: 'pages',
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        description: 'The page will be live at yoursite.com/<slug>. Use lowercase letters, numbers, and hyphens only.',
      },
      validate: (value: string | null | undefined) => {
        if (!value) return 'Slug is required';
        if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(value)) {
          return 'Slug must be lowercase letters, numbers, and hyphens only (e.g. "our-partners")';
        }
        if (RESERVED_SLUGS.includes(value)) {
          return `"${value}" is a reserved route and can't be used as a page slug.`;
        }
        return true;
      },
    },
    { name: 'metaDescription', type: 'textarea', admin: { description: 'Used for search engine and social previews. Optional.' } },
    {
      name: 'hero',
      type: 'group',
      admin: { description: 'Optional. Leave blank to skip the hero section entirely.' },
      fields: [
        { name: 'badge', type: 'text' },
        { name: 'heading', type: 'text' },
        { name: 'subheading', type: 'textarea' },
      ],
    },
    {
      name: 'body',
      type: 'richText',
      editor: lexicalEditor(),
      required: true,
    },
    {
      name: 'cta',
      type: 'group',
      admin: { description: 'Optional. Leave blank to skip the call-to-action band at the bottom of the page.' },
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
      ],
    },
  ],
};
