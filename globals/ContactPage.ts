import type { GlobalConfig } from 'payload';
import { heroField, faqsField, sectionHeadingField } from './fields';

export const ContactPage: GlobalConfig = {
  slug: 'contactPage',
  access: {
    read: () => true,
  },
  fields: [
    heroField(),
    {
      name: 'responsePromise',
      type: 'group',
      fields: [
        { name: 'badge', type: 'text', required: true },
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea', required: true },
      ],
    },
    { name: 'officeHeading', type: 'text', required: true },
    { name: 'headquartersSuffix', type: 'text', required: true, admin: { description: 'Appended after the brand name, e.g. " Headquarters".' } },
    { name: 'ndaNoteText', type: 'text', required: true },
    faqsField(),
    sectionHeadingField('faqHeading', { withDescription: false }),
  ],
};
