import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  RefreshCw,
  Search,
  ShieldCheck,
  X,
  XCircle,
} from 'lucide-react';
import {
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore';
import {
  BLUEPRINT_LIMITS,
  db,
  FIRESTORE_UPGRADE_URL,
  handleFirestoreError,
  isQuotaError,
  OperationType,
} from '../firebase';
import { PaymentRequestRecord, PaymentStatus, useAuth } from '../context/AuthContext';
import { PAYMENT_INFO } from '../data/academyData';

interface AdminPanelModalProps {
  open: boolean;
  onClose: () => void;
}

type StatusFilter = 'all' | PaymentStatus;

function formatTimestamp(ts?: { toDate?: () => Date } | null): string {
  if (!ts || typeof ts.toDate !== 'function') return 'Just now';
  try {
    return ts.toDate().toLocaleString('en-NG', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return 'Recent';
  }
}

export function AdminPanelModal({ open, onClose }: AdminPanelModalProps) {
  const { user, isAdmin } = useAuth();
  const [requests, setRequests] = useState<PaymentRequestRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [quotaHit, setQuotaHit] = useState(false);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('pending');
  const [searchTerm, setSearchTerm] = useState('');
  const [busyUid, setBusyUid] = useState<string | null>(null);
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});

  const loadRequests = useCallback(async () => {
    if (!isAdmin || !user) return;
    setLoading(true);
    setErrorMsg(null);
    setQuotaHit(false);
    const listPath = 'paymentRequests';
    try {
      const q = query(
        collection(db, listPath),
        orderBy('updatedAt', 'desc'),
        limit(50)
      );
      const snap = await getDocs(q);
      const rows = snap.docs.map((d) => d.data() as PaymentRequestRecord);
      setRequests(rows);
      setNoteDrafts((prev) => {
        const next = { ...prev };
        for (const r of rows) {
          if (next[r.uid] === undefined) {
            next[r.uid] = r.adminNote ?? '';
          }
        }
        return next;
      });
    } catch (error) {
      if (isQuotaError(error)) {
        setQuotaHit(true);
        setErrorMsg('Daily database quota reached. Quota resets at midnight Pacific.');
      } else {
        setErrorMsg('Could not load student payment requests.');
      }
      handleFirestoreError(error, OperationType.LIST, listPath);
    } finally {
      setLoading(false);
    }
  }, [isAdmin, user]);

  useEffect(() => {
    if (!open || !isAdmin) return;
    void loadRequests().catch(() => {
      // Structured error already logged; friendly message displayed in UI
    });
  }, [open, isAdmin, loadRequests]);

  const handleDecision = async (req: PaymentRequestRecord, nextStatus: PaymentStatus) => {
    if (!user || !isAdmin) return;
    setBusyUid(req.uid);
    setErrorMsg(null);
    const cleanNote = (noteDrafts[req.uid] ?? '')
      .trim()
      .slice(0, BLUEPRINT_LIMITS.ADMIN_NOTE_MAX);
    const shouldHaveAccess = nextStatus === 'approved';
    const targetPath = `paymentRequests/${req.uid}`;

    try {
      const batch = writeBatch(db);
      batch.update(doc(db, 'paymentRequests', req.uid), {
        status: nextStatus,
        adminNote: cleanNote,
        reviewedBy: user.uid,
        reviewedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      batch.update(doc(db, 'users', req.uid), {
        hasAccess: shouldHaveAccess,
        updatedAt: serverTimestamp(),
      });
      await batch.commit();

      setRequests((prev) =>
        prev.map((item) =>
          item.uid === req.uid
            ? {
                ...item,
                status: nextStatus,
                adminNote: cleanNote,
                reviewedBy: user.uid,
              }
            : item
        )
      );
    } catch (error) {
      if (isQuotaError(error)) {
        setQuotaHit(true);
        setErrorMsg('Daily database quota reached. Quota resets at midnight Pacific.');
      } else {
        setErrorMsg('Failed to update student access. Please confirm the student profile exists.');
      }
      try {
        handleFirestoreError(error, OperationType.UPDATE, targetPath);
      } catch {
        // Error surfaced cleanly inside modal
      }
    } finally {
      setBusyUid(null);
    }
  };

  const counts = useMemo(() => {
    let pending = 0;
    let approved = 0;
    let rejected = 0;
    for (const r of requests) {
      if (r.status === 'pending') pending += 1;
      else if (r.status === 'approved') approved += 1;
      else if (r.status === 'rejected') rejected += 1;
    }
    return { all: requests.length, pending, approved, rejected };
  }, [requests]);

  const filteredRequests = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return requests.filter((r) => {
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (!q) return true;
      return (
        r.payerName.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.senderReference.toLowerCase().includes(q)
      );
    });
  }, [requests, statusFilter, searchTerm]);

  if (!open || !isAdmin) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-panel-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-[#182232]">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-slate-700">
          <div className="flex items-center gap-3 min-w-0">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-500 text-white">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3
                id="admin-panel-title"
                className="font-display text-lg font-bold text-slate-900 dark:text-white truncate"
              >
                Admin Approval Panel
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                Approve or revoke individual {PAYMENT_INFO.formattedAmount} student passes
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => void loadRequests().catch(() => {})}
              disabled={loading}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-60 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close admin panel"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Summary & Controls */}
        <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 space-y-4 dark:border-slate-700 dark:bg-[#131B28]">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { key: 'pending' as const, label: 'Pending Review', value: counts.pending, tone: 'text-amber-600 dark:text-amber-400' },
              { key: 'approved' as const, label: 'Approved Students', value: counts.approved, tone: 'text-emerald-600 dark:text-emerald-400' },
              { key: 'rejected' as const, label: 'Rejected', value: counts.rejected, tone: 'text-rose-600 dark:text-rose-400' },
              { key: 'all' as const, label: 'Total Requests', value: counts.all, tone: 'text-slate-900 dark:text-white' },
            ].map((stat) => (
              <button
                key={stat.key}
                type="button"
                onClick={() => setStatusFilter(stat.key)}
                className={`rounded-lg border p-3 text-left transition-colors ${
                  statusFilter === stat.key
                    ? 'border-fuchsia-500 bg-white shadow-sm dark:bg-[#1D1836]'
                    : 'border-slate-200 bg-white/70 hover:bg-white dark:border-slate-700 dark:bg-[#182232]'
                }`}
              >
                <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {stat.label}
                </span>
                <span className={`mt-1 block font-display text-2xl font-bold tabular-nums ${stat.tone}`}>
                  {stat.value}
                </span>
              </button>
            ))}
          </div>

          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by student name, email, or transfer reference..."
              aria-label="Search payment requests"
              className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-900 focus:border-fuchsia-500 focus:outline-none dark:border-slate-600 dark:bg-[#0F1722] dark:text-white"
            />
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="rounded-lg border border-rose-500/40 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"
            >
              {errorMsg}{' '}
              {quotaHit && (
                <a
                  href={FIRESTORE_UPGRADE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-semibold"
                >
                  View database usage
                </a>
              )}
            </div>
          )}
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          {loading && requests.length === 0 ? (
            <p className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
              Loading student payment requests...
            </p>
          ) : filteredRequests.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 py-12 text-center dark:border-slate-700 dark:bg-[#0F1722]">
              <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                No {statusFilter === 'all' ? '' : statusFilter} requests found
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                When students transfer {PAYMENT_INFO.formattedAmount} to OPay and submit proof,
                their requests appear here instantly.
              </p>
            </div>
          ) : (
            filteredRequests.map((req) => {
              const isBusy = busyUid === req.uid;
              return (
                <article
                  key={req.uid}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-[#0F1722]"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                          {req.payerName}
                        </h4>
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-semibold ${
                            req.status === 'approved'
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : req.status === 'rejected'
                              ? 'text-rose-600 dark:text-rose-400'
                              : 'text-amber-600 dark:text-amber-400'
                          }`}
                        >
                          {req.status === 'approved' ? (
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : req.status === 'rejected' ? (
                            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          {req.status === 'approved'
                            ? 'Approved'
                            : req.status === 'rejected'
                            ? 'Rejected'
                            : 'Pending'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 break-all">
                        {req.email}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Amount:{' '}
                        <strong className="font-mono text-slate-800 dark:text-slate-200 tabular-nums">
                          ₦{req.amount.toLocaleString('en-NG')}
                        </strong>{' '}
                        · Bank: {req.bankName}
                        {req.senderReference ? (
                          <>
                            {' '}
                            · Ref:{' '}
                            <strong className="font-mono text-slate-800 dark:text-slate-200">
                              {req.senderReference}
                            </strong>
                          </>
                        ) : null}
                      </p>
                      <p className="text-[11px] text-slate-400 dark:text-slate-500">
                        Updated {formatTimestamp(req.updatedAt)}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {req.status !== 'approved' && (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleDecision(req, 'approved')}
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-60 transition-colors whitespace-nowrap"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          {isBusy ? 'Saving...' : 'Approve Access'}
                        </button>
                      )}
                      {req.status !== 'rejected' && (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleDecision(req, 'rejected')}
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-rose-500/40 bg-white px-3.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 disabled:opacity-60 dark:bg-[#182232] dark:text-rose-400 dark:hover:bg-rose-500/10 transition-colors whitespace-nowrap"
                        >
                          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          {req.status === 'approved' ? 'Revoke Access' : 'Reject'}
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                    <label
                      htmlFor={`admin-note-${req.uid}`}
                      className="block text-[11px] font-medium text-slate-500 dark:text-slate-400"
                    >
                      Admin note (optional — shown to student if rejected)
                    </label>
                    <input
                      id={`admin-note-${req.uid}`}
                      type="text"
                      maxLength={BLUEPRINT_LIMITS.ADMIN_NOTE_MAX}
                      value={noteDrafts[req.uid] ?? ''}
                      onChange={(e) =>
                        setNoteDrafts((prev) => ({
                          ...prev,
                          [req.uid]: e.target.value,
                        }))
                      }
                      placeholder="e.g., Transfer confirmed in OPay, or Receipt not received yet"
                      className="mt-1 h-9 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs text-slate-900 focus:border-fuchsia-500 focus:outline-none dark:border-slate-700 dark:bg-[#182232] dark:text-white"
                    />
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
