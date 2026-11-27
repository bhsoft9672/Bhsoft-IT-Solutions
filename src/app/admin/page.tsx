'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  Inbox,
  Settings,
  FileText,
  Layers,
  Mail,
  LogOut,
  ExternalLink,
  Search,
  Trash2,
  Edit3,
  Plus,
  CheckCircle2,
  AlertCircle,
  Clock,
  Phone,
  MessageSquare,
  Send,
  RefreshCw,
  Sliders,
  Globe,
  Building,
  Save,
  Shield,
  Key,
  X,
  ChevronRight,
  Sparkles,
  Filter,
  ArrowUpRight,
  Check,
  Eye,
} from 'lucide-react';
import { LeadItem, SiteSettings } from '@/lib/storage';
import { BlogPostItem } from '@/data/blogData';
import { ProjectItem } from '@/data/siteData';

type TabKey = 'overview' | 'inbox' | 'settings' | 'blogs' | 'projects' | 'smtp';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [loading, setLoading] = useState(true);
  const [authChecked, setAuthChecked] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Data states
  const [stats, setStats] = useState<any>(null);
  const [leads, setLeads] = useState<LeadItem[]>([]);
  const [blogs, setBlogs] = useState<BlogPostItem[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  // Inbox filters & modal
  const [leadSearch, setLeadSearch] = useState('');
  const [leadFilter, setLeadFilter] = useState<'All' | 'New' | 'Contacted' | 'In Progress' | 'Closed'>('All');
  const [selectedLead, setSelectedLead] = useState<LeadItem | null>(null);

  // Blog modal
  const [editingBlog, setEditingBlog] = useState<BlogPostItem | null>(null);
  const [isBlogModalOpen, setIsBlogModalOpen] = useState(false);

  // Project modal
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);

  // Password form
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordLoading, setPasswordLoading] = useState(false);

  // SMTP test
  const [testEmailLoading, setTestEmailLoading] = useState(false);
  const [testEmailResult, setTestEmailResult] = useState<string | null>(null);

  // Settings save
  const [settingsSaving, setSettingsSaving] = useState(false);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const getAuthHeaders = (): Record<string, string> => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('bhsoft_admin_token') : null;
    return {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  // Auth check & initial fetch
  const checkAuthAndLoad = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/auth', { headers: getAuthHeaders() });
      if (!res.ok) {
        router.push('/admin/login');
        return;
      }
      setAuthChecked(true);

      // Load all datasets
      await Promise.all([
        fetchStats(),
        fetchLeads(),
        fetchBlogs(),
        fetchProjects(),
        fetchSettings(),
      ]);
    } catch {
      router.push('/admin/login');
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    checkAuthAndLoad();
  }, [checkAuthAndLoad]);

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/admin/stats', { headers: getAuthHeaders() });
      if (res.ok) {
        const data = await res.json();
        setStats(data.stats);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchLeads = async () => {
    try {
      const res = await fetch('/api/leads', { headers: getAuthHeaders() });
      if (res.ok) {
        const data = await res.json();
        setLeads(data.leads || []);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchBlogs = async () => {
    try {
      const res = await fetch('/api/admin/blogs', { headers: getAuthHeaders() });
      if (res.ok) {
        const data = await res.json();
        setBlogs(data.blogs || []);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchProjects = async () => {
    try {
      const res = await fetch('/api/admin/projects', { headers: getAuthHeaders() });
      if (res.ok) {
        const data = await res.json();
        setProjects(data.projects || []);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/admin/settings', { headers: getAuthHeaders() });
      if (res.ok) {
        const data = await res.json();
        setSettings(data.settings);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/auth', { method: 'DELETE', headers: getAuthHeaders() });
    } catch {}
    localStorage.removeItem('bhsoft_admin_token');
    router.push('/admin/login');
  };

  // 1. Leads Handlers
  const handleUpdateLeadStatus = async (id: string, status: LeadItem['status']) => {
    try {
      const res = await fetch('/api/leads', {
        method: 'PATCH',
        headers: getAuthHeaders(),
        body: JSON.stringify({ id, status }),
      });
      if (res.ok) {
        setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
        if (selectedLead && selectedLead.id === id) {
          setSelectedLead((prev) => (prev ? { ...prev, status } : null));
        }
        showToast(`Lead status updated to ${status}`);
        fetchStats();
      } else {
        showToast('Failed to update status', 'error');
      }
    } catch {
      showToast('Error updating status', 'error');
    }
  };

  const handleDeleteLead = async (id: string) => {
    if (!confirm('Are you sure you want to permanently delete this lead?')) return;
    try {
      const res = await fetch(`/api/leads?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });
      if (res.ok) {
        setLeads((prev) => prev.filter((l) => l.id !== id));
        if (selectedLead?.id === id) setSelectedLead(null);
        showToast('Lead inquiry deleted permanently');
        fetchStats();
      } else {
        showToast('Failed to delete lead', 'error');
      }
    } catch {
      showToast('Error deleting lead', 'error');
    }
  };

  // 2. Settings Save
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSettingsSaving(true);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSettings(data.settings);
        showToast('Site settings & announcement banner updated successfully!');
      } else {
        showToast(data.error || 'Failed to update settings', 'error');
      }
    } catch {
      showToast('Network error updating settings', 'error');
    } finally {
      setSettingsSaving(false);
    }
  };

  // 3. Blog Save / Delete
  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBlog) return;
    try {
      const isNew = !blogs.some((b) => b.slug === editingBlog.slug);
      const method = isNew ? 'POST' : 'PUT';
      const res = await fetch('/api/admin/blogs', {
        method,
        headers: getAuthHeaders(),
        body: JSON.stringify(editingBlog),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        await fetchBlogs();
        setIsBlogModalOpen(false);
        setEditingBlog(null);
        showToast(`Blog article ${isNew ? 'published' : 'updated'} successfully!`);
      } else {
        showToast(data.error || 'Failed to save blog post', 'error');
      }
    } catch {
      showToast('Error saving blog post', 'error');
    }
  };

  const handleDeleteBlog = async (slug: string) => {
    if (!confirm('Are you sure you want to permanently delete this blog post?')) return;
    try {
      const res = await fetch(`/api/admin/blogs?slug=${encodeURIComponent(slug)}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });
      if (res.ok) {
        setBlogs((prev) => prev.filter((b) => b.slug !== slug));
        showToast('Blog post deleted');
        fetchStats();
      } else {
        showToast('Failed to delete blog post', 'error');
      }
    } catch {
      showToast('Error deleting blog post', 'error');
    }
  };

  // 4. Project Save / Delete
  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    try {
      const isNew = !projects.some((p) => p.slug === editingProject.slug);
      const method = isNew ? 'POST' : 'PUT';
      const res = await fetch('/api/admin/projects', {
        method,
        headers: getAuthHeaders(),
        body: JSON.stringify(editingProject),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        await fetchProjects();
        setIsProjectModalOpen(false);
        setEditingProject(null);
        showToast(`Project ${isNew ? 'added' : 'updated'} successfully!`);
      } else {
        showToast(data.error || 'Failed to save project', 'error');
      }
    } catch {
      showToast('Error saving project', 'error');
    }
  };

  const handleDeleteProject = async (slug: string) => {
    if (!confirm('Are you sure you want to permanently delete this project?')) return;
    try {
      const res = await fetch(`/api/admin/projects?slug=${encodeURIComponent(slug)}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });
      if (res.ok) {
        setProjects((prev) => prev.filter((p) => p.slug !== slug));
        showToast('Project deleted');
        fetchStats();
      } else {
        showToast('Failed to delete project', 'error');
      }
    } catch {
      showToast('Error deleting project', 'error');
    }
  };

  // 5. Test Email
  const handleSendTestEmail = async () => {
    setTestEmailLoading(true);
    setTestEmailResult(null);
    try {
      const res = await fetch('/api/admin/test-email', {
        method: 'POST',
        headers: getAuthHeaders(),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setTestEmailResult(`Success: Email delivered to ${data.recipient}`);
        showToast(`Test email successfully sent to ${data.recipient}!`);
      } else {
        setTestEmailResult(`Failed: ${data.error || 'Could not send test email'}`);
        showToast(data.error || 'SMTP test failed', 'error');
      }
    } catch (err: any) {
      setTestEmailResult(`Error: ${err.message || 'Network error'}`);
      showToast('Network error during SMTP test', 'error');
    } finally {
      setTestEmailLoading(false);
    }
  };

  // 6. Change Password
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      showToast('New passwords do not match', 'error');
      return;
    }
    if (newPassword.length < 8) {
      showToast('Password must be at least 8 characters long', 'error');
      return;
    }
    setPasswordLoading(true);
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast('Admin password changed successfully! Please log in again.');
        setTimeout(() => {
          handleLogout();
        }, 1500);
      } else {
        showToast(data.error || 'Failed to change password', 'error');
      }
    } catch {
      showToast('Error changing password', 'error');
    } finally {
      setPasswordLoading(false);
    }
  };

  const filteredLeads = leads.filter((l) => {
    const matchesFilter = leadFilter === 'All' ? true : l.status === leadFilter;
    const matchesSearch =
      !leadSearch ||
      l.name.toLowerCase().includes(leadSearch.toLowerCase()) ||
      l.email.toLowerCase().includes(leadSearch.toLowerCase()) ||
      l.phone.includes(leadSearch) ||
      (l.business && l.business.toLowerCase().includes(leadSearch.toLowerCase())) ||
      (l.service && l.service.toLowerCase().includes(leadSearch.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  if (loading || !authChecked) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white">
        <RefreshCw className="w-8 h-8 text-blue-500 animate-spin mb-4" />
        <p className="text-slate-400 font-mono text-sm tracking-wide">Loading BHSOFT Control Center...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Toast Alert */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-5 py-3.5 rounded-xl shadow-2xl flex items-center gap-3 text-sm font-semibold border backdrop-blur-xl transition-all animate-bounce ${
            toast.type === 'success'
              ? 'bg-emerald-950/90 text-emerald-300 border-emerald-500/50'
              : 'bg-rose-950/90 text-rose-300 border-rose-500/50'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Top Bar Header */}
      <header className="sticky top-0 z-40 bg-slate-900/90 border-b border-slate-800 backdrop-blur-md px-4 sm:px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/30">
              BH
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold tracking-tight text-white text-base">BHSOFT Admin Panel</span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live System
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Inquiries Dispatcher • Site Configuration • Blog &amp; Projects CMS
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
            >
              <span>View Public Site</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </Link>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 text-xs font-semibold border border-rose-500/30 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 flex-1 flex flex-col md:flex-row gap-6">
        {/* Navigation Sidebar */}
        <aside className="w-full md:w-64 shrink-0 space-y-1">
          <button
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'overview'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <div className="flex items-center gap-3">
              <LayoutDashboard className="w-4 h-4" />
              <span>Overview &amp; Stats</span>
            </div>
          </button>

          <button
            onClick={() => setActiveTab('inbox')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'inbox'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <div className="flex items-center gap-3">
              <Inbox className="w-4 h-4" />
              <span>Inquiries &amp; Leads</span>
            </div>
            {stats && stats.pendingReview > 0 && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-400 text-slate-950">
                {stats.pendingReview} new
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'settings'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <div className="flex items-center gap-3">
              <Sliders className="w-4 h-4" />
              <span>Header, Footer &amp; Nav</span>
            </div>
          </button>

          <button
            onClick={() => setActiveTab('blogs')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'blogs'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <div className="flex items-center gap-3">
              <FileText className="w-4 h-4" />
              <span>Blog Articles ({blogs.length})</span>
            </div>
          </button>

          <button
            onClick={() => setActiveTab('projects')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'projects'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <div className="flex items-center gap-3">
              <Layers className="w-4 h-4" />
              <span>Projects Showcase ({projects.length})</span>
            </div>
          </button>

          <button
            onClick={() => setActiveTab('smtp')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'smtp'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4" />
              <span>Email &amp; Security Settings</span>
            </div>
          </button>

          {/* Quick Info Box */}
          <div className="mt-8 p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400 space-y-2">
            <div className="flex items-center gap-2 text-slate-200 font-bold">
              <Shield className="w-4 h-4 text-blue-400" />
              <span>Security Guard</span>
            </div>
            <p className="text-[11px] leading-relaxed">
              Inquiries automatically dispatch alerts to your email and persist permanently in local JSON storage.
            </p>
          </div>
        </aside>

        {/* Dynamic Tab Body */}
        <main className="flex-1 min-w-0">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-xl font-black text-white">Dashboard Overview</h1>
                <p className="text-xs text-slate-400 mt-1">Real-time inquiries, publication metrics and operational health.</p>
              </div>

              {/* Metrics Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                  <div className="flex items-center justify-between text-slate-400 mb-2">
                    <span className="text-xs font-semibold">Total Inquiries</span>
                    <Inbox className="w-4 h-4 text-blue-400" />
                  </div>
                  <div className="text-2xl font-black text-white">{stats?.totalLeads ?? leads.length}</div>
                  <div className="text-[10px] text-emerald-400 font-medium mt-1">
                    +{stats?.newToday ?? 0} received today
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                  <div className="flex items-center justify-between text-slate-400 mb-2">
                    <span className="text-xs font-semibold">Pending Review</span>
                    <Clock className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="text-2xl font-black text-amber-300">{stats?.pendingReview ?? 0}</div>
                  <div className="text-[10px] text-slate-400 font-medium mt-1">Requires follow-up</div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                  <div className="flex items-center justify-between text-slate-400 mb-2">
                    <span className="text-xs font-semibold">Published Blogs</span>
                    <FileText className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="text-2xl font-black text-white">{blogs.length}</div>
                  <div className="text-[10px] text-slate-400 font-medium mt-1">SEO-indexed articles</div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                  <div className="flex items-center justify-between text-slate-400 mb-2">
                    <span className="text-xs font-semibold">Live Projects</span>
                    <Layers className="w-4 h-4 text-purple-400" />
                  </div>
                  <div className="text-2xl font-black text-white">{projects.length}</div>
                  <div className="text-[10px] text-slate-400 font-medium mt-1">Portfolio showcases</div>
                </div>
              </div>

              {/* Recent Inquiries List */}
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-bold text-white">Latest Inquiries &amp; Form Submissions</h2>
                    <p className="text-xs text-slate-400">Incoming inquiries from website contact form and lead capture.</p>
                  </div>
                  <button
                    onClick={() => setActiveTab('inbox')}
                    className="text-xs text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1"
                  >
                    <span>View all leads</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {leads.length === 0 ? (
                  <div className="py-10 text-center text-slate-500 text-xs">
                    No inquiries received yet. Submit a test message on the contact page!
                  </div>
                ) : (
                  <div className="divide-y divide-slate-800">
                    {leads.slice(0, 5).map((l) => (
                      <div
                        key={l.id}
                        onClick={() => {
                          setSelectedLead(l);
                          setActiveTab('inbox');
                        }}
                        className="py-3 flex items-center justify-between hover:bg-slate-800/40 px-2 rounded-xl cursor-pointer transition-colors"
                      >
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-slate-200">{l.name}</span>
                            {l.business && <span className="text-[10px] text-slate-400">({l.business})</span>}
                            <span
                              className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                                l.status === 'New'
                                  ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30'
                                  : l.status === 'Contacted'
                                  ? 'bg-blue-400/20 text-blue-300 border border-blue-400/30'
                                  : l.status === 'In Progress'
                                  ? 'bg-purple-400/20 text-purple-300 border border-purple-400/30'
                                  : 'bg-emerald-400/20 text-emerald-300 border border-emerald-400/30'
                              }`}
                            >
                              {l.status}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-400 line-clamp-1">{l.message}</p>
                        </div>
                        <div className="text-right text-[10px] text-slate-500 font-mono">
                          {new Date(l.timestamp).toLocaleDateString()}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: INBOX & LEADS */}
          {activeTab === 'inbox' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-xl font-black text-white">Inquiries &amp; Leads Center</h1>
                  <p className="text-xs text-slate-400 mt-1">
                    Manage client submissions, click to WhatsApp, call, or email directly.
                  </p>
                </div>

                <button
                  onClick={fetchLeads}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 border border-slate-700 transition-colors self-start sm:self-auto"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Refresh</span>
                </button>
              </div>

              {/* Filters & Search */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-900 p-3 rounded-2xl border border-slate-800">
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search by name, phone, email..."
                    value={leadSearch}
                    onChange={(e) => setLeadSearch(e.target.value)}
                    className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
                  {(['All', 'New', 'Contacted', 'In Progress', 'Closed'] as const).map((status) => (
                    <button
                      key={status}
                      onClick={() => setLeadFilter(status)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap ${
                        leadFilter === status
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-700'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              {/* Leads Table */}
              <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-800/80 text-slate-400 font-mono text-[10px] uppercase border-b border-slate-700/80">
                      <tr>
                        <th className="px-4 py-3">Client / Business</th>
                        <th className="px-4 py-3">Contact</th>
                        <th className="px-4 py-3">Service &amp; Budget</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Date</th>
                        <th className="px-4 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {filteredLeads.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="px-4 py-12 text-center text-slate-500">
                            No inquiries match the current search or filter criteria.
                          </td>
                        </tr>
                      ) : (
                        filteredLeads.map((lead) => (
                          <tr key={lead.id} className="hover:bg-slate-800/40 transition-colors">
                            <td className="px-4 py-3">
                              <div className="font-bold text-white">{lead.name}</div>
                              {lead.business && <div className="text-[11px] text-slate-400">{lead.business}</div>}
                            </td>
                            <td className="px-4 py-3 space-y-0.5">
                              <div className="text-slate-300 font-mono text-[11px]">{lead.phone}</div>
                              <div className="text-slate-400 text-[11px]">{lead.email}</div>
                            </td>
                            <td className="px-4 py-3">
                              <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20 text-[10px] font-semibold">
                                {lead.service || 'General Inquiry'}
                              </span>
                              {lead.budget && (
                                <div className="text-[10px] text-slate-400 mt-1">Budget: {lead.budget}</div>
                              )}
                            </td>
                            <td className="px-4 py-3">
                              <select
                                value={lead.status}
                                onChange={(e) => handleUpdateLeadStatus(lead.id, e.target.value as any)}
                                className={`text-[10px] font-mono font-bold px-2 py-1 rounded-lg border bg-slate-800 focus:outline-none ${
                                  lead.status === 'New'
                                    ? 'text-amber-400 border-amber-500/40'
                                    : lead.status === 'Contacted'
                                    ? 'text-blue-400 border-blue-500/40'
                                    : lead.status === 'In Progress'
                                    ? 'text-purple-400 border-purple-500/40'
                                    : 'text-emerald-400 border-emerald-500/40'
                                }`}
                              >
                                <option value="New">New</option>
                                <option value="Contacted">Contacted</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Closed">Closed</option>
                              </select>
                            </td>
                            <td className="px-4 py-3 text-slate-400 font-mono text-[11px]">
                              {new Date(lead.timestamp).toLocaleDateString()}
                            </td>
                            <td className="px-4 py-3 text-right space-x-1 whitespace-nowrap">
                              <button
                                onClick={() => setSelectedLead(lead)}
                                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                                title="View Message"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>
                              <a
                                href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                                  `Hi ${lead.name}, thank you for reaching out to BHSOFT IT SOLUTION regarding ${lead.service}.`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block p-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 transition-colors"
                                title="Chat on WhatsApp"
                              >
                                <MessageSquare className="w-3.5 h-3.5" />
                              </a>
                              <a
                                href={`tel:${lead.phone}`}
                                className="inline-block p-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 transition-colors"
                                title="Direct Call"
                              >
                                <Phone className="w-3.5 h-3.5" />
                              </a>
                              <button
                                onClick={() => handleDeleteLead(lead.id)}
                                className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors"
                                title="Delete Lead"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Lead Details Modal */}
              {selectedLead && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
                  <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl relative">
                    <button
                      onClick={() => setSelectedLead(null)}
                      className="absolute top-5 right-5 p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-800"
                    >
                      <X className="w-4 h-4" />
                    </button>

                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase text-blue-400 tracking-wider">
                        Inquiry Details
                      </span>
                      <h2 className="text-lg font-bold text-white mt-1">{selectedLead.name}</h2>
                      {selectedLead.business && (
                        <p className="text-xs text-slate-400">Company: {selectedLead.business}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800/80">
                      <div>
                        <span className="text-slate-500 block text-[10px] font-mono">PHONE</span>
                        <a href={`tel:${selectedLead.phone}`} className="text-blue-400 font-semibold hover:underline">
                          {selectedLead.phone}
                        </a>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[10px] font-mono">EMAIL</span>
                        <a href={`mailto:${selectedLead.email}`} className="text-blue-400 font-semibold hover:underline">
                          {selectedLead.email}
                        </a>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[10px] font-mono">SERVICE</span>
                        <span className="text-slate-200 font-semibold">{selectedLead.service}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[10px] font-mono">SUBMITTED ON</span>
                        <span className="text-slate-200 font-mono text-[11px]">
                          {new Date(selectedLead.timestamp).toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div>
                      <span className="text-slate-500 block text-[10px] font-mono mb-1.5">CLIENT MESSAGE</span>
                      <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-slate-300 leading-relaxed max-h-48 overflow-y-auto whitespace-pre-wrap">
                        {selectedLead.message}
                      </div>
                    </div>

                    {/* Quick Outreach Buttons */}
                    <div className="flex items-center gap-2 pt-2">
                      <a
                        href={`https://wa.me/${selectedLead.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                          `Hi ${selectedLead.name}, thank you for contacting BHSOFT IT SOLUTION.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Reply on WhatsApp</span>
                      </a>
                      <a
                        href={`mailto:${selectedLead.email}`}
                        className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Send Email</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: SITE SETTINGS (HEADER, FOOTER, PROMO BANNER) */}
          {activeTab === 'settings' && settings && (
            <form onSubmit={handleSaveSettings} className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-xl font-black text-white">Dynamic Site Settings</h1>
                  <p className="text-xs text-slate-400 mt-1">
                    Manage Header, Footer, Top Promo Banner, Phone and Social configurations.
                  </p>
                </div>
                <button
                  type="submit"
                  disabled={settingsSaving}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-blue-600/30 transition-all disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  <span>{settingsSaving ? 'Saving...' : 'Save All Changes'}</span>
                </button>
              </div>

              {/* Promo Announcement Banner */}
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <h2 className="text-sm font-bold text-white">Top Announcement Promo Banner</h2>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer text-xs">
                    <input
                      type="checkbox"
                      checked={settings.banner?.enabled ?? true}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          banner: { ...settings.banner, enabled: e.target.checked },
                        })
                      }
                      className="w-4 h-4 accent-blue-600 rounded"
                    />
                    <span className="text-slate-300 font-semibold">Enable Banner</span>
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Badge Text</label>
                    <input
                      type="text"
                      value={settings.banner?.badge || ''}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          banner: { ...settings.banner, badge: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Highlighted Words</label>
                    <input
                      type="text"
                      value={settings.banner?.highlightText || ''}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          banner: { ...settings.banner, highlightText: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-slate-400 font-semibold mb-1">Banner Announcement Text</label>
                    <input
                      type="text"
                      value={settings.banner?.text || ''}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          banner: { ...settings.banner, text: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Button CTA Text</label>
                    <input
                      type="text"
                      value={settings.banner?.ctaText || ''}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          banner: { ...settings.banner, ctaText: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Button CTA URL</label>
                    <input
                      type="text"
                      value={settings.banner?.ctaUrl || ''}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          banner: { ...settings.banner, ctaUrl: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Brand & Contact Information */}
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                <div className="flex items-center gap-2">
                  <Building className="w-4 h-4 text-blue-400" />
                  <h2 className="text-sm font-bold text-white">Brand &amp; Contact Information</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Company Name</label>
                    <input
                      type="text"
                      value={settings.companyName || ''}
                      onChange={(e) => setSettings({ ...settings, companyName: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Short Brand Name</label>
                    <input
                      type="text"
                      value={settings.shortName || ''}
                      onChange={(e) => setSettings({ ...settings, shortName: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Official Phone Number</label>
                    <input
                      type="text"
                      value={settings.phone || ''}
                      onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">WhatsApp Number (e.g. +91 96720 01138)</label>
                    <input
                      type="text"
                      value={settings.whatsappNumber || ''}
                      onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Public Support Email</label>
                    <input
                      type="email"
                      value={settings.email || ''}
                      onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Leads Notification Email (Where you receive lead alerts)</label>
                    <input
                      type="email"
                      value={settings.notificationEmail || ''}
                      onChange={(e) => setSettings({ ...settings, notificationEmail: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-slate-400 font-semibold mb-1">Full Headquarter Address</label>
                    <input
                      type="text"
                      value={settings.address?.streetAddress || ''}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          address: { ...settings.address, streetAddress: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={settingsSaving}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-blue-600/30 transition-all disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  <span>{settingsSaving ? 'Saving Settings...' : 'Save All Changes'}</span>
                </button>
              </div>
            </form>
          )}

          {/* TAB 4: BLOG CMS */}
          {activeTab === 'blogs' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-xl font-black text-white">Blog &amp; Knowledge Base CMS</h1>
                  <p className="text-xs text-slate-400 mt-1">
                    Publish and edit SEO-optimized articles, blueprints, and technology tutorials.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setEditingBlog({
                      slug: '',
                      title: '',
                      excerpt: '',
                      category: 'AI & Voice Automation',
                      categoryColor: 'bg-blue-50 text-blue-700 border-blue-200',
                      readTime: '5 min read',
                      publishDate: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
                      author: {
                        name: 'BHSOFT Engineering',
                        role: 'Technical Team',
                        avatar: 'BH',
                      },
                      featured: false,
                      tags: ['Technology', 'AI'],
                      content: '### Write your article content in markdown here...',
                    });
                    setIsBlogModalOpen(true);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md shadow-blue-600/30 transition-all self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create New Article</span>
                </button>
              </div>

              {/* Blog List */}
              <div className="grid grid-cols-1 gap-4">
                {blogs.map((b) => (
                  <div
                    key={b.slug}
                    className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-slate-700 transition-colors"
                  >
                    <div className="space-y-1.5 flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-500/10 text-blue-300 border border-blue-500/20">
                          {b.category}
                        </span>
                        {b.featured && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30">
                            ★ Featured
                          </span>
                        )}
                        <span className="text-[11px] text-slate-400 font-mono">{b.publishDate}</span>
                        <span className="text-[11px] text-slate-500">• {b.readTime}</span>
                      </div>
                      <h2 className="text-sm font-bold text-white truncate">{b.title}</h2>
                      <p className="text-xs text-slate-400 line-clamp-2">{b.excerpt}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <Link
                        href={`/blog/${b.slug}`}
                        target="_blank"
                        className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                        title="View Public Post"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        onClick={() => {
                          setEditingBlog(b);
                          setIsBlogModalOpen(true);
                        }}
                        className="p-2 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 transition-colors"
                        title="Edit Article"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteBlog(b.slug)}
                        className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors"
                        title="Delete Article"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Blog Create / Edit Modal */}
              {isBlogModalOpen && editingBlog && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
                  <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 space-y-4 shadow-2xl my-8 relative">
                    <button
                      onClick={() => setIsBlogModalOpen(false)}
                      className="absolute top-5 right-5 p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-800"
                    >
                      <X className="w-4 h-4" />
                    </button>

                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase text-blue-400 tracking-wider">
                        Blog CMS Editor
                      </span>
                      <h2 className="text-lg font-bold text-white mt-1">
                        {blogs.some((b) => b.slug === editingBlog.slug) ? 'Edit Article' : 'Create New Article'}
                      </h2>
                    </div>

                    <form onSubmit={handleSaveBlog} className="space-y-4 text-xs">
                      <div>
                        <label className="block text-slate-400 font-semibold mb-1">Article Title *</label>
                        <input
                          type="text"
                          required
                          value={editingBlog.title}
                          onChange={(e) => setEditingBlog({ ...editingBlog, title: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-slate-400 font-semibold mb-1">URL Slug (unique)</label>
                          <input
                            type="text"
                            placeholder="auto-generated-if-empty"
                            value={editingBlog.slug}
                            onChange={(e) => setEditingBlog({ ...editingBlog, slug: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-slate-400 font-semibold mb-1">Category</label>
                          <select
                            value={editingBlog.category}
                            onChange={(e) => setEditingBlog({ ...editingBlog, category: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                          >
                            <option value="AI & Voice Automation">AI & Voice Automation</option>
                            <option value="Web & App Engineering">Web & App Engineering</option>
                            <option value="Workflow Automation">Workflow Automation</option>
                            <option value="Technical SEO & Growth">Technical SEO & Growth</option>
                            <option value="On-Demand Blueprints">On-Demand Blueprints</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-slate-400 font-semibold mb-1">Short Excerpt *</label>
                        <textarea
                          rows={2}
                          required
                          value={editingBlog.excerpt}
                          onChange={(e) => setEditingBlog({ ...editingBlog, excerpt: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-400 font-semibold mb-1">
                          Article Markdown Content * (Supports headings, lists, bold, links)
                        </label>
                        <textarea
                          rows={10}
                          required
                          value={editingBlog.content}
                          onChange={(e) => setEditingBlog({ ...editingBlog, content: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs font-mono focus:outline-none focus:border-blue-500"
                        />
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <label className="flex items-center gap-2 cursor-pointer text-xs">
                          <input
                            type="checkbox"
                            checked={editingBlog.featured || false}
                            onChange={(e) => setEditingBlog({ ...editingBlog, featured: e.target.checked })}
                            className="w-4 h-4 accent-blue-600 rounded"
                          />
                          <span className="text-slate-300 font-semibold">Feature on Blog Header</span>
                        </label>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setIsBlogModalOpen(false)}
                            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md shadow-blue-600/30"
                          >
                            Save &amp; Publish
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 5: PROJECTS SHOWCASE CMS */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-xl font-black text-white">Projects &amp; Case Studies CMS</h1>
                  <p className="text-xs text-slate-400 mt-1">
                    Manage real client projects, live URLs, real thumbnails, and architecture specs.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setEditingProject({
                      slug: '',
                      title: '',
                      subtitle: '',
                      industry: 'Custom Software',
                      url: 'https://',
                      servicesProvided: ['Custom Web Platform', 'Cloud Architecture'],
                      techStack: ['Next.js', 'React', 'Node.js', 'Tailwind CSS'],
                      challenge: '',
                      solution: '',
                      features: ['High-Performance Architecture', 'Sub-second response'],
                      architectureOverview: '',
                      result: 'Accelerated conversion and operational efficiency.',
                      statusBadge: 'Live Production Platform',
                      image: '/images/projects/maira-rugs.jpg',
                    });
                    setIsProjectModalOpen(true);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md shadow-blue-600/30 transition-all self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Project</span>
                </button>
              </div>

              {/* Projects Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {projects.map((p) => (
                  <div
                    key={p.slug}
                    className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between gap-4 hover:border-slate-700 transition-colors"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20">
                          {p.industry}
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          {p.statusBadge}
                        </span>
                      </div>

                      <h2 className="text-base font-bold text-white">{p.title}</h2>
                      <p className="text-xs text-slate-400 line-clamp-2">{p.subtitle}</p>

                      {p.url && (
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 font-semibold"
                        >
                          <span>{p.url}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-800">
                      <span className="text-[11px] text-slate-500 font-mono">
                        {p.techStack?.slice(0, 3).join(', ')}
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setEditingProject(p);
                            setIsProjectModalOpen(true);
                          }}
                          className="p-2 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 transition-colors"
                          title="Edit Project"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteProject(p.slug)}
                          className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors"
                          title="Delete Project"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Project Modal */}
              {isProjectModalOpen && editingProject && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
                  <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 space-y-4 shadow-2xl my-8 relative">
                    <button
                      onClick={() => setIsProjectModalOpen(false)}
                      className="absolute top-5 right-5 p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-800"
                    >
                      <X className="w-4 h-4" />
                    </button>

                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase text-blue-400 tracking-wider">
                        Project CMS Editor
                      </span>
                      <h2 className="text-lg font-bold text-white mt-1">
                        {projects.some((p) => p.slug === editingProject.slug) ? 'Edit Project' : 'Add New Project'}
                      </h2>
                    </div>

                    <form onSubmit={handleSaveProject} className="space-y-4 text-xs">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-slate-400 font-semibold mb-1">Project Name *</label>
                          <input
                            type="text"
                            required
                            value={editingProject.title}
                            onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-slate-400 font-semibold mb-1">URL Slug</label>
                          <input
                            type="text"
                            value={editingProject.slug}
                            onChange={(e) => setEditingProject({ ...editingProject, slug: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-slate-400 font-semibold mb-1">Subtitle / Tagline</label>
                        <input
                          type="text"
                          value={editingProject.subtitle}
                          onChange={(e) => setEditingProject({ ...editingProject, subtitle: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-slate-400 font-semibold mb-1">Live URL (e.g. https://mairarug.com)</label>
                          <input
                            type="text"
                            value={editingProject.url || ''}
                            onChange={(e) => setEditingProject({ ...editingProject, url: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-slate-400 font-semibold mb-1">Industry</label>
                          <input
                            type="text"
                            value={editingProject.industry}
                            onChange={(e) => setEditingProject({ ...editingProject, industry: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-slate-400 font-semibold mb-1">Image Thumbnail Path</label>
                        <input
                          type="text"
                          value={editingProject.image || ''}
                          onChange={(e) => setEditingProject({ ...editingProject, image: e.target.value })}
                          placeholder="/images/projects/maira-rugs.jpg"
                          className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-400 font-semibold mb-1">Solution Description *</label>
                        <textarea
                          rows={3}
                          required
                          value={editingProject.solution}
                          onChange={(e) => setEditingProject({ ...editingProject, solution: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                        />
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => setIsProjectModalOpen(false)}
                          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md shadow-blue-600/30"
                        >
                          Save Project
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 6: EMAIL & SECURITY (SMTP, TEST EMAIL, PASSWORD) */}
          {activeTab === 'smtp' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-xl font-black text-white">Email &amp; Security Controls</h1>
                <p className="text-xs text-slate-400 mt-1">
                  Configure SMTP server credentials to automatically receive lead inquiries, test delivery, and update password.
                </p>
              </div>

              {/* SMTP Configuration Form */}
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-blue-400" />
                    <h2 className="text-sm font-bold text-white">SMTP Email Dispatcher Configuration</h2>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer text-xs">
                    <input
                      type="checkbox"
                      checked={settings?.smtp?.enabled ?? false}
                      onChange={(e) =>
                        settings &&
                        setSettings({
                          ...settings,
                          smtp: { ...settings.smtp, enabled: e.target.checked },
                        })
                      }
                      className="w-4 h-4 accent-blue-600 rounded"
                    />
                    <span className="text-slate-300 font-semibold">Enable Live SMTP</span>
                  </label>
                </div>

                <p className="text-[11px] text-slate-400">
                  When enabled, any new contact form or lead submission sends an instant HTML notification to{' '}
                  <strong className="text-white font-mono">{settings?.notificationEmail || 'support@bhsoft.solutions'}</strong>.
                  You can use Gmail App Passwords, Hostinger SMTP, or AWS SES.
                </p>

                {settings && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="block text-slate-400 font-semibold mb-1">SMTP Host (e.g. smtp.gmail.com)</label>
                      <input
                        type="text"
                        value={settings.smtp.host}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            smtp: { ...settings.smtp, host: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 font-semibold mb-1">SMTP Port (587 or 465)</label>
                      <input
                        type="number"
                        value={settings.smtp.port}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            smtp: { ...settings.smtp, port: parseInt(e.target.value, 10) || 587 },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 font-semibold mb-1">SMTP Username / Email</label>
                      <input
                        type="text"
                        value={settings.smtp.user}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            smtp: { ...settings.smtp, user: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 font-semibold mb-1">SMTP Password / App Password</label>
                      <input
                        type="password"
                        value={settings.smtp.pass}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            smtp: { ...settings.smtp, pass: e.target.value },
                          })
                        }
                        placeholder="Enter SMTP password"
                        className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-slate-400 font-semibold mb-1">From Sender Address</label>
                      <input
                        type="text"
                        value={settings.smtp.fromEmail}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            smtp: { ...settings.smtp, fromEmail: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleSendTestEmail}
                    disabled={testEmailLoading}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5 text-blue-400" />
                    <span>{testEmailLoading ? 'Sending Test...' : 'Send Test Verification Email'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSaveSettings}
                    disabled={settingsSaving}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md shadow-blue-600/30 transition-all disabled:opacity-50"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save SMTP Settings</span>
                  </button>
                </div>

                {testEmailResult && (
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300">
                    {testEmailResult}
                  </div>
                )}
              </div>

              {/* Security: Change Admin Password */}
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                <div className="flex items-center gap-2">
                  <Key className="w-4 h-4 text-purple-400" />
                  <h2 className="text-sm font-bold text-white">Change Admin Master Password</h2>
                </div>

                <form onSubmit={handleChangePassword} className="space-y-3 max-w-md text-xs">
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Current Password</label>
                    <input
                      type="password"
                      required
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">New Password (min 8 chars)</label>
                    <input
                      type="password"
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Confirm New Password</label>
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={passwordLoading}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all disabled:opacity-50"
                  >
                    <Key className="w-3.5 h-3.5" />
                    <span>{passwordLoading ? 'Updating Password...' : 'Update Password'}</span>
                  </button>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
