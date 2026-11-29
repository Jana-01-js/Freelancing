import {
  AppNotification,
  EnquiryItem,
  InvoiceItem,
  ProjectItem,
  QuotationItem,
  ServiceItem,
  VaultFile,
} from '../types';

export const STUDIO_CONTACT = {
  brand: 'NexusFlow',
  email: 'ljlogeshjana@gmail.com',
  phoneDisplay: '+91 81225 99306',
  phoneHref: 'tel:+918122599306',
  whatsappUrl: 'https://wa.me/918122599306',
  location: 'Coimbatore, Tamil Nadu, India — 641019',
  shortLocation: 'Coimbatore, TN',
  logoUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrDJj7NneYauFS61oV8Pjvz2-t3aAmbdgRZaSQWPbd5Kq6OpIPkti3KtxnzJ2I-Y-Oi11Qi8M42US6BMW0NW6_727pNBBbj60yg_4ELbSf5e4Fa5fQ5rRoeOH3Z04LoWkHq_xhW-UkoulrLcdLnp3YBMxD6mLuzGjpwE5Pi0qUBoJlicqRFh_89P5nPejRmXb96OBfdMcj3nhomvWfrUyDxW_5bUpfLTsSGuITcnjz4',
  pmPortraitUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDixs5-nXoDU04B9k6AVCY1WNf5D8_BkKFUf5UF3bpcY03hE09WHa2kVyu5rvLb39wUswBmoWRV-4loApw10h6XSEhqTfwtMh7PArB36p1zAwXsmwYbwPSwSLBed1RIa97Rj-eOkC3-AMUt21ijm1PjrjBsvfS8yRxf-hCzJwjgl89eTD4Js5EUI01Vzx2B7MjFtdaN2krTJGgXEJxbMrzccSh6HSc34JgkjIfU57U',
  webShowcaseUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDne0N6sZ3AegMiNrWbLCujgwZf4paBT2H75omrJRi_LliabsvtNt0w_2SOd_c7Lp-5XDaAblUGHErFCGRKYQmrun8OfLFkEfV9Gqq83BmeeiMKeEuhGPV0ydCJonQacWFcjHxhhTF_NDo-mIQGJOBC3N04HmX3w-u4eFviKxs4gGPesU3oZD3eaDlX5MwYZtovV0azzjOEDR1Ge_6oAn33nv0lwiA3NXjZ1MAjHDU',
  adShowcaseUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC7b2jxuo-5qYv-_4_64jkcvwEuGNzOu3GawRja3Rt5DoCZJ_1EDtVoll_3ZUAtJc8PEdTHJMFBnZFPbVqktNDQzyw6hB1K1_N_2C7t_wAxeqWfZFKKTSFsZdV4toxy0r7kHB3v4_fiKaYkIIC-2RGFHlwIh9SLLPBkMG6Vj0cLH7BGSqs4adT-2-IxC1VpD-tFsXj7KXCilEFd75bk_G9Am3auEYGMXXjtXWXjsMI',
  caseStudyCrmUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDpVauZrAwbKUmg-lyLa9ffARVE9qyK77lFbSUjABVy6agFSz7ugD2nnaIPwsD0ebFtiSwe1BmuIvAlSBHRcrweyv6jvRVdRV3FGwvbWQCgQBHMD3us4b40YPQrtpTMFVsJ4gaBQ-JgtpzhgeS9Je9diCXYy5EAbQutMWmpSPklcnEwCreltz0NUzLl1r9YW_GMLu1VPv0jRgp2GmejN9FiNX9PV-h9lZGwAs-ZtEY',
  caseStudyReelUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAXbn_N07PBe_VrNplGa7wLEp2sObxA8B4u0M_amCc0WVm6Iuc7i4UGOq1C_Og0vK-IGpJ3n4ih8DXhxTdJy50oWMwrfti3SVcsOuer_F24VDB8qGecMGA8i3nx6550NigvtsIqHpEpifnZTkUANWtwOywYoc_3o3lBWYJFKw7hNozjqz6o-piMvrgm6ozbqfhlQhCI50Ykm1A0bH0__-EstDZmkKL155MsGiHwBII',
  crmDetailPreviewUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAsMwqY_MqYyoys1ZTYr4nsjuiKgrlDkCHSo2uE6VWISSzBs-icFQ3iJCiZjQnvE9fuVXTyqb66CNO_5-8LRIsBx_FO_LXokE_a2ZxhpfQMS0X_W2Vtub4aYAeVrgneK2Hh_1VIkwFlsj79vW8txYg9KO6v_5XjyT6upPPggoSQ5pU-ZurQkT3Jn8Pqr_uz5G43j9UbjUPkQOVcKu_sMj6Dc370QbaGRTHA4gEqaDs',
  adminQualityNodeUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDXWeojLxYP7RhndS4LbmokCXOBLmNNdI_J5R5eiGbbNTKxr_7RTEZ0weGUCcYJmi4Kltjgcws3S1N5pS3p_48TqXyIC5MKIouwSA6JK41GyjbZ2rxh2vLteyKVdC112Wdgkgk4Lci6nXC_uxrX6Q07CivsFNOAV5ox0G_4Ftr_2tuhYqiMkuKbJizPdQSqs-SotvsDj1YGhLX5GCCCGiQSgsFhnyyIf1J-82_BnRY',
};

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'crm',
    number: 1,
    title: 'Custom CRM Systems',
    shortTitle: 'CRM Systems',
    subtitle: 'Automated revenue tracking & lifecycle operations',
    description:
      'Custom pipelines, multi-tier lead tracking, revenue analytics, automated WhatsApp notifications, and team permissions tailored to your workflow.',
    category: 'software',
    badgeLabel: 'High Demand',
    overlayTag: 'Enterprise Ops',
    overlaySubTag: 'Tier 3 Scaled',
    icon: 'hub',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDXcaRDzv5HbT4Ykh9P1UyuGf5IY53OzFlh3hds_kkajEoPLjzXvihfD7d5UrmiOnfq265RYugeerKa3vZAOXmnxUCJKZSjHiCa8_zyR-eEKMI8Ed13WBrI0fedoeP2W1xWSln1YPvof2sJIClkoPxj-rtVhUGWFW2k275FwmJnmnqtpqhauN5yigKUg8iQ_LVBEpumafKaT0HXxGBPLVAeTdO_5L0IvZOABZmrZJI',
    imageAlt:
      'Enterprise CRM dashboard showing dynamic lead pipelines and customer analytics',
    basePrice: 35000,
    priceDisplay: '₹35,000+',
    turnaround: '2 - 3 Weeks',
    highlightFeature: 'Role RBAC Inc.',
    deliverables: [
      'Custom Lead Pipelines',
      'Customer Histories',
      'Role Permissions',
      'Live Sales Tracking',
    ],
    tags: ['Lead Scoring', 'Revenue Forecast', 'API Integrations'],
    active: true,
    detailHeadline: 'Custom Business CRM Systems & Workflows',
    detailSubheadline:
      'Engineered specifically around your pipeline. Autonomous routing, native WhatsApp records, and zero recurring user-license penalties.',
    metrics: [
      { value: '100%', label: 'Code Ownership' },
      { value: '$0', label: 'Per-Seat Fees' },
      { value: '< 3wks', label: 'Go-Live Turn' },
    ],
    roadmap: [
      {
        step: 1,
        title: 'Milestone 1: Wireframing & Schemas',
        desc: 'Entity relationship mapping, bespoke funnel UI mockups, and authorization matrix sign-off.',
        timing: 'Days 1 - 4',
      },
      {
        step: 2,
        title: 'Milestone 2: Pipeline Config & Automations',
        desc: 'Custom stage webhooks, instant WhatsApp templates, automated calendar & contract triggers.',
        timing: 'Days 5 - 11',
      },
      {
        step: 3,
        title: 'Milestone 3: Data Migration & Sync',
        desc: 'Cleaning legacy contact CSVs, field transformation, and bidirectional ERP/QuickBooks connectors.',
        timing: 'Days 12 - 16',
      },
      {
        step: 4,
        title: 'Milestone 4: Training & Production Handover',
        desc: 'Role testing (Admin, Reps), team onboarding video library, and full repository IP transfer.',
        timing: 'Days 17 - 21 (Go-Live)',
      },
    ],
    modules: [
      {
        icon: 'view_kanban',
        title: 'Lead & Deal Pipeline Stages',
        desc: 'Dynamic kanban boards with custom status gates, SLA countdown timers, and autonomous webhook dispatchers when deals linger past thresholds.',
        tags: ['Auto-Routing', 'Deal Decay Alert'],
      },
      {
        icon: 'forum',
        title: 'Customer DB & WhatsApp Chat Logs',
        desc: 'Unified contact timeline capturing multi-channel interactions, automated WhatsApp chat record transcription, call notes, and document vaulting.',
        tags: ['Meta Cloud API', 'Full History Vault'],
      },
      {
        icon: 'security',
        title: 'Granular Role-Based Access (RBAC)',
        desc: 'Multi-tier privilege matrices: Executive Admin (all org data), Field Sales Reps (isolated territory leads only), and Support Leads.',
        tags: ['Rep Privacy Shield', 'Field-Level Masking'],
      },
      {
        icon: 'query_stats',
        title: 'Revenue Analytics & PDF/CSV Export',
        desc: 'Real-time conversion funnels, rep quota pacing, pipeline forecast simulations, and one-tap generation of branded executive audit decks.',
        tags: ['Instant PDF Engine', 'Scheduled Summaries'],
      },
    ],
    tiers: [
      {
        name: 'Core Pipeline CRM',
        tag: 'Fast Start',
        priceLabel: '₹35,000 / $1,499',
        description:
          'Ideal for specialized teams seeking a clutter-free deal pipeline and contact hub.',
        features: [
          'Up to 5 pipeline workflows',
          'Lead management & interaction records',
          'CSV export & mobile responsive layout',
          'One-time cost, 0 monthly seat charges',
        ],
      },
      {
        name: 'Full Autonomous Suite',
        tag: 'Turnkey Agency / Enterprise',
        priceLabel: '₹68,000 / $2,899',
        description:
          'Complete workflow automation, deep WhatsApp integrations, and role-based clearance.',
        features: [
          'Unlimited team members & custom pipelines',
          'Two-way WhatsApp sync & auto-responders',
          'Role-Based Clearance (Admin, Rep, Support)',
          'Full source code handover & cloud deployment',
        ],
        featured: true,
      },
    ],
  },
  {
    id: 'website',
    number: 2,
    title: 'Modern Website Dev',
    shortTitle: 'Website Dev',
    subtitle: 'Performant business portals & e-commerce engines',
    description:
      'Ultra-fast corporate portals, Shopify/WooCommerce e-commerce, product landing pages, and interactive web apps with unmatched SEO scores.',
    category: 'software',
    badgeLabel: 'Core Engineering',
    overlayTag: 'Web & SaaS',
    overlaySubTag: 'Fast Turnaround',
    icon: 'web',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuByqU9e-rffXH5kjh6VHnFlcYJ5Yap9hJhFP3QMOcUZ58ovD_Lhq--S-ZTw875biT4ONId0_UseHe9VTWXYD_zATjIAqRfnN7fv2CAnH-7F87ulAS-uWuAWqVFD3_n0Hhd3ijVN7lZ_AKqmZ1jwdYalMN-Dwi-M9XS5wYLyvUJPzL_1JNcI1cryTeFgriFYW0ocZd51YVIaXz-7QlaSEsSDl5sAlm6apQaHIZ33-Es',
    imageAlt: 'Responsive SaaS web platform displayed on laptop and smartphone',
    basePrice: 18000,
    priceDisplay: '₹18,000+',
    turnaround: '5 - 10 Days',
    highlightFeature: 'Direct WhatsApp CTA',
    deliverables: [
      'SaaS Landing Pages',
      'E-Commerce Integrations',
      'SEO Speed Optimization',
      'Automated Lead Hooks',
    ],
    tags: ['Next.js', 'Tailwind CSS', 'Mobile Responsive'],
    active: true,
    detailHeadline: 'High-Velocity Modern Web & SaaS Engineering',
    detailSubheadline:
      'Sub-second web applications engineered for conversion, technical SEO authority, and seamless payment or WhatsApp lead capture.',
    metrics: [
      { value: '99/100', label: 'Core Web Vitals' },
      { value: '< 0.8s', label: 'First Paint' },
      { value: '5-10d', label: 'Delivery Window' },
    ],
    roadmap: [
      {
        step: 1,
        title: 'Milestone 1: UX Architecture & Wireframe',
        desc: 'Conversion funnel layout, responsive component specs, and brand typography calibration.',
        timing: 'Days 1 - 2',
      },
      {
        step: 2,
        title: 'Milestone 2: Frontend & Motion Build',
        desc: 'Responsive React/Next.js build with crisp micro-interactions and accessibility compliance.',
        timing: 'Days 3 - 6',
      },
      {
        step: 3,
        title: 'Milestone 3: CMS, Payments & Lead Hooks',
        desc: 'Razorpay/Stripe checkout, WhatsApp lead routing, and structured JSON-LD SEO tags.',
        timing: 'Days 7 - 8',
      },
      {
        step: 4,
        title: 'Milestone 4: Edge Deployment & Audit',
        desc: 'SSL provisioning, Lighthouse verification, and complete repository transfer.',
        timing: 'Days 9 - 10',
      },
    ],
    modules: [
      {
        icon: 'speed',
        title: 'Performance-First Architecture',
        desc: 'Static edge caching, optimized image pipelines, and lean JS bundles built for mobile and desktop speed.',
        tags: ['Next.js / Vite', 'Edge CDN'],
      },
      {
        icon: 'shopping_bag',
        title: 'E-Commerce & Payment Checkouts',
        desc: 'Razorpay, Stripe, and GST-ready invoice automation with instant WhatsApp order confirmations.',
        tags: ['Razorpay Sync', 'GST Ready'],
      },
    ],
    tiers: [
      {
        name: 'Conversion Landing Suite',
        tag: 'Launch Sprint',
        priceLabel: '₹18,000',
        description: 'High-impact multi-section landing page with lead capture and WhatsApp sync.',
        features: [
          'Custom responsive UI & copy layout',
          'Technical SEO & OpenGraph metadata',
          'Direct WhatsApp & email lead routing',
          'Delivered in 5 business days',
        ],
      },
      {
        name: 'Full Web App / E-Commerce',
        tag: 'Growth Flagship',
        priceLabel: '₹42,000',
        description: 'Multi-page portal, CMS management, payment gateway, and analytics dashboard.',
        features: [
          'Up to 10 custom pages + admin CMS',
          'Razorpay / Stripe payment integration',
          'Blog & dynamic catalog filtering',
          'Full GitHub source code handover',
        ],
        featured: true,
      },
    ],
  },
  {
    id: 'market_research',
    number: 3,
    title: 'Market & Competitor Intel',
    shortTitle: 'Market Research',
    subtitle: 'Validated data-driven benchmarks & SWOT matrices',
    description:
      'Data-backed SWOT analysis, competitor pricing matrices, market saturation studies, and verifiable market sources to validate new ventures.',
    category: 'strategy',
    badgeLabel: 'Intelligence',
    overlayTag: 'Strategic Intel',
    overlaySubTag: 'Data Verified',
    icon: 'manage_search',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCd084X2a0ZFyfnI7Z1N0gHmRcaaTWz3AW4uzAD8Ytx9XoaLCqguAhv1LxyVeCvZo8NSMn1e1rvpvD3YCVzn0yIj8Jk21DolpuSRDnLY4B-ltzRgwyR7Geyn24Z40oxqVvVVMqXpJgh0yaW0Zi_ZiTPYx8Fa4YT7tIRlZKoJwYjaSdwpjSKujigKfpdF1Yu-lnpXjxzoW38CnHV8vqqXWJWFXXME5ZqdTDrz7FHOX0',
    imageAlt: 'Strategic market intelligence board showing competitor pricing matrices',
    basePrice: 12000,
    priceDisplay: '₹12,000+',
    turnaround: '4 - 7 Days',
    highlightFeature: '15+ Competitors',
    deliverables: [
      'Competitor Pricing Grid',
      'Rigorous SWOT Maps',
      'Verified Primary Sources',
      'Opportunity Pitch Report',
    ],
    tags: ['Competitor Pricing', 'TAM & SAM Sizing', 'Verifiable Reports'],
    active: true,
    detailHeadline: 'Market Research & Competitive Intelligence',
    detailSubheadline:
      'Eliminate guesswork before capital allocation with cited TAM/SAM sizing, competitor pricing teardowns, and whitespace mapping.',
    metrics: [
      { value: '15+', label: 'Rivals Audited' },
      { value: '100%', label: 'Cited Sources' },
      { value: '4-7d', label: 'Turnaround' },
    ],
    roadmap: [
      {
        step: 1,
        title: 'Milestone 1: Hypothesis & Segment Scope',
        desc: 'Define target geography, ICP personas, and benchmark competitor roster.',
        timing: 'Day 1',
      },
      {
        step: 2,
        title: 'Milestone 2: Primary & Pricing Teardown',
        desc: 'Audit feature matrices, pricing tiers, acquisition channels, and customer review gaps.',
        timing: 'Days 2 - 4',
      },
      {
        step: 3,
        title: 'Milestone 3: TAM/SAM & SWOT Synthesis',
        desc: 'Bottom-up market sizing model and strategic positioning recommendations.',
        timing: 'Days 5 - 6',
      },
      {
        step: 4,
        title: 'Milestone 4: Executive Briefing',
        desc: 'Deliver PDF dossier, spreadsheet model, and 30-minute founder walkthrough.',
        timing: 'Day 7',
      },
    ],
    modules: [
      {
        icon: 'table_chart',
        title: 'Competitor Pricing & Feature Matrix',
        desc: 'Side-by-side breakdown of unit economics, packaging, and customer complaint clusters.',
        tags: ['Excel / CSV', 'Source Linked'],
      },
      {
        icon: 'insights',
        title: 'TAM / SAM / SOM Sizing Model',
        desc: 'Defensible bottom-up and top-down calculations ready for investor due diligence.',
        tags: ['Investor Grade', 'Regional Split'],
      },
    ],
    tiers: [
      {
        name: 'Focused Niche Scan',
        tag: 'Validation',
        priceLabel: '₹12,000',
        description: 'Rapid competitive audit across 8 rivals with pricing & positioning takeaways.',
        features: [
          '8 competitor teardowns',
          'SWOT & whitespace summary',
          'Executive PDF report',
          '4-day turnaround',
        ],
      },
      {
        name: 'Deep Venture Dossier',
        tag: 'Boardroom Grade',
        priceLabel: '₹24,000',
        description: 'Comprehensive 15+ rival benchmark, TAM/SAM model, and go-to-market deck.',
        features: [
          '15+ regional & global competitors',
          'Editable financial & TAM spreadsheet',
          'Investor-ready slide deck',
          'Live founder debrief call',
        ],
        featured: true,
      },
    ],
  },
  {
    id: 'biz_analysis',
    number: 4,
    title: 'Business Growth Analysis',
    shortTitle: 'Business Analysis',
    subtitle: 'Data bottleneck diagnostics & executive decks',
    description:
      'Pinpoint operational bottlenecks, discover revenue leakages, develop live KPI dashboards, and receive investor-ready presentation decks.',
    category: 'strategy',
    badgeLabel: 'Strategy',
    overlayTag: 'Auditing & Ops',
    overlaySubTag: 'Exec Ready',
    icon: 'analytics',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBg1SW91UodVckmwVUW5tv13MMgGzOVZw_rzytrMwd5ruRx-Vwi2FoqloZWaZPKNpphBa5GJACuovyCrSapq7dVUXamZ3t9biSqHHPXnPdId64vcieJEW5YuCiAWgmroBvuy599cyGnTGEsJ1_A-gBK0WasKd4Eqi02nA81cjEeXQC0KBwEFDcJ2IulGiAEK6nYp1md0jg_aV_vMcjXBItcc3tsb_O99Z1f_ywx5Ck',
    imageAlt: 'Executive business performance presentation with interactive KPI charts',
    basePrice: 15000,
    priceDisplay: '₹15,000+',
    turnaround: '5 - 8 Days',
    highlightFeature: 'Includes PPT Deck',
    deliverables: [
      'Friction & Funnel Audits',
      'Interactive KPI Models',
      'Full Comprehensive PDF',
      'Pitch-Ready Presentation',
    ],
    tags: ['Operational KPIs', 'Board-Ready PPT', 'Margin Expansion'],
    active: true,
    detailHeadline: 'Business Diagnostics & Revenue Growth Intelligence',
    detailSubheadline:
      'Uncover hidden margin leaks, streamline unit economics, and equip leadership with real-time KPI telemetry.',
    metrics: [
      { value: '+24%', label: 'Avg Margin Lift' },
      { value: 'KPI', label: 'Live Dashboards' },
      { value: '5-8d', label: 'Turnaround' },
    ],
    roadmap: [
      {
        step: 1,
        title: 'Milestone 1: Data Ingestion & Audit',
        desc: 'Review sales CSVs, funnel drop-offs, and unit cost structures under strict NDA.',
        timing: 'Days 1 - 2',
      },
      {
        step: 2,
        title: 'Milestone 2: Bottleneck & Leakage Mapping',
        desc: 'Quantify conversion friction across lead response, fulfillment, and retention.',
        timing: 'Days 3 - 5',
      },
      {
        step: 3,
        title: 'Milestone 3: Interactive KPI Suite',
        desc: 'Build clean automated reporting views and 90-day margin expansion roadmap.',
        timing: 'Days 6 - 7',
      },
      {
        step: 4,
        title: 'Milestone 4: Boardroom Deck Handover',
        desc: 'Deliver comprehensive PDF + editable PPT presentation for stakeholders.',
        timing: 'Day 8',
      },
    ],
    modules: [
      {
        icon: 'monitoring',
        title: 'Funnel & Margin Diagnostics',
        desc: 'Pinpoint exact drop-off steps and high-cost manual processes ripe for AI automation.',
        tags: ['Unit Economics', 'Cohort Audit'],
      },
      {
        icon: 'co_present',
        title: 'Board-Ready Strategy Deck',
        desc: 'Executive slides synthesizing metrics, risks, and prioritized action items.',
        tags: ['Editable PPTX', 'PDF Brief'],
      },
    ],
    tiers: [
      {
        name: 'Operational Audit Pack',
        tag: 'Diagnostics',
        priceLabel: '₹15,000',
        description: 'Full funnel & cost leakage report with actionable 60-day optimization plan.',
        features: [
          'Sales & ops bottleneck audit',
          'Comprehensive PDF findings',
          'Prioritized automation matrix',
          '5-day delivery',
        ],
      },
      {
        name: 'Executive BI + Board Deck',
        tag: 'Full Advisory',
        priceLabel: '₹28,000',
        description: 'Interactive KPI dashboard model plus investor-grade presentation deck.',
        features: [
          'Live KPI spreadsheet / BI dashboard',
          '18-slide boardroom PPTX deck',
          '90-day revenue growth forecast',
          'Executive review workshop',
        ],
        featured: true,
      },
    ],
  },
  {
    id: 'ai_ads',
    number: 5,
    title: 'AI Ad & Content Studio',
    shortTitle: 'AI Ads & UGC',
    subtitle: 'UGC AI spokespersons & luxury cinematic ads',
    description:
      'UGC-style viral hooks, cinematic hyper-realistic product videos, 3D AI avatar promotions, and multilingual ad assets formatted for Meta & YouTube.',
    category: 'aimedia',
    badgeLabel: 'Viral Creative',
    overlayTag: 'Dual AI Studio',
    overlaySubTag: '4K Rendered',
    icon: 'movie',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAnCWXkN-gXljZJRBCHqUtbDR6cblxdM6tj8-w99WR8_kRa5GVKk3xLPyJeVnLe_LBkaAuWyNOE9LIXvodY2O9LTPdcBNkmaabk6-24W8WzF6jou3b5NQFUaSsZkoxuP-R8W4DrHPSlmWyyp2OAQVvFKwZs1PxJYrIh-imumREh7F0-qmlGe5rffOXZP_FrhFy1CoHSvGPZFW_uPUa9gPdwhWcrAgaMozHC1lqbs8c',
    imageAlt: 'Cinema video production setup showcasing AI avatar rendering',
    basePrice: 9500,
    priceDisplay: '₹9,500+',
    turnaround: '48 - 72 Hours',
    highlightFeature: 'Multilingual Sync',
    deliverables: [
      'Custom Scripting & Hooks',
      'Natural Voice Synthesis',
      'Vertical (9:16) & (16:9)',
      'Motion Captions & SFX',
    ],
    tags: ['UGC Formats', '4K Video AI', 'High Ad-CTR'],
    active: true,
    detailHeadline: 'AI Commercial Reels & UGC Ad Studio',
    detailSubheadline:
      'Studio-grade 4K product commercials and multilingual UGC spokespersons delivered in 72 hours at a fraction of shoot costs.',
    metrics: [
      { value: '4.8x', label: 'Avg Client ROAS' },
      { value: '4K', label: 'Cinema Output' },
      { value: '48-72h', label: 'Turnaround' },
    ],
    roadmap: [
      {
        step: 1,
        title: 'Milestone 1: Hook Script & Storyboard',
        desc: 'Write 3-second scroll-stopping hooks, voiceover scripts, and visual shot list.',
        timing: 'Hours 1 - 12',
      },
      {
        step: 2,
        title: 'Milestone 2: Neural Generation & Lip-Sync',
        desc: 'Render hyper-realistic product scenes or multilingual AI presenters.',
        timing: 'Hours 13 - 36',
      },
      {
        step: 3,
        title: 'Milestone 3: Color Grade, SFX & Captions',
        desc: 'Studio sound mixing, kinetic typography captions, and 9:16 + 16:9 formatting.',
        timing: 'Hours 37 - 60',
      },
      {
        step: 4,
        title: 'Milestone 4: Ad Variations Handover',
        desc: 'Deliver master 4K files ready for Meta Ads, Instagram Reels, and YouTube Shorts.',
        timing: 'Hours 61 - 72',
      },
    ],
    modules: [
      {
        icon: 'face',
        title: 'Tier A: Viral UGC Presenters',
        desc: 'Natural-sounding regional & English AI creators tailored for high-CTR performance ads.',
        tags: ['Tamil / English', 'Lip-Sync'],
      },
      {
        icon: 'movie_filter',
        title: 'Tier B: Luxury Cinematic 3D Ads',
        desc: 'Dramatic studio lighting, macro product shots, and atmospheric motion sequences.',
        tags: ['4K ProRes', 'Sound Design'],
      },
    ],
    tiers: [
      {
        name: 'Single Hero Commercial',
        tag: 'Starter Ad',
        priceLabel: '₹9,500',
        description: 'One 30-second high-conversion 4K AI ad with 2 hook variations.',
        features: [
          'Custom script & voiceover',
          '2 opening hook variations',
          '9:16 Reels + 16:9 YouTube cuts',
          '48-hour delivery',
        ],
      },
      {
        name: 'Performance Ad Suite (6x)',
        tag: 'Scale Campaign',
        priceLabel: '₹25,000',
        description: '6 A/B tested UGC & cinematic commercials engineered for paid acquisition.',
        features: [
          '6 full 4K commercial creatives',
          'Multilingual voice tracks (EN + Regional)',
          'Motion captions & sound mixing',
          '2 rounds of frame-level revisions',
        ],
        featured: true,
      },
    ],
  },
  {
    id: 'ai_voice',
    number: 6,
    title: 'AI Voice Calling Agents',
    shortTitle: 'AI Voice Agent',
    subtitle: '24/7 inbound support & automated outbound qualification',
    description:
      'Humanlike telephone agents for instant inbound customer support, qualification calls, outbound follow-ups, and calendar booking in regional accents.',
    category: 'aimedia',
    badgeLabel: '24/7 Automation',
    overlayTag: 'Voice AI',
    overlaySubTag: '<600ms Latency',
    icon: 'support_agent',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBLNalK29EAzOcTiTK4zzD4t-0XfOsy-a33__EtnDPpruMIVaAHS_VBaBzuCMsPHPCSEfcVWcTrGZdWKznLjaGcnbpEs-2MVFAl9b45n6a6LHs-1YjIKpV9daQuQ8o7v7MmLjihghZYPuAQd882FyaOOKhXSOKkCgnp8vSmfswcVpgbdFDS1hj8sfSpV5yQ7TW_Aa2p6wkYBPISSroDA-xBgRRiQk4FxclAUh3V2bI',
    imageAlt: 'Sound wave visualizations representing AI voice calling agents',
    basePrice: 24000,
    priceDisplay: '₹24,000+',
    turnaround: '7 - 12 Days',
    highlightFeature: 'CRM Real-time Sync',
    deliverables: [
      'Inbound Lead Answering',
      'Outbound Lead Nurturing',
      'Direct Calendar Booking',
      'Live Demo Sandbox',
    ],
    tags: ['Zero Latency', 'Calendar Sync', 'Tamil & English'],
    active: true,
    detailHeadline: 'Autonomous AI Voice Calling Agents (Inbound & Outbound)',
    detailSubheadline:
      'Sub-600ms conversational voice agents fluent in English and Tamil, synced directly to your CRM and booking calendar.',
    metrics: [
      { value: '<600ms', label: 'Voice Latency' },
      { value: '24/7', label: 'Call Coverage' },
      { value: 'EN + TA', label: 'Bilingual Fluently' },
    ],
    roadmap: [
      {
        step: 1,
        title: 'Milestone 1: Call Script & Persona Design',
        desc: 'Map objection handling trees, greeting tone, and qualification criteria.',
        timing: 'Days 1 - 3',
      },
      {
        step: 2,
        title: 'Milestone 2: Telephony Trunk & Voice Model',
        desc: 'Connect Exotel/Twilio SIP trunks with ultra-low latency neural voice synthesis.',
        timing: 'Days 4 - 7',
      },
      {
        step: 3,
        title: 'Milestone 3: CRM & Calendar Webhooks',
        desc: 'Live call summaries, transcripts, and Google Calendar / WhatsApp booking triggers.',
        timing: 'Days 8 - 10',
      },
      {
        step: 4,
        title: 'Milestone 4: Sandbox Stress Testing',
        desc: 'Test noisy environments, interruptions, and handoff to live human reps.',
        timing: 'Days 11 - 12',
      },
    ],
    modules: [
      {
        icon: 'phone_in_talk',
        title: 'Bilingual Inbound Receptionist',
        desc: 'Answers unlimited concurrent calls with zero hold music and instant FAQ resolution.',
        tags: ['Zero Missed Calls', 'Smart Transfer'],
      },
      {
        icon: 'event_available',
        title: 'Outbound Qualification & Booking',
        desc: 'Calls new web/Meta leads within 15 seconds to qualify budget and book calendar slots.',
        tags: ['15s Speed-to-Lead', 'CRM Sync'],
      },
    ],
    tiers: [
      {
        name: 'Inbound Concierge Agent',
        tag: 'Support & Booking',
        priceLabel: '₹24,000',
        description: '24/7 inbound AI receptionist with FAQ knowledge base and calendar sync.',
        features: [
          'LLM fine-tuning & custom prompts',
          'Twilio / Exotel trunk integration',
          'Call recording & transcript logs',
          '7-day turnaround',
        ],
      },
      {
        name: 'Omnichannel Sales Voice Suite',
        tag: 'Inbound + Outbound',
        priceLabel: '₹48,000',
        description: 'Bilingual inbound + automated outbound lead qualification with CRM webhooks.',
        features: [
          'English + Tamil voice switching',
          'Instant outbound web-lead callback',
          'Two-way CRM & WhatsApp follow-up',
          'Dedicated sandbox & monitoring',
        ],
        featured: true,
      },
    ],
  },
  {
    id: 'portfolio',
    number: 7,
    title: 'Personal Portfolios',
    shortTitle: 'Portfolios',
    subtitle: 'High-impact interactive sites for engineers & designers',
    description:
      'Stand out in global tech and executive hiring. Minimalist, interactive portfolios designed specifically for software engineers, freelancers, and executives.',
    category: 'design',
    badgeLabel: 'Personal Branding',
    overlayTag: 'Personal Brand',
    overlaySubTag: 'High Conversion',
    icon: 'badge',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA90m02d_Bw7mzBf5OyYsh8wLCEkudhmt_HezL93F73hc_Dku9RSLNfJzmPXfo9S_dO8ZA4GGwSjHyhLSINuZaleLWTTiqshesifAG59Ie0jReC8TYBrCt44wpjoussV6VRp6YCoWYFMlPL3Z0TFTKKQMoAYiukjDlp6MINly9az7EuXUxOIzCoUr5sTug1puV3tS4Y-P2Oz4Ft1VaQKmKz_43dO99MeI8rNUdPEpM',
    imageAlt: 'Minimalist personal portfolio mockup on smartphone screen',
    basePrice: 8000,
    priceDisplay: '₹8,000+',
    turnaround: '3 - 5 Days',
    highlightFeature: 'CV Download Hook',
    deliverables: [
      'Custom Visual Aesthetics',
      'Live Case Study Demos',
      'Direct Contact Engine',
      'Domain & SSL Deployment',
    ],
    tags: ['Custom Domain', 'GitHub & PDF Sync', 'Micro-Animations'],
    active: true,
    detailHeadline: 'Elite Personal Portfolios & Executive Sites',
    detailSubheadline:
      'Bespoke digital flagship websites crafted for founders, senior engineers, consultants, and product designers.',
    metrics: [
      { value: '3-5d', label: 'Fast Launch' },
      { value: '100%', label: 'Custom Code' },
      { value: 'SSL', label: 'Custom Domain' },
    ],
    roadmap: [
      {
        step: 1,
        title: 'Milestone 1: Career Narrative & Visual Direction',
        desc: 'Structure your flagship projects, CV highlights, and typographic identity.',
        timing: 'Day 1',
      },
      {
        step: 2,
        title: 'Milestone 2: Interactive Build & Case Studies',
        desc: 'Engineer smooth transitions, interactive project cards, and one-tap resume download.',
        timing: 'Days 2 - 4',
      },
      {
        step: 3,
        title: 'Milestone 3: Domain, SEO & Handover',
        desc: 'Deploy to Vercel/Cloudflare on your custom domain with full GitHub source.',
        timing: 'Day 5',
      },
    ],
    modules: [
      {
        icon: 'code',
        title: 'Interactive Case Study Showcase',
        desc: 'Present architecture diagrams, live metrics, and outcomes cleanly for recruiters.',
        tags: ['GitHub Sync', 'Live Previews'],
      },
      {
        icon: 'contact_page',
        title: 'Direct Hiring & Consulting Funnel',
        desc: 'One-click PDF resume download, calendar link, and WhatsApp/email contact form.',
        tags: ['PDF Resume', 'Zero Friction'],
      },
    ],
    tiers: [
      {
        name: 'Minimalist Flagship',
        tag: 'Engineers & Creators',
        priceLabel: '₹8,000',
        description: 'Clean single-page interactive portfolio with project showcase & CV sync.',
        features: [
          'Bespoke responsive design',
          'Up to 6 project case study cards',
          'Resume PDF download & contact hook',
          '3-day delivery',
        ],
      },
      {
        name: 'Executive Thought-Leader',
        tag: 'Founders & Consultants',
        priceLabel: '₹16,000',
        description: 'Multi-page personal brand site with blog/articles, media kit, and booking.',
        features: [
          'Multi-page architecture + writing hub',
          'Interactive media & speaking kit',
          'Calendly & WhatsApp consultation sync',
          'Custom domain & analytics setup',
        ],
        featured: true,
      },
    ],
  },
  {
    id: 'graphic_design',
    number: 8,
    title: 'Canva & Graphic Design',
    shortTitle: 'Graphic Design',
    subtitle: 'Marketing flyers, YouTube thumbnails & social promo packs',
    description:
      'Polished social media branding kits, event banners, sales flyers, Instagram story bundles, and fully editable Canva source templates.',
    category: 'design',
    badgeLabel: 'Fast Turnaround',
    overlayTag: 'Creative Assets',
    overlaySubTag: 'Ready in 24h',
    icon: 'palette',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCOv6TvUP4kU9a9ZWYxo1OsDdP2ohmmRLot1jxNaCvwzWtxAk4xsltFOije8hqj--ZJB0HJSRKE2PRDZHIW4QbToPzBgQ_vx993CwZJTy57GIKaTceGPn05qZ5v3NAaV3lMKrScvk0ZCB_XoeKEvY3dIBWcEzb6tVmWg7_TOrsxPLjOlNrohoDqRhOsxvoipY6rqKJL3DZp8V0otLqlOF7YYdqzQWuRQJUbvDOV32U',
    imageAlt: 'Array of branded social media cards and promotional festival posters',
    basePrice: 3500,
    priceDisplay: '₹3,500+',
    turnaround: '24 - 48 Hours',
    highlightFeature: 'Source Files Provided',
    deliverables: [
      'Viral YouTube Covers',
      'High-Res Promo Flyers',
      'Festival / Campaign Packs',
      'Editable Canva Templates',
    ],
    tags: ['Editable Files', 'Brand Cohesion', 'Same-Day Delivery'],
    active: true,
    detailHeadline: 'Canva Templates & High-CTR Brand Creatives',
    detailSubheadline:
      'Cohesive social kits, promotional flyers, and high-click YouTube thumbnails delivered with editable Canva source links.',
    metrics: [
      { value: '24-48h', label: 'Turnaround' },
      { value: '100%', label: 'Editable Canva' },
      { value: '4K PNG', label: 'Print & Web' },
    ],
    roadmap: [
      {
        step: 1,
        title: 'Milestone 1: Brand Palette & Copy Intake',
        desc: 'Collect logo, brand colors, and offer copy via WhatsApp.',
        timing: 'Hours 1 - 4',
      },
      {
        step: 2,
        title: 'Milestone 2: Creative Layout & Variations',
        desc: 'Craft cohesive social grid posts, banners, or thumbnails.',
        timing: 'Hours 5 - 24',
      },
      {
        step: 3,
        title: 'Milestone 3: Revisions & Canva Link Handover',
        desc: 'Deliver high-res exports plus full editable Canva template links.',
        timing: 'Hours 25 - 48',
      },
    ],
    modules: [
      {
        icon: 'brush',
        title: 'Editable Canva Master Templates',
        desc: 'Reusable brand-locked layouts your team can duplicate in seconds.',
        tags: ['Reusable Kits', 'Brand Fonts'],
      },
      {
        icon: 'campaign',
        title: 'Festival & Campaign Launch Packs',
        desc: 'Coordinated Instagram posts, stories, WhatsApp flyers, and YouTube covers.',
        tags: ['Multi-Ratio', 'Print Ready'],
      },
    ],
    tiers: [
      {
        name: 'Sprint Creative Pack (5x)',
        tag: '24-Hour Drop',
        priceLabel: '₹3,500',
        description: '5 custom-designed promo flyers, posters, or YouTube thumbnails.',
        features: [
          '5 bespoke graphics',
          'Editable Canva source links',
          'Print & social export formats',
          '24-hour delivery',
        ],
      },
      {
        name: 'Monthly Brand Asset Kit (20x)',
        tag: 'Full Social Suite',
        priceLabel: '₹11,000',
        description: '20 coordinated carousels, stories, festival creatives & ad banners.',
        features: [
          '20 custom branded templates',
          'Brand typography & color kit',
          'Priority 48-hour revisions',
          'Full commercial usage rights',
        ],
        featured: true,
      },
    ],
  },
];

