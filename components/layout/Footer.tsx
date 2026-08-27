import * as React from 'react';
import Link from 'next/link';
import type { ResolvedNavLink } from '@/lib/navLinks';

export interface FooterServiceLink {
  title: string;
  slug: string;
}

export interface FooterProps {
  brandName: string;
  brandInitials: string;
  footerDescription: string;
  phone: string;
  email: string;
  addressLine1: string;
  addressLine2: string;
  services: FooterServiceLink[];
  extraPlatformLinks: ResolvedNavLink[];
  extraCompanyLinks: ResolvedNavLink[];
  platformHeading: string;
  servicesOverviewLabel: string;
  companyHeading: string;
  aboutLabel: string;
  blogLabel: string;
  contactLabel: string;
  privacyLabel: string;
  termsLabel: string;
  copyrightText: string;
  bottomPrivacyLabel: string;
  bottomTermsLabel: string;
  bottomSecurityLabel: string;
}

export function Footer({
  brandName,
  brandInitials,
  footerDescription,
  phone,
  email,
  addressLine1,
  addressLine2,
  services,
  extraPlatformLinks,
  extraCompanyLinks,
  platformHeading,
  servicesOverviewLabel,
  companyHeading,
  aboutLabel,
  blogLabel,
  contactLabel,
  privacyLabel,
  termsLabel,
  copyrightText,
  bottomPrivacyLabel,
  bottomTermsLabel,
  bottomSecurityLabel,
}: FooterProps) {
  const currentYear = new Date().getFullYear();
  const phoneHref = `tel:${phone.replace(/[^\d+]/g, '')}`;
  const copyright = copyrightText.replace('{year}', String(currentYear));

  return (
    <footer className="border-t border-border bg-surface-raised py-16 md:py-24 text-ink-muted">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
          {/* Brand & Contact Column */}
          <div className="md:col-span-5 space-y-6">
            <Link href="/" className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-ink">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white font-black text-sm shadow-md shadow-accent/20">
                {brandInitials}
              </span>
              <span>{brandName}</span>
            </Link>
            <p className="text-sm leading-relaxed text-ink-muted max-w-sm">
              {footerDescription}
            </p>
            <div className="space-y-2 text-xs text-ink-muted pt-2">
              <p className="font-mono text-ink">{addressLine1}</p>
              <p className="font-mono">{addressLine2}</p>
              <p className="pt-2">
                <a href={phoneHref} className="hover:text-accent transition-colors font-mono">
                  {phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${email}`} className="hover:text-accent transition-colors font-mono">
                  {email}
                </a>
              </p>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-ink font-mono">
              {platformHeading}
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/services" className="hover:text-accent transition-colors">
                  {servicesOverviewLabel}
                </Link>
              </li>
              {services.map(s => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="hover:text-accent transition-colors">
                    {s.title}
                  </Link>
                </li>
              ))}
              {extraPlatformLinks.map(link => (
                <li key={`${link.href}-${link.label}`}>
                  <Link
                    href={link.href}
                    {...(link.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-ink font-mono">
              {companyHeading}
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-accent transition-colors">
                  {aboutLabel}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-accent transition-colors">
                  {blogLabel}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent transition-colors">
                  {contactLabel}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-accent transition-colors">
                  {privacyLabel}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-accent transition-colors">
                  {termsLabel}
                </Link>
              </li>
              {extraCompanyLinks.map(link => (
                <li key={`${link.href}-${link.label}`}>
                  <Link
                    href={link.href}
                    {...(link.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-subtle">
          <p>{copyright}</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-ink transition-colors">
              {bottomPrivacyLabel}
            </Link>
            <Link href="/terms" className="hover:text-ink transition-colors">
              {bottomTermsLabel}
            </Link>
            <Link href="/contact" className="hover:text-ink transition-colors">
              {bottomSecurityLabel}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
