import type { GlobalConfig } from 'payload';
import { lexicalEditor } from '@payloadcms/richtext-lexical';

export const TermsOfService: GlobalConfig = {
  slug: 'termsOfService',
  access: {
    read: () => true,
  },
  fields: [
    { name: 'badge', type: 'text', required: true },
    { name: 'title', type: 'text', required: true },
    { name: 'lastUpdated', type: 'text', required: true },
    { name: 'body', type: 'richText', editor: lexicalEditor(), required: true },
  ],
};
