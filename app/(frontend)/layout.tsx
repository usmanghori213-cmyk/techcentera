import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { getPayloadClient } from '@/lib/payload';
import { resolveNavLinks, resolveNavItems } from '@/lib/navLinks';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://techcentera.com'),
  title: {
    default: 'TechCentera | Governed AI Automation & Custom Enterprise Software',
    template: '%s | TechCentera',
  },
  description:
    'Tailored AI automation pipelines, voice receptionists, and custom ERP/CRM platforms engineered for mid-market and enterprise operations. Zero vendor lock-in.',
  keywords: [
    'AI Automation',
    'Enterprise AI',
    'Custom CRM',
    'Custom ERP',
    'AI Receptionist',
    'AI Customer Support',
    'Workflow Automation',
    'Wilmington DE',
  ],
  authors: [{ name: 'TechCentera Inc.' }],
  creator: 'TechCentera Inc.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://techcentera.com',
    siteName: 'TechCentera',
    title: 'TechCentera | Governed AI Automation & Custom Enterprise Software',
    description:
      'Autonomous workflow automation, conversational voice receptionists, and custom enterprise software with complete IP ownership.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TechCentera | Governed AI Automation & Custom Enterprise Software',
    description:
      'Autonomous workflow automation, conversational voice receptionists, and custom enterprise software with complete IP ownership.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const payload = await getPayloadClient();
  const [siteSettings, header, footer, { docs: services }] = await Promise.all([
    payload.findGlobal({ slug: 'siteSettings' }),
    payload.findGlobal({ slug: 'header', depth: 1 }),
    payload.findGlobal({ slug: 'footer', depth: 1 }),
    payload.find({ collection: 'services', sort: 'order', limit: 100 }),
  ]);

  const jsonLdOrg = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteSettings.brandName,
    url: 'https://techcentera.com',
    logo: 'https://techcentera.com/logo.png',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteSettings.phone,
      contactType: 'customer service',
      email: siteSettings.email,
      areaServed: 'US',
      availableLanguage: 'English',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteSettings.address.line1,
      addressLocality: siteSettings.address.city,
      addressRegion: siteSettings.address.state,
      postalCode: siteSettings.address.zip,
      addressCountry: 'US',
    },
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrg) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-surface text-ink selection:bg-accent selection:text-white">
        <a href="#main-content" className="skip-link">
          {header.skipLinkLabel}
        </a>
        <Header
          brandName={siteSettings.brandName}
          brandInitials={siteSettings.brandInitials}
          phone={siteSettings.phone}
          email={siteSettings.email}
          addressLine={`${siteSettings.address.line1.split(',')[0]}, ${siteSettings.address.city} ${siteSettings.address.state} ${siteSettings.address.zip}`}
          services={services.map(s => ({ title: s.title, slug: s.slug, description: s.shortDescription }))}
          navItems={resolveNavItems(header.navItems)}
          servicesCountSuffix={header.servicesCountSuffix}
          hubBadgeLabel={header.hubBadgeLabel}
          hubTitle={header.hubTitle}
          hubDescription={header.hubDescription}
          ctaLabel={header.ctaLabel}
          ctaLabelShort={header.ctaLabelShort}
          openMenuLabel={header.openMenuLabel}
          closeMenuLabel={header.closeMenuLabel}
        />
        <main id="main-content" className="flex-1 pt-20">
          {children}
        </main>
        <Footer
          brandName={siteSettings.brandName}
          brandInitials={siteSettings.brandInitials}
          footerDescription={siteSettings.footerDescription}
          phone={siteSettings.phone}
          email={siteSettings.email}
          addressLine1={siteSettings.address.line1}
          addressLine2={`${siteSettings.address.city}, ${siteSettings.address.state} ${siteSettings.address.zip}`}
          services={services.map(s => ({ title: s.title, slug: s.slug }))}
          extraPlatformLinks={resolveNavLinks(footer.extraPlatformLinks)}
          extraCompanyLinks={resolveNavLinks(footer.extraCompanyLinks)}
          platformHeading={footer.platformHeading}
          servicesOverviewLabel={footer.servicesOverviewLabel}
          companyHeading={footer.companyHeading}
          aboutLabel={footer.aboutLabel}
          blogLabel={footer.blogLabel}
          contactLabel={footer.contactLabel}
          privacyLabel={footer.privacyLabel}
          termsLabel={footer.termsLabel}
          copyrightText={footer.copyrightText}
          bottomPrivacyLabel={footer.bottomPrivacyLabel}
          bottomTermsLabel={footer.bottomTermsLabel}
          bottomSecurityLabel={footer.bottomSecurityLabel}
        />
      </body>
    </html>
  );
}
