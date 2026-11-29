import React, { useMemo, useState } from 'react';
import { STUDIO_CONTACT } from '../data/seedData';

type DispatchChannel = 'whatsapp' | 'email' | 'both';
type RecipientMode = 'studio' | 'custom';

interface WishPreset {
  id: string;
  label: string;
  subject: string;
  body: string;
}

const WISH_PRESETS: WishPreset[] = [
  {
    id: 'enquiry',
    label: 'Project Enquiry',
    subject: 'New Project Enquiry — NexusFlow AI',
    body: 'Hi, I would like to discuss a new project scope, timeline, and investment estimate tailored to my business goals.',
  },
  {
    id: 'quote',
    label: 'Custom Quote',
    subject: 'Requesting Custom Quotation',
    body: 'Hello, please share an itemized quotation and milestone plan for our upcoming digital & AI build.',
  },
  {
    id: 'crm-demo',
    label: 'CRM Demo',
    subject: 'Live Custom CRM Sandbox Demo Request',
    body: 'Hi Team, I would love a live walkthrough of the Custom CRM pipeline and WhatsApp automation workflow.',
  },
  {
    id: 'ai-reel',
    label: 'AI Commercial Ad',
    subject: 'AI Commercial Video Production Brief',
    body: 'Hello, we need a high-converting AI commercial video reel for our upcoming product campaign.',
  },
  {
    id: 'support',
    label: 'Quick Update / Support',
    subject: 'Direct Follow-Up & Priority Support',
    body: 'Hi, reaching out with a quick update regarding our ongoing deliverable and next review slot.',
  },
];

interface DirectMessageDockProps {
  onShowToast: (title: string, subtitle?: string) => void;
}

function sanitizeWhatsappNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  return digits || '918122599306';
}

