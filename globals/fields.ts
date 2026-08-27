import type { Field } from 'payload';
import { iconOptions } from '@/lib/icons';

export const iconSelectField = (name = 'icon'): Field => ({
  name,
  type: 'select',
  required: true,
  options: iconOptions.map((value) => ({ label: value, value })),
});

export const heroField = (opts?: { withCtas?: boolean }): Field => ({
  name: 'hero',
  type: 'group',
  fields: [
    { name: 'badge', type: 'text', required: true },
    { name: 'heading', type: 'text', required: true },
    { name: 'subheading', type: 'textarea', required: true },
    ...(opts?.withCtas
      ? ([
          { name: 'primaryCta', type: 'text', required: true },
          { name: 'secondaryCta', type: 'text', required: true },
        ] as Field[])
      : []),
  ],
});

export const ctaField = (): Field => ({
  name: 'cta',
  type: 'group',
  fields: [
    { name: 'title', type: 'text' },
    { name: 'description', type: 'textarea' },
  ],
});

export const faqsField = (): Field => ({
  name: 'faqs',
  type: 'array',
  required: true,
  fields: [
    { name: 'question', type: 'text', required: true },
    { name: 'answer', type: 'textarea', required: true },
  ],
});

export const iconCardsField = (name: string): Field => ({
  name,
  type: 'array',
  required: true,
  fields: [
    iconSelectField(),
    { name: 'title', type: 'text', required: true },
    { name: 'description', type: 'textarea', required: true },
  ],
});

export const namedProcessStepsField = (): Field => ({
  name: 'processSteps',
  type: 'array',
  required: true,
  fields: [
    { name: 'step', type: 'text', required: true },
    { name: 'title', type: 'text', required: true },
    { name: 'description', type: 'textarea', required: true },
  ],
});

/** A reusable badge/title/description trio, matching the site's <SectionHeading> component. */
export const sectionHeadingField = (name: string, opts?: { withDescription?: boolean }): Field => ({
  name,
  type: 'group',
  fields: [
    { name: 'badge', type: 'text', required: true },
    { name: 'title', type: 'text', required: true },
    ...(opts?.withDescription === false ? [] : [{ name: 'description', type: 'textarea' } as Field]),
  ],
});

/**
 * The full header menu as one drag-orderable list, so custom links can sit
 * anywhere among the built-in ones rather than always being appended last.
 */
export const navItemsField = (): Field => ({
  name: 'navItems',
  type: 'array',
  label: 'Navigation Items',
  admin: {
    description: 'The main header menu. Drag rows by the handle on the left to change the order they appear in.',
  },
  fields: [
    { name: 'label', type: 'text', required: true, admin: { description: 'Text shown in the menu.' } },
    {
      name: 'mobileLabel',
      type: 'text',
      admin: { description: 'Optional longer wording for the mobile menu (e.g. "About Us"). Falls back to Label.' },
    },
    {
      name: 'itemType',
      type: 'radio',
      required: true,
      defaultValue: 'link',
      options: [
        { label: 'A normal link', value: 'link' },
        { label: 'The Services dropdown', value: 'services' },
      ],
    },
    {
      name: 'linkType',
      type: 'radio',
      defaultValue: 'custom',
      options: [
        { label: 'A page from this site', value: 'page' },
        { label: 'A custom URL', value: 'custom' },
      ],
      admin: { condition: (_, siblingData) => siblingData?.itemType === 'link' },
    },
    {
      name: 'page',
      type: 'relationship',
      relationTo: 'pages',
      required: true,
      admin: { condition: (_, siblingData) => siblingData?.itemType === 'link' && siblingData?.linkType === 'page' },
    },
    {
      name: 'url',
      type: 'text',
      required: true,
      admin: {
        condition: (_, siblingData) => siblingData?.itemType === 'link' && siblingData?.linkType === 'custom',
        description: 'An internal path like /about, or a full URL like https://example.com',
      },
    },
    { name: 'openInNewTab', type: 'checkbox', defaultValue: false },
  ],
});

/**
 * Custom nav links. Each row either points at a Page from the Pages collection
 * or at a manually typed URL (for external links or built-in routes).
 */
export const navLinksField = (name: string, description: string): Field => ({
  name,
  type: 'array',
  label: 'Additional Links',
  admin: { description },
  fields: [
    { name: 'label', type: 'text', required: true, admin: { description: 'The text shown in the menu.' } },
    {
      name: 'linkType',
      type: 'radio',
      required: true,
      defaultValue: 'page',
      options: [
        { label: 'A page from this site', value: 'page' },
        { label: 'A custom URL', value: 'custom' },
      ],
    },
    {
      name: 'page',
      type: 'relationship',
      relationTo: 'pages',
      required: true,
      admin: { condition: (_, siblingData) => siblingData?.linkType === 'page' },
    },
    {
      name: 'url',
      type: 'text',
      required: true,
      admin: {
        condition: (_, siblingData) => siblingData?.linkType === 'custom',
        description: 'An internal path like /contact, or a full URL like https://example.com',
      },
    },
    {
      name: 'openInNewTab',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
});
