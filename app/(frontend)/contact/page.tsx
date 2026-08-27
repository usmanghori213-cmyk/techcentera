import type { Metadata } from 'next';
import { Badge } from '@/ui/Badge';
import { SectionHeading } from '@/components/sections/SectionHeading';
import { ContactForm } from './ContactForm';
import { Accordion } from '@/ui/Accordion';
import { getPayloadClient } from '@/lib/payload';
import { Mail, Phone, MapPin, Clock, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Engineering & Consultations',
  description:
    'Schedule a technical consultation with TechCentera. Direct engineering response within 24 hours.',
};

export default async function ContactPage() {
  const payload = await getPayloadClient();
  const [contactPage, siteSettings] = await Promise.all([
    payload.findGlobal({ slug: 'contactPage' }),
    payload.findGlobal({ slug: 'siteSettings' }),
  ]);
  const phoneHref = `tel:${siteSettings.phone.replace(/[^\d+]/g, '')}`;

  return (
    <div className="space-y-20 md:space-y-28 pb-12">
      {/* 1. SHORT HERO */}
      <section className="relative pt-12 md:pt-20 lg:pt-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl space-y-6">
            <Badge variant="accent" withDot>
              {contactPage.hero.badge}
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink leading-tight">
              {contactPage.hero.heading}
            </h1>

            <p className="text-base sm:text-lg text-ink-muted leading-relaxed prose-measure">
              {contactPage.hero.subheading}
            </p>
          </div>
        </div>
      </section>

      {/* 2. TWO-COLUMN: FORM LEFT, DETAILS & PROMISE RIGHT */}
      <section className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Form Left */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          {/* Details & Promise Right */}
          <div className="lg:col-span-5 space-y-8">
            {/* Response Promise Card */}
            <div className="rounded-3xl border border-border bg-surface-raised p-8 space-y-4">
              <div className="flex items-center gap-3 text-accent">
                <Clock className="h-5 w-5" />
                <span className="text-sm font-bold font-mono uppercase tracking-wider">
                  {contactPage.responsePromise.badge}
                </span>
              </div>
              <h3 className="text-xl font-bold text-ink">{contactPage.responsePromise.title}</h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                {contactPage.responsePromise.description}
              </p>
            </div>

            {/* Direct Contact Credentials */}
            <div className="rounded-3xl border border-border bg-surface-raised p-8 space-y-6">
              <h3 className="text-lg font-bold text-ink">{contactPage.officeHeading}</h3>

              <div className="space-y-4 text-sm text-ink-muted">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-accent shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-ink">{siteSettings.brandName}{contactPage.headquartersSuffix}</p>
                    <p className="font-mono text-xs">{siteSettings.address.line1}</p>
                    <p className="font-mono text-xs">
                      {siteSettings.address.city}, {siteSettings.address.state} {siteSettings.address.zip}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-accent shrink-0" />
                  <a href={phoneHref} className="font-mono text-xs hover:text-accent transition-colors">
                    {siteSettings.phone}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-accent shrink-0" />
                  <a href={`mailto:${siteSettings.email}`} className="font-mono text-xs hover:text-accent transition-colors">
                    {siteSettings.email}
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-border flex items-center gap-2 text-xs text-ink-subtle">
                <ShieldCheck className="h-4 w-4 text-accent" />
                <span>{contactPage.ndaNoteText}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMPACT FAQ */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 space-y-8">
        <SectionHeading
          badge={contactPage.faqHeading.badge}
          title={contactPage.faqHeading.title}
        />

        <div className="w-full">
          <Accordion items={contactPage.faqs} />
        </div>
      </section>
    </div>
  );
}
