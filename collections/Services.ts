import type { CollectionConfig } from 'payload';

export const Services: CollectionConfig = {
  slug: 'services',
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'order'],
  },
  defaultSort: 'order',
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'tagline', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'order', type: 'number', required: true },
    { name: 'shortDescription', type: 'textarea', required: true },
    { name: 'heroImage', type: 'upload', relationTo: 'media' },
    {
      name: 'includedFeatures',
      type: 'array',
      required: true,
      fields: [{ name: 'feature', type: 'text', required: true }],
    },
    {
      name: 'outcomes',
      type: 'array',
      required: true,
      fields: [
        { name: 'metric', type: 'text', required: true },
        { name: 'label', type: 'text', required: true },
        { name: 'context', type: 'text', required: true },
      ],
    },
    {
      name: 'processSteps',
      type: 'array',
      required: true,
      fields: [
        { name: 'step', type: 'text', required: true },
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea', required: true },
      ],
    },
    {
      name: 'faqs',
      type: 'array',
      required: true,
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea', required: true },
      ],
    },
  ],
};