export const INITIAL_ENQUIRIES: EnquiryItem[] = [
  {
    id: 'NF-9042',
    clientName: 'Dr. Vignesh',
    companyName: 'CareWell Clinics',
    email: 'vignesh@carewellclinics.in',
    phone: '+91 98422 41190',
    location: 'Coimbatore, TN',
    serviceId: 'crm',
    serviceName: 'Building CRM Systems',
    projectTitle: 'Multi-Branch Patient Intake & Follow-up CRM',
    objective: 'Automate patient appointment reminders and doctor pipeline routing',
    description:
      'Need custom patient lifecycle stages with automated WhatsApp reminders and Razorpay consultation billing.',
    budgetLabel: '₹50,000 - ₹1,50,000',
    estimatedAmount: 60000,
    timelineLabel: '2 weeks timeline',
    status: 'New Enquiry',
    priorityLabel: 'High Priority Intake',
    receivedAgo: 'Received 14 mins ago',
    attachments: [{ name: 'Clinic_Workflow_Notes.pdf', sizeMb: '1.8 MB' }],
  },
  {
    id: 'NF-9039',
    clientName: 'Meera Rao',
    companyName: 'Aura Apparel',
    email: 'meera@auraapparel.co',
    phone: '+91 99001 77321',
    location: 'Bengaluru, KA',
    serviceId: 'ai_ads',
    serviceName: 'AI Ad Creation & Content (Cinematic Reels)',
    projectTitle: 'Festive Luxury Drop Cinematic Reels Suite',
    objective: 'Produce 6 vertical 4K reels for Meta & Instagram acquisition',
    description: 'Reviewing moodboards & specs for festive apparel launch.',
    budgetLabel: '₹15,000 - ₹50,000',
    estimatedAmount: 25000,
    timelineLabel: 'Batch Deliverable',
    status: 'Under Review',
    priorityLabel: 'Ecommerce Retail',
    receivedAgo: 'Reviewing moodboards & specs',
    attachments: [{ name: 'Aura_Lookbook_Q4.pdf', sizeMb: '4.2 MB' }],
  },
  {
    id: 'NF-9031',
    clientName: 'TechSolutions India',
    companyName: 'TechSolutions India Pvt. Ltd.',
    email: 'ops@techsolutions.in',
    phone: '+91 98400 55210',
    location: 'Chennai, TN',
    serviceId: 'ai_voice',
    serviceName: 'AI Voice Agent (Customer Calling)',
    projectTitle: 'Enterprise Inbound Helpdesk Voice Agent',
    objective: 'Handle 24/7 inbound product queries and book sales demos',
    description: 'Quote #Q-4091 dispatched and awaiting signature.',
    budgetLabel: '₹50,000 - ₹1,50,000',
    estimatedAmount: 75000,
    timelineLabel: 'Annual SaaS tier',
    status: 'Quotation Sent',
    priorityLabel: 'Awaiting signature',
    receivedAgo: 'Quote #Q-4091 dispatched',
    attachments: [],
  },
];

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'NF-PR-102',
    title: 'Enterprise Custom CRM & Lead Engine',
    focusText: 'Focus: Milestone 3 — PostgreSQL Database Migration & Webhook pipelines',
    status: 'In Progress',
    stageIndex: 6,
    progressPercent: 65,
    assignedPod: 'Backend AI Unit',
    dueDate: 'Due Oct 28, 2025',
    daysLeftLabel: '4 Days Left',
    deliverableFiles: [
      { name: 'Schema_v2.pdf', meta: '2.4 MB · Signed', type: 'pdf' },
      { name: 'API-Specs.docx', meta: '780 KB · Swagger', type: 'doc' },
    ],
    milestones: [
      { code: 'M1', title: 'Requirements Matrix & Schema Design', status: 'Completed' },
      { code: 'M2', title: 'WhatsApp CRM API Bridge Setup', status: 'Completed' },
      { code: 'M3', title: 'Postgres Migration & Sync Engine', status: 'Active' },
      { code: 'M4', title: 'Lead AI Scoring & Production Handover', status: 'Pending' },
    ],
    revisionNotes: [],
  },
  {
    id: 'NF-CR-218',
    title: 'Cinematic 4K AI Commercial Ad (Instagram Reels)',
    focusText: 'Deliverable Cut #2 ready with generative neural voiceover and motion graphics.',
    status: 'Review Requested',
    stageIndex: 7,
    progressPercent: 85,
    assignedPod: 'Generative Media Pod',
    dueDate: 'Due Oct 24, 2025',
    deliverableFiles: [
      { name: 'AeroTech_Reel_v2.1.mp4', meta: '1080x1920 · 00:32 (4K ProRes)', type: 'video' },
    ],
    milestones: [
      { code: 'M1', title: 'Storyboard & Script Approval', status: 'Completed' },
      { code: 'M2', title: '4K Render & Neural Voice Mix', status: 'Completed' },
      { code: 'M3', title: 'Final Cut Approval & Meta Exports', status: 'Active' },
    ],
    previewImageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB1oq3zYKfYU1OxgWzGFBSS5yZ7FjQ4yI9G3Z4156Bc3Kh6zWZhrVfnLZ4XXY_ciJcKzjJdUTcZmmwSQu7mB3wqy3jZh2miU4lTLiDgkxwnUFWKh-xSZLjPcqijMlgDsA3v6KkjL7YKx1mu2y3IMyzCzdegtdhzd-NthNQX0CrunqCXuRoBSLto08WOhQ_DSdoVddSgK0vdMV0GtS9oGiLBJYFqz_03aAI-xO_Hgu4',
    previewImageAlt: 'Cinematic 4K commercial ad frame with golden rim lighting',
    videoApproved: false,
    revisionNotes: [],
  },
];

