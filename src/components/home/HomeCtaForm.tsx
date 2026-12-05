import React, { useEffect, useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { CheckCircle2, Lock, MessageCircle, Phone, Send, ShieldCheck } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../../firebase';
import { useAuth } from '../../context/AuthContext';
import { BRAND, CORE_SERVICES } from '../../data/siteData';
import { IMAGE_CONFIG } from '../../data/imageConfig';
import { WHATSAPP_LINKS } from '../../data/upgradeData';
import { LuxuryButton } from '../LuxuryButton';
import { PhotoFrame } from '../PhotoFrame';

/**
 * Final CTA banner featuring the twilight Dubai skyline office photograph
 * and an embedded quick contact form wired directly into fast-target-co Firestore.
 */
export const HomeCtaForm: React.FC = () => {
  const { user, profile, openAuthModal, requestAuthBeforeCall } = useAuth();

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [service, setService] = useState(CORE_SERVICES[0].title);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [pendingAutoSubmit, setPendingAutoSubmit] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user || profile) {
      setName((prev) => prev || profile?.fullName || user?.displayName || '');
      setContact((prev) => prev || profile?.phone || user?.phoneNumber || profile?.email || user?.email || '');
    }
  }, [user, profile]);

  const saveQuickInquiry = async (uid: string) => {
    setSubmitting(true);
    setError(null);
    const trimmedContact = contact.trim();
    const isEmail = trimmedContact.includes('@');
    const safeEmail = (
      (isEmail ? trimmedContact : '') ||
      profile?.email ||
      user?.email ||
      'client@fasttarget.co'
    ).slice(0, 200);
    const safePhone = (!isEmail ? trimmedContact : profile?.phone || '').slice(0, 40);

    try {
      const ref = await addDoc(collection(db, 'inquiries'), {
        userId: uid,
        name: (name.trim() || profile?.fullName || user?.displayName || 'Client').slice(0, 120),
        email: safeEmail,
        phone: safePhone,
        service: service.slice(0, 100),
        budget: 'Quick Review Request',
        message: message.trim().slice(0, 4000),
        status: 'new',
        priority: service === 'General Trading' ? 'high' : 'medium',
        notes: 'Submitted from Home page Get Started form.',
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

  useEffect(() => {
    if (user && pendingAutoSubmit && message.trim().length > 0) {
      setPendingAutoSubmit(false);
      void saveQuickInquiry(user.uid);
    }
  }, [user, pendingAutoSubmit]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmittedId(null);

    if (!message.trim()) {
      setError('Tell us briefly what you need so our desk can prepare a clear reply.');
      return;
    }

    if (!user) {
      setPendingAutoSubmit(true);
      openAuthModal(
        'signin',
        'Sign in or create a quick account to save your inquiry directly to FAST TARGET CO.'
      );
      return;
    }

    await saveQuickInquiry(user.uid);
  };

  return (
    <div className="zg-glass-strong overflow-hidden p-5 sm:p-8 lg:p-10 space-y-8">
      {/* Panoramic Dusk Skyline Photo Banner */}
      <div className="relative">
        <PhotoFrame
          asset={IMAGE_CONFIG.banner.dubaiSkyline}
          aspectClass="h-48 sm:h-64 lg:h-72"
          caption="Dubai UAE · Islamabad / Lahore"
          secondaryTag="Replies in < 24h"
        />
      </div>

      {/* Centered Shine Heading & Intro */}
      <div className="zg-section-head-tight">
        <div className="zg-kicker inline-flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Free Project &amp; Trade Review</span>
        </div>
        <h2 className="zg-hd">Ready to move your business forward?</h2>
        <p className="zg-hd-intro text-sm sm:text-base">
          Send a quick message below and our Dubai or Pakistan directors will reply within 24 hours
          with a clear scope, timeline, and honest pricing.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start text-left">
        {/* Embedded Working Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
          {!user && (
            <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-[18px] bg-[var(--card2)] border border-[var(--line)] text-xs text-[var(--mute)] font-medium">
              <span className="inline-flex items-center gap-2 text-[var(--ink)] font-bold">
                <Lock className="w-3.5 h-3.5 text-[var(--plat)]" />
                Quick sign-in requested when you send to keep your inquiry private.
              </span>
              <button
                type="button"
                onClick={() => openAuthModal('signin')}
                className="text-[var(--plat2)] font-extrabold hover:underline cursor-pointer"
              >
                Sign in now
              </button>
            </div>
          )}

          {submittedId && (
            <div className="p-4 rounded-[20px] bg-[var(--em-dim)] border border-[var(--em-line)] flex items-start gap-2.5 text-xs text-[var(--ink)]">
              <CheckCircle2 className="w-4 h-4 text-[var(--em2)] shrink-0 mt-0.5" />
              <div>
                <div className="font-extrabold">Inquiry saved to our executive desk</div>
                <div className="mt-0.5 text-[var(--ink-soft)]">
                  Reference: <span className="font-mono font-bold text-[var(--em2)]">{submittedId}</span>
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="p-3.5 rounded-[18px] bg-[var(--danger-bg)] border border-[var(--danger-line)] text-xs font-semibold text-[var(--danger)]">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="home-cta-name" className="block text-xs font-bold text-[var(--ink)] mb-1">
                Your Name *
              </label>
              <input
                id="home-cta-name"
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
              <label
                htmlFor="home-cta-contact"
                className="block text-xs font-bold text-[var(--ink)] mb-1"
              >
                Phone, WhatsApp or Email *
              </label>
              <input
                id="home-cta-contact"
                type="text"
                required
                maxLength={160}
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="+971 50 000 0000 or email"
                className="zg-input w-full px-4 py-3 text-sm font-medium focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="home-cta-service" className="block text-xs font-bold text-[var(--ink)] mb-1">
              What can we help with?
            </label>
            <select
              id="home-cta-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="zg-input w-full px-4 py-3 text-sm font-medium cursor-pointer focus:outline-none"
            >
              {CORE_SERVICES.map((svc) => (
                <option key={svc.id} value={svc.title}>
                  {svc.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="home-cta-message" className="block text-xs font-bold text-[var(--ink)] mb-1">
              Short Brief *
            </label>
            <textarea
              id="home-cta-message"
              required
              rows={3}
              maxLength={4000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share what you want to launch, improve, or source..."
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
              ? 'Sending Inquiry...'
              : user
                ? 'Send Inquiry to Executive Desk'
                : 'Sign In & Send Inquiry'}
          </LuxuryButton>
        </form>

        {/* Direct Desk Shortcuts */}
        <div className="lg:col-span-5 zg-glass-tint p-6 space-y-4">
          <div className="text-xs font-bold text-[var(--plat)]">Prefer a direct conversation?</div>
          <h3 className="font-display text-xl font-extrabold text-[var(--ink)] leading-snug">
            Talk straight to our UAE or Pakistan desk
          </h3>
          <p className="text-xs text-[var(--mute)] leading-relaxed font-medium">
            Every message is answered by a senior team member—never an outsourced script. Mutual NDA
            available before sharing confidential files.
          </p>

          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={() =>
                void requestAuthBeforeCall({
                  desk: 'UAE Desk',
                  phoneNumber: BRAND.uaePhone,
                  href: BRAND.uaePhoneHref,
                })
              }
              className="w-full p-3.5 rounded-[18px] bg-[var(--card2)] border border-[var(--line)] hover:bg-[var(--plat-dim)] hover:border-[var(--plat-line)] flex items-center justify-between gap-2 text-left transition-all cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[var(--ink)]">
                <Phone className="w-4 h-4 text-[var(--plat)]" />
                Call UAE Desk
              </span>
              <span className="text-xs font-bold text-[var(--plat2)] tabular-nums">{BRAND.uaePhone}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                void requestAuthBeforeCall({
                  desk: 'Pakistan Desk',
                  phoneNumber: BRAND.pakistanPhone,
                  href: BRAND.pakistanPhoneHref,
                })
              }
              className="w-full p-3.5 rounded-[18px] bg-[var(--card2)] border border-[var(--line)] hover:bg-[var(--plat-dim)] hover:border-[var(--plat-line)] flex items-center justify-between gap-2 text-left transition-all cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[var(--ink)]">
                <Phone className="w-4 h-4 text-[var(--em2)]" />
                Call Pakistan Desk
              </span>
              <span className="text-xs font-bold text-[var(--em2)] tabular-nums">
                {BRAND.pakistanPhone}
              </span>
            </button>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <a
                href={WHATSAPP_LINKS.uae}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-full bg-[var(--em-dim)] border border-[var(--em-line)] text-[var(--em2)] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 hover:bg-[var(--em-dim-hover)] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp UAE</span>
              </a>
              <a
                href={WHATSAPP_LINKS.pakistan}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-full bg-[var(--em-dim)] border border-[var(--em-line)] text-[var(--em2)] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 hover:bg-[var(--em-dim-hover)] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp PK</span>
              </a>
            </div>
          </div>

          <div className="pt-2 border-t border-[var(--line)] text-[11px] font-semibold text-[var(--mute)]">
            Email: <a href={`mailto:${BRAND.primaryEmail}`} className="text-[var(--plat2)] font-bold hover:underline">{BRAND.primaryEmail}</a>
          </div>
        </div>
      </div>
    </div>
  );
};
