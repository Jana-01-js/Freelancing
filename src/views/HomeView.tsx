import React, { useState } from 'react';
import { AppRoute, ServiceId, ServiceItem } from '../types';
import { HOME_FAQS, STUDIO_CONTACT, TESTIMONIALS } from '../data/seedData';
import { ResilientImage } from '../components/ResilientImage';

interface HomeViewProps {
  services: ServiceItem[];
  onNavigate: (route: AppRoute) => void;
  onOpenServiceDetail: (serviceId: ServiceId) => void;
  onStartEnquiryWithService: (serviceId: ServiceId) => void;
}

type ShowcaseTab = 'crm' | 'web' | 'ads' | 'voice';

export const HomeView: React.FC<HomeViewProps> = ({
  services,
  onNavigate,
  onOpenServiceDetail,
  onStartEnquiryWithService,
}) => {
  const [showcaseTab, setShowcaseTab] = useState<ShowcaseTab>('crm');
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');
  const [voicePlaying, setVoicePlaying] = useState(false);
  const [reelPreviewOpen, setReelPreviewOpen] = useState(false);

  const visibleServices = services.filter((s) => s.active);

  const scrollToServices = () => {
    const el = document.getElementById('services-list');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-6 flex flex-col gap-10 md:gap-14 pb-8">
      {/* HERO SPLIT (Mobile: stacked; Desktop: 12-col split) */}
      <section className="pt-4 md:pt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left: Value Prop & CTAs */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-xs font-display font-semibold text-secondary">
              <span
                className="material-symbols-outlined text-[16px] text-primary"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                verified
              </span>
              <span>Coimbatore, Tamil Nadu, India · Certified AI Freelancing Studio</span>
            </div>

            <h1 className="font-display text-[28px] md:text-[42px] leading-[1.18] font-extrabold text-on-surface tracking-tight text-balance">
              We turn your business ideas into{' '}
              <span className="gradient-accent-text">digital growth.</span>
            </h1>

            <p className="text-[15px] md:text-base leading-relaxed text-on-surface-variant max-w-2xl">
              From intelligent CRM systems and professional websites to AI-powered
              advertisements, business intelligence and voice agents — we build digital
              solutions that move your business forward.
            </p>
          </div>

          {/* CTAs Stack */}
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={scrollToServices}
                className="flex-1 min-h-[48px] px-5 py-3 rounded-xl bg-[#121623] text-on-surface border border-white/[0.12] hover:border-[var(--accent-ring)] font-display font-semibold text-sm flex items-center justify-center gap-2 active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Explore Services</span>
                <span className="material-symbols-outlined text-[18px] text-primary">south</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('enquire')}
                className="flex-1 sm:flex-initial min-h-[48px] px-6 py-3 rounded-xl cta-luminous font-display font-bold text-sm flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap"
              >
                <span
                  className="material-symbols-outlined text-[20px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  rocket_launch
                </span>
                <span>Start Project</span>
              </button>
            </div>

            <a
              href={`${STUDIO_CONTACT.whatsappUrl}?text=${encodeURIComponent(
                'Hello NexusFlow, I have an inquiry regarding custom AI and web services.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0e121c] text-on-surface border border-white/[0.08] hover:border-[var(--accent-ring)] font-display font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <span className="material-symbols-outlined text-[20px] text-primary">forum</span>
              <span className="truncate">
                Instant WhatsApp Consultation ({STUDIO_CONTACT.phoneDisplay})
              </span>
            </a>
          </div>

          {/* Direct Studio Channel Card */}
          <div className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <span className="text-[11px] font-display font-bold text-tertiary uppercase tracking-wider">
                Direct Studio Channel · Available Now
              </span>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-on-surface-variant">
                <span>
                  Official:{' '}
                  <a
                    href={`mailto:${STUDIO_CONTACT.email}`}
                    className="text-on-surface font-semibold hover:underline"
                  >
                    {STUDIO_CONTACT.email}
                  </a>
                </span>
                <span>
                  Registered Studio:{' '}
                  <a
                    href={STUDIO_CONTACT.phoneHref}
                    className="text-on-surface font-semibold font-mono tabular-nums hover:underline"
                  >
                    {STUDIO_CONTACT.phoneDisplay}
                  </a>
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('portal')}
              className="self-start sm:self-center text-xs font-display font-bold text-primary hover:text-tertiary transition-colors whitespace-nowrap shrink-0 flex items-center gap-1"
            >
              <span>Client Portal</span>
              <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
            </button>
          </div>
        </div>

        {/* Right: Interactive NexusFlow Engine Live Output Simulation */}
        <div className="lg:col-span-5 flex">
          <div className="w-full rounded-2xl bg-[#0b0e17] text-on-surface border border-[var(--accent-ring)] focal-aura-frame p-4 md:p-5 flex flex-col justify-between gap-4 overflow-hidden theme-smooth">
            <div className="flex items-center justify-between gap-2">
              <div className="flex flex-col">
                <span className="text-[11px] font-display font-bold text-primary uppercase tracking-wider">
                  NexusFlow Engine
                </span>
                <h2 className="font-display font-semibold text-lg md:text-xl text-on-surface">
                  Live Output Simulation
                </h2>
              </div>
              <span className="text-xs font-display font-semibold text-primary whitespace-nowrap">
                4 Engines
              </span>
            </div>

            {/* Segment Selector Buttons */}
            <div
              role="tablist"
              aria-label="Solution Simulation Engines"
              className="grid grid-cols-4 gap-1.5 bg-[#06070b] border border-white/[0.07] p-1 rounded-xl"
            >
              {(
                [
                  { id: 'crm', label: 'CRM' },
                  { id: 'web', label: 'Web' },
                  { id: 'ads', label: 'AI Reel' },
                  { id: 'voice', label: 'Voice AI' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={showcaseTab === t.id}
                  onClick={() => setShowcaseTab(t.id)}
                  className={`py-2 px-1 rounded-lg text-center font-display font-bold text-xs transition-all cursor-pointer whitespace-nowrap ${
                    showcaseTab === t.id
                      ? 'cta-luminous shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Tab 1: CRM Preview */}
            {showcaseTab === 'crm' && (
              <div className="flex flex-col gap-3 flex-1 justify-between">
                <div className="rounded-xl bg-[#121624] border border-white/[0.08] p-3.5 shadow-md flex flex-col gap-3">
                  <div className="flex justify-between items-center text-on-surface gap-2">
                    <span className="text-xs font-display font-semibold text-secondary">
                      Sales Pipeline (Live Deals)
                    </span>
                    <span className="text-xs font-mono font-bold text-primary tabular-nums">
                      ₹14,80,000 Volume
                    </span>
                  </div>
                  <div className="space-y-2.5 pt-1">
                    <div>
                      <div className="flex justify-between text-xs text-on-surface-variant mb-1">
                        <span>Enterprise Inbound</span>
                        <span className="font-mono tabular-nums text-on-surface">
                          84% Qualified
                        </span>
                      </div>
                      <div className="h-2 w-full bg-[#1d2438] rounded-full overflow-hidden">
                        <div className="h-full bg-[var(--accent)] rounded-full w-[84%] theme-smooth" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs text-on-surface-variant mb-1">
                        <span>AI Automated Follow-up</span>
                        <span className="font-mono tabular-nums text-on-surface">
                          96% Response
                        </span>
                      </div>
                      <div className="h-2 w-full bg-[#1d2438] rounded-full overflow-hidden">
                        <div className="h-full bg-secondary rounded-full w-[96%] theme-smooth" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-on-surface-variant px-1">
                  <span className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-primary">
                      insights
                    </span>
                    Real-Time Analytics
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-primary">
                      lock
                    </span>
                    Escrow Ready
                  </span>
                </div>
              </div>
            )}

            {/* Tab 2: Web Engine Preview */}
            {showcaseTab === 'web' && (
              <div className="flex flex-col gap-3 flex-1 justify-between">
                <div className="rounded-xl overflow-hidden shadow-md bg-[#121624] border border-white/[0.08]">
                  <ResilientImage
                    src={STUDIO_CONTACT.webShowcaseUrl}
                    alt="Responsive enterprise web application dashboard"
                    className="w-full h-40 object-cover"
                    fallbackTitle="Next-Gen Web Platform"
                    fallbackIcon="devices"
                  />
                  <div className="p-3 flex justify-between items-center text-on-surface gap-2">
                    <span className="font-display font-semibold text-xs">
                      Next-Gen Speed Optimized (99/100 Core Web Vitals)
                    </span>
                    <span className="material-symbols-outlined text-primary text-[18px] shrink-0">
                      speed
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: AI Ads Preview */}
            {showcaseTab === 'ads' && (
              <div className="flex flex-col gap-3 flex-1 justify-between">
                <div className="relative rounded-xl overflow-hidden shadow-md border border-white/[0.08]">
                  <ResilientImage
                    src={STUDIO_CONTACT.adShowcaseUrl}
                    alt="AI generated luxury brand advertisement commercial still"
                    className="w-full h-44 object-cover"
                    fallbackTitle="AI Commercial Reel Suite"
                    fallbackIcon="movie"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex items-end p-3.5">
                    <button
                      type="button"
                      onClick={() => setReelPreviewOpen(true)}
                      className="flex items-center gap-2.5 text-left group cursor-pointer"
                    >
                      <span className="w-9 h-9 rounded-full cta-luminous flex items-center justify-center group-hover:scale-105 transition-transform">
                        <span
                          className="material-symbols-outlined text-[20px]"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          play_arrow
                        </span>
                      </span>
                      <div>
                        <span className="block font-display font-semibold text-sm text-white">
                          Cinematic Ad Prompt Synthesizer
                        </span>
                        <span className="block text-[11px] text-primary">
                          Tap to preview 4K storyboard breakdown
                        </span>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 4: Voice AI Preview */}
            {showcaseTab === 'voice' && (
              <div className="flex flex-col gap-3 flex-1 justify-between">
                <div className="rounded-xl bg-[#121624] border border-white/[0.08] p-4 shadow-md flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="material-symbols-outlined text-primary text-[22px] shrink-0">
                        call
                      </span>
                      <span className="font-display font-semibold text-sm text-on-surface truncate">
                        Nexus Voice Bot (Tamil + English)
                      </span>
                    </div>
                    <span className="text-[11px] font-display font-bold text-primary shrink-0">
                      Active 24/7
                    </span>
                  </div>

                  {/* Waveform */}
                  <div className="flex items-center justify-center gap-1.5 h-12 py-1">
                    {[24, 40, 18, 34, 46, 22, 36, 28, 42, 20].map((h, idx) => (
                      <span
                        key={idx}
                        style={{ height: voicePlaying ? `${h}px` : `${Math.max(10, h * 0.45)}px` }}
                        className={`w-1.5 rounded-full transition-all duration-300 ${
                          idx % 2 === 0 ? 'bg-[var(--accent)]' : 'bg-secondary'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-on-surface-variant truncate">
                      &ldquo;Automating 2,400+ inquiries/day at &lt;600ms&rdquo;
                    </span>
                    <button
                      type="button"
                      onClick={() => setVoicePlaying((p) => !p)}
                      className="px-3 py-1.5 rounded-lg cta-luminous font-display font-bold text-xs shrink-0 cursor-pointer"
                    >
                      {voicePlaying ? 'Stop Sim' : 'Simulate Call'}
                    </button>
                  </div>

                  {voicePlaying && (
                    <div className="p-2.5 rounded-lg bg-[#090c14] border border-[var(--accent-ring)] text-xs text-on-surface leading-relaxed">
                      <strong className="text-primary">Bot:</strong> &ldquo;Vanakkam! Welcome to
                      CareWell Clinics. Shall I confirm your 4:30 PM slot with Dr. Vignesh?&rdquo;
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 8 CORE FREELANCING SERVICES */}
      <section id="services-list" className="flex flex-col gap-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-display font-bold text-tertiary uppercase tracking-wider">
              Elite Services Suite
            </span>
            <h2 className="font-display text-[26px] md:text-[32px] font-bold text-on-surface leading-tight">
              Everything your brand needs to scale.
            </h2>
            <p className="text-sm md:text-base text-on-surface-variant max-w-2xl">
              Bespoke deliverables crafted by senior engineers and AI strategists based in
              Coimbatore.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="self-start md:self-auto px-4 py-2 rounded-lg bg-[#121623] text-on-surface border border-white/[0.1] hover:border-[var(--accent-ring)] font-display font-semibold text-xs transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer"
          >
            <span>Compare All {visibleServices.length} Services</span>
            <span className="material-symbols-outlined text-[16px] text-primary">
              arrow_forward
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {visibleServices.map((svc) => (
            <article
              key={svc.id}
              className="p-4 rounded-2xl obsidian-card flex flex-col justify-between gap-3"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-11 h-11 rounded-xl bg-[#141928] text-primary border border-[var(--accent-ring)] flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]">{svc.icon}</span>
                  </div>
                  <span className="text-[11px] font-display font-semibold text-primary">
                    {svc.badgeLabel} · {svc.priceDisplay}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-semibold text-lg text-on-surface leading-snug">
                    {svc.number}. {svc.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-on-surface-variant mt-1">
                    {svc.description}
                  </p>
                </div>

                <div className="text-[11px] text-on-surface-variant font-medium">
                  {svc.tags.join(' · ')}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenServiceDetail(svc.id)}
                  className="flex-1 min-h-[42px] px-3 rounded-lg bg-[#141928] text-on-surface border border-white/[0.08] hover:border-[var(--accent-ring)] font-display font-semibold text-xs flex items-center justify-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Specs</span>
                </button>
                <button
                  type="button"
                  onClick={() => onStartEnquiryWithService(svc.id)}
                  className="flex-[1.5] min-h-[42px] px-3 rounded-lg cta-luminous font-display font-bold text-xs flex items-center justify-center gap-1 hover:brightness-110 transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Request Quote</span>
                  <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4-STEP AGENCY WORKFLOW */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-display font-bold text-tertiary uppercase tracking-wider">
            Flawless Execution
          </span>
          <h2 className="font-display text-[26px] md:text-[32px] font-bold text-on-surface leading-tight">
            How we deliver on time, every time.
          </h2>
          <p className="text-sm md:text-base text-on-surface-variant max-w-2xl">
            Our transparent 4-stage process guarantees predictable results without traditional
            agency bloat.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            {
              step: '01',
              title: 'Requirement & Discovery',
              desc: 'We review your direct goals via WhatsApp or short call, gather references, and identify your target metrics.',
              badgeBg: 'cta-luminous',
            },
            {
              step: '02',
              title: 'Transparent Scope & Quotation',
              desc: 'No surprise add-ons. You receive an itemized proposal with clear milestones, timelines, and fixed upfront costs.',
              badgeBg: 'bg-[#151c2e] text-primary border border-[var(--accent-ring)]',
            },
            {
              step: '03',
              title: 'Agile Dev & AI Synthesis',
              desc: 'Development kicks off immediately. We harness proprietary AI accelerators to shorten standard cycle times by 60%.',
              badgeBg: 'bg-secondary text-on-secondary',
            },
            {
              step: '04',
              title: 'Review, Revisions & Handover',
              desc: 'You review sandbox demos, request revisions, and receive all full source codes, designs, credentials, and video files.',
              badgeBg: 'bg-[#1a1f2e] text-primary border border-[var(--accent-ring)]',
            },
          ].map((item) => (
            <div key={item.step} className="p-4 rounded-2xl obsidian-card flex flex-col gap-3">
              <div
                className={`w-10 h-10 rounded-full ${item.badgeBg} flex items-center justify-center font-display font-bold text-sm tabular-nums`}
              >
                {item.step}
              </div>
              <div>
                <h3 className="font-display font-semibold text-base text-on-surface">
                  {item.title}
                </h3>
                <p className="text-[13px] text-on-surface-variant mt-1 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED DELIVERABLES (CASE STUDIES) */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-display font-bold text-tertiary uppercase tracking-wider">
              Proof of Work
            </span>
            <h2 className="font-display text-[26px] md:text-[32px] font-bold text-on-surface leading-tight">
              Featured Deliverables
            </h2>
          </div>
          <span className="text-xs font-display font-medium text-on-surface-variant">
            Real Studio Case Studies
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <article className="rounded-2xl obsidian-card overflow-hidden flex flex-col">
            <ResilientImage
              src={STUDIO_CONTACT.caseStudyCrmUrl}
              alt="FinTech SaaS CRM dashboard showing real-time transaction tracking"
              className="w-full h-48 md:h-56 object-cover"
              fallbackTitle="Scalable Multi-Agent CRM Engine"
              fallbackIcon="hub"
            />
            <div className="p-5 flex flex-col gap-2.5 flex-1 justify-between">
              <div>
                <div className="flex justify-between items-center text-xs mb-1.5">
                  <span className="font-display font-bold text-tertiary uppercase">
                    FinTech Automation
                  </span>
                  <span className="text-on-surface-variant">Delivered in 10 Days</span>
                </div>
                <h3 className="font-display font-semibold text-xl text-on-surface">
                  Scalable Multi-Agent CRM Engine
                </h3>
                <p className="text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                  Engineered custom lead triage pipeline integrating inbound WhatsApp API, webhook
                  payment notifications, and real-time revenue analytics.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-white/[0.08] text-xs font-display font-semibold text-on-surface">
                <span>+310% Conversion · Automated Triage</span>
                <button
                  type="button"
                  onClick={() => onOpenServiceDetail('crm')}
                  className="text-primary hover:underline cursor-pointer"
                >
                  Inspect CRM Architecture
                </button>
              </div>
            </div>
          </article>

          <article className="rounded-2xl obsidian-card overflow-hidden flex flex-col">
            <ResilientImage
              src={STUDIO_CONTACT.caseStudyReelUrl}
              alt="Luxury perfume AI commercial video frame with golden lighting"
              className="w-full h-48 md:h-56 object-cover"
              fallbackTitle="Cinematic AI Commercial Reel Suite"
              fallbackIcon="movie"
            />
            <div className="p-5 flex flex-col gap-2.5 flex-1 justify-between">
              <div>
                <div className="flex justify-between items-center text-xs mb-1.5">
                  <span className="font-display font-bold text-tertiary uppercase">
                    E-Commerce Brand Campaign
                  </span>
                  <span className="text-on-surface-variant">Delivered in 72 Hours</span>
                </div>
                <h3 className="font-display font-semibold text-xl text-on-surface">
                  Cinematic AI Commercial Reel Suite
                </h3>
                <p className="text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                  Produced 6 high-conversion AI video commercials with studio audio mixing,
                  generating over 1.2M organic impressions across reels.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-white/[0.08] text-xs font-display font-semibold text-on-surface">
                <span>4.8x ROAS · Full 4K UGC</span>
                <button
                  type="button"
                  onClick={() => onOpenServiceDetail('ai_ads')}
                  className="text-primary hover:underline cursor-pointer"
                >
                  Inspect Ad Studio
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* TESTIMONIALS & FAQ */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Testimonials */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-display font-bold text-tertiary uppercase tracking-wider">
              Client Feedback
            </span>
            <h2 className="font-display text-2xl font-bold text-on-surface">
              What founders say about NexusFlow.
            </h2>
          </div>

          <div className="space-y-3">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="p-5 rounded-2xl obsidian-card flex flex-col gap-3">
                <div
                  className="flex items-center gap-0.5 text-primary"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className="material-symbols-outlined text-[18px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="text-[15px] text-on-surface italic leading-relaxed">{t.quote}</p>
                <div className="flex items-center gap-3 pt-1">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center font-display font-bold text-xs ${
                      t.accent === 'primary'
                        ? 'bg-[#161e33] text-primary border border-[var(--accent-ring)]'
                        : 'cta-luminous'
                    }`}
                  >
                    {t.initials}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-display font-semibold text-sm text-on-surface">
                      {t.name}
                    </span>
                    <span className="text-xs text-on-surface-variant">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive FAQ Accordion */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-display font-bold text-tertiary uppercase tracking-wider">
              Transparent Answers
            </span>
            <h2 className="font-display text-2xl font-bold text-on-surface">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-2.5">
            {HOME_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="rounded-xl obsidian-card overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full p-4 flex items-center justify-between text-left font-display font-semibold text-[15px] text-on-surface cursor-pointer gap-3"
                  >
                    <span>{faq.question}</span>
                    <span
                      className={`material-symbols-outlined text-[20px] text-primary transition-transform duration-200 shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      expand_more
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 text-sm text-on-surface-variant leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BIG STUDIO CTA BANNER */}
      <section>
        <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-br from-[#0e121e] via-[#090b11] to-[#141828] border border-[var(--accent-ring)] focal-aura-frame text-on-surface flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left theme-smooth">
          <div className="flex flex-col gap-1.5 max-w-xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-on-surface">
              Ready to accelerate your business?
            </h2>
            <p className="text-sm text-on-surface-variant">
              Start your project today with Coimbatore&apos;s premier AI freelancing studio. Get
              your free scope audit in under 2 hours.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5 w-full md:w-auto shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('enquire')}
              className="min-h-[48px] px-6 rounded-xl cta-luminous font-display font-bold text-sm flex items-center justify-center gap-2 hover:brightness-110 transition-all cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[20px]">rocket_launch</span>
              <span>Request Scope Audit</span>
            </button>
            <a
              href={`${STUDIO_CONTACT.whatsappUrl}?text=${encodeURIComponent(
                'Hi NexusFlow AI Team, I am ready to start my project now!'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] px-5 rounded-xl bg-[#121623] border border-white/[0.14] text-on-surface font-display font-semibold text-sm flex items-center justify-center gap-2 hover:border-[var(--accent-ring)] transition-colors whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px] text-primary">chat</span>
              <span>{STUDIO_CONTACT.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* STUDIO FOOTER */}
      <footer className="p-6 rounded-2xl obsidian-card flex flex-col md:flex-row justify-between gap-6">
        <div className="flex flex-col gap-2 max-w-sm">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg cta-luminous flex items-center justify-center font-display font-bold text-sm">
              N
            </div>
            <span className="font-display font-bold text-lg text-on-surface">
              NexusFlow AI Studio
            </span>
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            Architecting intelligent enterprise CRM, web technologies, and generative commercial
            video production from Coimbatore to the world.
          </p>
          <span className="text-xs font-display font-semibold text-on-surface-variant pt-1">
            © 2026 NexusFlow AI · Verified Studio
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="flex flex-col gap-2 p-3.5 rounded-xl bg-[#07090e] border border-white/[0.07]">
            <div className="flex items-center gap-2 text-on-surface font-semibold">
              <span className="material-symbols-outlined text-primary text-[18px]">
                location_on
              </span>
              <span>{STUDIO_CONTACT.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[18px]">mail</span>
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="text-on-surface font-medium hover:text-primary hover:underline"
              >
                {STUDIO_CONTACT.email}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[18px]">
                phone_iphone
              </span>
              <a
                href={STUDIO_CONTACT.phoneHref}
                className="text-on-surface font-mono font-medium hover:text-primary hover:underline"
              >
                {STUDIO_CONTACT.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-2 p-3.5 rounded-xl bg-[#07090e] border border-white/[0.07] content-start">
            {services.slice(0, 6).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => onOpenServiceDetail(s.id)}
                className="text-left text-on-surface-variant hover:text-primary truncate cursor-pointer"
              >
                · {s.shortTitle}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {/* Reel Storyboard Preview Modal */}
      {reelPreviewOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reel-modal-title"
        >
          <div className="bg-[#0e121c] border border-[var(--accent-ring)] rounded-2xl max-w-md w-full overflow-hidden shadow-2xl">
            <div className="relative h-56">
              <ResilientImage
                src={STUDIO_CONTACT.adShowcaseUrl}
                alt="AI Commercial Reel Storyboard"
                className="w-full h-full object-cover"
                fallbackTitle="4K Commercial Reel"
              />
              <button
                type="button"
                onClick={() => setReelPreviewOpen(false)}
                aria-label="Close preview"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/75 text-white border border-white/20 flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div className="p-5 space-y-3">
              <span className="text-[11px] font-display font-bold text-primary uppercase tracking-wider">
                4K Commercial Prompt Breakdown
              </span>
              <h3 id="reel-modal-title" className="font-display font-bold text-lg text-on-surface">
                Luxury Product Cinematic Ad Cut (00:30)
              </h3>
              <p className="text-sm text-on-surface-variant">
                Rendered in 9:16 Reels and 16:9 YouTube ratios with neural English/Tamil narration,
                motion captions, and studio SFX mixing.
              </p>
              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setReelPreviewOpen(false);
                    onStartEnquiryWithService('ai_ads');
                  }}
                  className="flex-1 py-2.5 rounded-lg cta-luminous font-display font-bold text-sm cursor-pointer"
                >
                  Order AI Reel
                </button>
                <button
                  type="button"
                  onClick={() => setReelPreviewOpen(false)}
                  className="px-4 py-2.5 rounded-lg bg-[#161c2c] text-on-surface font-display font-semibold text-sm cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