export const INITIAL_ADMIN_OPS_PROJECT: ProjectItem = {
  id: 'PRJ-108',
  title: 'Custom CRM for Retail Logistics',
  focusText: 'Milestone 2: Database Schema & Webhook Engine',
  status: 'In Progress',
  stageIndex: 6,
  progressPercent: 65,
  assignedPod: 'Internal Team',
  dueDate: 'Due Nov 02, 2025',
  daysLeftLabel: '4 Days Left',
  deliverableFiles: [
    { name: 'Logistics_ERD_v2.pdf', meta: '1.9 MB · Verified', type: 'pdf' },
  ],
  milestones: [
    { code: 'M1', title: 'Warehouse Entity Mapping', status: 'Completed' },
    { code: 'M2', title: 'Database Schema & Webhook Engine', status: 'Active' },
    { code: 'M3', title: 'Fleet Dispatch Dashboard', status: 'Pending' },
  ],
  revisionNotes: [],
};

export const INITIAL_QUOTATIONS: QuotationItem[] = [
  {
    id: 'Q-8921',
    enquiryId: 'NF-8921',
    clientName: 'Rajesh Kannan (AeroTech)',
    title: 'Autonomous AI Voice Agent Setup',
    description: 'Custom English & Tamil telephony voice agent for inbound support desk.',
    baseAmount: 24000,
    gstAmount: 4320,
    totalAmount: 24000,
    turnaround: 'All inclusive · 7 Days Turnaround',
    milestonesPlan: '50% Advance | 50% on Final Deployment',
    status: 'Quotation Ready',
    breakdown: [
      { label: 'LLM Fine-tuning & Prompts', amount: 10000 },
      { label: 'Twilio / Exotel Voice Trunk Setup', amount: 8000 },
      { label: 'Testing, Latency Benchmarks & Training', amount: 6000 },
    ],
  },
];

