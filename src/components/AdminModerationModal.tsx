import { useState, useEffect, useCallback, FormEvent } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  Check,
  LogIn,
  LogOut,
  ShieldCheck,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { BUSINESS_INFO } from '../config/business';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
  signInWithGoogleAdmin,
  signOutAdmin,
} from '../lib/firebase';

interface AdminReviewRow {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAtMs: number;
}

interface AdminModerationModalProps {
  open: boolean;
  onClose: () => void;
  googlePlaceId: string;
  onPlaceIdUpdated: (newPlaceId: string) => void;
  onReviewsChanged: () => void;
}

export function AdminModerationModal({
  open,
  onClose,
  googlePlaceId,
  onPlaceIdUpdated,
  onReviewsChanged,
}: AdminModerationModalProps) {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [reviews, setReviews] = useState<AdminReviewRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  const [placeIdDraft, setPlaceIdDraft] = useState(googlePlaceId);
  const [savingSettings, setSavingSettings] = useState(false);

  useEffect(() => {
    setPlaceIdDraft(googlePlaceId);
  }, [googlePlaceId]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const isVerifiedAdmin =
    Boolean(user?.emailVerified) &&
    user?.email?.toLowerCase() === BUSINESS_INFO.adminEmail.toLowerCase();

  const loadAllReviews = useCallback(async () => {
    if (!authReady || !isVerifiedAdmin) return;
    setLoading(true);
    setAuthError(null);
    try {
      const snapshot = await getDocs(query(collection(db, 'reviews'), limit(100)));
      const rows: AdminReviewRow[] = snapshot.docs.map((d) => {
        const data = d.data();
        const ts = data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : Date.now();
        return {
          id: d.id,
          customerName: String(data.customerName || 'Member'),
          rating: Number(data.rating || 5),
          comment: String(data.comment || ''),
          status: (data.status as AdminReviewRow['status']) || 'pending',
          createdAtMs: ts,
        };
      });
      rows.sort((a, b) => b.createdAtMs - a.createdAtMs);
      setReviews(rows);
    } catch (error) {
      setAuthError('Unable to load reviews from Firestore. Check admin permissions.');
      try {
        handleFirestoreError(error, OperationType.LIST, 'reviews');
      } catch {
        // Logged via handleFirestoreError
      }
    } finally {
      setLoading(false);
    }
  }, [authReady, isVerifiedAdmin]);

  useEffect(() => {
    if (open && isVerifiedAdmin) {
      void loadAllReviews();
    }
  }, [open, isVerifiedAdmin, loadAllReviews]);

  if (!open) return null;

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithGoogleAdmin();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Google Sign-In failed.');
    }
  };

  const handleModerate = async (
    reviewId: string,
    newStatus: 'approved' | 'rejected',
  ) => {
    if (!user) return;
    setActionMsg(null);
    try {
      await updateDoc(doc(db, 'reviews', reviewId), {
        status: newStatus,
        updatedAt: serverTimestamp(),
        moderatedBy: user.uid,
      });
      setReviews((prev) =>
        prev.map((r) => (r.id === reviewId ? { ...r, status: newStatus } : r)),
      );
      setActionMsg(`Review marked as ${newStatus}.`);
      onReviewsChanged();
    } catch (error) {
      setAuthError('Failed to update review status.');
      try {
        handleFirestoreError(error, OperationType.UPDATE, `reviews/${reviewId}`);
      } catch {
        // Logged
      }
    }
  };

  const handleDelete = async (reviewId: string) => {
    setActionMsg(null);
    try {
      await deleteDoc(doc(db, 'reviews', reviewId));
      setReviews((prev) => prev.filter((r) => r.id !== reviewId));
      setActionMsg('Review permanently deleted.');
      onReviewsChanged();
    } catch (error) {
      setAuthError('Failed to delete review.');
      try {
        handleFirestoreError(error, OperationType.DELETE, `reviews/${reviewId}`);
      } catch {
        // Logged
      }
    }
  };

  const handleSavePlaceId = async (e: FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setActionMsg(null);
    setAuthError(null);
    const sanitized = placeIdDraft.trim();
    if (!/^[a-zA-Z0-9_\-]*$/.test(sanitized) || sanitized.length > 128) {
      setAuthError('Place ID may only contain letters, numbers, underscores, and hyphens (max 128 chars).');
      setSavingSettings(false);
      return;
    }
    try {
      await setDoc(doc(db, 'settings', 'integrations'), {
        googlePlaceId: sanitized,
        updatedAt: serverTimestamp(),
      });
      onPlaceIdUpdated(sanitized);
      setActionMsg('Google Place ID saved to settings.');
    } catch (error) {
      setAuthError('Could not save Google Place ID settings.');
      try {
        handleFirestoreError(error, OperationType.WRITE, 'settings/integrations');
      } catch {
        // Logged
      }
    } finally {
      setSavingSettings(false);
    }
  };

  const filtered =
    filterStatus === 'all'
      ? reviews
      : reviews.filter((r) => r.status === filterStatus);

  const pendingCount = reviews.filter((r) => r.status === 'pending').length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Gold Gym Owner Moderation Dashboard"
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#151515] border border-white/15 max-w-3xl w-full max-h-[88vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#D4AF37]" aria-hidden="true" />
            <div>
              <h2 className="font-display text-xl font-bold uppercase tracking-tight text-white">
                Owner Review Moderation
              </h2>
              <p className="text-xs text-[#A0A0A0]">
                Approve website testimonials &amp; configure Google Business Profile
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close moderation dashboard"
            className="w-10 h-10 flex items-center justify-center text-[#A0A0A0] hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {!user ? (
            <div className="py-10 text-center space-y-4">
              <p className="text-sm text-[#D4D4D4] max-w-md mx-auto leading-relaxed">
                Sign in with the verified Gold Gym owner Google account (
                <span className="text-white font-mono">{BUSINESS_INFO.adminEmail}</span>)
                to review pending customer testimonials and update Google integration settings.
              </p>
              <button
                type="button"
                onClick={() => void handleSignIn()}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4AF37] text-[#080808] font-semibold text-xs uppercase tracking-[0.12em] hover:bg-[#E5C158] transition-colors cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In With Google</span>
              </button>
              {authError && (
                <p className="text-xs text-red-400">{authError}</p>
              )}
            </div>
          ) : !isVerifiedAdmin ? (
            <div className="py-8 text-center space-y-4">
              <p className="text-sm text-red-300">
                Signed in as <span className="font-mono text-white">{user.email}</span>.
                Owner moderation access is restricted to the verified Gold Gym administrator account.
              </p>
              <button
                type="button"
                onClick={() => void signOutAdmin()}
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/20 text-xs uppercase tracking-[0.12em] text-white hover:border-[#D4AF37] cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <>
              {/* Signed-in admin bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10 text-xs">
                <span className="text-[#A0A0A0]">
                  Signed in as <strong className="text-white">{user.email}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => void signOutAdmin()}
                  className="inline-flex items-center gap-1.5 text-[#A0A0A0] hover:text-white cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>

              {actionMsg && (
                <div className="p-3 bg-emerald-950/40 border border-emerald-500/40 text-emerald-200 text-xs">
                  {actionMsg}
                </div>
              )}
              {authError && (
                <div className="p-3 bg-red-950/40 border border-red-500/40 text-red-200 text-xs">
                  {authError}
                </div>
              )}

              {/* Google Business Profile Place ID Settings */}
              <form
                onSubmit={handleSavePlaceId}
                className="bg-[#080808] border border-white/10 p-5 space-y-3"
              >
                <label
                  htmlFor="admin-place-id"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#D4AF37]"
                >
                  Google Business Profile Place ID (Optional)
                </label>
                <p className="text-xs text-[#A0A0A0] leading-relaxed">
                  Paste Gold Gym Gadag’s verified Google Place ID (e.g. from Google Place ID Finder) to point “Write A Google Review” directly to your Google review dialog and sync live Google reviews when `GOOGLE_PLACES_API_KEY` is configured on the server.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    id="admin-place-id"
                    type="text"
                    value={placeIdDraft}
                    onChange={(e) => setPlaceIdDraft(e.target.value)}
                    placeholder="ChIJ..."
                    className="flex-1 px-3.5 py-2.5 bg-[#151515] border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-[#D4AF37]"
                  />
                  <button
                    type="submit"
                    disabled={savingSettings}
                    className="px-5 py-2.5 bg-[#D4AF37] text-[#080808] font-semibold text-xs uppercase tracking-[0.12em] hover:bg-[#E5C158] disabled:opacity-50 cursor-pointer"
                  >
                    {savingSettings ? 'Saving...' : 'Save Place ID'}
                  </button>
                </div>
              </form>

              {/* Review Moderation Filter Tabs */}
              <div className="flex flex-wrap items-center gap-2">
                {(['pending', 'approved', 'rejected', 'all'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilterStatus(tab)}
                    className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                      filterStatus === tab
                        ? 'bg-[#D4AF37] text-[#080808]'
                        : 'bg-[#080808] text-[#A0A0A0] border border-white/10 hover:text-white'
                    }`}
                  >
                    {tab}
                    {tab === 'pending' ? ` (${pendingCount})` : ''}
                  </button>
                ))}
              </div>

              {/* Reviews Queue */}
              {loading ? (
                <p className="text-sm text-[#A0A0A0]">Loading submitted reviews...</p>
              ) : filtered.length === 0 ? (
                <div className="py-8 text-center border border-white/10 bg-[#080808] text-sm text-[#A0A0A0]">
                  No {filterStatus === 'all' ? '' : filterStatus} reviews found.
                </div>
              ) : (
                <div className="space-y-3">
                  {filtered.map((rev) => (
                    <div
                      key={rev.id}
                      className="bg-[#080808] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-semibold text-white">
                            {rev.customerName}
                          </span>
                          <span className="text-white/30">·</span>
                          <span className="inline-flex items-center gap-1 text-[#D4AF37] font-mono">
                            <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
                            {rev.rating}/5
                          </span>
                          <span className="text-white/30">·</span>
                          <span
                            className={`uppercase tracking-wider font-semibold ${
                              rev.status === 'approved'
                                ? 'text-emerald-400'
                                : rev.status === 'rejected'
                                  ? 'text-red-400'
                                  : 'text-amber-300'
                            }`}
                          >
                            {rev.status}
                          </span>
                        </div>
                        <p className="text-sm text-[#D4D4D4] leading-relaxed">
                          {rev.comment}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {rev.status !== 'approved' && (
                          <button
                            type="button"
                            onClick={() => void handleModerate(rev.id, 'approved')}
                            title="Approve review"
                            className="inline-flex items-center gap-1 px-3 py-2 bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-600/35 text-xs uppercase tracking-wider cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Approve</span>
                          </button>
                        )}
                        {rev.status !== 'rejected' && (
                          <button
                            type="button"
                            onClick={() => void handleModerate(rev.id, 'rejected')}
                            title="Reject review"
                            className="inline-flex items-center gap-1 px-3 py-2 bg-amber-600/20 border border-amber-500/40 text-amber-300 hover:bg-amber-600/35 text-xs uppercase tracking-wider cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>Reject</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => void handleDelete(rev.id)}
                          aria-label={`Delete review by ${rev.customerName}`}
                          className="p-2 border border-red-500/30 text-red-400 hover:bg-red-500/20 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
