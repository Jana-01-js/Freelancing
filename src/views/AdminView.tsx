import React, { useRef, useState } from 'react';
import {
  EnquiryItem,
  ProjectItem,
  QuotationItem,
  ServiceId,
  ServiceItem,
} from '../types';
import { STUDIO_CONTACT } from '../data/seedData';
import { ResilientImage } from '../components/ResilientImage';

interface AdminViewProps {
  services: ServiceItem[];
  enquiries: EnquiryItem[];
  opsProjects: ProjectItem[];
  quotations: QuotationItem[];
  onToggleServiceActive: (serviceId: ServiceId) => void;
  onUpdateServicePrice: (serviceId: ServiceId, newBasePrice: number) => void;
  onCreateQuotation: (quote: Omit<QuotationItem, 'id' | 'status'>) => void;
  onMoveEnquiryToPipeline: (enquiryId: string) => void;
  onAdvanceProjectPhase: (projectId: string) => void;
  onUploadProjectDeliverable: (projectId: string, fileName: string, meta: string) => void;
  onShowToast: (title: string, subtitle?: string) => void;
}

type AdminSectionTab =
  | 'overview'
  | 'enquiries'
  | 'projects'
  | 'quotations'
  | 'services'
  | 'reports';

export const AdminView: React.FC<AdminViewProps> = ({
  services,
  enquiries,
  opsProjects,
  quotations,
  onToggleServiceActive,
  onUpdateServicePrice,
  onCreateQuotation,
  onMoveEnquiryToPipeline,
  onAdvanceProjectPhase,
  onUploadProjectDeliverable,
  onShowToast,
}) => {
  const [activeTab, setActiveTab] = useState<AdminSectionTab>('overview');
  const [quoteOpen, setQuoteOpen] = useState(false);

  // Instant Quotation Engine form state
  const [qCustomer, setQCustomer] = useState('');
  const [qEnquiryId, setQEnquiryId] = useState('NF-9042');
  const [qServiceTitle, setQServiceTitle] = useState('1. Building CRM Systems');
  const [qBasePrice, setQBasePrice] = useState(60000);
  const [qScopeNotes, setQScopeNotes] = useState('');
  const [qMilestones, setQMilestones] = useState('50% Advance | 50% on Final Deployment');

  // Inline price editor state
  const [editingServiceId, setEditingServiceId] = useState<ServiceId | null>(null);
  const [editPriceValue, setEditPriceValue] = useState<number>(0);

  // File upload ref for active project deliverable
  const deliverableInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadingProjectId, setUploadingProjectId] = useState<string | null>(null);

  const gstAmount = Math.round((qBasePrice || 0) * 0.18);
  const totalWithGst = (qBasePrice || 0) + gstAmount;

  const totalRevenue = 384500 + quotations.filter((q) => q.status === 'Accepted').length * 24000;
  const unreadEnquiriesCount = enquiries.filter((e) => e.status === 'New Enquiry').length;

  const handleOpenQuoteForEnquiry = (enq: EnquiryItem) => {
    setQuoteOpen(true);
    setQCustomer(`${enq.clientName} (${enq.companyName})`);
    setQEnquiryId(enq.id);
    setQServiceTitle(enq.serviceName);
    setQBasePrice(enq.estimatedAmount || 45000);
    setQScopeNotes(enq.objective);
    setActiveTab('overview');
    setTimeout(() => {
      document.getElementById('quote-engine-card')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleGenerateQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qCustomer.trim() || qBasePrice <= 0) return;

    onCreateQuotation({
      enquiryId: qEnquiryId || `NF-${Math.floor(1000 + Math.random() * 9000)}`,
      clientName: qCustomer.trim(),
      title: qServiceTitle,
      description:
        qScopeNotes.trim() || 'Custom scoped deliverable package with milestone warranty.',
      baseAmount: qBasePrice,
      gstAmount,
      totalAmount: totalWithGst,
      turnaround: 'All inclusive · 10 - 14 Days Turnaround',
      milestonesPlan: qMilestones,
      breakdown: [
        { label: `${qServiceTitle} Core Build`, amount: qBasePrice },
        { label: 'GST (18%) & Compliance Invoice', amount: gstAmount },
      ],
    });

    onShowToast(
      'Quotation Dispatched',
      `₹${totalWithGst.toLocaleString('en-IN')} proposal sent to ${qCustomer} & synced to Client Portal.`
    );
    setQuoteOpen(false);
    setQCustomer('');
    setQScopeNotes('');
  };

  const handleDeliverableUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !uploadingProjectId) return;
    const sizeMb = `${Math.max(0.1, file.size / (1024 * 1024)).toFixed(1)} MB`;
    onUploadProjectDeliverable(uploadingProjectId, file.name, `${sizeMb} · Staged`);
    onShowToast('Deliverable Uploaded', `${file.name} attached to #${uploadingProjectId}.`);
    setUploadingProjectId(null);
    e.target.value = '';
  };

  const showSection = (section: AdminSectionTab) =>
    activeTab === 'overview' || activeTab === section;

  return (
    <div className="w-full max-w-6xl mx-auto pb-10">
      {/* Security Notice Banner */}
      <section className="px-4 md:px-6 py-2.5 bg-[#0c101b] border-b border-[var(--accent-ring)] text-on-surface theme-smooth">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="material-symbols-outlined text-[16px] text-primary shrink-0">
              verified_user
            </span>
            <span className="font-display font-bold text-xs truncate tracking-wide text-on-surface uppercase">
              Restricted Master Console
            </span>
          </div>
          <span className="font-mono text-[11px] font-bold text-primary uppercase tracking-wider shrink-0">
            256-Bit SSL
          </span>
        </div>
      </section>

      <div className="px-4 md:px-6 pt-5 space-y-6">
        {/* Admin Identity Card & Navigation Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-5 p-4 md:p-5 rounded-2xl obsidian-card flex flex-col justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full cta-luminous flex items-center justify-center font-display font-bold text-lg shrink-0">
                LJ
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="font-display font-bold text-base text-on-surface">
                    Role: Master Administrator
                  </h1>
                  <span className="text-[11px] font-display font-bold text-primary">
                    · Verified Root
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant truncate">{STUDIO_CONTACT.email}</p>
                <p className="text-[11px] font-display font-semibold text-primary flex items-center gap-1 mt-0.5">
                  <span className="material-symbols-outlined text-[13px]">domain</span>
                  Coimbatore HQ
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-[#111522] border border-white/[0.06] p-2.5 flex items-start gap-2">
              <span className="material-symbols-outlined text-[16px] text-error shrink-0 mt-0.5">
                gpp_maybe
              </span>
              <p className="text-[11px] text-on-surface-variant leading-relaxed">
                Admin access strictly restricted to authorized business email. Public registration
                disabled.
              </p>
            </div>
          </div>

          {/* High-Level Executive KPIs */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl obsidian-card flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-display font-bold text-on-surface-variant uppercase tracking-wider">
                  Total Revenue
                </span>
                <span className="w-7 h-7 rounded-lg bg-[#141928] border border-white/[0.08] flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[18px]">currency_rupee</span>
                </span>
              </div>
              <div className="mt-2">
                <div className="font-display text-2xl font-bold text-primary tracking-tight tabular-nums">
                  ₹{totalRevenue.toLocaleString('en-IN')}
                </div>
                <div className="flex items-center gap-1 text-[11px] font-display font-semibold text-emerald-400 mt-1">
                  <span className="material-symbols-outlined text-[14px]">trending_up</span>
                  <span>+18.4% vs last month</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl obsidian-card flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-display font-bold text-on-surface-variant uppercase tracking-wider">
                  New Inflow
                </span>
                <span className="w-7 h-7 rounded-lg cta-luminous flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px]">mark_email_unread</span>
                </span>
              </div>
              <div className="mt-2">
                <div className="font-display text-2xl font-bold text-primary tracking-tight tabular-nums">
                  {11 + enquiries.length}
                </div>
                <div className="text-[11px] font-display font-semibold text-error mt-1 tabular-nums">
                  {unreadEnquiriesCount} Unread Enquiries
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl obsidian-card flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-display font-bold text-on-surface-variant uppercase tracking-wider">
                  Active Projects
                </span>
                <span className="w-7 h-7 rounded-lg bg-[#141928] border border-white/[0.08] flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[18px]">rocket</span>
                </span>
              </div>
              <div className="mt-2">
                <div className="font-display text-2xl font-bold text-primary tracking-tight tabular-nums">
                  {5 + opsProjects.length}
                </div>
                <div className="text-[11px] text-on-surface-variant mt-1">
                  2 Milestone Deadlines
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl obsidian-card flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-display font-bold text-on-surface-variant uppercase tracking-wider">
                  Conversion
                </span>
                <span className="w-7 h-7 rounded-lg bg-[#141928] border border-white/[0.08] flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined text-[18px]">insights</span>
                </span>
              </div>
              <div className="mt-2">
                <div className="font-display text-2xl font-bold text-primary tracking-tight tabular-nums">
                  38.5%
                </div>
                <div className="flex items-center gap-1 text-[11px] font-display font-semibold text-emerald-400 mt-1">
                  <span className="material-symbols-outlined text-[14px]">check_circle</span>
                  <span>High studio intent</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section Filter Tabs */}
        <div className="overflow-x-auto no-scrollbar flex items-center gap-2 pb-1">
          {(
            [
              { id: 'overview', label: 'Overview', icon: 'dashboard' },
              { id: 'enquiries', label: `Enquiries (${enquiries.length})` },
              { id: 'projects', label: `Active Projects (${opsProjects.length})` },
              { id: 'quotations', label: `Quotations (${quotations.length})` },
              { id: 'services', label: 'Services' },
              { id: 'reports', label: 'Reports' },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg font-display font-semibold text-xs md:text-sm whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors cursor-pointer ${
                  active
                    ? 'cta-luminous font-bold shadow-sm'
                    : 'bg-[#121622] text-on-surface-variant border border-white/[0.07] hover:text-on-surface'
                }`}
              >
                {'icon' in tab && (
                  <span className="material-symbols-outlined text-[16px]">{tab.icon}</span>
                )}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Instant Quotation Engine */}
        {(showSection('quotations') || activeTab === 'overview') && (
          <section
            id="quote-engine-card"
            className="p-5 rounded-2xl bg-gradient-to-br from-[#0e121e] via-[#090b11] to-[#141828] border border-[var(--accent-ring)] focal-aura-frame text-on-surface theme-smooth"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-display font-bold text-primary uppercase tracking-wider">
                  Fast Track Generator
                </span>
                <h2 className="font-display text-xl text-on-surface font-bold mt-0.5">
                  Instant Quotation Engine
                </h2>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  Pre-calculate AI workflows, deliverables &amp; 18% GST invoice
                </p>
              </div>
              <button
                type="button"
                onClick={() => setQuoteOpen((p) => !p)}
                className="min-h-[44px] px-4 py-2 rounded-xl cta-luminous font-display font-bold text-sm hover:brightness-110 active:scale-95 transition-all flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">
                  {quoteOpen ? 'close' : 'note_add'}
                </span>
                <span>{quoteOpen ? 'Close' : 'Open'}</span>
              </button>
            </div>

            {quoteOpen && (
              <form
                onSubmit={handleGenerateQuote}
                className="mt-4 pt-4 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-3.5"
              >
                <div>
                  <label className="text-xs font-display text-on-surface-variant block mb-1">
                    Target Customer / Lead Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={qCustomer}
                    onChange={(e) => setQCustomer(e.target.value)}
                    placeholder="e.g. Dr. Vignesh (CareWell Clinics)"
                    className="w-full h-11 px-3.5 rounded-lg bg-[#07090e] border border-white/[0.1] text-on-surface text-sm outline-none focus:border-[var(--accent)]"
                  />
                </div>

                <div>
                  <label className="text-xs font-display text-on-surface-variant block mb-1">
                    Select Freelance Service
                  </label>
                  <select
                    value={qServiceTitle}
                    onChange={(e) => setQServiceTitle(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg bg-[#07090e] border border-white/[0.1] text-on-surface text-sm outline-none focus:border-[var(--accent)]"
                  >
                    {services.map((s) => (
                      <option key={s.id} value={`${s.number}. ${s.title}`}>
                        {s.number}. {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-xs font-display text-on-surface-variant block mb-1">
                      Base Price (₹)
                    </label>
                    <input
                      type="number"
                      min={1000}
                      value={qBasePrice}
                      onChange={(e) => setQBasePrice(Number(e.target.value) || 0)}
                      className="w-full h-11 px-3.5 rounded-lg bg-[#07090e] border border-white/[0.1] text-on-surface text-sm font-mono tabular-nums outline-none focus:border-[var(--accent)]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-display text-on-surface-variant block mb-1">
                      Tax / GST (18%)
                    </label>
                    <input
                      type="text"
                      readOnly
                      value={`₹${gstAmount.toLocaleString('en-IN')}`}
                      className="w-full h-11 px-3.5 rounded-lg bg-[#111522] border border-white/[0.06] text-on-surface-variant text-sm font-mono tabular-nums outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-display text-on-surface-variant block mb-1">
                    Payment Milestones
                  </label>
                  <select
                    value={qMilestones}
                    onChange={(e) => setQMilestones(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg bg-[#07090e] border border-white/[0.1] text-on-surface text-sm outline-none focus:border-[var(--accent)]"
                  >
                    <option>50% Advance | 50% on Final Deployment</option>
                    <option>40% Kickoff | 30% Milestone 1 | 30% Delivery</option>
                    <option>100% Upfront Escrow (5% Fast-Track Discount)</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="text-xs font-display text-on-surface-variant block mb-1">
                    Custom Scope / Add-on Modules
                  </label>
                  <input
                    type="text"
                    value={qScopeNotes}
                    onChange={(e) => setQScopeNotes(e.target.value)}
                    placeholder="WhatsApp Cloud API integration, Vector DB, 2 Weeks Priority"
                    className="w-full h-11 px-3.5 rounded-lg bg-[#07090e] border border-white/[0.1] text-on-surface text-sm outline-none focus:border-[var(--accent)]"
                  />
                </div>

                <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <div className="text-xs text-on-surface-variant">
                    Grand Total (Incl. GST):{' '}
                    <strong className="text-primary font-mono text-base tabular-nums">
                      ₹{totalWithGst.toLocaleString('en-IN')}
                    </strong>
                  </div>
                  <button
                    type="submit"
                    className="min-h-[46px] px-6 py-2.5 rounded-xl cta-luminous font-display font-bold text-sm hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">send</span>
                    <span>Generate &amp; Dispatch Quote</span>
                  </button>
                </div>
              </form>
            )}
          </section>
        )}

        {/* Quotations List (when Quotations tab selected) */}
        {activeTab === 'quotations' && (
          <section className="space-y-3">
            <h2 className="font-display font-bold text-xl text-on-surface">
              Issued Quotations ({quotations.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {quotations.map((q) => (
                <div key={q.id} className="p-4 rounded-2xl obsidian-card space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-secondary">#{q.enquiryId}</span>
                    <span className="font-display font-bold text-primary">{q.status}</span>
                  </div>
                  <h3 className="font-display font-bold text-base text-on-surface">{q.title}</h3>
                  <p className="text-xs text-on-surface-variant">Client: {q.clientName}</p>
                  <div className="flex items-center justify-between pt-1 text-sm font-display font-bold text-primary">
                    <span className="font-mono tabular-nums">
                      ₹{q.totalAmount.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs font-normal text-on-surface-variant">
                      {q.milestonesPlan}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Enquiry Management Queue */}
        {showSection('enquiries') && (
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display font-bold text-xl text-on-surface">
                  Enquiry Queue ({enquiries.length})
                </h2>
                <p className="text-xs text-on-surface-variant">
                  Real-time leads awaiting agency review
                </p>
              </div>
              <span className="text-xs font-display font-bold text-error tabular-nums">
                {unreadEnquiriesCount} Action Required
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {enquiries.map((enq) => (
                <article
                  key={enq.id}
                  className="p-4 rounded-2xl obsidian-card flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-mono text-on-surface-variant">#{enq.id}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-display font-bold text-primary uppercase text-[11px]">
                            {enq.status}
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-base text-on-surface mt-1">
                          {enq.clientName} ({enq.companyName})
                        </h3>
                        <p className="text-xs text-on-surface-variant flex items-center gap-1 mt-0.5">
                          <span className="material-symbols-outlined text-[15px] text-primary">
                            hub
                          </span>
                          <span className="truncate">Service: {enq.serviceName}</span>
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-display font-bold text-sm text-primary font-mono tabular-nums">
                          ₹{enq.estimatedAmount.toLocaleString('en-IN')}
                        </span>
                        <span className="block text-[11px] text-on-surface-variant">
                          {enq.timelineLabel}
                        </span>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#111522] border border-white/[0.06] flex items-center justify-between text-xs text-on-surface-variant">
                      <span className="flex items-center gap-1 truncate">
                        <span className="material-symbols-outlined text-[14px] text-primary shrink-0">
                          schedule
                        </span>
                        <span className="truncate">{enq.receivedAgo}</span>
                      </span>
                      <span className="font-semibold text-primary shrink-0 ml-2">
                        {enq.priorityLabel}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-1.5 pt-1">
                    <button
                      type="button"
                      onClick={() => handleOpenQuoteForEnquiry(enq)}
                      className="min-h-[44px] px-2 py-2 rounded-lg cta-luminous font-display font-bold text-[11px] flex flex-col items-center justify-center text-center hover:brightness-110 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px] mb-0.5">
                        receipt_long
                      </span>
                      <span>Create Quote</span>
                    </button>
                    <a
                      href={`${STUDIO_CONTACT.whatsappUrl}?text=${encodeURIComponent(
                        `Hi ${enq.clientName}, NexusFlow AI has received your ${enq.serviceName} enquiry (#${enq.id}).`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-2 py-2 rounded-lg bg-[#161d2f] text-on-surface border border-[var(--accent-ring)] font-display font-bold text-[11px] flex flex-col items-center justify-center text-center hover:bg-[#1e2740]"
                    >
                      <span className="material-symbols-outlined text-[16px] text-primary mb-0.5">
                        chat
                      </span>
                      <span>WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      disabled={enq.status === 'In Pipeline'}
                      onClick={() => {
                        onMoveEnquiryToPipeline(enq.id);
                        onShowToast(
                          'Promoted to Pipeline',
                          `${enq.companyName} added to Active Projects Operations.`
                        );
                      }}
                      className="min-h-[44px] px-2 py-2 rounded-lg bg-[#141928] text-on-surface border border-white/[0.08] font-display font-bold text-[11px] flex flex-col items-center justify-center text-center hover:border-[var(--accent-ring)] disabled:opacity-50 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px] mb-0.5">
                        low_priority
                      </span>
                      <span>{enq.status === 'In Pipeline' ? 'In Pipe' : 'To Pipeline'}</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Active Projects Operations + Internal Quality Check */}
        {showSection('projects') && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display font-bold text-xl text-on-surface">
                    Active Projects Operations
                  </h2>
                  <p className="text-xs text-on-surface-variant">
                    Milestone tracking &amp; asset delivery
                  </p>
                </div>
                <span className="text-xs font-display font-bold text-primary">
                  Phase 2 Ongoing
                </span>
              </div>

              <input
                ref={deliverableInputRef}
                type="file"
                onChange={handleDeliverableUpload}
                className="hidden"
              />

              <div className="space-y-3">
                {opsProjects.map((proj) => (
                  <div key={proj.id} className="p-4 md:p-5 rounded-2xl obsidian-card space-y-3.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-mono text-on-surface-variant">#{proj.id}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-display font-bold text-primary uppercase text-[11px]">
                            {proj.progressPercent >= 100 ? 'Completed' : proj.status}
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-base text-on-surface mt-1">
                          {proj.title}
                        </h3>
                        <p className="text-xs text-on-surface-variant flex items-center gap-1 mt-0.5">
                          <span className="material-symbols-outlined text-[15px] text-primary">
                            groups
                          </span>
                          <span>Lead Developer: {proj.assignedPod}</span>
                        </p>
                      </div>
                      {proj.daysLeftLabel && (
                        <span className="px-2.5 py-1 rounded-lg bg-error-container text-on-error-container text-[11px] font-display font-bold flex items-center gap-1 shrink-0">
                          <span className="material-symbols-outlined text-[13px]">alarm</span>
                          <span>{proj.daysLeftLabel}</span>
                        </span>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-display">
                        <span className="text-on-surface-variant">{proj.focusText}</span>
                        <span className="font-bold text-primary font-mono tabular-nums">
                          {proj.progressPercent}% Completed
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-[#1a2030] overflow-hidden">
                        <div
                          className="h-full bg-[var(--accent)] rounded-full transition-all duration-300"
                          style={{ width: `${proj.progressPercent}%` }}
                        />
                      </div>
                    </div>

                    {proj.deliverableFiles.length > 0 && (
                      <div className="flex flex-wrap gap-2 text-[11px] text-on-surface-variant">
                        {proj.deliverableFiles.map((df) => (
                          <span
                            key={df.name}
                            className="px-2.5 py-1 rounded-md bg-[#121622] border border-white/[0.06] font-mono"
                          >
                            {df.name} ({df.meta})
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          onAdvanceProjectPhase(proj.id);
                          onShowToast(
                            'Phase Advanced',
                            `Project #${proj.id} milestone progress updated.`
                          );
                        }}
                        className="min-h-[44px] px-3 py-2 rounded-xl cta-luminous font-display font-bold text-xs flex items-center justify-center gap-1.5 hover:brightness-110 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px]">
                          fast_forward
                        </span>
                        <span>Advance Phase</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setUploadingProjectId(proj.id);
                          deliverableInputRef.current?.click();
                        }}
                        className="min-h-[44px] px-3 py-2 rounded-xl bg-[#141928] text-on-surface border border-white/[0.08] font-display font-bold text-xs flex items-center justify-center gap-1.5 hover:border-[var(--accent-ring)] cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px]">
                          cloud_upload
                        </span>
                        <span>Upload Deliverables</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Internal Quality Check */}
            <div className="lg:col-span-5 flex flex-col justify-between p-5 rounded-2xl obsidian-card gap-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-base text-on-surface">
                  Internal Quality Check
                </h3>
                <span className="text-xs font-display font-semibold text-primary flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">check_circle</span>
                  AI Render Node
                </span>
              </div>
              <div className="w-full h-44 rounded-xl overflow-hidden relative border border-white/[0.08]">
                <ResilientImage
                  src={STUDIO_CONTACT.adminQualityNodeUrl}
                  alt="NexusFlow Coimbatore workspace dual monitors showing AI pipeline nodes"
                  className="w-full h-full object-cover"
                  fallbackTitle="AI Pipeline Node #7"
                  fallbackIcon="developer_board"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex items-end p-3.5">
                  <span className="text-white font-display text-xs font-medium tracking-wide">
                    AI Pipeline Node #7 — Autonomous Agent Testing
                  </span>
                </div>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                All outbound voice agents, webhook CRM bridges, and 4K commercial renders pass QA
                benchmarks in Coimbatore before client sandbox unlock.
              </p>
            </div>
          </section>
        )}

        {/* Service Management Switchboard */}
        {showSection('services') && (
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display font-bold text-xl text-on-surface">
                  Service Switchboard
                </h2>
                <p className="text-xs text-on-surface-variant">
                  Live catalog control &amp; base pricing matrix
                </p>
              </div>
              <span className="text-xs font-display font-bold text-primary">
                {services.filter((s) => s.active).length} / {services.length} Active
              </span>
            </div>

            <div className="p-4 md:p-5 rounded-2xl obsidian-card divide-y divide-white/[0.08]">
              {services.map((svc) => {
                const isEditing = editingServiceId === svc.id;
                return (
                  <div
                    key={svc.id}
                    className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-sm text-on-surface font-bold truncate">
                          {svc.number}. {svc.title}
                        </span>
                        <span
                          className={`text-[11px] font-display font-semibold ${
                            svc.active ? 'text-primary' : 'text-outline'
                          }`}
                        >
                          {svc.active ? '· Active' : '· Paused'}
                        </span>
                      </div>
                      {isEditing ? (
                        <div className="flex items-center gap-2 mt-1.5">
                          <input
                            type="number"
                            min={500}
                            value={editPriceValue}
                            onChange={(e) => setEditPriceValue(Number(e.target.value) || 0)}
                            className="w-32 px-2.5 py-1 rounded bg-[#07090e] border border-white/[0.12] text-on-surface text-sm font-mono tabular-nums"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              onUpdateServicePrice(svc.id, editPriceValue);
                              setEditingServiceId(null);
                              onShowToast(
                                'Base Pricing Updated',
                                `${svc.shortTitle} updated to ₹${editPriceValue.toLocaleString(
                                  'en-IN'
                                )}+`
                              );
                            }}
                            className="px-2.5 py-1 rounded cta-luminous text-xs font-display font-bold cursor-pointer"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingServiceId(null)}
                            className="px-2 py-1 rounded bg-[#141928] text-on-surface text-xs cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs font-mono text-on-surface-variant tabular-nums">
                          Base: ₹{svc.basePrice.toLocaleString('en-IN')}{' '}
                          {!svc.active ? '(Paused)' : ''}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingServiceId(svc.id);
                          setEditPriceValue(svc.basePrice);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-[#141928] border border-white/[0.08] font-display font-semibold text-xs text-on-surface hover:border-[var(--accent-ring)] cursor-pointer"
                      >
                        Edit
                      </button>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={svc.active}
                          onChange={() => {
                            onToggleServiceActive(svc.id);
                            onShowToast(
                              svc.active ? 'Service Paused' : 'Service Activated',
                              `${svc.title} catalog visibility updated.`
                            );
                          }}
                          aria-label={`Toggle ${svc.title}`}
                          className="sr-only peer"
                        />
                        <div className="w-10 h-5 bg-[#1b2131] border border-white/[0.1] rounded-full peer peer-checked:after:translate-x-5 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[var(--accent)]" />
                      </label>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Reports Summary (when Reports tab clicked) */}
        {activeTab === 'reports' && (
          <section className="p-5 rounded-2xl obsidian-card space-y-4">
            <h2 className="font-display font-bold text-xl text-on-surface">
              Monthly Studio Performance Report
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-[#111522] border border-white/[0.06]">
                <span className="text-on-surface-variant block">Top Revenue Vertical</span>
                <span className="font-display font-bold text-base text-on-surface mt-1 block">
                  Custom CRM Systems (44%)
                </span>
              </div>
              <div className="p-4 rounded-xl bg-[#111522] border border-white/[0.06]">
                <span className="text-on-surface-variant block">Avg Turnaround Speed</span>
                <span className="font-display font-bold text-base text-primary mt-1 block tabular-nums">
                  6.2 Days
                </span>
              </div>
              <div className="p-4 rounded-xl bg-[#111522] border border-white/[0.06]">
                <span className="text-on-surface-variant block">Repeat Client Rate</span>
                <span className="font-display font-bold text-base text-emerald-400 mt-1 block tabular-nums">
                  68.0%
                </span>
              </div>
            </div>
          </section>
        )}

        {/* Emergency Business Operations Helpline */}
        <section className="p-5 rounded-2xl obsidian-card flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">
                support_agent
              </span>
              <h2 className="font-display font-bold text-base text-on-surface">
                Emergency Business Operations
              </h2>
            </div>
            <p className="text-xs text-on-surface-variant">
              Direct escalations, escrow clearance, and server cluster overrides:
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
            <a
              href={STUDIO_CONTACT.phoneHref}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#121623] text-on-surface border border-white/[0.1] hover:border-[var(--accent-ring)] font-display font-bold text-xs flex items-center justify-between gap-3 transition-colors"
            >
              <span className="flex items-center gap-1.5 font-mono tabular-nums">
                <span className="material-symbols-outlined text-[18px] text-primary">call</span>
                {STUDIO_CONTACT.phoneDisplay}
              </span>
              <span className="text-primary text-[10px] uppercase">Direct Line</span>
            </a>
            <a
              href={`mailto:${STUDIO_CONTACT.email}`}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#121623] text-on-surface border border-white/[0.1] hover:border-[var(--accent-ring)] font-display font-bold text-xs flex items-center justify-between gap-3 transition-colors"
            >
              <span className="flex items-center gap-1.5 truncate">
                <span className="material-symbols-outlined text-[18px] text-secondary">mail</span>
                {STUDIO_CONTACT.email}
              </span>
              <span className="text-secondary text-[10px] uppercase shrink-0">Master Inbox</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};