export const INITIAL_INVOICES: InvoiceItem[] = [
  {
    id: 'INV-2025-042',
    title: '#INV-2025-042',
    subtitle: 'Bank Wire · Advance 50%',
    amount: 30000,
    status: 'Paid',
    receiptCode: 'Receipt #891',
  },
  {
    id: 'INV-2025-043',
    title: '#INV-2025-043',
    subtitle: 'Due on Final Handover',
    amount: 15000,
    status: 'Due',
  },
];

export const INITIAL_VAULT_FILES: VaultFile[] = [
  {
    id: 'vf-1',
    name: 'Brand_Guidelines_AeroTech.pdf',
    meta: 'Uploaded Oct 14 · 8.2 MB',
    icon: 'pdf',
  },
  {
    id: 'vf-2',
    name: 'Lead_Sample_5000.csv',
    meta: 'AES-256 Encrypted · 1.4 MB',
    restricted: true,
    icon: 'lock',
  },
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'n-1',
    title: 'Cut #2 ready for review on AI Commercial Ad (#NF-CR-218)',
    time: '12 mins ago',
    unread: true,
    targetRoute: 'portal',
  },
  {
    id: 'n-2',
    title: 'New high-priority CRM enquiry from Dr. Vignesh (#NF-9042)',
    time: '14 mins ago',
    unread: true,
    targetRoute: 'admin',
  },
  {
    id: 'n-3',
    title: 'Quotation #NF-8921 ready for client signature',
    time: '2 hours ago',
    unread: false,
    targetRoute: 'portal',
  },
];

