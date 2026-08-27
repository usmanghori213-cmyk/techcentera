import type { GlobalConfig } from 'payload';
import { navLinksField } from './fields';

export const Footer: GlobalConfig = {
  slug: 'footer',
  access: {
    read: () => true,
  },
  fields: [
    { name: 'platformHeading', type: 'text', required: true },
    { name: 'servicesOverviewLabel', type: 'text', required: true },
    navLinksField('extraPlatformLinks', 'Extra links added to the bottom of the "Platform & Services" footer column.'),
    { name: 'companyHeading', type: 'text', required: true },
    { name: 'aboutLabel', type: 'text', required: true },
    { name: 'blogLabel', type: 'text', required: true },
    { name: 'contactLabel', type: 'text', required: true },
    { name: 'privacyLabel', type: 'text', required: true },
    { name: 'termsLabel', type: 'text', required: true },
    navLinksField('extraCompanyLinks', 'Extra links added to the bottom of the "Company & Resources" footer column. Use this to put newly created Pages into the footer.'),
    {
      name: 'copyrightText',
      type: 'text',
      required: true,
      admin: { description: 'Use {year} as a placeholder for the current year.' },
    },
    { name: 'bottomPrivacyLabel', type: 'text', required: true },
    { name: 'bottomTermsLabel', type: 'text', required: true },
    { name: 'bottomSecurityLabel', type: 'text', required: true },
  ],
};
