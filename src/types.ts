export type AppRoute = 'home' | 'services' | 'service-detail' | 'enquire' | 'portal' | 'admin';

export type ServiceId =
  | 'crm'
  | 'website'
  | 'market_research'
  | 'biz_analysis'
  | 'ai_ads'
  | 'ai_voice'
  | 'portfolio'
  | 'graphic_design';

export type ServiceCategory = 'software' | 'aimedia' | 'strategy' | 'design';

export interface ServiceTier {
  name: string;
  tag: string;
  priceLabel: string;
  description: string;
  features: string[];
  featured?: boolean;
}

export interface ServiceItem {
  id: ServiceId;
  number: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  category: ServiceCategory;
  badgeLabel: string;
  overlayTag: string;
  overlaySubTag: string;
  icon: string;
  imageUrl: string;
  imageAlt: string;
  basePrice: number;
  priceDisplay: string;
  turnaround: string;
  highlightFeature: string;
  deliverables: string[];
  tags: string[];
  active: boolean;
  detailHeadline: string;
  detailSubheadline: string;
  metrics: { value: string; label: string }[];
  roadmap: { step: number; title: string; desc: string; timing: string }[];
  modules: { icon: string; title: string; desc: string; tags: string[] }[];
  tiers: ServiceTier[];
}

export interface EnquiryItem {
  id: string;
  clientName: string;
  companyName: string;
  email: string;
  phone: string;
  location: string;
  serviceId: ServiceId;
  serviceName: string;
  projectTitle: string;
  objective: string;
  description: string;
  budgetLabel: string;
  estimatedAmount: number;
  timelineLabel: string;
  status: 'New Enquiry' | 'Under Review' | 'Quotation Sent' | 'In Pipeline';
  priorityLabel: string;
  receivedAgo: string;
  attachments: { name: string; sizeMb: string }[];
  whatsappPrefill?: string;
}

export interface ProjectDeliverableFile {
  name: string;
  meta: string;
  type: 'pdf' | 'doc' | 'video' | 'csv';
}

export interface ProjectMilestone {
  code: string;
  title: string;
  status: 'Completed' | 'Active' | 'Pending';
}

export interface ProjectItem {
  id: string;
  title: string;
  focusText: string;
  status: 'In Progress' | 'Review Requested' | 'Completed';
  stageIndex: number; // 1..10
  progressPercent: number;
  assignedPod: string;
  dueDate: string;
  daysLeftLabel?: string;
  deliverableFiles: ProjectDeliverableFile[];
  milestones: ProjectMilestone[];
  previewImageUrl?: string;
  previewImageAlt?: string;
  videoApproved?: boolean;
  revisionNotes?: string[];
}

export interface QuotationItem {
  id: string;
  enquiryId: string;
  clientName: string;
  title: string;
  description: string;
  baseAmount: number;
  gstAmount: number;
  totalAmount: number;
  turnaround: string;
  milestonesPlan: string;
  status: 'Quotation Ready' | 'Accepted' | 'Pending Signature';
  breakdown: { label: string; amount: number }[];
}

export interface InvoiceItem {
  id: string;
  title: string;
  subtitle: string;
  amount: number;
  status: 'Paid' | 'Due';
  receiptCode?: string;
}

export interface VaultFile {
  id: string;
  name: string;
  meta: string;
  restricted?: boolean;
  icon: 'pdf' | 'lock' | 'file';
}

export interface AppNotification {
  id: string;
  title: string;
  time: string;
  unread: boolean;
  targetRoute: AppRoute;
}
