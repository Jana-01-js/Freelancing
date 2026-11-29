import React, { useMemo, useState } from 'react';
import { ServiceCategory, ServiceId, ServiceItem } from '../types';
import { STUDIO_CONTACT } from '../data/seedData';
import { ResilientImage } from '../components/ResilientImage';

interface ServicesViewProps {
  services: ServiceItem[];
  onOpenServiceDetail: (serviceId: ServiceId) => void;
  onStartEnquiryWithService: (serviceId: ServiceId) => void;
}

type CategoryFilter = 'all' | ServiceCategory;

export const ServicesView: React.FC<ServicesViewProps> = ({
  services,
  onOpenServiceDetail,
  onStartEnquiryWithService,
}) => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return services.filter((svc) => {
      if (!svc.active) return false;
      const catMatch = activeCategory === 'all' || svc.category === activeCategory;
      const searchMatch =
        !q ||
        svc.title.toLowerCase().includes(q) ||
        svc.subtitle.toLowerCase().includes(q) ||
        svc.description.toLowerCase().includes(q) ||
        svc.deliverables.some((d) => d.toLowerCase().includes(q)) ||
        svc.tags.some((t) => t.toLowerCase().includes(q));
      return catMatch && searchMatch;
    });
  }, [services, activeCategory, searchQuery]);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-6 flex flex-col gap-6 pb-8">
      {/* Header & Search */}
      <section className="pt-4 md:pt-8 flex flex-col gap-3">
        <div className="flex items-center gap-1.5 text-xs font-display font-bold text-secondary uppercase tracking-wider">
          <span className="material-symbols-outlined text-[16px] text-tertiary">bolt</span>
          <span>AI-Accelerated Studio</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h1 className="font-display text-[28px] md:text-[38px] font-bold text-on-surface tracking-tight leading-tight">
              Our 8 AI &amp; Digital <span className="gradient-accent-text">Freelance Services</span>
            </h1>
            <p className="text-sm md:text-base text-on-surface-variant mt-1">
              High-velocity engineering, generative media, and intelligence systems tailored for
              modern startups and hyper-growth enterprises.
            </p>
          </div>

          {/* Search Bar */}
          <div className="w-full md:w-80 flex items-center gap-2 bg-[#0b0d13] px-3.5 py-2.5 rounded-xl border border-white/[0.1] focus-within:border-[var(--accent-ring)]">
            <span className="material-symbols-outlined text-outline text-[20px]">search</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search capabilities, deliverables..."
              aria-label="Search services"
              className="w-full bg-transparent text-sm text-on-surface placeholder:text-outline focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="text-outline hover:text-primary cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pt-1 pb-1">
          {(
            [
              { id: 'all', label: `All Services (${services.filter((s) => s.active).length})` },
              { id: 'software', label: 'Software & Web' },
              { id: 'aimedia', label: 'AI & Media' },
              { id: 'strategy', label: 'Strategy & Growth' },
              { id: 'design', label: 'Design & Branding' },
            ] as const
          ).map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`whitespace-nowrap shrink-0 px-4 py-2 rounded-lg font-display font-semibold text-xs md:text-sm transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'cta-luminous font-bold shadow-sm'
                  : 'bg-[#121622] text-on-surface-variant border border-white/[0.07] hover:text-on-surface'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Live Meta Summary */}
      <div className="flex items-center justify-between text-xs font-display font-medium text-on-surface-variant border-b border-outline-variant/25 pb-2.5">
        <span>
          Displaying{' '}
          <strong className="text-primary tabular-nums">{filteredServices.length}</strong> Bespoke{' '}
          {filteredServices.length === 1 ? 'Offering' : 'Offerings'}
        </span>
        <span className="text-tertiary font-semibold">Verified Coimbatore HQ</span>
      </div>

      {/* Services Grid */}
      {filteredServices.length > 0 ? (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredServices.map((svc) => (
            <article
              key={svc.id}
              className="flex flex-col obsidian-card rounded-2xl overflow-hidden"
            >
              <div className="relative w-full h-48 overflow-hidden bg-surface-container">
                <ResilientImage
                  src={svc.imageUrl}
                  alt={svc.imageAlt}
                  className="w-full h-full object-cover"
                  fallbackTitle={svc.title}
                  fallbackIcon={svc.icon}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-display font-semibold">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-primary">
                      {svc.icon}
                    </span>
                    <span>{svc.overlayTag}</span>
                  </div>
                  <span className="text-primary">{svc.overlaySubTag}</span>
                </div>
              </div>

              <div className="p-4 md:p-5 flex flex-col gap-3.5 flex-1 justify-between">
                <div className="flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="font-display font-semibold text-xl text-on-surface">
                        {svc.number}. {svc.title}
                      </h2>
                      <p className="text-xs text-on-surface-variant mt-0.5">{svc.subtitle}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-[11px] font-display font-semibold text-outline block">
                        Starts at
                      </span>
                      <span className="font-display font-bold text-base text-primary tabular-nums">
                        ₹{svc.basePrice.toLocaleString('en-IN')}+
                      </span>
                    </div>
                  </div>

                  {/* Dual AI Studio extra breakdown on service 5 */}
                  {svc.id === 'ai_ads' && (
                    <div className="grid grid-cols-2 gap-2">
                      <div className="p-2 rounded-lg bg-surface-container-low flex flex-col gap-0.5">
                        <span className="text-[10px] font-display font-bold text-tertiary uppercase">
                          Tier A: UGC Virality
                        </span>
                        <span className="text-xs font-medium text-on-surface">
                          Hyper-realistic Avatars
                        </span>
                      </div>
                      <div className="p-2 rounded-lg bg-surface-container-low flex flex-col gap-0.5">
                        <span className="text-[10px] font-display font-bold text-secondary uppercase">
                          Tier B: Luxury Brand
                        </span>
                        <span className="text-xs font-medium text-on-surface">
                          Cinematic 3D Scenes
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Turnaround & Highlight strip */}
                  <div className="flex items-center gap-3 py-2 px-3 rounded-lg bg-surface-container-low text-xs text-on-surface-variant">
                    <div className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[16px] text-secondary">
                        timer
                      </span>
                      <span className="tabular-nums">{svc.turnaround}</span>
                    </div>
                    <span aria-hidden="true">·</span>
                    <div className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[16px] text-tertiary">
                        verified_user
                      </span>
                      <span>{svc.highlightFeature}</span>
                    </div>
                  </div>

                  {/* Key Deliverables */}
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[11px] font-display font-bold uppercase tracking-wider text-outline">
                      Key Deliverables
                    </span>
                    <div className="grid grid-cols-2 gap-1.5 text-xs text-on-surface">
                      {svc.deliverables.map((del) => (
                        <div key={del} className="flex items-center gap-1.5 min-w-0">
                          <span className="material-symbols-outlined text-[15px] text-tertiary shrink-0">
                            check_circle
                          </span>
                          <span className="truncate">{del}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenServiceDetail(svc.id)}
                    className="flex-1 min-h-[44px] py-2.5 rounded-lg bg-[#141928] text-center font-display font-semibold text-sm text-on-surface border border-white/[0.08] hover:border-[var(--accent-ring)] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    View Details
                  </button>
                  <button
                    type="button"
                    onClick={() => onStartEnquiryWithService(svc.id)}
                    className="flex-[1.4] min-h-[44px] py-2.5 rounded-lg cta-luminous text-center font-display font-bold text-sm hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      assignment_turned_in
                    </span>
                    <span>Request Quote</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <div className="py-12 flex flex-col items-center justify-center text-center gap-3 obsidian-card rounded-2xl">
          <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center text-outline">
            <span className="material-symbols-outlined text-[28px]">manage_search</span>
          </div>
          <div className="max-w-sm px-4">
            <h3 className="font-display font-bold text-lg text-on-surface">
              No specific service match
            </h3>
            <p className="text-sm text-on-surface-variant mt-1">
              We build custom pipelines on demand. Clear your filters or speak directly with our
              technical director.
            </p>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="px-4 py-2 rounded-lg bg-[#141928] text-on-surface border border-white/[0.08] font-display font-semibold text-xs cursor-pointer"
            >
              Reset Filters
            </button>
            <a
              href={`${STUDIO_CONTACT.whatsappUrl}?text=${encodeURIComponent(
                'Hi NexusFlow, I need a custom service not listed in the directory.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg cta-luminous font-display font-bold text-xs flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px]">forum</span>
              <span>WhatsApp Custom Request</span>
            </a>
          </div>
        </div>
      )}

      {/* Value Acceleration Bundle */}
      <section className="rounded-2xl bg-gradient-to-br from-[#0e121e] via-[#090b11] to-[#141828] border border-[var(--accent-ring)] focal-aura-frame text-on-surface p-5 md:p-7 grid grid-cols-1 md:grid-cols-12 gap-5 items-center theme-smooth">
        <div className="md:col-span-7 flex flex-col gap-2">
          <span className="text-xs font-display font-bold text-primary uppercase tracking-wider">
            Value Acceleration Bundle · Save 25%
          </span>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-on-surface">
            AI Automation &amp; Web Suite
          </h2>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Combine Web Development + AI Voice Agent + Custom CRM pipeline for an end-to-end
            autonomous customer engine.
          </p>
        </div>

        <div className="md:col-span-5 flex flex-col gap-3">
          <div className="p-3.5 rounded-xl bg-[#131826] border border-white/[0.08] flex flex-col gap-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-on-surface-variant">3 Separate Services</span>
              <span className="line-through text-outline font-mono tabular-nums">₹77,000</span>
            </div>
            <div className="flex items-center justify-between font-bold text-on-surface">
              <span className="flex items-center gap-1.5 text-primary">
                <span className="material-symbols-outlined text-[18px]">verified</span>
                Unified Bundle Tier
              </span>
              <span className="font-display text-lg text-primary font-mono tabular-nums">
                ₹58,000 Flat
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onStartEnquiryWithService('crm')}
            className="w-full min-h-[46px] py-3 rounded-xl cta-luminous font-display font-bold text-sm hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">handshake</span>
            <span>Claim Suite Allocation</span>
          </button>
        </div>
      </section>
    </div>
  );
};
