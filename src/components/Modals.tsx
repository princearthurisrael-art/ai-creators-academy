import { FormEvent, useEffect, useState } from 'react';
import {
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Lock,
  Mail,
  MessageCircle,
  Play,
  RefreshCw,
  ShieldCheck,
  ShoppingCart,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import { Course, PAYMENT_INFO } from '../data/academyData';
import { PaymentRequestRecord, SubmitPaymentInput, useAuth } from '../context/AuthContext';
import { BLUEPRINT_LIMITS, formatAuthError } from '../firebase';
import { SafeImage } from './SafeImage';
import heroCreatorStudioImg from '../assets/images/hero_creator_studio_1798437807027.jpg';
import { FULL_LESSON_DETAILS } from '../data/lessonContent';

interface WatchDemoModalProps {
  open: boolean;
  onClose: () => void;
}

export function WatchDemoModal({ open, onClose }: WatchDemoModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-[#182232]">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-700">
          <h3
            id="demo-modal-title"
            className="font-display text-lg font-bold text-slate-900 dark:text-white"
          >
            Inside AI Creator Academy
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close demo preview"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative aspect-[16/9] w-full bg-[#0F1722]">
          <SafeImage
            src={heroCreatorStudioImg}
            alt="AI Creator Academy course walkthrough preview"
            dark
            className="h-full w-full object-cover opacity-80"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-black/85 via-black/45 to-transparent p-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white shadow-lg">
              <Play className="w-7 h-7 ml-0.5" aria-hidden="true" />
            </div>
            <p className="mt-4 font-display text-xl font-bold text-white">
              Written Guides &amp; Prompt Vault
            </p>
            <p className="mt-1.5 max-w-md text-xs text-slate-200">
              Self-paced library of 10 courses, 40 full step-by-step written lessons, a 6-step
              Google Flow video walkthrough, and 32 curated prompts with custom builders.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-3 text-xs">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-[#0F1722]">
            <p className="font-semibold text-slate-900 dark:text-white">Step 1 · 10 Courses</p>
            <p className="mt-1 text-slate-600 dark:text-slate-300">
              40 step-by-step written lessons covering prompting, websites, design, photos, Google Flow, and freelancing.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-[#0F1722]">
            <p className="font-semibold text-slate-900 dark:text-white">Step 2 · Prompt Vault</p>
            <p className="mt-1 text-slate-600 dark:text-slate-300">
              32 copy-ready master prompts, 4 custom prompt builders, and downloadable .txt packs.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-[#0F1722]">
            <p className="font-semibold text-slate-900 dark:text-white">Step 3 · Real Projects</p>
            <p className="mt-1 text-slate-600 dark:text-slate-300">
              Follow hands-on exercises to build lookbooks, short Flow promos, and Naira service offers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

interface CourseSyllabusModalProps {
  course: Course | null;
  inCart: boolean;
  hasAccess: boolean;
  completedLessons: string[];
  onToggleLesson: (lessonId: string) => void;
  onToggleCart: (courseId: string) => void;
  onOpenPayment: () => void;
  onClose: () => void;
}

export function CourseSyllabusModal({
  course,
  inCart,
  hasAccess,
  completedLessons,
  onToggleLesson,
  onToggleCart,
  onOpenPayment,
  onClose,
}: CourseSyllabusModalProps) {
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [copiedPromptKey, setCopiedPromptKey] = useState<string | null>(null);

  useEffect(() => {
    if (course && hasAccess) {
      const firstLesson = course.modules[0]?.lessons[0]?.id ?? null;
      setActiveLessonId(firstLesson);
    } else {
      setActiveLessonId(null);
    }
    setCopiedPromptKey(null);
  }, [course, hasAccess]);

  if (!course) return null;

  const flatLessons = course.modules.flatMap((m) => m.lessons);
  const activeLesson = flatLessons.find((l) => l.id === activeLessonId) || flatLessons[0];
  const activeDetail = activeLesson ? FULL_LESSON_DETAILS[activeLesson.id] : undefined;
  const doneCount = flatLessons.filter((l) => completedLessons.includes(l.id)).length;

  const handleCopyLessonPrompt = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Ignore clipboard failures
    }
    setCopiedPromptKey(key);
    setTimeout(() => setCopiedPromptKey(null), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-[#182232]">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5 dark:border-slate-700">
          <div>
            <p className="text-xs text-purple-600 dark:text-fuchsia-400 font-medium">
              {hasAccess ? 'Unlocked · ' : ''}
              {course.level} · {course.category} · {course.duration}
            </p>
            <h3
              id="course-modal-title"
              className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white"
            >
              {course.title}
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Instructor: {course.instructor} · {course.lessonCount} lessons ·{' '}
              {hasAccess ? `${doneCount}/${flatLessons.length} lessons done` : course.students}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close course syllabus"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Active Lesson Player Panel when unlocked */}
          {hasAccess && activeLesson && (
            <div className="rounded-xl border border-emerald-500/35 bg-emerald-50/70 p-5 dark:bg-emerald-500/10 space-y-4">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-emerald-700 dark:text-emerald-300">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    Full Step-by-Step Lesson
                  </span>
                  <span className="font-mono tabular-nums">{activeLesson.duration}</span>
                </div>
                <h4 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {activeLesson.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {activeDetail?.goal || activeLesson.summary}
                </p>
              </div>

              {activeDetail && (
                <>
                  <div className="rounded-lg border border-emerald-500/20 bg-white/80 p-4 dark:bg-[#0F1722]/90">
                    <p className="text-xs font-bold text-slate-900 dark:text-white">
                      Step-by-Step Guide
                    </p>
                    <ol className="mt-2.5 space-y-2 list-decimal pl-4 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                      {activeDetail.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
                    <div className="rounded-lg border border-slate-200 bg-white/80 p-3.5 dark:border-slate-700 dark:bg-[#0F1722]/80">
                      <p className="font-bold text-purple-700 dark:text-fuchsia-300">
                        Hands-on Exercise
                      </p>
                      <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-300">
                        {activeDetail.exercise}
                      </p>
                    </div>
                    <div className="rounded-lg border border-slate-200 bg-white/80 p-3.5 dark:border-slate-700 dark:bg-[#0F1722]/80">
                      <p className="font-bold text-amber-700 dark:text-amber-300">Pro Tip</p>
                      <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-300">
                        {activeDetail.proTip}
                      </p>
                    </div>
                  </div>

                  {activeDetail.prompts.length > 0 && (
                    <div className="space-y-2.5">
                      <p className="text-xs font-bold text-slate-900 dark:text-white">
                        Lesson Prompt Templates ({activeDetail.prompts.length})
                      </p>
                      {activeDetail.prompts.map((lp, pIdx) => {
                        const pKey = `${activeLesson.id}-${pIdx}`;
                        return (
                          <div
                            key={pKey}
                            className="rounded-lg border border-purple-200 bg-white p-3.5 dark:border-fuchsia-500/30 dark:bg-[#1D1836]"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-xs font-semibold text-purple-700 dark:text-fuchsia-300">
                                {lp.title}
                              </p>
                              <button
                                type="button"
                                onClick={() => void handleCopyLessonPrompt(pKey, lp.prompt)}
                                className="inline-flex h-7 shrink-0 items-center gap-1 rounded-md bg-gradient-to-r from-violet-600 to-fuchsia-500 px-2.5 text-[11px] font-semibold text-white"
                              >
                                {copiedPromptKey === pKey ? (
                                  <>
                                    <Check className="w-3 h-3" />
                                    Copied
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    Copy
                                  </>
                                )}
                              </button>
                            </div>
                            <p className="mt-2 font-mono text-[11px] leading-relaxed text-slate-800 dark:text-slate-100 whitespace-pre-line">
                              {lp.prompt}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onToggleLesson(activeLesson.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                    completedLessons.includes(activeLesson.id)
                      ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                      : 'border border-emerald-600/40 bg-white text-emerald-700 hover:bg-emerald-100 dark:bg-[#0F1722] dark:text-emerald-300'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                  {completedLessons.includes(activeLesson.id)
                    ? 'Completed'
                    : 'Mark Lesson Complete'}
                </button>

                {flatLessons.findIndex((l) => l.id === activeLesson.id) <
                  flatLessons.length - 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      const idx = flatLessons.findIndex((l) => l.id === activeLesson.id);
                      const next = flatLessons[idx + 1];
                      if (next) setActiveLessonId(next.id);
                    }}
                    className="text-xs font-semibold text-purple-700 hover:underline dark:text-fuchsia-300"
                  >
                    Next Lesson →
                  </button>
                )}
              </div>
            </div>
          )}

          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Course outcome</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {course.outcome}
            </p>
          </div>

          {course.modules.map((mod, idx) => (
            <div
              key={mod.title}
              className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-[#0F1722]"
            >
              <p className="font-mono text-xs text-purple-600 dark:text-fuchsia-400">
                Module 0{idx + 1}
              </p>
              <h4 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                {mod.title}
              </h4>
              <ul className="mt-3 divide-y divide-slate-200 dark:divide-slate-800">
                {mod.lessons.map((lesson) => {
                  const isDone = completedLessons.includes(lesson.id);
                  const isCurrent = hasAccess && activeLesson?.id === lesson.id;

                  return (
                    <li key={lesson.id} className="py-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          if (hasAccess) {
                            setActiveLessonId(lesson.id);
                          }
                        }}
                        disabled={!hasAccess}
                        className={`flex w-full items-start gap-3 rounded-lg p-2 text-left transition-colors ${
                          hasAccess
                            ? isCurrent
                              ? 'bg-emerald-500/10'
                              : 'hover:bg-slate-200/60 dark:hover:bg-slate-800/70'
                            : 'cursor-default'
                        }`}
                      >
                        <span className="mt-0.5 shrink-0">
                          {hasAccess ? (
                            isDone ? (
                              <CheckCircle2
                                className="w-4 h-4 text-emerald-500"
                                aria-hidden="true"
                              />
                            ) : (
                              <Play
                                className="w-4 h-4 text-purple-600 dark:text-fuchsia-400"
                                aria-hidden="true"
                              />
                            )
                          ) : (
                            <Lock
                              className="w-4 h-4 text-slate-400"
                              aria-hidden="true"
                            />
                          )}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-baseline justify-between gap-3">
                            <span
                              className={`text-sm font-medium ${
                                isDone
                                  ? 'text-slate-500 line-through dark:text-slate-400'
                                  : 'text-slate-900 dark:text-slate-100'
                              }`}
                            >
                              {lesson.title}
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0 tabular-nums">
                              <Clock className="w-3 h-3" aria-hidden="true" />
                              {lesson.duration}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                            {lesson.summary}
                          </p>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-slate-200 bg-slate-50 px-6 py-4 dark:border-slate-700 dark:bg-[#131B28]">
          {hasAccess ? (
            <>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                Full Access Active
              </span>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 px-5 py-2.5 text-sm font-semibold text-white"
              >
                Done
              </button>
            </>
          ) : (
            <>
              <div>
                <span className="font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
                  {PAYMENT_INFO.formattedAmount}
                </span>
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  Unlocks all courses after verification
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (!inCart) onToggleCart(course.id);
                  onClose();
                  onOpenPayment();
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 px-5 py-2.5 text-sm font-semibold text-white hover:from-violet-500 hover:to-fuchsia-400 transition-all"
              >
                <ShoppingCart className="w-4 h-4" />
                Pay {PAYMENT_INFO.formattedAmount} to Unlock All
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

interface CartDrawerProps {
  open: boolean;
  courses: Course[];
  onRemove: (courseId: string) => void;
  onClose: () => void;
  onOpenSignIn: () => void;
  onOpenAdmin: () => void;
  paymentRequest: PaymentRequestRecord | null;
  hasAccess: boolean;
  onSubmitPayment: (submission: SubmitPaymentInput) => Promise<void>;
}

export function CartDrawer({
  open,
  courses,
  onRemove,
  onClose,
  onOpenSignIn,
  onOpenAdmin,
  paymentRequest,
  hasAccess,
  onSubmitPayment,
}: CartDrawerProps) {
  const { user, profile, isAdmin, isEmailVerified, resendVerificationEmail, refreshAuthUser } =
    useAuth();
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedReceipt, setCopiedReceipt] = useState(false);
  const [payerName, setPayerName] = useState('');
  const [email, setEmail] = useState('');
  const [senderReference, setSenderReference] = useState('');
  const [editing, setEditing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [verifyNotice, setVerifyNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    if (paymentRequest) {
      setPayerName(paymentRequest.payerName);
      setEmail(paymentRequest.email);
      setSenderReference(paymentRequest.senderReference);
    } else if (user) {
      setPayerName(profile?.displayName || user.displayName || '');
      setEmail(user.email || '');
      setSenderReference('');
    }
    setEditing(false);
    setFormError(null);
    setVerifyNotice(null);
  }, [open, paymentRequest, user, profile]);

  if (!open) return null;

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(PAYMENT_INFO.accountNumber);
    } catch {
      // Ignore clipboard failures
    }
    setCopiedAccount(true);
    setTimeout(() => setCopiedAccount(false), 1800);
  };

  const handleCopyAllDetails = async () => {
    const details = `Bank: ${PAYMENT_INFO.bankName}\nAccount Number: ${PAYMENT_INFO.accountNumber}\nAccount Name: ${PAYMENT_INFO.accountName}\nAmount: ${PAYMENT_INFO.formattedAmount} (AI Creator Academy All-Access Pass)`;
    try {
      await navigator.clipboard.writeText(details);
    } catch {
      // Ignore clipboard failures
    }
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 1800);
  };

  const buildProofMessage = (sub: {
    payerName: string;
    email: string;
    senderReference: string;
  }) => {
    const lines = [
      `Hello AI Creator Academy, I have paid ${PAYMENT_INFO.formattedAmount} for the All-Access Pass.`,
      `Name: ${sub.payerName}`,
      `Account Email: ${sub.email}`,
      `Paid To: ${PAYMENT_INFO.bankName} ${PAYMENT_INFO.accountNumber} (${PAYMENT_INFO.accountName})`,
    ];
    if (sub.senderReference) {
      lines.push(`Sender / Ref: ${sub.senderReference}`);
    }
    if (courses.length > 0) {
      lines.push(`Courses: ${courses.map((c) => c.title).join(', ')}`);
    }
    lines.push('Please approve my account access on the Admin Panel. Thank you!');
    return lines.join('\n');
  };

  const handleCopyReceipt = async (message: string) => {
    try {
      await navigator.clipboard.writeText(message);
    } catch {
      // Ignore clipboard failures
    }
    setCopiedReceipt(true);
    setTimeout(() => setCopiedReceipt(false), 1800);
  };

  const handleResendVerification = async () => {
    setVerifyNotice(null);
    try {
      await resendVerificationEmail();
      setVerifyNotice('Verification link sent. Check your inbox (and spam folder).');
    } catch (error) {
      setVerifyNotice(formatAuthError(error));
    }
  };

  const handleRefreshVerified = async () => {
    setVerifyNotice(null);
    try {
      const ok = await refreshAuthUser();
      if (!ok) {
        setVerifyNotice('Email is not verified yet. Please click the link we emailed you first.');
      }
    } catch (error) {
      setVerifyNotice(formatAuthError(error));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = payerName.trim().slice(0, BLUEPRINT_LIMITS.PAYER_NAME_MAX);
    const trimmedEmail = email.trim().toLowerCase().slice(0, BLUEPRINT_LIMITS.EMAIL_MAX);
    const trimmedRef = senderReference.trim().slice(0, BLUEPRINT_LIMITS.SENDER_REF_MAX);

    if (trimmedName.length < BLUEPRINT_LIMITS.PAYER_NAME_MIN) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!BLUEPRINT_LIMITS.EMAIL_PATTERN.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError(null);
    setSubmitting(true);
    try {
      await onSubmitPayment({
        payerName: trimmedName,
        email: trimmedEmail,
        senderReference: trimmedRef,
      });
      setEditing(false);
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : 'Could not submit payment proof. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const showForm =
    user &&
    isEmailVerified &&
    !hasAccess &&
    (!paymentRequest || paymentRequest.status === 'rejected' || editing);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/65 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl dark:bg-[#182232]">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5 dark:border-slate-700">
          <div>
            <h3
              id="cart-drawer-title"
              className="font-display text-lg font-bold text-slate-900 dark:text-white"
            >
              {PAYMENT_INFO.formattedAmount} All-Access Pass
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Unlocks every course on your account once approved
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close payment drawer"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* OPay Bank Transfer Details */}
          <div className="rounded-xl border border-purple-200 bg-purple-50/70 p-5 dark:border-fuchsia-500/35 dark:bg-[#1D1836]">
            <div className="flex items-center gap-2 text-purple-700 dark:text-fuchsia-300">
              <Building2 className="w-4 h-4" aria-hidden="true" />
              <span className="text-xs font-semibold">Bank Transfer Details</span>
            </div>

            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-xs text-slate-600 dark:text-slate-300">Bank</dt>
                <dd className="font-semibold text-slate-900 dark:text-white">
                  {PAYMENT_INFO.bankName}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-xs text-slate-600 dark:text-slate-300">Account Number</dt>
                <dd className="flex items-center gap-2">
                  <span className="font-mono text-base font-bold tracking-wide text-slate-900 dark:text-white tabular-nums">
                    {PAYMENT_INFO.accountNumber}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyAccount}
                    className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-1 text-[11px] font-semibold text-purple-700 border border-purple-200 hover:bg-purple-100 dark:bg-[#0F1722] dark:text-fuchsia-300 dark:border-fuchsia-500/30 dark:hover:bg-[#182232] transition-colors"
                  >
                    {copiedAccount ? (
                      <>
                        <Check className="w-3 h-3" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        Copy
                      </>
                    )}
                  </button>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-xs text-slate-600 dark:text-slate-300">Account Name</dt>
                <dd className="font-semibold text-slate-900 dark:text-white text-right">
                  {PAYMENT_INFO.accountName}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-purple-200/80 pt-3 dark:border-fuchsia-500/20">
                <dt className="text-xs font-medium text-slate-700 dark:text-slate-200">
                  Amount to Pay
                </dt>
                <dd className="font-display text-xl font-bold text-purple-700 dark:text-fuchsia-300 tabular-nums">
                  {PAYMENT_INFO.formattedAmount}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={handleCopyAllDetails}
              className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-purple-200 bg-white px-3 py-2 text-xs font-semibold text-purple-700 hover:bg-purple-100 dark:border-fuchsia-500/30 dark:bg-[#0F1722] dark:text-fuchsia-300 dark:hover:bg-[#182232] transition-colors"
            >
              {copiedAll ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  All Bank Details Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy All Bank Details
                </>
              )}
            </button>
          </div>

          {/* Account / Verification / Status / Proof Form */}
          {!user ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4 dark:border-slate-700 dark:bg-[#0F1722]">
              <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                Step 1 · Sign In to Your Account
              </p>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Create a free student account with your email first so we can link your{' '}
                <strong>{PAYMENT_INFO.formattedAmount}</strong> payment directly to you and unlock
                every course as soon as it is approved.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenSignIn();
                }}
                className="w-full rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 py-3 text-sm font-semibold text-white hover:from-violet-500 hover:to-fuchsia-400 transition-all"
              >
                Sign In / Create Account
              </button>
            </div>
          ) : !isEmailVerified ? (
            <div className="rounded-xl border border-amber-500/35 bg-amber-50 p-5 space-y-3 dark:bg-amber-500/10">
              <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300">
                <Mail className="w-4 h-4" aria-hidden="true" />
                <p className="font-display text-base font-bold">Verify Your Email First</p>
              </div>
              <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                We sent a verification link to <strong>{user.email}</strong>. Click the link, then
                tap refresh below to submit your transfer proof.
              </p>
              {verifyNotice && (
                <p className="text-xs font-medium text-amber-800 dark:text-amber-200">
                  {verifyNotice}
                </p>
              )}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => void handleRefreshVerified()}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-amber-600 px-3 text-xs font-semibold text-white hover:bg-amber-500"
                >
                  <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  I&apos;ve Verified
                </button>
                <button
                  type="button"
                  onClick={() => void handleResendVerification()}
                  className="inline-flex h-9 items-center justify-center rounded-lg border border-amber-600/40 bg-white px-3 text-xs font-semibold text-amber-800 hover:bg-amber-100 dark:bg-[#0F1722] dark:text-amber-300"
                >
                  Resend Link
                </button>
              </div>
            </div>
          ) : hasAccess ? (
            <div className="rounded-xl border border-emerald-500/35 bg-emerald-50 p-5 dark:bg-emerald-500/10 space-y-4">
              <div>
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <p className="font-display text-base font-bold">
                    {isAdmin ? 'Admin Access Active' : 'All Courses Unlocked'}
                  </p>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {isAdmin
                    ? 'You are signed in as the Academy Admin. Review and approve student payments in the Admin Approval Panel.'
                    : `Your ${PAYMENT_INFO.formattedAmount} All-Access Pass has been approved for ${user.email}. Open any course to start learning.`}
                </p>
              </div>
              {isAdmin ? (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenAdmin();
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  Open Admin Approval Panel
                </button>
              ) : (
                <a
                  href="#courses"
                  onClick={onClose}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500 transition-colors"
                >
                  <Play className="w-4 h-4" aria-hidden="true" />
                  Start Learning Now
                </a>
              )}
            </div>
          ) : null}

          {/* Rejected Notice (above resubmit form) */}
          {user && isEmailVerified && !hasAccess && paymentRequest?.status === 'rejected' && (
            <div className="rounded-xl border border-rose-500/35 bg-rose-50 p-4 dark:bg-rose-500/10">
              <div className="flex items-center gap-2 text-rose-700 dark:text-rose-300">
                <XCircle className="w-4 h-4" aria-hidden="true" />
                <p className="text-xs font-bold">Previous submission could not be confirmed</p>
              </div>
              {paymentRequest.adminNote && (
                <p className="mt-1 text-xs text-slate-700 dark:text-slate-200">
                  Note: {paymentRequest.adminNote}
                </p>
              )}
              <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
                Update your transfer reference below and resubmit once you have completed the
                transfer.
              </p>
            </div>
          )}

          {/* Pending Status Card */}
          {user &&
            isEmailVerified &&
            !hasAccess &&
            paymentRequest?.status === 'pending' &&
            !editing && (() => {
              const proofMessage = buildProofMessage(paymentRequest);
              const whatsappHref = `https://wa.me/${PAYMENT_INFO.whatsappNumber}?text=${encodeURIComponent(proofMessage)}`;
              const emailHref = `mailto:${PAYMENT_INFO.supportEmail}?subject=${encodeURIComponent(`₦2,000 Payment Proof - ${paymentRequest.payerName}`)}&body=${encodeURIComponent(proofMessage)}`;

              return (
                <div className="rounded-xl border border-amber-500/35 bg-amber-50 p-5 dark:bg-amber-500/10 space-y-4">
                  <div>
                    <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300">
                      <Clock className="w-5 h-5" aria-hidden="true" />
                      <p className="font-display text-base font-bold">
                        Pending Admin Approval
                      </p>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      Your request for <strong>{paymentRequest.email}</strong> is saved in our
                      approval queue. Once your transfer is verified in OPay, every course unlocks
                      automatically on your account — no access code needed.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#15803D] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      Send Receipt on WhatsApp (Faster)
                    </a>

                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={emailHref}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-[#0F1722] dark:text-slate-200"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        Email Receipt
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyReceipt(proofMessage)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-[#0F1722] dark:text-slate-200"
                      >
                        {copiedReceipt ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Copy Text
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-amber-200 pt-3 text-xs dark:border-amber-500/20">
                    <button
                      type="button"
                      onClick={() => setEditing(true)}
                      className="font-medium text-slate-600 hover:underline dark:text-slate-300"
                    >
                      Update details
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="font-semibold text-amber-800 hover:underline dark:text-amber-300"
                    >
                      Close
                    </button>
                  </div>
                </div>
              );
            })()}

          {/* Payment Submission Form */}
          {showForm && (
            <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                After transferring <strong>{PAYMENT_INFO.formattedAmount}</strong> to the OPay
                account above, submit your details so we can approve{' '}
                <strong>{user.email}</strong> from our admin panel.
              </p>

              <div>
                <label
                  htmlFor="pay-name"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Full Name
                </label>
                <input
                  id="pay-name"
                  type="text"
                  maxLength={BLUEPRINT_LIMITS.PAYER_NAME_MAX}
                  value={payerName}
                  onChange={(e) => setPayerName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                  className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-fuchsia-500 focus:outline-none dark:border-slate-600 dark:bg-[#0F1722] dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="pay-email"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Receipt Email Address
                </label>
                <input
                  id="pay-email"
                  type="email"
                  maxLength={BLUEPRINT_LIMITS.EMAIL_MAX}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-fuchsia-500 focus:outline-none dark:border-slate-600 dark:bg-[#0F1722] dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="pay-ref"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Sender Name or Transfer Reference (optional)
                </label>
                <input
                  id="pay-ref"
                  type="text"
                  maxLength={BLUEPRINT_LIMITS.SENDER_REF_MAX}
                  value={senderReference}
                  onChange={(e) => setSenderReference(e.target.value)}
                  placeholder="Name on sending bank account"
                  className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-fuchsia-500 focus:outline-none dark:border-slate-600 dark:bg-[#0F1722] dark:text-white"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-rose-500">
                  {formError}
                </p>
              )}

              <div className="flex gap-2">
                {editing && (
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="rounded-lg border border-slate-300 px-4 py-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    Cancel
                  </button>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 py-3 text-sm font-semibold text-white hover:from-violet-500 hover:to-fuchsia-400 disabled:opacity-60 transition-all"
                >
                  {submitting
                    ? 'Submitting...'
                    : `I Have Paid ${PAYMENT_INFO.formattedAmount} — Request Approval`}
                </button>
              </div>
            </form>
          )}

          {/* Selected Courses List */}
          {courses.length > 0 && (
            <div className="border-t border-slate-200 pt-5 dark:border-slate-700">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Bookmarked courses included in your pass ({courses.length})
              </p>
              <ul className="mt-2 divide-y divide-slate-100 dark:divide-slate-700/70">
                {courses.map((course) => (
                  <li key={course.id} className="flex items-center gap-3 py-3">
                    <div className="h-11 w-16 shrink-0 overflow-hidden rounded bg-slate-200 dark:bg-slate-800">
                      <SafeImage
                        src={course.image}
                        alt={course.imageAlt}
                        dark
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                        {course.title}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Included in {PAYMENT_INFO.formattedAmount} pass
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(course.id)}
                      aria-label={`Remove ${course.title}`}
                      className="p-1 text-slate-400 hover:text-rose-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface SignInModalProps {
  open: boolean;
  onClose: () => void;
  onOpenAdmin: () => void;
}

type AuthMode = 'signin' | 'signup' | 'reset';

export function SignInModal({ open, onClose, onOpenAdmin }: SignInModalProps) {
  const {
    user,
    profile,
    isAdmin,
    isEmailVerified,
    hasAccess,
    signInWithEmail,
    signUpWithEmail,
    signInWithGoogle,
    sendPasswordReset,
    resendVerificationEmail,
    refreshAuthUser,
    signOutUser,
  } = useAuth();

  const [mode, setMode] = useState<AuthMode>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setError(null);
    setNotice(null);
  }, [open, mode]);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    const trimmedEmail = email.trim();

    if (!BLUEPRINT_LIMITS.EMAIL_PATTERN.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setBusy(true);
    try {
      if (mode === 'reset') {
        await sendPasswordReset(trimmedEmail);
        setNotice('Password reset link sent. Please check your inbox.');
      } else if (mode === 'signup') {
        if (name.trim().length < 2) {
          setError('Please enter your full name.');
          setBusy(false);
          return;
        }
        if (password.length < 6) {
          setError('Password must be at least 6 characters.');
          setBusy(false);
          return;
        }
        await signUpWithEmail(name, trimmedEmail, password);
        setNotice(
          'Account created! Please check your email and click the verification link to unlock payment submission.'
        );
      } else {
        await signInWithEmail(trimmedEmail, password);
        onClose();
      }
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleGoogle = async () => {
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      await signInWithGoogle();
      onClose();
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleResend = async () => {
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      await resendVerificationEmail();
      setNotice('Verification link sent. Check your inbox and spam folder.');
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleRefresh = async () => {
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      const ok = await refreshAuthUser();
      setNotice(
        ok
          ? 'Email verified! Your student account is ready.'
          : 'Not verified yet. Please click the link we sent to your inbox first.'
      );
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="signin-modal-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-2xl dark:border-slate-700 dark:bg-[#182232]">
        <div className="flex items-center justify-between">
          <h3
            id="signin-modal-title"
            className="font-display text-xl font-bold text-slate-900 dark:text-white"
          >
            {user
              ? 'Your Account'
              : mode === 'signup'
              ? 'Create Student Account'
              : mode === 'reset'
              ? 'Reset Password'
              : 'Sign In to Academy'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sign in dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {user ? (
          <div className="mt-5 space-y-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-700 dark:bg-[#0F1722] space-y-1.5">
              <p className="font-bold text-slate-900 dark:text-white">
                {profile?.displayName || user.displayName || 'Student'}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 break-all">{user.email}</p>
              <p className="pt-1 text-xs font-semibold">
                {isAdmin ? (
                  <span className="text-fuchsia-600 dark:text-fuchsia-400">
                    Role: Academy Admin
                  </span>
                ) : hasAccess ? (
                  <span className="text-emerald-600 dark:text-emerald-400">
                    All-Access Pass: Approved
                  </span>
                ) : isEmailVerified ? (
                  <span className="text-amber-600 dark:text-amber-400">
                    All-Access Pass: Pending Payment / Approval
                  </span>
                ) : (
                  <span className="text-amber-600 dark:text-amber-400">
                    Email Verification Required
                  </span>
                )}
              </p>
            </div>

            {!isEmailVerified && (
              <div className="rounded-xl border border-amber-500/35 bg-amber-50 p-4 text-xs space-y-2.5 dark:bg-amber-500/10">
                <p className="text-slate-700 dark:text-slate-200">
                  Please click the verification link emailed to <strong>{user.email}</strong> so
                  you can submit payment proof and save lesson progress.
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void handleRefresh()}
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-amber-600 px-3 font-semibold text-white hover:bg-amber-500 disabled:opacity-60"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    I&apos;ve Verified
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void handleResend()}
                    className="inline-flex h-9 items-center justify-center rounded-lg border border-amber-600/40 bg-white px-3 font-semibold text-amber-800 hover:bg-amber-100 disabled:opacity-60 dark:bg-[#0F1722] dark:text-amber-300"
                  >
                    Resend Email
                  </button>
                </div>
              </div>
            )}

            {notice && <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">{notice}</p>}
            {error && (
              <p role="alert" className="text-xs font-medium text-rose-500">
                {error}
              </p>
            )}

            {isAdmin && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAdmin();
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 py-2.5 text-sm font-semibold text-white"
              >
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                Open Admin Approval Panel
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                void signOutUser();
                onClose();
              }}
              className="w-full rounded-lg border border-slate-300 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            {/* Mode Switch */}
            {mode !== 'reset' && (
              <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1 dark:bg-[#0F1722]">
                <button
                  type="button"
                  onClick={() => setMode('signin')}
                  className={`rounded-md py-1.5 text-xs font-semibold transition-colors ${
                    mode === 'signin'
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-[#182232] dark:text-white'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setMode('signup')}
                  className={`rounded-md py-1.5 text-xs font-semibold transition-colors ${
                    mode === 'signup'
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-[#182232] dark:text-white'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Create Account
                </button>
              </div>
            )}

            <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3.5">
              {mode === 'signup' && (
                <div>
                  <label
                    htmlFor="signin-name"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Full Name
                  </label>
                  <input
                    id="signin-name"
                    type="text"
                    maxLength={BLUEPRINT_LIMITS.DISPLAY_NAME_MAX}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    required
                    className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-fuchsia-500 focus:outline-none dark:border-slate-600 dark:bg-[#0F1722] dark:text-white"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="signin-email"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Email address
                </label>
                <input
                  id="signin-email"
                  type="email"
                  maxLength={BLUEPRINT_LIMITS.EMAIL_MAX}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-fuchsia-500 focus:outline-none dark:border-slate-600 dark:bg-[#0F1722] dark:text-white"
                />
              </div>

              {mode !== 'reset' && (
                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="signin-password"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Password
                    </label>
                    {mode === 'signin' && (
                      <button
                        type="button"
                        onClick={() => setMode('reset')}
                        className="text-[11px] font-medium text-purple-600 hover:underline dark:text-fuchsia-400"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <input
                    id="signin-password"
                    type="password"
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    required
                    className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-fuchsia-500 focus:outline-none dark:border-slate-600 dark:bg-[#0F1722] dark:text-white"
                  />
                </div>
              )}

              {error && (
                <p role="alert" className="text-xs font-medium text-rose-500">
                  {error}
                </p>
              )}
              {notice && (
                <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  {notice}
                </p>
              )}

              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 py-2.5 text-sm font-semibold text-white hover:from-violet-500 hover:to-fuchsia-400 disabled:opacity-60"
              >
                {busy
                  ? 'Please wait...'
                  : mode === 'signup'
                  ? 'Create Account'
                  : mode === 'reset'
                  ? 'Send Reset Link'
                  : 'Sign In'}
              </button>

              {mode === 'reset' && (
                <button
                  type="button"
                  onClick={() => setMode('signin')}
                  className="w-full text-xs font-medium text-slate-600 hover:underline dark:text-slate-300"
                >
                  Back to Sign In
                </button>
              )}
            </form>

            {mode !== 'reset' && (
              <>
                <div className="relative flex items-center py-1">
                  <div className="flex-grow border-t border-slate-200 dark:border-slate-700" />
                  <span className="mx-3 shrink-0 text-[11px] text-slate-400">or</span>
                  <div className="flex-grow border-t border-slate-200 dark:border-slate-700" />
                </div>

                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void handleGoogle()}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-60 dark:border-slate-600 dark:bg-[#0F1722] dark:text-white dark:hover:bg-slate-800"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Continue with Google
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
