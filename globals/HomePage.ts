import type { GlobalConfig } from 'payload';
import { heroField, ctaField, faqsField, iconCardsField, namedProcessStepsField, sectionHeadingField } from './fields';

export const HomePage: GlobalConfig = {
  slug: 'homePage',
  access: {
    read: () => true,
  },
  fields: [
    heroField({ withCtas: true }),
    {
      name: 'heroCredentials',
      type: 'array',
      required: true,
      fields: [{ name: 'label', type: 'text', required: true }],
    },
    { name: 'viewAllServicesLabel', type: 'text', required: true },
    sectionHeadingField('servicesHeading'),
    iconCardsField('differentiators'),
    sectionHeadingField('differentiatorsHeading'),
    namedProcessStepsField(),
    sectionHeadingField('processHeading'),
    faqsField(),
    sectionHeadingField('faqHeading'),
    ctaField(),
  ],
};
