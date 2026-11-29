import React, { useEffect, useRef, useState } from 'react';
import { AppRoute, EnquiryItem, ServiceId, ServiceItem } from '../types';
import { STUDIO_CONTACT } from '../data/seedData';

interface EnquireViewProps {
  services: ServiceItem[];
  initialServiceId: ServiceId;
  onSubmitEnquiry: (enquiry: Omit<EnquiryItem, 'id' | 'receivedAgo' | 'status'>) => string;
  onNavigate: (route: AppRoute) => void;
}

const BUDGET_TIERS = [
  {
    id: 'tier_1',
    label: 'Under ₹15,000 / $200',
    desc: 'Starter sprint, MVP, or single graphic asset pack',
    amount: 12000,
    icon: 'speed',
  },
  {
    id: 'tier_2',
    label: '₹15,000 - ₹50,000 / $600',
    desc: 'Growth sprint, custom multi-page site, basic AI agent',
    amount: 35000,
    popular: true,
  },
  {
    id: 'tier_3',
    label: '₹50,000 - ₹1,50,000 / $1,800',
    desc: 'Full CRM buildout, enterprise integrations & pipelines',
    amount: 85000,
    icon: 'domain',
  },
  {
    id: 'tier_4',
    label: '₹1,50,000+ / Custom Enterprise',
    desc: 'Dedicated squad, full autonomous telephony & BI stacks',
    amount: 150000,
    icon: 'star',
  },
];

const DEADLINE_OPTIONS = [
  { id: 'urgent', label: 'Urgent', sub: '1 - 3 days' },
  { id: 'standard', label: 'Standard', sub: '1 - 2 weeks' },
  { id: 'flexible', label: 'Flexible', sub: '1 month+' },
];

