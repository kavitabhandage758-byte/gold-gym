import { ExternalLink, Instagram, MessageCircle, Navigation, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsSearchUrl,
  buildGoogleWriteReviewUrl,
  buildWhatsAppUrl,
} from '../config/business';

interface FooterProps {
  googlePlaceId?: string;
  onOpenAdmin: () => void;
}

export function Footer({ googlePlaceId, onOpenAdmin }: FooterProps) {
  const directionsUrl = buildGoogleMapsDirectionsUrl(googlePlaceId);
  const reviewUrl =
    buildGoogleWriteReviewUrl(googlePlaceId) || buildGoogleMapsSearchUrl();
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Gold Gym! I would like to enquire about joining your gym in Gadag.',
  );

  return (
    <footer className="bg-[#080808] border-t border-white/10 pt-16 pb-24 sm:pb-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-3xl font-bold uppercase tracking-[0.08em] text-white hover:text-[#D4AF37] transition-colors inline-block mb-4"
            >
              {BUSINESS_INFO.name}
            </a>
            <p className="text-sm text-[#A0A0A0] leading-relaxed max-w-sm mb-5">
              Strength training, weight training, cardio conditioning, and
              supportive coaching in Betageri, Vidya Nagar, Gadag, Karnataka.
            </p>
            <p className="text-xs text-[#D4AF37] font-mono">
              {BUSINESS_INFO.address}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A0A0A0]">
              <li>
                <a href="#about" className="hover:text-[#D4AF37] transition-colors">
                  About Gold Gym
                </a>
              </li>
              <li>
                <a href="#facilities" className="hover:text-[#D4AF37] transition-colors">
                  Fitness Facilities
                </a>
              </li>
              <li>
                <a href="#bmi" className="hover:text-[#D4AF37] transition-colors">
                  BMI Calculator
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#D4AF37] transition-colors">
                  Customer Reviews
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#D4AF37] transition-colors">
                  Facility Showcase
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-[#D4AF37] transition-colors">
                  Location &amp; Directions
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Links & Actions */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white mb-4">
              Connect
            </h3>
            <ul className="space-y-3 text-sm text-[#A0A0A0]">
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-[#D4AF37] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  <span className="font-mono">{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#D4AF37] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>WhatsApp Chat</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#D4AF37] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#D4AF37] transition-colors"
                >
                  <Navigation className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>Google Maps Directions</span>
                </a>
              </li>
              <li>
                <a
                  href={reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#D4AF37] transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>Write A Google Review</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A0A0A0]">
          <p>© 2026 Gold Gym. All Rights Reserved.</p>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="text-[#A0A0A0] hover:text-[#D4AF37] transition-colors cursor-pointer"
          >
            Owner Moderation Login
          </button>
        </div>
      </div>
    </footer>
  );
}
