import React, { useState } from 'react';
import { EnquiryItem, ServiceId, ServiceItem } from '../types';
import { STUDIO_CONTACT } from '../data/seedData';
import { ResilientImage } from '../components/ResilientImage';

interface ServiceDetailViewProps {
  service: ServiceItem;
  allServices: ServiceItem[];
  onSelectService: (id: ServiceId) => void;
  onStartEnquiryWithService: (id: ServiceId) => void;
  onSubmitTailoredEnquiry: (enquiry: Omit<EnquiryItem, 'id' | 'receivedAgo' | 'status'>) => string;
  onShowToast: (title: string, subtitle?: string) => void;
}

type DetailTab = 'overview' | 'features' | 'preview' | 'architecture' | 'pricing';

export const ServiceDetailView: React.FC<ServiceDetailViewProps> = ({
  service,
  allServices,
  onSelectService,
  onStartEnquiryWithService,
  onSubmitTailoredEnquiry,
  onShowToast,
}) => {
  const [activeTab, setActiveTab] = useState<DetailTab>('overview');
  const [formOpen, setFormOpen] = useState(false);
  const [company, setCompany] = useState('');
  const [seats, setSeats] = useState('1 - 5 Representatives');
  const [integrations, setIntegrations] = useState<string[]>([
    'WhatsApp API',
    'Payment Gateway',
  ]);
  const [notes, setNotes] = useState('');

  // Interactive sandbox CRM state
  const [deal1Stage, setDeal1Stage] = useState<'Proposal' | 'Negotiation' | 'Closed Won'>(
    'Proposal'
  );
  const [dossierOpen, setDossierOpen] = useState(false);

  const toggleIntegration = (item: string) => {
    setIntegrations((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handlePrefillScope = (tierName: string) => {
    setFormOpen(true);
    setNotes(`Interested in scope tier: ${tierName}. Please advise on delivery schedule.`);
    setTimeout(() => {
      document.getElementById('tailored-build-card')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleTailoredSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const token = onSubmitTailoredEnquiry({
      clientName: company || 'Direct Spec Lead',
      companyName: company || 'Unspecified Org',
      email: 'pending-whatsapp@client.in',
      phone: STUDIO_CONTACT.phoneDisplay,
      location: 'Coimbatore, TN',
      serviceId: service.id,
      serviceName: service.title,
      projectTitle: `${service.shortTitle} Build (${seats})`,
      objective: `Integrations: ${integrations.join(', ') || 'Standard'}`,
      description: notes || 'Tailored build specification submitted from Service Detail page.',
      budgetLabel: service.priceDisplay,
      estimatedAmount: service.basePrice,
      timelineLabel: service.turnaround,
      priorityLabel: 'Tailored Spec',
      attachments: [],
    });
    onShowToast(`Spec Logged (#${token})`, 'Dispatched to Admin Queue & ready for WhatsApp.');
    setFormOpen(false);
    setCompany('');
    setNotes('');
  };

  const advanceMockDeal = () => {
    setDeal1Stage((prev) =>
      prev === 'Proposal' ? 'Negotiation' : prev === 'Negotiation' ? 'Closed Won' : 'Proposal'
    );
  };

  return (
    <div className="w-full max-w-6xl mx-auto pb-28">
      {/* Top Service Switcher Strip */}
      <div className="px-4 md:px-6 py-2.5 bg-[#0b0d13]/90 flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-white/[0.08]">
        {allServices
          .filter((s) => s.active)
          .map((s) => {
            const selected = s.id === service.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onSelectService(s.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-display font-semibold text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selected
                    ? 'cta-luminous font-bold shadow-sm'
                    : 'bg-[#121622] text-on-surface-variant border border-white/[0.07] hover:text-on-surface'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[15px] ${
                    selected ? 'text-on-primary' : 'text-primary'
                  }`}
                >
                  {s.icon}
                </span>
                <span>{s.shortTitle}</span>
              </button>
            );
          })}
      </div>

      {/* Hero Header Section */}
      <section className="px-4 md:px-6 pt-5 pb-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2 text-xs font-display font-semibold text-primary mb-2">
            <span className="material-symbols-outlined text-[16px]">verified</span>
            <span>Custom Built · Cloud Ready · Mobile-First</span>
          </div>
          <h1 className="font-display text-[28px] md:text-[38px] font-bold text-on-surface tracking-tight leading-tight mb-2">
            {service.detailHeadline}
          </h1>
          <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
            {service.detailSubheadline}
          </p>
        </div>

        {/* Key Metrics Highlight Bento */}
        <div className="lg:col-span-5 grid grid-cols-3 gap-2.5">
          {service.metrics.map((m) => (
            <div
              key={m.label}
              className="p-3.5 rounded-xl obsidian-card flex flex-col justify-center items-center text-center"
            >
              <span className="font-display text-lg md:text-xl text-primary font-bold tabular-nums">
                {m.value}
              </span>
              <span className="text-[10px] font-display font-bold text-on-surface-variant uppercase tracking-wider mt-0.5">
                {m.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Navigation Tabs */}
      <div className="sticky top-16 z-30 bg-[#050507]/95 backdrop-blur-md px-4 md:px-6 py-2.5 border-y border-white/[0.08]">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar" role="tablist">
          {(
            [
              { id: 'overview', label: 'Overview' },
              { id: 'features', label: 'Features & Modules' },
              { id: 'preview', label: 'Live Mockup' },
              { id: 'architecture', label: 'Architecture' },
              { id: 'pricing', label: 'Tiers & Scope' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg font-display font-semibold text-xs md:text-sm transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'cta-luminous font-bold shadow-sm'
                  : 'bg-[#121622] text-on-surface-variant border border-white/[0.07] hover:text-on-surface'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB PANES */}
      <div className="px-4 md:px-6 pt-6 space-y-6">
        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 space-y-4">
              <div className="p-5 rounded-2xl obsidian-card space-y-3.5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg cta-luminous flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]">psychology</span>
                  </div>
                  <div>
                    <h2 className="font-display font-semibold text-base text-on-surface">
                      {service.id === 'crm'
                        ? 'Intelligent Deal Velocity'
                        : `${service.shortTitle} Execution`}
                    </h2>
                    <p className="text-xs text-on-surface-variant">
                      Built for teams shedding SaaS seat tax
                    </p>
                  </div>
                </div>
                <p className="text-sm text-on-surface leading-relaxed">{service.description}</p>
                <div className="p-3.5 rounded-xl bg-[#131826] border border-white/[0.08] flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">
                    workspace_premium
                  </span>
                  <p className="text-xs text-on-surface font-medium leading-relaxed">
                    <strong>100% Custom code &amp; proprietary ownership.</strong> You own the
                    source code, databases, and deployment keys without perpetual license bloat.
                  </p>
                </div>
              </div>

              <div className="relative rounded-2xl overflow-hidden obsidian-card aspect-[16/9]">
                <ResilientImage
                  src={
                    service.id === 'crm' ? STUDIO_CONTACT.crmDetailPreviewUrl : service.imageUrl
                  }
                  alt={service.imageAlt}
                  className="w-full h-full object-cover"
                  fallbackTitle={service.title}
                  fallbackIcon={service.icon}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent flex items-end p-4">
                  <span className="text-xs font-display font-semibold text-primary uppercase tracking-wider">
                    Custom UI Tailored to Rep Workflows
                  </span>
                </div>
              </div>
            </div>

            {/* Deployment Roadmap */}
            <div className="lg:col-span-6 p-5 rounded-2xl obsidian-card flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-display font-bold text-lg text-on-surface">
                    Deployment Roadmap
                  </h3>
                  <span className="text-xs font-display font-bold text-primary uppercase tracking-wider">
                    {service.roadmap.length} Phases
                  </span>
                </div>

                <div className="space-y-4">
                  {service.roadmap.map((step, idx) => {
                    const isLast = idx === service.roadmap.length - 1;
                    return (
                      <div key={step.step} className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div
                            className={`w-7 h-7 rounded-full flex items-center justify-center font-display font-bold text-xs shrink-0 ${
                              isLast
                                ? 'cta-luminous'
                                : 'bg-[#161c2e] text-primary border border-[var(--accent-ring)]'
                            }`}
                          >
                            {step.step}
                          </div>
                          {!isLast && <div className="w-0.5 flex-1 bg-white/10 mt-1" />}
                        </div>
                        <div className={!isLast ? 'pb-3' : ''}>
                          <h4 className="font-display text-sm text-on-surface font-bold">
                            {step.title}
                          </h4>
                          <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">
                            {step.desc}
                          </p>
                          <span
                            className={`inline-block mt-1 text-[11px] font-display font-semibold ${
                              isLast ? 'text-primary' : 'text-on-surface-variant'
                            }`}
                          >
                            {step.timing}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onStartEnquiryWithService(service.id)}
                className="mt-5 w-full min-h-[46px] rounded-xl cta-luminous font-display font-bold text-sm flex items-center justify-center gap-2 hover:brightness-110 transition-all cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">rocket_launch</span>
                <span>Start {service.shortTitle} Enquiry</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: FEATURES & MODULES */}
        {activeTab === 'features' && (
          <div className="obsidian-card p-5 rounded-2xl space-y-4">
            <div>
              <span className="text-xs font-display font-bold text-primary uppercase tracking-wider">
                Core Capabilities
              </span>
              <h2 className="font-display font-bold text-xl text-on-surface mt-0.5">
                Engineered Modules
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.modules.map((mod) => (
                <div
                  key={mod.title}
                  className="p-4 rounded-xl bg-[#111522] border border-white/[0.07] flex items-start gap-3.5"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#171d2f] border border-[var(--accent-ring)] flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined text-[20px]">{mod.icon}</span>
                  </div>
                  <div className="space-y-1.5 min-w-0">
                    <h3 className="font-display text-base text-on-surface font-semibold">
                      {mod.title}
                    </h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">{mod.desc}</p>
                    <p className="text-[11px] font-display font-semibold text-primary pt-0.5">
                      {mod.tags.join(' · ')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: LIVE SANDBOX CRM MOCKUP */}
        {activeTab === 'preview' && (
          <div className="max-w-lg mx-auto space-y-4">
            <div className="text-center">
              <span className="text-xs font-display font-bold text-primary uppercase tracking-wider">
                Interactive Sandbox Mockup
              </span>
              <h2 className="font-display font-bold text-xl text-on-surface mt-0.5">
                Live Field Representative View
              </h2>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Simulate advancing deals &amp; reviewing live WhatsApp telemetry
              </p>
            </div>

            <div className="w-full bg-[#0d111b] border border-[var(--accent-ring)] focal-aura-frame p-3.5 rounded-2xl">
              <div className="bg-[#07090e] border border-white/[0.08] rounded-xl p-4 space-y-3.5 text-on-surface">
                {/* Mock Phone Header */}
                <div className="flex justify-between items-center pb-2 border-b border-white/[0.08]">
                  <span className="font-display text-xs text-primary font-bold">
                    Apex Realty CRM · Pipeline
                  </span>
                  <span className="text-xs font-display font-medium text-on-surface-variant">
                    Rep: Alex R.
                  </span>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="p-2.5 rounded-lg bg-[#121623] border border-white/[0.06]">
                    <span className="text-[11px] text-on-surface-variant block">Open Deals</span>
                    <span className="font-display text-base text-on-surface font-bold tabular-nums">
                      $184,200
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#121623] border border-white/[0.06]">
                    <span className="text-[11px] text-on-surface-variant block">Conv. Rate</span>
                    <span className="font-display text-base text-primary font-bold tabular-nums">
                      {deal1Stage === 'Closed Won' ? '34.8% (+9.6%)' : '29.4% (+4.2%)'}
                    </span>
                  </div>
                </div>

                {/* Deal Cards */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-display font-bold text-on-surface uppercase tracking-wider">
                      Active Deals (Stage: {deal1Stage})
                    </span>
                    <span className="text-on-surface-variant">3 leads</span>
                  </div>

                  {/* Deal A */}
                  <div className="p-3 rounded-lg bg-[#111521] border border-white/[0.08] flex flex-col gap-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-display text-sm text-on-surface font-bold">
                          Horizon Capital Ltd
                        </h3>
                        <span className="text-xs text-on-surface-variant">POC: Marcus Vance</span>
                      </div>
                      <span className="font-display text-sm text-primary font-bold tabular-nums">
                        $65,000
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-1 gap-2">
                      <span className="inline-flex items-center gap-1 text-[11px] text-on-surface-variant">
                        <span className="material-symbols-outlined text-[14px] text-primary">
                          chat
                        </span>
                        WhatsApp Logged (2h ago)
                      </span>
                      <button
                        type="button"
                        onClick={advanceMockDeal}
                        className={`px-3 py-1.5 rounded-lg font-display font-bold text-xs cursor-pointer transition-colors ${
                          deal1Stage === 'Closed Won'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                            : 'cta-luminous'
                        }`}
                      >
                        {deal1Stage === 'Closed Won' ? 'Closed Won ✓' : 'Advance Stage'}
                      </button>
                    </div>
                  </div>

                  {/* Deal B */}
                  <div className="p-3 rounded-lg bg-[#111521] border border-white/[0.08] flex flex-col gap-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-display text-sm text-on-surface font-bold">
                          Solaria Health Clinics
                        </h3>
                        <span className="text-xs text-on-surface-variant">POC: Dr. Aisha Rao</span>
                      </div>
                      <span className="font-display text-sm text-primary font-bold tabular-nums">
                        $42,500
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-1 gap-2">
                      <span className="inline-flex items-center gap-1 text-[11px] text-on-surface-variant">
                        <span className="material-symbols-outlined text-[14px]">schedule</span>
                        Followup: Today 4:00 PM
                      </span>
                      <button
                        type="button"
                        onClick={() => setDossierOpen(true)}
                        className="px-3 py-1.5 rounded-lg bg-[#1a2032] text-on-surface border border-white/[0.1] font-display font-semibold text-xs cursor-pointer hover:border-[var(--accent-ring)]"
                      >
                        View Dossier
                      </button>
                    </div>
                  </div>
                </div>

                {/* Inline Sparkline */}
                <div className="p-3 rounded-lg bg-surface-container-low">
                  <div className="flex justify-between items-center mb-1.5 text-xs">
                    <span className="text-on-surface-variant font-medium">
                      Weekly Conversion Pace
                    </span>
                    <span className="text-primary font-bold">Target Met</span>
                  </div>
                  <svg
                    className="w-full h-9 text-tertiary"
                    preserveAspectRatio="none"
                    viewBox="0 0 100 20"
                    aria-hidden="true"
                  >
                    <polyline
                      fill="none"
                      points="0,18 18,12 36,15 54,6 72,9 90,2 100,4"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: ARCHITECTURE */}
        {activeTab === 'architecture' && (
          <div className="p-5 rounded-2xl obsidian-card space-y-4">
            <div>
              <h2 className="font-display font-bold text-xl text-on-surface">
                Enterprise Architecture &amp; Data Sovereignty
              </h2>
              <p className="text-sm text-on-surface-variant mt-1">
                Your customer intelligence is stored on dedicated infrastructure managed under your
                organization&apos;s cloud tenancy.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  icon: 'database',
                  color: 'text-primary',
                  title: 'PostgreSQL & Redis Edge',
                  desc: 'Sub-50ms query responses, transaction isolation, and encrypted point-in-time automated backups.',
                },
                {
                  icon: 'vpn_lock',
                  color: 'text-primary',
                  title: 'Zero-Knowledge Encrypted Logs',
                  desc: 'End-to-end data encryption in-transit (TLS 1.3) and at-rest (AES-256) with custom key rotation.',
                },
                {
                  icon: 'cloud_sync',
                  color: 'text-secondary',
                  title: 'Single-Tenant Cloud Deployments',
                  desc: 'Deployed to your AWS, GCP, or DigitalOcean account. No co-mingled multi-tenant database risks.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-xl bg-[#111522] border border-white/[0.07] flex flex-col gap-2"
                >
                  <span className={`material-symbols-outlined ${item.color} text-[26px]`}>
                    {item.icon}
                  </span>
                  <h3 className="font-display font-semibold text-base text-on-surface">
                    {item.title}
                  </h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: TIERS & SCOPE */}
        {activeTab === 'pricing' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {service.tiers.map((tier) => (
              <div
                key={tier.name}
                className={`p-5 rounded-2xl flex flex-col justify-between gap-4 relative overflow-hidden ${
                  tier.featured
                    ? 'bg-gradient-to-br from-[#121726] to-[#0b0e18] border border-[var(--accent-ring)] focal-aura-frame text-on-surface'
                    : 'obsidian-card text-on-surface'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <span
                        className={`text-[11px] font-display font-bold uppercase tracking-wider ${
                          tier.featured ? 'text-primary' : 'text-on-surface-variant'
                        }`}
                      >
                        {tier.tag} {tier.featured ? '· Most Popular' : ''}
                      </span>
                      <h3 className="font-display font-bold text-lg mt-0.5 text-on-surface">
                        {tier.name}
                      </h3>
                    </div>
                    <span className="font-display font-bold text-lg tabular-nums shrink-0 text-primary">
                      {tier.priceLabel}
                    </span>
                  </div>

                  <p className="text-xs leading-relaxed text-on-surface-variant">
                    {tier.description}
                  </p>

                  <ul className="space-y-2 text-xs pt-1">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[16px] shrink-0 text-primary">
                          check_circle
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handlePrefillScope(tier.name)}
                  className={`w-full min-h-[44px] py-2.5 rounded-xl font-display font-bold text-sm transition-all cursor-pointer ${
                    tier.featured
                      ? 'cta-luminous hover:brightness-110'
                      : 'bg-[#161c2c] text-on-surface border border-white/[0.1] hover:border-[var(--accent-ring)]'
                  }`}
                >
                  Select {tier.name}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Expandable Tailored Build Form */}
      <section id="tailored-build-card" className="px-4 md:px-6 pt-8">
        <div className="p-5 rounded-2xl obsidian-card space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display font-bold text-lg text-on-surface">
                Need a Tailored Build?
              </h2>
              <p className="text-xs text-on-surface-variant">
                Send your exact business workflow specs for {service.shortTitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setFormOpen((p) => !p)}
              aria-expanded={formOpen}
              aria-label="Toggle tailored build form"
              className="w-10 h-10 rounded-full cta-luminous flex items-center justify-center cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-[20px]">
                {formOpen ? 'expand_less' : 'expand_more'}
              </span>
            </button>
          </div>

          {formOpen && (
            <form onSubmit={handleTailoredSubmit} className="space-y-3.5 pt-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="tailor-company"
                    className="block text-xs font-display font-semibold text-on-surface-variant mb-1"
                  >
                    Company / Organization *
                  </label>
                  <input
                    id="tailor-company"
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Apex Global Realty"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-surface text-on-surface text-sm placeholder:text-outline outline-none focus:ring-2 focus:ring-tertiary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="tailor-seats"
                    className="block text-xs font-display font-semibold text-on-surface-variant mb-1"
                  >
                    Estimated Team / Volume
                  </label>
                  <select
                    id="tailor-seats"
                    value={seats}
                    onChange={(e) => setSeats(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-surface text-on-surface text-sm outline-none focus:ring-2 focus:ring-tertiary"
                  >
                    <option>1 - 5 Representatives</option>
                    <option>6 - 20 Representatives</option>
                    <option>21 - 50 Representatives</option>
                    <option>50+ Enterprise Scale</option>
                  </select>
                </div>
              </div>

              <div>
                <span className="block text-xs font-display font-semibold text-on-surface-variant mb-1.5">
                  Must-Have Integrations
                </span>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-on-surface">
                  {[
                    'WhatsApp API',
                    'Payment Gateway',
                    'QuickBooks / ERP',
                    'AI Call Voice Bots',
                  ].map((item) => (
                    <label
                      key={item}
                      className="flex items-center gap-2 p-2.5 rounded-lg bg-surface text-xs cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={integrations.includes(item)}
                        onChange={() => toggleIntegration(item)}
                        className="rounded accent-tertiary"
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="tailor-notes"
                  className="block text-xs font-display font-semibold text-on-surface-variant mb-1"
                >
                  Custom Notes or Workflow Requirements
                </label>
                <textarea
                  id="tailor-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us how you currently manage workflows..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-surface text-on-surface text-sm placeholder:text-outline outline-none focus:ring-2 focus:ring-tertiary"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[46px] py-3 rounded-xl cta-luminous font-display font-bold text-sm flex items-center justify-center gap-2 hover:brightness-110 transition-all cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">send</span>
                <span>Submit System Blueprint to Studio</span>
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Bottom Contact Bar (Mobile sticky) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#07080c]/95 backdrop-blur-xl p-3 border-t border-white/[0.08]">
        <div className="max-w-md mx-auto flex items-center gap-2">
          <a
            href={`${STUDIO_CONTACT.whatsappUrl}?text=${encodeURIComponent(
              `Hi NexusFlow AI, I'm interested in ${service.title}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-h-[44px] px-3 py-2 rounded-xl cta-luminous flex items-center justify-center gap-2 font-display font-bold text-sm"
          >
            <span className="material-symbols-outlined text-[20px]">chat</span>
            <span>Chat on WhatsApp</span>
          </a>
          <a
            href={`mailto:${STUDIO_CONTACT.email}?subject=${encodeURIComponent(
              `NexusFlow AI - ${service.title} Consultation`
            )}`}
            aria-label="Email Studio"
            className="min-h-[44px] min-w-[44px] px-3 py-2 rounded-xl bg-[#141928] text-on-surface border border-white/[0.1] flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[20px] text-primary">mail</span>
          </a>
        </div>
      </div>

      {/* Lead Dossier Preview Modal */}
      {dossierOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-title"
        >
          <div className="bg-[#0e121c] border border-[var(--accent-ring)] rounded-2xl max-w-md w-full p-5 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 id="dossier-title" className="font-display font-bold text-lg text-on-surface">
                Lead Dossier · Solaria Health Clinics
              </h3>
              <button
                type="button"
                onClick={() => setDossierOpen(false)}
                className="p-1 rounded-full hover:bg-white/10 text-on-surface-variant cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div className="p-3 rounded-xl bg-[#131826] border border-white/[0.06] space-y-1.5 text-xs text-on-surface">
              <p>
                <strong>Primary Contact:</strong> Dr. Aisha Rao (Chief Operations)
              </p>
              <p>
                <strong>Deal Value:</strong> $42,500 · Multi-Branch Intake CRM
              </p>
              <p>
                <strong>WhatsApp Log:</strong> Requested RBAC matrix &amp; Razorpay sync quote
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDossierOpen(false)}
              className="w-full py-2.5 rounded-lg cta-luminous font-display font-bold text-sm cursor-pointer"
            >
              Close Dossier
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
