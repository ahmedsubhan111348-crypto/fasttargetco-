import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import { BRAND } from '../data/siteData';
import type { UserProfile } from '../types';

export type AuthModalMode = 'signin' | 'signup';

export interface PendingCallTarget {
  desk: 'UAE Desk' | 'Pakistan Desk';
  phoneNumber: string;
  href: string;
}

interface SignUpPayload {
  fullName: string;
  email: string;
  phone: string;
  company?: string;
  password: string;
}

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  authReady: boolean;
  isAdmin: boolean;
  authModalOpen: boolean;
  authMode: AuthModalMode;
  authGateReason: string | null;
  pendingCall: PendingCallTarget | null;
  callNotice: PendingCallTarget | null;
  firestorePermissionError: boolean;
  dismissFirestorePermissionError: () => void;
  clearCallNotice: () => void;
  openAuthModal: (mode?: AuthModalMode, reason?: string | null) => void;
  closeAuthModal: () => void;
  setAuthMode: (mode: AuthModalMode) => void;
  signInWithGoogle: () => Promise<User>;
  signInWithEmail: (email: string, password: string) => Promise<User>;
  signUpWithEmail: (payload: SignUpPayload) => Promise<User>;
  signOutUser: () => Promise<void>;
  requestAuthBeforeCall: (target: PendingCallTarget) => Promise<void>;
  upsertUserProfile: (
    uid: string,
    data: { fullName: string; email: string; phone: string; company?: string }
  ) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function sanitizeText(val: string | undefined | null, maxLen: number): string {
  return (val ?? '').trim().slice(0, maxLen);
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthModalMode>('signin');
  const [authGateReason, setAuthGateReason] = useState<string | null>(null);
  const [pendingCall, setPendingCall] = useState<PendingCallTarget | null>(null);
  const [callNotice, setCallNotice] = useState<PendingCallTarget | null>(null);
  const [firestorePermissionError, setFirestorePermissionError] = useState(false);
  const googleSignInPromiseRef = useRef<Promise<User> | null>(null);

  const fetchUserProfile = useCallback(async (firebaseUser: User) => {
    const userRef = doc(db, 'users', firebaseUser.uid);
    try {
      const snap = await getDoc(userRef);
      setFirestorePermissionError(false);
      if (snap.exists()) {
        const d = snap.data();
        setProfile({
          uid: String(d.uid || firebaseUser.uid),
          fullName: String(d.fullName || firebaseUser.displayName || 'Client'),
          email: String(d.email || firebaseUser.email || ''),
          phone: String(d.phone || ''),
          company: d.company ? String(d.company) : '',
          createdAt: d.createdAt?.toDate ? d.createdAt.toDate() : null,
          updatedAt: d.updatedAt?.toDate ? d.updatedAt.toDate() : null,
        });
      } else {
        const fallbackName = sanitizeText(
          firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Client',
          120
        );
        const initialProfile = {
          uid: firebaseUser.uid,
          fullName: fallbackName.length >= 2 ? fallbackName : 'FTC Client',
          email: sanitizeText(firebaseUser.email || 'client@fasttarget.co', 200),
          phone: sanitizeText(firebaseUser.phoneNumber || '', 40),
          company: '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        await setDoc(userRef, initialProfile);
        setProfile({
          uid: initialProfile.uid,
          fullName: initialProfile.fullName,
          email: initialProfile.email,
          phone: initialProfile.phone,
          company: initialProfile.company,
          createdAt: new Date(),
          updatedAt: new Date(),
        });
      }
    } catch (err) {
      setProfile({
        uid: firebaseUser.uid,
        fullName: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Client',
        email: firebaseUser.email || '',
        phone: firebaseUser.phoneNumber || '',
        company: '',
      });
      if (err instanceof Error && err.message.toLowerCase().includes('permission')) {
        setFirestorePermissionError(true);
        handleFirestoreError(err, OperationType.GET, `users/${firebaseUser.uid}`);
      }
    }
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (nextUser) {
        try {
          await fetchUserProfile(nextUser);
        } catch (err) {
          console.error('Failed to sync profile:', err);
        }
      } else {
        setProfile(null);
      }
      setAuthReady(true);
    });
    return () => unsub();
  }, [fetchUserProfile]);

  const executeCall = useCallback(
    async (target: PendingCallTarget, currentUser: User, currentProfile: UserProfile | null) => {
      try {
        await addDoc(collection(db, 'callIntents'), {
          userId: currentUser.uid,
          userName: sanitizeText(
            currentProfile?.fullName || currentUser.displayName || currentUser.email || 'Client',
            120
          ),
          userEmail: sanitizeText(currentUser.email || currentProfile?.email || 'client@fasttarget.co', 200),
          desk: target.desk,
          phoneNumber: sanitizeText(target.phoneNumber, 40),
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, 'callIntents');
      }
      setCallNotice(target);
      window.location.href = target.href;
    },
    []
  );

  // If user just signed in while a pendingCall was waiting, complete it automatically
  useEffect(() => {
    if (user && pendingCall) {
      const target = pendingCall;
      setPendingCall(null);
      setAuthModalOpen(false);
      setAuthGateReason(null);
      void executeCall(target, user, profile);
    }
  }, [user, pendingCall, profile, executeCall]);

  const upsertUserProfile = useCallback(
    async (
      uid: string,
      data: { fullName: string; email: string; phone: string; company?: string }
    ) => {
      const userRef = doc(db, 'users', uid);
      const safeFullName = sanitizeText(data.fullName, 120);
      const finalName = safeFullName.length >= 2 ? safeFullName : 'FTC Client';
      const safeEmail = sanitizeText(data.email, 200);
      const safePhone = sanitizeText(data.phone, 40);
      const safeCompany = sanitizeText(data.company, 120);

      try {
        const snap = await getDoc(userRef);
        if (snap.exists()) {
          await setDoc(
            userRef,
            {
              fullName: finalName,
              email: safeEmail,
              phone: safePhone,
              company: safeCompany,
              updatedAt: serverTimestamp(),
            },
            { merge: true }
          );
        } else {
          await setDoc(userRef, {
            uid,
            fullName: finalName,
            email: safeEmail,
            phone: safePhone,
            company: safeCompany,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
        setProfile({
          uid,
          fullName: finalName,
          email: safeEmail,
          phone: safePhone,
          company: safeCompany,
          updatedAt: new Date(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `users/${uid}`);
      }
    },
    []
  );

  const openAuthModal = useCallback((mode: AuthModalMode = 'signin', reason: string | null = null) => {
    setAuthMode(mode);
    setAuthGateReason(reason);
    setAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setAuthModalOpen(false);
    setAuthGateReason(null);
    setPendingCall(null);
  }, []);

  const signInWithGoogle = useCallback(async () => {
    if (googleSignInPromiseRef.current) {
      return googleSignInPromiseRef.current;
    }
    const promise = (async () => {
      const result = await signInWithPopup(auth, googleProvider);
      try {
        await fetchUserProfile(result.user);
      } catch {
        // Fallback profile and firestorePermissionError are already handled inside fetchUserProfile
      }
      setAuthModalOpen(false);
      setAuthGateReason(null);
      return result.user;
    })();
    googleSignInPromiseRef.current = promise;
    try {
      return await promise;
    } finally {
      googleSignInPromiseRef.current = null;
    }
  }, [fetchUserProfile]);

  const signInWithEmail = useCallback(
    async (email: string, password: string) => {
      const result = await signInWithEmailAndPassword(auth, email.trim(), password);
      try {
        await fetchUserProfile(result.user);
      } catch {
        // Fallback profile and firestorePermissionError are already handled inside fetchUserProfile
      }
      setAuthModalOpen(false);
      setAuthGateReason(null);
      return result.user;
    },
    [fetchUserProfile]
  );

  const signUpWithEmail = useCallback(
    async ({ fullName, email, phone, company, password }: SignUpPayload) => {
      const result = await createUserWithEmailAndPassword(auth, email.trim(), password);
      const safeName = sanitizeText(fullName, 120);
      await updateProfile(result.user, { displayName: safeName });
      try {
        await sendEmailVerification(result.user);
      } catch {
        // Ignore if verification email throttled
      }
      await upsertUserProfile(result.user.uid, {
        fullName: safeName,
        email: email.trim(),
        phone,
        company,
      });
      setAuthModalOpen(false);
      setAuthGateReason(null);
      return result.user;
    },
    [upsertUserProfile]
  );

  const signOutUser = useCallback(async () => {
    await signOut(auth);
    setProfile(null);
  }, []);

  const requestAuthBeforeCall = useCallback(
    async (target: PendingCallTarget) => {
      if (!auth.currentUser) {
        setPendingCall(target);
        openAuthModal(
          'signin',
          `Sign in or create an account before initiating a direct call to our ${target.desk} (${target.phoneNumber}).`
        );
        return;
      }
      await executeCall(target, auth.currentUser, profile);
    },
    [executeCall, openAuthModal, profile]
  );

  const clearCallNotice = useCallback(() => setCallNotice(null), []);
  const dismissFirestorePermissionError = useCallback(() => setFirestorePermissionError(false), []);

  const isAdmin =
    Boolean(user?.email && user.email.toLowerCase() === BRAND.primaryEmail.toLowerCase() && user.emailVerified);

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        authReady,
        isAdmin,
        authModalOpen,
        authMode,
        authGateReason,
        pendingCall,
        callNotice,
        firestorePermissionError,
        dismissFirestorePermissionError,
        clearCallNotice,
        openAuthModal,
        closeAuthModal,
        setAuthMode,
        signInWithGoogle,
        signInWithEmail,
        signUpWithEmail,
        signOutUser,
        requestAuthBeforeCall,
        upsertUserProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
