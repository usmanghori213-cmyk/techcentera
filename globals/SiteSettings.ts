import type { GlobalConfig } from 'payload';

export const SiteSettings: GlobalConfig = {
  slug: 'siteSettings',
  access: {
    read: () => true,
  },
  fields: [
    { name: 'brandName', type: 'text', required: true },
    { name: 'brandInitials', type: 'text', required: true },
    { name: 'tagline', type: 'text', required: true },
    { name: 'phone', type: 'text', required: true },
    { name: 'email', type: 'text', required: true },
    { name: 'defaultCtaLabel', type: 'text', required: true, admin: { description: 'Reused by hero sections that only have a single CTA button (About, Services hub, Service detail).' } },
    {
      name: 'address',
      type: 'group',
      fields: [
        { name: 'line1', type: 'text', required: true },
        { name: 'city', type: 'text', required: true },
        { name: 'state', type: 'text', required: true },
        { name: 'zip', type: 'text', required: true },
      ],
    },
    { name: 'footerDescription', type: 'textarea', required: true },
    {
      name: 'stats',
      type: 'array',
      required: true,
      fields: [
        { name: 'value', type: 'text', required: true },
        { name: 'label', type: 'text', required: true },
        { name: 'subtext', type: 'text', required: true },
      ],
    },
  ],
};
