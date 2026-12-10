import { useState, useEffect, FormEvent, useCallback } from 'react';
import {
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
  Timestamp,
} from 'firebase/firestore';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  RefreshCw,
  ShieldCheck,
  Star,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  buildGoogleMapsSearchUrl,
  buildGoogleWriteReviewUrl,
} from '../config/business';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

export interface WebsiteReview {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAtMs: number;
}

export interface GoogleReviewItem {
  authorName: string;
  rating: number;
  text: string;
  relativeTimeDescription: string;
}

export interface GoogleReviewsPayload {
  configured: boolean;
  source: 'google_places_api' | 'demo_fallback';
  rating: number;
  userRatingCount: number;
  googleMapsUri?: string;
  reviews: GoogleReviewItem[];
  notice?: string;
}

interface ReviewsSectionProps {
  googlePlaceId: string;
  onOpenAdmin: () => void;
  onGoogleStatsLoaded?: (rating: number, count: number) => void;
  refreshTrigger: number;
}

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-4 h-4 ${
            star <= Math.round(rating)
              ? 'text-[#D4AF37] fill-[#D4AF37]'
              : 'text-white/20'
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function ReviewsSection({
  googlePlaceId,
  onOpenAdmin,
  onGoogleStatsLoaded,
  refreshTrigger,
}: ReviewsSectionProps) {
  const [googleData, setGoogleData] = useState<GoogleReviewsPayload>({
    configured: false,
    source: 'demo_fallback',
    rating: BUSINESS_INFO.googleRatingFallback,
    userRatingCount: BUSINESS_INFO.googleReviewCountFallback,
    reviews: [],
  });
  const [googleLoading, setGoogleLoading] = useState(false);

  const [websiteReviews, setWebsiteReviews] = useState<WebsiteReview[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewsLoadError, setReviewsLoadError] = useState<string | null>(null);

  // Review submission form state
  const [customerName, setCustomerName] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  const fetchGoogleReviews = useCallback(async () => {
    setGoogleLoading(true);
    try {
      const params = new URLSearchParams();
      if (googlePlaceId.trim()) {
        params.set('placeId', googlePlaceId.trim());
      }
      const url = `/api/google-reviews${params.toString() ? `?${params.toString()}` : ''}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = (await res.json()) as GoogleReviewsPayload;
        setGoogleData(data);
        onGoogleStatsLoaded?.(data.rating, data.userRatingCount);
      }
    } catch {
      // Keep honest fallback state if backend is unavailable
    } finally {
      setGoogleLoading(false);
    }
  }, [googlePlaceId, onGoogleStatsLoaded]);

  const fetchApprovedReviews = useCallback(async () => {
    setReviewsLoading(true);
    setReviewsLoadError(null);
    try {
      const q = query(
        collection(db, 'reviews'),
        where('status', '==', 'approved'),
        limit(50),
      );
      const snapshot = await getDocs(q);
      const items: WebsiteReview[] = snapshot.docs.map((d) => {
        const data = d.data();
        const ts = data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : Date.now();
        return {
          id: d.id,
          customerName: String(data.customerName || 'Member'),
          rating: Number(data.rating || 5),
          comment: String(data.comment || ''),
          status: 'approved',
          createdAtMs: ts,
        };
      });
      items.sort((a, b) => b.createdAtMs - a.createdAtMs);
      setWebsiteReviews(items);
    } catch (error) {
      setReviewsLoadError('Unable to load website testimonials right now.');
      try {
        handleFirestoreError(error, OperationType.LIST, 'reviews');
      } catch {
        // Logged via handleFirestoreError; keep user-facing inline fallback
      }
    } finally {
      setReviewsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchGoogleReviews();
  }, [fetchGoogleReviews]);

  useEffect(() => {
    void fetchApprovedReviews();
  }, [fetchApprovedReviews, refreshTrigger]);

  const handleReviewSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    const trimmedName = customerName.trim();
    const trimmedComment = comment.trim();

    if (trimmedName.length < 2 || trimmedName.length > 60) {
      setFormError('Please enter your name (2 to 60 characters).');
      return;
    }
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      setFormError('Please select a star rating between 1 and 5.');
      return;
    }
    if (trimmedComment.length < 10 || trimmedComment.length > 800) {
      setFormError('Please write a review between 10 and 800 characters.');
      return;
    }

    setSubmitting(true);
    try {
      const reviewRef = doc(collection(db, 'reviews'));
      await setDoc(reviewRef, {
        customerName: trimmedName,
        rating,
        comment: trimmedComment,
        status: 'pending',
        createdAt: serverTimestamp(),
      });
      setCustomerName('');
      setRating(5);
      setComment('');
      setFormSuccess(
        'Thank you! Your review has been saved and sent to Gold Gym moderation. Approved reviews appear on this website automatically. (Note: Website reviews are separate from Google Business Profile reviews.)',
      );
    } catch (error) {
      setFormError('Could not save your review right now. Please try again shortly.');
      try {
        handleFirestoreError(error, OperationType.CREATE, 'reviews');
      } catch {
        // Logged cleanly
      }
    } finally {
      setSubmitting(false);
    }
  };

  const writeGoogleReviewUrl =
    buildGoogleWriteReviewUrl(googlePlaceId) || buildGoogleMapsSearchUrl();

  return (
    <section
      id="reviews"
      className="py-20 sm:py-28 bg-[#0c0c0c] border-t border-white/10"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold mb-3">
              Verified Reputation &amp; Member Feedback
            </p>
            <h2
              className="font-display font-bold uppercase tracking-tight text-white leading-[1.08]"
              style={{
                fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                textWrap: 'balance',
              }}
            >
              Real Experiences. Real Fitness Journeys.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={writeGoogleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#D4AF37] text-[#080808] font-semibold text-xs uppercase tracking-[0.12em] hover:bg-[#E5C158] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Write A Google Review ⭐</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-2 px-4 py-3 border border-white/15 bg-[#151515] text-white/90 hover:border-[#D4AF37] hover:text-[#D4AF37] text-xs uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
              <span>Owner Moderation</span>
            </button>
          </div>
        </div>

        {/* A. Google Business Profile Summary & Live Feed */}
        <div className="bg-[#151515] border border-white/10 p-6 sm:p-8 mb-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div className="flex items-center gap-5">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-5xl font-bold text-white tabular-nums">
                    {googleData.rating.toFixed(1)}
                  </span>
                  <span className="text-lg text-[#A0A0A0] font-mono">/ 5</span>
                </div>
                <div className="mt-1">
                  <StarRow rating={googleData.rating} />
                </div>
              </div>

              <div className="border-l border-white/10 pl-5">
                <p className="text-sm font-semibold text-white">
                  Google Business Rating
                </p>
                <p className="text-xs text-[#A0A0A0] mt-0.5 tabular-nums">
                  Based on {googleData.userRatingCount} Google Reviews · Gold Gym, Gadag
                </p>
                <p className="text-xs text-[#D4AF37] mt-1">
                  {googleData.source === 'google_places_api'
                    ? 'Synced live from Google Places API'
                    : 'Profile snapshot (Connect Google Places API & Place ID for live review feed)'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => void fetchGoogleReviews()}
                disabled={googleLoading}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/15 text-xs uppercase tracking-[0.12em] text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer disabled:opacity-50"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${googleLoading ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>Refresh Google Data</span>
              </button>

              {googleData.googleMapsUri && (
                <a
                  href={googleData.googleMapsUri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37] hover:underline"
                >
                  <span>View on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Genuine Google Reviews if API returned them, else honest configuration explanation */}
          {googleData.reviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-6">
              {googleData.reviews.map((rev, idx) => (
                <article
                  key={`${rev.authorName}-${idx}`}
                  className="bg-[#080808] border border-white/10 p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <StarRow rating={rev.rating} />
                      <span className="text-[11px] text-[#A0A0A0]">
                        {rev.relativeTimeDescription}
                      </span>
                    </div>
                    <p className="text-sm text-[#D4D4D4] leading-relaxed mb-4">
                      {rev.text || 'Rated on Google Maps.'}
                    </p>
                  </div>
                  <p className="text-xs font-semibold text-white border-t border-white/10 pt-3">
                    {rev.authorName} · Google Reviewer
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#A0A0A0] leading-relaxed">
              <p className="max-w-2xl">
                {googleData.notice ||
                  'Google reviews must be submitted and published directly through Google. Live Google reviewer quotes automatically display here once the server Places API key and verified Place ID are configured.'}
              </p>
              <a
                href={writeGoogleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D4AF37] font-semibold uppercase tracking-[0.12em] whitespace-nowrap shrink-0 hover:underline"
              >
                Open Google Profile →
              </a>
            </div>
          )}
        </div>

        {/* B. Website Testimonials + Submission Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Approved Website Reviews List */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <div>
                <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-white">
                  Website Member Reviews
                </h3>
                <p className="text-xs text-[#A0A0A0] mt-1 tabular-nums">
                  {websiteReviews.length} approved{' '}
                  {websiteReviews.length === 1 ? 'testimonial' : 'testimonials'} submitted via Gold Gym website
                </p>
              </div>
            </div>

            {reviewsLoading ? (
              <div className="space-y-4">
                {[1, 2].map((n) => (
                  <div
                    key={n}
                    className="bg-[#151515] border border-white/10 p-6 animate-pulse"
                  >
                    <div className="h-4 w-24 bg-white/10 mb-3" />
                    <div className="h-3 w-full bg-white/10 mb-2" />
                    <div className="h-3 w-2/3 bg-white/10" />
                  </div>
                ))}
              </div>
            ) : reviewsLoadError ? (
              <div className="bg-[#151515] border border-red-500/30 p-6 text-sm text-red-200">
                {reviewsLoadError}
              </div>
            ) : websiteReviews.length === 0 ? (
              <div className="bg-[#151515] border border-white/10 p-8 text-center">
                <p className="font-display text-xl uppercase text-white mb-2">
                  Share The First Website Testimonial
                </p>
                <p className="text-sm text-[#A0A0A0] max-w-md mx-auto leading-relaxed">
                  No website-submitted reviews have been approved yet. Submit your
                  workout experience using the form — approved reviews appear here
                  once verified by the Gold Gym owner.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {websiteReviews.map((item) => (
                  <article
                    key={item.id}
                    className="bg-[#151515] border border-white/10 p-6"
                  >
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <StarRow rating={item.rating} />
                      <span className="text-xs text-[#A0A0A0] font-mono tabular-nums">
                        {new Date(item.createdAtMs).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-[#E5E5E5] leading-relaxed mb-4">
                      “{item.comment}”
                    </p>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D4AF37]">
                      {item.customerName}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* Review Submission Form */}
          <div className="lg:col-span-5">
            <div className="bg-[#151515] border border-white/10 p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.18em] text-[#D4AF37] font-semibold mb-2">
                Member Feedback Form
              </p>
              <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-white mb-2">
                Leave A Website Review
              </h3>
              <p className="text-xs text-[#A0A0A0] leading-relaxed mb-6">
                Submitted reviews go to the Gold Gym moderation queue before
                appearing on this website. To post on Google itself, use the{' '}
                <strong className="text-white">Write A Google Review</strong> button above.
              </p>

              <form onSubmit={handleReviewSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="review-name"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A0A0A0] mb-2"
                  >
                    Customer Name
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={60}
                    placeholder="Enter your name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-4 py-3 bg-[#080808] border border-white/15 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-[#D4AF37] transition-colors"
                  />
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A0A0A0] mb-2">
                    Star Rating ({rating}/5)
                  </span>
                  <div className="flex items-center gap-2" role="group" aria-label="Select star rating">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setRating(value)}
                        aria-label={`Rate ${value} out of 5 stars`}
                        aria-pressed={rating === value}
                        className="w-11 h-11 bg-[#080808] border border-white/15 hover:border-[#D4AF37] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Star
                          className={`w-5 h-5 ${
                            value <= rating
                              ? 'text-[#D4AF37] fill-[#D4AF37]'
                              : 'text-white/25'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="review-comment"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A0A0A0]"
                    >
                      Written Review
                    </label>
                    <span className="text-[11px] font-mono text-[#A0A0A0] tabular-nums">
                      {comment.trim().length}/800
                    </span>
                  </div>
                  <textarea
                    id="review-comment"
                    rows={4}
                    required
                    minLength={10}
                    maxLength={800}
                    placeholder="Share your experience with Gold Gym equipment, coaching, and workout environment..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full px-4 py-3 bg-[#080808] border border-white/15 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-[#D4AF37] transition-colors resize-y"
                  />
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 bg-red-950/40 border border-red-500/40 text-red-200 text-xs leading-relaxed"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-400 mt-0.5" aria-hidden="true" />
                    <span>{formError}</span>
                  </div>
                )}

                {formSuccess && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 p-3.5 bg-emerald-950/40 border border-emerald-500/40 text-emerald-200 text-xs leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400 mt-0.5" aria-hidden="true" />
                    <span>{formSuccess}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 bg-[#D4AF37] text-[#080808] font-semibold text-xs uppercase tracking-[0.14em] hover:bg-[#E5C158] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  {submitting ? 'Submitting Review...' : 'Submit Review'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
