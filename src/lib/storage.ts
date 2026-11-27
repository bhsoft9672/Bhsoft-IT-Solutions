import fs from 'fs';
import path from 'path';
import { SITE_CONFIG } from '@/data/siteConfig';
import { BLOG_POSTS_DATA, BlogPostItem } from '@/data/blogData';
import { PROJECTS_DATA, ProjectItem } from '@/data/siteData';

const DATA_DIR = path.join(process.cwd(), 'data');

export interface LeadItem {
  id: string;
  name: string;
  business?: string;
  email: string;
  phone: string;
  service: string;
  budget?: string;
  message: string;
  timestamp: string;
  status: 'New' | 'Contacted' | 'In Progress' | 'Closed';
  source?: string;
  emailSent?: boolean;
  notes?: string;
}

export interface SiteSettings {
  companyName: string;
  shortName: string;
  tagline: string;
  heroSubtitle: string;
  siteUrl: string;
  phone: string;
  phoneRaw: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  whatsappMessage: string;
  email: string;
  notificationEmail: string;
  address: {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  location: string;
  openingHours: string;
  currenciesAccepted: string;
  primaryCtaText: string;
  secondaryCtaText: string;
  banner: {
    enabled: boolean;
    badge: string;
    text: string;
    highlightText: string;
    ctaText: string;
    ctaUrl: string;
  };
  smtp: {
    enabled: boolean;
    host: string;
    port: number;
    secure: boolean;
    user: string;
    pass: string;
    fromEmail: string;
  };
}

const memoryCache = new Map<string, any>();

// Ensure data directory exists if disk is writable
function ensureDataDir() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
  } catch {
    // Read-only filesystem
  }
}

function readJsonFile<T>(filename: string, defaultData: T): T {
  if (memoryCache.has(filename)) {
    return memoryCache.get(filename) as T;
  }

  const filePath = path.join(DATA_DIR, filename);
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf-8');
      const parsed = JSON.parse(raw) as T;
      memoryCache.set(filename, parsed);
      return parsed;
    }
  } catch (err) {
    console.warn(`Could not read ${filename} from disk:`, err);
  }

  // Attempt to write initial file if writable
  try {
    ensureDataDir();
    fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2), 'utf-8');
  } catch {
    // Read-only filesystem
  }

  memoryCache.set(filename, defaultData);
  return defaultData;
}

function writeJsonFile<T>(filename: string, data: T): void {
  memoryCache.set(filename, data);
  try {
    ensureDataDir();
    const filePath = path.join(DATA_DIR, filename);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.warn(`Could not write ${filename} to disk (read-only filesystem mode):`, err);
  }
}

// 1. LEADS
export function getLeads(): LeadItem[] {
  return readJsonFile<LeadItem[]>('leads.json', []);
}

export function saveLeads(leads: LeadItem[]): void {
  writeJsonFile('leads.json', leads);
}

