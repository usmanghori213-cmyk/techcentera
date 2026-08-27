import type { GlobalConfig } from 'payload';
import { heroField, ctaField, faqsField, iconCardsField, namedProcessStepsField, sectionHeadingField } from './fields';

export const ServicesPage: GlobalConfig = {
  slug: 'servicesPage',
  access: {
    read: () => true,
  },
  fields: [
    heroField(),
    iconCardsField('painPoints'),
    sectionHeadingField('painPointsHeading'),
    sectionHeadingField('servicesListHeading'),
    iconCardsField('capabilities'),
    sectionHeadingField('capabilitiesHeading'),
    namedProcessStepsField(),
    sectionHeadingField('processHeading'),
    faqsField(),
    sectionHeadingField('faqHeading'),
    ctaField(),

    // Shared UI chrome + template copy for the /services/[slug] detail pages
    { name: 'backToHubLabel', type: 'text', required: true },
    { name: 'includedCapabilitiesLabel', type: 'text', required: true },
    { name: 'exploreArchitectureLabel', type: 'text', required: true },
    { name: 'requestQuoteLabel', type: 'text', required: true },
    {
      name: 'detailIntro',
      type: 'group',
      fields: [
        { name: 'badge', type: 'text', required: true },
        { name: 'heading', type: 'text', required: true },
        { name: 'paragraph1', type: 'textarea', required: true },
        { name: 'paragraph2', type: 'textarea', required: true },
      ],
    },
    sectionHeadingField('scopeHeading'),
    sectionHeadingField('outcomesHeading'),
    sectionHeadingField('implementationHeading'),
    sectionHeadingField('relatedServicesHeading'),
    { name: 'detailFaqBadge', type: 'text', required: true },
    {
      name: 'detailCta',
      type: 'group',
      admin: { description: 'Use {service} as a placeholder for the service title.' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea', required: true },
      ],
    },
  ],
};
