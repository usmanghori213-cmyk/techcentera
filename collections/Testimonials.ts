import type { CollectionConfig } from 'payload';

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: 'author',
    defaultColumns: ['author', 'company', 'order'],
  },
  defaultSort: 'order',
  fields: [
    { name: 'quote', type: 'textarea', required: true },
    { name: 'author', type: 'text', required: true },
    { name: 'role', type: 'text', required: true },
    { name: 'company', type: 'text', required: true },
    { name: 'initials', type: 'text', required: true },
    { name: 'verifiedTag', type: 'text', required: true },
    { name: 'order', type: 'number', required: true },
  ],
};