export const DirectMessageDock: React.FC<DirectMessageDockProps> = ({ onShowToast }) => {
  const [channel, setChannel] = useState<DispatchChannel>('both');
  const [recipientMode, setRecipientMode] = useState<RecipientMode>('studio');
  const [customWhatsapp, setCustomWhatsapp] = useState('+91 81225 99306');
  const [customEmail, setCustomEmail] = useState(STUDIO_CONTACT.email);

  const [clientName, setClientName] = useState('');
  const [clientContact, setClientContact] = useState('');
  const [subject, setSubject] = useState(WISH_PRESETS[0].subject);
  const [message, setMessage] = useState('');
  const [activePresetId, setActivePresetId] = useState<string>('');
  const [errorHint, setErrorHint] = useState('');
  const [copied, setCopied] = useState(false);

  const targetWhatsappDigits =
    recipientMode === 'studio'
      ? '918122599306'
      : sanitizeWhatsappNumber(customWhatsapp);

  const targetWhatsappDisplay =
    recipientMode === 'studio'
      ? STUDIO_CONTACT.phoneDisplay
      : customWhatsapp.trim() || STUDIO_CONTACT.phoneDisplay;

  const targetEmail =
    recipientMode === 'studio'
      ? STUDIO_CONTACT.email
      : customEmail.trim() || STUDIO_CONTACT.email;

  const formattedMessage = useMemo(() => {
    const lines: string[] = [];
    if (subject.trim()) {
      lines.push(`*${subject.trim()}*`);
    }
    if (clientName.trim()) {
      lines.push(`From: ${clientName.trim()}`);
    }
    if (clientContact.trim()) {
      lines.push(`Reply Contact: ${clientContact.trim()}`);
    }
    if (lines.length > 0 && message.trim()) {
      lines.push('');
    }
    if (message.trim()) {
      lines.push(message.trim());
    }
    return lines.join('\n');
  }, [subject, clientName, clientContact, message]);

  const plainEmailBody = useMemo(() => {
    const lines: string[] = [];
    if (clientName.trim()) {
      lines.push(`Name: ${clientName.trim()}`);
    }
    if (clientContact.trim()) {
      lines.push(`Contact: ${clientContact.trim()}`);
    }
    if (lines.length > 0) {
      lines.push('');
    }
    lines.push(message.trim() || 'Hello NexusFlow AI Team,');
    lines.push('');
    lines.push(`Sent directly via NexusFlow Web Dispatch (${STUDIO_CONTACT.location})`);
    return lines.join('\n');
  }, [clientName, clientContact, message]);

  const whatsappHref = `https://wa.me/${targetWhatsappDigits}?text=${encodeURIComponent(
    formattedMessage || 'Hello NexusFlow AI Team, I would like to connect regarding a project.'
  )}`;

  const mailtoHref = `mailto:${encodeURIComponent(targetEmail)}?subject=${encodeURIComponent(
    subject.trim() || 'Direct Message — NexusFlow AI'
  )}&body=${encodeURIComponent(plainEmailBody)}`;

  const handleApplyPreset = (preset: WishPreset) => {
    setActivePresetId(preset.id);
    setSubject(preset.subject);
    setMessage(preset.body);
    setErrorHint('');
  };

  const handleBeforeSend = (e: React.MouseEvent<HTMLAnchorElement>, via: 'WhatsApp' | 'Email') => {
    if (!message.trim()) {
      e.preventDefault();
      setErrorHint('Please write your message (or tap any quick template above) before sending.');
      return;
    }
    if (recipientMode === 'custom' && via === 'Email' && !customEmail.trim().includes('@')) {
      e.preventDefault();
      setErrorHint('Please enter a valid recipient email address.');
      return;
    }
    if (
      recipientMode === 'custom' &&
      via === 'WhatsApp' &&
      customWhatsapp.replace(/\D/g, '').length < 8
    ) {
      e.preventDefault();
      setErrorHint('Please enter a valid recipient WhatsApp number with country code.');
      return;
    }

    setErrorHint('');
    onShowToast(
      `Opening ${via} Dispatch`,
      via === 'WhatsApp'
        ? `Ready to send to ${targetWhatsappDisplay}`
        : `Composing mail to ${targetEmail}`
    );
  };

  const handleCopyMessage = async () => {
    if (!message.trim()) {
      setErrorHint('Write a message first so there is text to copy.');
      return;
    }
    try {
      await navigator.clipboard.writeText(plainEmailBody);
      setCopied(true);
      setErrorHint('');
      onShowToast('Message Copied', 'Ready to paste anywhere you wish.');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      onShowToast('Clipboard Unavailable', 'Please select and copy from the message box directly.');
    }
  };

  const handleClear = () => {
    setActivePresetId('');
    setSubject('');
    setMessage('');
    setErrorHint('');
  };

  return (
    <section
      id="direct-message-dock"
      aria-label="Direct Client Message Dispatch"
      className="max-w-7xl mx-auto px-4 md:px-6 pt-4 pb-6"
    >
      <div className="rounded-3xl obsidian-card focal-aura-frame p-5 md:p-8 theme-smooth">
        {/* Top Heading Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
          <div className="flex flex-col gap-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-wider text-primary">
              <span className="material-symbols-outlined text-[18px]">send</span>
              <span>Direct Client Dispatch</span>
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-on-surface tracking-tight">
              Send a Direct Message to{' '}
              <span className="gradient-accent-text">WhatsApp or Mail</span>
            </h2>
            <p className="text-sm text-on-surface-variant max-w-2xl">
              Write your exact message below and dispatch it straight from the website to WhatsApp,
              Email, or both — customized for the studio or any client recipient as you wish.
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-1.5 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#07090e] border border-white/[0.08] text-xs font-medium text-on-surface">
              <span className="material-symbols-outlined text-primary text-[16px]">
                location_on
              </span>
              <span>{STUDIO_CONTACT.location}</span>
            </span>
            <span className="text-[11px] font-mono text-on-surface-variant">
              Instant handoff · Zero friction
            </span>
          </div>
        </div>

        {/* Main Form + Live Preview Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6">
          {/* Left Composer (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {/* Channel & Recipient Switches */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-display font-semibold text-on-surface-variant">
                  1. Choose Delivery Channel
                </span>
                <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#07090e] border border-white/[0.08]">
                  {(
                    [
                      { id: 'whatsapp', label: 'WhatsApp', icon: 'forum' },
                      { id: 'email', label: 'Mail', icon: 'mail' },
                      { id: 'both', label: 'Both', icon: 'hub' },
                    ] as const
                  ).map((item) => {
                    const active = channel === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setChannel(item.id)}
                        aria-pressed={active}
                        className={`min-h-[38px] px-2.5 rounded-lg text-xs font-display font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                          active
                            ? 'cta-luminous'
                            : 'text-on-surface-variant hover:text-on-surface hover:bg-white/[0.04]'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[16px]">{item.icon}</span>
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-display font-semibold text-on-surface-variant">
                  2. Send To (As Your Wish)
                </span>
                <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#07090e] border border-white/[0.08]">
                  <button
                    type="button"
                    onClick={() => setRecipientMode('studio')}
                    aria-pressed={recipientMode === 'studio'}
                    className={`min-h-[38px] px-2.5 rounded-lg text-xs font-display font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      recipientMode === 'studio'
                        ? 'bg-[#141a2b] text-primary border border-[var(--accent-ring)]'
                        : 'text-on-surface-variant hover:text-on-surface border border-transparent'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[15px]">apartment</span>
                    <span>NexusFlow HQ</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRecipientMode('custom')}
                    aria-pressed={recipientMode === 'custom'}
                    className={`min-h-[38px] px-2.5 rounded-lg text-xs font-display font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      recipientMode === 'custom'
                        ? 'bg-[#141a2b] text-primary border border-[var(--accent-ring)]'
                        : 'text-on-surface-variant hover:text-on-surface border border-transparent'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[15px]">person_edit</span>
                    <span>Custom Client</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Custom Recipient Inputs when Custom mode is enabled */}
            {recipientMode === 'custom' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-xl bg-[#07090e] border border-[var(--accent-ring)]">
                <label className="flex flex-col gap-1">
                  <span className="text-[11px] font-display font-semibold text-on-surface-variant">
                    Recipient WhatsApp (with country code)
                  </span>
                  <input
                    type="tel"
                    value={customWhatsapp}
                    onChange={(e) => setCustomWhatsapp(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="min-h-[40px] px-3 rounded-lg bg-[#0c101a] border border-white/[0.1] text-sm font-mono text-on-surface focus:outline-none focus:border-[var(--accent)]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[11px] font-display font-semibold text-on-surface-variant">
                    Recipient Email Address
                  </span>
                  <input
                    type="email"
                    value={customEmail}
                    onChange={(e) => setCustomEmail(e.target.value)}
                    placeholder="client@company.com"
                    className="min-h-[40px] px-3 rounded-lg bg-[#0c101a] border border-white/[0.1] text-sm text-on-surface focus:outline-none focus:border-[var(--accent)]"
                  />
                </label>
              </div>
            )}

            {/* Quick Wish Starter Chips */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-display font-semibold text-on-surface-variant">
                  Quick Message Starters (Optional)
                </span>
                {(message || subject) && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="text-[11px] font-display font-semibold text-on-surface-variant hover:text-primary cursor-pointer"
                  >
                    Clear Text
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {WISH_PRESETS.map((preset) => {
                  const selected = activePresetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleApplyPreset(preset)}
                      className={`px-3 py-1.5 rounded-full text-xs font-display font-semibold border transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#141a2b] text-primary border-[var(--accent)]'
                          : 'bg-[#07090e] text-on-surface-variant border-white/[0.08] hover:text-on-surface hover:border-white/[0.2]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Client Identity + Subject */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="text-xs font-display font-semibold text-on-surface-variant">
                  Your Name
                </span>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Karthik Raja"
                  className="min-h-[42px] px-3.5 rounded-xl bg-[#07090e] border border-white/[0.1] text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-[var(--accent)]"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-xs font-display font-semibold text-on-surface-variant">
                  Your Phone / Email for Reply
                </span>
                <input
                  type="text"
                  value={clientContact}
                  onChange={(e) => setClientContact(e.target.value)}
                  placeholder="e.g. +91 98422 ... or email"
                  className="min-h-[42px] px-3.5 rounded-xl bg-[#07090e] border border-white/[0.1] text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-[var(--accent)]"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1">
              <span className="text-xs font-display font-semibold text-on-surface-variant">
                Subject / Topic
              </span>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Write any subject you wish..."
                className="min-h-[42px] px-3.5 rounded-xl bg-[#07090e] border border-white/[0.1] text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-[var(--accent)]"
              />
            </label>

            <label className="flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-display font-semibold text-on-surface-variant">
                  Your Custom Message *
                </span>
                <span className="text-[11px] font-mono text-on-surface-variant tabular-nums">
                  {message.length} chars
                </span>
              </div>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errorHint) setErrorHint('');
                }}
                placeholder="Type anything you wish to send directly to WhatsApp or Email — requirements, budget ideas, feedback, or urgent questions..."
                className="p-3.5 rounded-xl bg-[#07090e] border border-white/[0.1] text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-[var(--accent)] resize-y leading-relaxed"
              />
            </label>

            {errorHint && (
              <div
                role="alert"
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-rose-500/15 border border-rose-400/30 text-xs text-rose-200 font-medium"
              >
                <span className="material-symbols-outlined text-[16px] text-rose-300">
                  error_outline
                </span>
                <span>{errorHint}</span>
              </div>
            )}
          </div>

          {/* Right Preview & Direct Send Actions (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4 p-4 md:p-5 rounded-2xl bg-[#07090e] border border-white/[0.08]">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-display font-bold uppercase tracking-wider text-primary">
                  Outgoing Message Preview
                </span>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#111624] border border-white/[0.08] text-[11px] font-display font-semibold text-on-surface hover:border-[var(--accent-ring)] cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[14px] text-primary">
                    {copied ? 'check' : 'content_copy'}
                  </span>
                  <span>{copied ? 'Copied' : 'Copy Text'}</span>
                </button>
              </div>

              <div className="p-3.5 rounded-xl bg-[#0c101a] border border-white/[0.07] text-xs space-y-2">
                <div className="flex flex-col gap-1 pb-2 border-b border-white/[0.06] text-[11px] text-on-surface-variant">
                  {(channel === 'whatsapp' || channel === 'both') && (
                    <div className="flex items-center justify-between gap-2">
                      <span>WhatsApp Target:</span>
                      <span className="font-mono font-semibold text-on-surface">
                        {targetWhatsappDisplay}
                      </span>
                    </div>
                  )}
                  {(channel === 'email' || channel === 'both') && (
                    <div className="flex items-center justify-between gap-2">
                      <span>Email Target:</span>
                      <span className="font-mono font-semibold text-on-surface truncate max-w-[210px]">
                        {targetEmail}
                      </span>
                    </div>
                  )}
                </div>

                <pre className="whitespace-pre-wrap font-sans text-xs text-on-surface leading-relaxed min-h-[112px]">
                  {message.trim()
                    ? plainEmailBody
                    : 'Your live formatted message will appear here as you type. Choose WhatsApp, Mail, or Both to send immediately.'}
                </pre>
              </div>
            </div>

            {/* Direct Send Buttons */}
            <div className="flex flex-col gap-2.5 pt-2">
              {(channel === 'whatsapp' || channel === 'both') && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => handleBeforeSend(e, 'WhatsApp')}
                  className={`min-h-[48px] px-5 rounded-xl font-display font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                    channel === 'whatsapp' || channel === 'both'
                      ? 'cta-luminous hover:brightness-110'
                      : ''
                  }`}
                >
                  <span className="material-symbols-outlined text-[20px]">forum</span>
                  <span>Send Direct to WhatsApp</span>
                </a>
              )}

              {(channel === 'email' || channel === 'both') && (
                <a
                  href={mailtoHref}
                  onClick={(e) => handleBeforeSend(e, 'Email')}
                  className={`min-h-[48px] px-5 rounded-xl font-display font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                    channel === 'email'
                      ? 'cta-luminous hover:brightness-110'
                      : 'bg-[#121726] border border-[var(--accent-ring)] text-on-surface hover:bg-[#171e32]'
                  }`}
                >
                  <span className="material-symbols-outlined text-[20px] text-primary">mail</span>
                  <span>Send Direct to Mail</span>
                </a>
              )}

              <p className="text-[11px] text-on-surface-variant text-center leading-relaxed pt-1">
                Opens your WhatsApp chat or Mail composer pre-filled with your exact message—nothing
                is sent without your final tap.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
