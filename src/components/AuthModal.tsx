import React, { useState } from 'react';
import {
  AlertCircle,
  Building2,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { SquircleIcon } from './SquircleIcon';
import { LuxuryButton } from './LuxuryButton';
import { CompanyLogo } from './CompanyLogo';

export const AuthModal: React.FC = () => {
  const {
    authModalOpen,
    authMode,
    authGateReason,
    closeAuthModal,
    setAuthMode,
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
  } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showProviderSetupTip, setShowProviderSetupTip] = useState(false);

  if (!authModalOpen) return null;

  const resetFeedback = () => {
    setErrorMsg(null);
    setShowProviderSetupTip(false);
  };

  const handleModeChange = (mode: 'signin' | 'signup') => {
    resetFeedback();
    setAuthMode(mode);
  };

  const mapAuthError = (err: unknown): string => {
    const code = (err as { code?: string })?.code || '';
    if (code === 'auth/operation-not-allowed') {
      setShowProviderSetupTip(true);
      return 'Email/Password sign-in is not enabled yet in Firebase Console. Use Google Sign-In below, or enable Email/Password under Authentication → Sign-in method.';
    }
    if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
      return 'Invalid email or password. Please verify your credentials or switch to Sign Up.';
    }
    if (code === 'auth/email-already-in-use') {
      return 'An account with this email already exists. Please switch to Sign In.';
    }
    if (code === 'auth/weak-password') {
      return 'Password must be at least 6 characters long.';
    }
    if (code === 'auth/unauthorized-domain') {
      return `Domain "${window.location.hostname}" is not authorized yet in your fast-target-co Firebase project. Add it under Authentication → Settings → Authorized domains.`;
    }
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
      return 'Google sign-in popup was closed before completion.';
    }
    return err instanceof Error ? err.message : 'Authentication failed. Please try again.';
  };

  const handleGoogle = async () => {
    resetFeedback();
    setSubmitting(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    resetFeedback();

    if (!email.trim() || !password) {
      setErrorMsg('Please enter both your email address and password.');
      return;
    }

    if (authMode === 'signup') {
      if (fullName.trim().length < 2) {
        setErrorMsg('Please enter your full name (at least 2 characters).');
        return;
      }
      if (phone.trim().length < 6) {
        setErrorMsg('Please enter a valid contact phone number.');
        return;
      }
    }

    setSubmitting(true);
    try {
      if (authMode === 'signin') {
        await signInWithEmail(email, password);
      } else {
        await signUpWithEmail({ fullName, email, phone, company, password });
      }
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 zg-modal-backdrop"
      onClick={closeAuthModal}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="zg-glass-strong relative w-full max-w-md overflow-hidden"
      >
        {/* Header */}
        <div
          className="px-6 pt-6 pb-4 border-b border-[var(--line)] flex items-start justify-between gap-4"
          style={{ background: 'var(--modal-head-bg)' }}
        >
          <div>
            <CompanyLogo variant="nav" />
            <h2 className="font-display text-2xl font-extrabold text-[var(--ink)] mt-3">
              {authMode === 'signin' ? 'Client Sign In' : 'Create Client Account'}
            </h2>
            <p className="text-xs text-[var(--mute)] mt-1">
              Verified access for direct desk calls &amp; project inquiries
            </p>
          </div>
          <button
            type="button"
            onClick={closeAuthModal}
            aria-label="Close authentication modal"
            className="w-9 h-9 rounded-full bg-[var(--glass)] border border-[var(--line)] text-[var(--mute)] hover:text-[var(--plat2)] hover:bg-[var(--plat-dim)] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4 max-h-[78vh] overflow-y-auto">
          {authGateReason && (
            <div className="rounded-2xl bg-[var(--card2)] border border-[var(--plat-line)] p-3.5 flex items-start gap-3">
              <SquircleIcon size="xs" variant="blue">
                <ShieldCheck className="w-3.5 h-3.5" />
              </SquircleIcon>
              <p className="text-xs font-semibold text-[var(--ink)] leading-relaxed">
                {authGateReason}
              </p>
            </div>
          )}

          {/* Mode Switcher */}
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-full bg-[var(--card2)] border border-[var(--line)]">
            <button
              type="button"
              onClick={() => handleModeChange('signin')}
              className={`py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                authMode === 'signin'
                  ? 'zg-bg-grad text-[var(--ink-dark)] shadow-[var(--shadow-sm)]'
                  : 'text-[var(--mute)] hover:text-[var(--plat2)] hover:bg-[var(--plat-dim)]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => handleModeChange('signup')}
              className={`py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                authMode === 'signup'
                  ? 'zg-bg-grad text-[var(--ink-dark)] shadow-[var(--shadow-sm)]'
                  : 'text-[var(--mute)] hover:text-[var(--plat2)] hover:bg-[var(--plat-dim)]'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Google Sign-In (official Google glyph mark preserved) */}
          <button
            type="button"
            onClick={handleGoogle}
            disabled={submitting}
            className="zg-btn-glass w-full py-2.5 px-4 flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60"
          >
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="currentColor"
                fillOpacity="0.88"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="currentColor"
                fillOpacity="0.72"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="currentColor"
                fillOpacity="0.94"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>

          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-[var(--line)]" />
            <span className="text-[11px] font-semibold text-[var(--mute)]">or with email</span>
            <div className="flex-1 h-px bg-[var(--line)]" />
          </div>

          {errorMsg && (
            <div className="rounded-2xl bg-[var(--danger-bg)] border border-[var(--danger-line)] p-3 flex items-start gap-2.5 text-xs text-[var(--ink)]">
              <AlertCircle className="w-4 h-4 text-[var(--danger)] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-semibold leading-relaxed text-[var(--danger)]">{errorMsg}</p>
                {showProviderSetupTip && (
                  <p className="text-[11px] text-[var(--mute)]">
                    In Firebase Console → Authentication → Sign-in method → enable{' '}
                    <strong className="text-[var(--ink)]">Email/Password</strong>.
                  </p>
                )}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            {authMode === 'signup' && (
              <>
                <div>
                  <label className="block text-xs font-bold text-[var(--ink)] mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[var(--plat)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      maxLength={120}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Tariq Al-Mansoor"
                      className="zg-input w-full pl-10 pr-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[var(--ink)] mb-1">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[var(--plat)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      maxLength={40}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+971 50 123 4567"
                      className="zg-input w-full pl-10 pr-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[var(--ink)] mb-1">
                    Company Name (Optional)
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-[var(--plat)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      maxLength={120}
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Al-Mansoor Trading LLC"
                      className="zg-input w-full pl-10 pr-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-bold text-[var(--ink)] mb-1">
                Work or Personal Email *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[var(--plat)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  maxLength={200}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="zg-input w-full pl-10 pr-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[var(--ink)] mb-1">
                Password *
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[var(--plat)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="zg-input w-full pl-10 pr-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <LuxuryButton type="submit" variant="hot" fullWidth disabled={submitting} size="md">
              {submitting
                ? 'Authenticating...'
                : authMode === 'signin'
                  ? 'Sign In to Continue'
                  : 'Create Account & Continue'}
            </LuxuryButton>
          </form>
        </div>
      </div>
    </div>
  );
};
