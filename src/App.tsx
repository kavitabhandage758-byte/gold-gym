import { useState, useEffect, useCallback } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from './lib/firebase';
import { BUSINESS_INFO } from './config/business';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { BmiCalculator } from './components/BmiCalculator';
import { ReviewsSection } from './components/ReviewsSection';
import { GallerySection } from './components/GallerySection';
import { MembershipSection } from './components/MembershipSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { AdminModerationModal } from './components/AdminModerationModal';

export default function App() {
  const [adminOpen, setAdminOpen] = useState(false);
  const [googlePlaceId, setGooglePlaceId] = useState<string>(
    (import.meta.env.VITE_GOOGLE_PLACE_ID as string | undefined) || '',
  );
  const [googleRating, setGoogleRating] = useState<number>(
    BUSINESS_INFO.googleRatingFallback,
  );
  const [googleReviewCount, setGoogleReviewCount] = useState<number>(
    BUSINESS_INFO.googleReviewCountFallback,
  );
  const [reviewsRefreshTrigger, setReviewsRefreshTrigger] = useState(0);

  useEffect(() => {
    let active = true;
    async function loadIntegrationSettings() {
      try {
        const snap = await getDoc(doc(db, 'settings', 'integrations'));
        if (active && snap.exists()) {
          const data = snap.data();
          if (typeof data.googlePlaceId === 'string' && data.googlePlaceId.trim()) {
            setGooglePlaceId(data.googlePlaceId.trim());
          }
        }
      } catch {
        // Non-fatal if settings document does not exist yet
      }
    }
    void loadIntegrationSettings();
    return () => {
      active = false;
    };
  }, []);

  const handleGoogleStatsLoaded = useCallback((rating: number, count: number) => {
    setGoogleRating(rating);
    setGoogleReviewCount(count);
  }, []);

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[#080808] text-white flex flex-col">
        <Navbar />

        <main className="flex-1">
          <Hero
            googleRating={googleRating}
            googleReviewCount={googleReviewCount}
          />
          <AboutSection />
          <FacilitiesSection />
          <BmiCalculator />
          <ReviewsSection
            googlePlaceId={googlePlaceId}
            onOpenAdmin={() => setAdminOpen(true)}
            onGoogleStatsLoaded={handleGoogleStatsLoaded}
            refreshTrigger={reviewsRefreshTrigger}
          />
          <GallerySection />
          <MembershipSection />
          <LocationSection googlePlaceId={googlePlaceId} />
        </main>

        <Footer
          googlePlaceId={googlePlaceId}
          onOpenAdmin={() => setAdminOpen(true)}
        />

        <FloatingActions />

        <AdminModerationModal
          open={adminOpen}
          onClose={() => setAdminOpen(false)}
          googlePlaceId={googlePlaceId}
          onPlaceIdUpdated={(newId) => setGooglePlaceId(newId)}
          onReviewsChanged={() => setReviewsRefreshTrigger((n) => n + 1)}
        />
      </div>
    </ErrorBoundary>
  );
}
