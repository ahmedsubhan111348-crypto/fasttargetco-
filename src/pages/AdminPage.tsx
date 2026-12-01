import React, { useEffect, useMemo, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { AnimatePresence, motion } from 'motion/react';
import {
  Download,
  Eye,
  KeyRound,
  LayoutGrid,
  List,
  Lock,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { BRAND, BUDGET_OPTIONS, CORE_SERVICES } from '../data/siteData';
import { LuxuryButton } from '../components/LuxuryButton';
import { SquircleIcon } from '../components/SquircleIcon';
import type { InquiryItem, InquiryPriority, InquiryStatus } from '../types';

const PASSCODE = 'mtw7789@';

const STATUS_LABEL: Record<InquiryStatus, string> = {
  new: 'New Lead',
  contacted: 'Contacted',
  in_progress: 'In Negotiation',
  closed: 'Closed / Won',
};

const STATUS_COLORS: Record<InquiryStatus, string> = {
  new: 'bg-blue-50 text-blue-700 border-blue-200',
  contacted: 'bg-sky-50 text-sky-700 border-sky-200',
  in_progress: 'bg-amber-50 text-amber-800 border-amber-200',
  closed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

const PRIORITY_COLORS: Record<InquiryPriority, string> = {
  high: 'text-rose-700 bg-rose-50 border-rose-200',
  medium: 'text-amber-700 bg-amber-50 border-amber-200',
  standard: 'text-slate-700 bg-slate-100 border-slate-200',
};

export const AdminPage: React.FC = () => {
  const { user, isAdmin, signInWithGoogle, requestAuthBeforeCall } = useAuth();

  const [unlocked, setUnlocked] = useState(false);
  const [passInput, setPassInput] = useState('');
  const [passError, setPassError] = useState(false);
  const [adminSigningIn, setAdminSigningIn] = useState(false);
  const [adminAuthError, setAdminAuthError] = useState<string | null>(null);

  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState('');
  const [serviceFilter, setServiceFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState<'all' | InquiryPriority>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | InquiryStatus>('all');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');

  const [selectedInquiry, setSelectedInquiry] = useState<InquiryItem | null>(null);
  const [notesDraft, setNotesDraft] = useState('');
  const [savingNotes, setSavingNotes] = useState(false);

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newLead, setNewLead] = useState({
    name: '',
    email: '',
    phone: '',
    service: CORE_SERVICES[0].title,
    budget: BUDGET_OPTIONS[2],
    priority: 'medium' as InquiryPriority,
    message: '',
  });
  const [creatingLead, setCreatingLead] = useState(false);

  // Real-time Firestore listener when unlocked AND verified admin
  useEffect(() => {
    if (!unlocked || !isAdmin) {
      setInquiries([]);
      return;
    }

    setLoading(true);
    const q = query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const list: InquiryItem[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            userId: String(data.userId || ''),
            name: String(data.name || ''),
            email: String(data.email || ''),
            phone: String(data.phone || ''),
            service: String(data.service || ''),
            budget: String(data.budget || ''),
            message: String(data.message || ''),
            status: (data.status || 'new') as InquiryStatus,
            priority: (data.priority || 'standard') as InquiryPriority,
            notes: String(data.notes || ''),
            source: (data.source || 'contact_form') as InquiryItem['source'],
            createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : null,
            updatedAt: data.updatedAt?.toDate ? data.updatedAt.toDate() : null,
          };
        });
        setInquiries(list);
        setLoading(false);
      },
      (err) => {
        setLoading(false);
        handleFirestoreError(err, OperationType.LIST, 'inquiries');
      }
    );

    return () => unsub();
  }, [unlocked, isAdmin]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return inquiries.filter((inq) => {
      if (serviceFilter !== 'All' && inq.service !== serviceFilter) return false;
      if (priorityFilter !== 'all' && inq.priority !== priorityFilter) return false;
      if (statusFilter !== 'all' && inq.status !== statusFilter) return false;
      if (term) {
        const hay = `${inq.name} ${inq.email} ${inq.phone} ${inq.service} ${inq.message}`.toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });
  }, [inquiries, search, serviceFilter, priorityFilter, statusFilter]);

  const kpis = useMemo(() => {
    return {
      total: inquiries.length,
      newLeads: inquiries.filter((i) => i.status === 'new').length,
      inNegotiation: inquiries.filter((i) => i.status === 'in_progress' || i.status === 'contacted').length,
      closed: inquiries.filter((i) => i.status === 'closed').length,
    };
  }, [inquiries]);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (passInput.trim() === PASSCODE) {
      setUnlocked(true);
      setPassError(false);
    } else {
      setPassError(true);
    }
  };

  const handleStatusUpdate = async (id: string, nextStatus: InquiryStatus) => {
    try {
      await updateDoc(doc(db, 'inquiries', id), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
      if (selectedInquiry?.id === id) {
        setSelectedInquiry({ ...selectedInquiry, status: nextStatus });
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `inquiries/${id}`);
    }
  };

  const handlePriorityUpdate = async (id: string, nextPriority: InquiryPriority) => {
    try {
      await updateDoc(doc(db, 'inquiries', id), {
        priority: nextPriority,
        updatedAt: serverTimestamp(),
      });
      if (selectedInquiry?.id === id) {
        setSelectedInquiry({ ...selectedInquiry, priority: nextPriority });
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `inquiries/${id}`);
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedInquiry) return;
    setSavingNotes(true);
    try {
      const cleanNotes = notesDraft.trim().slice(0, 4000);
      await updateDoc(doc(db, 'inquiries', selectedInquiry.id), {
        notes: cleanNotes,
        updatedAt: serverTimestamp(),
      });
      setSelectedInquiry({ ...selectedInquiry, notes: cleanNotes });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `inquiries/${selectedInquiry.id}`);
    } finally {
      setSavingNotes(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'inquiries', id));
      if (selectedInquiry?.id === id) {
        setSelectedInquiry(null);
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `inquiries/${id}`);
    }
  };

  const handleCreateManualLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setCreatingLead(true);
    try {
      await addDoc(collection(db, 'inquiries'), {
        userId: user.uid,
        name: newLead.name.trim().slice(0, 120),
        email: newLead.email.trim().slice(0, 200),
        phone: newLead.phone.trim().slice(0, 40),
        service: newLead.service.slice(0, 100),
        budget: newLead.budget.slice(0, 100),
        message: newLead.message.trim().slice(0, 4000),
        status: 'new',
        priority: newLead.priority,
        notes: '',
        source: 'manual_admin',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setAddModalOpen(false);
      setNewLead({
        name: '',
        email: '',
        phone: '',
        service: CORE_SERVICES[0].title,
        budget: BUDGET_OPTIONS[2],
        priority: 'medium',
        message: '',
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'inquiries');
    } finally {
      setCreatingLead(false);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'ID',
      'Name',
      'Email',
      'Phone',
      'Service',
      'Budget',
      'Status',
      'Priority',
      'Message',
      'Notes',
      'Created At',
    ];
    const escape = (val: string) => `"${val.replace(/"/g, '""')}"`;
    const rows = filtered.map((inq) =>
      [
        inq.id,
        inq.name,
        inq.email,
        inq.phone,
        inq.service,
        inq.budget,
        inq.status,
        inq.priority,
        inq.message,
        inq.notes,
        inq.createdAt ? inq.createdAt.toISOString() : '',
      ]
        .map((v) => escape(String(v)))
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fast-target-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!unlocked) {
    return (
      <div className="pt-32 pb-28 px-4 flex items-center justify-center min-h-[75vh]">
        <div className="w-full max-w-md rounded-3xl bg-white border border-slate-200/80 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.12)] p-8 text-center space-y-5">
          <div className="flex justify-center">
            <SquircleIcon size="xl" variant="dark">
              <KeyRound className="w-7 h-7" />
            </SquircleIcon>
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Executive Access Portal
            </div>
            <h1 className="font-display text-2xl font-black text-slate-900 mt-1">
              FAST TARGET CO INQUIRIES VAULT
            </h1>
            <p className="text-xs text-slate-600 mt-1.5">
              Enter your executive passcode to access the real-time Firestore CRM &amp; inquiries
              pipeline.
            </p>
          </div>

          <form onSubmit={handleUnlock} className="space-y-3 text-left">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Executive Passcode
              </label>
              <input
                type="password"
                required
                value={passInput}
                onChange={(e) => {
                  setPassInput(e.target.value);
                  setPassError(false);
                }}
                placeholder="Enter executive passcode"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
              />
              {passError && (
                <p className="text-xs font-semibold text-rose-600 mt-1.5">
                  Incorrect executive passcode. Please verify and try again.
                </p>
              )}
            </div>
            <LuxuryButton type="submit" fullWidth size="lg">
              Unlock Inquiries Vault
            </LuxuryButton>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 sm:pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <SquircleIcon size="lg" variant="dark">
              <ShieldCheck className="w-6 h-6" />
            </SquircleIcon>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-blue-600">
                Live Firestore CRM
              </div>
              <h1 className="font-display text-3xl font-black text-slate-900">
                INQUIRIES VAULT &amp; PIPELINE
              </h1>
            </div>
          </div>

          {isAdmin && (
            <div className="flex flex-wrap items-center gap-2.5">
              <LuxuryButton variant="secondary" size="sm" onClick={handleExportCsv}>
                <span className="inline-flex items-center gap-1.5">
                  <Download className="w-3.5 h-3.5" />
                  Export CSV
                </span>
              </LuxuryButton>
              <LuxuryButton
                size="sm"
                onClick={() => setAddModalOpen(true)}
                squircleIcon={<Plus className="w-3.5 h-3.5" />}
              >
                Add Manual Lead
              </LuxuryButton>
            </div>
          )}
        </div>

        {/* Admin Identity Check Gate for Firestore Security Rules */}
        {!isAdmin ? (
          <div className="rounded-3xl bg-white border border-blue-200 p-8 text-center max-w-2xl mx-auto space-y-4 shadow-lg">
            <div className="flex justify-center">
              <SquircleIcon size="lg" variant="blue">
                <Lock className="w-6 h-6" />
              </SquircleIcon>
            </div>
            <h2 className="font-display text-2xl font-black text-slate-900">
              Admin Google Verification Required
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Your executive passcode is verified. To protect client PII under strict Firestore
              Security Rules, sign in with the authorized administrator account (
              <span className="font-semibold text-slate-900">{BRAND.primaryEmail}</span>) to stream
              and manage all organization inquiries.
            </p>
            {user && (
              <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2 inline-block">
                Currently signed in as <strong>{user.email}</strong>
              </p>
            )}
            {adminAuthError && (
              <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2">
                {adminAuthError}
              </p>
            )}
            <div className="pt-2 flex justify-center">
              <LuxuryButton
                disabled={adminSigningIn}
                onClick={async () => {
                  setAdminAuthError(null);
                  setAdminSigningIn(true);
                  try {
                    await signInWithGoogle();
                  } catch (err) {
                    const code = (err as { code?: string })?.code || '';
                    if (code !== 'auth/cancelled-popup-request' && code !== 'auth/popup-closed-by-user') {
                      setAdminAuthError(
                        err instanceof Error ? err.message : 'Google sign-in failed. Please try again.'
                      );
                    }
                  } finally {
                    setAdminSigningIn(false);
                  }
                }}
                size="lg"
              >
                {adminSigningIn ? 'Signing In...' : 'Sign In with Admin Google Account'}
              </LuxuryButton>
            </div>
          </div>
        ) : (
          <>
            {/* 4 KPI Summary Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Inquiries', value: kpis.total, accent: 'text-slate-900' },
                { label: 'New Leads', value: kpis.newLeads, accent: 'text-blue-600' },
                { label: 'In Negotiation', value: kpis.inNegotiation, accent: 'text-amber-600' },
                { label: 'Closed / Won', value: kpis.closed, accent: 'text-emerald-600' },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs"
                >
                  <div className="text-xs font-semibold text-slate-500">{kpi.label}</div>
                  <div className={`font-display text-3xl font-black mt-1 tabular-nums ${kpi.accent}`}>
                    {kpi.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Filters & View Toggle */}
            <div className="rounded-2xl bg-white border border-slate-200/80 p-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by client name, email, phone, or notes..."
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={serviceFilter}
                  onChange={(e) => setServiceFilter(e.target.value)}
                  aria-label="Filter by service"
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white"
                >
                  <option value="All">All Services</option>
                  {CORE_SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>

                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value as 'all' | InquiryPriority)}
                  aria-label="Filter by priority"
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white"
                >
                  <option value="all">All Priorities</option>
                  <option value="high">High Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="standard">Standard</option>
                </select>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'all' | InquiryStatus)}
                  aria-label="Filter by status"
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white"
                >
                  <option value="all">All Statuses</option>
                  <option value="new">New Lead</option>
                  <option value="contacted">Contacted</option>
                  <option value="in_progress">In Negotiation</option>
                  <option value="closed">Closed / Won</option>
                </select>

                <div className="flex items-center p-1 rounded-xl bg-slate-100">
                  <button
                    type="button"
                    onClick={() => setViewMode('cards')}
                    className={`p-1.5 rounded-lg cursor-pointer ${
                      viewMode === 'cards' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-500'
                    }`}
                    aria-label="Cards view"
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('table')}
                    className={`p-1.5 rounded-lg cursor-pointer ${
                      viewMode === 'table' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-500'
                    }`}
                    aria-label="Table view"
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Content Area */}
            {loading ? (
              <div className="p-12 text-center text-sm text-slate-500 bg-white rounded-3xl border border-slate-200">
                Syncing live inquiries from Firestore...
              </div>
            ) : filtered.length === 0 ? (
              <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 space-y-2">
                <div className="font-display text-lg font-bold text-slate-900">
                  No matching inquiries found
                </div>
                <p className="text-xs text-slate-500">
                  Submit an inquiry via the Contact page or click Add Manual Lead above.
                </p>
              </div>
            ) : viewMode === 'cards' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filtered.map((inq) => (
                  <div
                    key={inq.id}
                    className="rounded-3xl bg-white border border-slate-200/80 p-6 flex flex-col justify-between gap-4 shadow-xs hover:shadow-md transition-shadow"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                            STATUS_COLORS[inq.status]
                          }`}
                        >
                          {STATUS_LABEL[inq.status]}
                        </span>
                        <span
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border uppercase ${
                            PRIORITY_COLORS[inq.priority]
                          }`}
                        >
                          {inq.priority}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-lg font-extrabold text-slate-900">
                          {inq.name}
                        </h3>
                        <div className="text-xs text-slate-500">{inq.email}</div>
                        {inq.phone && (
                          <div className="text-xs font-semibold text-blue-600 tabular-nums mt-0.5">
                            {inq.phone}
                          </div>
                        )}
                      </div>

                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                        <div className="text-xs font-bold text-slate-800">{inq.service}</div>
                        <div className="text-[11px] text-slate-500 tabular-nums">{inq.budget}</div>
                      </div>

                      <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                        {inq.message}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 space-y-3">
                      <select
                        value={inq.status}
                        onChange={(e) =>
                          void handleStatusUpdate(inq.id, e.target.value as InquiryStatus)
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white"
                      >
                        <option value="new">New Lead</option>
                        <option value="contacted">Contacted</option>
                        <option value="in_progress">In Negotiation</option>
                        <option value="closed">Closed / Won</option>
                      </select>

                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedInquiry(inq);
                            setNotesDraft(inq.notes);
                          }}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-blue-50 text-blue-700 text-xs font-bold hover:bg-blue-100 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Inspect &amp; Notes
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDelete(inq.id)}
                          className="p-2 rounded-xl text-rose-600 hover:bg-rose-50 cursor-pointer"
                          aria-label="Delete inquiry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-3xl bg-white border border-slate-200/80 overflow-x-auto shadow-xs">
                <table className="w-full text-left border-collapse min-w-[820px]">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-600">
                      <th className="py-3.5 px-5">Client</th>
                      <th className="py-3.5 px-5">Service &amp; Budget</th>
                      <th className="py-3.5 px-5">Priority</th>
                      <th className="py-3.5 px-5">Status</th>
                      <th className="py-3.5 px-5">Created</th>
                      <th className="py-3.5 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {filtered.map((inq) => (
                      <tr key={inq.id} className="hover:bg-slate-50/70">
                        <td className="py-4 px-5">
                          <div className="font-bold text-slate-900">{inq.name}</div>
                          <div className="text-slate-500">{inq.email}</div>
                          {inq.phone && <div className="text-blue-600 tabular-nums">{inq.phone}</div>}
                        </td>
                        <td className="py-4 px-5">
                          <div className="font-semibold text-slate-900">{inq.service}</div>
                          <div className="text-slate-500 tabular-nums">{inq.budget}</div>
                        </td>
                        <td className="py-4 px-5">
                          <select
                            value={inq.priority}
                            onChange={(e) =>
                              void handlePriorityUpdate(inq.id, e.target.value as InquiryPriority)
                            }
                            className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white font-semibold"
                          >
                            <option value="high">High</option>
                            <option value="medium">Medium</option>
                            <option value="standard">Standard</option>
                          </select>
                        </td>
                        <td className="py-4 px-5">
                          <select
                            value={inq.status}
                            onChange={(e) =>
                              void handleStatusUpdate(inq.id, e.target.value as InquiryStatus)
                            }
                            className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white font-semibold"
                          >
                            <option value="new">New Lead</option>
                            <option value="contacted">Contacted</option>
                            <option value="in_progress">In Negotiation</option>
                            <option value="closed">Closed / Won</option>
                          </select>
                        </td>
                        <td className="py-4 px-5 text-slate-500 tabular-nums">
                          {inq.createdAt ? inq.createdAt.toLocaleDateString() : '—'}
                        </td>
                        <td className="py-4 px-5 text-right space-x-2">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedInquiry(inq);
                              setNotesDraft(inq.notes);
                            }}
                            className="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 font-bold hover:bg-blue-100 cursor-pointer"
                          >
                            Inspect
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDelete(inq.id)}
                            className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                            aria-label="Delete inquiry"
                          >
                            <Trash2 className="w-4 h-4 inline" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>

      {/* Detailed Inspection Modal with Internal Notes */}
      <AnimatePresence>
        {selectedInquiry && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedInquiry(null)}
            className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="p-6 border-b border-slate-100 flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold text-blue-600">
                    {selectedInquiry.service} · {selectedInquiry.budget}
                  </div>
                  <h2 className="font-display text-2xl font-black text-slate-900 mt-0.5">
                    {selectedInquiry.name}
                  </h2>
                  <div className="text-xs text-slate-500 mt-1">
                    {selectedInquiry.email}
                    {selectedInquiry.phone ? ` · ${selectedInquiry.phone}` : ''}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedInquiry(null)}
                  className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto space-y-5">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Client Brief / Requirements
                  </div>
                  <p className="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
                    {selectedInquiry.message}
                  </p>
                </div>

                {selectedInquiry.phone && (
                  <div className="flex flex-wrap gap-2">
                    <LuxuryButton
                      size="sm"
                      onClick={() =>
                        void requestAuthBeforeCall({
                          desk: 'UAE Desk',
                          phoneNumber: selectedInquiry.phone,
                          href: `tel:${selectedInquiry.phone}`,
                        })
                      }
                      squircleIcon={<Phone className="w-3.5 h-3.5" />}
                    >
                      Call Client ({selectedInquiry.phone})
                    </LuxuryButton>
                  </div>
                )}

                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Internal Executive Notes
                  </label>
                  <textarea
                    rows={4}
                    maxLength={4000}
                    value={notesDraft}
                    onChange={(e) => setNotesDraft(e.target.value)}
                    placeholder="Record call outcomes, quote pricing, or follow-up schedule..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                  />
                  <div className="flex justify-end">
                    <LuxuryButton
                      size="sm"
                      disabled={savingNotes}
                      onClick={() => void handleSaveNotes()}
                    >
                      {savingNotes ? 'Saving...' : 'Save Notes to Firestore'}
                    </LuxuryButton>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Manual Lead Modal */}
      <AnimatePresence>
        {addModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAddModalOpen(false)}
            className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="font-display text-xl font-black text-slate-900">
                  Add Manual Lead
                </h2>
                <button
                  type="button"
                  onClick={() => setAddModalOpen(false)}
                  className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleCreateManualLead} className="p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    maxLength={120}
                    value={newLead.name}
                    onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                    placeholder="Client Name *"
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                  <input
                    type="email"
                    required
                    maxLength={200}
                    value={newLead.email}
                    onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
                    placeholder="Client Email *"
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    maxLength={40}
                    value={newLead.phone}
                    onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
                    placeholder="Phone Number"
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                  <select
                    value={newLead.priority}
                    onChange={(e) =>
                      setNewLead({ ...newLead, priority: e.target.value as InquiryPriority })
                    }
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    <option value="high">High Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="standard">Standard</option>
                  </select>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <select
                    value={newLead.service}
                    onChange={(e) => setNewLead({ ...newLead, service: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    {CORE_SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                  <select
                    value={newLead.budget}
                    onChange={(e) => setNewLead({ ...newLead, budget: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    {BUDGET_OPTIONS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  required
                  rows={3}
                  maxLength={4000}
                  value={newLead.message}
                  onChange={(e) => setNewLead({ ...newLead, message: e.target.value })}
                  placeholder="Lead requirements or call summary *"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
                <LuxuryButton type="submit" fullWidth disabled={creatingLead}>
                  {creatingLead ? 'Saving Lead...' : 'Create Lead in Firestore'}
                </LuxuryButton>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
