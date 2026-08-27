import type { GlobalConfig } from 'payload';
import { heroField, ctaField, iconCardsField, sectionHeadingField } from './fields';

export const AboutPage: GlobalConfig = {
  slug: 'aboutPage',
  access: {
    read: () => true,
  },
  fields: [
    heroField(),
    {
      name: 'whoWeAre',
      type: 'group',
      fields: [
        { name: 'badge', type: 'text', required: true },
        { name: 'heading', type: 'text', required: true },
        {
          name: 'paragraphs',
          type: 'array',
          required: true,
          fields: [{ name: 'text', type: 'textarea', required: true }],
        },
      ],
    },
    iconCardsField('principles'),
    sectionHeadingField('principlesHeading'),
    ctaField(),
  ],
};
