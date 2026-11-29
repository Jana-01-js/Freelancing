import { useEffect, useState } from 'react';
import {
  AppNotification,
  AppRoute,
  EnquiryItem,
  InvoiceItem,
  ProjectItem,
  QuotationItem,
  ServiceId,
  ServiceItem,
  VaultFile,
} from './types';
import {
  INITIAL_ADMIN_OPS_PROJECT,
  INITIAL_ENQUIRIES,
  INITIAL_INVOICES,
  INITIAL_NOTIFICATIONS,
  INITIAL_PROJECTS,
  INITIAL_QUOTATIONS,
  INITIAL_SERVICES,
  INITIAL_VAULT_FILES,
} from './data/seedData';
import { TopBar } from './components/TopBar';
import { BottomNav } from './components/BottomNav';
import { ToastBanner, ToastMessage } from './components/ToastBanner';
import { PALETTES, StudioPalette, ThemeAuraBar } from './components/ThemeAuraBar';
import { DirectMessageDock } from './components/DirectMessageDock';
import { HomeView } from './views/HomeView';
import { ServicesView } from './views/ServicesView';
import { ServiceDetailView } from './views/ServiceDetailView';
import { EnquireView } from './views/EnquireView';
import { PortalView } from './views/PortalView';
import { AdminView } from './views/AdminView';

