import path from 'path';
import { getPayload } from 'payload';
import config from '../payload.config';

type LexicalTextNode = {
  type: 'text';
  detail: number;
  format: number;
  mode: 'normal';
  style: string;
  text: string;
  version: 1;
};

const textNode = (text: string): LexicalTextNode => ({
  type: 'text',
  detail: 0,
  format: 0,
  mode: 'normal',
  style: '',
  text,
  version: 1,
});

const base = (type: string, extra: Record<string, unknown>) => ({
  type,
  direction: 'ltr' as const,
  format: '' as const,
  indent: 0,
  version: 1,
  ...extra,
});

function paragraph(text: string) {
  return base('paragraph', { children: [textNode(text)] });
}

function heading(tag: 'h2' | 'h3', text: string) {
  return base('heading', { tag, children: [textNode(text)] });
}

function list(items: string[], ordered: boolean) {
  return base('list', {
    listType: ordered ? 'number' : 'bullet',
    tag: ordered ? 'ol' : 'ul',
    start: 1,
    children: items.map((item) =>
      base('listitem', { value: 1, children: [textNode(item)] })
    ),
  });
}

/** Converts the plain-markdown MDX bodies used by this site into Lexical JSON. */
function markdownToLexical(markdown: string) {
  const blocks = markdown
    .replace(/\r\n/g, '\n')
    .split('\n\n')
    .filter((b) => b.trim().length > 0);
  const children: unknown[] = [];

  for (const block of blocks) {
    const trimmed = block.trim();
    if (trimmed.startsWith('# ')) continue; // redundant H1, title is already stored separately
    if (trimmed.startsWith('## ')) {
      children.push(heading('h2', trimmed.replace(/^##\s+/, '')));
    } else if (trimmed.startsWith('```')) {
      children.push(paragraph(trimmed.replace(/```[a-z]*\n?/gi, '').replace(/```$/, '').trim()));
    } else if (trimmed.startsWith('| ') || trimmed.startsWith('|-')) {
      children.push(paragraph(trimmed));
    } else if (/^\d+\.\s/.test(trimmed)) {
      children.push(list(trimmed.split('\n').map((l) => l.replace(/^\d+\.\s+/, '')), true));
    } else if (trimmed.startsWith('- ')) {
      children.push(list(trimmed.split('\n').map((l) => l.replace(/^-\s+/, '')), false));
    } else {
      children.push(paragraph(trimmed));
    }
  }

  return {
    root: base('root', { children }),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } as any;
}

async function run() {
  const payload = await getPayload({ config });
  const cwd = process.cwd();

  // --- Services ---------------------------------------------------------
  const servicesData = [
    {
      title: 'AI Receptionist',
      tagline: 'Autonomous Voice & Chat Intake with Precision Routing',
      slug: 'ai-receptionist',
      order: 1,
      shortDescription: 'Zero-latency call answering, smart scheduling, and direct CRM qualification available 24/7 without offshore queues.',
      image: 'ai-receptionist.jpg',
      includedFeatures: [
        'Natural multi-turn voice intake with sub-500ms latency',
        'Bi-directional calendar booking synced with Outlook and Google',
        'Live CRM contact enrichment and lead qualification',
        'Governed warm transfers to on-duty team members',
        'Custom enterprise telephony trunk integration (SIP/VoIP)',
        'Complete audit trail with call audio and transcription logs',
      ],
      outcomes: [
        { metric: '100%', label: 'Call Capture', context: 'Zero missed inbound calls during peak volumes or off-hours.' },
        { metric: '< 2s', label: 'Pickup Latency', context: 'Instant engagement before callers drop off.' },
        { metric: '68%', label: 'Direct Resolution', context: 'Inquiries handled without routing to human agents.' },
      ],
      processSteps: [
        { step: '01', title: 'Call Flow & Voice Modeling', description: 'Map your routing trees, escalation rules, and brand voice guidelines.' },
        { step: '02', title: 'Telephony & Tool Integration', description: 'Connect SIP trunks, booking systems, and CRM databases with live credentials.' },
        { step: '03', title: 'Governed Pilot & Handoff', description: 'Run shadow validation, calibrate thresholds, and deploy with dedicated monitoring.' },
      ],
      faqs: [
        { question: 'How does the AI receptionist handle complex or agitated callers?', answer: 'Calls exceeding confidence thresholds or expressing urgency trigger an immediate, governed warm transfer to specified on-call team members with a live context summary.' },
        { question: 'Can it integrate with our existing phone provider?', answer: 'Yes. We interface directly with standard SIP trunks, Twilio, Vonage, RingCentral, or on-premise PBX systems without requiring carrier changes.' },
        { question: 'Who owns the voice agents and conversation data?', answer: 'You own 100% of the workflow logic, caller data, and telephony integrations. We deploy systems into your infrastructure with zero vendor lock-in.' },
      ],
    },
    {
      title: 'AI Customer Support',
      tagline: 'Tier-1 Resolution with Governed Human Escalation',
      slug: 'ai-customer-support',
      order: 2,
      shortDescription: 'Automate recurring support requests across email, chat, and tickets while guaranteeing safe escalation paths.',
      image: 'ai-support.jpg',
      includedFeatures: [
        'Omnichannel resolution across Zendesk, Freshdesk, and Intercom',
        'RAG-driven retrieval on internal SOPs and technical documentation',
        'Structured transactional workflows (refunds, status checks, updates)',
        'Real-time confidence scoring and automated human triage',
        'Multi-language intake and native localization support',
        'Role-based access control and PII redaction pipelines',
      ],
      outcomes: [
        { metric: '74%', label: 'Tier-1 Auto-Resolved', context: 'Repetitive tickets cleared without human intervention.' },
        { metric: '4.8/5', label: 'CSAT Score', context: 'Sustained satisfaction across all automated touchpoints.' },
        { metric: '4x', label: 'Capacity Expansion', context: 'Absorb volume surges without increasing support headcount.' },
      ],
      processSteps: [
        { step: '01', title: 'Knowledge & Ticket Audit', description: 'Analyze historical ticket corpora to isolate high-frequency resolution patterns.' },
        { step: '02', title: 'Safe Retrieval & Action Pipelines', description: 'Build verified knowledge bases and secure API action connectors.' },
        { step: '03', title: 'Staged Rollout & Benchmark', description: 'Deploy in assist mode first, verify resolution accuracy, and scale autonomous replies.' },
      ],
      faqs: [
        { question: 'How do you ensure the AI does not provide incorrect policy advice?', answer: 'Our support agents operate within strict deterministic guardrails. If a query falls outside verified documentation or confidence drops below 95%, the system immediately routes to human agents.' },
        { question: 'Can the AI execute actions like order modifications or refunds?', answer: 'Yes. Using secure authenticated webhook connections, the AI can perform authorized tasks within predefined policy boundaries.' },
        { question: 'How long does enterprise deployment take?', answer: 'Standard production deployments go live within 3 to 4 weeks, including complete knowledge ingestion, workflow testing, and staff training.' },
      ],
    },
    {
      title: 'AI Workflow Automation',
      tagline: 'Bi-Directional Data Sync & Autonomous Event Pipelines',
      slug: 'ai-workflow-automation',
      order: 3,
      shortDescription: 'Bridge legacy software silos and eliminate manual data entry with resilient, event-driven agentic pipelines.',
      image: 'ai-workflow.jpg',
      includedFeatures: [
        'Bi-directional ERP, CRM, and accounting system synchronization',
        'Autonomous document extraction for invoices, bills of lading, and forms',
        'Event-driven webhook orchestrators with automatic retry logic',
        'Custom schema transformation and data validation checkpoints',
        'Granular audit logs and execution telemetry in real time',
        'Air-gapped and on-premise execution capabilities',
      ],
      outcomes: [
        { metric: '92%', label: 'Data Entry Eliminated', context: 'Structured documents ingested and validated autonomously.' },
        { metric: '0', label: 'Sync Failures', context: 'Idempotent pipelines with self-healing transaction queues.' },
        { metric: '14 hrs', label: 'Saved Per Rep / Wk', context: 'Operational time returned to revenue-generating activities.' },
      ],
      processSteps: [
        { step: '01', title: 'System Topology & Silo Mapping', description: 'Map existing data schemas, API rate limits, and batch ingestion cycles.' },
        { step: '02', title: 'Pipeline Engineering & Schemas', description: 'Develop typed transformation logic with schema validation and error fallback queues.' },
        { step: '03', title: 'Live Production Execution', description: 'Connect production environments with end-to-end monitoring and latency alerts.' },
      ],
      faqs: [
        { question: 'Can you automate workflows across systems without modern REST APIs?', answer: 'Yes. We engineer hybrid connectors that interface with SQL databases, SFTP exports, legacy SOAP endpoints, or secure headless browser pipelines.' },
        { question: 'How are pipeline errors and validation exceptions handled?', answer: 'Exceptions are isolated into a quarantined review queue with automated alerts, preventing downstream data corruption while allowing one-click remediation.' },
        { question: 'Are workflows hosted on third-party SaaS platforms?', answer: 'No. All automation pipelines are deployed directly into your own cloud infrastructure (AWS/GCP/Azure) with full source code ownership.' },
      ],
    },
    {
      title: 'Custom CRM & ERP Systems',
      tagline: 'Tailored Platforms Built to Your Exact Operational Architecture',
      slug: 'custom-crm-erp',
      order: 4,
      shortDescription: 'Replace cumbersome, overpriced off-the-shelf software with purpose-built systems you own entirely.',
      image: 'custom-crm-erp.jpg',
      includedFeatures: [
        'Custom relational database schemas modeled on your exact operations',
        'High-performance React/Next.js interfaces optimized for rapid keyboard input',
        'Granular role-based permissions and complete audit traceability',
        'Native reporting dashboards with real-time SQL aggregation',
        'Full source code transfer with zero recurring per-seat license fees',
        'Seamless migration pipelines from legacy legacy databases and spreadsheets',
      ],
      outcomes: [
        { metric: '100%', label: 'Code Ownership', context: 'Zero per-seat licensing fees or forced vendor deprecations.' },
        { metric: '3.2x', label: 'Interface Speed', context: 'Sub-100ms screen transitions optimized for power operators.' },
        { metric: '60%', label: 'TCO Reduction', context: 'Lower total cost of ownership over a standard 3-year lifecycle.' },
      ],
      processSteps: [
        { step: '01', title: 'Domain & Schema Modeling', description: 'Map your unique entity relationships, operational states, and compliance boundaries.' },
        { step: '02', title: 'Rapid Interactive Prototyping', description: 'Build functional prototypes to validate operator ergonomics and workflow velocity.' },
        { step: '03', title: 'Data Migration & Deployment', description: 'Execute zero-downtime historical data migration and deploy with complete documentation.' },
      ],
      faqs: [
        { question: 'Why build a custom system rather than customizing Salesforce or NetSuite?', answer: 'Off-the-shelf enterprise platforms charge exorbitant per-seat recurring fees and force rigid data structures. Custom software delivers exact operational fit with zero licensing bloat and total IP ownership.' },
        { question: 'How difficult is it to maintain custom software long-term?', answer: 'We build on modern, standard open-source technologies (TypeScript, Next.js, PostgreSQL) with comprehensive documentation, making long-term maintenance straightforward for internal or contract teams.' },
        { question: 'Can we migrate our existing historical data cleanly?', answer: 'Yes. We design rigorous schema migration pipelines with automated data reconciliation to ensure 100% data integrity during transition.' },
      ],
    },
  ];

  const { totalDocs: existingServices } = await payload.count({ collection: 'services' });
  if (existingServices === 0) {
    for (const svc of servicesData) {
      const media = await payload.create({
        collection: 'media',
        data: { alt: `${svc.title} preview` },
        filePath: path.join(cwd, 'public', 'images', svc.image),
      });

      await payload.create({
        collection: 'services',
        data: {
          title: svc.title,
          tagline: svc.tagline,
          slug: svc.slug,
          order: svc.order,
          shortDescription: svc.shortDescription,
          heroImage: media.id,
          includedFeatures: svc.includedFeatures.map((feature) => ({ feature })),
          outcomes: svc.outcomes,
          processSteps: svc.processSteps,
          faqs: svc.faqs,
        },
      });
    }
    console.log(`Seeded ${servicesData.length} services`);
  } else {
    console.log('Services already seeded, skipping');
  }

  // --- Blog Posts ---------------------------------------------------------
  const defaultBio = 'Specializing in governed enterprise AI systems, deterministic pipeline orchestration, and legacy ERP interoperability architectures.';
  const blogPosts = [
    {
      title: 'Build vs. Rent: Why Owning Your AI Infrastructure Beats Multi-Tenant SaaS',
      slug: 'build-vs-rent-ai-systems',
      date: '2026-07-20',
      category: 'Technology Strategy',
      author: { name: 'Dan Miller', role: 'Principal Systems Architect' },
      excerpt: 'Analyzing the 3-year total cost of ownership and data sovereign advantages of bespoke AI software vs. off-the-shelf SaaS.',
      readTime: '4 min read',
      body: `# Build vs. Rent: Why Owning Your AI Infrastructure Beats Multi-Tenant SaaS

When companies begin exploring AI automation, the easiest path appears to be subscribing to turnkey SaaS platforms. These tools promise instant setup with low initial friction.

However, as usage expands across departments, the hidden costs of renting software become painfully apparent: escalating per-seat licenses, severe rate limits, and zero visibility into how proprietary data is processed.

## The Multi-Tenant SaaS Tax

SaaS vendors price their tools to extract maximum value as your company scales. A team growing from 20 to 100 operators often sees annual software bills quadruple without receiving any additional core capability.

Furthermore, multi-tenant architectures force your workflows into rigid molds. When your operational advantage comes from proprietary fulfillment processes or custom pricing models, SaaS tools cannot adapt.

## The Total Cost of Ownership Comparison

When you commission bespoke AI infrastructure, the economics fundamentally shift:

| Metric | Multi-Tenant SaaS | Custom Owned Infrastructure |
|---|---|---|
| **License Fees** | $150–$300 / user / month | $0 recurring licensing fees |
| **Data Privacy** | Shared cloud / Vendor terms | 100% private in your VPC |
| **Workflow Flexibility** | Restricted to vendor APIs | Tailored to your exact data model |
| **3-Year TCO** | Scales linearly with headcount | Fixed investment with marginal compute |

## Retaining Intellectual Property

Software that runs your core business operations is an enterprise asset. By owning the full codebase, database schemas, and AI orchestration pipelines, you turn operational efficiency into lasting enterprise valuation.`,
    },
    {
      title: 'Governed AI vs. Black-Box Prompts: The Enterprise Architecture Shift',
      slug: 'governed-ai-vs-black-box',
      date: '2026-08-15',
      category: 'Enterprise AI',
      author: { name: 'Dan Miller', role: 'Principal Systems Architect' },
      excerpt: 'Why raw LLM prompts fail in mission-critical environments and how deterministic guardrails guarantee zero-hallucination execution.',
      readTime: '5 min read',
      body: `# Governed AI vs. Black-Box Prompts: The Enterprise Architecture Shift

Mid-market and enterprise technology leaders face a stark dilemma: the productivity promise of artificial intelligence is undeniable, yet the operational risk of unconstrained language models is unacceptable.

When an AI system touches billing records, medical intake, or supply chain inventory, a hallucination isn't a minor glitch—it is a legal liability and a direct breach of contract.

## The Flaw of Open-Ended Prompt Engineering

The first wave of enterprise AI adoption relied on system prompts: multi-paragraph instructions attempting to constrain model behavior through natural language.

\`\`\`
System: "You are a helpful assistant. Do not make up facts. Never give refunds over $100."
\`\`\`

In production, this approach consistently breaks under adversarial input or complex multi-variable conditions. Natural language prompts provide probabilistic guidance, not mathematical enforcement.

## The Architecture of Governed AI

Governed AI replaces prompt hope with architectural guarantees. Instead of allowing an LLM to generate unstructured actions, the system operates as a constrained state machine:

1. **Deterministic Input Classification**: User inputs are parsed into typed schemas before reaching reasoning models.
2. **Schema-Enforced Tool Execution**: Models can only execute verified JSON-schema functions with parameter validation.
3. **Multi-Stage Verification**: High-stakes decisions pass through a secondary rule validator prior to dispatch.
4. **Governed Human Escalation**: Any confidence score falling below 95% routes the conversation to an on-duty human operator with live context.

## Ownership and Long-Term Reliability

By implementing deterministic guardrails, organizations retain complete control over business logic. You eliminate reliance on closed-source model idiosyncrasies while deploying AI systems that procurement and compliance teams can enthusiastically approve.`,
    },
    {
      title: 'Integrating Modern AI Workflows with Legacy ERPs Without Vendor Lock-In',
      slug: 'legacy-erp-integration-architecture',
      date: '2026-08-02',
      category: 'System Integration',
      author: { name: 'Marcus Vance', role: 'Head of Infrastructure' },
      excerpt: 'How to connect real-time AI automation agents to AS400, on-premise SQL, and legacy SOAP endpoints safely.',
      readTime: '6 min read',
      body: `# Integrating Modern AI Workflows with Legacy ERPs Without Vendor Lock-In

Most mid-market enterprises do not run entirely on modern GraphQL and REST APIs. The backbone of global logistics, healthcare, and manufacturing often resides in legacy on-premise ERPs, IBM AS400 databases, and SOAP web services built a decade ago.

Replacing these core transaction engines costs millions and introduces unacceptable operational risk. The modern solution is intelligent middleware that bridges legacy data stores with real-time AI agents.

## The Middleware Abstraction Layer

Attempting to connect generative AI agents directly to raw database queries is a recipe for system crashes and security vulnerabilities.

Instead, we engineer a resilient middleware abstraction layer composed of three components:

1. **Idempotent Queue Workers**: All inbound webhook events from CRM or customer channels land in a persistent queue with exponential backoff retries.
2. **Schema Translation Engine**: Unstructured intake is converted into validated, strongly typed schemas matching your ERP's exact entity structures.
3. **Read/Write Safety Boundaries**: Agents execute reads freely from replicated read replicas, while writes require deterministic verification steps before database commit.

## Eliminating Data Entry Overhead

With this architecture in place, routine administrative overhead drops by over 80%. Invoices arriving via PDF are autonomously parsed, validated against purchase orders in SQL, and queued for one-click operator approval.

Your legacy ERP remains untouched and stable, while your business operations gain the speed and flexibility of modern artificial intelligence.`,
    },
  ];

  const { totalDocs: existingPosts } = await payload.count({ collection: 'posts' });
  if (existingPosts === 0) {
    for (const post of blogPosts) {
      await payload.create({
        collection: 'posts',
        data: {
          title: post.title,
          slug: post.slug,
          date: new Date(post.date).toISOString(),
          category: post.category,
          author: { name: post.author.name, role: post.author.role, bio: defaultBio },
          excerpt: post.excerpt,
          readTime: post.readTime,
          content: markdownToLexical(post.body),
        },
      });
    }
    console.log(`Seeded ${blogPosts.length} posts`);
  } else {
    console.log('Posts already seeded, skipping');
    const { docs: postsToPatch } = await payload.find({ collection: 'posts', limit: 100 });
    for (const p of postsToPatch) {
      if (!p.author.bio) {
        await payload.update({
          collection: 'posts',
          id: p.id,
          data: { author: { ...p.author, bio: defaultBio } },
        });
      }
    }
  }

  // --- Testimonials ---------------------------------------------------------
  const { totalDocs: existingTestimonials } = await payload.count({ collection: 'testimonials' });
  if (existingTestimonials === 0) {
    const testimonials = [
      {
        quote:
          'TechCentera replaced our fragile patchwork of third-party automation tools with a custom, governed pipeline. We cut repetitive intake time by 70% while retaining total control over our customer data.',
        author: 'Robert Keller',
        role: 'VP of Operations',
        company: 'Logistics & Supply Network',
        initials: 'RK',
        verifiedTag: 'Verified Enterprise Deployment',
        order: 1,
      },
      {
        quote:
          'Their deterministic guardrails were the only AI architecture that satisfied our strict compliance officers. Zero hallucination risk, sub-second execution, and 100% intellectual property ownership.',
        author: 'Elena Rostova',
        role: 'Chief Technology Officer',
        company: 'FinServe Global',
        initials: 'ER',
        verifiedTag: 'Financial Services Deployment',
        order: 2,
      },
      {
        quote:
          'The custom AI voice receptionist handles over 1,400 inbound intake calls daily without a single drop or routing misclassification. It has transformed our front-office capacity completely.',
        author: 'Marcus Vance',
        role: 'Head of Digital Transformation',
        company: 'Apex HealthTech',
        initials: 'MV',
        verifiedTag: 'HealthTech Voice Intake',
        order: 3,
      },
      {
        quote:
          'We saved over $180,000 in annual recurring SaaS seat licenses by migrating to TechCentera’s custom ERP workflows. The ROI was fully realized within the first 4 months of deployment.',
        author: 'David Sterling',
        role: 'Director of Systems Architecture',
        company: 'Omnia Commerce Group',
        initials: 'DS',
        verifiedTag: 'Custom ERP & Data Sync',
        order: 4,
      },
    ];
    for (const t of testimonials) {
      await payload.create({ collection: 'testimonials', data: t });
    }
    console.log(`Seeded ${testimonials.length} testimonials`);
  } else {
    console.log('Testimonials already seeded, skipping');
  }

  // --- Globals ---------------------------------------------------------
  const siteSettings = await payload.findGlobal({ slug: 'siteSettings' });
  if (!siteSettings.brandName) {
    await payload.updateGlobal({
      slug: 'siteSettings',
      data: {
        brandName: 'TechCentera',
        brandInitials: 'TC',
        tagline: 'Governed AI Automation & Custom Enterprise Software',
        phone: '+1 (786) 827-3650',
        email: 'contact@techcentera.com',
        defaultCtaLabel: 'Book a Consultation',
        address: {
          line1: '625 Orange Street, Suite 231B',
          city: 'Wilmington',
          state: 'DE',
          zip: '19801',
        },
        footerDescription:
          'Governed AI automation and custom software engineering for mid-market and enterprise operations. Zero vendor lock-in. Full IP ownership.',
        stats: [
          {
            value: '99.9%',
            label: 'Platform Reliability',
            subtext: 'Continuous enterprise pipeline execution and uptime.',
          },
          {
            value: '45k+',
            label: 'Daily Automations',
            subtext: 'Autonomous transactions and customer interactions resolved.',
          },
          {
            value: '< 1.8s',
            label: 'Median Latency',
            subtext: 'Zero-lag event processing across voice and API pipelines.',
          },
        ],
      },
    });
    console.log('Seeded siteSettings');
  } else {
    console.log('siteSettings already seeded, skipping');
  }
  if (!siteSettings.defaultCtaLabel) {
    await payload.updateGlobal({ slug: 'siteSettings', data: { defaultCtaLabel: 'Book a Consultation' } });
    console.log('Patched siteSettings.defaultCtaLabel');
  }

  const headerGlobal = await payload.findGlobal({ slug: 'header' });
  if (!headerGlobal.navItems?.length) {
    await payload.updateGlobal({
      slug: 'header',
      data: {
        skipLinkLabel: 'Skip to main content',
        navItems: [
          { label: 'Home', mobileLabel: 'Home', itemType: 'link', linkType: 'custom', url: '/' },
          { label: 'Services', mobileLabel: 'Services', itemType: 'services' },
          { label: 'About', mobileLabel: 'About Us', itemType: 'link', linkType: 'custom', url: '/about' },
          { label: 'Blog', mobileLabel: 'Insights & Blog', itemType: 'link', linkType: 'custom', url: '/blog' },
          { label: 'Contact', mobileLabel: 'Contact & Inquiries', itemType: 'link', linkType: 'custom', url: '/contact' },
        ],
        servicesCountSuffix: 'Systems',
        hubBadgeLabel: 'Hub',
        hubTitle: 'All Services Hub',
        hubDescription: 'Explore the full AI & custom engineering platform',
        ctaLabel: 'Book a Consultation',
        ctaLabelShort: 'Book Consultation',
        openMenuLabel: 'Open Navigation Menu',
        closeMenuLabel: 'Close Menu',
      },
    });
    console.log('Seeded header');
  } else {
    console.log('header already seeded, skipping');
  }

  const footerGlobal = await payload.findGlobal({ slug: 'footer' });
  if (!footerGlobal.platformHeading) {
    await payload.updateGlobal({
      slug: 'footer',
      data: {
        platformHeading: 'Platform & Services',
        servicesOverviewLabel: 'Services Overview',
        companyHeading: 'Company & Resources',
        aboutLabel: 'About Our Approach',
        blogLabel: 'Architecture & Insights',
        contactLabel: 'Contact & Consultation',
        privacyLabel: 'Privacy Policy',
        termsLabel: 'Terms of Service',
        copyrightText: '© {year} TechCentera Inc. All rights reserved.',
        bottomPrivacyLabel: 'Privacy',
        bottomTermsLabel: 'Terms',
        bottomSecurityLabel: 'Security',
      },
    });
    console.log('Seeded footer');
  } else {
    console.log('footer already seeded, skipping');
  }

  const homePage = await payload.findGlobal({ slug: 'homePage' });
  if (!homePage.hero?.heading) {
    await payload.updateGlobal({
      slug: 'homePage',
      data: {
        hero: {
          badge: 'ENTERPRISE GOVERNED AI & CUSTOM SOFTWARE',
          heading: 'Governed AI Automation & Custom Enterprise Software.',
          subheading:
            'We engineer bespoke conversational AI receptionists, autonomous workflow pipelines, and custom ERP systems for mid-market operations. Zero vendor lock-in. Full IP ownership.',
          primaryCta: 'Book a Consultation',
          secondaryCta: 'Explore Live Systems',
        },
        heroCredentials: [
          { label: 'Zero Vendor Lock-In' },
          { label: '100% Code Ownership' },
          { label: 'Sub-500ms Execution' },
        ],
        viewAllServicesLabel: 'View All Services',
        servicesHeading: {
          badge: 'Capabilities',
          title: 'Purpose-Built Engineering Across Your Core Operations',
          description: 'Replace disjointed SaaS subscriptions with integrated agentic infrastructure tailored to your exact operational workflows.',
        },
        differentiatorsHeading: {
          badge: 'Why TechCentera',
          title: 'Engineered for Autonomy, Precision, and Permanent Ownership',
          description: 'We reject disposable prompt wrappers. We build resilient software infrastructure that scales your operational capacity without recurring software debt.',
        },
        differentiators: [
          {
            icon: 'ShieldCheck',
            title: 'Governed AI Guardrails',
            description:
              'Deterministic verification rules guarantee error-free transactions and zero unconstrained model outputs.',
          },
          {
            icon: 'Cpu',
            title: '100% Code & IP Ownership',
            description:
              'No recurring per-seat software licensing fees or closed-ecosystem lock-in. You own every line of code.',
          },
          {
            icon: 'Database',
            title: 'Legacy System Interoperability',
            description:
              'Connect modern artificial intelligence agents to existing SQL, ERP, and CRM databases without rip-and-replace.',
          },
        ],
        processSteps: [
          {
            step: '01',
            title: 'System & Workflow Audit',
            description: 'Map operational bottlenecks, existing data models, and high-impact automation targets.',
          },
          {
            step: '02',
            title: 'Bespoke Architecture Engineering',
            description: 'Build validated schemas, deterministic agent pipelines, and high-velocity operator interfaces.',
          },
          {
            step: '03',
            title: 'Shadow Testing & Calibration',
            description: 'Run parallel validation against historical workflows to verify precision and safety bounds.',
          },
          {
            step: '04',
            title: 'Production Handover & Autonomy',
            description: 'Deploy into your cloud infrastructure with telemetry monitoring and complete documentation.',
          },
        ],
        processHeading: {
          badge: 'Execution Methodology',
          title: 'A Disciplined Four-Stage Engineering Lifecycle',
          description: 'From initial schema audit to sovereign cloud deployment, our process ensures zero downtime and rapid return on investment.',
        },
        faqHeading: {
          badge: 'Frequently Asked Questions',
          title: 'Clear Answers on Architecture, Security, and Governance',
          description: 'Everything you need to evaluate our engineering approach, deployment parameters, and data sovereignty safeguards.',
        },
        faqs: [
          {
            question: 'How does TechCentera prevent AI hallucinations in production workflows?',
            answer:
              'We enforce deterministic boundary checks, structured schema outputs, and multi-stage verification pipelines. Queries exceeding risk thresholds route directly to human operators.',
          },
          {
            question: 'Who owns the intellectual property and codebase of custom systems?',
            answer:
              'You retain 100% ownership of all custom software, database schemas, and orchestration logic with zero recurring seat licensing or vendor lock-in.',
          },
          {
            question: 'Can your automation pipelines connect to legacy on-premise ERPs?',
            answer:
              'Yes. We engineer resilient middleware connectors that interface safely with legacy SQL, AS400, SOAP endpoints, and custom databases.',
          },
          {
            question: 'What is the typical timeline for an enterprise AI deployment?',
            answer:
              'Standard automated workflows and voice systems deploy within 3 to 4 weeks, including knowledge ingestion, compliance calibration, and operator onboarding.',
          },
          {
            question: 'How do you handle data privacy and compliance standards?',
            answer:
              'All solutions deploy directly into your private cloud (AWS, GCP, Azure) with strict role-based access controls, automated PII redaction, and full audit logs.',
          },
        ],
      },
    });
    console.log('Seeded homePage');
  } else {
    console.log('homePage already seeded, skipping');
  }
  if (!homePage.heroCredentials?.length) {
    await payload.updateGlobal({
      slug: 'homePage',
      data: {
        heroCredentials: [
          { label: 'Zero Vendor Lock-In' },
          { label: '100% Code Ownership' },
          { label: 'Sub-500ms Execution' },
        ],
        viewAllServicesLabel: 'View All Services',
        servicesHeading: { badge: 'Capabilities', title: 'Purpose-Built Engineering Across Your Core Operations', description: 'Replace disjointed SaaS subscriptions with integrated agentic infrastructure tailored to your exact operational workflows.' },
        differentiatorsHeading: { badge: 'Why TechCentera', title: 'Engineered for Autonomy, Precision, and Permanent Ownership', description: 'We reject disposable prompt wrappers. We build resilient software infrastructure that scales your operational capacity without recurring software debt.' },
        processHeading: { badge: 'Execution Methodology', title: 'A Disciplined Four-Stage Engineering Lifecycle', description: 'From initial schema audit to sovereign cloud deployment, our process ensures zero downtime and rapid return on investment.' },
        faqHeading: { badge: 'Frequently Asked Questions', title: 'Clear Answers on Architecture, Security, and Governance', description: 'Everything you need to evaluate our engineering approach, deployment parameters, and data sovereignty safeguards.' },
      },
    });
    console.log('Patched homePage section headings (idempotent no-op if already set by the block above)');
  }

  const aboutPage = await payload.findGlobal({ slug: 'aboutPage' });
  if (!aboutPage.hero?.heading) {
    await payload.updateGlobal({
      slug: 'aboutPage',
      data: {
        hero: {
          badge: 'About TechCentera',
          heading: 'Engineering Autonomous Systems You Actually Own.',
          subheading:
            'We help operations and technology leaders eliminate manual work through bespoke AI automation pipelines and custom enterprise software without recurring licensing extortion.',
        },
        whoWeAre: {
          badge: 'Our Focus',
          heading: 'Enterprise Software Built for Operational Leaders',
          paragraphs: [
            {
              text: 'TechCentera was founded to solve a fundamental problem in enterprise technology: companies were trapped between rigid, overpriced SaaS subscriptions and fragile, unconstrained AI experiments.',
            },
            {
              text: 'We engineer mission-critical systems that integrate directly with your existing infrastructure. Our clients gain scalable automated capacity, complete data privacy, and the freedom of total software ownership.',
            },
          ],
        },
        principlesHeading: {
          badge: 'Engineering Philosophy',
          title: 'The Core Principles Guiding Our Architecture',
          description: 'We build software designed to withstand heavy enterprise volume, regulatory scrutiny, and long-term organizational growth.',
        },
        principles: [
          {
            icon: 'Code2',
            title: 'Code Ownership Over SaaS Rental',
            description:
              'We believe core business software is an asset, not a rental. You receive 100% intellectual property ownership with zero recurring seat fees.',
          },
          {
            icon: 'ShieldCheck',
            title: 'Governed AI Over Black-Box Prompts',
            description:
              'We enforce deterministic validation boundaries and structured schemas so your autonomous systems never hallucinate or compromise compliance.',
          },
          {
            icon: 'RefreshCw',
            title: 'Interoperability Over Rip-and-Replace',
            description:
              'We build intelligent bridges to your existing databases, ERPs, and legacy APIs rather than forcing high-risk software migrations.',
          },
        ],
        cta: {
          title: 'Build Your Enterprise Automation Roadmap With Us',
          description: 'Schedule an architectural review with our principal engineers to evaluate your workflows and systems.',
        },
      },
    });
    console.log('Seeded aboutPage');
  } else {
    console.log('aboutPage already seeded, skipping');
  }
  if (!aboutPage.principlesHeading?.title) {
    await payload.updateGlobal({
      slug: 'aboutPage',
      data: {
        principlesHeading: {
          badge: 'Engineering Philosophy',
          title: 'The Core Principles Guiding Our Architecture',
          description: 'We build software designed to withstand heavy enterprise volume, regulatory scrutiny, and long-term organizational growth.',
        },
      },
    });
    console.log('Patched aboutPage.principlesHeading');
  }

  const servicesPage = await payload.findGlobal({ slug: 'servicesPage' });
  if (!servicesPage.hero?.heading) {
    await payload.updateGlobal({
      slug: 'servicesPage',
      data: {
        hero: {
          badge: 'Engineering Hub',
          heading: 'AI Automation & Custom Enterprise Software.',
          subheading:
            'Four specialized engineering disciplines designed to eliminate manual data entry, automate customer interactions, and give your enterprise absolute software autonomy.',
        },
        painPointsHeading: { badge: 'Operational Bottlenecks', title: 'Why Standard SaaS and Raw Prompts Fail Modern Enterprises', description: 'Growing mid-market organizations face increasing operational drag when relying on generic tools and manual workarounds.' },
        painPoints: [
          {
            icon: 'AlertTriangle',
            title: 'The SaaS Seat Tax',
            description: 'Off-the-shelf platforms charge escalating recurring fees without adapting to your unique operational edge.',
          },
          {
            icon: 'Layers',
            title: 'Disconnected Software Silos',
            description: 'Manual data re-entry between CRM, accounting, and ERP engines introduces high error rates and operational lag.',
          },
          {
            icon: 'Lock',
            title: 'Black-Box AI Risks',
            description: 'Unconstrained model prompts hallucinate and breach compliance when deployed without strict verification guardrails.',
          },
        ],
        servicesListHeading: { badge: 'Core Services', title: 'Specialized Systems Engineered for Measured Business Outcomes', description: 'Explore our core service lines. Each system is custom-built, fully owned, and integrated directly into your existing infrastructure.' },
        capabilitiesHeading: { badge: 'Enterprise Standards', title: 'Architectural Standards Included with Every Deployment', description: 'Every system we build includes enterprise-grade security, low-latency performance, and comprehensive documentation.' },
        capabilities: [
          {
            icon: 'Zap',
            title: 'Sub-Second Execution',
            description: 'Real-time voice synthesis and event-driven data sync optimized for ultra-low latency response.',
          },
          {
            icon: 'Lock',
            title: 'Data Sovereignty',
            description: 'Deploy 100% inside your private cloud. Your customer data and models never train third-party systems.',
          },
          {
            icon: 'Layers',
            title: 'Legacy Interoperability',
            description: 'Direct SQL, SOAP, and REST bridges connect modern AI agents to decades-old production databases.',
          },
          {
            icon: 'CheckCircle2',
            title: 'Governed Escalation',
            description: 'Automated confidence checks hand off sensitive or edge-case transactions to human operators instantly.',
          },
        ],
        processHeading: { badge: 'Delivery Lifecycle', title: 'From Schema Discovery to Production Autonomy', description: 'A structured, rapid delivery model that keeps your team informed and in full control at every phase.' },
        processSteps: [
          {
            step: '01',
            title: 'Discovery & Schema Audit',
            description: 'We analyze your operational workflows, database models, API access points, and security constraints.',
          },
          {
            step: '02',
            title: 'Bespoke System Build',
            description: 'We engineer custom agentic pipelines, validation guardrails, and operator interfaces on modern stacks.',
          },
          {
            step: '03',
            title: 'Governed Deployment',
            description: 'We deploy into your VPC, conduct load validation, and transfer 100% of source code and documentation.',
          },
        ],
        faqHeading: { badge: 'Services FAQ', title: 'Common Questions About Implementation & Integration', description: 'Understand our deployment timelines, data privacy architecture, and technical support frameworks.' },
        faqs: [
          {
            question: 'Can we start with a single service before expanding across operations?',
            answer:
              'Yes. Most clients start by automating one high-volume bottleneck—such as voice intake or ticket triage—before expanding into broader workflow sync and custom ERP modules.',
          },
          {
            question: 'How do you ensure seamless integration with our existing CRM and ERP?',
            answer:
              'We build dedicated schema adapters that validate, transform, and sync data bi-directionally with full transactional rollback safety.',
          },
          {
            question: 'Who maintains the software after deployment?',
            answer:
              'You receive full source code, architecture diagrams, and testing suites. We provide ongoing enterprise SLA support or train your internal team for full handover.',
          },
          {
            question: 'What infrastructure is required to host these systems?',
            answer:
              'We deploy standard containerized microservices onto AWS, GCP, Azure, or on-premise Kubernetes clusters with automated health telemetry.',
          },
        ],
        cta: {
          title: 'Ready to Build Bespoke AI Software You Own?',
          description: 'Schedule a technical consultation to review your existing tools, data models, and workflow opportunities.',
        },
        backToHubLabel: '← Back to Services Hub',
        includedCapabilitiesLabel: 'Included Capabilities',
        exploreArchitectureLabel: 'Explore Architecture',
        requestQuoteLabel: 'Request Quote',
        detailIntro: {
          badge: 'Architecture Overview',
          heading: 'Engineered for Mission-Critical Operational Flow',
          paragraph1: 'Traditional off-the-shelf software forces businesses to bend their operational models around rigid templates. We build custom-tailored systems that match your exact business logic, data models, and team roles.',
          paragraph2: 'Every deployment includes deterministic guardrails, real-time telemetry, and complete intellectual property ownership. You operate with absolute sovereignty and zero recurring license taxes.',
        },
        scopeHeading: { badge: 'Scope & Features', title: 'Everything Included in Your Dedicated Deployment', description: 'Every component is custom-engineered, tested against your historical data, and transferred with complete source code.' },
        outcomesHeading: { badge: 'Measured Impact', title: 'Performance Benchmarks Verified in Production', description: 'Real outcomes delivered across customer workflows, data pipelines, and operational capacity.' },
        implementationHeading: { badge: 'Implementation Stages', title: 'Three Stages from Architecture to Autonomy', description: 'Our structured delivery roadmap ensures seamless onboarding and rapid time to value.' },
        relatedServicesHeading: { badge: 'Related Services', title: 'Complementary Systems for Full Operational Coverage', description: 'Explore our other core engineering disciplines to build an integrated automation architecture.' },
        detailFaqBadge: 'Service FAQ',
        detailCta: {
          title: 'Deploy Your Custom {service} Today',
          description: 'Connect with our lead architects to discuss requirements, data schemas, and deployment timelines.',
        },
      },
    });
    console.log('Seeded servicesPage');
  } else {
    console.log('servicesPage already seeded, skipping');
  }
  if (!servicesPage.backToHubLabel) {
    await payload.updateGlobal({
      slug: 'servicesPage',
      data: {
        painPointsHeading: {
          badge: 'Operational Bottlenecks',
          title: 'Why Standard SaaS and Raw Prompts Fail Modern Enterprises',
          description: 'Growing mid-market organizations face increasing operational drag when relying on generic tools and manual workarounds.',
        },
        servicesListHeading: {
          badge: 'Core Services',
          title: 'Specialized Systems Engineered for Measured Business Outcomes',
          description: 'Explore our core service lines. Each system is custom-built, fully owned, and integrated directly into your existing infrastructure.',
        },
        capabilitiesHeading: {
          badge: 'Enterprise Standards',
          title: 'Architectural Standards Included with Every Deployment',
          description: 'Every system we build includes enterprise-grade security, low-latency performance, and comprehensive documentation.',
        },
        processHeading: {
          badge: 'Delivery Lifecycle',
          title: 'From Schema Discovery to Production Autonomy',
          description: 'A structured, rapid delivery model that keeps your team informed and in full control at every phase.',
        },
        faqHeading: {
          badge: 'Services FAQ',
          title: 'Common Questions About Implementation & Integration',
          description: 'Understand our deployment timelines, data privacy architecture, and technical support frameworks.',
        },
        backToHubLabel: '← Back to Services Hub',
        includedCapabilitiesLabel: 'Included Capabilities',
        exploreArchitectureLabel: 'Explore Architecture',
        requestQuoteLabel: 'Request Quote',
        detailIntro: {
          badge: 'Architecture Overview',
          heading: 'Engineered for Mission-Critical Operational Flow',
          paragraph1: 'Traditional off-the-shelf software forces businesses to bend their operational models around rigid templates. We build custom-tailored systems that match your exact business logic, data models, and team roles.',
          paragraph2: 'Every deployment includes deterministic guardrails, real-time telemetry, and complete intellectual property ownership. You operate with absolute sovereignty and zero recurring license taxes.',
        },
        scopeHeading: {
          badge: 'Scope & Features',
          title: 'Everything Included in Your Dedicated Deployment',
          description: 'Every component is custom-engineered, tested against your historical data, and transferred with complete source code.',
        },
        outcomesHeading: {
          badge: 'Measured Impact',
          title: 'Performance Benchmarks Verified in Production',
          description: 'Real outcomes delivered across customer workflows, data pipelines, and operational capacity.',
        },
        implementationHeading: {
          badge: 'Implementation Stages',
          title: 'Three Stages from Architecture to Autonomy',
          description: 'Our structured delivery roadmap ensures seamless onboarding and rapid time to value.',
        },
        relatedServicesHeading: {
          badge: 'Related Services',
          title: 'Complementary Systems for Full Operational Coverage',
          description: 'Explore our other core engineering disciplines to build an integrated automation architecture.',
        },
        detailFaqBadge: 'Service FAQ',
        detailCta: {
          title: 'Deploy Your Custom {service} Today',
          description: 'Connect with our lead architects to discuss requirements, data schemas, and deployment timelines.',
        },
      },
    });
    console.log('Patched servicesPage detail-page fields');
  }

  const contactPage = await payload.findGlobal({ slug: 'contactPage' });
  if (!contactPage.hero?.heading) {
    await payload.updateGlobal({
      slug: 'contactPage',
      data: {
        hero: {
          badge: 'Technical Consultations',
          heading: 'Talk Directly with Our Engineering Team.',
          subheading: 'Review your legacy architecture, automation targets, and data models with our systems architects.',
        },
        responsePromise: {
          badge: '24-Hour SLA Promise',
          title: 'Engineering-First Review',
          description: 'Your request goes straight to technical leads, not high-pressure sales reps. We assess technical feasibility upfront.',
        },
        officeHeading: 'Office & Coordinates',
        headquartersSuffix: ' Headquarters',
        ndaNoteText: 'Mutual NDAs executed upon request',
        faqHeading: { badge: 'Inquiry FAQ', title: 'Common Consultation Questions' },
        faqs: [
          {
            question: 'How quickly will your team respond?',
            answer: 'Our principal architects review and respond to every verified inquiry within 24 business hours.',
          },
          {
            question: 'Do you execute non-disclosure agreements before review?',
            answer: 'Yes. We provide standard mutual NDAs prior to analyzing any proprietary database schemas or workflows.',
          },
          {
            question: 'Can we schedule a live technical discovery call directly?',
            answer: 'Yes. After receiving your initial project overview, our team shares a direct engineering calendar booking link.',
          },
        ],
      },
    });
    console.log('Seeded contactPage');
  } else {
    console.log('contactPage already seeded, skipping');
  }
  if (!contactPage.officeHeading) {
    await payload.updateGlobal({
      slug: 'contactPage',
      data: {
        officeHeading: 'Office & Coordinates',
        headquartersSuffix: ' Headquarters',
        ndaNoteText: 'Mutual NDAs executed upon request',
        faqHeading: {
          badge: 'Inquiry FAQ',
          title: 'Common Consultation Questions',
        },
      },
    });
    console.log('Patched contactPage fields');
  }

  const blogPage = await payload.findGlobal({ slug: 'blogPage' });
  if (!blogPage.hero?.heading) {
    await payload.updateGlobal({
      slug: 'blogPage',
      data: {
        hero: {
          badge: 'Engineering Publications',
          heading: 'Architecture & Insights.',
          subheading: 'Technical essays on enterprise AI governance, legacy data integration, and software ownership economics.',
        },
        categories: ['All Articles', 'Enterprise AI', 'System Integration', 'Technology Strategy'].map((name) => ({ name })),
        cta: {
          title: 'Looking for Specific Architectural Advice?',
          description: 'Connect directly with our engineering authors to discuss your enterprise systems roadmap.',
        },
        postBackLabel: 'Back to Publications',
        postTocLabel: 'Table of Contents',
        postAuthorSuffix: ' at TechCentera',
        postContinueReadingBadge: 'Continue Reading',
        postRelatedHeading: 'Related Publications',
        postReadArticleLabel: 'Read Article',
        postCta: {
          title: 'Transform Your Operations with Governed Architecture',
          description: 'Book a technical discovery session to explore custom AI and software for your enterprise.',
        },
      },
    });
    console.log('Seeded blogPage');
  } else {
    console.log('blogPage already seeded, skipping');
  }
  if (!blogPage.postBackLabel) {
    await payload.updateGlobal({
      slug: 'blogPage',
      data: {
        postBackLabel: 'Back to Publications',
        postTocLabel: 'Table of Contents',
        postAuthorSuffix: ' at TechCentera',
        postContinueReadingBadge: 'Continue Reading',
        postRelatedHeading: 'Related Publications',
        postReadArticleLabel: 'Read Article',
        postCta: {
          title: 'Transform Your Operations with Governed Architecture',
          description: 'Book a technical discovery session to explore custom AI and software for your enterprise.',
        },
      },
    });
    console.log('Patched blogPage post-page fields');
  }

  const privacyPolicy = await payload.findGlobal({ slug: 'privacyPolicy' });
  if (!privacyPolicy.title) {
    await payload.updateGlobal({
      slug: 'privacyPolicy',
      data: {
        badge: 'Data Governance',
        title: 'Privacy Policy',
        lastUpdated: 'Last updated: August 2026',
        body: markdownToLexical(
          [
            '## 1. Enterprise Data Sovereignty',
            'TechCentera Inc. ("TechCentera") is committed to absolute data sovereignty. When you deploy our custom AI systems, all customer conversations, database records, and operational logs remain within your designated cloud perimeter (AWS, GCP, Azure, or on-premise).',
            '## 2. Zero Model Training on Customer Data',
            'We strictly enforce contractual and technical zero-data retention policies with underlying inference providers. Your proprietary inputs and corporate data are never used to train public or commercial foundation models.',
            '## 3. Information Collection & Contact Inquiries',
            'Information submitted via our consultation and contact forms (name, work email, company, and project scope) is used solely to evaluate technical feasibility and respond to your direct inquiry. We never sell, rent, or lease corporate contact records.',
            '## 4. Compliance & Security Inquiries',
            'For compliance audits, mutual NDAs, or security questionnaires, contact our data protection team directly at contact@techcentera.com.',
          ].join('\n\n')
        ),
      },
    });
    console.log('Seeded privacyPolicy');
  } else {
    console.log('privacyPolicy already seeded, skipping');
  }

  const termsOfService = await payload.findGlobal({ slug: 'termsOfService' });
  if (!termsOfService.title) {
    await payload.updateGlobal({
      slug: 'termsOfService',
      data: {
        badge: 'Legal Framework',
        title: 'Terms of Service',
        lastUpdated: 'Last updated: August 2026',
        body: markdownToLexical(
          [
            '## 1. Scope of Engagement',
            'These Terms of Service govern the delivery of bespoke software engineering, AI automation pipelines, and technical advisory services provided by TechCentera Inc.',
            '## 2. Intellectual Property & Code Ownership',
            'Upon full settlement of project invoices pursuant to a Statement of Work (SOW), TechCentera transfers 100% of custom source code, schema definitions, and workflow scripts to the client organization without recurring license fees.',
            '## 3. Warranties & Deployment Standards',
            'All deliverables undergo rigorous acceptance testing and schema validation. Post-handover support, SLA guarantees, and infrastructure monitoring are governed by specific service level agreements agreed upon prior to project kickoff.',
            '## 4. Governing Law',
            'These terms and related enterprise contracts are governed by and construed in accordance with the laws of the State of Delaware, without regard to conflict of law principles.',
          ].join('\n\n')
        ),
      },
    });
    console.log('Seeded termsOfService');
  } else {
    console.log('termsOfService already seeded, skipping');
  }

  console.log('Seed complete.');
  await payload.destroy();
}

await run();
