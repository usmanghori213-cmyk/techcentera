import path from 'path';
import { fileURLToPath } from 'url';
import { buildConfig } from 'payload';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import sharp from 'sharp';

import { Users } from './collections/Users';
import { Media } from './collections/Media';
import { Services } from './collections/Services';
import { Posts } from './collections/Posts';
import { Testimonials } from './collections/Testimonials';
import { Pages } from './collections/Pages';

import { SiteSettings } from './globals/SiteSettings';
import { Header } from './globals/Header';
import { Footer } from './globals/Footer';
import { HomePage } from './globals/HomePage';
import { AboutPage } from './globals/AboutPage';
import { ServicesPage } from './globals/ServicesPage';
import { ContactPage } from './globals/ContactPage';
import { BlogPage } from './globals/BlogPage';
import { PrivacyPolicy } from './globals/PrivacyPolicy';
import { TermsOfService } from './globals/TermsOfService';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname, 'app', '(payload)', 'admin'),
    },
  },
  collections: [Users, Media, Services, Posts, Testimonials, Pages],
  globals: [SiteSettings, Header, Footer, HomePage, AboutPage, ServicesPage, ContactPage, BlogPage, PrivacyPolicy, TermsOfService],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET as string,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI,
    },
  }),
  sharp,
});