function loadState<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>('home');
  const [previousRoute, setPreviousRoute] = useState<AppRoute>('services');
  const [detailServiceId, setDetailServiceId] = useState<ServiceId>('crm');
  const [enquireServiceId, setEnquireServiceId] = useState<ServiceId>('crm');

  const [palette, setPalette] = useState<StudioPalette>(() =>
    loadState<StudioPalette>('nf_palette', 'gold')
  );
  const [autoShift, setAutoShift] = useState<boolean>(() =>
    loadState<boolean>('nf_autoshift', false)
  );

  const [services, setServices] = useState<ServiceItem[]>(() =>
    loadState('nf_services', INITIAL_SERVICES)
  );
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>(() =>
    loadState('nf_enquiries', INITIAL_ENQUIRIES)
  );
  const [portalProjects, setPortalProjects] = useState<ProjectItem[]>(() =>
    loadState('nf_portal_projects', INITIAL_PROJECTS)
  );
  const [opsProjects, setOpsProjects] = useState<ProjectItem[]>(() =>
    loadState('nf_ops_projects', [INITIAL_ADMIN_OPS_PROJECT])
  );
  const [quotations, setQuotations] = useState<QuotationItem[]>(() =>
    loadState('nf_quotations', INITIAL_QUOTATIONS)
  );
  const [invoices, setInvoices] = useState<InvoiceItem[]>(() =>
    loadState('nf_invoices', INITIAL_INVOICES)
  );
  const [vaultFiles, setVaultFiles] = useState<VaultFile[]>(() =>
    loadState('nf_vault_files', INITIAL_VAULT_FILES)
  );
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-palette', palette);
    try {
      localStorage.setItem('nf_palette', JSON.stringify(palette));
    } catch {
      // ignore storage issues
    }
  }, [palette]);

  useEffect(() => {
    try {
      localStorage.setItem('nf_autoshift', JSON.stringify(autoShift));
    } catch {
      // ignore storage issues
    }
    if (!autoShift) return;
    const timer = window.setInterval(() => {
      setPalette((curr) => {
        const idx = PALETTES.findIndex((p) => p.id === curr);
        return PALETTES[(idx + 1) % PALETTES.length].id;
      });
    }, 3500);
    return () => window.clearInterval(timer);
  }, [autoShift]);

  useEffect(() => {
    try {
      localStorage.setItem('nf_services', JSON.stringify(services));
      localStorage.setItem('nf_enquiries', JSON.stringify(enquiries));
      localStorage.setItem('nf_portal_projects', JSON.stringify(portalProjects));
      localStorage.setItem('nf_ops_projects', JSON.stringify(opsProjects));
      localStorage.setItem('nf_quotations', JSON.stringify(quotations));
      localStorage.setItem('nf_invoices', JSON.stringify(invoices));
      localStorage.setItem('nf_vault_files', JSON.stringify(vaultFiles));
    } catch {
      // ignore storage quota issues
    }
  }, [services, enquiries, portalProjects, opsProjects, quotations, invoices, vaultFiles]);

  const showToast = (title: string, subtitle?: string) => {
    const id = Date.now();
    setToast({ id, title, subtitle });
    setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 4000);
  };

  const navigate = (next: AppRoute) => {
    if (next !== 'service-detail') {
      setPreviousRoute(route === 'service-detail' ? previousRoute : route);
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openServiceDetail = (id: ServiceId) => {
    if (route !== 'service-detail') {
      setPreviousRoute(route);
    }
    setDetailServiceId(id);
    setRoute('service-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startEnquiryWithService = (id: ServiceId) => {
    setEnquireServiceId(id);
    navigate('enquire');
  };

  const handleSubmitEnquiry = (
    payload: Omit<EnquiryItem, 'id' | 'receivedAgo' | 'status'>
  ): string => {
    const randomHex = Math.random().toString(36).substring(2, 6).toUpperCase();
    const token = `NF-${Math.floor(1000 + Math.random() * 9000)}-${randomHex}`;
    const newEnquiry: EnquiryItem = {
      ...payload,
      id: token,
      receivedAgo: 'Received just now',
      status: 'New Enquiry',
    };
    setEnquiries((prev) => [newEnquiry, ...prev]);
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: `New enquiry #${token} from ${payload.clientName} (${payload.serviceName})`,
        time: 'Just now',
        unread: true,
        targetRoute: 'admin',
      },
      ...prev,
    ]);
    return token;
  };

  const handleApproveProjectVideo = (projectId: string) => {
    setPortalProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? {
              ...p,
              videoApproved: true,
              status: 'Completed',
              progressPercent: 100,
              stageIndex: 10,
            }
          : p
      )
    );
  };

  const handleSubmitRevision = (projectId: string, note: string) => {
    setPortalProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? {
              ...p,
              revisionNotes: [...(p.revisionNotes || []), note],
            }
          : p
      )
    );
  };

  const handleAcceptQuotation = (quotationId: string) => {
    setQuotations((prev) =>
      prev.map((q) => (q.id === quotationId ? { ...q, status: 'Accepted' } : q))
    );
  };

  const handlePayInvoice = (invoiceId: string) => {
    setInvoices((prev) =>
      prev.map((inv) =>
        inv.id === invoiceId
          ? {
              ...inv,
              status: 'Paid',
              subtitle: 'Settled Online · Instant Receipt',
              receiptCode: `Receipt #${Math.floor(900 + Math.random() * 99)}`,
            }
          : inv
      )
    );
  };

  const handleToggleServiceActive = (serviceId: ServiceId) => {
    setServices((prev) =>
      prev.map((s) => (s.id === serviceId ? { ...s, active: !s.active } : s))
    );
  };

  const handleUpdateServicePrice = (serviceId: ServiceId, newBasePrice: number) => {
    setServices((prev) =>
      prev.map((s) =>
        s.id === serviceId
          ? {
              ...s,
              basePrice: newBasePrice,
              priceDisplay: `₹${newBasePrice.toLocaleString('en-IN')}+`,
            }
          : s
      )
    );
  };

  const handleCreateQuotation = (quote: Omit<QuotationItem, 'id' | 'status'>) => {
    const newQuote: QuotationItem = {
      ...quote,
      id: `Q-${Math.floor(4100 + Math.random() * 5800)}`,
      status: 'Quotation Ready',
    };
    setQuotations((prev) => [newQuote, ...prev]);
    setEnquiries((prev) =>
      prev.map((e) =>
        e.id === quote.enquiryId
          ? { ...e, status: 'Quotation Sent', priorityLabel: 'Awaiting signature' }
          : e
      )
    );
  };

  const handleMoveEnquiryToPipeline = (enquiryId: string) => {
    const target = enquiries.find((e) => e.id === enquiryId);
    if (!target) return;

    setEnquiries((prev) =>
      prev.map((e) => (e.id === enquiryId ? { ...e, status: 'In Pipeline' } : e))
    );

    const newProj: ProjectItem = {
      id: `PRJ-${Math.floor(110 + Math.random() * 880)}`,
      title: target.projectTitle,
      focusText: `Milestone 1: Architecture & Onboarding (${target.companyName})`,
      status: 'In Progress',
      stageIndex: 3,
      progressPercent: 25,
      assignedPod: 'Coimbatore Core Unit',
      dueDate: 'Due in 14 Days',
      daysLeftLabel: '14 Days Left',
      deliverableFiles: [],
      milestones: [
        { code: 'M1', title: 'Scope & Schema Architecture', status: 'Active' },
        { code: 'M2', title: 'Core Build & Integrations', status: 'Pending' },
        { code: 'M3', title: 'QA & Production Handover', status: 'Pending' },
      ],
    };

    setOpsProjects((prev) => [newProj, ...prev]);
    setPortalProjects((prev) => [newProj, ...prev]);
  };

  const handleAdvanceProjectPhase = (projectId: string) => {
    setOpsProjects((prev) =>
      prev.map((p) => {
        if (p.id !== projectId) return p;
        const nextPct = Math.min(100, p.progressPercent + 15);
        const nextStage = Math.min(10, p.stageIndex + 1);
        return {
          ...p,
          progressPercent: nextPct,
          stageIndex: nextStage,
          status: nextPct >= 100 ? 'Completed' : 'In Progress',
          daysLeftLabel: nextPct >= 100 ? 'Delivered' : p.daysLeftLabel,
        };
      })
    );
  };

  const handleUploadProjectDeliverable = (projectId: string, fileName: string, meta: string) => {
    setOpsProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? {
              ...p,
              deliverableFiles: [...p.deliverableFiles, { name: fileName, meta, type: 'pdf' }],
            }
          : p
      )
    );
  };

  const activeDetailService =
    services.find((s) => s.id === detailServiceId) || services[0];

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col obsidian-aura-bg theme-smooth">
      <TopBar
        currentRoute={route}
        onNavigate={navigate}
        onBackFromDetail={() => navigate(previousRoute || 'services')}
        notifications={notifications}
        onMarkAllRead={() =>
          setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
        }
      />

      <ToastBanner toast={toast} onDismiss={() => setToast(null)} />

      <main className="flex-1 w-full pt-16 pb-24 md:pb-14">
        <ThemeAuraBar
          palette={palette}
          autoShift={autoShift}
          onSelectPalette={(p) => {
            setAutoShift(false);
            setPalette(p);
          }}
          onToggleAutoShift={() => setAutoShift((prev) => !prev)}
        />

        {route === 'home' && (
          <HomeView
            services={services}
            onNavigate={navigate}
            onOpenServiceDetail={openServiceDetail}
            onStartEnquiryWithService={startEnquiryWithService}
          />
        )}

        {route === 'services' && (
          <ServicesView
            services={services}
            onOpenServiceDetail={openServiceDetail}
            onStartEnquiryWithService={startEnquiryWithService}
          />
        )}

        {route === 'service-detail' && (
          <ServiceDetailView
            service={activeDetailService}
            allServices={services}
            onSelectService={(id) => setDetailServiceId(id)}
            onStartEnquiryWithService={startEnquiryWithService}
            onSubmitTailoredEnquiry={handleSubmitEnquiry}
            onShowToast={showToast}
          />
        )}

        {route === 'enquire' && (
          <EnquireView
            services={services}
            initialServiceId={enquireServiceId}
            onSubmitEnquiry={handleSubmitEnquiry}
            onNavigate={navigate}
          />
        )}

        {route === 'portal' && (
          <PortalView
            projects={portalProjects}
            quotations={quotations}
            invoices={invoices}
            vaultFiles={vaultFiles}
            onNavigate={navigate}
            onApproveProjectVideo={handleApproveProjectVideo}
            onSubmitRevision={handleSubmitRevision}
            onAcceptQuotation={handleAcceptQuotation}
            onAddVaultFile={(vf) => setVaultFiles((prev) => [vf, ...prev])}
            onPayInvoice={handlePayInvoice}
            onShowToast={showToast}
          />
        )}

        {route === 'admin' && (
          <AdminView
            services={services}
            enquiries={enquiries}
            opsProjects={opsProjects}
            quotations={quotations}
            onToggleServiceActive={handleToggleServiceActive}
            onUpdateServicePrice={handleUpdateServicePrice}
            onCreateQuotation={handleCreateQuotation}
            onMoveEnquiryToPipeline={handleMoveEnquiryToPipeline}
            onAdvanceProjectPhase={handleAdvanceProjectPhase}
            onUploadProjectDeliverable={handleUploadProjectDeliverable}
            onShowToast={showToast}
          />
        )}

        <DirectMessageDock onShowToast={showToast} />
      </main>

      <BottomNav currentRoute={route} onNavigate={navigate} />
    </div>
  );
}
