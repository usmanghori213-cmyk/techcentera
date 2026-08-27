import type { GlobalConfig } from 'payload';
import { navItemsField } from './fields';

export const Header: GlobalConfig = {
  slug: 'header',
  access: {
    read: () => true,
  },
  fields: [
    navItemsField(),
    { name: 'skipLinkLabel', type: 'text', required: true },
    { name: 'servicesCountSuffix', type: 'text', required: true },
    { name: 'hubBadgeLabel', type: 'text', required: true },
    { name: 'hubTitle', type: 'text', required: true },
    { name: 'hubDescription', type: 'text', required: true },
    { name: 'ctaLabel', type: 'text', required: true },
    { name: 'ctaLabelShort', type: 'text', required: true },
    { name: 'openMenuLabel', type: 'text', required: true },
    { name: 'closeMenuLabel', type: 'text', required: true },
  ],
};
