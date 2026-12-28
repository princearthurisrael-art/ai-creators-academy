import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  reload,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  User,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  auth,
  BLUEPRINT_LIMITS,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import { PAYMENT_INFO } from '../data/academyData';

export type PaymentStatus = 'pending' | 'approved' | 'rejected';

export interface UserProfileRecord {
  uid: string;
  displayName: string;
  email: string;
  hasAccess: boolean;
  completedLessons: string[];
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface PaymentRequestRecord {
  uid: string;
  payerName: string;
  email: string;
  senderReference: string;
  amount: number;
  bankName: string;
  status: PaymentStatus;
  adminNote: string;
  reviewedBy: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
  reviewedAt?: Timestamp | null;
}

export interface SubmitPaymentInput {
  payerName: string;
  email: string;
  senderReference: string;
}

interface AuthContextValue {
  authReady: boolean;
  user: User | null;
  profile: UserProfileRecord | null;
  paymentRequest: PaymentRequestRecord | null;
  isAdmin: boolean;
  isEmailVerified: boolean;
  hasAccess: boolean;
  hasPendingPayment: boolean;
  syncError: string | null;
  signUpWithEmail: (name: string, email: string, password: string) => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  sendPasswordReset: (email: string) => Promise<void>;
  resendVerificationEmail: () => Promise<void>;
  refreshAuthUser: () => Promise<boolean>;
  signOutUser: () => Promise<void>;
  submitPaymentProof: (input: SubmitPaymentInput) => Promise<void>;
  toggleLessonComplete: (lessonId: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function truncate(value: string, max: number): string {
  return value.trim().slice(0, max);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const [isAdminDoc, setIsAdminDoc] = useState(false);
  const [profile, setProfile] = useState<UserProfileRecord | null>(null);
  const [paymentRequest, setPaymentRequest] = useState<PaymentRequestRecord | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);

  const isBootstrappedAdmin = useMemo(() => {
    if (!user || !isEmailVerified) return false;
    return (user.email ?? '').toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase();
  }, [user, isEmailVerified]);

  const isAdmin = isBootstrappedAdmin || (isEmailVerified && isAdminDoc);

  // Subscribe to Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setIsEmailVerified(Boolean(nextUser?.emailVerified));
      setAuthReady(true);
      if (!nextUser) {
        setIsAdminDoc(false);
        setProfile(null);
        setPaymentRequest(null);
        setSyncError(null);
      }
    });
    return unsubscribe;
  }, []);

  // Ensure user profile exists and check admin registry once signed in & verified
  const uid = user?.uid ?? null;
  useEffect(() => {
    if (!authReady || !uid || !user) return;
    let cancelled = false;

    const checkAdminAndEnsureProfile = async () => {
      setSyncError(null);

      // Check /admins/{uid} doc once
      try {
        const adminSnap = await getDoc(doc(db, 'admins', uid));
        if (!cancelled) {
          setIsAdminDoc(adminSnap.exists());
        }
      } catch {
        // Non-admin users without doc still cleanly evaluate false
        if (!cancelled) {
          setIsAdminDoc(false);
        }
      }

      // Only create/update profile once email is verified (rules enforce email_verified == true)
      if (!isEmailVerified) return;

      const userPath = `users/${uid}`;
      try {
        const userRef = doc(db, 'users', uid);
        const existingSnap = await getDoc(userRef);
        if (!existingSnap.exists()) {
          const emailValue = truncate(user.email ?? '', BLUEPRINT_LIMITS.EMAIL_MAX);
          const fallbackName = emailValue.split('@')[0] || 'Student';
          const displayName = truncate(
            user.displayName || fallbackName,
            BLUEPRINT_LIMITS.DISPLAY_NAME_MAX
          );
          if (BLUEPRINT_LIMITS.EMAIL_PATTERN.test(emailValue)) {
            await setDoc(userRef, {
              uid,
              displayName,
              email: emailValue,
              hasAccess: false,
              completedLessons: [],
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
        }
      } catch (error) {
        if (!cancelled) {
          const msg = error instanceof Error ? error.message : String(error);
          setSyncError(
            msg.toLowerCase().includes('quota')
              ? 'Daily database quota reached. Please try again after midnight Pacific.'
              : 'Unable to load your student profile right now.'
          );
        }
        handleFirestoreError(error, OperationType.WRITE, userPath);
      }
    };

    void checkAdminAndEnsureProfile().catch(() => {
      // Structured error already logged by handleFirestoreError; surfaced in syncError
    });

    return () => {
      cancelled = true;
    };
  }, [authReady, uid, isEmailVerified, user]);

  // Live listener for own profile document (for instant access unlock when admin approves)
  useEffect(() => {
    if (!authReady || !uid) return;
    const userPath = `users/${uid}`;
    const unsubscribe = onSnapshot(
      doc(db, 'users', uid),
      (snap) => {
        if (snap.exists()) {
          setProfile(snap.data() as UserProfileRecord);
        } else {
          setProfile(null);
        }
      },
      (error) => {
        setSyncError('Could not sync account access status.');
        handleFirestoreError(error, OperationType.GET, userPath);
      }
    );
    return unsubscribe;
  }, [authReady, uid]);

  // Live listener for own payment request document (for instant status update)
  useEffect(() => {
    if (!authReady || !uid) return;
    const requestPath = `paymentRequests/${uid}`;
    const unsubscribe = onSnapshot(
      doc(db, 'paymentRequests', uid),
      (snap) => {
        if (snap.exists()) {
          setPaymentRequest(snap.data() as PaymentRequestRecord);
        } else {
          setPaymentRequest(null);
        }
      },
      (error) => {
        setSyncError('Could not sync payment request status.');
        handleFirestoreError(error, OperationType.GET, requestPath);
      }
    );
    return unsubscribe;
  }, [authReady, uid]);

  const signUpWithEmail = useCallback(async (name: string, email: string, password: string) => {
    const cleanName = truncate(name, BLUEPRINT_LIMITS.DISPLAY_NAME_MAX);
    const cleanEmail = truncate(email.toLowerCase(), BLUEPRINT_LIMITS.EMAIL_MAX);
    const credential = await createUserWithEmailAndPassword(auth, cleanEmail, password);
    if (cleanName) {
      await updateProfile(credential.user, { displayName: cleanName });
    }
    try {
      await sendEmailVerification(credential.user);
    } catch {
      // Do not block account creation if verification email send is throttled
    }
    setUser(credential.user);
    setIsEmailVerified(Boolean(credential.user.emailVerified));
  }, []);

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    const cleanEmail = truncate(email.toLowerCase(), BLUEPRINT_LIMITS.EMAIL_MAX);
    const credential = await signInWithEmailAndPassword(auth, cleanEmail, password);
    setUser(credential.user);
    setIsEmailVerified(Boolean(credential.user.emailVerified));
  }, []);

  const signInWithGoogle = useCallback(async () => {
    const credential = await signInWithPopup(auth, googleProvider);
    setUser(credential.user);
    setIsEmailVerified(Boolean(credential.user.emailVerified));
  }, []);

  const sendPasswordReset = useCallback(async (email: string) => {
    const cleanEmail = truncate(email.toLowerCase(), BLUEPRINT_LIMITS.EMAIL_MAX);
    await sendPasswordResetEmail(auth, cleanEmail);
  }, []);

  const resendVerificationEmail = useCallback(async () => {
    if (!auth.currentUser) return;
    await sendEmailVerification(auth.currentUser);
  }, []);

  const refreshAuthUser = useCallback(async (): Promise<boolean> => {
    if (!auth.currentUser) return false;
    await reload(auth.currentUser);
    // Force refresh ID token so Firestore rules see the updated email_verified claim immediately
    await auth.currentUser.getIdToken(true);
    const verified = Boolean(auth.currentUser.emailVerified);
    setIsEmailVerified(verified);
    setUser(auth.currentUser);
    return verified;
  }, []);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
  }, []);

  const submitPaymentProof = useCallback(
    async ({ payerName, email, senderReference }: SubmitPaymentInput) => {
      const currentUser = auth.currentUser;
      if (!currentUser) {
        throw new Error('Please sign in first before submitting payment proof.');
      }
      if (!currentUser.emailVerified) {
        throw new Error('Please verify your email address before submitting payment proof.');
      }

      const cleanName = truncate(payerName, BLUEPRINT_LIMITS.PAYER_NAME_MAX);
      const cleanEmail = truncate(email.toLowerCase(), BLUEPRINT_LIMITS.EMAIL_MAX);
      const cleanRef = truncate(senderReference, BLUEPRINT_LIMITS.SENDER_REF_MAX);

      if (cleanName.length < BLUEPRINT_LIMITS.PAYER_NAME_MIN) {
        throw new Error('Please enter your full name.');
      }
      if (!BLUEPRINT_LIMITS.EMAIL_PATTERN.test(cleanEmail)) {
        throw new Error('Please enter a valid email address.');
      }

      const currentUid = currentUser.uid;
      const userRef = doc(db, 'users', currentUid);
      const userSnap = await getDoc(userRef);
      if (!userSnap.exists()) {
        try {
          await setDoc(userRef, {
            uid: currentUid,
            displayName: cleanName,
            email: truncate(currentUser.email ?? cleanEmail, BLUEPRINT_LIMITS.EMAIL_MAX),
            hasAccess: false,
            completedLessons: [],
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, `users/${currentUid}`);
        }
      }

      const reqPath = `paymentRequests/${currentUid}`;
      const reqRef = doc(db, 'paymentRequests', currentUid);
      try {
        const reqSnap = await getDoc(reqRef);
        if (!reqSnap.exists()) {
          await setDoc(reqRef, {
            uid: currentUid,
            payerName: cleanName,
            email: cleanEmail,
            senderReference: cleanRef,
            amount: BLUEPRINT_LIMITS.FIXED_AMOUNT_NGN,
            bankName: truncate(PAYMENT_INFO.bankName, BLUEPRINT_LIMITS.BANK_NAME_MAX),
            status: 'pending',
            adminNote: '',
            reviewedBy: '',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } else {
          const existing = reqSnap.data() as PaymentRequestRecord;
          if (existing.status === 'approved') {
            throw new Error('Your All-Access Pass is already approved.');
          }
          await updateDoc(reqRef, {
            payerName: cleanName,
            email: cleanEmail,
            senderReference: cleanRef,
            status: 'pending',
            updatedAt: serverTimestamp(),
          });
        }
      } catch (error) {
        if (error instanceof Error && error.message.includes('already approved')) {
          throw error;
        }
        handleFirestoreError(error, OperationType.WRITE, reqPath);
      }
    },
    []
  );

  const toggleLessonComplete = useCallback(
    async (lessonId: string) => {
      const currentUser = auth.currentUser;
      if (!currentUser || !currentUser.emailVerified || !profile) return;
      const userPath = `users/${currentUser.uid}`;
      const currentList = profile.completedLessons ?? [];
      const exists = currentList.includes(lessonId);
      const nextList = exists
        ? currentList.filter((id) => id !== lessonId)
        : [...currentList, lessonId].slice(0, BLUEPRINT_LIMITS.LESSONS_MAX);

      try {
        await updateDoc(doc(db, 'users', currentUser.uid), {
          completedLessons: nextList,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, userPath);
      }
    },
    [profile]
  );

  const hasAccess = isAdmin || Boolean(profile?.hasAccess);
  const hasPendingPayment =
    !hasAccess && Boolean(paymentRequest && paymentRequest.status === 'pending');

  const value = useMemo<AuthContextValue>(
    () => ({
      authReady,
      user,
      profile,
      paymentRequest,
      isAdmin,
      isEmailVerified,
      hasAccess,
      hasPendingPayment,
      syncError,
      signUpWithEmail,
      signInWithEmail,
      signInWithGoogle,
      sendPasswordReset,
      resendVerificationEmail,
      refreshAuthUser,
      signOutUser,
      submitPaymentProof,
      toggleLessonComplete,
    }),
    [
      authReady,
      user,
      profile,
      paymentRequest,
      isAdmin,
      isEmailVerified,
      hasAccess,
      hasPendingPayment,
      syncError,
      signUpWithEmail,
      signInWithEmail,
      signInWithGoogle,
      sendPasswordReset,
      resendVerificationEmail,
      refreshAuthUser,
      signOutUser,
      submitPaymentProof,
      toggleLessonComplete,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