export function addLead(lead: Omit<LeadItem, 'id' | 'timestamp' | 'status'> & { id?: string; timestamp?: string; status?: LeadItem['status'] }): LeadItem {
  const leads = getLeads();
  const newLead: LeadItem = {
    ...lead,
    id: lead.id || `lead_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    timestamp: lead.timestamp || new Date().toISOString(),
    status: lead.status || 'New',
  };
  leads.unshift(newLead);
  saveLeads(leads);
  return newLead;
}

export function updateLeadStatus(id: string, status: LeadItem['status'], notes?: string): LeadItem | null {
  const leads = getLeads();
  const index = leads.findIndex((l) => l.id === id);
  if (index === -1) return null;
  leads[index].status = status;
  if (notes !== undefined) {
    leads[index].notes = notes;
  }
  saveLeads(leads);
  return leads[index];
}

export function deleteLead(id: string): boolean {
  const leads = getLeads();
  const filtered = leads.filter((l) => l.id !== id);
  if (filtered.length === leads.length) return false;
  saveLeads(filtered);
  return true;
}

// 2. SETTINGS
const DEFAULT_SETTINGS: SiteSettings = {
  companyName: SITE_CONFIG.companyName,
  shortName: SITE_CONFIG.shortName,
  tagline: SITE_CONFIG.tagline,
  heroSubtitle: SITE_CONFIG.heroSubtitle,
  siteUrl: SITE_CONFIG.siteUrl,
  phone: SITE_CONFIG.phone,
  phoneRaw: SITE_CONFIG.phoneRaw,
  whatsappNumber: SITE_CONFIG.whatsappNumber,
  whatsappDisplay: SITE_CONFIG.whatsappDisplay,
  whatsappMessage: SITE_CONFIG.whatsappMessage,
  email: SITE_CONFIG.email,
  notificationEmail: SITE_CONFIG.email,
  address: { ...SITE_CONFIG.address },
  location: SITE_CONFIG.location,
  openingHours: SITE_CONFIG.openingHours,
  currenciesAccepted: SITE_CONFIG.currenciesAccepted,
  primaryCtaText: SITE_CONFIG.primaryCtaText,
  secondaryCtaText: SITE_CONFIG.secondaryCtaText,
  banner: {
    enabled: true,
    badge: 'Special 2026 Offer',
    text: 'Deploy your Autonomous AI Voice Agent or Custom Web Platform in 14 Days.',
    highlightText: 'Autonomous AI Voice Agent',
    ctaText: 'Claim Offer',
    ctaUrl: '/contact',
  },
  smtp: {
    enabled: false,
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    secure: false,
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    fromEmail: process.env.SMTP_FROM || 'support@bhsoft.solutions',
  },
};

export function getSiteSettings(): SiteSettings {
  return readJsonFile<SiteSettings>('settings.json', DEFAULT_SETTINGS);
}

export function updateSiteSettings(partial: Partial<SiteSettings>): SiteSettings {
  const current = getSiteSettings();
  const updated: SiteSettings = {
    ...current,
    ...partial,
    address: {
      ...current.address,
      ...(partial.address || {}),
    },
    banner: {
      ...current.banner,
      ...(partial.banner || {}),
    },
    smtp: {
      ...current.smtp,
      ...(partial.smtp || {}),
    },
  };
  writeJsonFile('settings.json', updated);
  return updated;
}

// 3. BLOGS
export function getBlogs(): BlogPostItem[] {
  return readJsonFile<BlogPostItem[]>('blogs.json', BLOG_POSTS_DATA);
}

export function saveBlog(post: BlogPostItem): BlogPostItem {
  const blogs = getBlogs();
  const index = blogs.findIndex((b) => b.slug === post.slug);
  if (index >= 0) {
    blogs[index] = post;
  } else {
    blogs.unshift(post);
  }
  writeJsonFile('blogs.json', blogs);
  return post;
}

export function deleteBlog(slug: string): boolean {
  const blogs = getBlogs();
  const filtered = blogs.filter((b) => b.slug !== slug);
  if (filtered.length === blogs.length) return false;
  writeJsonFile('blogs.json', filtered);
  return true;
}

// 4. PROJECTS
export function getProjects(): ProjectItem[] {
  return readJsonFile<ProjectItem[]>('projects.json', PROJECTS_DATA);
}

export function saveProject(project: ProjectItem): ProjectItem {
  const projects = getProjects();
  const index = projects.findIndex((p) => p.slug === project.slug);
  if (index >= 0) {
    projects[index] = project;
  } else {
    projects.push(project);
  }
  writeJsonFile('projects.json', projects);
  return project;
}

export function deleteProject(slug: string): boolean {
  const projects = getProjects();
  const filtered = projects.filter((p) => p.slug !== slug);
  if (filtered.length === projects.length) return false;
  writeJsonFile('projects.json', filtered);
  return true;
}
