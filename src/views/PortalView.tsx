import React, { useRef, useState } from 'react';
import {
  AppRoute,
  InvoiceItem,
  ProjectItem,
  QuotationItem,
  VaultFile,
} from '../types';
import { STUDIO_CONTACT } from '../data/seedData';
import { ResilientImage } from '../components/ResilientImage';

interface PortalViewProps {
  projects: ProjectItem[];
  quotations: QuotationItem[];
  invoices: InvoiceItem[];
  vaultFiles: VaultFile[];
  onNavigate: (route: AppRoute) => void;
  onApproveProjectVideo: (projectId: string) => void;
  onSubmitRevision: (projectId: string, note: string) => void;
  onAcceptQuotation: (quotationId: string) => void;
  onAddVaultFile: (file: VaultFile) => void;
  onPayInvoice: (invoiceId: string) => void;
  onShowToast: (title: string, subtitle?: string) => void;
}

const PIPELINE_STAGES = [
  'Enquiry',
  'Review',
  'Scope',
  'Quotation',
  'Approved',
  'In Progress',
  'Review Req.',
  'Revision',
  'QA Polish',
  'Completed',
];

export const PortalView: React.FC<PortalViewProps> = ({
  projects,
  quotations,
  invoices,
  vaultFiles,
  onNavigate,
  onApproveProjectVideo,
  onSubmitRevision,
  onAcceptQuotation,
  onAddVaultFile,
  onPayInvoice,
  onShowToast,
}) => {
  const [expandedMilestonesId, setExpandedMilestonesId] = useState<string | null>(null);
  const [expandedQuoteId, setExpandedQuoteId] = useState<string | null>(null);
  const [revisionModalProjectId, setRevisionModalProjectId] = useState<string | null>(null);
  const [revisionText, setRevisionText] = useState('');
  const [videoPreviewProject, setVideoPreviewProject] = useState<ProjectItem | null>(null);
  const [payingInvoice, setPayingInvoice] = useState<InvoiceItem | null>(null);
  const [previewDocName, setPreviewDocName] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activeProjectsCount = projects.length;
  const pendingQuotesCount = quotations.filter((q) => q.status !== 'Accepted').length;
  const totalMilestones = projects.reduce((acc, p) => acc + p.milestones.length, 0);
  const completedMilestones = projects.reduce(
    (acc, p) => acc + p.milestones.filter((m) => m.status === 'Completed').length,
    0
  );
  const paidAmount = invoices
    .filter((i) => i.status === 'Paid')
    .reduce((acc, i) => acc + i.amount, 0);
  const dueAmount = invoices
    .filter((i) => i.status === 'Due')
    .reduce((acc, i) => acc + i.amount, 0);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeMb = `${Math.max(0.1, file.size / (1024 * 1024)).toFixed(1)} MB`;
    onAddVaultFile({
      id: `vf-${Date.now()}`,
      name: file.name,
      meta: `Uploaded Today · ${sizeMb}`,
      icon: file.name.toLowerCase().endsWith('.pdf') ? 'pdf' : 'file',
    });
    onShowToast('File Encrypted & Added', `${file.name} (${sizeMb}) staged in Reference Vault.`);
    e.target.value = '';
  };

  const handleRevisionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revisionModalProjectId || !revisionText.trim()) return;
    onSubmitRevision(revisionModalProjectId, revisionText.trim());
    onShowToast(
      'Revision Logged',
      'PM Logesh has been notified and will respond within 20 mins.'
    );
    setRevisionModalProjectId(null);
    setRevisionText('');
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-6 flex flex-col gap-6 pb-8">
      {/* Executive Client Welcome Bar */}
      <section className="mt-4 md:mt-8 relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e121e] via-[#090b11] to-[#141828] border border-[var(--accent-ring)] focal-aura-frame text-on-surface p-5 md:p-6 theme-smooth">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-3 text-xs font-display font-semibold text-primary">
              <span>Active Client · Coimbatore</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-on-surface-variant">ID: NF-CL-409</span>
            </div>
            <p className="text-[11px] font-display font-bold text-primary uppercase tracking-wider pt-1">
              Client Portal
            </p>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-on-surface">
              Welcome back, <span className="gradient-accent-text">Rajesh Kannan</span>
            </h1>
            <p className="text-sm text-on-surface-variant">AeroTech Solutions Pvt. Ltd.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('enquire')}
              className="min-h-[44px] flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl cta-luminous font-display font-bold text-sm hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]">add_circle</span>
              <span>New Enquiry</span>
            </button>
            <a
              href={STUDIO_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-[#121623] text-on-surface border border-white/[0.14] hover:border-[var(--accent-ring)] font-display font-semibold text-sm transition-all whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px] text-primary">forum</span>
              <span>Message Agency</span>
            </a>
          </div>
        </div>
      </section>

      {/* High-Density KPI Dashboard Metrics */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="flex flex-col p-4 rounded-xl obsidian-card">
          <div className="flex items-center justify-between text-on-surface-variant">
            <span className="text-xs font-display font-semibold">Active Projects</span>
            <span className="material-symbols-outlined text-secondary text-[20px]">
              dynamic_form
            </span>
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-display text-2xl text-primary font-bold tabular-nums">
              {String(activeProjectsCount).padStart(2, '0')}
            </span>
            <span className="text-xs font-display font-medium text-on-surface-variant">
              In sprint
            </span>
          </div>
          <div className="w-full bg-[#1a2030] rounded-full h-1 mt-2.5 overflow-hidden">
            <div className="bg-[var(--accent)] h-1 rounded-full w-full" />
          </div>
        </div>

        <div className="flex flex-col p-4 rounded-xl obsidian-card">
          <div className="flex items-center justify-between text-on-surface-variant">
            <span className="text-xs font-display font-semibold">Pending Quotes</span>
            <span className="material-symbols-outlined text-primary text-[20px]">
              request_quote
            </span>
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-display text-2xl text-primary font-bold tabular-nums">
              {String(pendingQuotesCount).padStart(2, '0')}
            </span>
            <span
              className={`text-xs font-display font-medium ${
                pendingQuotesCount > 0 ? 'text-error' : 'text-emerald-400'
              }`}
            >
              {pendingQuotesCount > 0 ? 'Review needed' : 'All settled'}
            </span>
          </div>
          <div className="w-full bg-[#1a2030] rounded-full h-1 mt-2.5 overflow-hidden">
            <div
              className="bg-[var(--accent)] h-1 rounded-full transition-all"
              style={{ width: pendingQuotesCount > 0 ? '75%' : '100%' }}
            />
          </div>
        </div>

        <div className="flex flex-col p-4 rounded-xl obsidian-card">
          <div className="flex items-center justify-between text-on-surface-variant">
            <span className="text-xs font-display font-semibold">Milestones Done</span>
            <span className="material-symbols-outlined text-primary text-[20px]">task_alt</span>
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-display text-2xl text-primary font-bold tabular-nums">
              {completedMilestones}
            </span>
            <span className="text-xs text-on-surface-variant tabular-nums">
              / {totalMilestones} Total
            </span>
          </div>
          <div className="w-full bg-[#1a2030] rounded-full h-1 mt-2.5 overflow-hidden">
            <div
              className="bg-[var(--accent)] h-1 rounded-full transition-all"
              style={{
                width: `${
                  totalMilestones > 0 ? Math.round((completedMilestones / totalMilestones) * 100) : 0
                }%`,
              }}
            />
          </div>
        </div>

        <div className="flex flex-col p-4 rounded-xl obsidian-card">
          <div className="flex items-center justify-between text-on-surface-variant">
            <span className="text-xs font-display font-semibold">Settled / Pending</span>
            <span className="material-symbols-outlined text-secondary text-[20px]">
              account_balance_wallet
            </span>
          </div>
          <div className="mt-2 flex flex-col">
            <span className="font-display text-lg text-primary font-bold leading-tight tabular-nums">
              ₹{paidAmount.toLocaleString('en-IN')}
            </span>
            <span className="text-xs font-display text-on-surface-variant tabular-nums">
              {dueAmount > 0 ? `₹${dueAmount.toLocaleString('en-IN')} due soon` : 'Balance ₹0'}
            </span>
          </div>
          <div className="w-full bg-[#1a2030] rounded-full h-1 mt-2 overflow-hidden">
            <div
              className="bg-[var(--accent)] h-1 rounded-full transition-all"
              style={{
                width: `${
                  paidAmount + dueAmount > 0
                    ? Math.round((paidAmount / (paidAmount + dueAmount)) * 100)
                    : 100
                }%`,
              }}
            />
          </div>
        </div>
      </section>

      {/* Live Project Execution Engine */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[22px]">rocket</span>
            <h2 className="font-display font-bold text-xl text-on-surface">
              Live Execution Engine
            </h2>
          </div>
          <span className="text-xs font-display font-bold text-primary">
            {projects.length} Engagements
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {projects.map((proj) => {
            const milestonesOpen = expandedMilestonesId === proj.id;
            return (
              <article
                key={proj.id}
                className="p-4 md:p-5 rounded-2xl obsidian-card flex flex-col justify-between gap-4"
              >
                <div className="space-y-4">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-secondary font-bold uppercase tracking-wider">
                        Project #{proj.id}
                      </span>
                      <span
                        className={`text-xs font-display font-semibold ${
                          proj.status === 'Completed' ? 'text-emerald-400' : 'text-primary'
                        }`}
                      >
                        {proj.videoApproved ? 'Deliverable Approved' : proj.status}
                      </span>
                    </div>
                    <h3 className="font-display text-lg text-on-surface font-bold">{proj.title}</h3>
                    <p className="text-xs text-on-surface-variant">{proj.focusText}</p>
                  </div>

                  {/* 10-Stage Pipeline Stepper (for primary CRM or multi-stage projects) */}
                  {!proj.previewImageUrl && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-display font-semibold text-on-surface">
                          10-Stage Pipeline Trajectory
                        </span>
                        <span className="font-display font-bold text-tertiary tabular-nums">
                          Stage {proj.stageIndex} of 10
                        </span>
                      </div>
                      <div className="overflow-x-auto pb-2 no-scrollbar">
                        <div className="flex items-center min-w-[580px] gap-1">
                          {PIPELINE_STAGES.map((stageLabel, idx) => {
                            const stageNum = idx + 1;
                            const isDone = stageNum < proj.stageIndex;
                            const isCurrent = stageNum === proj.stageIndex;
                            return (
                              <React.Fragment key={stageLabel}>
                                <div className="flex flex-col items-center gap-1 flex-1">
                                  <div
                                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold ${
                                      isDone
                                        ? 'bg-[#161e33] text-primary border border-[var(--accent-ring)]'
                                        : isCurrent
                                        ? 'cta-luminous shadow-md'
                                        : 'bg-[#121622] text-on-surface-variant border border-white/[0.06]'
                                    }`}
                                  >
                                    {isDone ? (
                                      <span className="material-symbols-outlined text-[14px]">
                                        check
                                      </span>
                                    ) : isCurrent ? (
                                      <span className="material-symbols-outlined text-[14px]">
                                        sync
                                      </span>
                                    ) : (
                                      stageNum
                                    )}
                                  </div>
                                  <span
                                    className={`text-[10px] font-display text-center whitespace-nowrap ${
                                      isCurrent
                                        ? 'text-primary font-bold'
                                        : isDone
                                        ? 'text-on-surface font-semibold'
                                        : 'text-on-surface-variant'
                                    }`}
                                  >
                                    {stageLabel}
                                  </span>
                                </div>
                                {idx < PIPELINE_STAGES.length - 1 && (
                                  <div
                                    className={`h-0.5 flex-1 ${
                                      isDone
                                        ? 'bg-[var(--accent)]'
                                        : isCurrent
                                        ? 'bg-[var(--accent)]/60'
                                        : 'bg-white/10'
                                    }`}
                                  />
                                )}
                              </React.Fragment>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Video Preview Card (for AI Commercial Ad) */}
                  {proj.previewImageUrl && (
                    <div className="relative w-full h-48 rounded-xl overflow-hidden border border-white/[0.08] group">
                      <ResilientImage
                        src={proj.previewImageUrl}
                        alt={proj.previewImageAlt || proj.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        fallbackTitle={proj.title}
                        fallbackIcon="movie"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-between p-3.5">
                        <div className="flex justify-between items-center text-[11px] font-display font-semibold text-white">
                          <span>1080x1920 (9:16 Cut)</span>
                          <span className="text-primary font-bold">v2.1 Draft</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => setVideoPreviewProject(proj)}
                            aria-label="Play 4K Deliverable Cut"
                            className="w-10 h-10 rounded-full cta-luminous flex items-center justify-center active:scale-90 transition-transform cursor-pointer"
                          >
                            <span
                              className="material-symbols-outlined text-[24px]"
                              style={{ fontVariationSettings: "'FILL' 1" }}
                            >
                              play_arrow
                            </span>
                          </button>
                          <span className="text-xs font-mono text-white drop-shadow tabular-nums">
                            00:32 / 00:32 (4K ProRes)
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Progress Meter */}
                  <div className="p-3 rounded-xl bg-[#111522] border border-white/[0.06] space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-on-surface font-display font-semibold flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px] text-primary">
                          bolt
                        </span>
                        Milestone Completion
                      </span>
                      <span className="text-primary font-mono font-bold tabular-nums">
                        {proj.progressPercent}%
                      </span>
                    </div>
                    <div className="w-full bg-[#1a2030] rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-[var(--accent)] h-2 rounded-full transition-all duration-300"
                        style={{ width: `${proj.progressPercent}%` }}
                      />
                    </div>
                    <div className="flex justify-between items-center text-[11px] text-on-surface-variant">
                      <span>Assigned Pod: {proj.assignedPod}</span>
                      <span className="flex items-center gap-1 font-semibold text-on-surface">
                        <span className="material-symbols-outlined text-[14px] text-primary">
                          calendar_today
                        </span>
                        {proj.dueDate}
                      </span>
                    </div>
                  </div>

                  {/* Active Deliverables Files */}
                  {proj.deliverableFiles.length > 0 && !proj.previewImageUrl && (
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-display font-bold uppercase tracking-wide text-on-surface-variant">
                        Active Deliverables
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {proj.deliverableFiles.map((file) => (
                          <button
                            key={file.name}
                            type="button"
                            onClick={() => setPreviewDocName(file.name)}
                            className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-container hover:bg-surface-container-high transition-colors text-left cursor-pointer min-w-0"
                          >
                            <span
                              className={`material-symbols-outlined text-[20px] shrink-0 ${
                                file.type === 'pdf' ? 'text-error' : 'text-secondary'
                              }`}
                            >
                              {file.type === 'pdf' ? 'picture_as_pdf' : 'description'}
                            </span>
                            <div className="min-w-0">
                              <p className="font-display font-semibold text-xs text-on-surface truncate">
                                {file.name}
                              </p>
                              <p className="text-[11px] text-on-surface-variant truncate">
                                {file.meta}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Revision Notes Log */}
                  {proj.revisionNotes && proj.revisionNotes.length > 0 && (
                    <div className="p-2.5 rounded-lg bg-[#151a28] border border-[var(--accent-ring)] text-xs text-on-surface space-y-1">
                      <span className="font-display font-bold text-primary block">
                        Latest Revision Note:
                      </span>
                      <p>{proj.revisionNotes[proj.revisionNotes.length - 1]}</p>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="space-y-2.5">
                  {proj.previewImageUrl ? (
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (!proj.videoApproved) {
                            onApproveProjectVideo(proj.id);
                            onShowToast(
                              'Deliverable Approved',
                              'Final 4K ProRes files unlocked for campaign launch.'
                            );
                          }
                        }}
                        className={`min-h-[44px] py-2.5 px-3 rounded-xl font-display font-bold text-xs text-center transition-all cursor-pointer ${
                          proj.videoApproved
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                            : 'cta-luminous hover:brightness-110'
                        }`}
                      >
                        {proj.videoApproved ? 'Approved ✓' : 'Approve Deliverable'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setRevisionModalProjectId(proj.id)}
                        className="min-h-[44px] py-2.5 px-3 rounded-xl bg-[#141928] text-on-surface border border-white/[0.08] hover:border-[var(--accent-ring)] font-display font-semibold text-xs text-center transition-all cursor-pointer"
                      >
                        Request Tweaks
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => setRevisionModalProjectId(proj.id)}
                        className="min-h-[44px] py-2 px-2 rounded-xl bg-[#141928] text-on-surface border border-white/[0.08] hover:border-[var(--accent-ring)] font-display font-semibold text-xs transition-all cursor-pointer"
                      >
                        Request Revision
                      </button>
                      <a
                        href={`${STUDIO_CONTACT.whatsappUrl}?text=${encodeURIComponent(
                          `Hi Logesh, inquiring about ${proj.title} (#${proj.id}).`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] py-2 px-2 rounded-xl bg-[#121623] text-on-surface border border-white/[0.08] hover:border-[var(--accent-ring)] flex items-center justify-center gap-1 font-display font-semibold text-xs transition-all"
                      >
                        <span className="material-symbols-outlined text-[16px] text-primary">
                          chat
                        </span>
                        <span>WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedMilestonesId(milestonesOpen ? null : proj.id)
                        }
                        className="min-h-[44px] py-2 px-2 rounded-xl bg-[#161e33] text-primary border border-[var(--accent-ring)] font-display font-semibold text-xs hover:bg-[#1c2640] transition-all cursor-pointer"
                      >
                        Milestones
                      </button>
                    </div>
                  )}

                  {/* Expandable Milestones Tray */}
                  {milestonesOpen && (
                    <div className="p-3.5 rounded-xl bg-[#111522] border border-white/[0.08] text-on-surface space-y-2 text-xs">
                      <p className="font-display font-bold text-primary uppercase">
                        Sprint Milestones Breakdown
                      </p>
                      <ul className="space-y-1.5">
                        {proj.milestones.map((m) => (
                          <li
                            key={m.code}
                            className={`flex items-center gap-2 ${
                              m.status === 'Active'
                                ? 'text-primary font-semibold'
                                : m.status === 'Completed'
                                ? 'text-on-surface-variant'
                                : 'text-outline'
                            }`}
                          >
                            <span
                              className={`material-symbols-outlined text-[16px] ${
                                m.status === 'Active'
                                  ? 'text-primary'
                                  : m.status === 'Completed'
                                  ? 'text-emerald-400'
                                  : ''
                              }`}
                            >
                              {m.status === 'Completed'
                                ? 'check_circle'
                                : m.status === 'Active'
                                ? 'sync'
                                : 'radio_button_unchecked'}
                            </span>
                            <span>
                              {m.code}: {m.title} ({m.status})
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Quotations, Vault, Billing & PM Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Quotations & Proposals + Billing */}
        <div className="lg:col-span-7 space-y-6">
          {/* Quotations */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[22px]">
                  price_change
                </span>
                <h2 className="font-display font-bold text-xl text-on-surface">
                  Quotations &amp; Proposals
                </h2>
              </div>
              <span className="text-xs font-display font-semibold text-on-surface-variant">
                {pendingQuotesCount} Pending action
              </span>
            </div>

            <div className="space-y-3">
              {quotations.map((quote) => {
                const breakdownOpen = expandedQuoteId === quote.id;
                const isAccepted = quote.status === 'Accepted';
                return (
                  <div
                    key={quote.id}
                    className="p-4 md:p-5 rounded-2xl obsidian-card space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="font-mono text-xs text-secondary font-bold uppercase tracking-wider">
                          Enquiry #{quote.enquiryId}
                        </span>
                        <h3 className="font-display text-base text-on-surface font-bold mt-0.5">
                          {quote.title}
                        </h3>
                        <p className="text-xs text-on-surface-variant mt-0.5">
                          {quote.description}
                        </p>
                      </div>
                      <span
                        className={`text-xs font-display font-bold shrink-0 ${
                          isAccepted ? 'text-emerald-400' : 'text-primary'
                        }`}
                      >
                        {quote.status}
                      </span>
                    </div>

                    <div className="flex items-baseline justify-between p-3 rounded-xl bg-[#111522] border border-white/[0.06]">
                      <span className="text-xs text-on-surface-variant">Fixed Turnkey Scope:</span>
                      <div className="text-right">
                        <span className="font-display text-xl text-primary font-bold tabular-nums">
                          ₹{quote.totalAmount.toLocaleString('en-IN')}
                        </span>
                        <span className="block text-[11px] font-display text-on-surface-variant">
                          {quote.turnaround}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setExpandedQuoteId(breakdownOpen ? null : quote.id)}
                        className="min-h-[44px] py-2 px-3 rounded-xl bg-[#141928] text-on-surface border border-white/[0.08] font-display font-semibold text-xs hover:border-[var(--accent-ring)] transition-colors cursor-pointer"
                      >
                        {breakdownOpen ? 'Hide Breakdown' : 'View Breakdown'}
                      </button>
                      <button
                        type="button"
                        disabled={isAccepted}
                        onClick={() => {
                          onAcceptQuotation(quote.id);
                          onShowToast(
                            `Quote #${quote.enquiryId} Accepted`,
                            'Formal contract & milestone invoice dispatched.'
                          );
                        }}
                        className={`min-h-[44px] py-2 px-3 rounded-xl font-display font-bold text-xs transition-all cursor-pointer ${
                          isAccepted
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 cursor-default'
                            : 'cta-luminous hover:brightness-110'
                        }`}
                      >
                        {isAccepted ? 'Accepted ✓' : 'Accept Quote'}
                      </button>
                    </div>

                    {breakdownOpen && (
                      <div className="p-3.5 rounded-xl bg-[#111522] border border-white/[0.06] text-on-surface space-y-1.5 text-xs">
                        {quote.breakdown.map((row) => (
                          <div key={row.label} className="flex justify-between py-0.5">
                            <span>{row.label}</span>
                            <span className="font-mono font-semibold text-primary tabular-nums">
                              ₹{row.amount.toLocaleString('en-IN')}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Billing & Invoices */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[22px]">
                  receipt_long
                </span>
                <h2 className="font-display font-bold text-xl text-on-surface">
                  Billing &amp; Invoices
                </h2>
              </div>
              <span className="text-xs font-display font-bold text-secondary">GST Ledger</span>
            </div>

            <div className="space-y-2.5">
              {invoices.map((inv) => (
                <div
                  key={inv.id}
                  className="p-4 rounded-xl obsidian-card flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border ${
                        inv.status === 'Paid'
                          ? 'bg-emerald-500/15 text-emerald-400 border-emerald-400/30'
                          : 'bg-[#161e33] text-primary border-[var(--accent-ring)]'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        {inv.status === 'Paid' ? 'check_circle' : 'pending'}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-sm text-on-surface">
                          {inv.title}
                        </span>
                        <span
                          className={`text-[11px] font-display font-bold uppercase ${
                            inv.status === 'Paid' ? 'text-emerald-400' : 'text-primary'
                          }`}
                        >
                          · {inv.status}
                        </span>
                      </div>
                      <p className="text-xs text-on-surface-variant truncate">{inv.subtitle}</p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="font-display font-bold text-base text-primary block tabular-nums">
                      ₹{inv.amount.toLocaleString('en-IN')}
                    </span>
                    {inv.status === 'Paid' ? (
                      <p className="text-[11px] text-secondary">{inv.receiptCode}</p>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPayingInvoice(inv)}
                        className="mt-1 px-3 py-1 rounded-lg cta-luminous font-display font-bold text-xs cursor-pointer"
                      >
                        Pay Now
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right: Reference Vault & Direct PM */}
        <div className="lg:col-span-5 space-y-6">
          {/* Reference Vault */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[22px]">
                  folder_special
                </span>
                <h2 className="font-display font-bold text-xl text-on-surface">Reference Vault</h2>
              </div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-xs font-display font-bold text-primary flex items-center gap-1 hover:underline cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">cloud_upload</span>
                <span>Upload File</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>

            <div className="rounded-2xl obsidian-card p-4 space-y-2.5">
              {vaultFiles.map((vf) => (
                <div
                  key={vf.id}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-[#111522] border border-white/[0.06]"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-[#171c2b] flex items-center justify-center shrink-0">
                      <span
                        className={`material-symbols-outlined text-[20px] ${
                          vf.icon === 'pdf' ? 'text-error' : 'text-secondary'
                        }`}
                      >
                        {vf.icon === 'pdf'
                          ? 'picture_as_pdf'
                          : vf.icon === 'lock'
                          ? 'lock'
                          : 'description'}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="font-display font-semibold text-xs text-on-surface truncate">
                        {vf.name}
                      </p>
                      <p className="text-[11px] text-on-surface-variant truncate">{vf.meta}</p>
                    </div>
                  </div>
                  {vf.restricted ? (
                    <span className="text-[10px] font-display font-semibold text-on-surface-variant shrink-0">
                      Restricted
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPreviewDocName(vf.name)}
                      aria-label={`Preview ${vf.name}`}
                      className="p-1.5 text-on-surface-variant hover:text-primary cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[20px]">download</span>
                    </button>
                  )}
                </div>
              ))}

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full min-h-[44px] py-2.5 rounded-xl bg-[#141928] border border-white/[0.08] flex items-center justify-center gap-2 text-on-surface-variant hover:text-on-surface hover:border-[var(--accent-ring)] transition-colors font-display font-semibold text-xs cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">add</span>
                <span>Upload New Asset / Dataset</span>
              </button>
            </div>
          </section>

          {/* Direct PM Support Card */}
          <section className="p-5 rounded-2xl obsidian-card space-y-4">
            <div className="flex items-center gap-3">
              <ResilientImage
                src={STUDIO_CONTACT.pmPortraitUrl}
                alt="Logesh Jana, Direct Project Manager at NexusFlow AI"
                className="w-12 h-12 rounded-full object-cover shrink-0 border border-[var(--accent-ring)]"
                fallbackTitle="LJ"
                fallbackIcon="person"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="font-display font-bold text-base text-on-surface truncate">
                    Logesh Jana
                  </h3>
                  <span className="material-symbols-outlined text-[16px] text-primary">
                    verified
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant">
                  Direct Project Manager · NexusFlow AI
                </p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#111522] border border-white/[0.06] text-xs text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] text-secondary shrink-0">
                schedule
              </span>
              <span>
                Response guarantee: <strong>Within 15 minutes</strong> (9 AM – 9 PM IST)
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={STUDIO_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] py-2.5 px-3 rounded-xl cta-luminous flex items-center justify-center gap-1.5 font-display font-bold text-xs"
              >
                <span className="material-symbols-outlined text-[18px]">forum</span>
                <span>WhatsApp PM</span>
              </a>
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="min-h-[44px] py-2.5 px-3 rounded-xl bg-[#141928] text-on-surface border border-white/[0.1] hover:border-[var(--accent-ring)] flex items-center justify-center gap-1.5 font-display font-semibold text-xs transition-colors"
              >
                <span className="material-symbols-outlined text-[18px] text-primary">mail</span>
                <span>Email PM</span>
              </a>
            </div>
          </section>
        </div>
      </div>

      {/* Revision / Tweaks Drawer Modal */}
      {revisionModalProjectId && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="rev-modal-title"
        >
          <form
            onSubmit={handleRevisionSubmit}
            className="bg-[#0e121c] border border-[var(--accent-ring)] rounded-2xl max-w-md w-full p-5 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 id="rev-modal-title" className="font-display font-bold text-lg text-on-surface">
                Request Revision / Tweaks
              </h3>
              <button
                type="button"
                onClick={() => setRevisionModalProjectId(null)}
                className="p-1 rounded-full hover:bg-white/10 text-on-surface-variant cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div>
              <label
                htmlFor="rev-notes"
                className="block text-xs font-display font-semibold text-on-surface-variant mb-1"
              >
                Specific instructions for PM Logesh
              </label>
              <textarea
                id="rev-notes"
                required
                rows={4}
                value={revisionText}
                onChange={(e) => setRevisionText(e.target.value)}
                placeholder="e.g. Adjust headline contrast at 00:08 and add Tamil subtitle track..."
                className="w-full rounded-xl bg-[#121622] border border-white/[0.1] p-3 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setRevisionModalProjectId(null)}
                className="flex-1 py-2.5 rounded-xl bg-[#161c2c] text-on-surface font-display font-semibold text-xs cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl cta-luminous font-display font-bold text-xs cursor-pointer"
              >
                Submit Revision Note
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Video Cut Preview Modal */}
      {videoPreviewProject && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
        >
          <div className="bg-[#0e121c] border border-[var(--accent-ring)] rounded-2xl max-w-md w-full overflow-hidden shadow-2xl">
            <div className="relative h-64">
              <ResilientImage
                src={videoPreviewProject.previewImageUrl || ''}
                alt={videoPreviewProject.title}
                className="w-full h-full object-cover"
                fallbackTitle={videoPreviewProject.title}
              />
              <button
                type="button"
                onClick={() => setVideoPreviewProject(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/75 text-white border border-white/20 flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div className="p-5 space-y-3">
              <h3 id="video-modal-title" className="font-display font-bold text-lg text-on-surface">
                {videoPreviewProject.title}
              </h3>
              <p className="text-xs text-on-surface-variant">
                4K ProRes master cut with generative voiceover and Meta Reels safe-zone captions.
              </p>
              <button
                type="button"
                onClick={() => {
                  onApproveProjectVideo(videoPreviewProject.id);
                  setVideoPreviewProject(null);
                  onShowToast('Deliverable Approved', 'Master 4K reel approved for distribution.');
                }}
                className="w-full py-2.5 rounded-xl cta-luminous font-display font-bold text-sm cursor-pointer"
              >
                Approve This Cut
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Invoice Payment Confirmation Modal */}
      {payingInvoice && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pay-modal-title"
        >
          <div className="bg-[#0e121c] border border-[var(--accent-ring)] rounded-2xl max-w-sm w-full p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 id="pay-modal-title" className="font-display font-bold text-lg text-on-surface">
                Settle Invoice {payingInvoice.title}
              </h3>
              <button
                type="button"
                onClick={() => setPayingInvoice(null)}
                className="p-1 rounded-full hover:bg-white/10 text-on-surface-variant cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div className="p-4 rounded-xl bg-[#131826] border border-white/[0.08] space-y-1 text-center">
              <span className="text-xs text-on-surface-variant block">Total Payable</span>
              <span className="font-display font-extrabold text-2xl text-primary tabular-nums">
                ₹{payingInvoice.amount.toLocaleString('en-IN')}
              </span>
              <span className="text-[11px] text-on-surface-variant block">
                {payingInvoice.subtitle}
              </span>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPayingInvoice(null)}
                className="flex-1 py-2.5 rounded-xl bg-[#161c2c] text-on-surface font-display font-semibold text-xs cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onPayInvoice(payingInvoice.id);
                  onShowToast(
                    'Payment Confirmed',
                    `Invoice ${payingInvoice.title} marked Paid & GST receipt issued.`
                  );
                  setPayingInvoice(null);
                }}
                className="flex-1 py-2.5 rounded-xl cta-luminous font-display font-bold text-xs cursor-pointer"
              >
                Confirm Payment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Document Preview Modal */}
      {previewDocName && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-[#0e121c] border border-[var(--accent-ring)] rounded-2xl max-w-md w-full p-5 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-base text-on-surface truncate">
                {previewDocName}
              </h3>
              <button
                type="button"
                onClick={() => setPreviewDocName(null)}
                className="p-1 rounded-full hover:bg-white/10 text-on-surface-variant cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Verified deliverable document signed by NexusFlow AI Studio Engineering Unit
              (Coimbatore). Ready for offline archive or review.
            </p>
            <button
              type="button"
              onClick={() => {
                onShowToast('Download Ready', `${previewDocName} prepared for local export.`);
                setPreviewDocName(null);
              }}
              className="w-full py-2.5 rounded-xl cta-luminous font-display font-bold text-xs cursor-pointer"
            >
              Confirm Export
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
