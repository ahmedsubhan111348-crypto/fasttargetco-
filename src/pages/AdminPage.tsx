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
import { TiltCard } from '../components/TiltCard';
import type { InquiryItem, InquiryPriority, InquiryStatus } from '../types';

const PASSCODE = 'mtw7789@';

const STATUS_LABEL: Record<InquiryStatus, string> = {
  new: 'New Lead',
  contacted: 'Contacted',
  in_progress: 'In Negotiation',
  closed: 'Closed / Won',
};

const STATUS_COLORS: Record<InquiryStatus, string> = {
  new: 'bg-[var(--plat-dim)] text-[var(--plat2)] border-[var(--plat-line)]',
  contacted: 'bg-[var(--card2)] text-[var(--ink)] border-[var(--line-strong)]',
  in_progress: 'bg-[var(--plat-soft)] text-[var(--plat)] border-[var(--plat-line)]',
  closed: 'bg-[var(--em-dim)] text-[var(--em2)] border-[var(--em-line)]',
};

const PRIORITY_COLORS: Record<InquiryPriority, string> = {
  high: 'text-[var(--danger)] bg-[var(--danger-bg)] border-[var(--danger-line)]',
  medium: 'text-[var(--plat2)] bg-[var(--plat-dim)] border-[var(--plat-line)]',
  standard: 'text-[var(--mute)] bg-[var(--card2)] border-[var(--line)]',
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
      <div className="pt-36 pb-28 px-4 flex items-center justify-center min-h-[78vh]">
        <div className="w-full max-w-md zg-glass-strong p-8 sm:p-10 text-center space-y-6">
          <div className="flex justify-center">
            <SquircleIcon size="xl" variant="blue">
              <KeyRound className="w-7 h-7" />
            </SquircleIcon>
          </div>
          <div>
            <div className="text-xs font-bold tracking-wider text-[var(--plat)]">
              Executive Access Portal
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--ink)] mt-1.5 leading-tight">
              FAST TARGET CO <span className="zg-text-grad">INQUIRIES VAULT</span>
            </h1>
            <p className="text-xs text-[var(--mute)] mt-2 leading-relaxed font-medium">
              Enter your executive passcode to access the real-time Firestore CRM &amp; inquiries
              pipeline.
            </p>
          </div>

          <form onSubmit={handleUnlock} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-bold text-[var(--ink)] mb-1.5">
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
                className="zg-input w-full px-4 py-3 text-sm font-medium focus:outline-none"
              />
              {passError && (
                <p className="text-xs font-semibold text-[var(--danger)] mt-1.5">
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
    <div className="pt-28 sm:pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Centered Top Header & Actions */}
        <div className="zg-section-head-tight space-y-5">
          <div className="flex justify-center">
            <SquircleIcon size="lg" variant="blue">
              <ShieldCheck className="w-6 h-6" />
            </SquircleIcon>
          </div>
          <div>
            <div className="zg-kicker">Live Firestore CRM</div>
            <h1 className="zg-hd-page">Inquiries vault &amp; pipeline</h1>
            <p className="zg-hd-intro text-sm sm:text-base">
              Review incoming client proposals, update deal statuses, log executive notes, and
              export filtered reports in real time.
            </p>
          </div>

          {isAdmin && (
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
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
          <div className="zg-glass-strong p-8 sm:p-10 text-center max-w-2xl mx-auto space-y-5">
            <div className="flex justify-center">
              <SquircleIcon size="lg" variant="blue">
                <Lock className="w-6 h-6" />
              </SquircleIcon>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--ink)]">
              Admin Google Verification Required
            </h2>
            <p className="text-sm text-[var(--mute)] leading-relaxed font-medium">
              Your executive passcode is verified. To protect client PII under strict Firestore
              Security Rules, sign in with the authorized administrator account (
              <span className="font-bold text-[var(--plat2)]">{BRAND.primaryEmail}</span>) to stream and
              manage all organization inquiries.
            </p>
            {user && (
              <p className="text-xs text-[var(--plat2)] bg-[var(--plat-dim)] border border-[var(--plat-line)] rounded-full px-4 py-2 inline-block font-medium">
                Currently signed in as <strong>{user.email}</strong>
              </p>
            )}
            {adminAuthError && (
              <p className="text-xs text-[var(--danger)] bg-[var(--danger-bg)] border border-[var(--danger-line)] rounded-2xl px-4 py-2.5 font-semibold">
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
                    if (
                      code !== 'auth/cancelled-popup-request' &&
                      code !== 'auth/popup-closed-by-user'
                    ) {
                      setAdminAuthError(
                        err instanceof Error
                          ? err.message
                          : 'Google sign-in failed. Please try again.'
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
            {/* 4 KPI Summary Glass Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {[
                { label: 'Total Inquiries', value: kpis.total },
                { label: 'New Leads', value: kpis.newLeads },
                { label: 'In Negotiation', value: kpis.inNegotiation },
                { label: 'Closed / Won', value: kpis.closed },
              ].map((kpi, idx) => (
                <TiltCard key={kpi.label} float floatDelay={idx * -1.4} className="p-6">
                  <div className="text-xs font-bold text-[var(--mute)]">{kpi.label}</div>
                  <div className="zg-stat-num mt-2 tabular-nums">{kpi.value}</div>
                </TiltCard>
              ))}
            </div>

            {/* Filters & View Toggle */}
            <div className="zg-glass p-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="w-4 h-4 text-[var(--plat)] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by client name, email, phone, or notes..."
                  className="zg-input w-full pl-11 pr-4 py-2.5 text-sm font-medium focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={serviceFilter}
                  onChange={(e) => setServiceFilter(e.target.value)}
                  aria-label="Filter by service"
                  className="zg-input px-3.5 py-2.5 text-xs font-bold cursor-pointer focus:outline-none"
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
                  className="zg-input px-3.5 py-2.5 text-xs font-bold cursor-pointer focus:outline-none"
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
                  className="zg-input px-3.5 py-2.5 text-xs font-bold cursor-pointer focus:outline-none"
                >
                  <option value="all">All Statuses</option>
                  <option value="new">New Lead</option>
                  <option value="contacted">Contacted</option>
                  <option value="in_progress">In Negotiation</option>
                  <option value="closed">Closed / Won</option>
                </select>

                <div className="flex items-center p-1 rounded-full bg-[var(--card2)] border border-[var(--line)] gap-1">
                  <button
                    type="button"
                    onClick={() => setViewMode('cards')}
                    className={`p-2 rounded-full cursor-pointer transition-all ${
                      viewMode === 'cards'
                        ? 'zg-bg-grad text-[var(--ink-dark)] shadow-xs'
                        : 'text-[var(--mute)] hover:text-[var(--plat2)]'
                    }`}
                    aria-label="Cards view"
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('table')}
                    className={`p-2 rounded-full cursor-pointer transition-all ${
                      viewMode === 'table'
                        ? 'zg-bg-grad text-[var(--ink-dark)] shadow-xs'
                        : 'text-[var(--mute)] hover:text-[var(--plat2)]'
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
              <div className="zg-glass p-12 text-center text-sm font-semibold text-[var(--mute)]">
                Syncing live inquiries from Firestore...
              </div>
            ) : filtered.length === 0 ? (
              <div className="zg-glass p-12 text-center space-y-2">
                <div className="font-display text-xl font-extrabold text-[var(--ink)]">
                  No matching inquiries found
                </div>
                <p className="text-xs font-medium text-[var(--mute)]">
                  Submit an inquiry via the Contact page or click Add Manual Lead above.
                </p>
              </div>
            ) : viewMode === 'cards' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filtered.map((inq) => (
                  <div
                    key={inq.id}
                    className="zg-glass zg-card-lift p-6 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`px-3 py-1 rounded-full text-[11px] font-bold border ${
                            STATUS_COLORS[inq.status]
                          }`}
                        >
                          {STATUS_LABEL[inq.status]}
                        </span>
                        <span
                          className={`px-3 py-1 rounded-full text-[11px] font-bold border uppercase ${
                            PRIORITY_COLORS[inq.priority]
                          }`}
                        >
                          {inq.priority}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-lg font-extrabold text-[var(--ink)] leading-snug">
                          {inq.name}
                        </h3>
                        <div className="text-xs font-medium text-[var(--mute)]">{inq.email}</div>
                        {inq.phone && (
                          <div className="text-xs font-bold text-[var(--plat2)] tabular-nums mt-0.5">
                            {inq.phone}
                          </div>
                        )}
                      </div>

                      <div className="p-3.5 rounded-[18px] bg-[var(--card2)] border border-[var(--line)] space-y-0.5">
                        <div className="text-xs font-bold text-[var(--ink)]">{inq.service}</div>
                        <div className="text-[11px] font-semibold text-[var(--mute)] tabular-nums">
                          {inq.budget}
                        </div>
                      </div>

                      <p className="text-xs text-[var(--mute)] font-medium line-clamp-3 leading-relaxed">
                        {inq.message}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[var(--line)] space-y-3">
                      <select
                        value={inq.status}
                        onChange={(e) =>
                          void handleStatusUpdate(inq.id, e.target.value as InquiryStatus)
                        }
                        className="zg-input w-full px-3.5 py-2 text-xs font-bold cursor-pointer focus:outline-none"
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
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs cursor-pointer zg-chip"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Inspect &amp; Notes
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDelete(inq.id)}
                          className="p-2 rounded-full text-[var(--danger)] bg-[var(--card2)] border border-[var(--line)] hover:bg-[var(--danger-hover)] hover:border-[var(--danger-line)] cursor-pointer transition-colors"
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
              <div className="zg-glass-strong overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[820px]">
                  <thead>
                    <tr className="border-b border-[var(--line)] bg-[var(--card2)] text-xs font-extrabold text-[var(--ink)]">
                      <th className="py-4 px-5">Client</th>
                      <th className="py-4 px-5">Service &amp; Budget</th>
                      <th className="py-4 px-5">Priority</th>
                      <th className="py-4 px-5">Status</th>
                      <th className="py-4 px-5">Created</th>
                      <th className="py-4 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--line)] text-xs">
                    {filtered.map((inq) => (
                      <tr key={inq.id} className="hover:bg-[var(--plat-soft)] transition-colors">
                        <td className="py-4 px-5">
                          <div className="font-bold text-[var(--ink)]">{inq.name}</div>
                          <div className="text-[var(--mute)] font-medium">{inq.email}</div>
                          {inq.phone && (
                            <div className="text-[var(--plat2)] font-semibold tabular-nums">
                              {inq.phone}
                            </div>
                          )}
                        </td>
                        <td className="py-4 px-5">
                          <div className="font-bold text-[var(--ink)]">{inq.service}</div>
                          <div className="text-[var(--mute)] font-medium tabular-nums">
                            {inq.budget}
                          </div>
                        </td>
                        <td className="py-4 px-5">
                          <select
                            value={inq.priority}
                            onChange={(e) =>
                              void handlePriorityUpdate(inq.id, e.target.value as InquiryPriority)
                            }
                            className="zg-input px-2.5 py-1.5 font-bold cursor-pointer focus:outline-none"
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
                            className="zg-input px-2.5 py-1.5 font-bold cursor-pointer focus:outline-none"
                          >
                            <option value="new">New Lead</option>
                            <option value="contacted">Contacted</option>
                            <option value="in_progress">In Negotiation</option>
                            <option value="closed">Closed / Won</option>
                          </select>
                        </td>
                        <td className="py-4 px-5 text-[var(--mute)] font-medium tabular-nums">
                          {inq.createdAt ? inq.createdAt.toLocaleDateString() : '—'}
                        </td>
                        <td className="py-4 px-5 text-right space-x-2 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedInquiry(inq);
                              setNotesDraft(inq.notes);
                            }}
                            className="px-3.5 py-1.5 text-xs cursor-pointer zg-chip"
                          >
                            Inspect
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDelete(inq.id)}
                            className="p-1.5 rounded-full text-[var(--danger)] hover:bg-[var(--danger-hover)] cursor-pointer transition-colors"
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
      {selectedInquiry && (
        <div
          onClick={() => setSelectedInquiry(null)}
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 zg-modal-backdrop"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl zg-glass-strong overflow-hidden max-h-[90vh] flex flex-col"
          >
            <div
              className="p-6 border-b border-[var(--line)] flex items-start justify-between gap-4"
              style={{ background: 'var(--modal-head-bg)' }}
            >
              <div>
                <div className="text-xs font-bold text-[var(--plat)]">
                  {selectedInquiry.service} · {selectedInquiry.budget}
                </div>
                <h2 className="font-display text-2xl font-extrabold text-[var(--ink)] mt-1">
                  {selectedInquiry.name}
                </h2>
                <div className="text-xs font-medium text-[var(--mute)] mt-1">
                  {selectedInquiry.email}
                  {selectedInquiry.phone ? ` · ${selectedInquiry.phone}` : ''}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInquiry(null)}
                aria-label="Close inquiry details"
                className="p-2 rounded-full bg-[var(--card2)] border border-[var(--line)] text-[var(--mute)] hover:text-[var(--plat2)] hover:bg-[var(--plat-dim)] cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              <div className="p-4 rounded-[20px] bg-[var(--card2)] border border-[var(--line)]">
                <div className="text-xs font-bold tracking-wider text-[var(--plat)] mb-1.5">
                  Client Brief / Requirements
                </div>
                <p className="text-sm text-[var(--ink)] font-medium whitespace-pre-wrap leading-relaxed">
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
                <label className="block text-xs font-bold tracking-wider text-[var(--ink)]">
                  Internal Executive Notes
                </label>
                <textarea
                  rows={4}
                  maxLength={4000}
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  placeholder="Record call outcomes, quote pricing, or follow-up schedule..."
                  className="zg-input w-full px-4 py-3 text-sm font-medium focus:outline-none"
                />
                <div className="flex justify-end pt-1">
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
          </div>
        </div>
      )}

      {/* Add Manual Lead Modal */}
      {addModalOpen && (
        <div
          onClick={() => setAddModalOpen(false)}
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 zg-modal-backdrop"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg zg-glass-strong overflow-hidden"
          >
            <div
              className="p-6 border-b border-[var(--line)] flex items-center justify-between"
              style={{ background: 'var(--modal-head-bg)' }}
            >
              <h2 className="font-display text-xl font-extrabold text-[var(--ink)]">
                Add Manual Lead
              </h2>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                aria-label="Close modal"
                className="p-2 rounded-full bg-[var(--card2)] border border-[var(--line)] text-[var(--mute)] hover:text-[var(--plat2)] hover:bg-[var(--plat-dim)] cursor-pointer transition-colors"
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
                  className="zg-input px-3.5 py-2.5 text-sm font-medium focus:outline-none"
                />
                <input
                  type="email"
                  required
                  maxLength={200}
                  value={newLead.email}
                  onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
                  placeholder="Client Email *"
                  className="zg-input px-3.5 py-2.5 text-sm font-medium focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  maxLength={40}
                  value={newLead.phone}
                  onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
                  placeholder="Phone Number"
                  className="zg-input px-3.5 py-2.5 text-sm font-medium focus:outline-none"
                />
                <select
                  value={newLead.priority}
                  onChange={(e) =>
                    setNewLead({ ...newLead, priority: e.target.value as InquiryPriority })
                  }
                  className="zg-input px-3.5 py-2.5 text-sm font-medium cursor-pointer focus:outline-none"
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
                  className="zg-input px-3.5 py-2.5 text-sm font-medium cursor-pointer focus:outline-none"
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
                  className="zg-input px-3.5 py-2.5 text-sm font-medium cursor-pointer focus:outline-none"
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
                className="zg-input w-full px-3.5 py-2.5 text-sm font-medium focus:outline-none"
              />
              <LuxuryButton type="submit" fullWidth disabled={creatingLead}>
                {creatingLead ? 'Saving Lead...' : 'Create Lead in Firestore'}
              </LuxuryButton>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