export const EnquireView: React.FC<EnquireViewProps> = ({
  services,
  initialServiceId,
  onSubmitEnquiry,
  onNavigate,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceId>(initialServiceId);

  useEffect(() => {
    setSelectedServiceId(initialServiceId);
  }, [initialServiceId]);

  const activeService =
    services.find((s) => s.id === selectedServiceId) || services[0];

  // Step 2 state
  const [industry, setIndustry] = useState('');
  const [teamSize, setTeamSize] = useState('1 - 10 seats');
  const [monthlyLeads, setMonthlyLeads] = useState('500 - 2,500/mo');
  const [crmIntegrations, setCrmIntegrations] = useState<string[]>([
    'WhatsApp API',
    'Razorpay/Stripe',
  ]);
  const [adType, setAdType] = useState<'ugc' | 'cinematic'>('ugc');
  const [adDuration, setAdDuration] = useState('30s High-Conversion');
  const [adNetwork, setAdNetwork] = useState('Instagram Reels');
  const [bizPack, setBizPack] = useState<'report' | 'presentation'>('presentation');
  const [voiceMode, setVoiceMode] = useState('Inbound FAQ');
  const [genericPriority, setGenericPriority] = useState('');

  const [projectTitle, setProjectTitle] = useState('');
  const [projectObjective, setProjectObjective] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [attachments, setAttachments] = useState<{ name: string; sizeMb: string }[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Step 3 state
  const [budgetTierId, setBudgetTierId] = useState('tier_2');
  const [deadlineId, setDeadlineId] = useState('standard');

  // Step 4 state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactBusiness, setContactBusiness] = useState('');
  const [contactLocation, setContactLocation] = useState('Coimbatore, TN');
  const [validationError, setValidationError] = useState<string | null>(null);

  // Success Modal state
  const [submittedToken, setSubmittedToken] = useState<string | null>(null);

  const stepTitles = [
    '1. Select Service',
    '2. Requirements & Files',
    '3. Budget & Timeline',
    '4. Contact Details',
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const added = Array.from(files).map((f) => ({
      name: f.name,
      sizeMb: `${Math.max(0.1, f.size / (1024 * 1024)).toFixed(1)} MB`,
    }));
    setAttachments((prev) => [...prev, ...added]);
    e.target.value = '';
  };

  const toggleCrmInt = (label: string) => {
    setCrmIntegrations((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactPhone.trim()) {
      setValidationError('Please enter your name, email address, and WhatsApp/phone number.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(contactEmail.trim())) {
      setValidationError('Please enter a valid email address.');
      return;
    }
    setValidationError(null);

    const budget = BUDGET_TIERS.find((b) => b.id === budgetTierId) || BUDGET_TIERS[1];
    const deadline = DEADLINE_OPTIONS.find((d) => d.id === deadlineId) || DEADLINE_OPTIONS[1];

    const specSummary =
      selectedServiceId === 'crm'
        ? `Industry: ${industry || 'General'} | Team: ${teamSize} | Leads: ${monthlyLeads} | Integrations: ${crmIntegrations.join(', ')}`
        : selectedServiceId === 'ai_ads'
        ? `Format: ${adType} | Duration: ${adDuration} | Channel: ${adNetwork}`
        : selectedServiceId === 'biz_analysis'
        ? `Deliverable: ${bizPack}`
        : selectedServiceId === 'ai_voice'
        ? `Routing: ${voiceMode}`
        : genericPriority || 'Standard custom workflow';

    const token = onSubmitEnquiry({
      clientName: contactName.trim(),
      companyName: contactBusiness.trim() || contactName.trim(),
      email: contactEmail.trim(),
      phone: contactPhone.trim(),
      location: contactLocation.trim() || 'India',
      serviceId: activeService.id,
      serviceName: activeService.title,
      projectTitle: projectTitle.trim() || `${activeService.title} Initiative`,
      objective: projectObjective.trim() || specSummary,
      description: `${projectDescription.trim() || specSummary}`,
      budgetLabel: budget.label,
      estimatedAmount: budget.amount,
      timelineLabel: `${deadline.label} (${deadline.sub})`,
      priorityLabel: deadline.id === 'urgent' ? 'Urgent Priority' : 'High Intent',
      attachments,
    });

    setSubmittedToken(token);
  };

  const resetForm = () => {
    setSubmittedToken(null);
    setStep(1);
    setProjectTitle('');
    setProjectObjective('');
    setProjectDescription('');
    setAttachments([]);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 md:px-6 flex flex-col gap-5 pb-10">
      {/* Header */}
      <section className="pt-4 md:pt-8">
        <div className="flex items-center gap-3 text-xs font-display font-semibold mb-2">
          <span className="inline-flex items-center gap-1 text-tertiary uppercase tracking-wider">
            <span className="material-symbols-outlined text-[15px]">bolt</span>
            AI-Accelerated Scoping
          </span>
          <span aria-hidden="true" className="text-outline">
            ·
          </span>
          <span className="text-on-surface-variant">Response ~2 Hours</span>
        </div>
        <h1 className="font-display text-[28px] md:text-[36px] font-bold text-on-surface tracking-tight leading-tight">
          Launch Your <span className="gradient-accent-text">Project</span>
        </h1>
        <p className="text-sm text-on-surface-variant mt-1">
          Bespoke execution tailored to high-growth teams. Complete 4 quick steps or sync via
          WhatsApp.
        </p>
      </section>

      {/* Step Progress Indicator */}
      <div className="sticky top-16 z-30 bg-[#050507]/95 backdrop-blur-md py-2">
        <div className="obsidian-card rounded-xl p-3.5">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full cta-luminous font-display font-bold text-xs flex items-center justify-center tabular-nums">
                {step}
              </span>
              <span className="font-display font-semibold text-sm text-on-surface">
                {stepTitles[step - 1]}
              </span>
            </div>
            <span className="text-xs font-display font-bold text-primary tabular-nums">
              Step {step} of 4
            </span>
          </div>

          <div className="w-full bg-[#1a2030] h-1.5 rounded-full overflow-hidden">
            <div
              className="h-full bg-[var(--accent)] transition-all duration-300 rounded-full"
              style={{ width: `${step * 25}%` }}
            />
          </div>

          <div className="grid grid-cols-4 gap-1.5 mt-2.5">
            {(
              [
                { num: 1, label: '1. Service' },
                { num: 2, label: '2. Brief' },
                { num: 3, label: '3. Budget' },
                { num: 4, label: '4. Contact' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.num}
                type="button"
                onClick={() => setStep(btn.num)}
                className={`py-1.5 px-1 rounded-lg text-center transition-all font-display font-semibold text-[11px] cursor-pointer whitespace-nowrap ${
                  step === btn.num
                    ? 'cta-luminous font-bold shadow-sm'
                    : 'bg-[#121622] text-on-surface-variant border border-white/[0.07] hover:text-on-surface'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Multi-step Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* STEP 1 */}
        {step === 1 && (
          <div className="flex flex-col gap-4">
            <div className="obsidian-card rounded-2xl p-4 md:p-5 flex flex-col gap-3.5">
              <div className="flex items-center justify-between">
                <span className="font-display font-semibold text-sm text-on-surface flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px] text-primary">
                    category
                  </span>
                  Core Service Architecture
                </span>
                <span className="text-[11px] font-display font-bold text-primary uppercase tracking-wider">
                  Required
                </span>
              </div>

              <div className="relative">
                <label htmlFor="service-select" className="sr-only">
                  Choose Service
                </label>
                <select
                  id="service-select"
                  value={selectedServiceId}
                  onChange={(e) => setSelectedServiceId(e.target.value as ServiceId)}
                  className="w-full bg-[#121622] border border-white/[0.1] text-on-surface font-display font-semibold text-sm rounded-xl px-4 py-3 pr-10 appearance-none focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                >
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.number}. {s.title}
                    </option>
                  ))}
                </select>
                <span className="material-symbols-outlined absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant">
                  expand_more
                </span>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#121622] border border-white/[0.07]">
                <div className="w-9 h-9 rounded-lg cta-luminous flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]">
                    {activeService.icon}
                  </span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-display font-bold text-sm text-on-surface truncate">
                    {activeService.title}
                  </span>
                  <span className="text-xs text-on-surface-variant leading-relaxed">
                    {activeService.description}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="obsidian-card p-3.5 rounded-xl flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[22px] text-primary">
                  verified_user
                </span>
                <div>
                  <span className="text-[10px] font-display font-bold text-on-surface-variant uppercase block">
                    Delivery Protocol
                  </span>
                  <span className="font-display font-bold text-sm text-on-surface">
                    Zero Downtime
                  </span>
                </div>
              </div>
              <div className="obsidian-card p-3.5 rounded-xl flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[22px] text-primary">
                  precision_manufacturing
                </span>
                <div>
                  <span className="text-[10px] font-display font-bold text-on-surface-variant uppercase block">
                    Stack Pipeline
                  </span>
                  <span className="font-display font-bold text-sm text-on-surface">
                    AI-Augmented
                  </span>
                </div>
              </div>
            </div>

            {/* Instant Switch Tiles */}
            <div className="obsidian-card p-4 md:p-5 rounded-2xl">
              <span className="text-xs font-display font-bold text-on-surface-variant mb-3 block uppercase tracking-wide">
                Or Switch Service Instantly
              </span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                {(
                  [
                    { id: 'crm', icon: 'hub', title: 'CRM Systems', sub: 'Pipelines & Leads' },
                    { id: 'website', icon: 'web', title: 'Website Dev', sub: 'Fast, SEO-first' },
                    {
                      id: 'ai_ads',
                      icon: 'movie_filter',
                      title: 'AI Ads & UGC',
                      sub: 'Cinematic viral',
                    },
                    {
                      id: 'ai_voice',
                      icon: 'record_voice_over',
                      title: 'AI Voice Agent',
                      sub: 'Inbound/Outbound',
                    },
                  ] as const
                ).map((tile) => {
                  const selected = selectedServiceId === tile.id;
                  return (
                    <button
                      key={tile.id}
                      type="button"
                      onClick={() => setSelectedServiceId(tile.id)}
                      className={`text-left p-3 rounded-xl transition-all flex flex-col gap-1 cursor-pointer border ${
                        selected
                          ? 'bg-[#141a2b] text-on-surface border-[var(--accent-ring)] shadow-sm'
                          : 'bg-[#101420] text-on-surface border-white/[0.07] hover:border-white/20'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[20px] text-primary">
                        {tile.icon}
                      </span>
                      <span className="font-display font-bold text-xs leading-tight text-on-surface">
                        {tile.title}
                      </span>
                      <span className="text-[11px] text-on-surface-variant">{tile.sub}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              className="w-full min-h-[48px] py-3.5 px-4 rounded-xl cta-luminous font-display font-bold text-sm flex items-center justify-center gap-2 hover:brightness-110 transition-all cursor-pointer"
            >
              <span>Proceed to Requirements</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="flex flex-col gap-4">
            {/* Dynamic Service-Tuned Specs */}
            <div className="obsidian-card rounded-2xl p-4 md:p-5 flex flex-col gap-3.5">
              <div className="flex items-center justify-between">
                <span className="font-display font-semibold text-sm text-on-surface flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px] text-primary">tune</span>
                  Specialized Scope Specifications
                </span>
                <span className="text-[11px] font-display font-bold text-primary uppercase">
                  Service-Tuned · {activeService.shortTitle}
                </span>
              </div>

              {selectedServiceId === 'crm' && (
                <div className="flex flex-col gap-3">
                  <div>
                    <label className="text-xs font-display font-semibold text-on-surface-variant block mb-1">
                      Target Industry / Domain
                    </label>
                    <input
                      type="text"
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      placeholder="e.g. Real Estate, Healthcare, SaaS, Retail"
                      className="w-full bg-surface-container-low text-on-surface text-sm rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-tertiary"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-display font-semibold text-on-surface-variant block mb-1">
                        Team Size
                      </label>
                      <select
                        value={teamSize}
                        onChange={(e) => setTeamSize(e.target.value)}
                        className="w-full bg-surface-container-low text-on-surface text-sm rounded-lg px-3 py-2.5 focus:outline-none"
                      >
                        <option>1 - 10 seats</option>
                        <option>11 - 50 seats</option>
                        <option>51 - 200 seats</option>
                        <option>200+ Enterprise</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-display font-semibold text-on-surface-variant block mb-1">
                        Monthly Leads
                      </label>
                      <select
                        value={monthlyLeads}
                        onChange={(e) => setMonthlyLeads(e.target.value)}
                        className="w-full bg-surface-container-low text-on-surface text-sm rounded-lg px-3 py-2.5 focus:outline-none"
                      >
                        <option>&lt; 500 leads/mo</option>
                        <option>500 - 2,500/mo</option>
                        <option>2,500 - 10,000/mo</option>
                        <option>10,000+ high velocity</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <span className="text-xs font-display font-semibold text-on-surface-variant block mb-1.5">
                      Required Integrations
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {[
                        'WhatsApp API',
                        'Razorpay/Stripe',
                        'Google Workspace',
                        'Zapier / Webhooks',
                      ].map((label) => (
                        <label
                          key={label}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-low text-on-surface text-xs cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={crmIntegrations.includes(label)}
                            onChange={() => toggleCrmInt(label)}
                            className="accent-tertiary-container"
                          />
                          <span>{label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {selectedServiceId === 'ai_ads' && (
                <div className="flex flex-col gap-3">
                  <div className="grid grid-cols-2 gap-2.5">
                    {(
                      [
                        { id: 'ugc', title: 'Viral UGC Style', sub: 'Avatar & Creator Hook' },
                        { id: 'cinematic', title: 'Cinematic AI', sub: '3D Hyper-real visuals' },
                      ] as const
                    ).map((item) => (
                      <label
                        key={item.id}
                        className={`flex items-center gap-2.5 p-3 rounded-xl cursor-pointer border ${
                          adType === item.id
                            ? 'bg-[#141a2b] text-on-surface border-[var(--accent-ring)]'
                            : 'bg-[#101420] text-on-surface border-white/[0.07]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="ad_type"
                          checked={adType === item.id}
                          onChange={() => setAdType(item.id)}
                          className="accent-[var(--accent)]"
                        />
                        <div>
                          <span className="font-display font-bold text-xs block">{item.title}</span>
                          <span className="text-[11px] text-on-surface-variant">{item.sub}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-display font-semibold text-on-surface-variant block mb-1">
                        Video Duration
                      </label>
                      <select
                        value={adDuration}
                        onChange={(e) => setAdDuration(e.target.value)}
                        className="w-full bg-surface-container-low text-on-surface text-sm rounded-lg px-3 py-2.5"
                      >
                        <option>15s Quick Hook</option>
                        <option>30s High-Conversion</option>
                        <option>60s Product Story</option>
                        <option>Multi-variation Pack (3x)</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-display font-semibold text-on-surface-variant block mb-1">
                        Primary Network
                      </label>
                      <select
                        value={adNetwork}
                        onChange={(e) => setAdNetwork(e.target.value)}
                        className="w-full bg-surface-container-low text-on-surface text-sm rounded-lg px-3 py-2.5"
                      >
                        <option>Instagram Reels</option>
                        <option>YouTube Shorts</option>
                        <option>TikTok / Meta Ads</option>
                        <option>Omnichannel Pack</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {selectedServiceId === 'biz_analysis' && (
                <div className="grid grid-cols-2 gap-2.5">
                  {(
                    [
                      { id: 'report', title: 'Executive Report', sub: 'PDF Deep-Dive Data' },
                      { id: 'presentation', title: 'Report + PPT Deck', sub: 'Boardroom Slide Deck' },
                    ] as const
                  ).map((item) => (
                    <label
                      key={item.id}
                      className={`flex items-center gap-2.5 p-3 rounded-xl cursor-pointer border ${
                        bizPack === item.id
                          ? 'bg-[#141a2b] text-on-surface border-[var(--accent-ring)]'
                          : 'bg-[#101420] text-on-surface border-white/[0.07]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="biz_pack"
                        checked={bizPack === item.id}
                        onChange={() => setBizPack(item.id)}
                        className="accent-[var(--accent)]"
                      />
                      <div>
                        <span className="font-display font-bold text-xs block">{item.title}</span>
                        <span className="text-[11px] text-on-surface-variant">{item.sub}</span>
                      </div>
                    </label>
                  ))}
                </div>
              )}

              {selectedServiceId === 'ai_voice' && (
                <div className="grid grid-cols-3 gap-2">
                  {['Inbound FAQ', 'Outbound Qual', 'Hybrid 24/7'].map((mode) => (
                    <label
                      key={mode}
                      className={`p-3 rounded-xl text-center cursor-pointer flex flex-col items-center border ${
                        voiceMode === mode
                          ? 'bg-[#141a2b] text-on-surface border-[var(--accent-ring)]'
                          : 'bg-[#101420] text-on-surface-variant border-white/[0.07]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="voice_mode"
                        checked={voiceMode === mode}
                        onChange={() => setVoiceMode(mode)}
                        className="accent-[var(--accent)] mb-1"
                      />
                      <span className="font-display font-bold text-xs">{mode}</span>
                    </label>
                  ))}
                </div>
              )}

              {!['crm', 'ai_ads', 'biz_analysis', 'ai_voice'].includes(selectedServiceId) && (
                <div>
                  <label className="text-xs font-display font-semibold text-on-surface-variant block mb-1">
                    Key System Feature Priority
                  </label>
                  <input
                    type="text"
                    value={genericPriority}
                    onChange={(e) => setGenericPriority(e.target.value)}
                    placeholder="e.g. Next.js 14, Headless CMS, Subscriptions, Stripe checkout"
                    className="w-full bg-surface-container-low text-on-surface text-sm rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-tertiary"
                  />
                </div>
              )}
            </div>

            {/* Project Scope Details */}
            <div className="bg-surface-container-lowest rounded-2xl p-4 md:p-5 shadow-sm border border-outline-variant/20 flex flex-col gap-3">
              <span className="font-display font-semibold text-sm text-primary flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[18px] text-tertiary">
                  edit_note
                </span>
                Project Scope &amp; Mission
              </span>
              <div>
                <label
                  htmlFor="project-title"
                  className="text-xs font-display font-semibold text-on-surface-variant block mb-1"
                >
                  Project Identifier / Title
                </label>
                <input
                  id="project-title"
                  type="text"
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  placeholder="e.g. Auto-Lead CRM Engine for Realty Hub"
                  className="w-full bg-surface-container-low text-on-surface text-sm rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-tertiary"
                />
              </div>
              <div>
                <label
                  htmlFor="project-objectives"
                  className="text-xs font-display font-semibold text-on-surface-variant block mb-1"
                >
                  Primary Objective &amp; ROI Target
                </label>
                <input
                  id="project-objectives"
                  type="text"
                  value={projectObjective}
                  onChange={(e) => setProjectObjective(e.target.value)}
                  placeholder="e.g. Reduce lead triage lag from 2 hours to 45 seconds"
                  className="w-full bg-surface-container-low text-on-surface text-sm rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-tertiary"
                />
              </div>
              <div>
                <label
                  htmlFor="project-description"
                  className="text-xs font-display font-semibold text-on-surface-variant block mb-1"
                >
                  Detailed Description &amp; Edge Cases
                </label>
                <textarea
                  id="project-description"
                  rows={3}
                  value={projectDescription}
                  onChange={(e) => setProjectDescription(e.target.value)}
                  placeholder="Elaborate on current pain points, tech stack prerequisites, or special user journeys..."
                  className="w-full bg-surface-container-low text-on-surface text-sm rounded-lg p-3.5 focus:outline-none focus:ring-2 focus:ring-tertiary"
                />
              </div>
            </div>

            {/* File Upload Depot */}
            <div className="bg-surface-container-lowest rounded-2xl p-4 md:p-5 shadow-sm border border-outline-variant/20 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-display font-semibold text-sm text-primary flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px] text-tertiary">
                    cloud_upload
                  </span>
                  Asset &amp; Document Depot
                </span>
                <span className="text-xs text-on-surface-variant">Max 25MB</span>
              </div>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="p-5 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors flex flex-col items-center justify-center text-center cursor-pointer border border-dashed border-outline-variant"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept=".xlsx,.xls,.csv,.pdf,.jpg,.jpeg,.png"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <div className="w-11 h-11 rounded-full bg-surface-container-highest flex items-center justify-center mb-2">
                  <span className="material-symbols-outlined text-primary text-[22px]">
                    upload_file
                  </span>
                </div>
                <span className="font-display font-semibold text-sm text-primary">
                  Tap to attach reference files
                </span>
                <span className="text-xs text-on-surface-variant mt-0.5">
                  Accepts Excel, CSV, PDF, JPG, PNG
                </span>
              </button>

              {attachments.length > 0 && (
                <div className="flex flex-col gap-1.5">
                  <span className="text-xs font-display font-semibold text-on-surface-variant">
                    Attached Context Files ({attachments.length}):
                  </span>
                  {attachments.map((file, idx) => (
                    <div
                      key={`${file.name}-${idx}`}
                      className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container text-xs"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="material-symbols-outlined text-[16px] text-tertiary shrink-0">
                          attachment
                        </span>
                        <span className="truncate font-medium">{file.name}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-on-surface-variant tabular-nums">
                          {file.sizeMb}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setAttachments((prev) => prev.filter((_, i) => i !== idx))
                          }
                          aria-label={`Remove ${file.name}`}
                          className="text-error hover:opacity-75 cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[16px]">close</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-container-high/60 text-[11px] text-on-surface-variant">
                <span className="material-symbols-outlined text-[16px] text-tertiary shrink-0">
                  lock
                </span>
                <span>
                  <strong>Strict Confidentiality:</strong> All uploaded proprietary data is
                  encrypted end-to-end under mutual NDA protections.
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="min-h-[46px] py-3 px-4 rounded-xl bg-surface-container-high text-on-surface font-display font-semibold text-sm flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="min-h-[46px] py-3 px-4 rounded-xl cta-luminous font-display font-bold text-sm flex items-center justify-center gap-1.5 hover:brightness-110 cursor-pointer"
              >
                <span>Budget &amp; Timing</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="flex flex-col gap-4">
            <div className="obsidian-card rounded-2xl p-4 md:p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-display font-semibold text-sm text-on-surface flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px] text-primary">
                    payments
                  </span>
                  Estimated Budget Allocation
                </span>
                <span className="text-xs font-display font-semibold text-primary">Flexible</span>
              </div>

              <div className="flex flex-col gap-2.5">
                {BUDGET_TIERS.map((tier) => {
                  const selected = budgetTierId === tier.id;
                  return (
                    <label
                      key={tier.id}
                      className={`flex items-center justify-between p-3.5 rounded-xl cursor-pointer transition-all border ${
                        selected
                          ? 'bg-[#141a2b] text-on-surface border-[var(--accent-ring)] shadow-sm'
                          : 'bg-[#101420] text-on-surface border-white/[0.07] hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="budget_tier"
                          checked={selected}
                          onChange={() => setBudgetTierId(tier.id)}
                          className="accent-[var(--accent)] w-4 h-4"
                        />
                        <div>
                          <span
                            className={`font-display font-bold text-sm block tabular-nums ${
                              selected ? 'text-primary' : 'text-on-surface'
                            }`}
                          >
                            {tier.label}
                          </span>
                          <span className="text-xs text-on-surface-variant">{tier.desc}</span>
                        </div>
                      </div>
                      {tier.popular ? (
                        <span className="text-[10px] font-display font-bold uppercase text-primary shrink-0">
                          Popular
                        </span>
                      ) : (
                        <span
                          className={`material-symbols-outlined text-[18px] shrink-0 ${
                            selected ? 'text-primary' : 'text-on-surface-variant'
                          }`}
                        >
                          {tier.icon}
                        </span>
                      )}
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="obsidian-card rounded-2xl p-4 md:p-5 flex flex-col gap-3">
              <span className="font-display font-semibold text-sm text-on-surface flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[18px] text-primary">
                  schedule
                </span>
                Target Turnaround Time
              </span>
              <div className="grid grid-cols-3 gap-2.5">
                {DEADLINE_OPTIONS.map((opt) => {
                  const selected = deadlineId === opt.id;
                  return (
                    <label
                      key={opt.id}
                      className={`p-3 rounded-xl flex flex-col items-center text-center cursor-pointer transition-all border ${
                        selected
                          ? 'cta-luminous border-transparent shadow-sm'
                          : 'bg-[#101420] text-on-surface border-white/[0.07] hover:border-white/20'
                      }`}
                    >
                      <input
                        type="radio"
                        name="deadline"
                        checked={selected}
                        onChange={() => setDeadlineId(opt.id)}
                        className="accent-[var(--accent)] mb-1.5"
                      />
                      <span className="font-display font-bold text-xs">{opt.label}</span>
                      <span
                        className={`text-[11px] tabular-nums ${
                          selected ? 'text-on-primary/80' : 'text-on-surface-variant'
                        }`}
                      >
                        {opt.sub}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="min-h-[46px] py-3 px-4 rounded-xl bg-[#141928] text-on-surface border border-white/[0.08] font-display font-semibold text-sm flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="min-h-[46px] py-3 px-4 rounded-xl cta-luminous font-display font-bold text-sm flex items-center justify-center gap-1.5 hover:brightness-110 cursor-pointer"
              >
                <span>Client Details</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 4 */}
        {step === 4 && (
          <div className="flex flex-col gap-4">
            <div className="obsidian-card rounded-2xl p-4 md:p-5 flex flex-col gap-3.5">
              <div className="flex items-center justify-between">
                <span className="font-display font-semibold text-sm text-on-surface flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px] text-primary">
                    contact_mail
                  </span>
                  Your Identification
                </span>
                <span className="text-[11px] font-display font-bold text-tertiary uppercase">
                  Final Step
                </span>
              </div>

              {validationError && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-error-container text-on-error-container text-xs font-medium"
                >
                  {validationError}
                </div>
              )}

              <div>
                <label
                  htmlFor="contact-name"
                  className="text-xs font-display font-semibold text-on-surface-variant block mb-1"
                >
                  Full Name *
                </label>
                <div className="relative">
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="e.g. Rajesh Kannan"
                    className="w-full bg-surface-container-low text-on-surface text-sm rounded-lg px-3.5 py-2.5 pl-9 focus:outline-none focus:ring-2 focus:ring-tertiary"
                  />
                  <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-[18px] text-on-surface-variant">
                    person
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="text-xs font-display font-semibold text-on-surface-variant block mb-1"
                  >
                    Email Address *
                  </label>
                  <div className="relative">
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="e.g. client@company.com"
                      className="w-full bg-surface-container-low text-on-surface text-sm rounded-lg px-3.5 py-2.5 pl-9 focus:outline-none focus:ring-2 focus:ring-tertiary"
                    />
                    <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-[18px] text-on-surface-variant">
                      mail
                    </span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="text-xs font-display font-semibold text-on-surface-variant block mb-1"
                  >
                    Phone / WhatsApp Number *
                  </label>
                  <div className="relative">
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="+91 81225 99306"
                      className="w-full bg-surface-container-low text-on-surface text-sm rounded-lg px-3.5 py-2.5 pl-9 focus:outline-none focus:ring-2 focus:ring-tertiary"
                    />
                    <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-[18px] text-on-surface-variant">
                      call
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="contact-business"
                    className="text-xs font-display font-semibold text-on-surface-variant block mb-1"
                  >
                    Business Name
                  </label>
                  <input
                    id="contact-business"
                    type="text"
                    value={contactBusiness}
                    onChange={(e) => setContactBusiness(e.target.value)}
                    placeholder="Optional"
                    className="w-full bg-surface-container-low text-on-surface text-sm rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-tertiary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-location"
                    className="text-xs font-display font-semibold text-on-surface-variant block mb-1"
                  >
                    City / Region *
                  </label>
                  <input
                    id="contact-location"
                    type="text"
                    required
                    value={contactLocation}
                    onChange={(e) => setContactLocation(e.target.value)}
                    placeholder="e.g. Coimbatore, TN"
                    className="w-full bg-surface-container-low text-on-surface text-sm rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-tertiary"
                  />
                </div>
              </div>
            </div>

            <div className="bg-[#121623] border border-white/[0.08] rounded-xl p-3.5 flex items-start gap-3">
              <div className="w-8 h-8 rounded-full cta-luminous flex items-center justify-center shrink-0 mt-0.5">
                <span className="material-symbols-outlined text-[18px]">verified</span>
              </div>
              <div>
                <span className="font-display font-bold text-sm text-on-surface">
                  Transparent Fulfillment Protocol
                </span>
                <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">
                  Unique Enquiry ID generated instantly. Admin notification logged for{' '}
                  <strong>{STUDIO_CONTACT.email}</strong>. We respond within 2–4 hours with a
                  custom quotation and next steps.
                </p>
              </div>
            </div>

            <button
              type="submit"
              className="w-full min-h-[50px] py-3.5 px-4 rounded-xl cta-luminous font-display font-bold text-sm flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">rocket_launch</span>
              <span>Submit Project Enquiry &amp; Request Quote</span>
            </button>

            <button
              type="button"
              onClick={() => setStep(3)}
              className="py-2 text-center font-display font-semibold text-xs text-on-surface-variant hover:text-primary cursor-pointer"
            >
              Review Previous Selections
            </button>
          </div>
        )}
      </form>

      {/* Instant Alternative: WhatsApp Direct */}
      <section className="obsidian-card rounded-2xl p-4 md:p-5 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="font-display font-semibold text-sm text-on-surface flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[18px] text-primary">forum</span>
            Prefer Direct Discussion?
          </span>
          <span className="text-[11px] font-display font-bold text-primary uppercase">
            Fast-Track
          </span>
        </div>
        <p className="text-xs text-on-surface-variant">
          Skip manual entry and consult with an enterprise solution architect on WhatsApp right
          away.
        </p>
        <a
          href={`${STUDIO_CONTACT.whatsappUrl}?text=${encodeURIComponent(
            `Hi NexusFlow AI Team, I would like to request a quote for ${activeService.title}.`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full min-h-[46px] py-3 px-4 rounded-xl bg-[#121623] text-on-surface border border-[var(--accent-ring)] font-display font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#181e30] transition-colors"
        >
          <span className="material-symbols-outlined text-[20px] text-primary">chat</span>
          <span>Instant WhatsApp Consultation ({STUDIO_CONTACT.phoneDisplay})</span>
        </a>
      </section>

      {/* Success Confirmation Modal */}
      {submittedToken && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-success-title"
        >
          <div className="bg-[#0e121c] border border-[var(--accent-ring)] rounded-2xl p-6 w-full max-w-sm flex flex-col items-center text-center shadow-2xl">
            <div className="w-16 h-16 rounded-full cta-luminous flex items-center justify-center mb-3">
              <span className="material-symbols-outlined text-[36px]">task_alt</span>
            </div>
            <span className="text-[11px] font-display font-bold text-primary uppercase tracking-wider mb-1">
              Dispatch Confirmed
            </span>
            <h2 id="enquiry-success-title" className="font-display font-bold text-xl text-on-surface">
              Enquiry Submitted!
            </h2>
            <div className="my-3 p-3 rounded-xl bg-[#131826] border border-white/[0.08] w-full text-center">
              <span className="text-[11px] text-on-surface-variant block">Your Tracking Token</span>
              <span className="font-mono font-bold text-lg text-primary tracking-wider">
                {submittedToken}
              </span>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
              Dispatched to <strong>{STUDIO_CONTACT.email}</strong> and added to the Studio Admin
              Queue. Our engineering leads will evaluate your specs within 2–4 hours.
            </p>
            <div className="flex flex-col w-full gap-2">
              <a
                href={`${STUDIO_CONTACT.whatsappUrl}?text=${encodeURIComponent(
                  `Hello NexusFlow AI Team, my enquiry ID is ${submittedToken} (${
                    contactName || 'Client'
                  }). I would like to review the quotation.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] py-2.5 rounded-xl cta-luminous font-display font-bold text-sm flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[18px]">forum</span>
                <span>Share Token via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  resetForm();
                  onNavigate('admin');
                }}
                className="w-full min-h-[44px] py-2.5 rounded-xl bg-[#161c2c] text-on-surface border border-white/[0.1] font-display font-semibold text-sm cursor-pointer"
              >
                Inspect in Admin Queue
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="w-full min-h-[42px] py-2 rounded-xl bg-[#101420] text-on-surface-variant hover:text-on-surface font-display font-semibold text-xs cursor-pointer"
              >
                Submit Another Enquiry
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