export const HOME_FAQS = [
  {
    id: 'faq-1',
    question: 'What is the typical delivery timeline?',
    answer:
      'Depending on scope: Graphic design kits take 24–48 hours, AI Ads take 2–4 days, standard responsive websites take 5–9 days, and enterprise CRM solutions take 10–14 days with milestone check-ins.',
  },
  {
    id: 'faq-2',
    question: 'Do I get 100% of the code & source files?',
    answer:
      'Yes! Upon completion and balance settlement, full IP rights, GitHub repositories, Figma/Canva source links, and credentials are formally transferred to you with zero recurring licensing fees.',
  },
  {
    id: 'faq-3',
    question: 'How many revision cycles are included?',
    answer:
      'Every project includes 2 to 3 revision cycles at each major checkpoint. We work closely with you until the output matches your exact brand guidelines and performance criteria.',
  },
  {
    id: 'faq-4',
    question: 'Can I coordinate directly on WhatsApp?',
    answer:
      'Absolutely. We run dedicated 1-on-1 WhatsApp groups for fast updates, instant previews, voice notes, and urgent feedback so you never wait days for email responses.',
  },
];

export const TESTIMONIALS = [
  {
    initials: 'SK',
    name: 'Senthil Kumar',
    role: 'Founder, South Retail Logistics',
    quote:
      '"NexusFlow developed our company portal and integrated a smart AI inquiry bot. Our lead turnaround went from 4 hours to literally 45 seconds. The Coimbatore team was transparent, responsive, and ultra-professional."',
    accent: 'primary' as const,
  },
  {
    initials: 'AM',
    name: 'Ananya Mohan',
    role: 'Marketing Director, Solis Apparel',
    quote:
      '"The AI video ads created for our fashion line looked better than productions that cost ten times more. The entire process took just 3 days from initial prompt script to 4K deliverables."',
    accent: 'gold' as const,
  },
];
