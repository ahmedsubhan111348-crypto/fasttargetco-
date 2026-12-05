import React, { useEffect, useState } from 'react';
import {
  addDoc,
  collection,
  onSnapshot,
  query,
  serverTimestamp,
  where,
} from 'firebase/firestore';
import {
  Building2,
  CheckCircle2,
  Clock,
  Lock,
  Mail,
  Phone,
  Send,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { BRAND, BUDGET_OPTIONS, CORE_SERVICES } from '../data/siteData';
import { LuxuryButton } from '../components/LuxuryButton';
import { SquircleIcon } from '../components/SquircleIcon';
import { TiltCard } from '../components/TiltCard';
import type { InquiryItem, InquiryPriority } from '../types';

interface ContactPageProps {
  preselectedService?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({ preselectedService }) => {
  const { user, profile, openAuthModal, requestAuthBeforeCall } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(preselectedService || CORE_SERVICES[0].title);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[2]);
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [pendingAutoSubmit, setPendingAutoSubmit] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [myInquiries, setMyInquiries] = useState<InquiryItem[]>([]);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  // Auto-fill signed-in user's name, email, and phone when available
  useEffect(() => {
    if (user || profile) {
      setName((prev) => prev || profile?.fullName || user?.displayName || '');
      setEmail((prev) => prev || profile?.email || user?.email || '');
      setPhone((prev) => prev || profile?.phone || user?.phoneNumber || '');
    }
  }, [user, profile]);

  // Subscribe to the signed-in client's own inquiries
  useEffect(() => {
    if (!user) {
      setMyInquiries([]);
      return;
    }

    const q = query(collection(db, 'inquiries'), where('userId', '==', user.uid));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const rows: InquiryItem[] = snap.docs.map((d) => {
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
            status: (data.status || 'new') as InquiryItem['status'],
            priority: (data.priority || 'standard') as InquiryPriority,
            notes: String(data.notes || ''),
            source: (data.source || 'contact_form') as InquiryItem['source'],
            createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : null,
            updatedAt: data.updatedAt?.toDate ? data.updatedAt.toDate() : null,
          };
        });
        rows.sort((a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0));
        setMyInquiries(rows);
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'inquiries');
      }
    );

    return () => unsub();
  }, [user]);

  const derivePriority = (selectedBudget: string): InquiryPriority => {
    if (
      selectedBudget.includes('$35,000+') ||
      selectedBudget.includes('General Trading') ||
      selectedBudget.includes('$15,000')
    ) {
      return 'high';
    }
    if (selectedBudget.includes('$5,000')) {
      return 'medium';
    }
    return 'standard';
  };

  const submitInquiryToFirestore = async (uid: string) => {
    setSubmitting(true);
    setFormError(null);
    const safeName = (name.trim() || profile?.fullName || user?.displayName || 'Client').slice(0, 120);
    const safeEmail = (email.trim() || profile?.email || user?.email || 'client@fasttarget.co').slice(
      0,
      200
    );
    const safePhone = (phone.trim() || profile?.phone || '').slice(0, 40);
    const safeService = service.trim().slice(0, 100);
    const safeBudget = budget.trim().slice(0, 100);
    const safeMessage = message.trim().slice(0, 4000);

    try {
      const ref = await addDoc(collection(db, 'inquiries'), {
        userId: uid,
        name: safeName,
        email: safeEmail,
        phone: safePhone,
        service: safeService,
        budget: safeBudget,
        message: safeMessage,
        status: 'new',
        priority: derivePriority(safeBudget),
        notes: '',
        source: 'contact_form',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSubmittedId(ref.id);
      setMessage('');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'inquiries');
    } finally {
      setSubmitting(false);
    }
  };

  // Auto-complete pending inquiry submission right after user signs in/up
  useEffect(() => {
    if (user && pendingAutoSubmit && message.trim().length > 0) {
      setPendingAutoSubmit(false);
      void submitInquiryToFirestore(user.uid);
    }
  }, [user, pendingAutoSubmit]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmittedId(null);

    if (!message.trim()) {
      setFormError('Please describe your project goals or general trading requirements.');
      return;
    }

    if (!user) {
      setPendingAutoSubmit(true);
      openAuthModal(
        'signin',
        'Please sign in or create an account to submit your proposal request to FAST TARGET CO.'
      );
      return;
    }

    if (!name.trim() || !email.trim()) {
      setFormError('Please ensure your full name and email address are filled in.');
      return;
    }

    await submitInquiryToFirestore(user.uid);
  };

  return (
    <div className="pt-28 sm:pt-36 pb-20 space-y-16">
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="zg-section-head-tight mb-12">
            <div className="zg-kicker">Start a Conversation</div>
            <h1 className="zg-hd-page">Project consultation &amp; proposal request</h1>
            <p className="zg-hd-intro text-base sm:text-lg">
              Submit your scope for digital engineering or general trading procurement, or speak
              directly with our Dubai UAE and Pakistan regional desks.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Glass Proposal Form */}
            <div className="lg:col-span-7 space-y-6">
              <div className="zg-glass-strong p-6 sm:p-9">
                {/* Inline Auth Status Banner */}
                {user ? (
                  <div className="mb-6 rounded-[22px] bg-[var(--em-dim)] border border-[var(--em-line)] p-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <SquircleIcon size="sm" variant="emerald">
                        <UserCheck className="w-4 h-4" />
                      </SquircleIcon>
                      <div>
                        <div className="text-xs font-bold text-[var(--ink)]">
                          Signed in as {profile?.fullName || user.displayName || user.email}
                        </div>
                        <div className="text-[11px] font-medium text-[var(--ink-soft)]">
                          Your contact details are synced and your inquiry will be saved to your
                          client record.
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div
                    className="mb-6 rounded-[22px] border border-[var(--plat-line)] p-4 flex flex-wrap items-center justify-between gap-3"
                    style={{ background: 'var(--card-tint)' }}
                  >
                    <div className="flex items-center gap-3">
                      <SquircleIcon size="sm" variant="blue">
                        <Lock className="w-4 h-4" />
                      </SquircleIcon>
                      <div>
                        <div className="text-xs font-bold text-[var(--ink)]">
                          Account Verification Required Before Submission
                        </div>
                        <div className="text-[11px] font-medium text-[var(--mute)]">
                          Sign in or create a free client account to submit inquiries and unlock
                          direct desk calls.
                        </div>
                      </div>
                    </div>
                    <LuxuryButton
                      size="sm"
                      onClick={() =>
                        openAuthModal(
                          'signin',
                          'Sign in or create an account to auto-fill your profile and submit your project inquiry.'
                        )
                      }
                    >
                      Sign In / Sign Up
                    </LuxuryButton>
                  </div>
                )}

                {submittedId && (
                  <div className="mb-6 rounded-[22px] bg-[var(--em-dim)] border border-[var(--em-line)] p-4 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--em2)] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold text-[var(--ink)]">
                        Inquiry Saved &amp; Routed to Executive Desk
                      </div>
                      <p className="text-xs text-[var(--ink-soft)] mt-1 font-medium">
                        Reference ID:{' '}
                        <span className="font-mono font-bold text-[var(--em2)]">{submittedId}</span>.
                        Our Dubai &amp; Pakistan directors will respond within 24 hours.
                      </p>
                    </div>
                  </div>
                )}

                {formError && (
                  <div className="mb-6 rounded-[22px] bg-[var(--danger-bg)] border border-[var(--danger-line)] p-4 text-xs font-semibold text-[var(--danger)]">
                    {formError}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[var(--ink)] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={120}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Tariq Al-Mansoor"
                        className="zg-input w-full px-4 py-3 text-sm font-medium focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[var(--ink)] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        maxLength={200}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="zg-input w-full px-4 py-3 text-sm font-medium focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[var(--ink)] mb-1.5">
                        Phone / WhatsApp Number
                      </label>
                      <input
                        type="tel"
                        maxLength={40}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+971 50 000 0000"
                        className="zg-input w-full px-4 py-3 text-sm font-medium focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[var(--ink)] mb-1.5">
                        Service Requirement *
                      </label>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="zg-input w-full px-4 py-3 text-sm font-medium focus:outline-none cursor-pointer"
                      >
                        {CORE_SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* 6 Budget Pills */}
                  <div>
                    <label className="block text-xs font-bold text-[var(--ink)] mb-2">
                      Estimated Budget / Trade Volume *
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {BUDGET_OPTIONS.map((opt) => {
                        const active = budget === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setBudget(opt)}
                            className={`px-3 py-2.5 text-xs text-center cursor-pointer zg-chip ${
                              active ? 'zg-chip-active' : ''
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[var(--ink)] mb-1.5">
                      Project Goals / Details *
                    </label>
                    <textarea
                      required
                      rows={5}
                      maxLength={4000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your timeline, target deliverables, or commodity specifications..."
                      className="zg-input w-full px-4 py-3 text-sm font-medium focus:outline-none"
                    />
                  </div>

                  <LuxuryButton
                    type="submit"
                    variant="hot"
                    size="lg"
                    fullWidth
                    disabled={submitting}
                    squircleIcon={<Send className="w-3.5 h-3.5" />}
                  >
                    {submitting
                      ? 'Submitting Inquiry...'
                      : user
                        ? 'Submit Consultation Request'
                        : 'Sign In & Submit Proposal Request'}
                  </LuxuryButton>
                </form>
              </div>

              {/* Client's Own Submitted Inquiries */}
              {user && myInquiries.length > 0 && (
                <div className="zg-glass p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-extrabold text-[var(--ink)]">
                      Your Submitted Inquiries
                    </h3>
                    <span className="px-3 py-1 rounded-full bg-[var(--card2)] border border-[var(--plat-line)] text-xs font-bold text-[var(--plat2)] tabular-nums">
                      {myInquiries.length} {myInquiries.length === 1 ? 'Record' : 'Records'}
                    </span>
                  </div>
                  <div className="space-y-3">
                    {myInquiries.map((inq) => (
                      <div
                        key={inq.id}
                        className="p-4 rounded-[20px] bg-[var(--card2)] border border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      >
                        <div>
                          <div className="text-sm font-bold text-[var(--ink)]">{inq.service}</div>
                          <div className="text-xs font-medium text-[var(--mute)] mt-0.5">
                            {inq.budget} ·{' '}
                            {inq.createdAt ? inq.createdAt.toLocaleDateString() : 'Just now'}
                          </div>
                        </div>
                        <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--em2)]">
                          Status: {inq.status.replace('_', ' ')}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right: Floating Regional Desk Cards + Obsidian Glass 24/7 Client Assurance */}
            <div className="lg:col-span-5 space-y-5">
              {/* UAE Operations Desk Card */}
              <TiltCard float floatDelay={-0.8} className="p-7">
                <div className="flex items-start justify-between gap-4">
                  <SquircleIcon size="md" variant="blue">
                    <Building2 className="w-5 h-5" />
                  </SquircleIcon>
                  <span className="text-xs font-bold text-[var(--plat)] text-right">
                    Regional Operations &amp; Trade Hub
                  </span>
                </div>
                <h2 className="font-display text-2xl font-extrabold text-[var(--ink)] mt-4">
                  UAE Operations Desk
                </h2>
                <p className="text-xs font-semibold text-[var(--mute)] mt-1">
                  Dubai, United Arab Emirates
                </p>

                <div className="mt-4 space-y-2 text-sm text-[var(--ink)]">
                  <div className="flex items-center gap-2 font-bold tabular-nums">
                    <Phone className="w-4 h-4 text-[var(--plat)]" />
                    <span>{BRAND.uaePhone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[var(--mute)]">
                    <Mail className="w-4 h-4 text-[var(--plat)] shrink-0" />
                    <span className="break-all">
                      {BRAND.uaeEmail} · {BRAND.primaryEmail}
                    </span>
                  </div>
                </div>

                <div className="mt-5">
                  <LuxuryButton
                    fullWidth
                    onClick={() =>
                      void requestAuthBeforeCall({
                        desk: 'UAE Desk',
                        phoneNumber: BRAND.uaePhone,
                        href: BRAND.uaePhoneHref,
                      })
                    }
                    squircleIcon={<Phone className="w-3.5 h-3.5" />}
                  >
                    Call UAE Desk
                  </LuxuryButton>
                </div>
              </TiltCard>

              {/* Pakistan Tech Desk Card */}
              <TiltCard float floatDelay={-2.6} className="p-7">
                <div className="flex items-start justify-between gap-4">
                  <SquircleIcon size="md" variant="emerald">
                    <Building2 className="w-5 h-5" />
                  </SquircleIcon>
                  <span className="text-xs font-bold text-[var(--em2)] text-right">
                    Digital Engineering &amp; Tech Studio
                  </span>
                </div>
                <h2 className="font-display text-2xl font-extrabold text-[var(--ink)] mt-4">
                  Pakistan Tech Desk
                </h2>
                <p className="text-xs font-semibold text-[var(--mute)] mt-1">
                  Islamabad / Lahore, Pakistan
                </p>

                <div className="mt-4 space-y-2 text-sm text-[var(--ink)]">
                  <div className="flex items-center gap-2 font-bold tabular-nums">
                    <Phone className="w-4 h-4 text-[var(--em2)]" />
                    <span>{BRAND.pakistanPhone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[var(--mute)]">
                    <Mail className="w-4 h-4 text-[var(--em2)] shrink-0" />
                    <span className="break-all">
                      {BRAND.pakistanEmail} · {BRAND.primaryEmail}
                    </span>
                  </div>
                </div>

                <div className="mt-5">
                  <LuxuryButton
                    variant="emerald"
                    fullWidth
                    onClick={() =>
                      void requestAuthBeforeCall({
                        desk: 'Pakistan Desk',
                        phoneNumber: BRAND.pakistanPhone,
                        href: BRAND.pakistanPhoneHref,
                      })
                    }
                    squircleIcon={<Phone className="w-3.5 h-3.5" />}
                  >
                    Call Pakistan Desk
                  </LuxuryButton>
                </div>
              </TiltCard>

              {/* 24/7 Client Assurance Card */}
              <div className="zg-glass-tint p-7 space-y-4">
                <div className="flex items-center gap-3.5">
                  <SquircleIcon size="md" variant="glow">
                    <ShieldCheck className="w-5 h-5" />
                  </SquircleIcon>
                  <div>
                    <div className="text-xs font-bold text-[var(--plat)]">24/7 Client Assurance</div>
                    <h3 className="font-display text-lg font-extrabold text-[var(--ink)] mt-0.5">
                      DIRECT EXECUTIVE RESPONSE
                    </h3>
                  </div>
                </div>
                <p className="text-xs text-[var(--mute)] leading-relaxed font-medium">
                  Every inquiry is reviewed directly by our UAE &amp; Pakistan leadership desks.
                  All client communications and commercial specifications remain strictly
                  confidential under mutual NDA readiness.
                </p>
                <div className="flex items-center gap-2 text-xs font-bold text-[var(--em2)]">
                  <Clock className="w-4 h-4" />
                  <span>Average Response SLA: Under 4 Business Hours</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
